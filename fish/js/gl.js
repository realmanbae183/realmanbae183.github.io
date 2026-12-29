/* 3D로 그리는 부분(WebGL2). 바깥 라이브러리 없이 돈다.
   const g = new FT.GL(canvas, {alpha}); g.begin(카메라, 빛); g.fish(...); */
(function (G) {
  'use strict';
  const FT = G.FT, { clamp, lerp, ss, lum, dark } = FT.u, { rgb, rng, mix } = FT;
  const PI = Math.PI, TAU = PI * 2, { sin, cos, abs, min, max, pow, sqrt, tan } = Math;

  /* ───── 행렬 (세로 우선) ───── */
  const M4 = {
    id: () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
    mul(a, b) { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; },
    tr: (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1], sc: (x, y, z) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1],
    rx(a) { const c = cos(a), s = sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; }, ry(a) { const c = cos(a), s = sin(a); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; }, rz(a) { const c = cos(a), s = sin(a); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; },
    persp(f, as, n, r) { const t = 1 / tan(f / 2), k = 1 / (n - r); return [t / as, 0, 0, 0, 0, t, 0, 0, 0, 0, (r + n) * k, -1, 0, 0, 2 * r * n * k, 0]; },
    pt(m, p) { const x = p[0], y = p[1], z = p[2], w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w, (m[1] * x + m[5] * y + m[9] * z + m[13]) / w, (m[2] * x + m[6] * y + m[10] * z + m[14]) / w, w]; },
    chain: (...a) => a.reduce((p, q) => M4.mul(p, q)),
  };
  FT.M4 = M4;
  const lin = (c) => { c = rgb(c); return [pow(c[0] / 255, 2.2), pow(c[1] / 255, 2.2), pow(c[2] / 255, 2.2)]; };
  FT.lin = lin;

  /* ───── 셰이더 ───── */
  const LIGHT = `
precision highp sampler2DShadow;
/* uFg: 흐려지는 정도, 물결빛 크기, 물결빛 세기, 시간 / uRs: 화면 너비, 높이, 수면 높이, 가장자리 어둡기 / uSu: 해 방향, 해 둘레 밝기
   uTo: 손전등 방향, 세기 / uDe: 깊이에 따라 어두워지는 정도, 기준 높이, 그림자 번짐, 그림자 켜기 / uKa: 빛깔마다 흐려지는 비율 */
uniform vec3 uEye,uL,uLc,uSky,uHor,uGnd,uBx,uBxc,uW[4]; uniform vec4 uFg,uRs,uSu,uTo,uDe; uniform vec3 uRc,uKa; uniform mat4 uSM; uniform sampler2D uNz,uCa; uniform sampler2DShadow uSh; vec3 gP=vec3(0.);
vec3 env(vec3 r,float ro){float y=r.y;vec3 c=y>0.?mix(uHor,uSky,smoothstep(0.,.55+ro*.5,y)):mix(uHor,uGnd,smoothstep(0.,.45+ro*.5,-y));float s=smoothstep(.66-ro*.75,.9+ro*.1,dot(r,uBx));return c+uBxc*s*(1.-.6*ro);}
vec3 amb(vec3 n){float u=n.y*.5+.5;return mix(uGnd,mix(uHor,uSky,smoothstep(.35,1.,u)),smoothstep(0.,.55,u));}
float dep(vec3 p){return exp(-max(0.,uDe.y-p.y)*uDe.x);}
/* 물결이 모아 준 빛 */
float caus(vec3 p,float up){if(uFg.z<=0.)return 1.;vec2 q=p.xz-uL.xz/uL.y*p.y;float c=texture(uCa,q*uFg.y).r*2.6+texture(uCa,q*uFg.y*.47+vec2(.31,.57)).g*2.4;return mix(1.,.3+.72*c,clamp(uFg.z*up*exp(-max(0.,uRs.z-p.y)*.035),0.,1.));}
/* x: 해가 닿는 정도, y: 위가 트인 정도 */
vec2 shad(vec3 p,vec3 n){if(uDe.w<=0.)return vec2(1.);vec4 h=uSM*vec4(p+n*.14,1.);vec3 s=h.xyz;float ed=max(abs(s.x-.5),abs(s.y-.5));if(ed>.495)return vec2(1.);
 float a=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));vec2 r=vec2(cos(a),sin(a)),t=vec2(-r.y,r.x);float e=uDe.z,w=e*7.;
#define SQ(v) texture(uSh,vec3(s.xy+(v),s.z))
 float o=SQ(r*e)+SQ(-r*e*.7)+SQ(t*e*.85)+SQ(-t*e),k=SQ(r*w)+SQ(-r*w*.6)+SQ(t*w*.8)+SQ(-t*w*.45);vec2 q=(r+t)*.7071,v=(r-t)*.7071;k+=SQ(q*w*.9)+SQ(-q*w*.5)+SQ(v*w*.7)+SQ(-v*w);
 float g=smoothstep(.495,.44,ed);return mix(vec2(1.),vec2(o*.25,.3+.7*(k+o*.5)*.1),g);}
/* 내가 든 손전등 */
vec3 tor(vec3 al,vec3 N,vec3 V){if(uTo.w<=0.)return vec3(0.);vec3 q=gP-uEye;float D=length(q),c=dot(q/max(D,1e-4),uTo.xyz),s=smoothstep(.80,.985,c)+.35*smoothstep(.6,.95,c);return al*vec3(1.,.96,.88)*uTo.w*s*(.25+.75*max(dot(N,V),0.))*exp(-D*uFg.x*uKa)/(1.+D*D*.035);}
vec3 lit(vec3 al,vec3 N,vec3 V,float ro,float me,float ao,float coat,vec3 Nc,float ca,vec3 ti){
 float nl=dot(N,uL),w=clamp((nl+.28)/1.28,0.,1.);w*=mix(1.,w,.35);vec3 d=al*(1.-me)*(uLc*w*ca*mix(1.,ao,.5)+amb(N)*ao);
 vec3 F0=mix(vec3(.036),al*ti,me);float nv=clamp(dot(N,V),.03,1.);vec3 F=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.)*.45;
 vec3 H=normalize(uL+V);float nh=clamp(dot(N,H),0.,1.),a=ro*ro,q=nh*nh*(a*a-1.)+1.,D=a*a/(3.1416*q*q),k=(ro+1.)*(ro+1.)/8.,l=max(nl,0.);
 vec3 s=uLc*ca*F*min(D,14.)*(l/(l*(1.-k)+k))/(nv*(1.-k)+k)*.25;vec3 o=d+s*ao+env(reflect(-V,N),ro)*F*mix(ao,1.,.25)*min(1.,ao*1.6)+tor(al*(1.-me*.6),N,V);
 if(coat>0.){float n2=clamp(dot(Nc,V),.03,1.),f=(.03+.5*pow(1.-n2,5.))*coat;float h2=clamp(dot(Nc,H),0.,1.);float d2=.0225*.0225/pow(h2*h2*(.0225*.0225*0.+.000506-1.)+1.,2.)/3.1416;o=o*(1.-f)+(env(reflect(-V,Nc),.12)*f+uLc*ca*min(d2,60.)*.05*coat*step(0.,dot(Nc,uL))*.12)*ao;}
 return o;}
/* 끝없는 물빛: 바라보는 쪽마다 다르다 */
vec3 wtr(vec3 d){float y=d.y;vec3 c=y>0.?mix(uW[1],uW[0],smoothstep(0.,1.,y*.62+y*y*.38)):mix(uW[1],mix(uW[2],uW[3],smoothstep(.12,.85,-y)),smoothstep(0.,.42,-y));float s=max(0.,dot(d,uSu.xyz));return c+uRc*uSu.w*(.2*s*s*s+.42*pow(s,22.));}
float vig(vec2 s){return 1.-uRs.w*smoothstep(.42,.98,length((s-vec2(.5,.46))*vec2(1.02,1.)));}
vec3 tm(vec3 c){c=max(c,0.);c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545));}
vec3 fin(vec3 c,vec3 p){if(uFg.x>0.){vec3 q=p-uEye;float D=length(q);vec3 d=q/max(D,1e-4),f=exp(-max(0.,D-.9)*uFg.x*uKa),w=wtr(d)*dep(uEye+d*min(D,12.));c=(c*dep(p)*f+w*(1.-f))*vig(vec2(gl_FragCoord.x/uRs.x,1.-gl_FragCoord.y/uRs.y));}return tm(c);}
`;
  const FISH_VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aU;layout(location=3) in vec4 aA;layout(location=4) in vec4 aC;
