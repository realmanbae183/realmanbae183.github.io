/* 사방을 둘러보는 물속. 땅(land.js)과 재질(mat.js)을 받아 한 화면을 그린다.
   const w = new FT.World(canvas, {...}); w.set('sea'); w.cam = {x, y, z, yaw, pitch, fov}; w.draw({t, ...});
   yaw 0은 -z 쪽을 본다. 앞 = (sin yaw·cos pitch, sin pitch, -cos yaw·cos pitch) */
(function (G) {
  'use strict';
  const FT = G.FT, { clamp, lerp, ss, light, dark } = FT.u, { rgb, mix, rng } = FT, M4 = FT.M4, { LIGHT, FISH_VS, nz } = FT.g3, A = FT.mat, lin = FT.lin;
  const PI = Math.PI, TAU = PI * 2, { sin, cos, abs, min, max, sqrt, pow, hypot, floor, tan } = Math;
  const HD = '#version 300 es\nprecision highp float;precision highp int;\n';
  const inv = (c) => rgb(c).map((v) => { const y = min(.93, pow(v / 255, 2.2)), a = 2.51 - 2.43 * y, b = .03 - .59 * y; return (-b + sqrt(b * b + .56 * a * y)) / (2 * a); });

  /* ───── 물빛 ───── w: 위, 옆, 아래, 바닥 쪽 물색 */
  const PAL = {
    sea: {
      day: { w: ['#86dfe0', '#2f95ac', '#1a6a80', '#0f4656'], sky: ['#f4fffb', '#8fd3e0'], sun: '#fff6e4', si: 2.5, am: 1, sand: ['#d8c6a0', '#b9a37a', '#6b6146'], ray: .5, den: .056, nt: 0 },
      dawn: { w: ['#f0c9a4', '#7fb1ab', '#357f88', '#17505c'], sky: ['#ffe9cf', '#f0b491'], sun: '#ffd9ad', si: 2, am: .85, sand: ['#d2bb98', '#b19a78', '#695d48'], ray: .55, den: .062, nt: 0 },
      dusk: { w: ['#e9a27c', '#76908f', '#2f6a74', '#143f4c'], sky: ['#ffc79a', '#d98468'], sun: '#ffb27e', si: 1.65, am: .7, sand: ['#cba888', '#a58a6e', '#5e5143'], ray: .5, den: .066, nt: 0 },
      night: { w: ['#4a93b4', '#1d5b7c', '#113f5c', '#0a293f'], sky: ['#d6ecff', '#3a6f94'], sun: '#c3dcff', si: 1.12, am: .58, sand: ['#b3b7ae', '#929790', '#515a5c'], ray: .42, den: .064, nt: 1 } },
    river: {
      day: { w: ['#c9ecd4', '#5b9e8d', '#2c685c', '#1b453c'], sky: ['#fbfff4', '#b9e0c8'], sun: '#fff4d8', si: 2.5, am: .96, sand: ['#b9ab8a', '#978867', '#534b35'], ray: .55, den: .076, nt: 0 },
      dawn: { w: ['#efd3a8', '#84a585', '#446f5c', '#28473b'], sky: ['#ffe8c8', '#e9bd92'], sun: '#ffd8a8', si: 2, am: .84, sand: ['#b3a180', '#8f7f61', '#4f4732'], ray: .55, den: .084, nt: 0 },
      dusk: { w: ['#e2a878', '#7f8c6d', '#446052', '#273f36'], sky: ['#ffc896', '#d18f62'], sun: '#ffb078', si: 1.62, am: .7, sand: ['#a99072', '#857356', '#49402f'], ray: .5, den: .088, nt: 0 },
      night: { w: ['#5b9483', '#2b5e5a', '#1a443f', '#102d2a'], sky: ['#d3ebe0', '#456f69'], sun: '#c6dfea', si: 1.08, am: .56, sand: ['#9d9f8c', '#7d8072', '#474b40'], ray: .4, den: .084, nt: 1 } },
  };
  const blend = (a, b, t) => { const o = {}; for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((c, i) => mix(c, b[k][i], t)) : typeof a[k] === 'number' ? lerp(a[k], b[k], t) : mix(a[k], b[k], t); return o; };
  /* 지금 시각의 물빛 (mode가 auto면 해 뜨고 지는 때를 따라간다) */
  FT.seaAt = function (mode, env, d) {
    const Q = PAL[env] || PAL.sea; if (Q[mode]) return blend(Q[mode], Q[mode], 0); d = d || new Date();
    const h = d.getHours() + d.getMinutes() / 60, [r, s] = FT.sunTimes(d), st = [[r - 1.2, 'night'], [r - .1, 'dawn'], [r + .5, 'dawn'], [r + 1.7, 'day'], [s - 1.5, 'day'], [s - .3, 'dusk'], [s + .3, 'dusk'], [s + 1.3, 'night']];
    if (h <= st[0][0] || h >= st[7][0]) return blend(Q.night, Q.night, 0); let i = 0; while (h > st[i + 1][0]) i++; return blend(Q[st[i][1]], Q[st[i + 1][1]], (h - st[i][0]) / (st[i + 1][0] - st[i][0]));
  };

  /* ───── 셰이더 ───── */
  /* 수면의 물결이 바닥에 빛을 모으는 모습: 빛 그물을 실제로 휘어서 겹친다 */
  const CA_VS = HD + `uniform vec4 uWa[9];uniform vec3 uC;out vec2 vS;void main(){int n=int(uC.y),c=gl_VertexID/6,k=gl_VertexID%6;vec2 g=vec2(float(c%n)+((k==1||k==3||k==4)?1.:0.),float(c/n)+((k==2||k==4||k==5)?1.:0.));vec2 s=g/float(n)*1.24-.12,d=vec2(0.);for(int i=0;i<9;i++){vec4 w=uWa[i];d+=w.xy*w.z*cos(6.28318*dot(w.xy,s)+w.w*uC.x);}vS=s;gl_Position=vec4((s+d)*2.-1.,0.,1.);}`;
  const CA_FS = HD + `in vec2 vS;uniform vec3 uC;uniform vec4 uM;out vec4 oC;void main(){vec2 a=dFdx(vS),b=dFdy(vS);oC=vec4(min(abs(a.x*b.y-a.y*b.x)*uC.z*uC.z,5.)*.2)*uM;}`;
  /* 바깥: 위로는 수면, 옆으로는 끝없는 물 */
  const BG_VS = HD + `uniform vec3 uR,uU,uF;out vec3 vD;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;vD=uF+uR*p.x+uU*p.y;gl_Position=vec4(p,.99999,1.);}`;
  const BG_FS = HD + LIGHT + `in vec3 vD;uniform vec3 uK0,uK1,uSd,uFl;uniform vec4 uWv;out vec4 oC;
vec2 sf(vec2 p,float t,float lo){vec2 g=vec2(0.);p+=(texture(uNz,p*.012+t*.002).xy-.5)*7.;
#define WV(x,y,a,w) {float q=dot(p,vec2(x,y))+t*w;g+=vec2(x,y)*(a)*cos(q)*exp(sin(q)*.9-.35);}
 WV(.29,.13,.2,.62)WV(-.21,.38,.17,.74)WV(.57,-.34,.085,.95)WV(.2,.88,.062,1.12)float k=1.-smoothstep(.0,.9,lo);if(k>0.){vec2 h=g;g=vec2(0.);WV(-1.15,.42,.05,1.3)WV(1.32,1.05,.034,1.55)WV(-.75,1.95,.026,1.75)WV(2.4,-.9,.02,2.)WV(1.9,2.7,.014,2.3)g=h+g*k;}return g;}
void main(){vec3 d=normalize(vD),c=wtr(d)*dep(uEye+d*12.);float tm0=uFg.w;
 if(d.y>.004&&uRs.z>uEye.y){float t=(uRs.z-uEye.y)/d.y;vec2 p=uEye.xz+d.xz*t;vec3 fd=exp(-t*uFg.x*.62*uKa);
  if(fd.g>.004){float lo=clamp(t*.022,0.,1.);vec4 a=texture(uNz,p*.02+tm0*.002),e=texture(uNz,p*.23+tm0*vec2(.031,-.037));
   vec2 g=(sf(p,tm0,lo)+(e.xy-.5)*.05)*uWv.x;vec3 n=normalize(vec3(g.x,-1.,g.y)),r=refract(d,n,1.333),q=reflect(d,n);q.y=-abs(q.y);vec3 un=wtr(normalize(q))*.86+uFl*(.35+.4*e.z)*smoothstep(-.15,-.8,q.y),s=un;
   if(dot(r,r)>.01){float cx=clamp(dot(r,-n),0.,1.),F=.02+.98*pow(1.-cx,5.);float su=max(0.,dot(r,uSd));vec3 sky=mix(uK1,uK0,smoothstep(.05,1.,r.y+(a.w-.5)*.35)*.8);sky+=uRc*(pow(su,700.)*22.+pow(su,40.)*1.1+pow(su,6.)*.3)*uWv.y;s=mix(sky,un,F);}
   c=mix(c,s,fd*uWv.z);}
 }
 /* 해 둘레로 번지는 빛줄기 */
 float sd=max(0.,dot(d,uSu.xyz));if(sd>.2){vec3 x=normalize(cross(uSu.xyz,vec3(.0,.2,1.))),y=cross(uSu.xyz,x);float an=atan(dot(d,x),dot(d,y)),k=texture(uNz,vec2(an*.477+tm0*.006,.21)).x*.55+texture(uNz,vec2(an*1.273-tm0*.009,.63)).y*.45;c+=uRc*uSu.w*smoothstep(.48,.8,k)*(.5*pow(sd,5.))*smoothstep(1.,.93,sd);}
 oC=vec4(tm(c*vig(vec2(gl_FragCoord.x/uRs.x,1.-gl_FragCoord.y/uRs.y))),1.);}`;
  /* 바닥 */
  const FL_VS = HD + `layout(location=0) in float aH;layout(location=1) in vec4 aN;layout(location=2) in vec4 aW;uniform mat4 uVP;uniform vec4 uO;out vec3 vP,vN;out vec4 vW;void main(){int n=int(uO.w);vP=vec3(uO.x+float(gl_VertexID%n)*uO.z,aH,uO.y+float(gl_VertexID/n)*uO.z);vN=vec3(aN.x,sqrt(max(.02,1.-aN.x*aN.x-aN.y*aN.y)),aN.y);vW=aW;gl_Position=uVP*vec4(vP,1.);}`;
  const FL_FS = HD + LIGHT + `in vec3 vP,vN;in vec4 vW;uniform sampler2D tS,tG,tK,tA,tB,tR,tQ;uniform vec3 uS0,uS1,uS2,uMu,uPb,uRk;uniform vec4 uKn,uMk[4];uniform vec3 uMc[4];out vec4 oC;
void main(){vec3 V=normalize(uEye-vP),N=normalize(vN);float D=distance(uEye,vP);gP=vP;vec2 p=vP.xz;
 vec4 m0=texture(uNz,p*.0173),m1=texture(uNz,p*.071+.3),m2=texture(uNz,p*.37+.7);float nr=1.-smoothstep(5.,15.,D),nn=1.-smoothstep(2.,7.,D);
 /* 물결 자국: 결이 다른 두 벌을 자리마다 나눠 깐다 */
 vec2 wb=(m0.zw-.5)*3.4+(m1.zw-.5)*.75;float mk=m0.x*.7+m1.y*.3,w1=smoothstep(.535,.44,mk),w2=smoothstep(.545,.64,mk),am=vW.z*(.55+.45*smoothstep(.2,.6,m1.w));mat2 Ro=mat2(.86,.51,-.51,.86);vec2 u1=(p+wb)*.205,u2=(Ro*p+wb.yx)*.178+.37;vec4 s1=texture(tS,u1),s2=texture(tS,u2);
 float rh=(s1.z*w1+s2.z*w2)*am,tr=(s1.w*w1+s2.w*w2)*am;vec2 rg=((s1.xy-.5)*w1+((s2.xy-.5)*Ro)*w2)*2.*am;
 /* 알갱이 */
 vec4 ga=texture(tG,p*.94),gk=texture(tK,p*.94),gb=texture(tG,p.yx*.29+.5);
 vec3 al=mix(uS0,uS1,smoothstep(.28,.72,m1.x*.45+m2.x*.35+m0.y*.2));al*=.52+.66*ga.z+.4*gb.z;al*=vec3(1.)+(vec3(m2.x,m2.y,m2.z)-.5)*vec3(.12,.08,.1);al=mix(al,uS2,smoothstep(.56,.82,m1.y*.55+m2.z*.45)*.5);
 al*=mix(1.,.70+.52*rh,am*(w1+w2));al=mix(al,uS2*(.55+.5*ga.z),clamp(tr*1.15,0.,1.)*(.3+.6*m2.w));vec3 kc=pow(gk.rgb,vec3(2.2));al=mix(al,kc*uKn.w,gk.a*.92*(.35+.65*nr));
 vec2 g=rg*uKn.x+(ga.xy-.5)*1.15+(gb.xy-.5)*.5;float ao=1.-.42*tr,ro=.92,pk=0.;
 /* 자갈과 조개 부스러기 */
 vec2 pu=p*uKn.y+(m1.xy-.5)*.35,dx=dFdx(pu),dy=dFdy(pu);
 if(vW.x>.015){float hb=1.;if(D<10.){vec2 dv=-V.xz/max(V.y,.5)*uKn.z/8.*smoothstep(.04,.4,V.y);float q=0.,q0=0.;for(int i=0;i<8;i++){q=textureGrad(tA,pu,dx,dy).a;if(q>=hb)break;q0=q;hb-=.125;pu+=dv;}if(hb<1.){float a=max(q-hb,0.),e=max(hb+.125-q0,.0001);pu-=dv*a/(a+e);}}
  vec4 pa=textureGrad(tA,pu,dx,dy),pb=textureGrad(tB,pu,dx,dy);pk=smoothstep(0.,.13,pa.a-(1.-vW.x)*1.12+.2-rh*.12+(m2.y-.5)*.42);
  if(pk>0.){float sl=1.;if(D<7.)sl=1.-clamp((textureGrad(tA,pu+uL.xz/uL.y*uKn.z*.55,dx,dy).a-pa.a)*2.6,0.,.75);vec3 pc=pow(pa.rgb,vec3(2.2))*uPb;pc=mix(pc,uMu*1.5,smoothstep(.35,.8,m2.x*.6+pb.w*.5)*uKn.w*.0);al=mix(al,pc,pk);g=mix(g,(pb.xy-.5)*2.7+(ga.xy-.5)*.35,pk);ao=mix(ao,pb.z*sl,pk);ro=mix(ro,.58,pk);}}
 /* 펄과 검은 흙 */
 float mu=smoothstep(.12,.8,vW.y+(m2.w-.5)*.55+(m1.x-.5)*.3)*(1.-.75*pk);if(mu>0.){al=mix(al,uMu*(.62+.45*gb.z+.4*m2.x),mu*.93);g=mix(g,(gb.xy-.5)*.7+(m2.xy-.5)*.5,mu*.8);}
 /* 바닥에 드러난 바위 */
 float rk=smoothstep(.35,.62,vW.w+(m2.y-.5)*.7+(m1.z-.5)*.5);if(rk>0.){vec4 a=texture(tR,p*.36),b=texture(tQ,p*.36);vec3 rc=uRk*(.4+.8*a.z)*mix(.4,1.,a.w)*(.7+.6*b.x);al=mix(al,rc,rk*(1.-pk*.6));g=mix(g,(a.xy-.5)*3.,rk*(1.-pk*.6));}
 vec3 M=normalize(N+vec3(-g.x,0.,-g.y)*(.35+.65*nr+.0*nn));vec2 sh=shad(vP,N);float ca=caus(vP,1.)*mix(.08,1.,sh.x),nl=dot(M,uL);ao*=sh.y;
 vec3 o=al*(uLc*clamp((nl+.1)/1.1,0.,1.)*ca+amb(M)*ao);vec3 H=normalize(uL+V);float nh=max(dot(M,H),0.);o+=uLc*ca*(pow(nh,26.)*.028+smoothstep(.80,.93,texture(tG,p*2.6+.13).z)*pow(nh,9.)*.38*nn*(1.-mu));o+=tor(al,M,V);o=fin(o,vP);for(int i=0;i<4;i++){vec4 k=uMk[i];if(k.w<=0.)continue;float d=distance(vP.xz,k.xy)/k.z,w=max(fwidth(d)*1.6,.045),r=smoothstep(w,0.,abs(d-1.))+smoothstep(w*.8,0.,abs(d-.72))*.35+(1.-smoothstep(.0,1.,d))*.22;o=mix(o,uMc[i],clamp(r*k.w,0.,1.)*.85);}oC=vec4(o,1.);}`;
  /* 바위와 단단한 것 */
  const OB_VS = HD + `layout(location=0) in vec3 aP;layout(location=1) in vec4 aN;layout(location=2) in vec4 aC;layout(location=3) in vec4 iA;layout(location=4) in vec4 iB;layout(location=5) in vec4 iC;layout(location=6) in vec4 iD;layout(location=7) in vec4 iE;uniform mat4 uVP;out vec3 vP,vN,vQ;out vec4 vC,vI;out vec2 vA;
void main(){mat3 m=mat3(iA.xyz,iB.xyz,iC.xyz);vec3 t=vec3(iA.w,iB.w,iC.w);vP=m*aP+t;vN=m*(aN.xyz/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));vQ=aP;vC=aC;vI=vec4(iD.xyz,iE.x);vA=vec2(aN.w,vP.y-iE.y-dot(vP.xz-t.xz,iE.zw));gl_Position=uVP*vec4(vP,1.);}`;
  const OB_FS = HD + LIGHT + `in vec3 vP,vN,vQ;in vec4 vC,vI;in vec2 vA;uniform sampler2D tR,tQ;uniform vec3 uR0,uR1,uM0,uM1,uCo,uS0;uniform vec4 uKr;out vec4 oC;
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);if(dot(N,V)<-.2&&vC.w>.5)N=-N;gP=vP;float D=distance(uEye,vP);int k=int(vC.w+.5);vec3 Ng=cross(dFdx(vP),dFdy(vP));Ng/=max(length(Ng),1e-9);if(dot(Ng,N)<0.)Ng=-Ng;vec3 w=pow(abs(normalize(N*.55+Ng))+.02,vec3(4.));w/=w.x+w.y+w.z;vec3 q=(k==0?vP:vP)*uKr.x+vI.x*.37;
 vec4 ax=texture(tR,q.zy),ay=texture(tR,q.xz),az=texture(tR,q.xy),a=ax*w.x+ay*w.y+az*w.z,b=texture(tQ,q.zy)*w.x+texture(tQ,q.xz)*w.y+texture(tQ,q.xy)*w.z;
 vec3 gn=vec3(0.,ax.y-.5,ax.x-.5)*w.x+vec3(ay.x-.5,0.,ay.y-.5)*w.y+vec3(az.x-.5,az.y-.5,0.)*w.z;float nr=1.-smoothstep(4.,12.,D);
 vec4 e=vec4(.5);if(nr>0.){vec3 r=q*4.7+.3;vec4 x=texture(tR,r.zy),y=texture(tR,r.xz),z=texture(tR,r.xy);e=mix(vec4(.5),x*w.x+y*w.y+z*w.z,nr);gn+=(vec3(0.,x.y-.5,x.x-.5)*w.x+vec3(y.x-.5,0.,y.y-.5)*w.y+vec3(z.x-.5,z.y-.5,0.)*w.z)*.55*nr;}
 vec3 base=pow(vC.rgb,vec3(2.2)),al;float ro=.82,me=0.,co=0.,st=1.,gl0=0.;
 if(k==0){al=mix(uR0,uR1,smoothstep(.25,.75,b.x*.6+b.y*.4))*(.42+.85*a.z)*mix(.3,1.,a.w)*(.72+.56*e.z)*vI.w*(base/vec3(.2195));}
 else if(k==4){al=base*(.62+.5*a.z)*(.8+.4*e.z);al*=mix(.75,1.,a.w);st=.6;ro=.9;}
 else if(k==2){float g=texture(uNz,vec2(vQ.x*.9+vQ.z*.7,vQ.y*4.+vQ.x*.3)).x;al=base*(.45+.7*g)*(.75+.4*a.z);st=.55;ro=.86;}
 else if(k==3){float r=smoothstep(.35,.62,b.y*.6+a.z*.4);al=mix(base,vec3(.19,.07,.03)*(.6+.8*b.x),r);me=.35*(1.-r);ro=mix(.5,.92,r);st=.5;}
 else if(k==5){al=base*(.82+.3*a.z);ro=.42;co=.7;st=.22;}
 else if(k==6){al=base;gl0=1.6;st=.1;}
 else{al=base*(.86+.24*b.x)*vI.w;ro=.55;st=.14;co=.25;}
 vec3 M=normalize(N-gn*uKr.y*st);float mo0=vI.y,cr=vI.z;
 /* 산호말, 따개비, 이끼, 앉은 모래 */
 if(mo0+cr>0.){float cm=smoothstep(.54,.64,b.w*.7+e.w*.15+.06)*cr;al=mix(al,uCo*(.55+.7*e.z)*(.7+.5*a.z),cm*.85);float bn=b.z*smoothstep(.45,.6,b.y+.1)*cr;al=mix(al,vec3(.56,.53,.47)*(.35+.9*b.z),smoothstep(.12,.3,bn));
  float up=M.y*.55+N.y*.4+(b.y-.5)*1.5+(e.z-.5)*.5,mo=smoothstep(.12,.72,up)*mo0*uKr.z;vec3 mc=mix(uM0,uM1,smoothstep(.3,.7,b.x+(e.x-.5)*.6))*(.45+.95*e.z);al=mix(al,mc,mo*.92);ro=mix(ro,.95,mo);co*=1.-mo;me*=1.-mo;
  float sd=smoothstep(.78,.97,N.y+(a.z-.55)*.45)*uKr.w*(.4+.6*mo0);al=mix(al,uS0*(.6+.5*e.z),sd*.6);}
 /* 바닥과 만나는 자리는 모래에 묻힌다 */
 float fy=vA.y-(a.z-.5)*.22-(b.y-.5)*.2,bu=1.-smoothstep(.0,.16,fy);al=mix(al,uS0*(.55+.6*e.z),bu*.8);
 float cv=mix(.35,1.,a.w)*(.55+.45*smoothstep(.1,.6,a.z)),ao=vA.x*mix(.6,1.,cv)*mix(.42,1.,smoothstep(-.05,.75,vA.y));vec2 sh=shad(vP,N);float ca=caus(vP,clamp(N.y*.9+.35,0.,1.1))*mix(.06,1.,sh.x);
 vec3 o=lit(al,M,V,ro,me,ao*sh.y,co,normalize(mix(N,M,.4)),ca*smoothstep(-.35,.25,N.y+.3),vec3(1.));o+=al*gl0;oC=vec4(fin(o,vP),1.);}`;
  /* 물풀과 산호 */
  const PL_VS = HD + `layout(location=0) in vec4 aB;layout(location=1) in vec4 aS;layout(location=2) in vec4 aO;layout(location=3) in vec4 aN;layout(location=4) in vec4 aC;layout(location=5) in vec4 iA;layout(location=6) in vec4 iB;uniform mat4 uVP;uniform vec4 uTm,uCu;uniform vec3 uEye;out vec3 vP,vN;out vec4 vC;out vec4 vU;
void main(){float u=aB.w,l=aS.y,t=uTm.x,c=cos(iB.x),s=sin(iB.x),ln=dot(aS.zw,aS.zw),lu=.4*u+.6*u*u;
 vec3 P=vec3(aS.z*lu,u*(1.-.3*u*min(ln,2.))-aN.w*u*u,aS.w*lu)*l,T=normalize(vec3(aS.z*(.4+1.2*u),1.-.6*u*min(ln,2.)-2.*aN.w*u,aS.w*(.4+1.2*u))),ax=vec3(T.z,0.,-T.x),o=aO.xyz,n=aN.xyz;float k=1./(1.+max(T.y,-.8));
 o+=cross(ax,o)+cross(ax,cross(ax,o))*k;n+=cross(ax,n)+cross(ax,cross(ax,n))*k;float so=step(1.5,aC.w),f=pow(u,1.5)*l*uTm.y*(1.-.75*so);P+=vec3(sin(t*1.3+aS.x*3.+iB.y-u*3.),.35*sin(t*1.1+aS.x*5.-u*2.),cos(t*1.05+aS.x*2.+iB.y-u*2.6))*.055*f;
 vec3 q=(aB.xyz+P+o)*iA.w;q.y*=iB.w;q=vec3(c*q.x+s*q.z,q.y,-s*q.x+c*q.z);n=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z);
 float y=max(q.y,0.),w=pow(y,1.3)*uTm.z*(aC.w>2.5?.25:1.);vec2 sw=vec2(sin(t*.8+iB.y+iA.x*.35-y*.55)+.5*sin(t*.43+iB.y*1.7+iA.z*.3),cos(t*.67+iB.y*.8+iA.z*.35-y*.5)+.5*sin(t*.39+iA.x*.4))*.05*w+uCu.xy*uCu.z*w*(1.+.14*sin(t*1.7+iA.x+iA.z-y));
 float m=length(sw),lm=min(m,y*.86);sw*=lm/max(m,1e-4);q.xz+=sw;q.y-=y-sqrt(max(y*y-lm*lm,.0));vec3 p=iA.xyz+q;vec2 e=p.xz-uEye.xz;float r=length(e);p.xz+=e/max(r,.05)*(1.-smoothstep(0.,.95,r))*smoothstep(0.,.5,y)*.55*(1.-smoothstep(.6,1.3,abs(p.y-uEye.y)));
 vP=p;vN=n;vC=aC;vU=vec4(u,aO.w,iB.z,y);gl_Position=uVP*vec4(p,1.);}`;
  const PL_FS = HD + LIGHT + `in vec3 vP,vN;in vec4 vC;in vec4 vU;uniform vec4 uGr;out vec4 oC;
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);float fc=dot(N,V)<0.?-1.:1.;N*=fc;gP=vP;float ty=vC.w,lf=1.-step(1.5,ty);vec4 n=texture(uNz,vec2(vU.y*.21+vC.r*7.+vU.z*3.,vU.x*2.1+vC.g*5.)),m=texture(uNz,vP.xz*.13+vP.y*.19+vU.z);
 vec3 c=pow(vC.rgb,vec3(2.2))*(.6+.8*n.x)*(.66+.68*m.y);c*=mix(vec3(1.),vec3(1.25,1.02,.72),(vU.z-.5)*.7);
 if(ty<.5){float a=abs(vU.y);c=mix(c,c*1.75+.006,(1.-smoothstep(.0,.16,a))*.45);c*=1.-.3*smoothstep(.82,1.,a);c*=.86+.28*texture(uNz,vec2(vU.y*1.3,vU.x*.9+vC.b*3.)).z;}
 if(ty>2.5)c*=.72+.6*texture(uNz,vP.xy*2.1+vP.z).x;
 /* 잎에 앉은 먼지와 잔이끼 */
 c=mix(c,uGr.rgb,smoothstep(.55,.85,m.x*.6+n.z*.4)*lf*uGr.w*max(N.y*fc,0.));N=normalize(N+(n.yzw-.5)*.75);
 vec2 sh=shad(vP,N*.3+vec3(0.,.4,0.));float ca=caus(vP,.95)*mix(.16,1.,sh.x),a=dot(N,uL),ao=mix(.34,1.,smoothstep(-.05,.85,vU.w))*mix(.55,1.,sh.y);
 vec3 o=c*(uLc*ca*(max(a,0.)*.78+max(-a,0.)*.2*lf+.12)+amb(N)*.85+amb(-N)*.3)*ao;o+=lf*pow(c,vec3(.85))*vec3(1.1,1.,.4)*uLc*ca*max(-a,0.)*.34*ao;vec3 H=normalize(uL+V);o+=uLc*ca*pow(max(dot(N,H),0.),30.)*.05*lf+env(reflect(-V,N),.35)*(.02+.2*pow(1.-max(dot(N,V),0.),5.))*ao;o+=tor(c,N,V);
 oC=vec4(fin(o,vP),1.);}`;
  const NO_FS = HD + 'void main(){}';
  /* 떠다니는 것들: 먼지(점), 모래 구름·거품·먹물·먹이(판) */
  const DU_VS = HD + `layout(location=0) in vec4 aP;uniform mat4 uVP;uniform vec3 uEye;uniform vec4 uD,uE;out vec2 vA;void main(){float S=uD.x;vec3 h=aP.xyz*S+vec3(uE.x*(.6+aP.w),-uD.y*(.02+.035*aP.w),uE.y*(.6+aP.w))+vec3(sin(uD.y*.23+aP.w*50.),sin(uD.y*.17+aP.w*70.),cos(uD.y*.2+aP.w*60.))*.22;vec3 p=mod(h-uEye+S*.5,S)-S*.5;float r=length(p)/(S*.5);p+=uEye;gl_Position=uVP*vec4(p,1.);float s=(.006+.02*pow(fract(aP.w*37.),4.))*uD.z;gl_PointSize=max(1.4,s*uD.w/gl_Position.w);vA=vec2((1.-smoothstep(.55,1.,r))*smoothstep(.02,.1,r)*min(1.,s*uD.w/gl_Position.w/1.4)*step(p.y,uE.z),0.);}`;
  const DU_FS = HD + `in vec2 vA;uniform vec4 uC;out vec4 oC;void main(){float r=length(gl_PointCoord*2.-1.),a=(1.-smoothstep(.1,1.,r))*vA.x*uC.a;oC=vec4(uC.rgb*a,a*.4);}`;
  const PT_VS = HD + `layout(location=0) in vec4 iP;layout(location=1) in vec4 iQ;layout(location=2) in vec4 iC;layout(location=3) in vec4 iR;uniform mat4 uVP;uniform vec3 uRi,uUp;out vec2 vS;out vec3 vP;out vec4 vC,vQ;out vec2 vR;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;float c=cos(iQ.z),s=sin(iQ.z);vec2 r=vec2(c*q.x-s*q.y,s*q.x+c*q.y)*vec2(1.,iQ.w);vS=q;vP=iP.xyz+(uRi*r.x+uUp*r.y)*iP.w;vC=iC;vQ=iQ;vR=iR.xy;gl_Position=uVP*vec4(vP,1.);}`;
  const PT_FS = HD + LIGHT + `in vec2 vS;in vec3 vP;in vec4 vC,vQ;in vec2 vR;out vec4 oC;
void main(){gP=vP;float t=vQ.x,r=length(vS),a=0.;vec3 c=vC.rgb,V=normalize(uEye-vP);float lt=1.;
 if(t<.5){vec4 n=texture(uNz,vS*.17+vR.y),e=texture(uNz,vS*.43-vR.y);float d=1.-smoothstep(.15,1.,r+(n.x-.5)*.75+(e.y-.5)*.4);a=d*d*(3.-2.*d);vec3 N=normalize(vec3(0.,.5,0.)+(n.yzw-.5)*1.6);c*=(uLc*(max(dot(N,uL),0.)*.55+.25)+amb(N))*(.75+.5*e.z);c+=tor(vC.rgb,V,V)*.6;a*=smoothstep(0.,.3,vP.y-vR.x);}
 else if(t<1.5){float w=fwidth(r)*1.4,e=1.-smoothstep(1.-w,1.,r),rim=smoothstep(.55,.97,r);vec2 h=vS-vec2(-.32,.42),g=vS-vec2(.3,-.45);float s=1.-smoothstep(.08,.26,length(h)),s2=1.-smoothstep(.05,.3,length(g));a=e*(.06+rim*.55+s+s2*.35);c=mix(uSky*1.3+.1,vec3(1.6),max(s,rim*.35))*c;}
 else if(t<2.5){float w=fwidth(r);a=1.-smoothstep(1.-w*1.5,1.,r);vec3 n=normalize(uEye-vP);vec3 N=normalize(vec3(vS.x,vS.y,sqrt(max(0.,1.-r*r))));c*=uLc*(.35+.65*max(0.,N.y))+amb(vec3(0.,N.y,0.));}
 else if(t<3.5){a=exp(-r*r*3.2)*(1.-smoothstep(.8,1.,r));c*=1.;}
 else if(t<4.5){float w=fwidth(r)*1.5,q=abs(r-.82);a=(1.-smoothstep(.06,.06+w,q))+.16*(1.-smoothstep(.8,.82,r));}
 else{vec2 p=vec2(abs(vS.x),vS.y+.17)*1.22;float h=p.x*p.x+pow(1.25*p.y-sqrt(p.x+.0004),2.),w=fwidth(h)*.8;a=1.-smoothstep(1.-w,1.+w,h);c=mix(c,vec3(1.,.82,.84),.75*(1.-smoothstep(.05,.2,length(vS-vec2(-.42,.4)))));}
 a*=vC.a;if(a<.003)discard;c=(t>2.5)?c:fin(c,vP);oC=vec4(c*a,t>2.5&&t<3.5?0.:a);}`;
  /* 빛기둥 */
  const SH_VS = HD + `uniform mat4 uVP;uniform vec3 uEye,uL;uniform vec4 uD;out vec2 vS;out vec3 vP;out float vH;float h1(float n){return fract(sin(n*127.1)*43758.5453);}
void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);float i=float(gl_InstanceID),S=uD.x;vec2 g=vec2(h1(i+.3),h1(i+7.7)),w=(fract(g-uEye.xz/S)-.5)*S;vec3 a=vec3(uEye.x+w.x,uD.y,uEye.z+w.y),d=-uL;float len=(uD.y-uD.z)/uL.y*(.65+.35*h1(i+3.1));vec3 sd=normalize(cross(d,uEye-a-d*dot(uEye-a,d)));float wd=mix(.35,1.5,h1(i+5.))*(.75+.7*q.y);vP=a+d*len*q.y+sd*(q.x*2.-1.)*wd;vS=vec2(q.x*2.-1.,q.y);vH=i;gl_Position=uVP*vec4(vP,1.);}`;
  const SH_FS = HD + LIGHT + `in vec2 vS;in vec3 vP;in float vH;uniform float uA;out vec4 oC;void main(){vec3 q=vP-uEye;float D=length(q);vec2 s=vP.xz-uL.xz/uL.y*(vP.y-uRs.z);vec4 n=texture(uNz,vec2(vH*.137+uFg.w*.021,vH*.31+vS.x*.09+uFg.w*.013));float a=exp(-vS.x*vS.x*3.6)*(1.-abs(vS.x))*pow(1.-vS.y,.85)*smoothstep(0.,.1,vS.y);float sk=texture(uNz,vec2(vS.x*.11*(1.-.35*vS.y)+vH*.53,uFg.w*.03+vH*.17)).z;a*=smoothstep(.4,.8,n.x*.6+n.y*.4)*(.25+1.1*smoothstep(.35,.75,sk))*smoothstep(1.5,7.,D)*exp(-D*uFg.x*.9);float ph=max(0.,dot(normalize(q),uL));a*=.55+.9*ph*ph;oC=vec4(uRc*a*uA,0.);}`;
  /* 오려낸 사진을 부풀린 물고기 */
  const PH_FS = HD + LIGHT + `in vec3 vP,vN;in vec4 vU,vA,vC;uniform sampler2D uT1;uniform float uGl;out vec4 oC;void main(){vec4 t=texture(uT1,vU.xy,max(0.,vU.z-.45)*5.);if(t.a<.03)discard;gP=vP;vec3 N=normalize(vN),V=normalize(uEye-vP);vec3 c=pow(t.rgb/t.a,vec3(2.2));vec2 sh=shad(vP,N);float ca=caus(vP,clamp(N.y*.7+.55,0.,1.))*mix(.15,1.,sh.x),nl=dot(N,uL);vec3 o=c*(uLc*ca*(.3+.34*clamp((nl+.3)/1.3,0.,1.))+amb(N)*.8);vec3 H=normalize(uL+V);o+=uLc*ca*pow(max(0.,dot(N,H)),60.)*.1+env(reflect(-V,N),.3)*(.02+.3*pow(1.-max(0.,dot(N,V)),5.))+tor(c,N,V);o=mix(fin(o,vP),vec3(1.),uGl);oC=vec4(o*t.a,t.a);}`;

  const CS = 9.6, CN = 32, FULL_VS = null; void FULL_VS;
  class World {
    constructor(cv, o) {
      o = o || {}; this.o = o; this.cv = cv; this.lite = !!o.lite; this.g = new FT.GL(cv, { max: o.max || 40, attr: { alpha: false, antialias: o.aa !== false, preserveDrawingBuffer: !!o.keep, powerPreference: o.power || 'high-performance' } });
      this.cam = { x: 0, y: 1.5, z: 6, yaw: 0, pitch: 0, fov: 1.08 }; this.t = 0; this.pal = null; this.up(); this.g.onback = () => { this.gone = 1; this.up(); if (this.env) { const e = this.env; this.env = null; this.set(e); } if (this.onback) this.onback(); };
    }
    /* 그래픽 메모리에 늘 올려 두는 것 */
    up() {
      const g = this.g, gl = g.gl, n = this.lite ? 512 : 1024; this.mesh = {}; this.ch = new Map(); this.mt = gl.createVertexArray(); g.mt = this.mt;
      this.list = [['ca', CA_VS, CA_FS], ['bg', BG_VS, BG_FS], ['fl', FL_VS, FL_FS], ['ob', OB_VS, OB_FS], ['pl', PL_VS, PL_FS], ['oc', OB_VS, NO_FS], ['pc', PL_VS, NO_FS], ['du', DU_VS, DU_FS], ['pt', PT_VS, PT_FS], ['sh', SH_VS, SH_FS]]; g.warm(this.list.concat(A.bakes, [['fish', FISH_VS, FT.g3.FISH_FS], ['fishc', FISH_VS, NO_FS]]));
      this.bn = n; this.tx = null; this.cn = this.lite ? 256 : 512; this.ct = this.target(this.cn, gl.RG8, 1); this.sn = this.lite ? 1024 : 2048; this.sA = this.shadow(this.sn); this.sB = this.shadow(this.sn);
      const R = rng('ca'), wv = (sd) => { const a = []; for (let i = 0; i < 9; i++) { let kx, ky, k; do { kx = Math.round((R() * 2 - 1) * 8); ky = Math.round((R() * 2 - 1) * 8); k = hypot(kx, ky); } while (k < 2.2 || k > 8.2); a.push(kx, ky, .5 / (TAU * k * k), (R() < .5 ? -1 : 1) * 1.15 * sqrt(k)); } return new Float32Array(a); }; this.wv = [wv(1), wv(2)];
      const c = new Uint16Array(CN * CN * 6); let q = 0; for (let j = 0; j < CN; j++) for (let i = 0; i < CN; i++) { const a = j * (CN + 1) + i; c[q++] = a; c[q++] = a + CN + 1; c[q++] = a + 1; c[q++] = a + 1; c[q++] = a + CN + 1; c[q++] = a + CN + 2; } this.ci = gl.createBuffer(); gl.bindVertexArray(null); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ci); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, c, gl.STATIC_DRAW);
      this.ib = gl.createBuffer(); this.ibn = 0; const D = new Float32Array((this.lite ? 420 : 900) * 4), r2 = rng('dust'); for (let i = 0; i < D.length; i++) D[i] = r2(); this.du = this.vao({ v: D }, [4]);
      this.pb = gl.createBuffer(); this.pa = new Float32Array(1400 * 16); this.pv = gl.createVertexArray(); gl.bindVertexArray(this.pv); gl.bindBuffer(gl.ARRAY_BUFFER, this.pb); gl.bufferData(gl.ARRAY_BUFFER, this.pa.byteLength, gl.DYNAMIC_DRAW); for (let i = 0; i < 4; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 64, i * 16); gl.vertexAttribDivisor(i, 1); } gl.bindVertexArray(null);
    }
    target(n, f, mip) { const gl = this.g.gl, t = gl.createTexture(), fb = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, mip ? Math.log2(n) + 1 : 1, f, n, n); const p = (a, b) => gl.texParameteri(gl.TEXTURE_2D, a, b); p(gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); p(gl.TEXTURE_MAG_FILTER, gl.LINEAR); p(gl.TEXTURE_WRAP_S, gl.REPEAT); p(gl.TEXTURE_WRAP_T, gl.REPEAT); if (this.g.af) gl.texParameterf(gl.TEXTURE_2D, this.g.af.TEXTURE_MAX_ANISOTROPY_EXT, 4); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return { t, fb, n }; }
    shadow(n) { const gl = this.g.gl, t = this.g.depth(n), fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, t, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return { t, fb }; }
    vao(m, lay, use) { const gl = this.g.gl, a = gl.createVertexArray(), b = gl.createBuffer(), st = lay.reduce((p, c) => p + c, 0) * 4; gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, m.v, use || gl.STATIC_DRAW); let o = 0; lay.forEach((n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, st, o); o += n * 4; }); let e = null; if (m.i) { e = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.i, gl.STATIC_DRAW); } gl.bindVertexArray(null); return { a, b, e, n: m.i ? m.i.length : m.v.length * 4 / st, ty: m.i instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT }; }
    /* 재질 굽기: 한 번에 하나씩 */
    bake() { if (this.tx && this.tx.ok) return 1; const T = this.tx || (this.tx = { ok: 0, step: 0 }), g = this.g, n = this.bn, L = [['sand', 0], ['grain', 1], ['peb', 1], ['rock', 1]], q = L[T.step]; if (q) { T[q[0]] = A.bake(g, q[0], n, q[1]); T.step++; } if (T.step >= L.length) T.ok = 1; return T.ok; }
    /* 다 준비됐나. 0~1 */
    ready() { const g = this.g; if (!g.warmed()) return .25 * g.warmth(); if (!this.bake()) return .3 + .1 * this.tx.step; const m = this.near(1); return m >= 1 ? 1 : .7 + .29 * m; }

    /* ───── 땅과 물건 ───── */
    set(env) {
      if (this.env === env) return; this.env = env; const gl = this.g.gl; for (const c of this.ch.values()) if (c.a) { gl.deleteVertexArray(c.a); gl.deleteBuffer(c.b); } this.ch.clear(); const L = (this.land = FT.land(env)); this.sdirty = 1; this.cu = [0, 0, 0];
      const mat = (r) => { const M = M4.chain(M4.ry(r.yaw), M4.rx(r.rx || 0), M4.rz(r.rz || 0), M4.sc(r.sx, r.sy, r.sz)); return M; };
      L.rocks.forEach((r) => { if (!r.f) r.f = this.row(mat(r), r, [r.sd, r.mo, r.cr], r.to); r.R = max(r.sx, r.sy, r.sz) * 1.15; }); L.solids.forEach((q) => { if (!q.f) q.f = this.row(M4.chain(M4.ry(q.yaw), M4.rx(q.rx || 0), M4.rz(q.rz || 0), M4.sc(q.s, q.s, q.s)), q, [q.sd, q.mo == null ? .8 : q.mo, q.cr == null ? .5 : q.cr], 1); });
      this.extra = this.extra || []; this.pads(L); this.bits = new Map(); this.light(); }
    /* 물건 한 개를 그릴 값 20개 */
    row(M, p, k, to) { const L = this.land, h = L.h(p.x, p.z), e = .4, sx = (L.h(p.x + e, p.z) - L.h(p.x - e, p.z)) / (2 * e), sz = (L.h(p.x, p.z + e) - L.h(p.x, p.z - e)) / (2 * e); return new Float32Array([M[0], M[1], M[2], p.x, M[4], M[5], M[6], p.y, M[8], M[9], M[10], p.z, k[0], k[1], k[2], 0, to == null ? 1 : to, h, sx, sz]); }
    pads(L) { this.pad = (L.pads || []).map((p) => { const M = M4.chain(M4.ry(p.yaw), M4.rx((p.c - .5) * .1), M4.sc(p.s, p.s, p.s)), f = new Float32Array([M[0], M[1], M[2], p.x, M[4], M[5], M[6], L.ys - .03, M[8], M[9], M[10], p.z, p.c * 9, 0, 0, 0, 1, -99, 0, 0]); return { f, x: p.x, y: L.ys, z: p.z, R: p.s, k: 'pad' }; }); }
    chunk(i, j) {
      const k = i * 1000 + j; let c = this.ch.get(k); if (c) return c; const L = this.land, gl = this.g.gl, n = CN + 1, st = CS / CN, ox = i * CS, oz = j * CS, m = n + 2, H = new Float32Array(m * m); for (let b = 0; b < m; b++) for (let a = 0; a < m; a++) H[b * m + a] = L.h(ox + (a - 1) * st, oz + (b - 1) * st);
      const Q = CN / 2 + 1, W = new Float32Array(Q * Q * 4); for (let b = 0; b < Q; b++) for (let a = 0; a < Q; a++) W.set(L.mat(ox + a * st * 2, oz + b * st * 2), (b * Q + a) * 4);
      const B = new ArrayBuffer(n * n * 12), F = new Float32Array(B), I = new Int8Array(B), U = new Uint8Array(B); let lo = 1e9, hi = -1e9; for (let b = 0; b < n; b++) for (let a = 0; a < n; a++) { const o = b * n + a, h = H[(b + 1) * m + a + 1], nx = (H[(b + 1) * m + a] - H[(b + 1) * m + a + 2]) / (2 * st), nz2 = (H[b * m + a + 1] - H[(b + 2) * m + a + 1]) / (2 * st), l = 1 / sqrt(nx * nx + nz2 * nz2 + 1); F[o * 3] = h; I[o * 12 + 4] = nx * l * 127; I[o * 12 + 5] = nz2 * l * 127; if (h < lo) lo = h; if (h > hi) hi = h; const a2 = min(a >> 1, Q - 2), b2 = min(b >> 1, Q - 2), u = a / 2 - a2, v = b / 2 - b2, w = (b2 * Q + a2) * 4; for (let e = 0; e < 4; e++) U[o * 12 + 8 + e] = clamp(lerp(lerp(W[w + e], W[w + 4 + e], u), lerp(W[w + Q * 4 + e], W[w + Q * 4 + 4 + e], u), v), 0, 1) * 255; }
      const a = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, B, gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 1, gl.FLOAT, false, 12, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.BYTE, true, 12, 4); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, 12, 8); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ci); gl.bindVertexArray(null);
      c = { a, b, x: ox + CS / 2, z: oz + CS / 2, y: (lo + hi) / 2, r: hypot(CS * .71, (hi - lo) / 2 + .1), ox, oz }; this.ch.set(k, c); return c;
    }
    /* 가까운 땅을 미리 만든다. 얼마나 됐는지 돌려준다 */
    near(all) {
      const c = this.cam, R = this.vis, n = Math.ceil(R / CS), ci = floor(c.x / CS), cj = floor(c.z / CS), W = []; for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) { const x = (ci + i + .5) * CS - c.x, z = (cj + j + .5) * CS - c.z, d = hypot(x, z); if (d < R + CS * .7) W.push([d - (x * sin(c.yaw) - z * cos(c.yaw)) * .5, ci + i, cj + j]); } W.sort((a, b) => a[0] - b[0]); let made = 0, have = 0; const t0 = performance.now();
      for (const [, i, j] of W) { if (this.ch.has(i * 1000 + j)) { have++; continue; } if (made && performance.now() - t0 > (all ? 24 : 5)) break; this.chunk(i, j); made++; have++; } if (this.ch.size > 260) { const gl = this.g.gl; for (const [k, q] of this.ch) if (hypot(q.x - c.x, q.z - c.z) > R + CS * 5) { gl.deleteVertexArray(q.a); gl.deleteBuffer(q.b); this.ch.delete(k); } } this.want = W; return have / W.length;
    }
    /* 모양 하나 가져오기: r0h 바위(자세히), r0 바위(가볍게), w:gamtae:1 물풀, 나머지는 things.js */
    get(k) {
      let m = this.mesh[k]; if (m !== undefined) return m; if (this.made && !this.rush) return null; this.made = 1; let d = null, wd = 0;
      if (/^p\dl?$/.test(k)) { const i = +k[1], lo = k.length > 2; d = A.boulder(60 + i, lo ? 3 : this.lite ? 4 : 6, .16, [.52, .6, .44, .56, .48, .62, .5, .58][i], [[138, 136, 126], [206, 200, 186], [148, 104, 66], [74, 78, 80], [112, 120, 102], [172, 126, 92], [98, 92, 84], [184, 168, 140]][i]); }
      else if (/^r\d+h?$/.test(k)) { const i = parseInt(k.slice(1), 10), hi = /h$/.test(k); d = A.boulder(i + 1, hi ? (this.lite ? 16 : 24) : 8, i < 6 ? 1 : i < 9 ? .32 : .85, i > 8 ? .42 : 1); }
      else if (k[0] === 'w' && k[1] === ':') { const p = k.split(':'); d = A.weed(p[1], +p[2], p[3] === 'l'); wd = 1; }
      else if (k === 'tetra') d = A.tetra(); else if (FT.thingMesh) d = FT.thingMesh(k); if (!d) return (this.mesh[k] = null); m = this.vao(d, wd ? [4, 4, 4, 4, 4] : [3, 4, 4]); m.wd = wd; return (this.mesh[k] = m);
    }
    /* ───── 빛 ───── */
    light() {
      const P = this.pal; if (!P || !this.land) return; const sea = this.env === 'sea', w = new Float32Array(12); P.w.forEach((c, i) => w.set(inv(c), i * 3)); const sun = lin(P.sun), w0 = lin(P.w[0]), w1 = lin(P.w[1]), w2 = lin(P.w[2]), sa = lin(P.sand[0]), v = P.am, dir = nz([-.34, .9, -.27]), T = (c, k, a) => c.map((q) => q * k + (a || 0));
      this.L = { dir, sun: sun.map((q, i) => q * P.si * [.98, 1, .93][i]), sky: T(w0, .62, .1).map((q) => q * v), hor: T(w1, .72, .05).map((q) => q * v), gnd: [0, 1, 2].map((i) => (sa[i] * .2 + w2[i] * .3 + .012) * v), box: dir, boxc: sun.map((q) => q * P.si * .5), w, fg: [P.den, sea ? .29 : .33, sea ? .9 : .75, 0], rs: [1, 1, this.land.ys, .34], su: [...dir, P.ray], rc: inv(P.sun).map((q) => min(1.4, q) * (.35 + .65 * v)), ka: sea ? [1.75, 1, .9] : [1.15, 1, 1.45], de: [sea ? .085 : .06, -.6, 1.15 / this.sn, 1], to: [0, 0, -1, 0], ca: this.ct.t, sh: this.sB.t, sm: null };
      this.sand = P.sand.map((c) => T(lin(c), .62)); this.K = { sky: inv(P.sky[0]).map((q) => q * .95), hz: inv(P.sky[1]).map((q) => q * .85), fl: T(sa, .16 * v) }; const sr = 1.333; let sx = dir[0] * sr, sz = dir[2] * sr; const l = hypot(sx, sz); if (l > .97) { sx *= .97 / l; sz *= .97 / l; } this.K.sd = [sx, sqrt(1 - sx * sx - sz * sz), sz]; this.vis = min(sea ? 46 : 30, 3.5 / P.den); this.sdirty = 1;
      this.mats = sea ? { r0: '#57493f', r1: '#9a8a78', m0: '#5a5a2a', m1: '#33401f', co: '#a4627a', mu: '#5b5a4c', pb: [1.15, 1.02, .86], k: [.4, 2.1, .8, .5] } : { r0: '#55503f', r1: '#99927c', m0: '#58712a', m1: '#33481b', co: '#6f7050', mu: '#4a4028', pb: [1.05, 1.02, .92], k: [.4, 1.7, .9, .3] };
    }
    setPal(P) { this.pal = P; this.light(); }

    /* ───── 카메라 ───── */
    size(w, h) { if (this.cv.width !== w) this.cv.width = w; if (this.cv.height !== h) this.cv.height = h; this.w = w; this.h = h; }
    look() {
      const c = this.cam, as = this.w / this.h, f = c.fov, cy = cos(c.yaw), sy = sin(c.yaw), cp = cos(c.pitch), sp = sin(c.pitch), F = [sy * cp, sp, -cy * cp], R = [cy, 0, sy], U = [-sy * sp, cp, cy * sp], ro = c.roll || 0; if (ro) { const a = cos(ro), b = sin(ro); for (let i = 0; i < 3; i++) { const r = R[i], u = U[i]; R[i] = r * a + u * b; U[i] = u * a - r * b; } }
      const v = [R[0], U[0], -F[0], 0, R[1], U[1], -F[1], 0, R[2], U[2], -F[2], 0, -(R[0] * c.x + R[1] * c.y + R[2] * c.z), -(U[0] * c.x + U[1] * c.y + U[2] * c.z), F[0] * c.x + F[1] * c.y + F[2] * c.z, 1], ty = tan(f / 2), tx = ty * as; this.F = F; this.Ri = R; this.U = U; this.tx2 = tx; this.ty2 = ty; this.vp = M4.mul(M4.persp(f, as, c.near || .06, c.far || 90), v); this.eye = [c.x, c.y, c.z];
      const n = (a, b, s) => { const l = hypot(1, s); return [0, 1, 2].map((i) => (F[i] * s + a[i] * b) / l); }; this.fr = [n(R, -1, tx), n(R, 1, tx), n(U, -1, ty), n(U, 1, ty)]; return this.vp;
    }
    /* 공 하나가 화면에 걸리나 */
    sees(x, y, z, r) { const c = this.cam, a = x - c.x, b = y - c.y, d = z - c.z; for (const n of this.fr) if (n[0] * a + n[1] * b + n[2] * d < -r) return false; return true; }
    /* 화면의 점에서 나가는 방향 (x, y는 0~1) */
    ray(x, y) { const a = (x * 2 - 1) * this.tx2, b = (1 - y * 2) * this.ty2, d = [0, 1, 2].map((i) => this.F[i] + this.Ri[i] * a + this.U[i] * b), l = hypot(...d); return d.map((v) => v / l); }
    /* 바닥이나 바위에 닿는 곳 */
    cast(d, far) { const L = this.land, c = this.cam, f = far || 60; let t = .3, s = .3, o = [0, 0, 0]; while (t < f) { const x = c.x + d[0] * t, y = c.y + d[1] * t, z = c.z + d[2] * t, h = L.h(x, z); if (y > L.ys) return { t: (L.ys - c.y) / d[1], x, y: L.ys, z, top: 1 }; if (y < h) { let a = t - s, b = t; for (let i = 0; i < 9; i++) { const m = (a + b) / 2; if (c.y + d[1] * m < L.h(c.x + d[0] * m, c.z + d[2] * m)) b = m; else a = m; } return { t: b, x: c.x + d[0] * b, y: c.y + d[1] * b, z: c.z + d[2] * b, floor: 1 }; } if (L.push(x, y, z, 0, o)) return { t, x, y, z, rock: 1, h }; s = clamp((y - h) * .35, .08, 1.2); t += s; } return null; }
    /* 세계의 점 → 화면(0~1), 앞에 있으면 w>0 */
    at(x, y, z) { const m = this.vp, w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w * .5 + .5, .5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w * .5, w]; }

    /* ───── 보이는 것 모으기 ───── */
    gather(sh) {
      const c = this.cam, L = this.land, V = this.vis, Q = new Map(), G2 = this.G2 || (this.G2 = new Float32Array(20 * 9000)); let n = 0; const add = (k, s, d) => { let a = Q.get(k); if (!a) Q.set(k, (a = [])); a.push([d, s]); }, seen = sh ? (x, y, z, r) => abs(x - this.sc[0]) < this.sr + r + 3 && abs(z - this.sc[2]) < this.sr + r + 3 : (x, y, z, r) => this.sees(x, y, z, r), fy = this.h / (2 * this.ty2);
      const ob = (o, k, hi) => { const d = hypot(o.x - c.x, o.y - c.y, o.z - c.z), r = o.R || 1; if (d - r > V || !seen(o.x, o.y, o.z, r)) return; if (!sh && r / max(d, .1) * fy < 1.2) return; add(hi && !sh && r / max(d - r, .3) * fy > 46 ? k + 'h' : k, o.f, d); };
      for (const r of L.rocks) ob(r, 'r' + r.k, 1); for (const q of L.solids) { if (!q.R) q.R = (FT.thingR && FT.thingR[q.k] || 1.5) * q.s; ob(q, q.k); } for (const q of this.extra) if (q.f) ob(q, q.k); if (!sh && this.dyn) for (const q of this.dyn) ob(q, q.k); if (!sh) { for (const p of this.pad) ob(p, 'pad'); this.debris(ob); }
      const wl = this.lite ? 7 : 14, wd = (w) => { const d = hypot(w.x - c.x, w.z - c.z), r = 1.6 * w.s + (w.t === 'mojaban' || w.t === 'budeul' ? 3 * w.s : 0); if (d - r > V * .94 || !seen(w.x, w.y + r * .6, w.z, r)) return; if (!w.f) w.f = new Float32Array([w.x, w.y, w.z, w.s, w.yaw, w.ph, w.c, w.g == null ? 1 : w.g]); add('w:' + w.t + ':' + w.v + (d > wl || sh ? ':l' : ''), w.f, d); };
      for (const w of L.weeds) wd(w); for (const w of this.grow || []) wd(w);
      const out = []; for (const [k, a] of Q) { a.sort((p, q) => p[0] - q[0]); const m = this.get(k) || (/h$/.test(k) && k[0] === 'r' && this.get(k.slice(0, -1))) || (k.slice(-2) === ':l' && this.mesh[k.slice(0, -2)]); if (!m) continue; const fl = m.wd ? 8 : 20; if ((n + a.length * fl) > G2.length) break; out.push({ m, o: n, n: a.length, wd: m.wd, d: a[0][0], k }); for (const [, f] of a) { G2.set(f, n); n += fl; } }
      return { out: out.sort((a, b) => a.d - b.d), n };
    }
    /* 바닥에 흩어진 잔돌과 조개껍데기: 가까운 칸만 */
    debris(ob) {
      const c = this.cam, L = this.land, C = 4, n = 3, ci = floor(c.x / C), cj = floor(c.z / C), sea = this.env === 'sea'; for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
        const a = ci + i, b = cj + j, k = a * 4096 + b; let q = this.bits.get(k); if (!q) { if (this.bitm > 2) continue; this.bitm = (this.bitm || 0) + 1; q = []; const R = rng('bit' + this.env + k), mm = L.mat((a + .5) * C, (b + .5) * C), m = (sea ? 7 + 30 * mm[0] : 10 + 34 * mm[0]) * (1 - .6 * mm[1]) | 0; for (let e = 0; e < m; e++) { const x = (a + R()) * C, z = (b + R()) * C, h = L.h(x, z), t = R(), kind = sea ? (t < .62 ? 'r' + (6 + (R() * 3 | 0)) : t < .84 ? 'scal' : t < .93 ? 'clam' : t < .975 ? 'sora' : 'star') : (t < .9 ? 'r' + (6 + (R() * 3 | 0)) : t < .97 ? 'leaf' : 'mussel'), r = kind[0] === 'r' ? .03 + .13 * pow(R(), 2.4) : kind === 'star' ? .2 + R() * .1 : kind === 'leaf' ? .16 + R() * .1 : .07 + R() * .08, nn = L.nrm(x, z), M = M4.chain(M4.rx(nn[2] * .9 + (R() - .5) * .3), M4.rz(-nn[0] * .9 + (R() - .5) * .3), M4.ry(R() * TAU), M4.sc(r, r * (kind[0] === 'r' ? .55 + R() * .3 : 1), r)), o = { x, y: h + (kind[0] === 'r' ? r * .18 : r * .06), z, R: r }; o.f = this.row(M, o, [R() * 30, kind[0] === 'r' ? R() * .5 : 0, kind[0] === 'r' && sea ? R() * .7 : 0], .8 + R() * .5); o.f[17] = h - (kind[0] === 'r' ? 0 : 1); o.k = kind; q.push(o); } /* 손에 잡힐 듯한 자갈: 자갈밭에만 */ const pn = (sea ? 58 : 78) * (this.lite ? .45 : 1); for (let e = 0; e < pn; e++) { const x = (a + R()) * C, z = (b + R()) * C, t = R(), u = R(), w1 = R() * TAU, w2 = (R() - .5) * .5, w3 = (R() - .5) * .5; if (L.mat(x, z)[0] < .25 + t * .55) continue; const h = L.h(x, z), r = .045 + .125 * pow(u, 2.6), nn = L.nrm(x, z), o = { x, y: h + r * .16, z, R: r, nr: 1, k: 'p' + (t * 97 % 8 | 0) }; o.f = this.row(M4.chain(M4.rx(nn[2] * .9 + w2), M4.rz(-nn[0] * .9 + w3), M4.ry(w1), M4.sc(r * (1 + .5 * ((t * 31) % 1)), r, r)), o, [t * 30, 0, 0], .72 + ((t * 53) % 1) * .5); o.f[17] = h - .3; q.push(o); } this.bits.set(k, q); }
        const e = max(abs((a + .5) * C - c.x), abs((b + .5) * C - c.z)), hi = e < 5.2, lo = e < 9.5; for (const o of q) if (!o.nr) ob(o, o.k); else if (hi) ob(o, o.k); else if (lo) ob(o, o.k + 'l');
      } if (this.bits.size > 400) for (const k of this.bits.keys()) { this.bits.delete(k); if (this.bits.size < 200) break; }
    }
    /* 모은 것 그리기. P: [물건 프로그램, 물풀 프로그램] */
    pass(S, P, pre) {
      const g = this.g, gl = g.gl; let cur = null; for (const q of S.out) { const wd = q.wd, k = wd ? P[1] : P[0]; if (cur !== k) { cur = k; pre(k, g.use(g.prog(k)), wd); } gl.bindVertexArray(q.m.a); gl.bindBuffer(gl.ARRAY_BUFFER, this.ib); const st = wd ? 32 : 80, l0 = wd ? 5 : 3, m = wd ? 2 : 5; for (let i = 0; i < m; i++) { gl.enableVertexAttribArray(l0 + i); gl.vertexAttribPointer(l0 + i, 4, gl.FLOAT, false, st, q.o * 4 + i * 16); gl.vertexAttribDivisor(l0 + i, 1); } gl.drawElementsInstanced(gl.TRIANGLES, q.m.n, q.m.ty, 0, q.n); }
    }
    upload(S) { const gl = this.g.gl; gl.bindBuffer(gl.ARRAY_BUFFER, this.ib); const by = S.n * 4; if (by > this.ibn) { this.ibn = max(by, 1 << 18) * 1.5 | 0; gl.bufferData(gl.ARRAY_BUFFER, this.ibn, gl.DYNAMIC_DRAW); } if (S.n) gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.G2, 0, S.n); }

    /* ───── 그림자 ───── */
    shade() {
      const c = this.cam, g = this.g, gl = g.gl, r = this.sr = this.lite ? 14 : 18, st = 3, x = Math.round(c.x / st) * st, z = Math.round(c.z / st) * st, y = this.land.h(x, z), k = x + ',' + z; if (this.sk === k && !this.sdirty) return; if (this.sk !== k || this.sdirty) { this.sk = k; this.sdirty = 0; } this.sc = [x, y, z];
      const D = this.L.dir, X = nz([D[1], -D[0], 0]), Y = [D[1] * X[2] - D[2] * X[1], D[2] * X[0] - D[0] * X[2], D[0] * X[1] - D[1] * X[0]], dn = 26, dt = (a) => a[0] * x + a[1] * y + a[2] * z, V = [X[0] / r, Y[0] / r, -D[0] / dn, 0, X[1] / r, Y[1] / r, -D[1] / dn, 0, X[2] / r, Y[2] / r, -D[2] / dn, 0, -dt(X) / r, -dt(Y) / r, dt(D) / dn, 1]; this.lv = V; const B = [.5, 0, 0, 0, 0, .5, 0, 0, 0, 0, .5, 0, .5, .5, .4985, 1]; this.L.sm = M4.mul(B, V);
      const S = this.gather(1); this.upload(S); gl.bindFramebuffer(gl.FRAMEBUFFER, this.sA.fb); gl.viewport(0, 0, this.sn, this.sn); gl.depthMask(true); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 3); g.begin({ vp: V, eye: this.eye }, this.L); this.pass(S, ['oc', 'pc'], (k2, u, wd) => { if (wd) this.sway(u); }); gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindVertexArray(null); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    sway(u) { const gl = this.g.gl, c = this.cu; gl.uniform4f(u.uTm, this.t, 1, this.env === 'sea' ? 1 : .5, 0); gl.uniform4f(u.uCu, c[0], c[1], c[2] * .3, 0); }
    /* 물고기 그림자를 얹는다 */
    casts(F) { const g = this.g, gl = g.gl, n = this.sn; gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.sA.fb); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.sB.fb); gl.blitFramebuffer(0, 0, n, n, 0, 0, n, n, gl.DEPTH_BUFFER_BIT, gl.NEAREST); gl.bindFramebuffer(gl.FRAMEBUFFER, this.sB.fb); gl.viewport(0, 0, n, n); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); const c = this.sc, r = this.sr; for (const f of F) if (f.q && f.o && abs(f.x - c[0]) < r && abs(f.z - c[2]) < r && !(f.o.bury && f.o.bury[0] > .5)) g.cast(f.q, f.o, this.lv); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
    /* 물결빛 그물 */
    caustic() { const g = this.g, gl = g.gl, P = g.prog('ca'), u = P.u, n = this.cn, m = this.lite ? 56 : 88; gl.useProgram(P.p); gl.bindFramebuffer(gl.FRAMEBUFFER, this.ct.fb); gl.viewport(0, 0, n, n); gl.disable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.bindVertexArray(this.mt); gl.uniform3f(u.uC, this.t * .8, m, n); for (let i = 0; i < 2; i++) { gl.uniform4fv(u.uWa, this.wv[i]); gl.uniform4f(u.uM, i ? 0 : 1, i, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, m * m * 6); } gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, this.ct.t); gl.generateMipmap(gl.TEXTURE_2D); }

    /* ───── 한 화면 ───── o: {t, fish: [{q, o, x, y, z}], parts: Float32Array, np, torch} */
    draw(o) {
      const g = this.g, gl = g.gl; if (g.lost || !this.pal || !this.land) return false; this.t = o.t || 0; this.made = 0; this.bitm = 0; this.look(); const L = this.L, c = this.cam, cu = this.land.cur(c.x, c.z), k = this.cu; for (let i = 0; i < 3; i++) k[i] = lerp(k[i], cu[i], .04);
      L.fg[3] = this.t; L.rs[0] = this.w; L.rs[1] = this.h; L.to = o.torch ? [...this.F, o.torch] : [0, 0, -1, 0]; this.near(); this.caustic(); this.shade(); this.casts(o.fish || []);
      gl.viewport(0, 0, this.w, this.h); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.CULL_FACE); gl.depthMask(true); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); g.begin({ vp: this.vp, eye: this.eye }, L);
      const T = this.tx, bind = (i, t) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); }; bind(6, T.sand[0]); bind(7, T.grain[0]); bind(8, T.grain[1]); bind(9, T.peb[0]); bind(10, T.peb[1]); bind(11, T.rock[0]); bind(12, T.rock[1]); const M = this.mats, sd = this.sand, v3 = (u, n, x) => gl.uniform3fv(u[n], x);
      /* 바위, 물건, 물풀 */
      const S = this.gather(0); this.upload(S); this.stat = { inst: S.out.reduce((p, q) => p + q.n, 0), tri: S.out.reduce((p, q) => p + q.n * q.m.n / 3, 0), sets: S.out.length };
      this.pass(S, ['ob', 'pl'], (key, u, wd) => { if (wd) { this.sway(u); const s = sd[1]; gl.uniform4f(u.uGr, s[0] * .8, s[1] * .8, s[2] * .8, .45); return; } gl.uniform1i(u.tR, 11); gl.uniform1i(u.tQ, 12); v3(u, 'uR0', lin(M.r0)); v3(u, 'uR1', lin(M.r1)); v3(u, 'uM0', lin(M.m0)); v3(u, 'uM1', lin(M.m1)); v3(u, 'uCo', lin(M.co)); v3(u, 'uS0', sd[0]); gl.uniform4fv(u.uKr, M.k); });
      /* 바닥 */
      let u = g.use(g.prog('fl')); ['tS', 'tG', 'tK', 'tA', 'tB', 'tR', 'tQ'].forEach((n, i) => gl.uniform1i(u[n], 6 + i)); v3(u, 'uS0', sd[0]); v3(u, 'uS1', sd[1]); v3(u, 'uS2', sd[2]); v3(u, 'uMu', lin(M.mu)); v3(u, 'uPb', M.pb); v3(u, 'uRk', lin(M.r1)); const sea = this.env === 'sea'; gl.uniform4f(u.uKn, 1.5, sea ? .95 : .8, sea ? .028 : .032, .55); let nc = 0; { const mk = this.mkb || (this.mkb = [new Float32Array(16), new Float32Array(12)]), l = o.marks || []; mk[0].fill(0); for (let i = 0; i < 4 && i < l.length; i++) { mk[0].set([l[i].x, l[i].z, l[i].r, l[i].a], i * 4); mk[1].set(l[i].c || [1, 1, .94], i * 3); } if (u.uMk) gl.uniform4fv(u.uMk, mk[0]); if (u.uMc) gl.uniform3fv(u.uMc, mk[1]); }
      for (const [, i, j] of this.want) { const q = this.ch.get(i * 1000 + j); if (!q || !this.sees(q.x, q.y, q.z, q.r)) continue; gl.uniform4f(u.uO, q.ox, q.oz, CS / CN, CN + 1); gl.bindVertexArray(q.a); gl.drawElements(gl.TRIANGLES, CN * CN * 6, gl.UNSIGNED_SHORT, 0); nc++; } this.stat.chunk = nc;
      /* 물 */
      u = g.use(g.prog('bg')); gl.depthMask(false); const tx = this.tx2, ty = this.ty2; v3(u, 'uR', this.Ri.map((q) => q * tx)); v3(u, 'uU', this.U.map((q) => q * ty)); v3(u, 'uF', this.F); v3(u, 'uK0', this.K.sky); v3(u, 'uK1', this.K.hz); v3(u, 'uSd', this.K.sd); v3(u, 'uFl', this.K.fl); gl.uniform4f(u.uWv, sea ? 1.05 : .55, this.pal.ray * 1.6, 1, 0); gl.bindVertexArray(this.mt); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthMask(true);
      if (o.mid) o.mid(this);
      /* 물고기 */
      const F = (o.fish || []).filter((f) => f.q && f.o && this.sees(f.x, f.y, f.z, (f.L || 1) * .9)); F.forEach((f) => (f.dist = hypot(f.x - c.x, f.y - c.y, f.z - c.z))); F.sort((a, b) => b.dist - a.dist); for (const f of F) if (f.dist < this.vis) { if (f.q.ph) this.photoFish(f.q, f.o); else g.fish(f.q, f.o); if (f.hat) this.hat(f); }
      /* 떠다니는 것 */
      gl.enable(gl.BLEND); gl.depthMask(false); u = g.use(g.prog('du')); const rc = L.rc; gl.uniform4f(u.uD, 13, this.t, 1, this.h / (2 * ty)); gl.uniform4f(u.uE, this.drift ? this.drift[0] : 0, this.drift ? this.drift[1] : 0, this.land.ys, 0); gl.uniform4f(u.uC, min(1, rc[0]), min(1, rc[1]), min(1, rc[2]), .5); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.bindVertexArray(this.du.a); gl.drawArrays(gl.POINTS, 0, this.du.n); this.drift = [((this.drift || [0])[0] || 0) + k[0] * k[2] * .006, ((this.drift || [0, 0])[1] || 0) + k[1] * k[2] * .006];
      u = g.use(g.prog('sh')); gl.blendFunc(gl.ONE, gl.ONE); gl.uniform4f(u.uD, 34, this.land.ys, c.y - 5, 0); gl.uniform1f(u.uA, this.pal.ray * .34); gl.bindVertexArray(this.mt); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.lite ? 26 : 44);
      if (o.np) { gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.bindBuffer(gl.ARRAY_BUFFER, this.pb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.pa, 0, o.np * 16); u = g.use(g.prog('pt')); v3(u, 'uRi', this.Ri); v3(u, 'uUp', this.U); gl.bindVertexArray(this.pv); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, o.np); }
      gl.depthMask(true); if (o.top) o.top(this); gl.bindVertexArray(null); return true;
    }
    /* 오려 낸 사진을 도톰하게 부풀린 물고기 */
    photo(im, sp) { const g = this.g, m = FT.puff(im, { flat: /^(flat|ray)$/.test((sp && sp.art && sp.art.k) || ''), wide: FT.halfWide(sp) }); return { ph: 1, va: this.vao(m, [3, 3, 4, 4, 4]), t: g.tex(m.c, 0, 0, { pre: 1 }), m: { kd: 0, piv: {} }, lo: m.lo, hi: m.hi, top: () => (im.headY || .1) }; }
    /* 성탄절 산타 모자 */
    hat(f) { const m = this.get('hat'); if (!m || f.q.ph) return; const lo = f.q.md, x = .13, y = f.q.m.B && f.q.m.B.Y ? f.q.m.B.Y(x, 1) : lo.hi[1] * .6, s = .11, M = M4.chain(f.o.m, M4.tr(x, y * .92, 0), M4.rz(.25), M4.sc(s, s, s)); this.one(m, M); }
    /* 물건 하나를 바로 그린다 (모자, 낚싯바늘…) */
    one(m, M, tone) {
      const g = this.g, gl = g.gl, u = g.use(g.prog('ob')), sd = this.sand, T = this.mats, v3 = (n, x) => gl.uniform3fv(u[n], x); gl.activeTexture(gl.TEXTURE11); gl.bindTexture(gl.TEXTURE_2D, this.tx.rock[0]); gl.activeTexture(gl.TEXTURE12); gl.bindTexture(gl.TEXTURE_2D, this.tx.rock[1]); gl.uniform1i(u.tR, 11); gl.uniform1i(u.tQ, 12); v3('uR0', lin(T.r0)); v3('uR1', lin(T.r1)); v3('uM0', lin(T.m0)); v3('uM1', lin(T.m1)); v3('uCo', lin(T.co)); v3('uS0', sd[0]); gl.uniform4fv(u.uKr, T.k); const f = this.o1 || (this.o1 = new Float32Array(20)); f.set([M[0], M[1], M[2], M[12], M[4], M[5], M[6], M[13], M[8], M[9], M[10], M[14], 0, 0, 0, 0, tone == null ? 1 : tone, -99, 0, 0]);
      gl.bindVertexArray(m.a); gl.bindBuffer(gl.ARRAY_BUFFER, this.b1 || (this.b1 = gl.createBuffer())); gl.bufferData(gl.ARRAY_BUFFER, f, gl.DYNAMIC_DRAW); for (let i = 0; i < 5; i++) { gl.enableVertexAttribArray(3 + i); gl.vertexAttribPointer(3 + i, 4, gl.FLOAT, false, 80, i * 16); gl.vertexAttribDivisor(3 + i, 1); } gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.drawElementsInstanced(gl.TRIANGLES, m.n, m.ty, 0, 1); gl.enable(gl.BLEND);
    }
    photoFish(q, o) {
      const g = this.g, gl = g.gl, P = g.prog('ph', FISH_VS, PH_FS), u = g.use(P); gl.uniform1i(u.uT1, 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, q.t); gl.uniformMatrix4fv(u.uM, false, o.m); gl.uniform4f(u.uSw, o.ph, o.amp, o.k || 5.1, o.bend || 0); gl.uniform4f(u.uSx, .01, .1, 0, 0); gl.uniform1i(u.uKd, 0); gl.uniform1f(u.uPu, 0); const I = new Float32Array(64); for (let i = 0; i < 4; i++) I.set(M4.id(), i * 16); gl.uniformMatrix4fv(u.uPt, false, I); gl.uniform1f(u.uGl, o.glow || 0);
      gl.bindVertexArray(q.va.a); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawElements(gl.TRIANGLES, q.va.n, q.va.ty, 0);
    }
  }
  FT.World = World;
})(typeof window !== 'undefined' ? window : globalThis);
