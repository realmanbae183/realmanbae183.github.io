/* 물속 재질과 모양. 모래 물결, 알갱이, 자갈, 바위 결을 그래픽 카드로 한 번 구워 두고 쓴다.
   모양은 모두 1칸(≈0.55m) 크기로 만든다. */
(function (G) {
  'use strict';
  const FT = G.FT, { clamp, lerp, ss, light, dark } = FT.u, { rgb, mix, rng } = FT;
  const PI = Math.PI, TAU = PI * 2, { sin, cos, abs, min, max, sqrt, pow, hypot, floor } = Math;
  const A = (FT.mat = {});

  /* ───── 굽기 ───── */
  const HD = `#version 300 es
precision highp float;precision highp int;uniform float uN;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
uvec3 pcg(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
vec3 h3(ivec2 p,int s){return vec3(pcg(uvec3(uint(p.x+4096),uint(p.y+4096),uint(s))))*(1./4294967295.);}
ivec2 im(ivec2 p,int n){return ((p%n)+n)%n;}
float gn(vec2 p,int n,int s){vec2 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.);ivec2 a=ivec2(i);
#define GG(o) dot(h3(im(a+o,n),s).xy*2.-1.,f-vec2(o))
return mix(mix(GG(ivec2(0,0)),GG(ivec2(1,0)),u.x),mix(GG(ivec2(0,1)),GG(ivec2(1,1)),u.x),u.y);}
float fb(vec2 u,int n,int s,int oc){float a=1.,r=0.;for(int i=0;i<oc;i++){r+=a*gn(u*float(n),n,s+i*17);n*=2;a*=.5;}return r;}
vec2 cis(float a){a*=6.28318;return vec2(cos(a),sin(a));}
`;
  /* 두 번에 나눠 굽는다. 첫 번째는 높이(두 칸에 나눠 담음)와 무늬, 두 번째는 높이에서 기울기를 셈한다 */
  const PK = 'vec2 pk(float h){float e=clamp((h+1.)*.25,0.,.9999)*255.;return vec2(floor(e)/255.,fract(e));}\n';
  const P2 = HD + `uniform sampler2D t0,t1;float hh(ivec2 p){int n=int(uN);vec4 v=texelFetch(t0,(p+n)&(n-1),0);return (v.r*255.+v.g)/255.*4.-1.;}
void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec4 a=texelFetch(t0,p,0),b=texelFetch(t1,p,0);float h=hh(p);vec2 g=vec2(hh(p+ivec2(1,0))-hh(p-ivec2(1,0)),hh(p+ivec2(0,1))-hh(p-ivec2(0,1)))*uN*.5;`;
  const BAKE = {
    /* 모래 물결: 갈라지고 이어지는 진짜 물결 자국. 결이 어긋나는 곳에서 저절로 갈래가 생긴다 */
    sand: [HD + PK + `void main(){vec2 u=gl_FragCoord.xy/uN;vec2 w=vec2(fb(u,3,11,3),fb(u,3,23,3));vec2 z=.55*cis(22.*u.y+2.*u.x+w.x*1.7)+.46*cis(24.*u.y-2.*u.x+w.y*1.9+.2)+.36*cis(21.*u.y+5.*u.x+w.x*1.3-w.y*.8+.6)+.24*cis(26.*u.y-5.*u.x+w.x+w.y+.1);
 float A=length(z),p=atan(z.y,z.x),c=.5+.5*cos(p+.5*sin(p)),r=pow(c,1.5)*smoothstep(.04,.6,A),h=r+fb(u,14,41,3)*.26+fb(u,60,71,2)*.1,tr=smoothstep(.62,.02,h)*smoothstep(-.1,.45,fb(u,9,91,4)+.15);o0=vec4(pk(h),tr,0.);o1=vec4(0.);}`,
      P2 + 'g*=.0062;o0=vec4(clamp(g*.5+.5,0.,1.),clamp(h*.72+.12,0.,1.),a.b);o1=b;}'],
    /* 모래 알갱이와 조개 부스러기 */
    grain: [HD + PK + `vec4 cell(vec2 u,int n,int s,float rr){vec2 p=u*float(n),i=floor(p);float b=0.;vec4 r=vec4(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 c=ivec2(i)+ivec2(x,y);vec3 h=h3(im(c,n),s);vec2 d=vec2(c)+.5+(h.xy-.5)*.8-p;float q=1.-dot(d,d)/(rr*rr*(.5+h.z*.7));if(q>b){b=q;vec3 k=h3(im(c,n),s+5);r=vec4(sqrt(q)*(.5+.5*h.z),k);}}return r;}
vec4 shard(vec2 u,int n,int s){vec2 p=u*float(n),i=floor(p);vec4 r=vec4(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 c=ivec2(i)+ivec2(x,y);vec3 h=h3(im(c,n),s),k=h3(im(c,n),s+9);if(k.x>.2)continue;vec2 d=p-(vec2(c)+.5+(h.xy-.5)*.7);float a=h.z*6.283;d=mat2(cos(a),sin(a),-sin(a),cos(a))*d;d*=1.+.13*sin(atan(d.y,d.x)*2.+k.z*20.);d.y*=1.+.9*k.y;float sz=.07+.24*k.y*k.y*k.y,q=0.;for(int j=0;j<5;j++){float t=float(j)*1.2566+k.z*2.;q=max(q,dot(d,vec2(cos(t),sin(t)))/(sz*(.55+.6*fract(k.y*7.+float(j)*.37))));}float m=1.-q;if(m>r.x)r=vec4(m,k.yz,h.z);}return r;}
void main(){vec2 u=gl_FragCoord.xy/uN;vec4 a=cell(u,120,3,.62),b=cell(u,210,13,.62),s=shard(u,17,23);float m0=smoothstep(0.,.12,s.x),h=mix(max(a.x,b.x*.62)*.5+fb(u,24,31,3)*.5,.95+min(s.x,.5)*.3,m0);
 vec4 k=a.x>b.x*.62?a:b;float t=.5+(k.y-.5)*.62+(h-.5)*.36;vec3 c=k.z<.03?vec3(.26,.22,.19):k.z<.06?vec3(.52,.36,.26):k.z>.965?vec3(.95):vec3(.5);float sp=(k.z<.06||k.z>.965)?.62*smoothstep(.1,.35,k.x):0.;
 float m=smoothstep(0.,.1,s.x);vec3 sc=s.y<.45?vec3(.93,.89,.82):s.y<.7?vec3(.78,.62,.52):s.y<.86?vec3(.34,.29,.27):vec3(.86,.72,.66);sc*=.8+.3*fract(s.w*9.)+.25*sin(s.x*60.)*.3;c=mix(c,sc,m);sp=max(sp,m*.96);o0=vec4(pk(h),clamp(t,0.,1.),0.);o1=vec4(c,sp);}`,
      P2 + 'g*=.0036;o0=vec4(clamp(g*.5+.5,0.,1.),a.b,clamp(h,0.,1.));o1=b;}'],
    /* 강바닥 자갈: 크기가 다른 돌을 겹쳐 쌓는다 */
    peb: [HD + PK + `struct S{float h;vec3 k;vec3 j;float r;};
S st(vec2 u,int n,int s,float pr,float am,float lo){vec2 p=u*float(n),i=floor(p);S o;o.h=-1.;o.k=vec3(0.);o.j=vec3(0.);o.r=1.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 c=ivec2(i)+ivec2(x,y);vec3 h=h3(im(c,n),s),k=h3(im(c,n),s+7);if(k.x>pr)continue;vec2 d=p-(vec2(c)+.5+(h.xy-.5)*.62);float a=h.z*6.283;d=mat2(cos(a),sin(a),-sin(a),cos(a))*d;
 float an=atan(d.y,d.x),w=.1*sin(an*3.+k.y*9.)+.05*sin(an*5.+k.z*7.);vec2 q=abs(d)/(vec2(.60,.42+.14*k.y)*(.74+.42*k.z)*(1.+w));float r=pow(pow(q.x,2.35)+pow(q.y,2.35),1./2.35);if(r>=1.)continue;vec3 j=h3(im(c,n),s+11);float v=lo+am*(.55+.6*j.x)*pow(1.-pow(r,2.5),.52);if(v>o.h){o.h=v;o.k=k;o.j=j;o.r=r;}}return o;}
void main(){vec2 u=gl_FragCoord.xy/uN,u0=u;u+=vec2(gn(u*40.,40,5),gn(u*40.,40,6))*.0016;S a=st(u,7,31,.34,.62,.36),b=st(u,14,47,.72,.42,.24),c1=st(u,31,61,.93,.24,.13),s=st(u,74,83,1.,.12,.04);if(c1.h>s.h)s=c1;if(b.h>s.h)s=b;if(a.h>s.h)s=a;if(s.h<0.){s.h=0.;s.r=1.;}u=u0;float h=s.h+fb(u,60,3,2)*.018;
 float t=s.k.y,v=s.j.y;vec3 c=t<.3?vec3(.36,.35,.33):t<.5?vec3(.47,.41,.32):t<.64?vec3(.25,.25,.26):t<.76?vec3(.42,.31,.23):t<.86?vec3(.60,.57,.50):t<.93?vec3(.30,.33,.31):vec3(.72,.70,.66);
 float ve=fb(u,26,9,3),sp=gn(u*170.,170,3);c*=.72+.62*v;c*=1.+ve*.5+sp*.34;float vn=smoothstep(.05,.0,abs(fb(u,11,17,3)+s.j.z*.3-.1));c=mix(c,vec3(.74,.72,.67),vn*step(.72,s.j.z)*.7);
 float ao=smoothstep(.02,.3,s.h)*mix(.45,1.,smoothstep(1.,.62,s.r));o0=vec4(pk(h),ao,s.j.z);o1=vec4(clamp(c,0.,1.),1.);}`,
      P2 + 'g*=.052;o0=vec4(b.rgb,clamp(h,0.,1.));o1=vec4(clamp(g*.5+.5,0.,1.),a.b,a.a);}'],
    /* 바위 결: 울퉁불퉁한 면, 갈라진 금, 작은 구멍, 따개비 */
    rock: [HD + PK + `vec2 vo(vec2 u,int n,int s){vec2 p=u*float(n),i=floor(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 c=ivec2(i)+ivec2(x,y);vec2 d=vec2(c)+h3(im(c,n),s).xy-p;float l=dot(d,d);if(l<a){b=a;a=l;}else if(l<b)b=l;}return sqrt(vec2(a,b));}
float bar(vec2 u,float cl,out float id){vec2 p=u*104.,i=floor(p);float b=0.;id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 c=ivec2(i)+ivec2(x,y);vec3 h=h3(im(c,104),77),k=h3(im(c,104),88);if(k.x>cl)continue;float r=length(vec2(c)+.5+(h.xy-.5)*.7-p)/(.2+.26*h.z);if(r<1.){float v=r>.42?pow(1.-(r-.42)/.58,.7):.25+.9*pow(r/.42,3.);if(v>b){b=v;id=.3+.7*k.y;}}}return b;}
void main(){vec2 u=gl_FragCoord.xy/uN,w=vec2(fb(u,5,1,4),fb(u,5,2,4)),q=u+w*.045,v=vo(q,5,12),v2=vo(q+.13,13,19);float jg=fb(u,48,29,3),cr=max(smoothstep(.055,.0,v.y-v.x+jg*.05)*smoothstep(.1,.34,fb(u,4,33,2)),smoothstep(.05,.0,v2.y-v2.x+jg*.06)*.7*smoothstep(.12,.4,w.x+.05)),bi;
 float rd=1.-abs(fb(q,6,51,4))*1.7,r2=1.-abs(fb(q,26,53,4))*2.,pit=smoothstep(.34,.06,vo(u+w*.02,74,65).x)*smoothstep(-.12,.2,w.y),bn=bar(u,smoothstep(.16,.42,fb(u,5,201,3))*.85,bi),h=.46+fb(q,4,61,5)*.5+rd*.15+r2*.11+fb(u,150,67,2)*.085-cr*.24-pit*.1+bn*.075;
 o0=vec4(pk(h),1.-cr*.85,bn*bi);o1=vec4(clamp(.5+fb(u,9,7,5)*.62+(h-.6)*.7+jg*.2,0.,1.),clamp(.5+fb(u,3,91,4)*.75,0.,1.),bn*bi,clamp(.5+fb(u,7,121,4)*.7,0.,1.));}`,
      P2 + 'g*=.042;o0=vec4(clamp(g*.5+.5,0.,1.),clamp(h*.75,0.,1.),a.b);o1=b;}'],
  };
  const FULL = '#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}';
  A.bakes = Object.keys(BAKE).flatMap((k) => BAKE[k].map((f, i) => ['bake_' + k + i, FULL, f]));
  /* 이름 → [그림1, 그림2]. 이어 붙일 수 있는 정사각형 */
  A.bake = function (g, name, n, two) {
    const gl = g.gl, fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, n, n); [gl.DEPTH_TEST, gl.BLEND, gl.CULL_FACE, gl.SCISSOR_TEST].forEach((q) => gl.disable(q)); gl.bindVertexArray(g.mt || (g.mt = gl.createVertexArray()));
    const go = (i, src, lv) => { const T = [0, 1].map((j) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, lv, gl.RGBA8, n, n); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + j, gl.TEXTURE_2D, t, 0); return t; }), P = g.prog('bake_' + name + i, FULL, BAKE[name][i]); gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]); gl.useProgram(P.p); gl.uniform1f(P.u.uN, n); if (src) src.forEach((t, j) => { gl.activeTexture(gl.TEXTURE0 + j); gl.bindTexture(gl.TEXTURE_2D, t); if (P.u['t' + j]) gl.uniform1i(P.u['t' + j], j); }); gl.drawArrays(gl.TRIANGLES, 0, 3); return T; };
    const A0 = go(0, null, 1), T = go(1, A0, Math.log2(n) + 1); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(fb); A0.forEach((t) => gl.deleteTexture(t)); if (!two) gl.deleteTexture(T.pop());
    T.forEach((t) => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.generateMipmap(gl.TEXTURE_2D); const p = (a, b) => gl.texParameteri(gl.TEXTURE_2D, a, b); p(gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); p(gl.TEXTURE_MAG_FILTER, gl.LINEAR); p(gl.TEXTURE_WRAP_S, gl.REPEAT); p(gl.TEXTURE_WRAP_T, gl.REPEAT); if (g.af) gl.texParameterf(gl.TEXTURE_2D, g.af.TEXTURE_MAX_ANISOTROPY_EXT, 8); }); return T;
  };

  /* ───── 잡음 ───── */
  const h3 = (x, y, z, s) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1440662683) + Math.imul(s, 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h = Math.imul(h ^ (h >>> 15), 668265263); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const n3 = (x, y, z, s) => { const a = floor(x), b = floor(y), c = floor(z), u = ss(0, 1, x - a), v = ss(0, 1, y - b), w = ss(0, 1, z - c), L = (k) => lerp(lerp(h3(a, b, k, s), h3(a + 1, b, k, s), u), lerp(h3(a, b + 1, k, s), h3(a + 1, b + 1, k, s), u), v); return lerp(L(c), L(c + 1), w); };
  /* 땅 모양에 쓰는 평면 잡음 (-1..1쯤) */
  const n2 = (x, y, s) => { const a = floor(x), b = floor(y), fx = x - a, fy = y - b, u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fy * fy * fy * (fy * (fy * 6 - 15) + 10), q = (i, j) => { const h = h3(a + i, b + j, 7, s) * TAU; return cos(h) * (fx - i) + sin(h) * (fy - j); }; return lerp(lerp(q(0, 0), q(1, 0), u), lerp(q(0, 1), q(1, 1), u), v) * 1.5; };
  Object.assign(A, { h3, n3, n2 });

  /* ───── 모양 ───── */
  /* 단단한 모양: 점마다 자리3, 방향3+그늘1, 색3+재질1 (재질 0 바위 결, 1 매끈, 2 나무, 3 쇠, 4 콘크리트, 5 도자기, 6 빛남) */
  class Solid {
    constructor() { this.v = []; this.i = []; }
    get n() { return this.v.length / 11; }
    p(x, y, z, a, b, c, ao, col, k) { this.v.push(x, y, z, a, b, c, ao, col[0] / 255, col[1] / 255, col[2] / 255, k); return this.n - 1; }
    /* 휘는 관: P 길 [[x,y,z]…], r(t) 반지름, col(t, a)나 색 */
    tube(P, r, col, k, sg, o) {
      o = o || {}; sg = sg || 10; const n = P.length, C = typeof col === 'function' ? col : () => col, st = this.n; let U = null; const T = P.map((_, i) => { const a = P[max(0, i - 1)], b = P[min(n - 1, i + 1)], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = hypot(...d) || 1; return d.map((q) => q / l); });
      for (let i = 0; i < n; i++) {
        const t = T[i]; if (!U) { U = abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0]; } const d = U[0] * t[0] + U[1] * t[1] + U[2] * t[2]; U = U.map((q, j) => q - d * t[j]); const l = hypot(...U) || 1; U = U.map((q) => q / l); const W = [t[1] * U[2] - t[2] * U[1], t[2] * U[0] - t[0] * U[2], t[0] * U[1] - t[1] * U[0]], u = i / (n - 1), R = r(u), R1 = r(min(1, u + .02)), sl = (R1 - R) / .02 / (o.len || 1);
        for (let j = 0; j <= sg; j++) { const a = j / sg * TAU, q = o.sq ? pow(pow(abs(cos(a)), o.sq) + pow(abs(sin(a)), o.sq), -1 / o.sq) : 1, c = cos(a) * q, s = sin(a) * q, N = [0, 1, 2].map((k2) => U[k2] * cos(a) + W[k2] * sin(a) - t[k2] * clamp(sl, -2, 2)), nl = hypot(...N) || 1; this.p(P[i][0] + (U[0] * c + W[0] * s) * R, P[i][1] + (U[1] * c + W[1] * s) * R, P[i][2] + (U[2] * c + W[2] * s) * R, N[0] / nl, N[1] / nl, N[2] / nl, o.ao ? o.ao(u, a) : 1, C(u, a), k); if (i < n - 1 && j < sg) { const b = st + i * (sg + 1) + j; this.i.push(b, b + 1, b + sg + 1, b + 1, b + sg + 2, b + sg + 1); } }
      }
      if (o.cap) [0, n - 1].forEach((e, w) => { if (o.cap === 1 && !w) return; const t = T[e], s = w ? 1 : -1, c = this.p(...P[e], t[0] * s, t[1] * s, t[2] * s, 1, C(w, 0), k), b = st + e * (sg + 1), m = this.n; for (let j = 0; j <= sg; j++) { const q = (b + j) * 11; this.v.push(this.v[q], this.v[q + 1], this.v[q + 2], t[0] * s, t[1] * s, t[2] * s, 1, ...this.v.slice(q + 7, q + 11)); } for (let j = 0; j < sg; j++) this.i.push(c, m + j, m + j + 1); }); return this;
    }
    /* 돌려 깎은 모양: Q [[반지름, 높이]…] */
    lathe(Q, col, k, sg, o) { o = o || {}; sg = sg || 24; const n = Q.length, st = this.n, C = typeof col === 'function' ? col : () => col, c0 = o.at || [0, 0, 0]; for (let i = 0; i < n; i++) { const a = Q[max(0, i - 1)], b = Q[min(n - 1, i + 1)], dr = b[0] - a[0], dy = b[1] - a[1], l = hypot(dr, dy) || 1; for (let j = 0; j <= sg; j++) { const t = j / sg * TAU, w = o.wob ? 1 + o.wob(t, i / (n - 1)) : 1; this.p(c0[0] + cos(t) * Q[i][0] * w, c0[1] + Q[i][1], c0[2] + sin(t) * Q[i][0] * w, cos(t) * dy / l * (o.in ? -1 : 1), -dr / l * (o.in ? -1 : 1), sin(t) * dy / l * (o.in ? -1 : 1), o.ao ? o.ao(i / (n - 1), t) : 1, C(i / (n - 1), t), k); if (i < n - 1 && j < sg) { const b2 = st + i * (sg + 1) + j; this.i.push(b2, b2 + sg + 1, b2 + 1, b2 + 1, b2 + sg + 1, b2 + sg + 2); } } } return this; }
    /* 상자: 가운데, 반쪽 크기, 돌린 각 */
    box(c, h, col, k, yaw, tilt) { const cy = cos(yaw || 0), sy = sin(yaw || 0), cx = cos(tilt || 0), sx = sin(tilt || 0), R = (p) => { const y = p[1] * cx - p[2] * sx, z = p[1] * sx + p[2] * cx; return [p[0] * cy + z * sy, y, -p[0] * sy + z * cy]; }; const b = min(h[0], h[1], h[2]) * .12; [[0, 1, 2], [1, 2, 0], [2, 0, 1]].forEach(([a, u, w]) => [1, -1].forEach((s) => { const st = this.n, m = 4; for (let j = 0; j <= m; j++) for (let i = 0; i <= m; i++) { const q = [0, 0, 0], fu = (i / m * 2 - 1), fw = (j / m * 2 - 1); q[a] = s * h[a]; q[u] = fu * h[u] * s; q[w] = fw * h[w]; const e = (abs(fu) > .99 ? 1 : 0) + (abs(fw) > .99 ? 1 : 0); if (e) q[a] -= s * b; const nn = [0, 0, 0]; nn[a] = s; if (abs(fu) > .99) nn[u] = fu * s * .8; if (abs(fw) > .99) nn[w] = fw * .8; const P = R(q), N = R(nn), l = hypot(...N); this.p(c[0] + P[0], c[1] + P[1], c[2] + P[2], N[0] / l, N[1] / l, N[2] / l, 1, col, k); if (i < m && j < m) { const z = st + j * (m + 1) + i; this.i.push(z, z + 1, z + m + 1, z + 1, z + m + 2, z + m + 1); } } })); return this; }
    /* 다른 모양을 옮겨 붙이기 */
    add(o, p, yaw, s, tilt) { const st = this.n, cy = cos(yaw || 0), sy = sin(yaw || 0), cx = cos(tilt || 0), sx = sin(tilt || 0); s = s || 1; const R = (x, y, z) => { const b = y * cx - z * sx, c = y * sx + z * cx; return [x * cy + c * sy, b, -x * sy + c * cy]; }; for (let i = 0; i < o.v.length; i += 11) { const a = R(o.v[i], o.v[i + 1], o.v[i + 2]), n = R(o.v[i + 3], o.v[i + 4], o.v[i + 5]); this.v.push(a[0] * s + p[0], a[1] * s + p[1], a[2] * s + p[2], n[0], n[1], n[2], ...o.v.slice(i + 6, i + 11)); } for (const j of o.i) this.i.push(st + j); return this; }
    done() { return { v: new Float32Array(this.v), i: this.n > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i) }; }
  }
  A.Solid = Solid;

  /* 바위: 여러 면으로 깎은 돌을 둥글리고 울퉁불퉁하게. rough가 크면 거친 갯바위, 작으면 물에 닳은 강돌 */
  A.boulder = function (seed, n, rough, flat, col) {
    rough = rough == null ? 1 : rough; const R = rng('rk' + seed), pl = Array.from({ length: rough > .5 ? 14 : 9 }, () => { const z = R() * 2 - 1, a = R() * TAU, q = sqrt(1 - z * z); return [q * cos(a), z, q * sin(a), lerp(.64, 1.02, R())]; }), s = seed * 17 + 3, B = pow(.86, 12), pw = rough > .5 ? 12 : 7;
    const rad = (x, y, z) => { let t = pw === 12 ? B : pow(.86, 7); for (const p of pl) { const d = x * p[0] + y * p[1] + z * p[2]; if (d > 0) t += pow(d / p[3], pw); } const f = n3(x * 1.6 + 9, y * 1.6, z * 1.6, s) * .55 + n3(x * 3.7, y * 3.7 + 5, z * 3.7, s) * .28 + n3(x * 8.3, y * 8.3, z * 8.3 + 7, s) * .17, cr = 1 - abs(n3(x * 2.3 + 3, y * 2.3, z * 2.3, s + 1) * 2 - 1), le = rough > .5 ? abs(n3(x * 1.1, y * 5.2, z * 1.1, s + 5) * 2 - 1) : .5; return pow(t, -1 / pw) * (1 - .2 * rough + rough * (.42 * f - .12 * ss(.8, 1, cr) - .07 * ss(.3, 0, le))); };
    const S = new Solid(), g = [128, 128, 128], pt = (x, y, z) => { const l = hypot(x, y, z); x /= l; y /= l; z /= l; const r = rad(x, y, z); return [x * r, y * r * (flat || 1), z * r]; };
    [[0, 1, 2, 1], [0, 1, 2, -1], [1, 2, 0, 1], [1, 2, 0, -1], [2, 0, 1, 1], [2, 0, 1, -1]].forEach(([a, b, c, gg]) => {
      const o = S.n; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
        const u = Math.tan((i / n * 2 - 1) * PI / 4), v = Math.tan((j / n * 2 - 1) * PI / 4), mk = (p, q) => { const d = [0, 0, 0]; d[a] = p; d[b] = q; d[c] = gg; return pt(d[0], d[1], d[2]); }, e = .35 / n + .006, p = mk(u, v), q = mk(u + e, v), r = mk(u, v + e), P = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], Q = [r[0] - p[0], r[1] - p[1], r[2] - p[2]], N = [P[1] * Q[2] - P[2] * Q[1], P[2] * Q[0] - P[0] * Q[2], P[0] * Q[1] - P[1] * Q[0]], l = hypot(...N) * (N[0] * p[0] + N[1] * p[1] + N[2] * p[2] < 0 ? -1 : 1) || 1;
        S.p(p[0], p[1], p[2], N[0] / l, N[1] / l, N[2] / l, lerp(.42, 1, ss(-.62, .2, p[1])), col ? col.map((c) => c * (.8 + .4 * n3(p[0] * 2.6 + 3, p[1] * 5.5, p[2] * 2.6, s + 9))) : g, col ? 1 : 0); if (i < n && j < n) { const k = o + j * (n + 1) + i, w = gg > 0; S.i.push(k, w ? k + 1 : k + n + 1, w ? k + n + 1 : k + 1, k + 1, w ? k + n + 2 : k + n + 1, w ? k + n + 1 : k + n + 2); }
      }
    }); return S.done();
  };
  /* 방파제 테트라포드 */
  A.tetra = function () { const S = new Solid(), c = [152, 148, 138]; [[0, 1, 0], [.9428, -.3333, 0], [-.4714, -.3333, .8165], [-.4714, -.3333, -.8165]].forEach((d) => { const P = Array.from({ length: 9 }, (_, i) => { const t = [0, .12, .3, .5, .7, .88, .95, .985, 1][i]; return d.map((q) => q * t * 1.05); }); S.tube(P, (u) => { const t = [0, .12, .3, .5, .7, .88, .95, .985, 1][Math.round(u * 8)]; return t > .9 ? lerp(.262, .16, (t - .88) / .12) : lerp(.43, .275, t); }, c, 4, 20, { cap: 1 }); }); return S.done(); };

  /* ───── 물풀 ─────
     점마다 [뿌리x,y,z, 줄기 위치u] [흔들림 차례, 길이, 기울기x,z] [줄기에서 벗어난 x,y,z, 너비v] [방향3, 휘어 내려옴] [색3, 종류(0 잎, 1 잔잎, 2 줄기, 3 산호)] */
  const PL = {};
  class Weed {
    constructor(seed) { this.v = []; this.i = []; this.R = rng('weed' + seed); this.top = 0; }
    q(B, S, u, o, v, n, dr, c, ty) { this.v.push(B[0], B[1], B[2], u, S[0], S[1], S[2], S[3], o[0], o[1], o[2], v, n[0], n[1], n[2], dr, c[0] / 255, c[1] / 255, c[2] / 255, ty); return this.v.length / 20 - 1; }
    /* 길쭉한 잎. w 너비, yaw 방향, o: {n, w(u), rf 주름, fq, cup, tw 비틀림, dr 휘어 내려옴, c2 끝 색, u0} */
    blade(B, S, w, yaw, c, o) { const N = this.lo ? Math.ceil((o.n || 14) * .5) : o.n || 14, K = this.lo ? 1 : o.k || 2; let pv = null; for (let i = 0; i <= N; i++) { const u = lerp(o.u0 || 0, 1, i / N), tw = yaw + (o.tw || 0) * u, cx = cos(tw), sx = sin(tw), hw = w * o.w(u), row = []; for (let j = 0; j <= K; j++) { const s = j / K * 2 - 1, rf = (o.rf || 0) * w * (sin(u * S[1] / w * (o.fq || .9) + s * 1.7 + S[0] * 5) * .7 + sin(u * S[1] / w * (o.fq || .9) * 2.3 + S[0]) * .3) * pow(abs(s), 1.5), cp = -(o.cup || 0) * hw * (1 - s * s); row.push(this.q(B, S, u, [cx * s * hw - sx * (rf + cp), 0, sx * s * hw + cx * (rf + cp)], s, [-sx - cx * s * .35, .1, cx - sx * s * .35], o.dr || 0, o.cu ? o.cu(u) : mix(c, o.c2 || c, u), 0)); } if (pv) for (let k = 0; k < K; k++) this.i.push(pv[k], pv[k + 1], row[k], pv[k + 1], row[k + 1], row[k]); pv = row; } }
    leaf(B, S, u, a, el, len, w, c, dr) { if (this.lo) { if (this.c++ % 3) return; w *= 2.1; len *= 1.15; } const d = [cos(a) * cos(el), sin(el), sin(a) * cos(el)], sd = [-sin(a), 0, cos(a)], nn = [-cos(a) * sin(el), cos(el), -sin(a) * sin(el)], N = this.lo ? 2 : 3; let pv = null; for (let i = 0; i <= N; i++) { const t = i / N, hw = w * sin(PI * min(1, .14 + t * .86)), g = -t * t * len * .25, row = [-1, 1].map((s) => this.q(B, S, u, [d[0] * len * t + sd[0] * s * hw, d[1] * len * t + g, d[2] * len * t + sd[2] * s * hw], s, nn, dr || 0, mix(c, light(c, .25), t), 1)); if (pv) this.i.push(pv[0], pv[1], row[0], pv[1], row[1], row[0]); pv = row; } }
    /* 둥근 줄기나 가지: 네모꼴 관 */
    stem(B, S, w, c, o) { o = o || {}; const N = o.n || 8, K = o.sg || 5; let pv = null; for (let i = 0; i <= N; i++) { const u = lerp(o.u0 || 0, o.u1 || 1, i / N), r = w * (o.w ? o.w(u) : 1 - .6 * u), row = []; for (let j = 0; j <= K; j++) { const a = j / K * TAU; row.push(this.q(B, S, u, [cos(a) * r, 0, sin(a) * r], .5, [cos(a), 0, sin(a)], o.dr || 0, o.c2 ? mix(c, o.c2, u) : c, o.ty == null ? 2 : o.ty)); } if (pv) for (let k = 0; k < K; k++) this.i.push(pv[k], pv[k + 1], row[k], pv[k + 1], row[k + 1], row[k]); pv = row; } }
    ball(B, S, u, o, r, c, ty) { if (this.lo) { if (this.c++ % 3) return; r *= 1.45; } const st = this.v.length / 20, M = this.lo ? 3 : 4, K = this.lo ? 4 : 6; for (let i = 0; i <= M; i++) for (let j = 0; j <= K; j++) { const a = i / M * PI, b = j / K * TAU, n = [sin(a) * cos(b), cos(a), sin(a) * sin(b)]; this.q(B, S, u, [o[0] + n[0] * r, o[1] + n[1] * r, o[2] + n[2] * r], .5, n, 0, c, ty == null ? 2 : ty); if (i < M && j < K) { const k = st + i * (K + 1) + j; this.i.push(k, k + 1, k + K + 1, k + 1, k + K + 2, k + K + 1); } } }
    done() { return { v: new Float32Array(this.v), i: this.v.length / 20 > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i) }; }
  }
  A.Weed = Weed;
  const ang = (R, i, m) => i / m * TAU + (R() - .5) * .8;
  /* 감태: 굵은 줄기 끝에서 넓은 잎이 우산처럼 퍼진다 */
  PL.gamtae = (W, R) => { const H = .75 + R() * .45, S0 = [R() * 6, H, (R() - .5) * .3, (R() - .5) * .3], c0 = mix('#3d2c10', '#4a3a16', R()); W.stem([0, 0, 0], S0, .034, c0, { n: 7, w: (u) => 1 - .25 * u }); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; W.stem([0, .06, 0], [0, .16, cos(a) * 1.2, sin(a) * 1.2], .014, c0, { n: 3, dr: 1.3 }); } const T = [S0[2] * H, H * .97, S0[3] * H], base = mix(mix('#4a3711', '#5e4b1a', R()), '#6b5a20', R() * .5), cl = .42 + R() * .2, ya = R() * PI, zig = (i) => (u) => pow(sin(PI * min(1, .07 + u * .93)), .55) * ((u * 18 + i | 0) % 2 ? 1 : .62); W.blade(T, [R() * 6, cl, (R() - .5) * .3, (R() - .5) * .3], .06, ya, base, { n: 14, k: 2, w: zig(0), rf: .4, fq: .7, cup: .2, dr: .1, c2: mix(base, '#8a7230', .3) }); const m = 17 + (R() * 5 | 0); for (let i = 0; i < m; i++) { const up = i / m, sd = i % 2 ? 0 : PI, a = ya + sd + (R() - .5) * 1.9, l = (.8 - .35 * up) * (.8 + R() * .4), c = mix(base, mix('#7a6224', '#4d4a1a', R()), .55 * R()); W.blade([T[0], T[1] + up * cl * .62, T[2]], [R() * 6, l, cos(a) * (1.02 - .4 * up), sin(a) * (1.02 - .4 * up)], .046 + R() * .022, a + PI / 2 + (R() - .5) * .9, c, { n: 18, k: 2, dr: .66 - .34 * up, w: zig(i), rf: .55, fq: .8, cup: .25, tw: (R() - .5) * 1.5, c2: mix(c, '#8f7834', .35) }); } };
  /* 다시마: 길고 넓은 띠 */
  PL.dasima = (W, R) => { const m = 4 + (R() * 3 | 0); for (let i = 0; i < m; i++) { const a = ang(R, i, m), l = 1.9 + R() * 1.3, c = mix(mix('#5c4a16', '#4d5118', R()), '#80692a', R() * .4), B = [cos(a) * .06, 0, sin(a) * .06]; W.blade(B, [R() * 6, l, cos(a) * .34, sin(a) * .34], .105 + R() * .05, a + PI / 2 + (R() - .5), c, { n: 22, k: 4, dr: .22, w: (u) => (u < .1 ? .16 + u * 6 : pow(sin(PI * min(1, .28 + u * .72)), .45)), rf: .34, fq: .42, cup: .28, tw: (R() - .5) * 1.8, c2: mix(c, '#a88c38', .55) }); } };
  /* 미역: 가운데 심에서 갈래 잎이 양쪽으로 */
  PL.miyeok = (W, R) => { const m = 3 + (R() * 2 | 0); for (let i = 0; i < m; i++) { const a = ang(R, i, m), l = 1.3 + R() * .8, S = [R() * 6, l, cos(a) * .3, sin(a) * .3], B = [cos(a) * .05, 0, sin(a) * .05], c = mix('#4f5a1c', '#6d6220', R()); W.blade(B, S, .032, a, c, { n: 16, w: () => 1, dr: .15, c2: light(c, .15) }); for (let k = 0; k < 13; k++) { const u = .16 + k / 13 * .8, w = .24 * sin(PI * min(1, .2 + u * .78)) * (.8 + R() * .4); for (const s of [0, PI]) W.leaf(B, S, u, a + s + (R() - .5) * .5, -.1 + R() * .4, w, .045 + R() * .02, mix(c, '#8b8a34', R() * .6), .15); } } };
  /* 모자반: 공기주머니를 달고 위로 길게 자란다 */
  PL.mojaban = (W, R) => { const m = 3 + (R() * 2 | 0); for (let k = 0; k < m; k++) { const l = 3 + R() * 2.4, a = ang(R, k, m), S = [R() * 6, l, cos(a) * .2, sin(a) * .2], B = [cos(a) * .07, 0, sin(a) * .07], c = mix('#7d5f1f', '#6a6420', R()); W.stem(B, S, .013, dark(c, .2), { n: 14, sg: 3, w: (u) => 1 - .5 * u }); const q = l * 21 | 0; for (let i = 2; i < q; i++) { const u = i / q, b = i * 2.4 + R(), z = 1 - .35 * u; W.leaf(B, S, u, b, .15 + R() * .7, (.13 + R() * .1) * z, .02, mix(c, '#b08f38', R() * .6)); if (i % 3 === 0) W.leaf(B, S, u, b + 2.2, .5, .2 * z, .017, mix(c, '#947c2c', R())); if (i % 4 === 0) W.ball(B, S, u, [cos(b + 1) * .05, .02, sin(b + 1) * .05], .017 + R() * .008, mix(c, '#c9a94e', .55)); } } };
  /* 잘피: 가늘고 긴 풀밭 */
  PL.jalpi = (W, R) => { for (let i = 0; i < 22; i++) { const a = R() * TAU, r = sqrt(R()) * .34, c = mix(mix('#2f5a26', '#547a34', R()), '#6e6a34', R() * .25); W.blade([cos(a) * r, 0, sin(a) * r], [R() * 6, .5 + R() * .65, (R() - .5) * .5, (R() - .5) * .5], .013 + R() * .007, R() * PI, c, { n: 7, k: 1, dr: .1 + R() * .25, w: (u) => 1 - pow(u, 5), tw: (R() - .5) * 2, c2: mix(c, R() < .25 ? '#8a7438' : '#86a650', .4) }); } };
  /* 톳과 짧은 갈조류 */
  PL.tot = (W, R) => { for (let k = 0; k < 9; k++) { const a = R() * TAU, r = R() * .16, S = [R() * 6, .35 + R() * .35, (R() - .5) * .8, (R() - .5) * .8], B = [cos(a) * r, 0, sin(a) * r], c = mix('#6b521c', '#52501c', R()); W.stem(B, S, .009, c, { n: 5, sg: 3 }); for (let i = 1; i < 12; i++) W.leaf(B, S, i / 12, i * 2.4, .6, .06, .011, mix(c, '#93772c', R() * .6)); } };
  /* 우뭇가사리: 붉은 깃털 다발 */
  PL.umu = (W, R) => { for (let k = 0; k < 12; k++) { const a = R() * TAU, r = R() * .12, S = [R() * 6, .18 + R() * .22, cos(a) * .7, sin(a) * .7], B = [cos(a) * r, 0, sin(a) * r], c = mix('#6d1f2b', '#93374a', R()); W.stem(B, S, .006, c, { n: 4, sg: 3 }); for (let i = 1; i < 9; i++) for (const s of [0, PI]) W.leaf(B, S, i / 9, a + s + 1.5, .5, .055 * (1 - i / 14), .007, mix(c, '#c26a78', R() * .5)); } };
  /* 청각: 통통한 초록 가지 */
  PL.cheong = (W, R) => { for (let k = 0; k < 8; k++) { const a = ang(R, k, 8), l = .22 + R() * .24, c = mix('#1f4a24', '#2f6a32', R()), S = [R() * 6, l, cos(a) * .8, sin(a) * .8]; W.stem([0, 0, 0], S, .02, c, { n: 6, sg: 5, w: () => 1, c2: light(c, .18) }); const b = [cos(a) * .8 * l * .55, l * .55, sin(a) * .8 * l * .55]; for (let j = 0; j < 2; j++) { const e = a + (j ? .7 : -.7); W.stem(b, [R() * 6, l * .55, cos(e) * .6, sin(e) * .6], .018, light(c, .08), { n: 4, sg: 5, w: () => 1 }); } } };
  /* 연산호: 부드러운 가지에 작은 꽃 */
  PL.sanho = (W, R) => { const base = [['#d9566f', '#f3b8c0'], ['#8d4fb0', '#dcb4ea'], ['#e8803a', '#ffd3a0'], ['#d8c04a', '#fff0b0']][R() * 4 | 0], go = (B, dir, l, w, d) => { const S = [R() * 6, l, dir[0], dir[1]], c = rgb(base[0]); W.stem(B, S, w, mix(c, '#fff', .35), { n: 5, sg: 6, w: (u) => 1 - .35 * u, ty: 3 }); const T = [B[0] + dir[0] * l, B[1] + l, B[2] + dir[1] * l]; for (let i = 0; i < 9; i++) { const u = .25 + R() * .75, a = R() * TAU; W.ball(B, S, u, [cos(a) * w * 1.3, 0, sin(a) * w * 1.3], w * (.42 + R() * .35), mix(base[0], base[1], R()), 3); } if (d < 2) { const m = 3; for (let i = 0; i < m; i++) { const a = ang(R, i, m); go([lerp(B[0], T[0], .55 + .45 * i / m), lerp(B[1], T[1], .55 + .45 * i / m), lerp(B[2], T[2], .55 + .45 * i / m)], [cos(a) * .9, sin(a) * .9], l * .62, w * .66, d + 1); } } }; go([0, 0, 0], [(R() - .5) * .3, (R() - .5) * .3], .42 + R() * .2, .05, 0); };
  /* 부채산호: 한 면으로 갈라지는 그물 */
  PL.fan = (W, R) => { const c = mix(['#c8503a', '#c98a2e', '#7a3f7e'][R() * 3 | 0], '#fff', .05), go = (x, y, a, l, w, d) => { const S = [R() * 2, l * cos(a) || .01, Math.tan(a), 0]; W.stem([x, y, 0], S, w, c, { n: 3, sg: 4, w: (u) => 1 - .25 * u, c2: light(c, .2), ty: 3 }); if (d > 5) return; const X = x + sin(a) * l, Y = y + cos(a) * l; [-1, 1].forEach((s) => { if (d > 2 && R() < .16) return; go(X, Y, clamp(a + s * (.28 + R() * .26), -1.35, 1.35), l * (.76 + R() * .14), w * .74, d + 1); }); }; go(0, 0, 0, .2, .024, 0); };
  /* 말미잘: 촉수가 하늘거린다 */
  PL.anem = (W, R) => { const c = rgb(['#b9c98a', '#c98a9a', '#8fb7a0', '#d9b27a'][R() * 4 | 0]), t = mix(c, ['#b04a8a', '#fff4d6', '#6ad0b0'][R() * 3 | 0], .75); W.stem([0, 0, 0], [0, .1, 0, 0], .12, mix(c, '#7a4a3a', .55), { n: 3, sg: 12, w: (u) => 1 + .15 * u, ty: 3 }); for (let r = 0; r < 4; r++) { const m = 10 + r * 5; for (let i = 0; i < m; i++) { const a = i / m * TAU + r, q = .03 + r * .03; W.stem([cos(a) * q, .1, sin(a) * q], [R() * 6, .13 + R() * .07, cos(a) * (.25 + r * .32), sin(a) * (.25 + r * .32)], .009, c, { n: 4, sg: 4, w: (u) => 1 - .45 * u, c2: t, dr: .1 * r, ty: 3 }); } } };
  /* 민물: 검정말 */
  PL.geom = (W, R) => { for (let k = 0; k < 7; k++) { const a = R() * TAU, r = R() * .2, l = .7 + R() * 1, S = [R() * 6, l, (R() - .5) * .5, (R() - .5) * .5], B = [cos(a) * r, 0, sin(a) * r], c = mix('#234f1f', '#4c7a2c', R()); W.stem(B, S, .006, c, { n: 7, sg: 3 }); const m = l * 17 | 0; for (let i = 1; i <= m; i++) for (let j = 0; j < 5; j++) W.leaf(B, S, i / m, j * TAU / 5 + i * .7, .25 + .5 * i / m, .075 * (1 - .3 * i / m), .011, mix(c, '#8fbf4c', R() * .5)); } };
  /* 나사말: 물살에 눕는 긴 띠 잎 */
  PL.nasa = (W, R) => { for (let i = 0; i < 13; i++) { const a = R() * TAU, r = R() * .09, c = mix('#356b26', '#6f9a3a', R()); W.blade([cos(a) * r, 0, sin(a) * r], [R() * 6, 1.1 + R() * 1.2, (R() - .5) * .4, (R() - .5) * .4], .02 + R() * .008, R() * PI, c, { n: 14, k: 2, w: (u) => 1 - pow(u, 6), cup: .3, tw: (R() - .5) * 5, dr: .1, c2: mix(c, '#a6c255', .5) }); } };
  /* 말즘: 물결 모양 잎 */
  PL.malj = (W, R) => { for (let k = 0; k < 5; k++) { const a = R() * TAU, r = R() * .16, l = .9 + R() * .9, S = [R() * 6, l, (R() - .5) * .5, (R() - .5) * .5], B = [cos(a) * r, 0, sin(a) * r], c = mix('#4a5a1e', '#6d7a2a', R()); W.stem(B, S, .008, mix(c, '#7a4a26', .4), { n: 7, sg: 3 }); const m = l * 9 | 0; for (let i = 1; i <= m; i++) { W.leaf(B, S, i / m, i * 2.4, .35, .22, .03, mix(c, '#a08a3a', R() * .5)); W.leaf(B, S, i / m, i * 2.4 + PI, .35, .2, .028, mix(c, '#8fa13c', R() * .5)); } } };
  /* 붕어마름: 솔처럼 잘게 갈라진 잎 */
  PL.bung = (W, R) => { for (let k = 0; k < 5; k++) { const a = R() * TAU, r = R() * .18, l = .7 + R() * .8, S = [R() * 6, l, (R() - .5) * .7, (R() - .5) * .7], B = [cos(a) * r, 0, sin(a) * r], c = mix('#2c5a2c', '#4f7f3a', R()); W.stem(B, S, .007, c, { n: 6, sg: 3 }); const m = l * 20 | 0; for (let i = 1; i <= m; i++) for (let j = 0; j < 7; j++) W.leaf(B, S, i / m, j * TAU / 7 + i, .3 + .4 * i / m, .085 * (1 - .35 * i / m), .0045, mix(c, '#7fae52', R() * .6)); } };
  /* 부들과 갈대: 물가에서 물 위로 솟는다 */
  PL.budeul = (W, R) => { for (let i = 0; i < 9; i++) { const a = R() * TAU, r = R() * .22, c = mix('#4c6a28', '#7d8a3e', R()); W.blade([cos(a) * r, 0, sin(a) * r], [R() * 6, 3.4 + R() * 1.4, (R() - .5) * .16, (R() - .5) * .16], .026 + R() * .01, R() * PI, c, { n: 8, k: 2, w: (u) => 1 - pow(u, 4), cup: .5, c2: light(c, .15) }); } for (let i = 0; i < 3; i++) { const a = i * 2.1 + R(), r = .1 + R() * .1, S = [R() * 6, 3.9 + R() * .9, (R() - .5) * .12, (R() - .5) * .12], g = '#6d7a3a', br = '#5b3218', cu = (u) => (u > .72 && u < .9 ? br : g); for (const y of [0, PI / 2]) W.blade([cos(a) * r, 0, sin(a) * r], S, .06, y, g, { n: 24, k: 1, w: (u) => (u > .72 && u < .9 ? 1 : u > .9 ? .08 : .17), cu }); } };
  /* 물이끼 */
  PL.moss = (W, R) => { for (let i = 0; i < 26; i++) { const a = R() * TAU, r = sqrt(R()) * .17, c = mix('#2f4f1c', '#5f8430', R()); W.blade([cos(a) * r, 0, sin(a) * r], [R() * 6, .07 + R() * .12, (R() - .5) * 1.4, (R() - .5) * 1.4], .009, R() * PI, c, { n: 3, k: 1, w: (u) => 1 - u * .8, c2: light(c, .2) }); } };
  A.PL = PL;
  A.weed = (kind, seed, lo) => { const W = new Weed(kind + seed); W.lo = lo; W.c = 0; PL[kind](W, W.R); return W.done(); };
})(typeof window !== 'undefined' ? window : globalThis);
