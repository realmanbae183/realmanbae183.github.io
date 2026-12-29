/* 물고기 겉모습. 펼친 겉면(가로 = 몸길이, 세로 = 등에서 배까지 겉을 따라 잰 길이) 위에
   색 무늬와 도톰한 정도를 그린다. 빛은 여기서 넣지 않고 gl.js가 비춘다.
   FT.skin(그물, 너비) → {col, rel, fin} */
(function (G) {
  'use strict';
  const FT = G.FT, { clamp, lerp, ss, dark, light, lum } = FT.u, { css, mix, rgb, rng } = FT, noise = FT.noise2, { bez, CELL } = FT.g3;
  const PI = Math.PI, TAU = PI * 2, { sin, cos, abs, min, max, pow } = Math;

  /* 점들을 지나는 매끈한 선 */
  function smooth(c, P, close) { c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length - 1; i++) c.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); const e = P[P.length - 1]; c.lineTo(e[0], e[1]); if (close) c.closePath(); }
  const soft = (b, c, al, f) => { [[1.3, .3], [1.05, .45], [.8, .55]].forEach(([k, q]) => { b.fillStyle = css(c, al * q); f(k); }); };
  function blob(b, x, y, rx, ry, R, irr) {
    const n = 11, ps = []; irr = irr == null ? .35 : irr;
    for (let i = 0; i < n; i++) { const an = i / n * TAU, r = 1 - irr / 2 + R() * irr; ps.push([x + cos(an) * rx * r, y + sin(an) * ry * r]); }
    b.beginPath(); b.moveTo((ps[n - 1][0] + ps[0][0]) / 2, (ps[n - 1][1] + ps[0][1]) / 2); for (let i = 0; i < n; i++) { const p = ps[i], q = ps[(i + 1) % n]; b.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); } b.closePath();
  }
  /* 고르게 흩뿌리기 */
  function scatter(R, n, x0, x1, v0, v1, B, tries) {
    const out = []; for (let i = 0; i < n; i++) { let bp = null, bd = -1; for (let k = 0; k < (tries || 5); k++) { const x = lerp(x0, x1, R()), v = lerp(v0, v1, R()), y = B.Y(x, v); if (R() > B.h(x) / ((B.mt + B.mb) / 2) + .12) continue; let dd = 9; for (let j = max(0, out.length - 160); j < out.length; j++) { const q = out[j], e = (q[0] - x) * (q[0] - x) + (q[1] - y) * (q[1] - y); if (e < dd) dd = e; } if (dd > bd) { bd = dd; bp = [x, y, v]; } } if (bp) out.push(bp); }
    return out;
  }
  const disc = (b, x, y, rx, ry) => { b.beginPath(); b.ellipse(x, y, rx, ry == null ? rx : ry, 0, 0, TAU); b.fill(); };

  /* ───── 무늬. B는 펼친 겉면의 윤곽, B.P(x, y)는 옆에서 본 자리 → 펼친 자리 ───── */
  const PAT = {
    mirror(b, B, p, o) {
      const { R } = o, put = (x, y, r) => { const g = b.createRadialGradient(x - r * .3, y - r * .4, r * .1, x, y, r * 1.1); g.addColorStop(0, 'rgba(232,214,150,.95)'); g.addColorStop(.6, 'rgba(176,150,84,.92)'); g.addColorStop(1, 'rgba(76,64,30,.92)'); b.fillStyle = g; disc(b, x, y, r, r * .92); o.bump(x, y, r); };
      for (let i = 0; i < 17; i++) { const x = .22 + i * .034; put(x, -B.top(x) + .022 + R() * .006, .017 + R() * .006); } for (let i = 0; i < 11; i++) { const x = .25 + i * .05; if (R() > .22) put(x, B.Y(x, -.02 + R() * .1), .016 + R() * .008); }
      for (let i = 0; i < 9; i++) { const x = .62 + R() * .16; put(x, B.Y(x, R() * 1.4 - .7), .012 + R() * .006); } for (let i = 0; i < 6; i++) { const x = .24 + R() * .06; put(x, B.Y(x, R() * 1.2 - .5), .013 + R() * .006); }
    },
    patch(b, B, [c, n, s, seed]) { const R = rng(seed + 'k'); b.fillStyle = css(c, .97); for (let i = 0; i < n; i++) { const x = lerp(.04, .78, (i + R()) / n), v = -.85 + R() * .9; blob(b, x, B.Y(x, v), s * (.45 + R() * .55), s * (.35 + R() * .45), R, .7); b.fill(); } },
    mottle(b, B, [c, n, s, al], o) { scatter(o.R, n, .03, B.tb, -1, .6, B, 3).forEach(([x, y, v]) => { const k = .5 + o.R() * .9; b.fillStyle = css(c, al * (.55 + o.R() * .6) * (1 - .5 * ss(.1, .7, v))); blob(b, x, y, s * k * 1.15, s * k * .8, o.R, .7); b.fill(); }); },
    saddle(b, B, [c, xs, al]) { xs.forEach(([x, w]) => soft(b, c, al, (k) => { const h = B.top(x), q = w * .5 * k; b.beginPath(); b.moveTo(x - q, -h * 1.2); b.bezierCurveTo(x - q * .9, -h * .3, x - q * .55, B.bot(x) * .3 * k, x + q * .1, B.bot(x) * .36 * k); b.bezierCurveTo(x + q * .75, B.bot(x) * .3 * k, x + q * .95, -h * .3, x + q, -h * 1.2); b.fill(); })); },
    blotch(b, B, [c, n, s, v, al], o) { for (let i = 0; i < n; i++) { const x = lerp(.16, B.tb - .025, n > 1 ? i / (n - 1) : .5) + (o.R() - .5) * .02, y = B.Y(x, v), q = s * .62 * (.8 + o.R() * .4), sd = o.R(); soft(b, c, al, (k) => { blob(b, x, y, q * k, q * k * .9, rng(sd), .55); b.fill(); }); } },
    rosette(b, B, [c, n], o) { scatter(o.R, n, .1, B.tb - .01, -.95, .72, B, 9).forEach(([x, y]) => { const s = .0145 + o.R() * .013, sd = o.R(); b.fillStyle = css(c, .9); blob(b, x, y, s * 1.2, s, rng(sd), .5); b.fill(); b.fillStyle = css(o.C[1], .75); blob(b, x + .001, y, s * .55, s * .42, rng(sd + 1), .5); b.fill(); }); b.strokeStyle = css(c, .8); b.lineWidth = .011; b.beginPath(); [[.02, -.008], [.1, -.045], [.2, -.09]].forEach((p, i) => { const q = B.P(p[0], p[1]); b[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); b.stroke(); },
    band(b, B, [c, v, w, al], o) { const g = o.g; for (let i = 0; i < 34; i++) { const t = i / 33, x = lerp(g + .01, B.tb, t), y = B.Y(x, v + (o.R() - .5) * .16), q = w * lerp(.62, .4, t) * (.65 + o.R() * .6); soft(b, c, al * .6, (k) => { blob(b, x, y, q * k * .8, q * k * .62, rng(i + 'b'), .6); b.fill(); }); } b.strokeStyle = css(c, al * .6); b.lineWidth = .012; b.beginPath(); b.moveTo(.03, B.Y(.03, .1)); b.quadraticCurveTo(.1, -.035, g - .02, B.Y(g, v)); b.stroke(); },
    stripe(b, B, [c, v, x0, x1, w, al]) { soft(b, c, al, (k) => { b.beginPath(); const n = 40, T = (t) => pow(max(0, min(1, t * 7, (1 - t) * 9)), .6), pt = (t, s) => { const x = lerp(x0, x1, t); return [x, B.Y(x, v) + s * w * k * B.h(x) * T(t)]; }; for (let i = 0; i <= n; i++) b[i ? 'lineTo' : 'moveTo'](...pt(i / n, -1)); for (let i = n; i >= 0; i--) b.lineTo(...pt(i / n, 1)); b.fill(); }); },
    dots(b, B, [c, n, r, v0, v1, al], o) { scatter(o.R, n, o.g * .55, B.tb + .005, v0, v1, B, 6).forEach(([x, y]) => { const q = r * (.65 + o.R() * .6); b.fillStyle = css(c, al * .35); disc(b, x, y, q * 1.35, q * 1.2); b.fillStyle = css(c, al * .9); blob(b, x, y, q * 1.02, q * .9, o.R, .3); b.fill(); }); },
    scutes(b, B, [c], o) { [[-.95, 13, .024], [-.06, 27, .015], [.86, 10, .02]].forEach(([v, n, s]) => { for (let i = 0; i < n; i++) { const x = lerp(.25, .79, i / (n - 1)), y = B.Y(x, v), q = s * lerp(1, .55, i / n); b.fillStyle = css(c, .95); b.beginPath(); b.moveTo(x - q * .8, y); b.lineTo(x, y - q * .75); b.lineTo(x + q * .9, y); b.lineTo(x, y + q * .75); b.fill(); o.bump(x, y, q * 1.1); } }); },
    bars(b, B, [c, n, x0, x1, w, al], o) { for (let i = 0; i < n; i++) { const x = n > 1 ? lerp(x0, x1, i / (n - 1)) : x0, q = w * .75, s = o.R() * 9; soft(b, c, al, (k) => { b.beginPath(); const m = 16, P = (t, d) => { const v = lerp(-1.12, 1.12, t); return [x + .016 * (1 - v * v) + d * q * k * (1 - .28 * ss(.2, 1, v)) + (noise(s + t * 5, d * 3) - .5) * w * .5, B.Y(x, v)]; }; for (let j = 0; j <= m; j++) b[j ? 'lineTo' : 'moveTo'](...P(j / m, -1)); for (let j = m; j >= 0; j--) b.lineTo(...P(j / m, 1)); b.fill(); }); } },
    oval(b, B, [c, x, y, rx, ry, al]) { const p = B.P(x, y); soft(b, c, al, (k) => disc(b, p[0], p[1], rx * k, ry * k)); },
    parr(b, B, [c, n, al]) { for (let i = 0; i < n; i++) { const x = lerp(.25, B.tb - .02, i / (n - 1)); soft(b, c, al, (k) => disc(b, x, B.Y(x, -.04), .0165 * k, B.h(x) * .5 * k)); } },
    ear(b, B, [c, al], o) { const x = o.g - .004, y = -B.top(x) * .3, r = min(.017, B.h(x) * .14); soft(b, c, al == null ? 1 : al, (k) => disc(b, x, y, r * k, r * k)); },
    spots1(b, B, [c, n, r, v, al], o) { for (let i = 0; i < n; i++) { const x = lerp(o.g + .035, B.tb - .02, i / (n - 1)); soft(b, c, al, (k) => disc(b, x, B.Y(x, v), r * k * 1.05, r * k * .85)); } },
    lines(b, B, [c, n, al], o) { b.strokeStyle = css(c, al); b.lineWidth = .0045; for (let i = 0; i < n; i++) { const v = lerp(-.88, .62, i / (n - 1)); b.beginPath(); for (let j = 0; j <= 30; j++) { const x = lerp(o.g + .02, B.tb, j / 30); b[j ? 'lineTo' : 'moveTo'](x, B.Y(x, v)); } b.stroke(); } },
    gillred() {},
    cells(b, B, [c, n, s, al], o) { scatter(o.R, n, .06, B.tb + .004, -1, .96, B, 8).forEach(([x, y, v]) => { const k = s * (.62 + o.R() * .5) * (1 - .35 * ss(.3, 1, v)); b.fillStyle = css(c, al); blob(b, x, y, k * 1.05, k * .92, o.R, .5); b.fill(); }); },
    sweep(b, B, [c, n, w, al]) { for (let i = 0; i < n; i++) { const v = lerp(-.82, .72, i / (n - 1)); soft(b, c, al, (k) => { b.beginPath(); const m = 24, P = (t, d) => { const x = lerp(.05, B.tb + .02, t), y = B.Y(x, v) - .075 * sin(t * PI * .62) * (1 - abs(v) * .4) + .012; return [x, y + d * w * .42 * k * lerp(.5, 1, sin(PI * min(1, t * 1.2 + .15)))]; }; for (let j = 0; j <= m; j++) b[j ? 'lineTo' : 'moveTo'](...P(j / m, -1)); for (let j = m; j >= 0; j--) b.lineTo(...P(j / m, 1)); b.fill(); }); } },
    slant(b, B, [c, n, w, al, dir], o) { const s = dir || 1; for (let i = 0; i < n; i++) { const x = lerp(o.g - .06, B.tb + .02, (i + .3) / n), sd = o.R() * 9; soft(b, c, al, (k) => { b.beginPath(); const m = 14, P = (t, d) => { const v = lerp(-1.1, .85, t); return [x + s * lerp(.05, -.06, t) + d * w * .55 * k * lerp(1, .55, t) + (noise(sd + t * 4, d * 2) - .5) * w * .5, B.Y(x, v)]; }; for (let j = 0; j <= m; j++) b[j ? 'lineTo' : 'moveTo'](...P(j / m, -1)); for (let j = m; j >= 0; j--) b.lineTo(...P(j / m, 1)); b.fill(); }); } },
    at(b, B, [c, ps, al]) { ps.forEach(([x, y, r]) => { const p = B.P(x, y); soft(b, c, al, (k) => disc(b, p[0], p[1], r * k)); }); },
    wtri(b, B, [c, x, y]) { const p = B.P(x, y); b.fillStyle = css(c, .95); b.beginPath(); b.moveTo(p[0], p[1]); b.lineTo(p[0] + .034, p[1] + .004); b.lineTo(p[0] + .008, p[1] + .032); b.fill(); },
    ocell(b, B, [c, x, y, r]) { const p = B.P(x, y); b.fillStyle = 'rgba(255,250,235,.55)'; disc(b, p[0], p[1], r * 1.35); soft(b, c, .95, (k) => disc(b, p[0], p[1], r * k)); },
    ocellw(b, B, [c, c2, x, y, r]) { const p = B.P(x, y); b.fillStyle = css(c2, .95); blob(b, p[0], p[1], r * 1.42, r * 1.36, rng('o' + x), .2); b.fill(); b.fillStyle = css(c, .97); blob(b, p[0], p[1], r, r * .96, rng('p' + x), .25); b.fill(); },
    eyebar(b, B, [c, c2], o) { const x = o.a.e[0]; b.lineCap = 'butt'; b.strokeStyle = css(c2, .95); b.lineWidth = .026; b.beginPath(); b.moveTo(x + .07, -.4); b.quadraticCurveTo(x + .03, 0, x + .045, .4); b.stroke(); b.strokeStyle = css(c, .95); b.lineWidth = .034; b.beginPath(); b.moveTo(x + .035, -.4); b.quadraticCurveTo(x - .01, 0, x + .012, .4); b.stroke(); b.lineCap = 'round'; },
    scute(b, B, [c], o) { const n = 34; for (let i = 0; i < n; i++) { const t = i / (n - 1), x = lerp(.3, B.tb - .004, t), v = -.42 * pow(max(0, 1 - t * 2), 1.4), y = B.Y(x, v), s = lerp(.006, .0145, ss(.25, .8, t)) * (1 - .25 * ss(.9, 1, t)); b.fillStyle = css(c, .42); b.beginPath(); b.moveTo(x - .006, y - s); b.lineTo(x + .008, y); b.lineTo(x - .006, y + s); b.lineTo(x - .001, y); b.fill(); o.ridge(x, y, s); } },
    worm(b, B, [c, n, from], o) { const x0 = from || .15; b.strokeStyle = css(c, .85); for (let i = 0; i < n; i++) { const x = lerp(x0, B.tb - .02, i / (n - 1)), s = o.R() * 6; b.lineWidth = .0085 * (.75 + o.R() * .4); b.beginPath(); for (let j = 0; j <= 14; j++) { const t = j / 14, v = lerp(-1.1, -.12 - .16 * sin(s), t); b[j ? 'lineTo' : 'moveTo'](x + sin(t * 7 + s) * .009 + t * .012, B.Y(x, v)); } b.stroke(); } },
    rows(b, B, [c, m, r, al], o) { for (let k = 0; k < m; k++) { const v = lerp(-.62, .3, m > 1 ? k / (m - 1) : .5), n = Math.round(24 - k * 2); for (let i = 0; i < n; i++) { const x = lerp(o.g + .02, B.tb - .03, (i + (k % 2) * .5) / n) + (o.R() - .5) * .008, q = r * (.7 + o.R() * .5); b.fillStyle = css(c, al); disc(b, x, B.Y(x, v), q, q * .85); } } },
    eyeslash(b, B, [c], o) { const e = o.a.e, p = B.P(e[0] - .035, e[1] + .018), q = B.P(e[0] + .02, e[1] - .01); b.strokeStyle = css(c, .6); b.lineWidth = .017; b.beginPath(); b.moveTo(p[0], p[1]); b.quadraticCurveTo(q[0], q[1], e[0] + .1, -B.top(e[0] + .1) * 1.02); b.stroke(); },
    net(b, B, [c, n, s, al], o) { b.strokeStyle = css(c, al); scatter(o.R, n, .02, B.tb, -1, .75, B, 7).forEach(([x, y]) => { b.lineWidth = s * .28; blob(b, x, y, s * (.75 + o.R() * .5), s * (.55 + o.R() * .4), o.R, .6); b.stroke(); }); },
    slantw(b, B, [c, n, w, al]) { for (let i = 0; i < n; i++) { const x = .1 + i * .115; soft(b, c, al, (k) => { b.beginPath(); const m = 16, P = (t, d) => { const xx = x + t * .3; return [xx, B.Y(min(xx, B.tb), lerp(-1.02, .22, pow(t, .9))) + d * w * k * sin(PI * min(1, t + .22)) * .8]; }; for (let j = 0; j <= m; j++) b[j ? 'lineTo' : 'moveTo'](...P(j / m, -1)); for (let j = m; j >= 0; j--) b.lineTo(...P(j / m, 1)); b.fill(); }); } },
    hex(b, B, [c, s, al], o) { b.strokeStyle = css(c, al); b.lineWidth = .0048; const dx = s * .866, q = s / 2; for (let j = -9; j < 10; j++) for (let i = 1; i < 26; i++) { const x = i * dx + (j & 1 ? dx / 2 : 0), y = j * s * .75; if (x > B.tb + .01) continue; b.beginPath(); for (let k = 0; k < 6; k++) { const an = PI / 6 + k * PI / 3; b[k ? 'lineTo' : 'moveTo'](x + cos(an) * q, y + sin(an) * q); } b.closePath(); b.stroke(); o.plate(x, y, q); } },
    /* 표범 무늬: 크고 작은 얼룩, 몇 개만 속이 비었다 */
    leop(b, B, [c, n, s, al, v0, v1], o) { scatter(o.R, n, .05, B.tb + .005, v0 == null ? -1 : v0, v1 == null ? .8 : v1, B, 8).forEach(([x, y, v], i) => { const k = s * (.4 + o.R() * o.R() * 1.5) * (1 - .4 * ss(.2, .9, v)), sd = i + 'l'; b.fillStyle = css(c, al); blob(b, x, y, k * 1.25, k, rng(sd), .75); b.fill(); if (k > s * .95 && i % 2) { b.fillStyle = css(o.C[1], .8); blob(b, x, y, k * .5, k * .36, rng(sd + 1), .7); b.fill(); } }); },
    /* 넙치류 */
    fdots(b, B, [c, n, r, al], o) { scatter(o.R, n, .05, B.tb - .02, -.92, .92, B, 6).forEach(([x, y]) => { const q = r * (.6 + o.R() * .7); b.fillStyle = css(c, al); blob(b, x, y, q, q * .92, o.R, .35); b.fill(); }); },
    fblot(b, B, [c, n, r, al], o) { scatter(o.R, n, .05, B.tb - .02, -.8, .8, B, 6).forEach(([x, y]) => { const q = r * (.7 + o.R() * .6), sd = o.R(); soft(b, c, al, (z) => { blob(b, x, y, q * z, q * z * .85, rng(sd), .6); b.fill(); }); }); },
    fring(b, B, [c, n, r, al], o) { scatter(o.R, n, .05, B.tb - .02, -.78, .78, B, 6).forEach(([x, y]) => { b.strokeStyle = css(c, al); b.lineWidth = r * .4; blob(b, x, y, r * (.8 + o.R() * .5), r * (.7 + o.R() * .5), o.R, .4); b.stroke(); }); },
    ring6(b, B, [c], o) { [[.36, -.55], [.36, .55], [.55, -.55], [.55, .55], [.7, -.42], [.7, .42]].forEach(([x, v]) => { const y = B.Y(x, v); b.fillStyle = css(c, .5); disc(b, x, y, .022); b.strokeStyle = css(c, .9); b.lineWidth = .006; b.stroke(); b.fillStyle = css(o.C[2], .8); disc(b, x, y, .009); }); },
    bony(b, B, [c], o) { [-.62, -.04, .6].forEach((v) => { for (let i = 0; i < 15; i++) { const x = .27 + i * .034, y = B.Y(x, v), q = .0095 * (.7 + o.R() * .6); b.fillStyle = css(c, .85); blob(b, x, y, q * 1.2, q, o.R, .5); b.fill(); o.bump(x, y, q * 1.2); } }); },
  };
  FT.PAT = PAT;
  /* 옆줄이 등을 따라 휘는 무리와 그 높이 */
  const ARC = { bream: .58, doldom: .6, rock: .58, grouper: .55, seabass: .42, croaker: .5, girella: .55, perch: .55, gill: .6, surfperch: .6, tila: .55, wrasse: .6, hump: .55, bfly: .65, bigeye: .6, bass: .45, mahi: .4, dory: .55, tile: .5, trev: .5, scad: .5, yellowtail: .42, pomfret: .5, file: .45, spanish: .3, mackerel: .5, tuna: .4, stone: .5, sculpin: .45 };

  FT.skin = function (md, W) {
    const m = md.m, { a, B, C } = m, tw = m.tx[1] - m.tx[0], H = clamp(Math.round(W * 2 * m.S / tw / 16) * 16, 64, W * 2), kx = W / tw, ky = H / (2 * m.S), R = rng(m.sp.id);
    const cv = FT.canvas(W, H), b = cv.getContext('2d'), rc = FT.canvas(W, H), r = rc.getContext('2d', { willReadFrequently: true });
    [b, r].forEach((c) => { c.setTransform(kx, 0, 0, ky, -m.tx[0] * kx, m.S * ky); c.lineJoin = c.lineCap = 'round'; });
    const U = { sx: B.sx, tb: B.tb, top: m.arcT, bot: m.arcB, mt: 0, mb: 0, P: (x, y) => [x, m.surf(x, y).s] }; U.h = (x) => (U.top(x) + U.bot(x)) / 2; U.Y = (x, v) => (v < 0 ? v * U.top(x) : v * U.bot(x)); for (let i = 0; i < 20; i++) { const x = lerp(B.sx, B.tb, i / 19); U.mt = max(U.mt, U.top(x)); U.mb = max(U.mb, U.bot(x)); }
    const g0 = m.flat ? (a.sole ? .17 : .215) : a.g || .2, out = dark(C[0], .55);

    /* 도톰한 정도: 빨강 = 높이(110이 바닥), 초록 = 비늘이 보이는 정도 */
    r.fillStyle = 'rgb(110,255,0)'; r.fillRect(-1, -2, 3, 4);
    const up = (h) => { r.globalCompositeOperation = 'lighter'; r.strokeStyle = r.fillStyle = 'rgb(' + (h | 0) + ',0,0)'; }, down = (h) => { r.globalCompositeOperation = 'multiply'; r.strokeStyle = r.fillStyle = 'rgb(' + clamp(255 - h * 2.3 | 0, 0, 255) + ',255,255)'; }, mask = (g, al) => { r.globalCompositeOperation = 'multiply'; r.fillStyle = r.strokeStyle = 'rgba(255,' + (g * 255 | 0) + ',255,' + (al == null ? 1 : al) + ')'; };
    const o = { R, a, C, g: g0, bump(x, y, q) { up(7); for (let i = 1; i <= 6; i++) { r.beginPath(); r.ellipse(x, y, q * i / 6, q * i / 6 * .92, 0, 0, TAU); r.fill(); } mask(.1); r.beginPath(); r.ellipse(x, y, q, q * .92, 0, 0, TAU); r.fill(); }, ridge(x, y, s) { up(20); r.lineWidth = .003; r.beginPath(); r.moveTo(x - .007, y); r.lineTo(x + .007, y); r.stroke(); up(12); r.beginPath(); r.moveTo(x - .006, y - s); r.lineTo(x + .008, y); r.lineTo(x - .006, y + s); r.fill(); mask(0); r.lineWidth = s * 2; r.beginPath(); r.moveTo(x - .006, y); r.lineTo(x + .006, y); r.stroke(); }, plate(x, y, q) { up(9); for (let i = 1; i <= 4; i++) { r.beginPath(); r.arc(x, y, q * .92 * i / 4, 0, TAU); r.fill(); } } };

    /* 머리의 판 가장자리: 앞쪽에서 서서히 올라와 뚝 떨어진다 */
    const plate = (P, w, h, front) => { r.save(); smooth(r, P); front.forEach((q) => r.lineTo(q[0], q[1])); r.closePath(); r.clip(); const n = W >= 1500 ? h : 24; up(h / n); for (let k = 1; k <= n; k++) { r.lineWidth = 2 * w * k / n; smooth(r, P); r.stroke(); } r.restore(); };
    const line = (P, w, c, al) => { b.strokeStyle = css(c, al); b.lineWidth = w; smooth(b, P); b.stroke(); }, groove = (P, w, h) => { down(h * .5); r.lineWidth = w; smooth(r, P); r.stroke(); down(h * .5); r.lineWidth = w * .5; smooth(r, P); r.stroke(); };
    const V = (x, v) => [x, U.Y(x, v)], hs = a.hs == null ? (a.sc ? .5 : 0) : a.hs;

    (a.pt || []).forEach((p) => PAT[p[0]] && PAT[p[0]](b, U, p.slice(1), o));
    if (a.wd) { b.fillStyle = 'rgba(255,255,255,.95)'; for (let i = 0; i < 34; i++) disc(b, .12 + i * .0245, U.P(.12 + i * .0245, -.006)[1], .0026); }
    /* 옆줄 */
    if (a.ll || m.flat) {
      const P = []; if (m.flat) { if (a.sole) [-.52, 0].forEach((v) => { const q = []; for (let i = 0; i <= 30; i++) q.push(V(lerp(.14, B.tb, i / 30), v)); line(q, .0028, dark(C[0], .35), .5); groove(q, .004, 26); }); else { for (let i = 0; i <= 40; i++) { const t = i / 40, x = lerp(.2, B.tb + .02, t); P.push([x, U.P(x, -a.h * .42 * pow(max(0, sin(PI * clamp(t / .28, 0, 1))), .8) * (t < .28 ? 1 : 0))[1]]); } } }
      else { const arc = a.lla != null ? a.lla : ARC[a.sh] || 0; for (let i = 0; i <= 44; i++) { const t = i / 44, x = lerp(g0 - .008, B.tb + .012, t); P.push(V(x, arc ? -arc * (.88 + .12 * sin(min(1, t * 2.6) * PI / 2)) * (1 - ss(a.lle || .62, 1, t)) : (a.llc == null ? -.24 : a.llc) * pow(1 - t, 2.2) + .02)); } }
      if (P.length) { line(P, .0032, lum(C[1]) > .28 ? dark(C[0], .25) : light(C[1], .4), max(.35, a.ll || .5) * .9); groove(P, .005, 9); up(15); r.setLineDash([.004, .006]); r.lineWidth = .003; smooth(r, P); r.stroke(); r.setLineDash([]); }
    }
    if (m.head) m.head(b, r, U, o); else head();
    /* 지느러미 뿌리 그늘 */
    (a.d || []).forEach((f) => { b.strokeStyle = css(out, .3); b.lineWidth = .009; b.beginPath(); for (let i = 0; i <= 20; i++) { const x = lerp(f[1], f[2], i / 20); b[i ? 'lineTo' : 'moveTo'](x, -U.top(x)); } b.stroke(); });
    (a.a || []).forEach((f) => { b.strokeStyle = css(out, .22); b.lineWidth = .008; b.beginPath(); for (let i = 0; i <= 20; i++) { const x = lerp(f[1], f[2], i / 20); b[i ? 'lineTo' : 'moveTo'](x, U.bot(x)); } b.stroke(); });

    function head() {
      const e = a.e, eyes = (m.eyes || []).map(([x, y, q]) => { const p = U.P(x, y); return [p[0], p[1], q]; }), ex = eyes.length ? eyes[0][0] : .1, front = [[-.5, 2], [-.5, -2]];
      if (!a.slits && !a.gs && (!B.point || a.g || m.flat)) {
        /* 아감딱지, 앞아감딱지 */
        const G0 = [[-.036, -.66], [-.012, -.46], [.007, -.22], [.012, .02], [.004, .27], [-.016, .52], [-.046, .76], [-.092, .95]].map(([d, v]) => V(g0 + d * (a.gw || 1), v * (m.flat ? .8 : 1)));
        const q0 = lerp(ex + (e ? e[2] : .01), g0, .5), Q0 = [[.006, -.32], [.013, -.05], [.01, .25], [-.006, .52], [-.034, .72], [-.075, .82]].map(([d, v]) => V(max(.02, q0 + d), v * (m.flat ? .8 : 1)));
        r.save(); smooth(r, G0); front.forEach((q) => r.lineTo(q[0], q[1])); r.closePath(); r.clip(); mask(hs); r.fillRect(-.5, -2, 1, 4); r.restore();
        b.save(); smooth(b, G0); [[2, 2], [2, -2]].forEach((q) => b.lineTo(q[0], q[1])); b.closePath(); b.clip(); for (let k = 1; k <= 5; k++) line(G0, .03 * k / 5, out, .1); b.restore();
        plate(Q0, .03, a.pel ? 24 : 38, front); plate(G0, .05, a.pel ? 50 : 70, front);
        line(G0, .0042, out, a.pel ? .4 : .58); line(Q0, .003, out, a.pel ? .13 : .22); groove(Q0, .005, a.pel ? 6 : 11);
        const gr = (a.pt || []).find((p) => p[0] === 'gillred'); if (gr) line(G0, .011, gr[1], .92);
        /* 아래쪽 아감막 */
        [.8, .9].forEach((k) => { const P = [[-.03, k], [-.07, k + .06], [-.13, k + .07]].map(([d, v]) => V(max(.015, g0 + d), min(1, v))); groove(P, .004, 22); });
      } else if (a.slits) for (let i = 0; i < 5; i++) { const x = .168 + i * .0165, P = [V(x + .004, -.12), V(x - .004, .25), V(x + .003, .62)]; line(P, .0042, out, .85); groove(P, .007, 60); }
      else if (a.gs) { const P = [V(g0 + .006, a.eel ? -.35 : -.02), V(g0 - .004, .25), V(g0 + .004, a.eel ? .75 : .42)]; line(P, .006, out, .8); groove(P, .01, 60); }
      /* 비늘 없는 주둥이와 눈 둘레 */
      const gs = r.createRadialGradient(m.x0, 0, .01, m.x0, 0, max(.05, ex * 1.12)); gs.addColorStop(0, 'rgb(255,0,255)'); gs.addColorStop(.75, 'rgb(255,0,255)'); gs.addColorStop(1, 'rgb(255,255,255)'); r.globalCompositeOperation = 'multiply'; r.fillStyle = gs; r.fillRect(-.3, -1, .8, 2);
      /* 입 */
      if (m.mp) {
        const p = m.mp, P = []; for (let i = 0; i <= 12; i++) { const c = bez(p[0], p[1], p[2], i / 12); P.push(U.P(max(c[0], m.x0 + .0005), c[1])); }
        const big = m.mt === 'b', off = (d) => P.map(([x, y]) => [x + d * .25, y + d]); if (m.thin) { line(off(-.0046), .0052, mix(C[0], C[1], .3), .5); line(off(.0044), .0052, light(C[2] || C[1], .1), .55); line(P, .0072, out, .22); line(P, .0026, '#120e0e', .85); up(16); r.lineWidth = .005; smooth(r, off(.0052)); r.stroke(); groove(P, .0055, 46); } else { line(P, .011, out, .28); line(P, .0046, '#0c0a0a', .85); groove(P, .009, 70); }
        const E = P[12], q = P[8]; if (!m.flat && m.mt !== 'k') { const j = [[E[0] + .003, E[1] - .012], [E[0] + .009, E[1] + .002], [E[0] - .001, E[1] + .013]]; groove(j, .004, m.thin ? 14 : 28); line(j, .003, out, m.thin ? .14 : .26); }
        if (big) { const w = [q[0] - .012, q[1] - .013], M2 = [[w[0], w[1]], [E[0] - .004, E[1] - .021], [E[0] + .013, E[1] - .011], [E[0] + .012, E[1] + .008], [E[0] - .006, E[1] + .006]]; plate(M2.slice().reverse(), .016, 40, [[w[0], w[1] + .01]]); line(M2, .0026, out, .4); }
        /* 눈 아래 뼈판 */
        if (a.sub && eyes.length && !m.flat) { const P2 = [[lerp(p[0][0], E[0], .45), P[5][1] - .024], [lerp(p[0][0], E[0], .8), P[9][1] - .019], [E[0] + .012, E[1] - .016], [E[0] + .034, E[1] - .026], [E[0] + .05, E[1] - .046]]; groove(P2, .004, 12); line(P2, .0026, out, .1); }
      }
      /* 콧구멍 */
      if (eyes.length && a.nose !== 0) { const [x, y, q] = eyes[0], nx = lerp(B.sx, x - q, .62), ny = U.P(nx, a.e ? a.e[1] * .86 : -.01)[1] + (m.flat ? .004 : 0); [[0, 0, 1], [.0105, .001, 1.15]].forEach(([dx, dy, k]) => { const z = .0017 * k; up(8); r.beginPath(); r.ellipse(nx + dx, ny + dy, z * 2, z * 1.7, 0, 0, TAU); r.fill(); down(60); r.beginPath(); r.ellipse(nx + dx, ny + dy, z * 1.2, z, 0, 0, TAU); r.fill(); b.fillStyle = css(out, .8); disc(b, nx + dx, ny + dy, z * 1.15, z * .9); }); }
      /* 눈둘레 */
      eyes.forEach(([x, y, q]) => { mask(0); r.beginPath(); r.arc(x, y, q * 1.45, 0, TAU); r.fill(); for (let i = 1; i <= 6; i++) { up(4); r.lineWidth = q * .62 * i / 6; r.beginPath(); r.arc(x, y, q * 1.24, 0, TAU); r.stroke(); } groove([[x - q * 1.1, y + q * .9], [x, y + q * 1.5], [x + q * 1.15, y + q * .8]], .003, 6); [1.6, 1.42, 1.26].forEach((k) => { b.fillStyle = css(out, .085); disc(b, x, y, q * k); }); b.fillStyle = css(out, .72); disc(b, x, y, q * 1.07); });
      /* 가슴지느러미 뿌리 */
      if (a.pc && !m.flat) { const [x, yr, l, kd] = a.pc; if (!kd) { const p = U.P(x, B.Y(x, yr)), k = l * .2; b.fillStyle = css(out, .16); for (let i = 1; i <= 5; i++) { b.save(); b.translate(p[0] + l * .38, p[1] + k * .9); b.rotate(.3); b.scale(l * .1 * i, l * .028 * i); disc(b, 0, 0, 1); b.restore(); } mask(.2); r.beginPath(); r.ellipse(p[0] - .002, p[1] + k * .5, .012, k * .8, 0, 0, TAU); r.fill(); up(9); for (let i = 1; i <= 5; i++) { r.beginPath(); r.ellipse(p[0] + .001, p[1] + k * .5, .013 * i / 5, k * .85 * i / 5, 0, 0, TAU); r.fill(); } line([[p[0] + .005, p[1] - k * .15], [p[0] + .009, p[1] + k * .5], [p[0] + .003, p[1] + k * 1.15]], .004, out, .45); } }
    }

    return { col: cv, rel: bake(rc, r, W, H, kx, ky), W, H, fin: fins(m, W >= 1500 ? 1024 : 512) };
  };

  /* 높이 그림 → 표면 기울기(빨강·초록), 비늘(파랑), 파인 곳 그늘(투명도) */
  function bake(rc, r, W, H, kx, ky) {
    const d = r.getImageData(0, 0, W, H).data, n = W * H, h = new Float32Array(n), t = new Float32Array(n), o = new Uint8Array(n * 4), K = .034 / 255;
    for (let i = 0; i < n; i++) h[i] = d[i * 4];
    const blur = (s, q, rad) => { const w = 1 / (2 * rad + 1); for (let y = 0; y < H; y++) { let a = 0, j = y * W; for (let x = -rad; x <= rad; x++) a += s[j + clamp(x, 0, W - 1)]; for (let x = 0; x < W; x++) { q[j + x] = a * w; a += s[j + min(W - 1, x + rad + 1)] - s[j + max(0, x - rad)]; } } }, blurY = (s, q, rad) => { const w = 1 / (2 * rad + 1); for (let x = 0; x < W; x++) { let a = 0; for (let y = -rad; y <= rad; y++) a += s[clamp(y, 0, H - 1) * W + x]; for (let y = 0; y < H; y++) { q[y * W + x] = a * w; a += s[min(H - 1, y + rad + 1) * W + x] - s[max(0, y - rad) * W + x]; } } };
    const r1 = max(1, Math.round(W / 1400)); blur(h, t, r1); blurY(t, h, r1); blur(h, t, r1); blurY(t, h, r1);
    const br = max(2, Math.round(W / 130)), g = new Float32Array(n); blur(h, t, br); blurY(t, g, br);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, gx = (h[y * W + min(W - 1, x + 1)] - h[y * W + max(0, x - 1)]) * .5 * K * kx, gy = (h[min(H - 1, y + 1) * W + x] - h[max(0, y - 1) * W + x]) * .5 * K * ky, q = i * 4; o[q] = clamp(128 + gx * 64, 0, 255); o[q + 1] = clamp(128 + gy * 64, 0, 255); o[q + 2] = d[q + 1]; o[q + 3] = clamp(255 - max(0, g[i] - h[i]) * 5.2, 40, 255); }
    return o;
  }

  /* 지느러미 색판: 4×2칸. 가로 = 살 순서, 세로 = 뿌리(위) → 끝(아래) */
  function fins(m, W) {
    const { a, C } = m, cv = FT.canvas(W, W / 2), b = cv.getContext('2d'), R = rng(m.sp.id + 'n'), fc = rgb(a.fc || C[1]), cw = W / 4;
    const cell = (k, c, root, f) => {
      b.save(); b.beginPath(); b.rect((k % 4) * cw, (k >> 2) * cw, cw, cw); b.clip(); b.translate((k % 4) * cw, (k >> 2) * cw); b.scale(cw, cw);
      const g = b.createLinearGradient(0, 0, 0, 1); g.addColorStop(0, css(mix(c, root, .7))); g.addColorStop(.28, css(mix(c, root, .22))); g.addColorStop(.6, css(c)); g.addColorStop(1, css(dark(c, .2))); b.fillStyle = g; b.fillRect(0, 0, 1, 1);
      for (let i = 0; i < 70; i++) { const x = R(), y = R() * .9; b.fillStyle = css(R() < .5 ? dark(c, .5) : light(c, .5), .05 + R() * .07); b.fillRect(x, y, .012 + R() * .03, .15 + R() * .4); }
      if (f) f(); b.restore();
    };
    const spots = (c, n, s, al) => () => { for (let i = 0; i < n; i++) { b.fillStyle = css(c, al || .8); const x = R(), y = .12 + R() * .84, q = s * (.6 + R() * .7); blob(b, x, y, q, q * 1.3, R, .4); b.fill(); } }, edge = (c, w, al) => { const g = b.createLinearGradient(0, 1 - w * 1.5, 0, 1); g.addColorStop(0, css(c, 0)); g.addColorStop(.45, css(c, al || .92)); g.addColorStop(1, css(c, al || .92)); b.fillStyle = g; b.fillRect(0, 0, 1, 1); };
    const sp = a.fp ? spots(a.fp, 34, .034) : null, all = (...f) => () => f.forEach((q) => q && q());
    const D = all(sp, a.dte && (() => edge(a.dte, .16)), a.fedge && (() => edge(a.fedge, .14)), a.fbar && (() => { b.fillStyle = css(a.fbar, .9); for (let i = 0; i < 8; i++) b.fillRect(.06 + i * .118, 0, .034, 1); }), a.fdot && (() => { b.fillStyle = css(a.fdot, .9); for (let i = 0; i < 9; i++) disc(b, .08 + i * .105, .55, .016, .2); }));
    cell(CELL.d, rgb(a.dc || fc), C[0], D); cell(CELL.d2, rgb(a.dc2 || a.dc || fc), C[0], D);
    cell(CELL.a, rgb(a.afc || fc), mix(C[1], C[2], .4), all(sp, a.ate && (() => edge(a.ate, .16)), a.fedge && (() => edge(a.fedge, .14)), a.fbar && (() => { b.fillStyle = css(a.fbar, .9); for (let i = 0; i < 7; i++) b.fillRect(.08 + i * .13, 0, .036, 1); }), a.fdot && (() => { b.fillStyle = css(a.fdot, .9); for (let i = 0; i < 8; i++) disc(b, .1 + i * .115, .55, .018, .2); })));
    const tc = rgb(a.tc || fc); cell(CELL.t, tc, C[1], all(a.fp && a.tail && a.tail[0] !== 'lunate' && !a.tfp && spots(a.fp, 40, .024), a.tfp && spots(a.tfp, 24, .028, .95), a.tb2 && (() => { b.fillStyle = css(a.tb2, .5); for (let i = 1; i < 8; i++) b.fillRect(0, i / 8, 1, .035); }), a.tbar && (() => { b.strokeStyle = css(a.tbar, .9); b.lineWidth = .06; for (let i = 0; i < 4; i++) { b.beginPath(); b.moveTo(.42, .16 + i * .2); b.lineTo(-.02, .36 + i * .2); b.stroke(); } }), a.fbar && (() => { b.fillStyle = css(a.fbar, .9); for (let i = 0; i < 4; i++) b.fillRect(.14 + i * .21, .2, .075, .8); }), a.fdot && (() => { b.fillStyle = css(a.fdot, .9); [[.3, .4], [.7, .4], [.2, .74], [.5, .74], [.8, .74]].forEach(([x, y]) => disc(b, x, y, .05, .05)); }), a.te && (() => edge(a.te, a.tew || .13)), a.tedge && a.tedge));
    const pc = a.pc || [], wg = pc[3] === 'wing'; cell(CELL.pc, wg ? rgb(pc[4]) : mix(rgb(a.pcc || fc), C[1], a.pcc ? 0 : .18), C[1], wg ? all(spots(pc[5], 40, .03, .9), () => edge(pc[5], .1)) : pc[2] < .15 ? sp : null);
    cell(CELL.pv, rgb(a.pvc || fc), mix(C[1], C[2], .5), sp); cell(CELL.ad, rgb(a.flc || mix(fc, C[0], a.ad ? .4 : 0)), C[0]); cell(CELL.x, a.k === undefined && pc[3] === 'lion' ? [178, 74, 56] : fc, C[1]);
    return cv;
  }
})(typeof window !== 'undefined' ? window : globalThis);