uniform mat4 uVP,uM,uPt[4];uniform vec4 uSw,uSx;uniform int uKd;uniform float uPu;out vec3 vP,vN;out vec4 vU,vA,vC;
float Z(float q){return uSw.y*(uSx.y+(1.05-uSx.y)*q*q)*sin(uSw.x-uSw.z*q)+uSw.w*(q-.35)*(q-.35);}
void main(){vec3 p=aP,n=aN;int k=int(aA.y+.5);if(k>0&&k<5){mat4 m=uPt[k-1];p=(m*vec4(p,1.)).xyz;n=mat3(m)*n;}
 if(uPu>0.&&k==0){float b=smoothstep(.03,.24,p.x)*(1.-smoothstep(.56,.84,p.x)),r=length(p.yz)/.2,g=1.+uPu*b*(p.y<0.?1.25:.55);p.y*=g;p.z*=1.+uPu*b*1.05;}
 if(uKd==0){float x=p.x,e=.012,z=Z(x),d=(Z(x+e)-Z(x-e))/(2.*e),c=1./sqrt(1.+d*d),s=d*c;p.z+=aA.z*uSx.x*sin(uSw.x-uSw.z*(x+.16)-aP.y*6.)+aA.z*uSx.z*sin(uSx.w-x*21.);p=vec3(x-p.z*s-(uSw.y*uSw.y*3.+uSw.w*uSw.w*.25)*x*x,p.y,z+p.z*c);n=vec3(n.x*c-n.z*s,n.y,n.x*s+n.z*c);}
 else if(uKd==1){float a=abs(p.y),q=sin(uSw.x-p.x*uSw.z-a*2.5),w=uSw.y*a*a*q,dw=uSw.y*2.*a*q*sign(p.y);p.z+=w+uSw.w*a*a;dw+=2.*uSw.w*p.y;n=normalize(n-vec3(0.,1.,0.)*dw*n.z);p.y+=smoothstep(.62,1.,p.x)*.05*sin(uSw.x*.5-p.x*4.);}
 else if(uKd==2){float q=aA.z;p.y+=q*uSw.y*sin(uSw.x-p.x*uSw.z+aA.y*1.9);p.z+=q*uSw.y*.8*cos(uSw.x*.83-p.x*uSw.z*.8+aA.y*2.3);if(q<=0.){float b=1.+uSw.w*sin(uSw.x)*smoothstep(.35,.6,p.x)*(1.-smoothstep(.8,1.,p.x));p.yz*=b;}}
 vec4 w=uM*vec4(p,1.);vP=w.xyz;vN=mat3(uM)*n;vU=aU;vA=aA;vC=aC;gl_Position=uVP*w;}`;
  const FISH_FS = `#version 300 es
