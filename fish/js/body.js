/* 물고기의 입체 뼈대. 옆모습 곡선에 두께를 주어 삼각형 그물로 만든다.
   단위 1 = 몸길이. 만드는 동안은 x: 주둥이(0) → 꼬리(1), y: 아래가 +, z: 보는 사람 쪽이 +
   FT.model(어종, {hi}) → {v, ix, nOp, m} */
(function (G) {
  'use strict';
  const FT = G.FT, { clamp, lerp, ss, dark, light, lum } = FT.u, rng = FT.rng, mix = FT.mix, rgb = FT.rgb, curve = FT.curve;
  const PI = Math.PI, TAU = PI * 2, { sin, cos, abs, min, max, sqrt, pow, hypot, acos } = Math;

  /* ───── 몸 옆모습 (위 / 아래, 천분율) ───── */
  const SX = [0, .03, .08, .15, .23, .32, .42, .52, .62, .72, .8];
  const RAW = {
    carp: '14 42 78 124 164 190 192 168 132 84 60/20 44 70 102 130 146 146 132 104 72 56',
    hera: '0 30 68 124 172 200 200 172 126 80 55/12 36 60 95 125 145 148 130 96 64 48',
    koi: '8 32 58 92 120 136 138 124 97 68 52/18 36 52 76 97 110 112 101 80 58 46',
    mirror: '8 36 68 112 148 166 164 142 106 72 54/18 40 58 86 112 128 130 116 90 62 48',
    cat: '6 24 44 62 72 78 76 66 52 38 26/14 34 52 70 88 98 90 70 52 38 24',
    bagrid: '8 30 52 80 100 96 84 70 56 44 38/14 30 44 62 78 86 82 70 54 40 34',
    snake: '4 22 40 56 66 70 70 68 62 52 40/16 32 48 62 72 76 76 70 60 48 38',
    perch: '2 28 60 100 132 145 140 122 94 66 48/16 40 62 86 106 116 114 100 78 56 44',
    bass: '2 30 56 90 116 130 130 116 92 66 50/18 44 66 90 108 118 116 102 80 58 44',
    trout: '4 26 48 74 94 105 106 98 80 56 42/12 32 52 76 94 104 104 94 74 50 38',
    slender: '2 18 34 52 66 74 75 69 56 40 30/8 22 36 54 68 76 76 68 52 36 26',
    sturg: '0 10 24 44 62 72 72 62 46 32 22/8 18 28 40 50 55 54 47 36 26 18',
    tila: '4 38 78 130 168 184 178 156 120 82 62/14 40 66 100 128 144 146 132 102 74 58',
    ayu: '2 24 44 68 84 92 92 84 68 48 36/10 28 46 68 84 92 92 82 64 44 33',
    gill: '26 78 140 204 250 268 262 224 164 100 62/30 72 116 162 196 212 210 184 134 86 58',
    minnow: '2 22 42 68 88 98 98 88 70 48 36/10 30 50 76 94 102 98 84 62 42 32',
    barbel: '10 34 56 84 104 112 108 94 74 52 40/18 34 48 66 80 88 86 76 60 44 34',
    culter: '0 10 23 44 66 80 84 78 64 46 34/8 34 56 80 98 106 104 92 70 48 34',
    rock: '14 48 82 122 150 164 160 142 112 74 54/26 56 84 112 132 140 136 122 96 66 52',
    bream: '26 64 124 176 210 232 226 194 149 87 46/22 39 62 82 104 121 129 136 133 88 46',
    doldom: '22 74 138 194 232 254 252 224 176 104 58/28 56 92 134 166 184 186 172 142 92 54',
    grouper: '2 34 64 102 130 142 138 122 96 70 56/20 46 70 96 116 126 122 108 84 62 50',
    seabass: '2 24 46 74 96 106 104 92 72 52 40/14 34 52 74 90 98 96 84 64 46 36',
    croaker: '8 36 64 98 118 124 116 98 72 46 32/20 40 58 80 96 104 102 90 66 42 28',
    mullet: '2 22 42 64 80 90 94 90 76 58 46/10 30 50 74 90 98 98 88 70 50 40',
    greenling: '4 24 44 70 88 98 98 88 70 50 38/14 32 48 68 84 92 92 82 64 46 35',
    yellowtail: '2 26 50 78 100 112 114 102 76 42 20/10 32 52 78 98 110 110 96 68 36 18',
    scad: '2 26 50 82 106 118 118 102 72 38 18/10 32 54 84 106 118 114 96 66 34 16',
    pomfret: '8 44 96 166 224 262 262 222 148 72 34/18 52 98 162 216 252 254 216 146 70 32',
    goby: '6 36 60 78 86 86 80 70 56 44 36/16 36 50 62 70 74 72 62 48 38 32',
    mackerel: '2 22 42 66 84 94 96 86 62 32 12/8 28 48 72 90 100 98 86 60 28 10',
    spanish: '2 18 34 52 66 74 76 70 54 30 12/8 24 40 58 70 78 78 70 52 28 11',
    shad: '2 26 52 84 108 120 120 104 76 46 30/10 34 62 98 124 136 132 112 80 46 28',
    needle: '0 14 22 28 32 34 34 33 30 22 14/6 16 24 31 35 37 37 35 30 22 13',
    girella: '30 66 108 148 174 188 184 164 132 92 62/28 54 80 112 138 152 152 138 112 80 58',
    file: '10 60 118 176 210 220 206 176 130 78 52/26 60 100 152 196 214 206 172 122 72 46',
    surfperch: '4 36 78 130 166 182 176 152 114 72 48/14 40 72 112 142 158 156 136 100 64 44',
    cod: '4 34 62 96 116 122 114 94 66 40 26/20 46 72 104 126 130 118 92 62 38 24',
    puffer: '10 46 78 106 122 126 118 98 70 46 36/22 50 84 124 150 158 146 114 74 44 32',
    shark: '10 24 40 60 74 80 76 62 44 28 18/16 28 40 52 60 64 62 52 38 25 16',
    bull: '22 56 84 104 108 100 86 70 52 34 24/20 36 48 56 60 60 54 46 36 26 20',
    tuna: '4 34 64 98 122 132 128 108 74 34 12/12 40 70 106 128 136 130 108 72 32 10',
    flathead: '4 14 24 36 46 50 48 42 34 26 21/10 20 30 40 47 50 48 42 33 25 20',
    tile: '20 78 108 122 126 124 118 108 94 76 60/34 58 72 84 92 96 94 88 78 64 52',
    mahi: '14 84 120 132 130 124 112 94 72 46 26/30 58 74 86 90 88 80 68 52 34 20',
    wrasse: '6 26 48 74 92 100 100 94 82 66 54/12 30 46 66 82 92 94 88 76 62 50',
    hump: '10 78 126 150 150 146 138 122 98 74 60/28 60 84 104 118 124 122 108 88 68 56',
    bfly: '4 48 118 200 246 258 244 204 142 84 54/14 40 84 148 192 210 206 178 128 78 50',
    dory: '0 50 110 178 214 226 218 186 132 70 36/22 66 114 168 200 212 204 174 122 64 32',
    herring: '2 20 38 60 76 84 84 74 56 36 24/10 32 54 80 96 104 100 84 60 36 22',
    anchovy: '2 16 28 40 48 52 51 46 37 27 20/4 16 30 46 56 60 58 50 38 26 19',
    bigeye: '4 38 74 112 136 146 142 124 94 62 42/26 56 84 112 130 138 134 116 86 56 38',
    gurnard: '16 40 60 76 84 82 74 62 48 36 28/26 38 48 58 64 64 60 52 40 30 24',
    blenny: '4 26 40 50 54 54 52 48 42 34 26/14 28 38 48 54 55 53 48 41 33 24',
    lump: '10 62 110 158 186 190 176 146 100 56 36/40 84 120 152 168 166 148 112 72 44 32',
    snail: '10 44 70 92 102 98 84 66 48 32 20/26 52 74 98 112 108 90 66 46 30 18',
    angler: '40 70 96 110 108 96 80 64 50 40 34/64 92 104 106 100 90 76 60 46 36 30',
    cuda: '2 14 26 40 50 55 55 50 41 31 25/8 20 32 44 52 56 55 50 41 31 24',
    bill: '4 24 40 56 66 70 66 56 42 24 10/8 22 34 46 54 58 56 48 36 20 9',
    lizard: '2 18 32 44 50 52 51 47 40 31 24/10 24 36 46 52 54 52 47 39 30 23',
    sandb: '8 24 40 58 70 75 73 65 52 38 29/14 26 38 52 62 67 66 59 47 35 27',
    lance: '2 12 20 28 33 35 35 33 28 21 15/4 12 20 28 33 35 35 32 27 20 14',
    trev: '8 50 94 138 162 168 158 132 90 42 16/22 46 70 100 124 136 132 112 76 36 14',
    stone: '14 56 84 108 118 114 100 80 62 46 38/30 66 88 102 108 104 92 74 56 42 34',
    sculpin: '10 36 58 74 82 80 70 58 46 34 26/14 34 48 56 60 60 54 46 36 27 22',
    gazer: '44 80 92 100 102 96 84 70 56 42 34/30 66 84 94 98 94 82 66 50 36 28',
    plot: '8 26 42 52 55 52 47 41 33 21 4/12 28 42 52 54 50 44 37 29 18 4',
    coilia: '2 18 32 44 50 49 43 35 26 17 9/4 22 42 58 64 60 51 40 29 18 8',
    box: '26 66 104 132 142 142 136 124 98 54 32/30 54 76 88 94 96 96 92 76 44 28',
    cornet: '5 7 8 9 12 18 20 20 18 13 9/5 8 9 10 14 19 20 20 18 13 9',
    eel: '35 74 95 100 100 100 98 92 80 55 8/35 76 96 100 100 100 98 92 80 55 8',
    ribbon: '20 64 95 105 106 101 90 75 55 30 4/38 76 98 105 104 98 86 70 50 28 4',
  };
  const SH = {};
  for (const k in RAW) SH[k] = RAW[k].split('/').map((s) => s.trim().split(/\s+/).map(Number));
  const DTB = { pomfret: .78, shark: .77 }, DSX = { needle: .115, bill: .2 };
  /* 반쪽 두께, 두께 흐름, 등쪽·배쪽 단면 둥글기(2 = 타원, 클수록 네모, 작을수록 날렵) */
  const WX = [0, .05, .12, .22, .35, .5, .65, .8, .92, 1];
  const WP = {
    c: [.3, .52, .74, .92, 1, .93, .74, .48, .28, .2], f: [.22, .42, .66, .88, 1, .98, .8, .5, .24, .14], h: [.42, .72, .93, 1, .92, .72, .52, .33, .2, .14],
    p: [.62, .9, 1, .98, .8, .58, .4, .27, .17, .12], e: [.4, .72, .92, 1, 1, .98, .92, .78, .5, .12], b: [.34, .62, .86, 1, 1, 1, .92, .6, .26, .16],
  };
  const WIDE = {
    carp: [.085, 'c', 2.1, 2.2], hera: [.078, 'c', 1.95, 2.1], koi: [.088, 'c', 2.2, 2.2], mirror: [.088, 'c', 2.1, 2.2], cat: [.09, 'p', 2.1, 2.3], bagrid: [.082, 'p', 1.9, 2.2], snake: [.078, 'h', 2.3, 2.4],
    perch: [.066, 'c'], bass: [.078, 'c', 2, 2.1], trout: [.062, 'f'], slender: [.05, 'f'], sturg: [.07, 'h', 1.7, 2.4], tila: [.078, 'c'], ayu: [.05, 'f'], gill: [.06, 'c'], minnow: [.055, 'f'], barbel: [.066, 'f'],
    culter: [.045, 'c', 2.1, 1.7], rock: [.084, 'c', 1.95, 2.1], bream: [.078, 'c', 1.9, 2.1], doldom: [.082, 'c', 1.95, 2.1], grouper: [.085, 'c', 2, 2.2], seabass: [.068, 'f', 2, 2.1], croaker: [.07, 'f', 2, 2.2],
    mullet: [.075, 'f', 2.4, 2.1], greenling: [.068, 'c'], yellowtail: [.072, 'f', 2.1, 2.1], scad: [.058, 'f'], pomfret: [.05, 'c', 1.8, 1.8], goby: [.078, 'h', 2.3, 2.3], mackerel: [.07, 'f', 2.1, 2.1], spanish: [.048, 'f'],
    shad: [.048, 'f', 1.9, 1.5], needle: [.024, 'f'], girella: [.078, 'c', 2, 2.1], file: [.042, 'c', 1.7, 1.7], surfperch: [.06, 'c', 1.9, 2], cod: [.08, 'f', 2.1, 2.3], puffer: [.105, 'b', 2.3, 2.5], shark: [.075, 'h', 2, 2.2],
    bull: [.085, 'h', 2.2, 2.5], tuna: [.095, 'f', 2.1, 2.1], flathead: [.1, 'p', 2.2, 3], tile: [.066, 'c', 2.2, 2.2], mahi: [.046, 'c', 2, 1.9], wrasse: [.06, 'c'], hump: [.085, 'c', 2.1, 2.2], bfly: [.042, 'c', 1.8, 1.9],
    dory: [.045, 'c', 1.7, 1.6], herring: [.045, 'f', 2, 1.6], anchovy: [.04, 'f', 2.1, 1.9], bigeye: [.066, 'c', 1.9, 2], gurnard: [.078, 'h', 2.4, 2.2], blenny: [.045, 'f', 2, 2.1], lump: [.13, 'b', 2, 2.3],
    snail: [.095, 'h', 2.2, 2.4], angler: [.2, 'p', 2.2, 3], cuda: [.048, 'f', 2.2, 2.2], bill: [.055, 'f'], lizard: [.055, 'f', 2.3, 2.4], sandb: [.048, 'f'], lance: [.026, 'f'], trev: [.062, 'c', 1.8, 1.9],
    stone: [.115, 'h', 2, 2.4], sculpin: [.1, 'p', 2.2, 2.6], gazer: [.11, 'p', 2.4, 2.6], plot: [.062, 'h', 2.2, 2.2], coilia: [.028, 'f', 2, 1.6], box: [.095, 'b', 3.2, 4.5], cornet: [.014, 'f'], ribbon: [.0125, 'e', 1.8, 1.8],
  };

  /* ───── 삼각형 그물 ───── */
  const N_ = (v) => { const l = hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const add = (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  class Mesh {
    constructor() { this.v = []; this.ix = [[], []]; this.n = 0; }
    /* f(u, t, i, j) → {p, uv, sc, a:[재질, 부위, 흔들림, 값], c:[r,g,b,그늘], o:바깥 방향} */
    grid(nu, nv, f, o) {
      o = o || {}; const base = this.n, w = nv + 1, Q = [], lay = o.fin ? 1 : 0;
      for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) Q.push(f(i / nu, j / nv, i, j));
      const at = (i, j) => Q[clamp(i, 0, nu) * w + (o.wrap ? ((j % nv) + nv) % nv : clamp(j, 0, nv))].p;
      for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
        const q = Q[i * w + j]; let n = q.n;
        if (!n) { n = cross(sub(at(i + 1, j), at(i - 1, j)), sub(at(i, j + 1), at(i, j - 1))); if (hypot(n[0], n[1], n[2]) < 1e-12) n = q.o || [0, 0, 1]; else { n = N_(n); if (q.o && dot(n, q.o) < 0) n = [-n[0], -n[1], -n[2]]; } }
        q.N = n; const uv = q.uv || [0, 0], sc = q.sc || [0, 0], a = q.a, c = q.c || [1, 1, 1, 1];
        this.v.push(q.p[0], -q.p[1], q.p[2], n[0], -n[1], n[2], uv[0], uv[1], sc[0], sc[1], a[0], a[1], a[2], a[3], c[0], c[1], c[2], c[3] == null ? 1 : c[3]); this.n++;
      }
      const I = this.ix[lay], tri = (a, b, c) => { const A = Q[a], B = Q[b], D = Q[c], g = cross(sub(B.p, A.p), sub(D.p, A.p)); if (hypot(g[0], g[1], g[2]) < 1e-14) return; if (dot(g, [A.N[0] + B.N[0] + D.N[0], A.N[1] + B.N[1] + D.N[1], A.N[2] + B.N[2] + D.N[2]]) < 0) I.push(base + a, base + b, base + c); else I.push(base + a, base + c, base + b); };
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const p = i * w + j; tri(p, p + w, p + 1); tri(p + 1, p + w, p + w + 1); }
      return this;
    }
    /* 점들을 따라가는 관. r(t) 굵기 */
    tube(P, r, col, o) {
      o = o || {}; const n = P.length - 1, S = o.seg || 7, T = P.map((p, i) => N_(sub(P[min(n, i + 1)], P[max(0, i - 1)]))); let u = N_(cross(T[0], abs(T[0][1]) < .9 ? [0, 1, 0] : [1, 0, 0])); const U = [];
      for (let i = 0; i <= n; i++) { u = N_(add(u, T[i], -dot(u, T[i]))); U.push(u); }
      const cf = typeof col === 'function' ? col : () => col; let len = 0; for (let i = 1; i <= n; i++) len += hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], (P[i][2] || 0) - (P[i - 1][2] || 0)); const ka = o.k || len * 22, kb = o.k ? 1 : TAU * r(.5) * 22; /* 무늬가 가로세로 같은 크기로 */
      const end = r(1) > .0018 ? 1 : 0; /* 굵은 채로 끝나면 둥글게 막는다 */
      return this.grid(n + end, S, (z, b, i, j) => { const cp = i > n; i = min(i, n); const a = i / n, an = b * TAU, V = cross(T[i], U[i]), d = add([U[i][0] * cos(an), U[i][1] * cos(an), U[i][2] * cos(an)], V, sin(an) * (o.fl || 1)), R = cp ? 1e-4 : r(a), c = cf(a, b); return { p: add(cp ? add(P[n], T[n], r(1) * .45) : P[i], d, R), o: d, uv: [a, b], sc: [a * ka + P[0][0] * 9, b * kb], a: [o.mat || 3, o.part || 0, (o.flex || 0) * a, o.val || 0], c: [c[0] / 255, c[1] / 255, c[2] / 255, 1] }; }, { wrap: true });
    }
  }
  const bez = (a, b, c, t) => { const u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1], u * u * (a[2] || 0) + 2 * u * t * (b[2] || 0) + t * t * (c[2] || 0)]; };
  FT.g3 = { Mesh, N_, sub, dot, add, cross, bez };

  /* ───── 윤곽 ───── */
  function shape(a) {
    const s = a.o ? a.o.split('/').map((q) => q.trim().split(/\s+/).map(Number)) : SH[a.sh], tb = a.tb || DTB[a.sh] || .8, sx = a.sx || DSX[a.sh] || 0, k = (a.ys || 1) / 1000;
    const xs = SX.map((x) => sx + (x / .8) * (tb - sx)), top = curve(xs, s[0].map((v) => v * k)), bot = curve(xs, s[1].map((v) => v * k));
    return outline(top, bot, sx, tb, max(...s[0]) * k, max(...s[1]) * k, a.tail && a.tail[0] === 'none');
  }
  function outline(top, bot, sx, tb, mt, mb, point) { const B = { sx, tb, top, bot, mt, mb, point }; B.h = (x) => (top(x) + bot(x)) / 2; B.Y = (x, v) => (v < 0 ? v * top(x) : v * bot(x)); return B; }
  /* 장어·갈치는 같은 틀에 맞춰 바꿔 준다 */
  /* 먼바다를 헤엄치는 은빛 무리 */
  const PEL = new Set('mackerel spanish scad yellowtail tuna herring shad anchovy needle lance slender ayu mahi trev bill pomfret seabass mullet culter minnow cuda coilia'.split(' '));
  function normal(sp) {
    const a = sp.art;
    if (a.k === 'eel') {
      const h = a.h;
      return Object.assign({}, a, { sh: 'eel', tb: 1, ys: h * 10, tail: ['none'], d: [['l', a.ds, .995, h * .62, 90]], a: [['l', .42, .995, h * .5, 70]], pc: a.nopc ? null : [.108, .2, h * 1.25], m: a.m || (a.snout ? ['cuda', .062] : ['w', .042]), g: .098, gs: 1, sc: 0, ll: a.ll || 0, fedge: a.fe, slime: 1, eel: 1, wide: [h * .9, 'e', 2.1, 2.1] });
    }
    if (a.k === 'ribbon') return Object.assign({}, a, { sh: 'ribbon', tb: 1, ys: .34, c: ['#8f9ba6', '#dfe6ea', '#f6f8f9'], fc: '#cfdbe2', tail: ['none'], d: [['l', .062, .84, .02, 130]], a: [], pc: [.122, .3, .04], e: [.046, -.012, .0105, '#f2efda'], m: ['fang', .062], g: .108, sc: 0, ll: .2, pt: [], eel: 1, sv: 1 });
    return a;
  }
  /* 지느러미 높이 모양: p 높이, ln 뒤로 눕는 정도, jag 가시 사이 막이 패인 정도 */
  const FIN = {
    s: { p: (t) => (t < .22 ? lerp(.42, 1, pow(sin(t / .22 * PI / 2), .9)) : lerp(1, .5, pow((t - .22) / .78, 1.15))), ln: (t) => .42 + .22 * t, jag: .34, spine: 1 },
    f: { p: (t) => (t < .3 ? lerp(.78, 1, sin(t / .3 * PI / 2)) : lerp(1, .42, pow((t - .3) / .7, 2))), ln: (t) => .38 + .6 * t * t },
    t: { p: (t) => (t < .18 ? lerp(.7, 1, sin(t / .18 * PI / 2)) : lerp(1, .3, pow((t - .18) / .82, .72))), ln: (t) => .55 + .3 * t },
    l: { p: (t) => (t < .1 ? lerp(.55, 1, sin(t / .1 * PI / 2)) : lerp(1, .55, pow((t - .1) / .9, 2.4))), ln: (t) => .5 + .55 * t * t },
    t2: { p: (t) => lerp(.6, 1, pow(t, .8)), ln: (t) => .5 + 1.15 * t * t * t },
    t2r: { p: (t) => (t < .05 ? lerp(.62, 1, t / .05) : .26 + .74 * Math.exp(-(t - .05) * 12)), ln: (t) => .85 - .25 * t },
    fal: { p: (t) => (t < .1 ? lerp(.55, 1, t / .1) : .15 + .85 * Math.exp(-(t - .1) * 8.5)), ln: (t) => .55 + 1.05 * Math.exp(-t * 3.2) },
    sail: { p: (t) => lerp(.5, 1, pow(max(0, sin(PI * min(1, .08 + t * .95))), .6)), ln: () => .32, jag: .16, spine: 1 },
    fils: { p: (t) => (t < .25 ? lerp(.6, 1, t / .25) : lerp(1, .45, (t - .25) / .75)), ln: (t) => .35 + .2 * t, jag: .5, spine: 1 },
  };

  /* ───── 몸통 고리: 자리마다 윤곽과 두께, 겉을 펼친 길이를 미리 재 둔다 ───── */
  function rings(m, NX, NT) {
    const { a, B } = m, W = a.wide || WIDE[a.sh] || [.07, 'c'], wm = W[0] * (a.wx || 1), wc = curve(WX, WP[W[1]]), sx = B.sx, tb = B.tb, R = [], K = 7, nu = W[2] || 2, nl = W[3] || 2;
    const wid = m.wf || ((x) => wm * wc(clamp((x - sx) / (tb - sx), 0, 1))), cap = (B.top(sx) + B.bot(sx)) * (a.cap || .26), ext = B.point ? .004 : max(.01, B.h(tb) * .55);
    const put = (x, H, yc, w, f) => { const r = { x, H, yc, w, s: [] }, y = [], z = []; for (let j = 0; j <= NT; j++) { const q = secAt(r, j / NT * PI); y.push(q[0]); z.push(q[1]); } const M = NT / 2; r.s[M] = yc; for (let j = M + 1; j <= NT; j++) r.s[j] = r.s[j - 1] + hypot(y[j] - y[j - 1], z[j] - z[j - 1]); for (let j = M - 1; j >= 0; j--) r.s[j] = r.s[j + 1] - hypot(y[j] - y[j + 1], z[j] - z[j + 1]); R.push(r); };
    const secAt = (r, th) => { const c = cos(th), s = sin(th), n = c > 0 ? nu : nl; return [r.yc - r.H * Math.sign(c) * pow(abs(c), 2 / n), r.w * pow(max(0, s), 2 / n)]; };
    m.sec = secAt; m.nu = nu; m.nl = nl; m.x0 = sx - cap; m.x1 = tb + ext; m.wid = wid;
    for (let k = 0; k < K; k++) { const an = k / K * PI / 2, f = sin(an); put(sx - cap * cos(an), B.h(sx) * f, (B.bot(sx) - B.top(sx)) / 2, max(1e-5, min(wid(sx), B.h(sx) * 1.6 + .004) * f)); }
    for (let i = 0; i <= NX; i++) { const x = sx + (tb - sx) * pow(i / NX, 1.3); put(x, max(.0008, B.h(x)), (B.bot(x) - B.top(x)) / 2, max(.0004, wid(x))); }
    const lun = a.tail && a.tail[0] === 'lunate'; for (let k = 1; k <= 4; k++) { const an = k / 4 * PI / 2, pt = B.point; put(tb + ext * (pt ? sin(an) : k / 4), max(1e-5, B.h(tb) * (pt ? cos(an) : lun ? 1 - .82 * pow(k / 4, 1.25) : 1 + .05 * k / 4)), (B.bot(tb) - B.top(tb)) / 2, max(1e-5, wid(tb) * (pt ? cos(an) : pow(1 - k / 4, .8) + .012))); }
    m.R = R; m.NT = NT;
    const idx = (x) => { let l = 0, h = R.length - 1; while (h - l > 1) { const c = (l + h) >> 1; if (R[c].x > x) h = c; else l = c; } return [l, clamp((x - R[l].x) / (R[l + 1].x - R[l].x || 1), 0, 1)]; };
    const val = (x, f) => { const [i, t] = idx(x); return lerp(f(R[i]), f(R[i + 1]), t); };
    m.arcT = (x) => -val(x, (r) => r.s[0]); m.arcB = (x) => val(x, (r) => r.s[NT]);
    /* 옆에서 본 자리 (x, y) → 겉면의 z, 펼친 자리 s */
    m.surf = (x, y) => { const H = val(x, (r) => r.H), yc = val(x, (r) => r.yc), w = val(x, (r) => r.w), q = clamp((yc - y) / H, -1, 1), n = q > 0 ? nu : nl, c = pow(abs(q), n / 2) * Math.sign(q), th = acos(c), k = th / PI * NT, j = min(NT - 1, k | 0); return { z: w * pow(sin(th), 2 / n), s: val(x, (r) => lerp(r.s[j], r.s[j + 1], k - j)), th }; };
    m.nrm = (x, y) => { const e = .004, z = (a, b) => m.surf(a, b).z, dx = (z(x + e, y) - z(x - e, y)) / (2 * e), dy = (z(x, y + e) - z(x, y - e)) / (2 * e); return N_([-dx, -dy, 1]); };
    m.S = max(...R.map((r) => max(-r.s[0], r.s[NT]))) + .004;
    m.tx = [m.x0 - .004, m.x1 + .004];
    m.UV = (x, s) => [(x - m.tx[0]) / (m.tx[1] - m.tx[0]), .5 + s / (2 * m.S)];
    /* 비늘 줄: 머리 쪽이 크고 꼬리로 갈수록 작아진다 */
    const sc = (a.sc || .012) * (a.sk || .5), hm = (B.mt + B.mb) / 2; let U = 0; R.forEach((r, i) => { if (i) U += (r.x - R[i - 1].x) / (sc * pow(max(.32, B.h(clamp(r.x, sx, tb)) / hm), .8)); r.U = U; });
    m.rowT = max(...R.map((r) => -r.s[0])) / (sc * .92); m.rowB = max(...R.map((r) => r.s[NT])) / (sc * .92); m.scl = sc;
  }

  function bodyMesh(M, m) {
    const { R, NT, B } = m, two = m.flat;
    M.grid(R.length - 1, NT * 2, (u, t, i, j) => {
      const r = R[i], side = j <= NT ? 1 : -1, k = side > 0 ? j : NT * 2 - j, [y, z] = m.sec(r, k / NT * PI), s = r.s[k], T = B.top(clamp(r.x, B.sx, B.tb)), D = B.bot(clamp(r.x, B.sx, B.tb));
      const v = i < 7 ? clamp((y - r.yc) / (r.H + 1e-6), -1, 1) * .7 : clamp(y < 0 ? y / T : y / D, -1, 1), vs = s < 0 ? s / -r.s[0] : s / r.s[NT];
      const bulge = r.x > B.tb && !B.point ? (r.x - B.tb) * .45 * pow((y - r.yc) / (r.H + 1e-6), 2) : 0; return { p: [r.x - bulge, y, z * side], o: [i < 2 ? -1 : i > R.length - 3 ? .6 : 0, (y - r.yc) / (r.H + 1e-6), z * side / (r.w + 1e-6)], uv: m.UV(r.x, s), sc: [r.U, vs * (s < 0 ? m.rowT : m.rowB)], a: [0, 0, 0, v], c: [side > 0 ? 1 : 0, r.x, B.point ? 0 : ss(B.tb - .012, m.x1 - .004, r.x - bulge), 1] };
    }, { wrap: true });
  }

  /* 눈알: 옆면에 얹힌 볼록한 돔 */
  function eyeMesh(M, m, x, y, r, col, side, o) {
    o = o || {}; const s = m.surf(x, y); let n = m.nrm(x, y); n = N_([n[0] * .75, n[1] * .8, n[2] + (o.up ? 0 : .35)]); n[2] *= side;
    const t1 = N_(add([1, 0, 0], n, -n[0])), t2 = N_(cross(n, t1)), bul = r * (o.bul || .5), c0 = add([x, y, s.z * side], n, -r * (o.sink == null ? .1 : o.sink)), c = rgb(col), f = t2[1] < 0 ? -1 : 1;
    M.grid(9, 26, (u, t) => { const ph = u * 1.45, q = sin(ph) / sin(1.45), h = bul * (cos(ph) - cos(1.45)) / (1 - cos(1.45)), an = t * TAU, d = add([t1[0] * cos(an), t1[1] * cos(an), t1[2] * cos(an)], t2, sin(an) * f); return { p: add(add(c0, d, q * r), n, h), n: N_(add([d[0] * q / r, d[1] * q / r, d[2] * q / r], n, (.15 + cos(ph)) / bul * .8)), sc: [q * cos(an), q * sin(an)], a: [2, 0, 0, o.pupil || .56], c: [c[0] / 255, c[1] / 255, c[2] / 255, o.slit || 0] }; });
  }

  /* 얇은 지느러미 한 장. ray(t) → [뿌리, 끝, (휘는 점)] */
  function sheet(M, o) {
    const n = o.n, nu = o.nu || clamp(Math.round(n * (o.spiny ? 4 : 2)), 20, 150), nv = o.nv || 6, cell = o.cell || 0, cu = (cell % 4) / 4, cv = (cell >> 2) / 2, rgbf = [o.spiny ? 1 : 0, o.jag || 0, o.br == null ? 1 : o.br, 1];
    M.grid(nu, nv, (t, h) => {
      const q = o.ray(t), a = q[0], b = q[1], c = q[2], z = o.fold ? sin(t * n * TAU) * o.fold * h : 0, p = c ? bez(a, c, b, h) : [lerp(a[0], b[0], h), lerp(a[1], b[1], h), lerp(a[2] || 0, b[2] || 0, h)]; p[2] += z;
      return { p, o: o.o || [0, 0, 1], uv: [cu + (.02 + t * .96) / 4, cv + (.03 + h * .94) / 2], sc: [t * (n - 1) + .5, h], a: [1, o.part || 0, (o.flex == null ? .5 : o.flex) * h, o.al == null ? .8 : o.al], c: rgbf };
    }, { fin: 1 });
  }
  /* 두께가 있는 지느러미 (상어·가오리) */
  function foil(M, o) {
    const nu = o.nu || 9, nv = o.nv || 10, c = o.col;
    M.grid(nv, nu * 2, (h, t, i, j) => { const sd = j <= nu ? 1 : -1, u = sd > 0 ? j / nu : 2 - j / nu, L = o.lead(h), T = o.trail(h), th = o.th * (1 - .8 * h) * pow(max(0, u), .5) * (1 - u) * 2.6, nn = o.n || [0, 0, 1], p = [lerp(L[0], T[0], u), lerp(L[1], T[1], u), lerp(L[2] || 0, T[2] || 0, u)], q = c(u, h, sd); return { p: add(p, nn, th * sd), o: [nn[0] * sd + (u < .1 ? -.8 : 0), nn[1] * sd, nn[2] * sd], uv: [u, h], sc: [u * 20, h * 20], a: [3, o.part || 0, (o.flex == null ? .4 : o.flex) * h, 0], c: [q[0] / 255, q[1] / 255, q[2] / 255, 1] }; }, { wrap: true });
  }
  Object.assign(FT.g3, { shape, outline, normal, FIN, rings, bodyMesh, eyeMesh, sheet, foil, SX, curve });

  /* ───── 지느러미 ───── */
  const CELL = { d: 0, d2: 1, a: 2, t: 3, pc: 4, pv: 5, ad: 6, x: 7 };
  function fins(M, m) {
    const { a, B, C } = m, R = rng(m.sp.id + 'f'), fc = rgb(a.fc || C[1]), solid = a.fa || (a.fsolid ? .96 : .8);
    const spine = (p, q, r, c, o) => M.tube([p, bez(p, [lerp(p[0], q[0], .5) - (o && o.b || .002), lerp(p[1], q[1], .5), lerp(p[2] || 0, q[2] || 0, .5)], q, .5), q], (t) => r * (1 - t * .78), c, Object.assign({ seg: 5, val: .4 }, o));
    m.spine = spine;
    const E = (x, s) => (s < 0 ? -B.top(min(x, B.tb)) : B.bot(min(x, B.tb))), In = (x, s) => E(x, s) - s * min(.014, B.h(min(x, B.tb)) * .3);
    function med(f, s, cell) {
      const [ty, x0, x1, h, n0] = f, F = FIN[ty], w = x1 - x0, n = F && !F.spine && !a.eel ? Math.round(n0 * 1.5) : n0;
      if (F) {
        const js = Array.from({ length: n + 1 }, () => 1 + (R() - .5) * (F.spine ? .09 : .05)), jt = (t) => { const k = t * (n - 1), i = k | 0; return lerp(js[i], js[min(n, i + 1)], k - i); };
        const tip = (t) => { const x = lerp(x0, x1, t), hh = h * F.p(t) * jt(t); return [x + hh * F.ln(t), E(x, s) + s * hh, 0]; };
        sheet(M, { n, ray: (t) => { const x = lerp(x0, x1, t), p = [x, In(x, s), 0], q = tip(t); return [p, q, F.spine ? null : [lerp(p[0], q[0], .5) - h * .05, lerp(p[1], q[1], .55), 0]]; }, cell, spiny: F.spine, jag: F.jag, br: a.eel ? 0 : 1, flex: a.eel ? .25 : F.spine ? .12 : .5, fold: F.spine ? min(.004, h * .03) : 0, al: solid, nv: F.spine ? 4 : 6 });
        if (F.spine) for (let i = 0; i < n; i++) { const t = i / (n - 1), x = lerp(x0, x1, t), q = tip(t), p = [x, In(x, s), 0], k = 1.035 + (i < 5 ? .03 : 0); spine(p, [lerp(p[0], q[0], k), lerp(p[1], q[1], k), 0], clamp(h * .026, .0011, .0026), mix(fc, C[1], .3), { flex: .12 }); }
        if (ty === 'fils') for (let i = 0; i < n; i++) { const t = i / (n - 1), q = tip(t), l = h * lerp(1.1, .5, t); M.tube([0, .25, .5, .75, 1].map((k) => bez(q, [q[0] + l * .45, q[1] + s * l * .5, 0], [q[0] + l, q[1] + s * l * .1, 0], k)), (k) => .0016 * (1 - k * .7), dark(fc, .25), { seg: 5, flex: 1 }); }
        return;
      }
      if (ty === 'k' || ty === 'fal2') {
        const tx = ty === 'k' ? x0 + w * .98 : x0 + w * .55 + h * .72, yy = E(ty === 'k' ? x0 + w * .5 : x0, s) + s * h, c1 = mix(C[0], C[1], s < 0 ? .3 : .8);
        const A = [x0, In(x0, s), 0], T = [tx, yy, 0], ca = [x0 + w * .34 + h * .06, E(x0, s) + s * h * .74, 0], D = [x1, In(x1, s), 0], cd = [x0 + w * .78 + (ty === 'k' ? 0 : h * .12), E(x1, s) + s * h * .32, 0];
        foil(M, { lead: (k) => bez(A, ca, T, k), trail: (k) => { const q = bez(D, cd, T, k); q[0] += w * .05 * (1 - k); return q; }, th: w * .09, col: (u, k) => mix(c1, dark(c1, .3), u * .5 + k * .2), flex: .2 }); return;
      }
      if (ty === 'spine') { const y0 = E(x0, s); spine([x0 + .004, In(x0, s), 0], [x0 + h * .3, y0 + s * h, 0], .0062, light(mix(fc, C[1], .4), .15), { b: 0 }); sheet(M, { n: 3, ray: (t) => [[x0 + .004 + t * (x1 - x0), In(x0 + t * (x1 - x0), s), 0], [x0 + h * .3 * (1 - t) + t * x1, lerp(y0 + s * h * .92, E(x1, s), t), 0]], cell, al: solid, flex: .1 }); return; }
      if (ty === 'spx') { for (let i = 0; i < n; i++) { const t = i / max(1, n - 1), x = lerp(x0, x1, t), hh = h * (t < .3 ? lerp(.7, 1, t / .3) : lerp(1, .5, (t - .3) / .7)) * (.9 + R() * .2), nx = min(x1 + .01, x + w / n), q = [x + hh * .4, E(x, s) + s * hh, (i % 2 ? 1 : -1) * hh * .12], p = [x, In(x, s), 0]; spine(p, q, .0036, light(c0(fc), .35)); sheet(M, { n: 3, ray: (k) => [[lerp(x, nx + .004, k), In(lerp(x, nx, k), s), 0], [lerp(lerp(p[0], q[0], .72), nx + .004, k), lerp(lerp(p[1], q[1], .72), In(nx, s), pow(k, .6)), q[2] * .7 * (1 - k)]], cell, al: .92, nu: 6 }); } return; }
      if (ty === 'lion') { for (let i = 0; i < n; i++) { const t = i / (n - 1), x = lerp(x0, x1, t), hh = h * (.72 + .28 * sin(PI * clamp(t * 1.1, 0, 1))) * (t > .9 ? .6 : 1); quill([x, In(x, s), 0], [x + hh * .38, E(x, s) + s * hh, (i % 2 ? 1 : -1) * hh * .1], 0); } }
    }
    const c0 = (c) => c;
    /* 쏠배감펭의 띠무늬 가시 */
    function quill(p, q, part) { M.tube([0, .2, .4, .6, .8, 1].map((t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t), lerp(p[2], q[2], t)]), (t) => .0042 * (1 - t * .75), (t) => ((t * 9 | 0) % 2 ? [255, 238, 226] : [138, 42, 30]), { seg: 6, part }); const l = hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / l, ny = (q[0] - p[0]) / l, g = p[2] ? 1 : 1; sheet(M, { n: 9, ray: (t) => [[lerp(p[0], q[0], t), lerp(p[1], q[1], t), lerp(p[2], q[2], t)], [lerp(p[0], q[0], t) + nx * .016 * (1 - t * .6) * (1 + .3 * sin(t * 30)) * g, lerp(p[1], q[1], t) + ny * .016 * (1 - t * .6), lerp(p[2], q[2], t)]], cell: CELL.x, part, al: .85, nu: 18, nv: 2 }); }

    (a.d || []).forEach((f, i) => med(f, -1, i ? CELL.d2 : CELL.d));
    (a.a || []).forEach((f) => med(f, 1, CELL.a));
    if (a.ad) { const [x0, x1, h] = a.ad; sheet(M, { n: 5, ray: (t) => { const x = lerp(x0, x1, t), hh = h * (t < .5 ? lerp(.75, 1.05, t * 2) : lerp(1.05, .7, t * 2 - 1)); return [[x, -B.top(x) + .008, 0], [x + hh * (.75 + .3 * t) + .004, -B.top(x) - hh * (1 - .35 * t), 0]]; }, cell: CELL.ad, al: .98, br: 0, nu: 12 }); }
    if (a.fl) { const de = max(...(a.d || []).map((f) => f[2])), ae = a.a && a.a.length ? max(...a.a.map((f) => f[2])) : de; [[-1, de], [1, ae]].forEach(([s, x0]) => { for (let i = 0; i < a.fl; i++) { const x = lerp(x0 + .018, B.tb - .014, a.fl > 1 ? i / (a.fl - 1) : .75), y = E(x, s), h = .0175 * (1 - .25 * i / a.fl); sheet(M, { n: 4, ray: (t) => [[x - .006 + t * .012, y - s * .004, 0], [x + h * lerp(.75, 1.05, t), y + s * h * lerp(.95, .12, t), 0]], cell: CELL.ad, al: .97, nu: 6, nv: 3 }); } }); }

    /* 꼬리 */
    const tl = a.tail || ['none']; if (tl[0] !== 'none') {
      const [ty, dp, hh] = tl, tb = B.tb, w = 1 - tb, ht = B.top(tb), hb = B.bot(tb), xb = tb - .014, up = a.tu || 1, lo = a.tl || 1;
      if (ty === 'shark' || ty === 'het') {
        const U = ty === 'shark' ? .115 : .12, col = (u, k) => mix(mix(C[0], C[1], .35), dark(C[0], .15), u * .5 + k * .3);
        foil(M, { nv: 14, lead: (k) => bez([xb - .02, -ht, 0], [tb + w * .45, -ht - .02, 0], [1, -U, 0], k), trail: (k) => bez([xb + .03, hb * .7, 0], [tb + w * .55, -.012, 0], [1 - .008, -U + .034 * (1 - k * .6), 0], k), th: .012, col, flex: .7 });
        foil(M, { lead: (k) => bez([xb - .02, hb * .92, 0], [tb + w * .12, hb + .035, 0], [tb + w * .34, hb + (ty === 'shark' ? .058 : .068), 0], k), trail: (k) => bez([tb + w * .5, -.012, 0], [tb + w * .44, .012, 0], [tb + w * .355, hb + .056, 0], k), th: .01, col, flex: .6 });
      } else {
        const X = (u) => {
          const k = abs(u);
          if (ty === 'fork' || ty === 'flyt') return 1 - dp * (1 - pow(k, 1.25)) - (k > .93 ? (k - .93) * .14 : 0);
          if (ty === 'lunate') return 1 - dp * pow(1 - k * k, .62);
          if (ty === 'round') return 1 - dp * .5 * k * k - w * .42 * pow(k, 5);
          if (ty === 'point') return tb + w * (1 - .74 * pow(k, 1.25));
          return 1 - dp - .012 * (1 - k * k) - w * .05 * pow(k, 8);
        };
        const n = ty === 'lunate' ? 25 : 21, lead = ty === 'lunate' ? .3 : ty === 'round' || ty === 'point' ? .62 : .42, fy = ty === 'flyt' ? [.82, 1.25] : [up, lo], js = Array.from({ length: 60 }, () => (R() - .5) * .0045);
        m.tailX = X;
        sheet(M, { n, nu: 64, nv: 9, cell: CELL.t, al: a.ta || solid, flex: .8, br: ty === 'lunate' ? .4 : 1, ray: (t) => {
          const u = t * 2 - 1, k = abs(u), y0 = u * (u < 0 ? ht : hb) * .94, y1 = u * hh * (u < 0 ? fy[0] : fy[1]), x1 = X(u) * 1 + (k < .97 ? js[Math.round(t * 59)] : 0), ty2 = ty === 'lunate' ? (u < 0 ? -ht : hb) * k + y1 * .3 : lerp(y0, y1, lerp(.36, .74, k * k * k));
          return [[xb, y0, 0], [x1, y1, 0], [tb + (x1 - tb) * lead, ty2, 0]];
        } });
        if (a.tfil) M.tube([0, .33, .66, 1].map((k) => bez([X(-1) - .02, -hh + .006, 0], [X(-1) + .04, -hh - .012, 0], [X(-1) + .11, -hh + .012, 0], k)), (k) => .002 * (1 - k * .8), a.tfil === 1 ? dark(fc, .2) : rgb(a.tfil), { flex: 1 });
        if (a.whip) M.tube([0, .25, .5, .75, 1].map((k) => bez([1 - dp - .03, 0, 0], [1.1, .006, 0], [1.24, -.004, 0], k)), (k) => .0022 * (1 - k * .8), dark(fc, .25), { flex: 1 });
      }
    }

    /* 배지느러미·가슴지느러미 (좌우 한 쌍) */
    [1, -1].forEach((s) => {
      if (a.pv) {
        const [x, l] = a.pv, y = B.bot(x), z0 = m.surf(x, y * .93).z * .62 + .002, part = s > 0 ? 3 : 4, tau = a.pvt || .3; m.piv[part] = [x, y * .97, z0 * s];
        const dir = (an) => [cos(an) * cos(tau), sin(an) * cos(tau), sin(tau) * s];
        sheet(M, { n: 7, cell: CELL.pv, part, flex: .5, al: solid, nu: 24, o: [0, 0, s], ray: (t) => { const an = lerp(1.0, .22, t), L = l * (1 - .5 * t) * (t < .04 ? .86 : 1), d = dir(an), b = [x + t * l * .2, y * .97 - .004 - t * .003, (z0 - t * z0 * .5) * s]; return [b, add(b, d, L), add(add(b, d, L * .5), [-.6, .25, 0], l * .06)]; } });
        spine([x - .001, y * .97 - .004, z0 * s], add([x, y * .97, z0 * s], dir(1.02), l * .8), .0019, light(mix(fc, C[1], .4), .15), { part, flex: .4 });
      }
      if (!a.pc) return;
      const [x, yr, l, kind, k1] = a.pc, y = B.Y(x, yr), part = s > 0 ? 1 : 2, sf = m.surf(x, y); m.piv[part] = [x, y + l * .1, sf.z * s];
      if (kind === 'shark') { const c = mix(C[0], C[1], .4), y1 = B.Y(x, .82), z1 = m.surf(x, y1).z, T = [x + l * .82, y1 + l * .62, (z1 + l * .55) * s], A = [x, y1 - .004, z1 * .8 * s], D = [x + l * .74, B.Y(x + l * .6, .84), m.surf(x + l * .6, B.Y(x + l * .6, .84)).z * .8 * s]; foil(M, { part, nv: 14, n: N_([0, -.6, .8 * s]), lead: (k) => bez(A, [x + l * .36, y1 + l * .34, (z1 + l * .3) * s], T, k), trail: (k) => { const q = bez(D, [x + l * .72, y1 + l * .26, (z1 + l * .24) * s], T, k); q[0] += l * .1 * sin(k * PI); return q; }, th: .014, col: (u, k, sd) => (sd * s < 0 ? mix(C[2], c, .2) : mix(c, dark(c, .25), k * .6)), flex: .3 }); return; }
      if (kind === 'lion') { for (let i = 0; i < 12; i++) { const an = lerp(-.95, 1.25, i / 11), L = l * (.72 + .28 * sin(PI * i / 11)), t2 = .55; quill([x, y + i * .002, sf.z * s], [x + cos(an) * L * cos(t2), y + sin(an) * L * cos(t2), (sf.z + L * sin(t2)) * s], part); } return; }
      const fly = kind === 'fly', wing = kind === 'wing', long = (l >= .15 || a.pel) && !kind, tau = fly ? .75 : wing ? .62 : a.pct || .36, rl = fly || wing ? .025 : l * .22, a0 = fly ? -.52 : wing ? -.42 : long ? (a.pca || .02) : -.16, a1 = fly ? .1 : wing ? .95 : long ? (a.pca || .02) + .4 : 1.0;
      sheet(M, { n: fly || wing ? 13 : long ? 14 : 13, cell: CELL.pc, part, flex: .7, al: fly ? .62 : wing ? .95 : min(solid, .74), nu: 40, nv: 8, o: [0, 0, s], ray: (t) => {
        const an = lerp(a0, a1, t), L = l * (fly ? 1 - .5 * pow(t, 1.3) : wing ? .86 + .14 * sin(PI * t) : long ? 1 - .74 * pow(t, .75) : (1 - .42 * pow(t, 1.5)) * (.9 + .1 * sin(min(1, t * 3) * PI / 2))), by = y + t * rl, bx = x + (long ? -.004 : .004) * t, b = [bx, by, (m.surf(bx, by).z - .001) * s], ta = tau * (1 - .25 * t), d = [cos(an) * cos(ta), sin(an) * cos(ta), sin(ta) * s];
        return [b, add(b, d, L), add(add(b, d, L * .5), [0, -.4, .9 * s], L * .09)];
      } });
    });
    if (a.legs) [1, -1].forEach((s) => { for (let i = 0; i < 3; i++) { const x = .245 + i * .012, y = B.bot(x) * .9, z = m.surf(x, y).z * s; M.tube([0, .25, .5, .75, 1].map((k) => bez([x, y, z], [x - .02 + i * .012, y + .02, z + .03 * s], [x - .052 + i * .034, y + .062, z + .04 * s], k)), (k) => .0032 * (1 - k * .5), mix(C[1], C[2], .3), { part: s > 0 ? 3 : 4 }); } });
    if (a.fil) { const f = a.d[a.d.length - 1], x = f[2], y = -B.top(x); M.tube([0, .25, .5, .75, 1].map((k) => bez([x, y - .018, 0], [x + .07, y - .04, 0], [x + .17, y + .012, 0], k)), (k) => .0018 * (1 - k * .8), dark(fc, .3), { flex: 1 }); }
    if (a.lure) { const x = .1, y = -B.top(x); M.tube([0, .2, .4, .6, .8, 1].map((k) => bez([x, y + .01, 0], [x - .03, y - .11, 0], [x - .11, y - .085, .02], k)), (k) => .0028 * (1 - k * .55), dark(C[0], .2)); M.tube([[x - .108, y - .088, .02], [x - .125, y - .09, .02], [x - .14, y - .078, .024], [x - .144, y - .06, .022]], (k) => .0075 * sin(PI * min(1, .3 + k * .72)), rgb('#e9d2a4'), { fl: .4 }); }
  }

  /* ───── 입과 머리에 붙은 것 ───── */
  function mouth(M, m) {
    const { a, B, C } = m, S = B.sx, q = a.m || ['n', .04], ty = q[0], s = q[1], y0 = (B.bot(S) - B.top(S)) / 2, fx = m.x0 + (S - m.x0) * .06, lc = rgb(a.lip || mix(mix(C[1], C[2], .4), C[0], a.pel ? .3 : .12));
    const P = { n: [[fx, y0], [S + s * .5, y0 + s * .1], [S + s, y0 + s * .34]], u: [[fx, y0 - B.h(S) * .25], [S + s * .35, y0 + s * .12], [S + s, y0 + s * .58]], v: [[fx, y0 - B.h(S) * .4], [S + s * .3, y0 + s * .15], [S + s * .72, y0 + s * .95]], b: [[fx, y0], [S + s * .5, y0 + s * .17], [S + s, y0 + s * .44]], w: [[fx, y0], [S + s * .5, y0 + s * .03], [S + s, y0 + s * .2]], d: [[S + .006, B.bot(S + .006) * .82], [S + s * .55, B.bot(S + s * .5) * .93], [S + s, B.bot(S + s) * .9]] };
    P.teeth = P.cuda = P.fang = P.beak2 = P.k = P.n; P.anch = [[S + .012, B.bot(S + .012) * .6], [S + s * .5, B.bot(S + s * .5) * .5], [S + s, B.bot(S + s) * .46]]; P.jaw = [[fx, -.004], [S + s * .5, .02], [S + s, .052]];
    const p = P[ty]; if (!p) return; m.mp = p; m.mt = ty; const at = (t) => bez(p[0], p[1], p[2], t);
    if (ty === 'k') return beakTeeth(M, m, fx, y0);
    const big = ty === 'b' || ty === 'w' || ty === 'u' || ty === 'v', lr = (a.lr || (a.pel ? .62 : 1)) * (big ? .0052 : ty === 'anch' || ty === 'fang' || ty === 'cuda' ? .0024 : .0042) * clamp(B.h(.08) / .07, .45, 1.15), K = 11, half = (dy, f, sg) => { const r = []; for (let i = K; i >= 0; i--) { const t = i / K, c = at(t), x = c[0], y = c[1] + dy * (1 - .5 * t), z = m.surf(x, y).z; r.push([x - (i ? -lr * .25 : lr * f), y, max(0, z - lr * .45)]); } const l = r.slice(0, -1).map((v) => [v[0], v[1], -v[2]]).reverse(); return r.concat(l); };
    const prof = (t) => { const k = 1 - abs(t * 2 - 1); return lr * lerp(.38, 1, pow(k, .5)); }; m.thin = a.pel && !a.lip; /* 입술이 얇은 무리는 살갗에 그린 금으로 충분하다 */
    if (!m.thin) { M.tube(half(-lr * .85, .12), prof, (t, b) => mix(lc, C[0], a.lip ? .2 : .42), { seg: 8, val: 1 }); M.tube(half(lr * .9, big ? .6 : -.1), (t) => prof(t) * .95, mix(lc, C[0], a.lip ? 0 : .12), { seg: 8, val: 1 }); }
    const tooth = (x, y, z, h, sd) => M.tube([[x, y, z], [x + .0006, y + h, z]], (t) => .0013 * (1 - t * .85), [250, 248, 238], { seg: 4, val: 1 });
    if (ty === 'teeth' || ty === 'cuda' || ty === 'fang') { const n = ty === 'teeth' ? 5 : 11, l = ty === 'fang' ? .0085 : ty === 'cuda' ? .0058 : .0055; [1, -1].forEach((sd) => { for (let i = 0; i < n; i++) { const t = (i + .3) / n * (ty === 'teeth' ? .5 : .9), c = at(t), z = m.surf(c[0], c[1]).z + .0006; tooth(c[0], c[1] - .001, z * sd, l * (1 - .5 * t) * (.8 + (i * 7 % 5) * .1)); if (i % 2) tooth(c[0] + .003, c[1] + .002, z * sd, -l * .75 * (1 - .5 * t)); } }); }
  }
  function beakTeeth(M, m, fx, y0) {
    const { C, B } = m, z = B.h(B.sx) * .55, lip = light(mix(m.C[1], m.C[2], .5), .1);
    M.tube(Array.from({ length: 13 }, (_, i) => { const an = i / 12 * TAU; return [B.sx + .002 - .004 * abs(cos(an)), y0 + sin(an) * .0125, cos(an) * z]; }), () => .0058, lip, { seg: 8, val: 1 });
    [-1, 1].forEach((s) => M.grid(4, 8, (u, t) => { const an = (t - .5) * PI * .92; return { p: [fx - .006 + .012 * u + (1 - cos(an)) * .008, y0 + s * (.0008 + .0078 * u), sin(an) * z * .72], o: [-1, 0, sin(an)], a: [3, 0, 0, 1], c: [.95, .94, .88, 1] }; }));
    m.mp = [[fx, y0], [B.sx + .006, y0], [B.sx + .014, y0 + .002]]; m.mt = 'k';
  }
  function barbels(M, m) {
    const { a, B, C } = m, k = a.br; if (!k) return; const S = B.sx, y0 = B.bot(S) * .5, c = mix(C[1], C[0], .35), Bt = (x) => B.bot(x);
    const wh = (p, q, r, w, sp, col, mid) => (mid ? [0] : [1, -1]).forEach((s) => { const z = mid ? 0 : m.surf(p[0], clamp(p[1], -B.top(p[0]) * .98, B.bot(p[0]) * .98)).z * s, d = (mid ? .004 : sp) * (s || 1); M.tube([0, .16, .33, .5, .66, .83, 1].map((t) => bez([p[0], p[1], z], [q[0], q[1], z + d * .8], [r[0], r[1], z + d], t)), (t) => w * .55 * (1 - t * .72), (t) => mix(dark(rgb(col || c), .15), light(rgb(col || c), .2), t), { seg: 6, flex: .6, val: .6 }); });
    if (k === 'carp') { wh([S + .018, y0 + .004], [S + .012, y0 + .03], [S - .002, y0 + .034], .006, .01); wh([S + .036, y0 + .012], [S + .044, y0 + .045], [S + .034, y0 + .06], .0075, .016); }
    else if (k === 'cat') { wh([S + .02, y0 - .008], [S - .05, y0 - .06], [S - .1, y0 + .02], .008, .085); wh([S + .03, y0 + .012], [S - .01, y0 + .06], [S - .045, y0 + .075], .006, .03); wh([S + .05, y0 + .022], [S + .05, y0 + .06], [S + .03, y0 + .08], .005, .025); }
    else if (k === 'bag') { wh([S + .015, y0 - .004], [S - .035, y0 - .018], [S - .058, y0 + .03], .0065, .05); wh([S + .03, y0 + .016], [S + .03, y0 + .06], [S + .004, y0 + .075], .0055, .03); wh([S + .045, y0 + .02], [S + .065, y0 + .055], [S + .055, y0 + .075], .005, .02); wh([S + .02, -B.top(S + .02) * .7], [S + .005, -.05], [S - .02, -.045], .0045, .02); }
    else if (k === 'sturg') for (let i = 0; i < 2; i++) wh([S + .058 + i * .008, Bt(S + .06) * .95], [S + .055 + i * .008, Bt(S + .06) + .02], [S + .048 + i * .01, Bt(S + .06) + .036], .0045, .004);
    else if (k === 'one') wh([S + .04, Bt(S + .04) * .9], [S + .046, Bt(S + .04) + .014], [S + .036, Bt(S + .04) + .026], .007, 0, null, 1);
    else if (k === 'chin') wh([S + .03, Bt(S + .03) * .95], [S + .03, Bt(S + .03) + .024], [S + .044, Bt(S + .03) + .036], .008, 0, C[2], 1);
    else if (k === 'goat') { wh([S + .03, Bt(S + .03) * .95], [S + .035, Bt(S + .03) + .045], [S + .085, Bt(S + .03) + .055], .0075, .012, '#f0b83a'); }
    else if (k === 'loach') { wh([S + .004, y0], [S - .014, y0 + .01], [S - .018, y0 + .03], .005, .014); wh([S + .012, y0 + .006], [S + .004, y0 + .03], [S - .004, y0 + .042], .005, .012); wh([S + .02, y0 + .01], [S + .02, y0 + .034], [S + .012, y0 + .046], .005, .01); }
    else if (k === 'hag') [[-.012, -.022], [-.004, -.026], [.006, -.022], [.016, -.02]].forEach(([y, l]) => wh([S + .002, y * .8], [S + l * .6, y * 1.3], [S + l, y * 2], .0045, .008));
  }
  function extras(M, m) {
    const { a, B, C } = m, R = rng(m.sp.id + 'x');
    if (a.beak) { const S = B.sx, c1 = rgb(a.beak[0]), c2 = rgb(a.beak[1]), y = .005; M.tube([0, .15, .3, .5, .7, .85, 1].map((t) => [lerp(S + .02, 0, t), y + (1 - t) * .003, 0]), (t) => lerp(.0095, .0016, pow(t, .7)), (t) => (t > .8 ? c2 : mix(mix(c1, C[1], .5), c1, ss(0, .5, t))), { seg: 8 }); }
    if (a.bill) { const [b0, b1, both] = a.bill, e = both ? b0 + .006 : lerp(b0, b1, .62); M.tube([0, .2, .4, .6, .8, 1].map((t) => [lerp(b1 + .025, b0, t), lerp(-.007, -.003, t), 0]), (t) => lerp(.013, .0016, pow(t, .75)), (t) => mix(mix(C[0], C[1], .3), dark(C[0], .3), t), { seg: 10, fl: .7 }); M.tube([0, .25, .5, .75, 1].map((t) => [lerp(b1 + .025, e, t), lerp(.011, .004, t), 0]), (t) => lerp(.009, .0013, pow(t, .75)), mix(C[1], C[2], .4), { seg: 8, fl: .7 }); }
    if (a.tuft) for (let i = 0; i < 22; i++) { const x = .03 + R() * .13, y = -B.top(x) + .004, z = (R() - .5) * .03, l = .024 + R() * .026; M.tube([[x, y, z], [x + .004, y - l * .5, z * 1.4], [x + .004 + (R() - .5) * .02, y - l, z * 2]], (t) => .0022 * (1 - t * .7), dark(C[0], .1), { seg: 5 }); }
    if (a.spikes) for (let i = 0; i < 230; i++) { const x = lerp(.1, B.tb - .05, R()), v = R() * 1.9 - .95, y = B.Y(x, v), sf = m.surf(x, y), s = i % 2 ? 1 : -1, n = m.nrm(x, y), l = .026 + R() * .012, p = [x, y, sf.z * s]; M.tube([p, add(p, N_([n[0] + .75, n[1], n[2] * s]), l)], (t) => .0021 * (1 - t * .85), (t) => mix([150, 118, 74], [250, 238, 206], t), { seg: 4 }); }
    if (a.disc2) M.grid(3, 28, (u, t) => { const an = t * TAU; return { p: [.1 + cos(an) * .094 * u, -B.top(.1) - .003 - .003 * (1 - u * u), sin(an) * .028 * u], n: [0, -1, 0], uv: [0, 0], sc: [cos(an) * u, sin(an) * u], a: [3, 0, 0, 3], c: [.62, .58, .52, 1] }; });
  }

  /* ───── 넙치·가자미: 한쪽에 두 눈, 가장자리를 두른 지느러미 ───── */
  function flatFish(M, m, o) {
    const a = m.a, h = a.h, sole = a.sole, tb = sole ? .97 : .8, xs = SX.map((x) => x / .8 * tb), C = m.C, fc = rgb(a.fc || C[1]);
    const top = curve(xs, (sole ? [.3, .6, .82, .96, 1, 1, .96, .86, .7, .44, .06] : [.14, .36, .6, .81, .95, 1, .97, .87, .66, .39, .27]).map((v) => v * h)), bot = curve(xs, (sole ? [.42, .66, .84, .96, 1, 1, .96, .86, .7, .44, .06] : [.2, .36, .56, .79, .94, 1, .97, .87, .66, .39, .27]).map((v) => v * h));
    m.B = outline(top, bot, 0, tb, h, h, sole); m.flat = 1; m.mirror = a.face === 'r'; a.wide = [h * (sole ? .13 : .17), 'c', 2.5, 2.5]; rings(m, o.hi ? 100 : 56, o.hi ? 28 : 16); bodyMesh(M, m);
    const B = m.B, fh = (x, s) => { const s0 = s < 0 ? .06 : .17, t = clamp((x - s0) / (tb - .02 - s0), 0, 1); return (sole ? .022 : lerp(.026, .06, sin(PI * pow(t, 1.15)))) * (t <= 0 ? .4 : 1) * (sole ? 1 : 1 - .45 * ss(.86, 1, t)); };
    [-1, 1].forEach((s) => { const x0 = s < 0 ? .045 : .16, x1 = sole ? .995 : tb - .015, E = (x) => (s < 0 ? -top(min(x, tb)) : bot(min(x, tb))); sheet(M, { n: 70, nu: 140, nv: 5, cell: s < 0 ? CELL.d : CELL.a, br: 0, jag: .1, flex: .45, al: .95, ray: (t) => { const x = lerp(x0, x1, t), f = fh(x, s); return [[x, E(x) - s * .008, 0], [x + f * .55, E(x) + s * f, 0], [x + f * .15, E(x) + s * f * .5, .002]]; } }); });
    if (!sole) { const hh = max(.075, h * .52), r = a.tailR || 0, X = (u) => 1 - r - .035 * pow(abs(u), 3) + .008 * (1 - u * u); sheet(M, { n: 19, nu: 50, nv: 8, cell: CELL.t, flex: .8, al: .96, ray: (t) => { const u = t * 2 - 1, y0 = u * top(tb) * .94, y1 = u * hh; return [[tb - .02, y0, 0], [X(u), y1, 0], [tb + .08, lerp(y0, y1, lerp(.4, .72, abs(u))), 0]]; } });
      [1, -1].forEach((s) => { const x = .227, y = .012, l = .092, part = s > 0 ? 1 : 2, z = m.surf(x, y).z; m.piv[part] = [x, y, z * s]; sheet(M, { n: 10, cell: CELL.pc, part, al: .85, nu: 24, o: [0, 0, s], ray: (t) => { const an = lerp(-.08, .75, t), L = l * (1 - .45 * t); return [[x, y + t * .02, z * s], [x + cos(an) * L * .93, y + t * .02 + sin(an) * L * .93, (z + L * .3) * s]]; } }); }); }
    const er = (sole ? .0085 : .0175) * (a.eye || 1), es = sole ? [[.085, -.022], [.1, .004]] : [[.098, .0], [.118, -min(.072, h * .36)]];
    m.eyes = es.map(([x, y]) => [x, y, er * 1.05]); m.eyes.forEach(([x, y, r]) => eyeMesh(M, m, x, y, r, a.ec || '#b99a54', 1, { bul: .95, sink: .05, slit: 1 }));
    const q = a.m || .05; m.mt = 'n'; m.mp = sole ? [[.045, bot(.045) * .55], [.07, bot(.07) * .35], [.085, bot(.085) * .62]] : [[m.x0 + .002, .004], [q * .5, .004], [q, q * .46]];
    const p = m.mp, K = 10, lip = (dy, k) => { const P = []; for (let i = 0; i <= K; i++) { const c = bez(p[0], p[1], p[2], i / K), y = c[1] + dy; P.push([c[0], y, m.surf(c[0], y).z * .96]); } M.tube(P, (t) => .0052 * (1 - .55 * t) * (sole ? .5 : 1), k, { seg: 7, val: 1 }); }; lip(-.0045, mix(C[0], C[1], .6)); lip(.0045, mix(C[1], C[2], .4));
  }

  const BUILD = { flat: flatFish };
  /* 몸길이를 1로 볼 때 몸통 두께의 절반. 사진 물고기를 부풀릴 때 쓴다 */
  FT.halfWide = (sp) => { const a = sp && sp !== FT.ETC && sp.art; if (!a) return 0; const W = a.wide || WIDE[a.sh]; return W ? W[0] * (a.wx || 1) : { ribbon: .011, eel: .03 }[a.k] || 0; };
  FT.model = function (sp, o) {
    o = o || {};
    const a0 = Object.assign({}, normal(sp), (FT.LOOK || {})[sp.pic || sp.id]), m = { sp, a: Object.assign(a0, { pel: a0.pel == null ? !a0.k && PEL.has(a0.sh) : a0.pel }), C: a0.c.map(rgb), piv: {}, kind: a0.k || 'fish', hi: o.hi, tilt: a0.tilt }, a = m.a, M = new Mesh();
    if (BUILD[a.k]) BUILD[a.k](M, m, o);
    else {
      if (a.eel && a.k === 'eel') m.wave = [.5, .34, .085, 6.4]; else if (a.k === 'ribbon') m.wave = [.12, .22, .03, 5];
      m.B = shape(a); rings(m, o.hi ? 104 : 60, o.hi ? 28 : 18); bodyMesh(M, m); fins(M, m); mouth(M, m); barbels(M, m); extras(M, m);
      if (a.e) { const E0 = a.e, yt = -m.B.top(E0[0]) * .9 + E0[2] * .35; if (E0[1] < yt) { a.e = [E0[0], yt, E0[2], E0[3]]; a.eb = a.eb || .95; } m.eyes = [a.e]; const up = a.up; [1, -1].forEach((s) => eyeMesh(M, m, a.e[0], a.e[1], a.e[2] * 1.02, a.e[3] || '#d8c27a', s, { up, bul: a.eb })); }
    }
    return finish(M, m);
  };
  function finish(M, m) {
    const v = new Float32Array(M.v), I = M.ix[0].concat(M.ix[1]), ix = M.n > 65535 ? new Uint32Array(I) : new Uint16Array(I), lo = [9, 9, 9], hi = [-9, -9, -9];
    for (let i = 0; i < v.length; i += 18) for (let k = 0; k < 3; k++) { if (v[i + k] < lo[k]) lo[k] = v[i + k]; if (v[i + k] > hi[k]) hi[k] = v[i + k]; }
    return { v, ix, nOp: M.ix[0].length, n: M.n, lo, hi, m };
  }

  /* ───── 가오리·홍어: 위에서 본 모양을 그대로 눕혀 만든다 (z+ = 등) ───── */
  const FLAT = M4x(-PI / 2);
  function M4x(a) { const c = cos(a), s = sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; }
  const sucker = (M, p, n, r, c, part, flex) => { const t1 = N_(cross(n, abs(n[0]) < .8 ? [1, 0, 0] : [0, 1, 0])), t2 = cross(n, t1); M.grid(3, 9, (u, t) => { const an = t * TAU, d = add([t1[0] * cos(an), t1[1] * cos(an), t1[2] * cos(an)], t2, sin(an)), h = [.1, .5, .75, 0][Math.round(u * 3)], q = [0, .45, .8, 1.05][Math.round(u * 3)], k = [.45, .7, 1.05, .9][Math.round(u * 3)]; return { p: add(add(p, d, r * q), n, r * h), o: n, uv: [0, 0], sc: [u, t], a: [3, part || 0, flex, .4], c: [c[0] / 255 * k, c[1] / 255 * k, c[2] / 255 * k, 1] }; }); };
  function rayFish(M, m, o) {
    const a = m.a, C = m.C, D = a.disc, w = a.w, N = a.nose || 0, eg = a.eagle, R = rng(m.sp.id);
    const xs = eg ? [0, .06, .14, .24, .36, .5, .64, .74, .82, .92, 1] : [0, .05, .12, .22, .34, .46, .56, .68, .8, .92, 1], ys = eg ? [.02, .055, .072, .085, .17, .42, .8, 1, .5, .2, .07] : N > .3 ? [.02, .07, .16, .36, .68, .94, 1, .88, .62, .28, .06] : [.05, .3, .52, .76, .94, 1, .99, .9, .7, .36, .07];
    if (eg) for (let i = 0; i < 4; i++) ys[i] /= w; const c = curve(xs.map((x) => x * D), ys.map((y) => y * w)); m.B = outline(c, c, 0, D, w, w, true); m.flat = 1; m.kd = 1; a.wide = [eg ? .062 : .05, 'b', 1.18, 1.18]; a.cap = .3; a.sc = 0; rings(m, o.hi ? 90 : 54, o.hi ? 36 : 22); bodyMesh(M, m);
    const B = m.B, bk = mix(C[0], C[1], .45), y0 = .012;
    /* 꼬리 */
    const t0 = D * .86, tz = m.surf(t0, 0).z * .5, wt = a.tl && a.tl.thorn ? .02 : .0135; M.tube([0, .12, .25, .4, .55, .7, .85, 1].map((t) => [lerp(t0, 1, t), sin(t * 3.2) * .012, tz * (1 - t) + .002]), (t) => max(.0016, wt * pow(1 - t, a.tl && a.tl.thorn ? .55 : .9) * (1 - t * .3)), (t) => mix(bk, dark(C[0], .35), t), { seg: 10, val: 2, flex: .001, fl: .8 });
    if (a.tl && a.tl.sting) { const x = lerp(t0, 1, .3); M.tube([[x, 0, tz * .7 + .006], [x + .05, .001, tz * .5 + .016], [x + .1, .002, .016]], (t) => .003 * (1 - t * .85), [226, 214, 184], { seg: 6, fl: .5 }); }
    if (a.tl && a.tl.thorn) { for (let i = 0; i < 24; i++) { const x = lerp(D * .55, .95, i / 23), s = i % 3 - 1, z = x < t0 ? m.surf(x, s * .006).z : tz * (1 - (x - t0) / (1 - t0)) + wt * .8; M.tube([[x, s * .006, z - .001], [x + .007, s * .006, z + .009]], (t) => .002 * (1 - t * .85), [238, 226, 196], { seg: 5 }); } [.85, .925].forEach((x) => foil(M, { n: [0, 1, 0], lead: (k) => [x + k * .034, 0, tz * .1 + .004 + k * .034], trail: (k) => [x + .034 + k * .008, 0, .004 + k * .03], th: .005, col: () => bk })); }
    /* 배지느러미 */
    [1, -1].forEach((s) => foil(M, { nv: 9, nu: 6, n: [0, 0, 1], lead: (k) => bez([D * .84, s * .03, tz * .6], [D * .9, s * .12, tz * .3], [D * 1.03, s * .1, 0], k), trail: (k) => bez([D * .96, s * .012, tz * .6], [D * 1.03, s * .03, tz * .3], [D * 1.07, s * .075, 0], k), th: .012, col: (u, k) => mix(bk, C[2], .25 + u * .3) }));
    const ex = eg ? D * .1 : N > .3 ? D * .27 : D * .2, ey = eg ? .05 : .034; m.eyes = [];
    m.head = (b, r, U) => {
      [1, -1].forEach((s) => { const p = U.P(ex + .03, s * ey * .95); b.fillStyle = 'rgba(14,10,8,.88)'; b.beginPath(); b.ellipse(p[0], p[1], .0125, .0075, s * .45, 0, TAU); b.fill(); r.globalCompositeOperation = 'multiply'; for (let i = 1; i < 4; i++) { r.fillStyle = 'rgb(190,0,255)'; r.beginPath(); r.ellipse(p[0], p[1], .0045 * i, .003 * i, s * .45, 0, TAU); r.fill(); } r.globalCompositeOperation = 'lighter'; for (let i = 6; i > 0; i--) { r.fillStyle = 'rgb(12,0,0)'; const q = U.P(ex + .006, s * ey); r.beginPath(); r.ellipse(q[0], q[1], .026 * i / 6, .018 * i / 6, 0, 0, TAU); r.fill(); } });
      /* 가장자리 색과 등줄기, 날개 근육 결 */
      for (let k = 6; k > 0; k--) { b.strokeStyle = FT.css(a.edge || C[2], .16); b.lineWidth = .012 * k; [1, -1].forEach((s) => { b.beginPath(); for (let i = 0; i <= 50; i++) { const x = D * i / 50; b[i ? 'lineTo' : 'moveTo'](x, U.Y(x, s)); } b.stroke(); }); }
      r.globalCompositeOperation = 'lighter'; [1, -1].forEach((s) => { for (let i = 0; i < 26; i++) { const x = lerp(D * .2, D * .92, i / 25); r.strokeStyle = 'rgb(5,0,0)'; r.lineWidth = .006; r.beginPath(); r.moveTo(x * .82 + D * .08, U.Y(x, s * .3)); r.quadraticCurveTo(x, U.Y(x, s * .65), x + .012, U.Y(x, s * .97)); r.stroke(); } });
      if (!a.tl || !a.tl.thorn) for (let i = 0; i < 90; i++) { const x = D * (.25 + R() * .6), y = (R() - .5) * .05, q = .0016 + R() * .0016; r.fillStyle = 'rgb(26,0,0)'; r.beginPath(); r.arc(x, y, q, 0, TAU); r.fill(); }
    };
    [1, -1].forEach((s) => { const p = m.surf(ex, s * ey).z; eyeBall(M, [ex, s * (ey + .005), p + .002], N_([-.25, s * .9, .62]), .0105, '#c9a55a', { bul: .9, slit: 1, pupil: .42 }); });
    m.pose = FLAT; m.tilt = [.95, .1]; m.x1 = 1; m.ex = .5;
  }

  /* 눈알을 아무 자리, 아무 방향에나 */
  function eyeBall(M, c0, n, r, col, o) {
    o = o || {}; const t1 = N_(add([1, 0, 0], n, -n[0])), t2 = N_(cross(n, t1)), bul = r * (o.bul || .5), c = rgb(col), f = t2[1] < 0 ? -1 : 1;
    M.grid(9, 26, (u, t) => { const ph = u * 1.45, q = sin(ph) / sin(1.45), h = bul * (cos(ph) - cos(1.45)) / (1 - cos(1.45)), an = t * TAU, d = add([t1[0] * cos(an), t1[1] * cos(an), t1[2] * cos(an)], t2, sin(an) * f); return { p: add(add(c0, d, q * r), n, h), n: N_(add([d[0] * q / r, d[1] * q / r, d[2] * q / r], n, (.15 + cos(ph)) / bul * .8)), sc: [q * cos(an), q * sin(an)], a: [2, o.part || 0, 0, o.pupil || .56], c: [c[0] / 255, c[1] / 255, c[2] / 255, o.slit || 0] }; });
  }

  /* ───── 개복치 ───── */
  function sunFish(M, m, o) {
    const a = m.a, C = m.C, xs = [0, .03, .08, .16, .28, .42, .56, .7, .82, .9, .955, .985], T = curve(xs, [.022, .085, .155, .225, .285, .325, .335, .315, .265, .215, .165, .07]), D = curve(xs, [.05, .1, .16, .225, .28, .32, .33, .31, .262, .212, .162, .07]);
    m.B = outline(T, D, 0, .985, .335, .33, true); a.wide = [.1, 'c', 1.75, 1.75]; a.sc = 0; a.nose = 0; a.gs = 1; a.g = .285; a.mic = .1; rings(m, o.hi ? 100 : 60, o.hi ? 30 : 18); bodyMesh(M, m);
    const col = (u, k) => mix(mix(C[0], C[1], .3), dark(C[0], .2), k * .6 + u * .3);
    [-1, 1].forEach((s) => foil(M, { nv: 16, nu: 10, th: .06, flex: .55, col, lead: (k) => bez([.55, s * .29, 0], [.66, s * .46, 0], [.8, s * .645, 0], k), trail: (k) => bez([.86, s * .22, 0], [.84, s * .42, 0], [.845, s * .635, 0], k) }));
    [1, -1].forEach((s) => { const p = m.surf(.34, .02), part = s > 0 ? 1 : 2; m.piv[part] = [.34, .02, p.z * s]; sheet(M, { n: 11, cell: CELL.pc, part, al: .97, br: 0, flex: .6, o: [0, 0, s], ray: (t) => { const an = lerp(-.75, 1.0, t), L = .1 * (.8 + .2 * sin(PI * t)); return [[.34, .0 + t * .04, p.z * s], [.34 + cos(an) * L * .9, t * .04 + sin(an) * L * .9, (p.z + L * .45) * s]]; } }); eyeMesh(M, m, .15, -.055, .021, '#6f7f80', s, { bul: .35, pupil: .5 }); });
    m.eyes = [[.15, -.055, .021]]; M.tube(Array.from({ length: 17 }, (_, i) => { const an = i / 16 * TAU; return [m.x0 + .006 - .003 * abs(cos(an)), .014 + sin(an) * .02, cos(an) * .02]; }), () => .0085, light(C[1], .1), { seg: 8, val: 2 });
    [-1, 1].forEach((s) => M.grid(4, 8, (u, t) => { const an = (t - .5) * PI * .92; return { p: [m.x0 - .004 + .012 * u, .014 + s * (.001 + .011 * u), sin(an) * .014], o: [-1, 0, sin(an)], a: [3, 0, 0, 1], c: [.9, .87, .78, 1] }; }));
    m.head = (b, r, U) => { const P = U.P(.285, .012); b.fillStyle = 'rgba(12,14,16,.8)'; b.beginPath(); b.ellipse(P[0], P[1], .009, .018, 0, 0, TAU); b.fill(); r.globalCompositeOperation = 'multiply'; r.fillStyle = 'rgb(60,0,255)'; r.beginPath(); r.ellipse(P[0], P[1], .01, .02, 0, 0, TAU); r.fill(); const e = U.P(.15, -.055); b.fillStyle = 'rgba(20,24,26,.6)'; b.beginPath(); b.arc(e[0], e[1], .024, 0, TAU); b.fill(); const R = rng('sun'); for (let i = 0; i < 260; i++) { const x = .05 + R() * .9, v = (R() * 2 - 1) * .95, q = .004 + R() * .02; b.fillStyle = FT.css(R() < .6 ? '#e4ebea' : C[0], .1 + R() * .16); b.beginPath(); b.ellipse(x, U.Y(x, v), q * 1.3, q, R() * 3, 0, TAU); b.fill(); } r.globalCompositeOperation = 'lighter'; r.strokeStyle = 'rgb(6,0,0)'; for (let i = 0; i < 40; i++) { const x = .2 + R() * .65; r.lineWidth = .004; r.beginPath(); r.moveTo(x, U.Y(x, -.9 + R() * .5)); r.quadraticCurveTo(x + .03, U.Y(x, 0), x + (R() - .5) * .05, U.Y(x, .9 - R() * .5)); r.stroke(); } b.strokeStyle = FT.css(dark(C[0], .3), .45); b.lineWidth = .005; b.beginPath(); for (let i = 0; i <= 20; i++) { const y = lerp(-.2, .2, i / 20), x = .885 + .012 * cos(i * 1.9) - .06 * pow(y / .2, 2) * .4; b[i ? 'lineTo' : 'moveTo'](x, U.P(x, y)[1]); } b.stroke(); };
    m.fw = 1;
  }

  /* ───── 오징어·갑오징어: 등이 보는 사람 쪽(z+) ───── */
  function squidFish(M, m, o) {
    const a = m.a, C = m.C, cut = a.k === 'cuttle', full = cut || !a.fin, r = cut ? .15 : full ? .112 : .08 * (a.slim || 1), x0 = .38, x1 = .985, R = rng(m.sp.id);
    const xs = [0, .04, .12, .3, .5, .7, .84, .93, 1].map((t) => lerp(x0, x1, t)), c = curve(xs, (cut ? [.86, .96, 1, 1.02, .98, .86, .66, .42, .06] : [.9, .98, 1.02, 1, .93, .74, .5, .27, .03]).map((v) => v * r));
    m.B = outline(c, c, x0, x1, r, r, true); m.flat = 1; m.kd = 2; a.wide = [r * (cut ? .5 : .86), 'b', 2, 2]; a.cap = .02; a.sc = 0; a.nose = 0; a.sv = .12; a.ir = .5; a.ro = .26; a.mic = .2; rings(m, o.hi ? 80 : 46, o.hi ? 28 : 18); m.R.forEach((q) => { const t = clamp((q.x - x0) / (x1 - x0), 0, 1); q.w = max(1e-5, B_(t) * r * (cut ? .5 : .86)); }); bodyMesh(M, m); function B_(t) { return cut ? .92 * pow(max(0, 1 - pow(t, 3.2)), .6) : .95 * pow(max(0, 1 - pow(t, 1.9)), .72); }
    const fx0 = full ? x0 + .025 : x1 - (x1 - x0) * a.fin, fw = cut ? .04 : full ? .095 : .125, tc = mix(C[1], C[2], .4);
    [-1, 1].forEach((s) => sheet(M, { n: 60, nu: 90, nv: 6, br: 0, jag: 0, cell: CELL.d, al: cut ? .8 : .86, flex: .5, part: 0, ray: (t) => { const x = lerp(fx0, x1 + .008, t), pr = full ? pow(max(0, sin(PI * pow(t, 1.1) * .97 + .03)), .5) : (t < .45 ? pow(t / .45, .8) : pow((1 - t) / .55, .85)), y0 = c(min(x, x1)) * .86; return [[x, s * y0, r * .12], [x + .004, s * (y0 + fw * pr * 1.15 + .003), r * .12 + sin(t * 13 + s) * .012 * pr]]; } }));
    /* 머리와 다리 */
    M.grid(16, 28, (u, t) => { const an = t * TAU, x = lerp(x0 + .02, .29, u), q = r * lerp(.8, .5, u) * (1 + .16 * sin(PI * u)); return { p: [x, cos(an) * q, sin(an) * q * (cut ? .7 : .9)], o: [0, cos(an), sin(an)], uv: [u, t], sc: [u * 3, t * 6], a: [3, 0, 0, 2], c: ((k) => [k[0] / 255, k[1] / 255, k[2] / 255, 1])(mix(mix(C[0], C[1], .7), C[2], sin(an) < 0 ? .6 : 0)) }; }, { wrap: true });
    const armTo = (an, L, w, club, seed) => { const y0 = cos(an) * r * .42, z0 = sin(an) * r * .4, sp = cut ? .8 : 1, P = [], n = 14; for (let i = 0; i <= n; i++) { const t = i / n, k = sin(t * 2.4 + seed) * .012 * t; P.push([.3 - L * t, y0 + cos(an) * .06 * sp * sin(t * 1.9) + k, z0 + sin(an) * .05 * sp * sin(t * 1.7) + k * .6]); } M.tube(P, (t) => (club ? w * (t > .8 ? 1 + 1.5 * sin((t - .8) / .2 * PI) : .8) : w * pow(1 - t, .6) + .0014), (t) => mix(mix(C[0], C[1], .7), C[2], t * .3), { seg: 9, val: 2, flex: .9 }); for (let i = club ? 11 : 2; i < n; i++) { const p = P[i], t = i / n, q = club ? w * 1.7 : w * pow(1 - t, .6); [-1, 1].forEach((s) => sucker(M, [p[0], p[1] - cos(an) * q * .75 + s * q * .3 * sin(an), p[2] - sin(an) * q * .75 - s * q * .3 * cos(an)], N_([0, -cos(an), -sin(an)]), q * .32, C[2], 0, .9 * t)); } };
    for (let i = 0; i < 8; i++) armTo((i + .5) / 8 * TAU, (cut ? .185 : .235) * (1 - .12 * (i % 3)), cut ? .0185 : .015, 0, i * 1.7);
    [-.35, PI + .35].forEach((an, i) => armTo(an, .29, .0052, 1, i * 2 + 1));
    const er = cut ? .024 : .0265; [-1, 1].forEach((s) => eyeBall(M, [.338, s * r * .74, r * .1], N_([-.12, s, .35]), er, cut ? '#caa656' : '#b8cfc4', { bul: .62, pupil: cut ? .5 : .56, slit: cut ? 2 : 0 }));
    m.head = (b, rr, U) => {
      const st = a.st || C[0]; if (cut) { for (let i = 0; i < 17; i++) { const x = lerp(x0 + .015, x1 - .03, i / 16), s = R() * 6; b.strokeStyle = FT.css(i % 2 ? st : light(rgb(st), .75), i % 2 ? .8 : .5); b.lineCap = 'round'; b.lineWidth = .009 + R() * .008; b.beginPath(); for (let j = 0; j <= 20; j++) { const v = lerp(-.92, .92, j / 20); b[j ? 'lineTo' : 'moveTo'](x + sin(j * .55 + s) * .011 + (noise(i * 3 + 1, j * .5) - .5) * .02, U.Y(x, v)); } b.stroke(); } }
      else { for (let i = 0; i < (o.hi ? 900 : 420); i++) { const x = lerp(x0, x1, R()), y = (R() * 2 - 1), q = .0012 + R() * R() * .0046; b.fillStyle = FT.css(st, (.3 + R() * .6) * (1 - abs(y) * .5)); b.beginPath(); b.arc(x, U.Y(x, y), q, 0, TAU); b.fill(); } for (let k = 5; k > 0; k--) { b.fillStyle = FT.css(st, .1); b.beginPath(); b.ellipse(lerp(x0, x1, .45), 0, .3 * k / 5, r * .55 * k / 5, 0, 0, TAU); b.fill(); } if (full) for (let i = 0; i < 9; i++) { const x = lerp(x0 + .06, x1 - .08, i / 8); b.strokeStyle = 'rgba(236,246,240,.5)'; b.lineWidth = .006; b.beginPath(); b.moveTo(x, U.Y(x, -.7)); b.quadraticCurveTo(x + .012, 0, x, U.Y(x, .7)); b.stroke(); } }
    };
    const noise = FT.noise2; m.pose = FLAT; m.tilt = [.95, .12]; m.ex = .62; m.x0 = 0; m.x1 = 1; m.eyes = [];
  }

  /* ───── 문어·주꾸미 ───── */
  function octoFish(M, m, o) {
    const a = m.a, C = m.C, R = rng(m.sp.id), k = clamp(a.arm || 1, .7, 1.25), w = a.thin ? .017 : .027 * (a.arm < .8 ? .95 : 1), col = (c, s) => [c[0] / 255 * s, c[1] / 255 * s, c[2] / 255 * s, 1]; m.kd = 2; m.B = outline(() => .1, () => .1, 0, 1, .1, .1, true); a.sv = 0; a.ro = .36; a.ir = 0; m.S = .2; m.tx = [0, 1]; m.arcT = m.arcB = () => .1; m.surf = (x, y) => ({ z: 0, s: y, th: 0 }); m.R = []; m.head = () => {}; m.eyes = [];
    const cx = .45, fl = .185, base = mix(C[0], C[1], .72);
    /* 머리주머니와 머리 */
    const ax = [[.43, .055], [.435, .005], [.45, -.035], [.49, -.07], [.55, -.1], [.625, -.125], [.7, -.135], [.765, -.125]], rd = [.075, .066, .062, .066, .098, .118, .1, .008];
    const X = curve([0, .14, .28, .42, .58, .74, .89, 1], ax.map((p) => p[0])), Y = curve([0, .14, .28, .42, .58, .74, .89, 1], ax.map((p) => p[1])), Rr = curve([0, .14, .28, .42, .58, .74, .89, .97, 1], [.08, .074, .07, .074, .1, .118, .098, .052, .002]);
    M.grid(40, 34, (u, t) => { const e = .01, dx = X(min(1, u + e)) - X(max(0, u - e)), dy = Y(min(1, u + e)) - Y(max(0, u - e)), l = hypot(dx, dy) || 1, an = t * TAU, q = max(.001, Rr(u)), nx = -dy / l, ny = dx / l, c = cos(an), s = sin(an); return { p: [X(u) + nx * q * c, Y(u) + ny * q * c, q * s * (u > .45 ? 1.02 : .92)], o: [nx * c, ny * c, s], uv: [u, t], sc: [u * 5, t * 5], a: [3, 0, 0, 2], c: col(mix(base, C[0], u * .4), 1) }; }, { wrap: true });
    /* 다리 사이 막 */
    const A = Array.from({ length: 8 }, (_, i) => (i + .5) / 8 * TAU); M.grid(10, 64, (u, t) => { const an = t * TAU, f = .5 + .5 * cos(8 * (an - A[0])), q = .055 + u * (.075 + .06 * f); return { p: [cx + cos(an) * q * 1.12, .03 + u * u * .1 + .03 * u, sin(an) * q], o: [cos(an), -.6, sin(an)], uv: [u, t], sc: [u * 4, t * 9], a: [3, 0, 0, 2], c: col(mix(base, C[2], u * .15), 1) }; }, { wrap: true });
    A.forEach((an, i) => { const L = .4 * k * [1.06, .86, .82, 1.02, 1.08, .8, .9, 1][i], ca = cos(an), sa = sin(an), n = 26, P = [], sd = i * 1.9, up = [0, .02, .05, 0, .01, .06, .03, 0][i]; for (let j = 0; j <= n; j++) { const t = j / n, d = .05 + L * t * (1 - .1 * t), wv = sin(t * 5.2 + sd) * .04 * t, cu = t > .72 ? pow((t - .72) / .28, 2) : 0, y = lerp(.05, fl, ss(0, .32, t)) - w * lerp(1, .15, t) - up * ss(.4, 1, t) * 1.6 - cu * .035 * (i % 2 ? 1 : .3) + sin(t * 9 + sd) * .004; P.push([cx + ca * d * 1.12 - sa * (wv + cu * .06 * (i % 2 ? 1 : -1)) - ca * cu * .05, y, sa * d * .82 + ca * (wv + cu * .06 * (i % 2 ? 1 : -1))]); }
      const rr = (t) => w * pow(1 - t, .72) * (1 - .1 * t) + .0016; M.tube(P, rr, (t, b) => mix(mix(base, C[0], .25 * sin(t * 30 + sd) * .5 + .1), C[2], b > .55 && b < .95 ? .22 : 0), { seg: 12, val: 2, flex: .55, k: 3 });
      for (let j = 3; j < n; j++) { const t = j / n, p = P[j], q = P[min(n, j + 1)], tg = N_(sub(q, P[j - 1])), sN = N_([-tg[2], 0, tg[0]]), dn = N_(add([0, 1, 0], tg, -tg[1])), g = rr(t); [-1, 1].forEach((s) => { const d = N_([dn[0] * .72 + sN[0] * s * .7, dn[1] * .72, dn[2] * .72 + sN[2] * s * .7]); sucker(M, add(p, d, g * .9), d, g * .34, C[2], 0, .55 * t); }); } });
    [1, -1].forEach((s) => { M.grid(8, 16, (u, t) => { const ph = u * PI * .5, an = t * TAU; return { p: [.442 + sin(ph) * cos(an) * .036, -.034 + sin(ph) * sin(an) * .029, (.05 + cos(ph) * .023) * s], o: [cos(an) * sin(ph), sin(an) * sin(ph), s * cos(ph)], uv: [u, t], sc: [u, t], a: [3, 0, 0, 2], c: col(base, .95) }; }, { wrap: true }); eyeBall(M, [.44, -.038, .066 * s], N_([-.15, -.12, s]), .0165, '#d3ac58', { bul: .55, slit: 2, pupil: .5 }); M.tube([[.478, .014, .062 * s], [.456, .02, .076 * s], [.436, .026, .086 * s]], (t) => lerp(.013, .009, t), base, { seg: 9, val: 2 }); });
    if (a.ring) [1, -1].forEach((s) => M.tube(Array.from({ length: 19 }, (_, i) => { const an = i / 18 * TAU; return [.43 + cos(an) * .022, .062 + sin(an) * .018, (.098 + .01 * sin(an)) * s]; }), () => .003, rgb(a.ring), { seg: 6 }));
    m.x0 = .02; m.x1 = .98; m.floor = fl; m.tilt = [.22, .25]; m.ex = .72;
  }

  /* ───── 게 ───── */
  function crabFish(M, m) {
    const noise = FT.noise2;
    const a = m.a, C = m.C, R = rng(m.sp.id), leg = rgb(a.leg), sw = a.spine, cx = .5, wc = sw ? .225 : .16, dc = sw ? .105 : .135, hc = .05, y0 = .02, col = (c, s) => [c[0] / 255 * (s || 1), c[1] / 255 * (s || 1), c[2] / 255 * (s || 1), 1]; m.kd = 2; m.B = outline(() => .1, () => .1, 0, 1, .1, .1, true); a.sv = 0; a.ro = .33; m.S = .2; m.tx = [0, 1]; m.arcT = m.arcB = () => .1; m.surf = (x, y) => ({ z: 0, s: y, th: 0 }); m.R = []; m.head = () => {}; m.eyes = [];
    /* 등딱지 */
    const W = (v) => (v < 0 ? wc * pow(max(0, 1 - pow(-v, 2.6)), .62) * lerp(1, .62, -v) : wc * pow(max(0, 1 - pow(v, 2.2)), .5) * lerp(1, .8, v));
    [1, -1].forEach((sd) => M.grid(22, 30, (u, t) => { const v = u * 2 - 1, q = t * 2 - 1, x = W(-v) * q, e = 1 - pow(abs(q), 3.2), f = pow(max(0, 1 - v * v), .5), h = hc * (sd > 0 ? 1 : .75) * pow(max(0, e), .55) * pow(f, .8), g = sd > 0 ? (.006 * cos(q * 7) * cos(v * 5) + .004 * cos(q * 15 + v * 3)) * e * f : 0, n = noise(q * 9 + 30, v * 9 + 9); return { p: [cx + x, y0 - sd * h - g, v * dc], o: [q * .4, -sd, v * .4], uv: [u, t], sc: [u * 4, t * 6], a: [3, 0, 0, sd > 0 ? 2 : 0], c: col(sd > 0 ? mix(mix(C[0], C[1], .35 + .5 * n), rgb(a.dot || C[2]), n > .72 ? .6 : 0) : C[2]) }; }));
    const horn = (p, q, r, c) => M.tube([p, [lerp(p[0], q[0], .55), lerp(p[1], q[1], .5), lerp(p[2], q[2], .5)], q], (t) => r * (1 - t * .88), c, { seg: 7, val: 2 });
    [1, -1].forEach((s) => { for (let i = 0; i < (sw ? 8 : 4); i++) { const t = (i + .6) / (sw ? 8 : 4), v = lerp(.93, .12, t), x = W(-v); horn([cx + s * x * .97, y0 - .004, v * dc], [cx + s * (x + .014), y0 - .008, v * dc + .012], .006, C[0]); } if (sw) horn([cx + s * wc * .93, y0 - .004, .006], [cx + s * (wc + .075), y0 - .012, .012], .012, mix(C[0], C[1], .3));
      /* 다리: 마디마다 굵기를 달리 */
      const seg = (P, r0, r1, c, fl, fx) => M.tube(P, (t) => lerp(r0, r1, t) * (.86 + .3 * sin(PI * min(1, t * 1.15))), c, { seg: 10, val: 2, fl: fl || 1, flex: fx || 0 });
      for (let i = 0; i < 4; i++) { const pd = sw && i === 3, z0 = lerp(.045, -.075, i / 3), ang = lerp(.42, -.72, i / 3), l1 = [.13, .135, .125, .1][i], l2 = [.17, .175, .16, .12][i], ca = cos(ang), sa = sin(ang), b = [cx + s * wc * .7, y0 + .012, z0], k = [b[0] + s * ca * l1, y0 - .045 - .012 * (i % 2), z0 + sa * l1], q = [k[0] + s * ca * l2 * .5, y0 + .015, k[2] + sa * l2 * .5], e = [k[0] + s * ca * l2, pd ? y0 - .015 : y0 + .1, k[2] + sa * l2];
        seg([b, [lerp(b[0], k[0], .5), lerp(b[1], k[1], .5) - .012, lerp(b[2], k[2], .5)], k], .0155, .0125, mix(leg, C[1], .25), .75, .25);
        if (pd) { seg([k, q], .012, .012, leg, .7, .4); M.grid(6, 18, (u, t) => { const an = t * TAU; return { p: [q[0] + s * ca * .035 + cos(an) * .04 * u, y0 + .004 + sin(an) * .004 * u - (1 - u * u) * .005, q[2] + sa * .035 + sin(an) * .026 * u], o: [0, -1, 0], uv: [u, t], sc: [u, t], a: [3, 0, .5, 2], c: col(mix(leg, C[1], u * .4)) }; }); }
        else { seg([k, [lerp(k[0], q[0], .5), lerp(k[1], q[1], .5) - .006, lerp(k[2], q[2], .5)], q], .0125, .0095, leg, .75, .45); seg([q, [lerp(q[0], e[0], .5), lerp(q[1], e[1], .45), lerp(q[2], e[2], .5)], e], .0092, .0016, mix(leg, dark(C[0], .2), .35), .8, .7); } }
      /* 집게발 */
      const at = (x, y, z) => [cx + s * wc * x, y0 + y, dc * z], S0 = at(.62, .008, .62), E1 = sw ? at(1.3, -.016, 1.2) : at(1.18, -.014, 1.12), W1 = sw ? at(1.24, -.008, 1.72) : at(1.24, -.008, 1.56), pm = sw ? at(.88, -.006, 2.72) : at(.86, -.004, 2.2), T = sw ? at(.44, -.002, 3.5) : at(.34, 0, 2.72), cl = mix(leg, C[1], .35), pr = sw ? .0285 : .039, fr = sw ? .0125 : .0165;
      seg([S0, [lerp(S0[0], E1[0], .5) + s * .012, S0[1] - .014, lerp(S0[2], E1[2], .5)], E1], .019, .024, cl, .8, .15); seg([E1, W1], .022, .021, cl, .85, .2);
      M.tube([W1, [lerp(W1[0], pm[0], .5) + s * .004, W1[1] - .004, lerp(W1[2], pm[2], .5)], pm], (t) => pr * (.62 + .38 * sin(PI * pow(t, .8) * .82)), cl, { seg: 14, val: 2, fl: .72, flex: .22 });
      const fg = (off, bow, r0) => [0, .2, .4, .6, .8, 1].map((t) => { const q = bez([pm[0] + s * off, pm[1], pm[2] + off * .5], [lerp(pm[0], T[0], .5) + s * bow, pm[1] - .003, lerp(pm[2], T[2], .5) + bow * .6], T, t); return q; }); M.tube(fg(pr * .42, .03, 0), (t) => fr * 1.1 * (1 - t * .86), (t) => mix(cl, a.tip ? rgb(a.tip) : dark(C[0], .25), t), { seg: 9, val: 2, flex: .25 }); M.tube(fg(-pr * .5, -.012, 0), (t) => fr * (1 - t * .84), (t) => mix(cl, a.tip ? rgb(a.tip) : dark(C[0], .25), t), { seg: 9, val: 2, flex: .25 });
      for (let i = 0; i < 3; i++) horn([lerp(S0[0], E1[0], .4 + i * .25) + s * .014, y0 - .008, lerp(S0[2], E1[2], .4 + i * .25)], [lerp(S0[0], E1[0], .45 + i * .25) + s * .026, y0 - .014, lerp(S0[2], E1[2], .45 + i * .25) + .012], .004, C[0]);
      /* 눈과 더듬이 */
      M.tube([[cx + s * .03, y0 - .012, dc * .9], [cx + s * .037, y0 - .026, dc + .008]], () => .0058, mix(C[0], C[1], .6), { seg: 8, val: 2 }); eyeBall(M, [cx + s * .038, y0 - .028, dc + .009], N_([s * .25, -.45, .8]), .0085, '#20262a', { bul: 1, pupil: .9 }); M.tube([[cx + s * .015, y0 - .01, dc * .95], [cx + s * .03, y0 - .03, dc + .035], [cx + s * .06, y0 - .038, dc + .055]], (t) => .0018 * (1 - t * .7), C[0], { seg: 5, flex: .5 }); });
    m.x0 = .05; m.x1 = .95; m.floor = .12; m.tilt = [.62, .3]; m.ex = .66;
  }
  /* ───── 아귀: 넓적한 머리 앞을 빙 두른 큰 입 ───── */
  function anglerFish(M, m, o) {
    const a = m.a, C = m.C, R = rng(m.sp.id), cx = .2, rx = .2, rz = .275, xs = [0, .02, .06, .13, .22, .32, .42, .5, .57, .64, .72, .8, .85];
    const T = curve(xs, [.03, .048, .07, .092, .104, .104, .094, .08, .064, .052, .043, .037, .035]), D = curve(xs, [.028, .038, .05, .058, .062, .062, .057, .052, .045, .04, .036, .033, .032]), wb = curve([.2, .27, .34, .41, .48, .55, .63, .72, .8, .85], [.275, .27, .245, .2, .15, .108, .076, .054, .04, .035]);
    a.tb = .85; m.B = outline(T, D, 0, .85, .104, .062); a.wide = [.2, 'p', 2.3, 3.2]; a.cap = .05; m.wf = (x) => (x < cx ? max(.004, rz * pow(max(0, 1 - pow((cx - x) / rx, 2)), .5)) : wb(x)); rings(m, o.hi ? 110 : 64, o.hi ? 34 : 22); bodyMesh(M, m); fins(M, Object.assign(m, { a: Object.assign(a, { pc: null, pv: null }) }));
    const topY = (x, z) => { const w = m.wf(x), th = Math.asin(pow(clamp(abs(z) / w, 0, 1), m.nu / 2)); return (D(x) - T(x)) / 2 - m.B.h(x) * pow(cos(th), 2 / m.nu); }, arc = (d, k, y) => { const an = d / 180 * PI; return [cx - cos(an) * rx * k - .004, y, sin(an) * rz * k]; }, rim = (n, k, y, e) => Array.from({ length: n + 1 }, (_, i) => { const d = lerp(-e, e, i / n); return arc(d, k, y - .016 * pow(abs(d) / e, 3)); }), sk = mix(C[0], C[1], .55);
    /* 아래턱이 위턱보다 앞으로 나온다 */
    M.tube(rim(40, .985, -.004, 82), () => .017, [52, 24, 20], { seg: 9, fl: 1.1 }); M.tube(rim(44, 1.07, .012, 82), (t) => .0165 * (1 - pow(abs(t * 2 - 1), 6) * .6), mix(sk, C[2], .18), { seg: 10, val: 2 }); M.tube(rim(44, .95, -.036, 78), (t) => .0125 * (1 - pow(abs(t * 2 - 1), 6) * .6), sk, { seg: 9, val: 2 });
    const tooth = (p, q, r) => M.tube([p, [lerp(p[0], q[0], .5) - .0015, lerp(p[1], q[1], .5), lerp(p[2], q[2], .5)], q], (t) => r * (1 - t * .85), [240, 234, 214], { seg: 5, val: 1 });
    for (let i = 0; i < 46; i++) { const d = lerp(-74, 74, (i + .5) / 46) + (R() - .5) * 2, b = i % 2, l = (b ? .034 : .021) * (.75 + R() * .5); tooth(arc(d, b ? 1.065 : 1.09, .002), arc(d + (R() - .5) * 2, b ? 1.035 : 1.08, -.002 - l), b ? .0032 : .0024); }
    for (let i = 0; i < 34; i++) { const d = lerp(-68, 68, (i + .5) / 34) + (R() - .5) * 2; tooth(arc(d, .985, -.034), arc(d, 1.025, -.034 + .013 + R() * .01), .0022); }
    /* 턱과 옆구리를 두른 살 조각 */
    for (let i = 0; i < 34; i++) { const d = lerp(-86, 86, i / 33) + (R() - .5) * 4, p = arc(d, 1.115, .02), an = d / 180 * PI, l = .009 + R() * .014, n = [-cos(an), .35 + R() * .3, sin(an)]; M.tube([p, add(p, n, l * .5), add(add(p, n, l), [0, 1, 0], l * .25)], (t) => .0072 * (1 - t * .7) + .0012, mix(sk, C[0], R() * .7), { seg: 6, val: 2, fl: .55, flex: .3 }); }
    [1, -1].forEach((s) => {
      /* 위로 솟은 눈 */
      const ex = .15, ez = .082, ey = topY(ex, ez); M.tube([[ex + .006, ey + .02, ez * s], [ex + .002, ey - .002, ez * s], [ex, ey - .012, ez * s * 1.02]], (t) => lerp(.032, .017, t), mix(C[0], C[1], .5), { seg: 12, val: 2 }); eyeBall(M, [ex - .002, ey - .013, ez * s * 1.05], N_([-.38, -.62, .66 * s]), .0165, a.e ? a.e[3] : '#cdb070', { bul: .8, pupil: .5 });
      [[.115, .06], [.2, .085], [.255, .12], [.3, .07]].forEach(([x, z]) => { const y = topY(x, z); M.tube([[x, y + .006, z * s], [x - .004, y - .016, z * s * 1.05]], (t) => .006 * (1 - t * .8), mix(C[1], C[2], .4), { seg: 6, val: 2 }); });
      /* 팔처럼 짚는 가슴지느러미 */
      const part = s > 0 ? 1 : 2, w = m.wf(.47), p0 = [.45, .008, w * .8 * s], p1 = [.492, .018, (w + .022) * s]; m.piv[part] = p0; M.tube([p0, [.47, .01, (w - .004) * s], p1], (t) => lerp(.036, .026, t), sk, { seg: 10, val: 2, part, fl: .7 });
      sheet(M, { n: 16, nu: 44, nv: 6, cell: CELL.pc, part, al: .98, br: 0, flex: .5, o: [0, -1, 0], ray: (t) => { const an = lerp(-.42, 1.35, t), L = .135 * (.82 + .18 * sin(PI * t)), q = lerp(-.012, .012, t); return [[p1[0] + q, p1[1] - .002, p1[2]], [p1[0] + q + sin(an) * L, .045, p1[2] + cos(an) * L * s], [p1[0] + q + sin(an) * L * .5, .008, p1[2] + cos(an) * L * .5 * s]]; } });
    });
    /* 먹이를 꾀는 낚싯대와 뒤따르는 가시 */
    const rod = (x, h, b, r) => { const y = topY(x, 0) + .004; return [0, .2, .4, .6, .8, 1].map((t) => bez([x, y, 0], [x - b * .1, y - h * .8, .004], [x - b, y - h, .012], t)); }, L1 = rod(.05, .15, .1); M.tube(L1, (t) => .0032 * (1 - t * .45), dark(sk, .15), { seg: 6, val: 2, flex: .5 }); const q = L1[5]; M.tube([0, .25, .5, .75, 1].map((t) => [q[0] - .034 * t, q[1] + .022 * t * t, q[2] + .004 * t]), (t) => .001 + .0085 * pow(max(0, sin(PI * pow(t, .75))), .8), mix(C[1], C[2], .55), { seg: 8, fl: .45, flex: 1 });
    [[.09, .085, .02], [.27, .06, -.03], [.33, .045, -.03]].forEach(([x, h, b]) => M.tube(rod(x, h, b), (t) => .0028 * (1 - t * .6), dark(sk, .1), { seg: 5, val: 2, flex: .4 }));
    m.eyes = []; m.head = (b, r, U, k) => { const P = rng('ang'); for (let i = 0; i < 260; i++) { const x = .02 + P() * .82, y = U.Y(x, P() * 1.1 - .98), z = .006 + P() * .02; b.strokeStyle = FT.css(dark(C[0], .45), .1 + P() * .14); b.lineWidth = .0035; b.beginPath(); b.ellipse(x, y, z * 1.2, z, P() * 3, 0, TAU); b.stroke(); } };
  }

  Object.assign(BUILD, { ray: rayFish, sun: sunFish, squid: squidFish, cuttle: squidFish, octo: octoFish, crab: crabFish, angler: anglerFish });
  Object.assign(FT.g3, { BUILD, finish, CELL });
})(typeof window !== 'undefined' ? window : globalThis);