precision highp float;in vec3 vP,vN;in vec4 vU,vA,vC;out vec4 oC;uniform sampler2D uT1,uT2,uT3;uniform vec3 uC0,uC1,uC2,uC3;uniform vec4 uS0,uS1,uS2,uS3,uBu,uTi;uniform vec3 uSa;uniform float uEx,uMo;uniform vec4 uGr;
${LIGHT}
float h21(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
/* 겹쳐진 비늘: 가장 앞 비늘이 위에 온다 */
void scl(vec2 p,out vec2 lo,out float ed,out vec2 id){float bs=1e9,k0=floor(p.y+.5);lo=vec2(0.);ed=1.;id=vec2(0.);for(int i=-1;i<=1;i++){float k=k0+float(i),dy=p.y-k;if(abs(dy)>=.98)continue;float of=mod(k,2.)*.5,rr=.66*sqrt(1.-dy*dy),m=ceil(p.x-of-rr),cx=m+of;if(cx<bs){bs=cx;lo=vec2(p.x-cx,dy);ed=cx+rr-p.x;id=vec2(m,k);}}}
void main(){int mt=int(vA.x+.5);vec3 N=normalize(vN),V=normalize(uEye-vP);float al=1.;vec3 c;gP=vP;vec2 sh=shad(vP,N);float ca=caus(vP,clamp(N.y*.7+.55,0.,1.))*mix(.12,1.,sh.x),so=mix(.45,1.,sh.y);
 if(mt==0){
  vec2 uv=vU.xy,bx=uv*uS2.xy;vec4 nz=texture(uNz,bx*2.3+uS3.zw),nf=texture(uNz,bx*9.);
  vec3 p1=dFdx(vP),p2=dFdy(vP);vec2 d1=dFdx(bx),d2=dFdy(bx);vec3 a1=cross(p2,N),a2=cross(N,p1),T=a1*d1.x+a2*d2.x,B=a1*d1.y+a2*d2.y;float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-24));T*=iv;B*=iv;
  vec4 rl=texture(uT2,uv);vec2 g=(rl.rg*255.-128.)/64.*uS2.w;vec2 sp=vU.zw;
  float fu=length(vec2(dFdx(sp.x),dFdy(sp.x))),fr=length(vec2(dFdx(sp.y),dFdy(sp.y))),fw=max(fu,fr),hs=uS1.w*rl.b,vis=hs*(1.-smoothstep(.22,.6,fw));
  float bk=vC.x<.5?uS2.z:0.,v=vA.w+((nz.x-.5)*.4+(nf.y-.5)*.14)*uMo;
  vec2 lo;float ed;vec2 id;vec2 uc=uv;float h1=.5,h2=.5,rim=0.;
  if(vis>.01){scl(sp,lo,ed,id);h1=h21(id+3.7);h2=h21(id.yx+11.3);rim=smoothstep(.17,.0,ed);
   float su=length(vec2(dFdx(bx.x),dFdy(bx.x)))/max(fu,1e-6),sv=length(vec2(dFdx(bx.y),dFdy(bx.y)))/max(fr,1e-6);uc=uv-vec2(lo.x*su,lo.y*sv)/uS2.xy;}
  vec2 wb=(nf.xw-.5)*.006/uS2.xy;vec4 pt=mix(texture(uT1,uv+wb),texture(uT1,uc),.4*vis);
  if(uS2.z>0.){float q=nz.x*.6+nf.y*.4;c=mix(mix(uC0,uC1,smoothstep(.3,.52,q)),uC2,smoothstep(.52,.75,q)*.8);}
  else c=mix(mix(uC0,uC1,smoothstep(uGr.x,uGr.y,v)),uC2,smoothstep(uGr.z,uGr.w,v));
  c=mix(c,pow(pt.rgb/max(pt.a,.004),vec3(2.2)),pt.a);c=mix(c,uC3,smoothstep(.0,.8,vC.z)*.96);float mo=.35+.65*uMo;c*=1.+.32*(nf.z-.5)*mo;vec4 n3=.5*(texture(uNz,bx*17.3)+texture(uNz,bx.yx*vec2(23.7,-23.7)+.4));n3=(n3-.5)*1.5+.5;c*=1.+.2*(n3.x-.5)*mo;c=mix(c,c*vec3(1.12,.97,.86),(nz.z-.35)*.8*mo);c*=1.+.22*(nz.y-.5)*mo;
  float tz=smoothstep(.0,.8,vC.z),be=smoothstep(.05,.62,v);float me=uS0.x*mix(.22,1.,smoothstep(-.95,-.2,v))*(1.-.6*pt.a)*(1.-tz)*(1.-.55*be);
  if(vis>.01){g.x+=vis*uS1.x*(.17-rim*1.15+(h1-.5)*.34);g.y+=vis*uS1.x*(-lo.y*.62+(h2-.5)*.34);float cen=smoothstep(.55,.05,length(lo-vec2(.28,0.)));c*=1.+vis*((h1-.5)*uS1.z*(.5+h2)-rim*uS1.y+cen*.2);c=mix(c,c*vec3(.80,.70,.62),vis*rim*.7);c*=1.-vis*uS1.y*.4*smoothstep(.12,-.4,lo.x+abs(lo.y)*.2);me=min(.92,me+vis*cen*.22*(.4+h2));}
  g+=((nf.xw-.5)*.55+(n3.yz-.5)*.75)*uS3.y*(1.-.75*vis);
  if(bk>0.){c=mix(c,vec3(.78,.76,.72)*(.9+.2*nz.y),.93);me*=.3;}c*=uEx;
  vec3 n2=normalize(N-T*g.x-B*g.y);float ro=clamp(uS0.z+hs*(1.-vis)*.1+(nf.x-.5)*.14,.12,.95);
  vec3 ir=.5+.5*cos(6.2832*(dot(n2,V)*1.15+nz.w*.7+h1*.22*vis+vec3(.02,.36,.68)));float iy=uS0.y*(1.-.85*be);vec3 ti=mix(vec3(1.),.55+ir*.9,iy);c=mix(c,c*(.75+.5*ir),iy*.5);
  if(uTi.w>0.){float q=smoothstep(uTi.w*1.25-.25,uTi.w*1.25,nz.x*.55+nf.y*.45);c=mix(mix(uTi.rgb,c,q),c,1.-min(1.,uTi.w*1.6))*(.75+.5*nz.y);}
  c=lit(c,n2,V,ro,me,rl.a*so,uS0.w*(1.-.9*tz),normalize(mix(N,n2,.4)),ca,ti);
 }else if(mt==1){
  float k=vU.z,h=vU.w,aw=max(fwidth(k),1e-4),sp=vC.x,jag=vC.y,br=vC.z,f=fract(k)-.5,vi=1.-smoothstep(.28,.7,aw);c=pow(texture(uT3,vU.xy).rgb,vec3(2.2));
  vec3 p1=dFdx(vP),p2=dFdy(vP);N=normalize(vN);if(dot(N,V)<0.)N=-N;float k1=dFdx(k),k2=dFdy(k);vec3 T=cross(p2,N)*k1+cross(N,p1)*k2;T*=inversesqrt(max(dot(T,T),1e-24));
  float w0=mix(.15,.05,h),r0=1.-smoothstep(w0-aw,w0+aw,abs(f)),b1=smoothstep(.15,.5,h)*br,b2=smoothstep(.48,.85,h)*br,g1=abs(f)-.21*b1,g2=abs(g1)-.1*b2,w1=mix(.14,.05,h),r1=1.-smoothstep(w1-aw,w1+aw,abs(g2)),ray=mix(r1,r0,sp)*vi;
  float t=fract(k+.5),li=1.-jag*pow(t,.75)*(1.-smoothstep(.94,1.,t))-(1.-sp)*.014*(1.-ray),eh=max(fwidth(h),.004);
  vec4 nf=texture(uNz,vec2(k*.21,h*.33)+uS3.zw);float mem=vA.w;al=mix(mem*(.84+.32*nf.x),min(1.,mem+.3),max(ray,1.-vi*.99)*mix(1.,.55,1.-vi));al=mix(1.,al,smoothstep(.0,.2,h));al*=1.-smoothstep(li-eh,li+eh,h);if(al<.01)discard;
  c*=mix(1.05,.78,ray)*(.86+.28*nf.y);float sl=mix(g2/max(w1,.01),f/max(w0,.01),sp)*ray;N=normalize(N-T*clamp(sl,-1.,1.)*.55*vi+T*(nf.z-.5)*.25);
  float a=dot(N,uL),fr=clamp((a+.35)/1.35,0.,1.),bk=clamp((-a+.45)/1.45,0.,1.);vec3 e=(amb(N)*.62+amb(-N)*.5)*so;if(uTi.w>0.)c=mix(c,uTi.rgb,uTi.w*.7);float nv=clamp(dot(N,V),.05,1.);
  c=c*(uLc*ca*(fr*.62+bk*.5*(1.-ray*.45))+e)+env(reflect(-V,N),.35)*(.028+.35*pow(1.-nv,5.))*(.5+uS0.w*.8)+tor(c,N,V);
 }else if(mt==2){
  vec2 q=vU.zw;float r=length(q),an=atan(q.y,q.x),pr=vA.w;vec3 ic=pow(vC.rgb,vec3(2.2));float sl=vC.w;
  float fb=texture(uNz,vec2(an*.319,r*.16+.3)).x,fc=texture(uNz,vec2(an*.955+.2,r*.4)).y;vec3 k=ic*(.22+.5*fb+.25*fc);k=mix(k,ic*.95+.05,smoothstep(.11,.02,abs(r-pr-.055))*.7);k*=mix(1.,.3,smoothstep(.68,1.0,r));k*=mix(.38,1.1,smoothstep(-.8,.55,q.y));
  float pd=length(vec2(q.x*(q.x<0.?.9:1.02),q.y*1.03));if(sl>.5&&sl<1.5)pd=max(length(q),(.18-q.y)*-1.+.0);if(sl>1.5&&sl<2.5)pd=max(abs(q.x)*.62,abs(q.y)*2.6);
  float ew=max(fwidth(r),.01);k=mix(vec3(.0025,.0035,.005),k,smoothstep(pr-ew-.015,pr+ew+.015,pd));k=mix(k,vec3(.006),smoothstep(.88,.97,r));
  float nl=dot(N,uL);c=k*(uLc*clamp((nl+.4)/1.4,0.,1.)*ca*.9+amb(N)*1.05);vec3 H=normalize(uL+V);float nv=clamp(dot(N,V),.05,1.);c+=env(reflect(-V,N),.04)*(.03+.8*pow(1.-nv,5.))*1.1+uLc*pow(clamp(dot(N,H),0.,1.),420.)*2.2*ca+tor(k+.012,N,V);
 }else{
  vec4 nz=texture(uNz,vU.zw*.23+uS3.zw);c=pow(vC.rgb,vec3(2.2))*(.8+.4*nz.x);float ro=.42,bp=.12;if(vA.w>1.5){vec4 q=texture(uNz,vU.zw*.71+.3);c=mix(c,uC0*.8,smoothstep(.5,.78,nz.x*.6+q.x*.4)*.6);c=mix(c,uC2,smoothstep(.58,.92,q.y)*.3);nz=.5*(q+texture(uNz,vU.zw*2.3));bp=.5;ro=uS0.z;}c*=uEx;
  c=lit(c,normalize(N+(nz.yzw-.5)*bp),V,ro,0.,vA.w>.9&&vA.w<1.5?.86:1.,vA.w>.9&&vA.w<1.5?uS0.w*.25:uS0.w,N,ca,vec3(1.));
 }
 /* 모래를 뒤집어쓴 자리 */
 if(uBu.x>0.&&mt!=2){vec4 a=texture(uNz,vP.xz*uBu.z*.42+uBu.w),b=texture(uNz,vP.xz*uBu.z*2.7);float q=a.x*.5+b.y*.3+a.w*.2,m=smoothstep(1.-uBu.x-.09,1.-uBu.x+.09,q);if(m>0.){vec3 sd=uSa*(.62+.5*b.z+.3*texture(uNz,vP.xz*uBu.z*9.).x);vec3 n=normalize(vec3((a.y-.5)*.9,1.,(b.w-.5)*.9));c=mix(c,sd*(uLc*max(dot(n,uL),0.)*ca+amb(n)*so)+tor(sd,n,V),m);if(mt==1&&al<.95)al=max(al,m*.98);}}
 c*=uBu.y;c=fin(c,vP);c=mix(c,vec3(1.),uS3.x);oC=vec4(c*al,al);}`;

  /* 등은 짙고 배는 은빛인, 물 가운데를 헤엄치는 무리 */

  const Z12 = new Float32Array(12), I16 = M4.id(), Z3 = [0, 0, 0];
  class GL {
    constructor(cv, o) {
      o = o || {}; this.cv = cv; const gl = (this.gl = cv.getContext('webgl2', Object.assign({ alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: 'default', preserveDrawingBuffer: !!o.keep }, o.attr || {})));
      if (!gl) throw new Error('webgl2'); this.o = o; this.mods = new Map(); this.max = o.max || 60; this.af = gl.getExtension('EXT_texture_filter_anisotropic'); this.progs = {}; this.noise(); this.vm = M4.id();
      cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; }); cv.addEventListener('webglcontextrestored', () => { this.lost = false; this.af = gl.getExtension('EXT_texture_filter_anisotropic'); this.mods.clear(); this.progs = {}; this.wait = {}; this.noise(); if (this.onback) this.onback(); });
    }
    /* 셰이더를 한꺼번에 맡겨 두고(warm) 다 되면 쓴다(prog) */
    start(k, vs, fs) { const gl = this.gl, p = gl.createProgram(), h = [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].map(([t, s]) => { const q = gl.createShader(t); gl.shaderSource(q, s); gl.compileShader(q); gl.attachShader(p, q); return q; }); gl.linkProgram(p); return { k, p, h }; }
    warm(L) { this.pext = this.gl.getExtension('KHR_parallel_shader_compile'); this.wait = this.wait || {}; L.forEach(([k, vs, fs]) => { if (!this.progs[k] && !this.wait[k]) this.wait[k] = this.start(k, vs, fs); }); this.wn = Object.keys(this.wait).length; }
    warmed() { for (const k in this.wait || {}) { const q = this.wait[k]; if (this.pext && !this.gl.getProgramParameter(q.p, this.pext.COMPLETION_STATUS_KHR)) return false; this.prog(k); if (!this.pext) return !Object.keys(this.wait).length; } return true; }
    warmth() { return this.wn ? 1 - Object.keys(this.wait || {}).length / this.wn : 1; }
    prog(k, vs, fs) {
      if (this.progs[k]) return this.progs[k]; const gl = this.gl, q = (this.wait && this.wait[k]) || this.start(k, vs, fs), p = q.p; if (this.wait) delete this.wait[k];
      if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) { const e = q.h.map((h) => gl.getShaderInfoLog(h)).join(' ') + ' ' + gl.getProgramInfoLog(p); throw new Error(k + ' ' + e); } q.h.forEach((h) => gl.deleteShader(h));
      const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0; for (let i = 0; i < n; i++) { const c = gl.getActiveUniform(p, i), nm = c.name.replace('[0]', ''); u[nm] = gl.getUniformLocation(p, c.name); }
      return (this.progs[k] = { p, u, f: -1 });
    }
    tex(src, w, h, o) {
      const gl = this.gl, t = gl.createTexture(); o = o || {}; gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!o.pre);
      if (src && src.getContext || src instanceof (G.ImageBitmap || Object) && !ArrayBuffer.isView(src)) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, src); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, src);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      const wr = o.rep ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wr); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wr); if (this.af) gl.texParameterf(gl.TEXTURE_2D, this.af.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t;
    }
    /* 이어 붙는 부드러운 잡티 그림 */
    noise() {
      const S = 256, d = new Uint8Array(S * S * 4); for (let c = 0; c < 4; c++) { const a = new Float32Array(S * S); let am = 1; for (let o = 0; o < 5; o++) { const n = 8 << o, R = rng('n' + c + o), g = new Float32Array(n * n); for (let i = 0; i < n * n; i++) g[i] = R(); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const fx = x / S * n, fy = y / S * n, xi = fx | 0, yi = fy | 0, u = ss(0, 1, fx - xi), v = ss(0, 1, fy - yi), x1 = (xi + 1) % n, y1 = (yi + 1) % n; a[y * S + x] += am * (lerp(lerp(g[yi * n + xi], g[yi * n + x1], u), lerp(g[y1 * n + xi], g[y1 * n + x1], u), v) - .5); } am *= .55; } let lo = 9, hi = -9; for (const q of a) { if (q < lo) lo = q; if (q > hi) hi = q; } for (let i = 0; i < S * S; i++) d[i * 4 + c] = clamp((a[i] / (hi - lo) * 1.25 + .5) * 255, 0, 255); }
      this.nz = this.tex(d, S, S, { rep: 1 }); this.t0 = this.tex(new Uint8Array([128, 128, 128, 255]), 1, 1, { rep: 1 }); this.d0 = this.depth(1);
    }
    /* 그림자를 재는 깊이 그림 */
    depth(n) { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, n, n); const p = (a, b) => gl.texParameteri(gl.TEXTURE_2D, a, b); p(gl.TEXTURE_MIN_FILTER, gl.LINEAR); p(gl.TEXTURE_MAG_FILTER, gl.LINEAR); p(gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); p(gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); p(gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); p(gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL); return t; }
    /* 어종 하나를 그래픽 메모리에 올린다. 오래 안 쓴 것부터 버린다 */
    model(sp, o) {
      o = o || {}; const W = o.W || 1024, key = sp.id + ':' + W + (o.hi ? '+' : ''); let q = this.mods.get(key); if (q) { this.mods.delete(key); this.mods.set(key, q); return q; }
      const md = FT.model(sp, o), sk = FT.skin(md, W); q = this.load(md, sk); this.mods.set(key, q);
      while (this.mods.size > this.max) { const [k, d] = this.mods.entries().next().value; this.mods.delete(k); this.free(d); } return q;
    }
    load(md, sk) {
      const gl = this.gl, va = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer(); gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, md.v, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, md.ix, gl.STATIC_DRAW); const nix = md.ix.length, by = md.ix.BYTES_PER_ELEMENT; const st = max(1, Math.round(md.n / 4200)) * 18, pt = []; for (let i = 0; i < md.v.length; i += st) pt.push(md.v[i], md.v[i + 1], md.v[i + 2]); md.pt = new Float32Array(pt); md.v = md.ix = null; /* 그래픽 메모리에 올렸으니 자리 재는 점만 남긴다 */
      [[0, 3, 0], [1, 3, 3], [2, 4, 6], [3, 4, 10], [4, 4, 14]].forEach(([l, n, f]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 72, f * 4); }); gl.bindVertexArray(null);
      const m = md.m, a = m.a, pel = a.pel, C = pel && !a.o0 ? [dark(m.C[0], .16), m.C[1], m.C[2]] : m.C, L1 = lum(C[1]), sv = a.sv == null ? clamp((L1 - .5) * 1.5 + (pel ? .2 : 0), 0, .7) * (a.slime ? .4 : 1) : a.sv;
      return { md, m, va, vb, ib, nOp: md.nOp, n: nix, ty: by === 4 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, bz: by, t1: this.tex(sk.col, 0, 0, { pre: 1 }), t2: this.tex(sk.rel, sk.W, sk.H), t3: this.tex(sk.fin),
        u: { tc: lin(FT.tone(mix(rgb(a.tc || a.fc || C[1]), C[1], .16))), C: C.map((c) => lin(FT.tone(c))), s0: [sv, a.ir == null ? .12 + sv * .35 : a.ir, a.ro == null ? (a.slime ? .3 : .4) : a.ro, a.coat == null ? 1 : a.coat], s1: [a.sb == null ? .62 : a.sb, a.se == null ? .42 : a.se, a.sj == null ? .5 : a.sj, a.sc ? (a.sa == null ? 1 : a.sa) : 0], s2: [m.tx[1] - m.tx[0], 2 * m.S, m.flat ? 1 : 0, a.rl == null ? 1 : a.rl], mo: a.mo == null ? (pel ? .3 : 1) : a.mo, gr: a.gr || (pel ? [-.7, -.12, 0, .5] : [-.95, -.12, 0, .82]), mic: a.mic == null ? (pel ? .16 : a.sc ? .3 : .26) : a.mic, sd: [m.sp.id.length * .137 % 1, (m.sp.id.charCodeAt(0) * 13 + m.sp.id.charCodeAt(1)) * .0177 % 1] } };
    }
    free(d) { const gl = this.gl; gl.deleteVertexArray(d.va); gl.deleteBuffer(d.vb); gl.deleteBuffer(d.ib); [d.t1, d.t2, d.t3].forEach((t) => gl.deleteTexture(t)); }
    begin(cam, L) { this.cam = cam; this.L = L; this.fr = (this.fr || 0) + 1; }
    use(P) {
      const gl = this.gl, u = P.u, L = this.L; gl.useProgram(P.p); if (P.f === this.fr) return u; P.f = this.fr;
      gl.uniformMatrix4fv(u.uVP, false, this.cam.vp); gl.uniform3fv(u.uEye, this.cam.eye); const v = (n, x) => u[n] && gl.uniform3fv(u[n], x); v('uL', L.dir); v('uLc', L.sun); v('uSky', L.sky); v('uHor', L.hor); v('uGnd', L.gnd); v('uBx', L.box); v('uBxc', L.boxc); if (u.uW) gl.uniform3fv(u.uW, L.w || Z12); if (u.uRs) gl.uniform4fv(u.uRs, L.rs || [1, 1, 0, 0]); if (u.uSu) gl.uniform4fv(u.uSu, L.su || [0, 0, 0, 0]); v('uRc', L.rc || [0, 0, 0]); if (u.uFg) gl.uniform4fv(u.uFg, L.fg || [0, 0, 0, 0]); if (u.uTo) gl.uniform4fv(u.uTo, L.to || [0, 0, 1, 0]); if (u.uDe) gl.uniform4fv(u.uDe, L.de || [0, 0, 0, 0]); v('uKa', L.ka || [1, 1, 1]); if (u.uSM) gl.uniformMatrix4fv(u.uSM, false, L.sm || I16);
      gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, this.nz); if (u.uNz) gl.uniform1i(u.uNz, 3); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, L.ca || this.t0); if (u.uCa) gl.uniform1i(u.uCa, 4); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, L.sh || this.d0); if (u.uSh) gl.uniform1i(u.uSh, 5); return u;
    }
    /* 그림자 그림에 물고기 모양만 찍는다 */
    cast(q, o, vp) { const gl = this.gl, P = this.prog('fishc', FISH_VS, '#version 300 es\nprecision highp float;void main(){}'), u = P.u; gl.useProgram(P.p); gl.uniformMatrix4fv(u.uVP, false, vp); gl.uniformMatrix4fv(u.uM, false, o.m); gl.uniform4f(u.uSw, o.ph || 0, o.amp || 0, o.k == null ? 5.1 : o.k, o.bend || 0); gl.uniform4f(u.uSx, o.fl || 0, o.hd == null ? .1 : o.hd, o.fw || 0, o.fp || 0); gl.uniform1i(u.uKd, q.m.kd || 0); gl.uniform1f(u.uPu, o.puff || 0); const pt = new Float32Array(64), I = M4.id(); for (let i = 0; i < 4; i++) pt.set((o.part && o.part[i]) || I, i * 16); gl.uniformMatrix4fv(u.uPt, false, pt); const v = q.ph ? q.va : { a: q.va, n: q.n, ty: q.ty }; gl.bindVertexArray(v.a); gl.drawElements(gl.TRIANGLES, v.n, v.ty, 0); }
    /* 물고기 한 마리. q: model()이 준 것, o: {m, ph, amp, k, bend, fl, part, coat, glow, bury: [덮인 정도, 무늬 크기, 씨앗], sand, ex: 밝기, puff, tint: [r, g, b, 세기]} */
    fish(q, o) {
      const gl = this.gl, P = this.prog('fish', FISH_VS, FISH_FS), u = this.use(P), s = q.u;
      gl.uniform1i(u.uT1, 0); gl.uniform1i(u.uT2, 1); gl.uniform1i(u.uT3, 2); [q.t1, q.t2, q.t3].forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); });
      const bu = o.bury; gl.uniform4f(u.uBu, bu ? bu[0] : 0, o.ex == null ? 1 : o.ex, bu ? bu[1] : 1, bu ? bu[2] : 0); gl.uniform3fv(u.uSa, o.sand || Z3); gl.uniform4fv(u.uTi, o.tint || [0, 0, 0, 0]); gl.uniform1f(u.uPu, o.puff || 0);
      gl.uniformMatrix4fv(u.uM, false, o.m); gl.uniform4f(u.uSw, o.ph || 0, o.amp || 0, o.k == null ? 5.1 : o.k, o.bend || 0); gl.uniform4f(u.uSx, o.fl || 0, o.hd == null ? .1 : o.hd, o.fw || 0, o.fp || 0); gl.uniform1i(u.uKd, q.m.kd || 0);
      const pt = new Float32Array(64), I = M4.id(); for (let i = 0; i < 4; i++) pt.set((o.part && o.part[i]) || I, i * 16); gl.uniformMatrix4fv(u.uPt, false, pt);
      gl.uniform3fv(u.uC0, s.C[0]); gl.uniform3fv(u.uC1, s.C[1]); gl.uniform3fv(u.uC2, s.C[2]); gl.uniform3fv(u.uC3, s.tc); gl.uniform4f(u.uS0, s.s0[0], s.s0[1], s.s0[2], s.s0[3] * (o.coat == null ? 1 : o.coat)); gl.uniform4fv(u.uS1, s.s1); gl.uniform4fv(u.uS2, s.s2); gl.uniform1f(u.uEx, q.m.ex || 1); gl.uniform1f(u.uMo, s.mo); gl.uniform4fv(u.uGr, s.gr); gl.uniform4f(u.uS3, o.glow || 0, s.mic, s.sd[0], s.sd[1]);
      gl.bindVertexArray(q.va); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawElements(gl.TRIANGLES, q.nOp, q.ty, 0); if (q.n > q.nOp && !o.nf) { gl.depthMask(false); gl.drawElements(gl.TRIANGLES, q.n - q.nOp, q.ty, q.nOp * q.bz); gl.depthMask(true); } gl.bindVertexArray(null);
    }
  }
  /* 오려 낸 사진을 둥글게 부풀린 몸. 두께는 그 자리의 폭을 따라가서 몸통은 두툼하고 지느러미는 얇다. 앞뒤가 윤곽선 위에서 만나 이음새가 없다.
     o.flat: 넙치, 가오리처럼 납작한 물고기. 돌려주는 것: { v, i: 삼각형, c: 그림, lo, hi } */
  FT.puffMax = .24;
  FT.puff = function (im, o) {
    const w = im.width, h = im.height, rt = h / w, W = Math.max(2, Math.round(min(768, w))), H = Math.max(2, Math.round(W * rt)), c = FT.canvas(W, H), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, W, H);
    /* 윤곽 바깥으로 색을 번지게 해서 가장자리에 배경이 비치지 않게 */
    x.globalCompositeOperation = 'destination-over'; for (const k of [5, 14, 40]) { const a = FT.canvas(max(1, Math.round(W / k)), max(1, Math.round(H / k))), y = a.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(im, 0, 0, a.width, a.height); for (let i = 0; i < 3; i++) x.drawImage(a, 0, 0, W, H); } { const a = FT.canvas(1, 1), y = a.getContext('2d', { willReadFrequently: true }); y.imageSmoothingQuality = 'high'; y.drawImage(c, 0, 0, 1, 1); const d = y.getImageData(0, 0, 1, 1).data; x.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; x.fillRect(0, 0, W, H); } x.globalCompositeOperation = 'source-over';
    /* 사진에는 찍을 때의 빛이 이미 묻어 있다. 거기에 바닷속 빛을 또 비추면 하얗게 뜨므로, 너무 밝은 사진은 살색만큼으로 낮춘다 */
    { const a = FT.canvas(64, 32), y = a.getContext('2d', { willReadFrequently: true }); y.imageSmoothingQuality = 'high'; y.drawImage(im, 0, 0, 64, 32); const d = y.getImageData(0, 0, 64, 32).data, l = []; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) l.push(Math.pow((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255, 2.2)); l.sort((p, q) => p - q); const hi = l.length > 20 ? l[Math.floor(l.length * .85)] : 0, k = hi > FT.puffMax ? Math.pow(max(.35, FT.puffMax / hi), 1 / 2.2) : 1; if (k < .995) { const v = Math.round(k * 255); x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; } }
    /* 촘촘한 격자에서 윤곽선까지의 거리: 안쪽이 +, 단위는 칸 */
    const nx = clamp(Math.round(sqrt(6500 / rt)), 40, 300), ny = max(8, Math.round(nx * rt)), K = 3, P = K, aw = nx * K, ah = ny * K, sw = aw + P * 2, sh = ah + P * 2, s = FT.canvas(aw, ah), y = s.getContext('2d', { willReadFrequently: true }); y.imageSmoothingQuality = 'high'; y.drawImage(im, 0, 0, aw, ah); const px = y.getImageData(0, 0, aw, ah).data, N = sw * sh, A = new Uint8Array(N), D = new Float32Array(N).fill(1e4), E = new Float32Array(N).fill(1e4); for (let j = 0; j < ah; j++) for (let i = 0; i < aw; i++) A[(j + P) * sw + i + P] = px[(j * aw + i) * 4 + 3] > 127 ? 1 : 0; for (let k = 0; k < N; k++) (A[k] ? E : D)[k] = 0;
    for (const q of [D, E]) { for (let j = 0; j < sh; j++) for (let i = 0; i < sw; i++) { const k = j * sw + i; let v = q[k]; if (!v) continue; if (i) v = min(v, q[k - 1] + 1); if (j) { v = min(v, q[k - sw] + 1); if (i) v = min(v, q[k - sw - 1] + 1.41); if (i < sw - 1) v = min(v, q[k - sw + 1] + 1.41); } q[k] = v; } for (let j = sh - 1; j >= 0; j--) for (let i = sw - 1; i >= 0; i--) { const k = j * sw + i; let v = q[k]; if (!v) continue; if (i < sw - 1) v = min(v, q[k + 1] + 1); if (j < sh - 1) { v = min(v, q[k + sw] + 1); if (i < sw - 1) v = min(v, q[k + sw + 1] + 1.41); if (i) v = min(v, q[k + sw - 1] + 1.41); } q[k] = v; } }
    let F = new Float32Array(N); for (let k = 0; k < N; k++) F[k] = (A[k] ? D[k] - .5 : .5 - E[k]) / K; { const q = F.slice(); for (let j = 1; j < sh - 1; j++) for (let i = 1; i < sw - 1; i++) { const k = j * sw + i; q[k] = (F[k] * 4 + (F[k - 1] + F[k + 1] + F[k - sw] + F[k + sw]) * 2 + F[k - sw - 1] + F[k - sw + 1] + F[k + sw - 1] + F[k + sw + 1]) / 16; } F = q; }
    const at = (u, v) => { u = clamp(u * K + P - .5, 0, sw - 1.001); v = clamp(v * K + P - .5, 0, sh - 1.001); const i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * sw + i; return (F[k] * (1 - a) + F[k + 1] * a) * (1 - b) + (F[k + sw] * (1 - a) + F[k + sw + 1] * a) * b; };
    const gw = nx + 3, gh = ny + 3, G = new Float32Array(gw * gh); let mx = 0; for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const v = i && j && i < gw - 1 && j < gh - 1 ? at(i - 1, j - 1) : -1; G[j * gw + i] = v; if (v > mx) mx = v; }
    /* 고무막에 바람을 넣듯이 푼다: 폭이 좁은 곳은 저절로 얇아진다 */
    const U = new Float32Array(gw * gh), In = []; for (let j = 1; j < gh - 1; j++) for (let i = 1; i < gw - 1; i++) if (G[j * gw + i] > 0) In.push(j * gw + i); const n = In.length, C = new Float32Array(n * 5), arm = (k, q) => (G[q] > 0 ? 1 : clamp(G[k] / (G[k] - G[q]), .06, 1));
    for (let q = 0; q < n; q++) { const k = In[q], l = arm(k, k - 1), r = arm(k, k + 1), t = arm(k, k - gw), b = arm(k, k + gw), cc = 2 / (l * r) + 2 / (t * b); C[q * 5] = 4 / cc; C[q * 5 + 1] = 2 / (l + r) / l / cc; C[q * 5 + 2] = 2 / (l + r) / r / cc; C[q * 5 + 3] = 2 / (t + b) / t / cc; C[q * 5 + 4] = 2 / (t + b) / b / cc; }
    const om = 2 / (1 + sin(PI / max(6, mx * 2 + 2))), it = Math.ceil(clamp(mx * 5, 30, 220)); for (let r = 0; r < it; r++) for (let q = 0; q < n; q++) { const k = In[q], p = q * 5; U[k] += om * (C[p] + C[p + 1] * U[k - 1] + C[p + 2] * U[k + 1] + C[p + 3] * U[k - gw] + C[p + 4] * U[k + gw] - U[k]); }
    const el = nx / max(1, mx * 2), big = sqrt(In.reduce((a, k) => max(a, U[k]), 1e-6) / 2), th = o && o.flat ? .17 : el < 1.45 ? .5 : o && o.wide ? clamp(o.wide * nx / big, .12, 1) : clamp(.27 + .065 * el, .4, .8), cs = 1 / nx, mid = (im.midY || .5) * rt, V = [], I = [], front = new Int32Array(gw * gh), back = new Int32Array(gw * gh), rim = new Map(); let top = 0;
    const grad = (i, j) => [(at(i + .5, j) - at(i - .5, j)), (at(i, j + .5) - at(i, j - .5))];
    /* 가장자리의 그림은 살짝 안쪽에서 가져온다 */
    const add = (i, j, z, a, b, c, d, fl) => { const g = grad(i, j), e = d < 3 ? .8 * (1 - d / 3) * (1 - d / 3) : 0; V.push(i * cs, mid - j * cs, z * cs, a, b, c, (i + g[0] * e) / nx, (j + g[1] * e) / ny, 1 - abs(c), 0, 0, 0, fl, 0, 0, 0, 0, 0); return V.length / 18 - 1; };
    for (let q = 0; q < n; q++) { const k = In[q], i = k % gw - 1, j = (k / gw | 0) - 1, u = max(0, U[k]), z = th * sqrt(u / 2), l = arm(k, k - 1), r = arm(k, k + 1), t = arm(k, k - gw), b = arm(k, k + gw), ux = (U[k + 1] - U[k - 1]) / (l + r), uy = (U[k + gw] - U[k - gw]) / (t + b); let a = -th * th * ux / 4, d = th * th * uy / 4, c = max(z, 1e-3); const m = 1 / Math.hypot(a, d, c); a *= m; d *= m; c *= m; if (z > top) top = z; const fl = u < 14 ? .3 : 0; front[k] = add(i, j, z, a, d, c, G[k], fl); back[k] = add(i, j, -z, a, d, -c, G[k], fl); }
    const edge = (a, b) => { if (G[a] <= 0) { const t = a; a = b; b = t; } const id = a * 4 + (b === a + 1 ? 0 : b === a - 1 ? 1 : b === a + gw ? 2 : 3); let v = rim.get(id); if (v != null) return v; const t = G[a] / (G[a] - G[b]), i = (a % gw) + ((b % gw) - (a % gw)) * t - 1, j = (a / gw | 0) + ((b / gw | 0) - (a / gw | 0)) * t - 1, g = grad(i, j), m = 1 / (Math.hypot(g[0], g[1]) || 1); v = add(i, j, 0, -g[0] * m, g[1] * m, 0, 0, .15); rim.set(id, v); return v; };
    for (let j = 0; j < gh - 1; j++) for (let i = 0; i < gw - 1; i++) { const k = j * gw + i, q = [k, k + 1, k + gw + 1, k + gw]; if (!(G[q[0]] > 0 || G[q[1]] > 0 || G[q[2]] > 0 || G[q[3]] > 0)) continue; const a = [], b = []; for (let e = 0; e < 4; e++) { const p = q[e], r = q[(e + 1) % 4]; if (G[p] > 0) { a.push(front[p]); b.push(back[p]); } if (G[p] > 0 !== G[r] > 0) { const v = edge(p, r); a.push(v); b.push(v); } } for (let e = 2; e < a.length; e++) I.push(a[0], a[e], a[e - 1], b[0], b[e - 1], b[e]); }
    return { v: new Float32Array(V), i: V.length / 18 > 65535 ? new Uint32Array(I) : new Uint16Array(I), c, lo: [0, mid - rt, -top * cs], hi: [1, mid, top * cs] };
  };
  FT.GL = GL;
  /* 어종 색을 실제 살색에 가깝게: 너무 튀는 채도와 새하얀 배를 조금 눌러 준다 */
  FT.tone = (c) => { c = rgb(c); const l = lum(c) * 255, k = .13, q = c.map((v) => lerp(v, l, k)); return q.map((v) => v * (l > 215 ? .93 : 1)); };

  /* 그림용 조명: 위쪽 넓은 조명과 옆의 은은한 빛 */
  const nz = (v) => { const l = sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); return v.map((x) => x / l); };
  FT.STUDIO = { dir: nz([-.35, .82, .62]), sun: [1.28, 1.24, 1.17], sky: [.46, .475, .5], hor: [.235, .24, .25], gnd: [.185, .184, .18], box: nz([-.2, .8, .62]), boxc: [1.5, 1.5, 1.5], fg: [0, 0, 0, 0] };

  let sh = null;
  FT.gl3 = () => { if (sh) return sh.lost ? null : sh; if (FT.no3) return null; try { sh = new GL(FT.canvas(64, 64), { keep: true, max: 6 }); return sh; } catch (e) { FT.no3 = String(e && e.message || e); if (G.console) console.warn('3D', FT.no3); return null; } };
  /* 자세: 각 어종을 가장 알아보기 좋은 쪽에서 */
  FT.pose3 = function (m, o) { const w = m.tilt || m.wave, y = (o.yaw == null ? (w ? w[1] : .2) : o.yaw) + (o.dy || 0), p = (o.pitch == null ? (w ? w[0] : .1) : o.pitch) + (o.dp || 0); let R = M4.mul(M4.rx(p), M4.ry(y)); if (m.pose) R = M4.mul(R, m.pose); return R; };
  /* 한 마리를 w×h 칸에 꽉 차게 그린 캔버스(공용이라 곧바로 옮겨 그려야 한다) */
  FT.shot3 = function (sp, w, h, o) {
    o = o || {}; const g = FT.gl3(); if (!g) return null; const gl = g.gl, k = o.ss || 1, W = Math.ceil(w * k), H = Math.ceil(h * k); if (g.cv.width < W || g.cv.height < H) { g.cv.width = max(g.cv.width, W); g.cv.height = max(g.cv.height, H); }
    const q = o.q || g.model(sp, { hi: o.hi !== false, W: o.W || clamp(1 << Math.ceil(Math.log2(max(256, W * .9))), 256, 2048) }), m = q.m, R = FT.pose3(m, o), F = o.fov || .42, D = 1 / tan(F / 2) * .62 + .5, bend = o.bend == null ? (m.wave ? 0 : .1) : o.bend, kw = m.wave ? m.wave[3] : 5.1, amp = o.amp == null ? (m.wave ? m.wave[2] : .035) : o.amp, ph = o.ph == null ? 2.2 : o.ph, c0 = [(q.md.lo[0] + q.md.hi[0]) / 2, (q.md.lo[1] + q.md.hi[1]) / 2, 0];
    const mir = (m.mirror ? !o.flip : o.flip) ? M4.sc(-1, 1, 1) : M4.id(), M = M4.chain(M4.tr(0, 0, -D), mir, R, M4.tr(-c0[0], -c0[1], 0)), v = q.md.pt; let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
    const Z = (t) => amp * (m.wave ? .45 + .6 * t * t : .1 + .95 * t * t) * sin(ph - kw * t) + bend * (t - .35) * (t - .35); for (let i = 0; i < v.length; i += 3) { const p = m.kd ? [v[i], v[i + 1], v[i + 2]] : [v[i], v[i + 1], v[i + 2] + Z(v[i])], s = M4.pt(M, p), X = s[0] / -s[2], Y = s[1] / -s[2]; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; }
    if (o.fit) { x0 = (o.fit[0] - c0[0]) / D; x1 = (o.fit[1] - c0[0]) / D; y0 = (-o.fit[3] - c0[1]) / D; y1 = (-o.fit[2] - c0[1]) / D; if (m.mirror) { const q = x0; x0 = -x1; x1 = -q; } }
    const pad = o.fit ? 1 : 1 - 2 * (o.pad == null ? .04 : o.pad), fit = o.hold || { sc: min(W * pad / (x1 - x0), H * pad / (y1 - y0)), cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }, { sc, cx, cy } = fit, n = .1, f = 9, vp = [2 * sc / W, 0, 0, 0, 0, 2 * sc / H, 0, 0, 2 * sc * cx / W, 2 * sc * cy / H, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0];
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, g.cv.height - H, W, H); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, g.cv.height - H, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.CULL_FACE);
    g.begin({ vp, eye: [0, 0, 0] }, o.light || FT.STUDIO); g.fish(q, { m: M, ph, amp: m.kd === 1 ? .5 : m.kd === 2 ? .008 : amp, bend: m.kd ? 0 : bend, k: m.kd ? undefined : kw, hd: m.wave ? .45 : undefined, fl: .01, part: o.part }); gl.disable(gl.SCISSOR_TEST); if (gl.isContextLost()) return null; return { c: g.cv, W, H, fit, bw: (x1 - x0) * sc, bh: (y1 - y0) * sc };
  };
  Object.assign(FT.g3, { M4, LIGHT, FISH_VS, FISH_FS, nz });
})(typeof window !== 'undefined' ? window : globalThis);
