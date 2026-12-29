/* 사진 속 물고기 알아보기: 인터넷도 AI 사용량도 쓰지 않고 이 기기 안에서 한다.
   오려낸 물고기의 몸매, 등·옆·배의 색, 무늬, 눈 자리, 꼬리 끝을 도감 250종과 하나씩 견주어 닮은 순서로 늘어놓는다.
   잡힌 물고기는 지느러미를 접고, 조금 휘고, 불빛 색에 물든다. 그래서
   - 몸매는 도감 그림의 '지느러미까지'와 '몸통만' 두 줄 사이에 들어오면 맞는 것으로 치고, 휜 만큼은 펴서 본다
   - 색은 본 그대로와, 가장 밝은 비늘을 흰빛으로 맞춘 것 둘 다 본다
   - 눈이 어느 쪽에 있는지로 머리와 등을 가린다 */
(function (G) {
  'use strict';
  const FT = G.FT, { min, max, abs, round, exp, sqrt, log } = Math, NX = 24, U = 48, V = 12, W = 192, floor = Math.floor;
  const lin = (v) => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }, LT = Float32Array.from({ length: 256 }, (_, i) => lin(i)), cb = (t) => (t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const lab = (r, g, b) => { const x = cb((.4124 * r + .3576 * g + .1805 * b) / .9505), y = cb(.2126 * r + .7152 * g + .0722 * b), z = cb((.0193 * r + .1192 * g + .9505 * b) / 1.089); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
  const grab = (cv, H, x0, y0, w, h) => { const c = FT.canvas(W, H), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; if (w) g.drawImage(cv, x0, y0, w, h, 0, 0, W, H); else g.drawImage(cv, 0, 0, W, H); return g.getImageData(0, 0, W, H).data; };
  const edge = (d, H) => { const top = [], bot = [], cnt = []; for (let x = 0; x < W; x++) { let a = -1, b = -1, n = 0; for (let y = 0; y < H; y++) if (d[(y * W + x) * 4 + 3] > 110) { if (a < 0) a = y; b = y; n++; } top.push(n > 1 ? a : -1); bot.push(n > 1 ? b + 1 : -1); cnt.push(n); } return { top, bot, cnt }; };
  /* cv: 지느러미까지. inn: 같은 자리의 몸통만(도감 그림에만 있다) */
  function body(cv, inn) {
    const H = max(10, min(300, round(cv.height * W / cv.width))), d = grab(cv, H), O = edge(d, H), x0 = O.top.findIndex((v) => v >= 0), x1 = W - 1 - [...O.top].reverse().findIndex((v) => v >= 0); if (x0 < 0 || x1 - x0 < 40) return null; const L = x1 - x0 + 1, k = 1 / L, di = inn ? grab(inn, H) : d, N = inn ? edge(di, H) : O;
    const col = (E, t, any) => { const x = min(x1, max(x0, round(x0 + t * (L - 1)))); if (E.top[x] >= 0) return [E.top[x], E.bot[x]]; if (any) for (let q = 1; q < 14; q++) for (const s of [x - q, x + q]) if (s >= x0 && s <= x1 && E.top[s] >= 0) return [E.top[s], E.bot[s]]; return null; };
    const pro = (E, any) => Array.from({ length: NX }, (_, i) => { let a = 0, b = 0, n = 0; for (let j = -1; j <= 1; j++) { const q = col(E, (i + .5) / NX + j / NX / 3, any); if (q) { a += q[0]; b += q[1]; n++; } } return n ? [a / n, b / n] : null; });
    const P = pro(O, 1).map((p) => p || [H / 2, H / 2]), Q = pro(N, 0); let ref = 0, n = 0; for (let i = 3; i < 16; i++) { const p = Q[i] || P[i]; ref += p[0] + p[1]; n += 2; } ref /= n; const out = P.flatMap((p) => [(ref - p[0]) * k, (p[1] - ref) * k]), inr = Q.flatMap((q, i) => { const p = P[i], m = (p[0] + p[1]) / 2, z = q || [m, m]; return [(ref - z[0]) * k, (z[1] - ref) * k]; });
    const gapOf = (a, b) => { let s = 0, c = 0; for (let i = 0; i <= 12; i++) { const x = round(x0 + (a + (b - a) * i / 12) * (L - 1)); if (O.top[x] < 0) continue; const e = O.bot[x] - O.top[x]; if (e < 3) continue; s += 1 - O.cnt[x] / e; c++; } return c ? s / c : 0; }, fk = [gapOf(.02, .12), gapOf(.88, .98)];
    /* 몸을 펴서 가로 48칸, 세로 12칸. 빛의 세기 그대로 담는다. 꼬리는 빼고 머리 쪽 80%만 보므로, 머리가 오른쪽인 사진(rev)은 오른쪽 끝에서부터 잰다 */
    const skin = (rev) => { const B = new Float32Array(U * V * 3), S = []; for (let i = 0; i < U; i++) { const t0 = .06 + .74 * (i + .5) / U, t = rev ? 1 - t0 : t0, q = col(N, t, 1) || col(O, t, 1) || [H / 2 - 1, H / 2 + 1], [a, b] = q, hh = max(1, b - a), cx = x0 + t * (L - 1); for (let j = 0; j < V; j++) { const v = .13 + .74 * (j + .5) / V; let r = 0, g = 0, s = 0, c = 0; for (let e = -1; e <= 1; e++) for (let f = -1; f <= 1; f++) { const x = round(cx + e * 1.2), y = round(a + v * hh + f * hh / V * .33 - .5), o = (y * W + x) * 4; if (x < 0 || x >= W || y < 0 || y >= H || di[o + 3] < 110) continue; r += LT[di[o]]; g += LT[di[o + 1]]; s += LT[di[o + 2]]; c++; } const o = (j * U + i) * 3; if (!c) { B[o] = -1; continue; } B[o] = r / c; B[o + 1] = g / c; B[o + 2] = s / c; S.push(o); } }
    if (S.length < 60) return null; const lum = (o) => .2126 * B[o] + .7152 * B[o + 1] + .0722 * B[o + 2]; S.sort((a, b) => lum(a) - lum(b));
    /* 가장 밝은 비늘은 불빛 색을 띤다. 그걸로 불빛을 걷어 낸 색도 함께 */
    const hi = S.slice(floor(S.length * .80), max(floor(S.length * .97), floor(S.length * .80) + 3)), w = [0, 1, 2].map((c) => hi.reduce((s, o) => s + B[o + c], 0) / hi.length + 1e-4), two = [[1, 1, 1], w.map((v) => .6 / v)];
    const mk = (gn) => { const Q2 = new Float32Array(U * V * 3), mean = [0, 0, 0]; for (const o of S) { const q = lab(min(1.2, B[o] * gn[0]), min(1.2, B[o + 1] * gn[1]), min(1.2, B[o + 2] * gn[2])); for (let c = 0; c < 3; c++) { Q2[o + c] = q[c]; mean[c] += q[c] / S.length; } } for (let o = 0; o < B.length; o += 3) if (B[o] < 0) for (let c = 0; c < 3; c++) Q2[o + c] = mean[c]; const clr = []; for (const [a, b] of [[0, 4], [4, 8], [8, 12]]) for (const [m, n2] of [[2, 16], [16, 32], [32, 47]]) { const s = [0, 0, 0]; let q = 0; for (let j = a; j < b; j++) for (let i = m; i < n2; i++) { const o = (j * U + i) * 3; s[0] += Q2[o]; s[1] += Q2[o + 1]; s[2] += Q2[o + 2]; q++; } clr.push(...s.map((v) => v / q)); } return { Q2, clr }; };
    const raw = mk(two[0]), nrm = mk(two[1]), Z = nrm.Q2;
    /* 무늬: 세로줄, 가로줄, 점. 넓은 그늘은 빼고 본다 */
    const D = new Float32Array(U * V); for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) { let s = 0, c = 0; for (let e = -9; e <= 9; e++) for (let f = -2; f <= 2; f++) if (i + e >= 0 && i + e < U && j + f >= 0 && j + f < V) { s += Z[((j + f) * U + i + e) * 3]; c++; } D[j * U + i] = Z[(j * U + i) * 3] - s / c; }
    let vb = 0, hb = 0, al = 0; for (let i = 0; i < U; i++) { let s = 0; for (let j = 1; j < V - 2; j++) s += D[j * U + i]; vb += (s / (V - 3)) ** 2; } for (let j = 0; j < V; j++) { let s = 0; for (let i = 0; i < U; i++) s += D[j * U + i]; hb += (s / U) ** 2; } for (const v of D) al += v * v;
    return { raw: raw.clr, nrm: nrm.clr, pat: [sqrt(vb / U), sqrt(hb / V), sqrt(al / D.length)] }; };
    const sk = skin(0), bk = inn ? sk : skin(1); return sk && bk ? { out, inr, raw: sk.raw, nrm: sk.nrm, pat: sk.pat, back: bk, fk } : null;
  }
  /* 좌우(x), 위아래(y) 뒤집은 사진 */
  const flip = (f, x, y) => { const s = [], k = x ? f.back || f : f, c = (l) => { const o = []; for (let b = 0; b < 3; b++) for (let m = 0; m < 3; m++) { const q = ((y ? 2 - b : b) * 3 + m) * 3; o.push(l[q], l[q + 1], l[q + 2]); } return o; }; for (let i = 0; i < NX; i++) { const q = x ? NX - 1 - i : i; s.push(...(y ? [f.out[q * 2 + 1], f.out[q * 2]] : [f.out[q * 2], f.out[q * 2 + 1]])); } return { out: s, inr: s, raw: c(k.raw), nrm: c(k.nrm), pat: k.pat, fk: x ? [f.fk[1], f.fk[0]] : f.fk, eyes: f.eyes && f.eyes.map((e) => [x ? 1 - e[0] : e[0], y ? 1 - e[1] : e[1], e[2], e[3]]) }; };
  /* 꼬리 끝이 잘렸거나 더 붙은 사진: 길이를 b배로 보고 다시 찍기 */
  const long = (f, b) => { if (b === 1) return f.out; const o = []; for (let i = 0; i < NX; i++) { const x = (i + .5) * b - .5, j = floor(x), e = x - j; for (let s = 0; s < 2; s++) { if (x > NX - .5) { o.push(null); continue; } const a = f.out[max(0, min(NX - 1, j)) * 2 + s], z = f.out[max(0, min(NX - 1, j + 1)) * 2 + s]; o.push((a + (z - a) * e) / b); } } return o; };
  /* 둘레가 얼마나 어긋나나: 가운데 줄은 위아래로 조금 옮기고 기울여 가장 잘 맞는 자리에서 본다 */
  const PX = Array.from({ length: NX }, (_, i) => { const x = (i - 11.5) / 11.5; return [1, x, x * x - .362, x * x * x - .652 * x]; }), PN = [0, 1, 2, 3].map((k) => 1 / PX.reduce((s, p) => s + p[k] * p[k], 0));
  function rim(o, r) {
    const q = [0, 0, 0, 0], a = r.inr, b = r.out, off = new Float64Array(NX); let g0, g1, g2, g3;
    for (let it = 0; it < 7; it++) { g0 = g1 = g2 = g3 = 0; for (let i = 0; i < NX; i++) { const p = PX[i], h = off[i]; let g = 0; for (let s = 0; s < 2; s++) { const u = o[i * 2 + s]; if (u == null) continue; const v = u + (s ? h : -h), A = a[i * 2 + s], B = b[i * 2 + s], z = v < A ? v - A : v > B ? v - B : 0; g += s ? -z : z; } g0 += g; g1 += g * p[1]; g2 += g * p[2]; g3 += g * p[3]; } q[0] += g0 * PN[0] * .75; q[1] += g1 * PN[1] * .75; q[2] += g2 * PN[2] * .75; q[3] += g3 * PN[3] * .6; for (let i = 0; i < NX; i++) { const p = PX[i]; off[i] = q[0] + q[1] * p[1] + q[2] * p[2] + q[3] * p[3]; } }
    let c = 0, n = 0, m = 0; for (let i = 0; i < NX; i++) for (let s = 0; s < 2; s++) { const u = o[i * 2 + s]; if (u == null) continue; const v = u + (s ? off[i] : -off[i]), A = a[i * 2 + s], B = b[i * 2 + s], k = i < 2 || i > 19 ? .55 : 1; c += min(.09, max(0, A - v, v - B)) * k; m += min(abs(v - A), abs(v - B), .06) * k; n += k; }
    return [c / n, m / n, abs(q[1]), abs(q[2]), abs(q[3])];
  }
  /* 색: 아홉 자리의 색이 얼마나 다른가. 불빛은 온몸을 같은 쪽으로 물들이므로, 다 함께 옮겨 간 만큼(붉은 쪽, 노란 쪽)과 자리마다 따로 다른 만큼을 나눠 본다 */
  const tint = (a, b) => { const m = [0, 0, 0]; for (let i = 0; i < 27; i++) m[i % 3] += (a[i] - b[i]) / 9; let c = 0, rab = 0, rl = 0; for (let i = 0; i < 27; i += 3) { const dl = a[i] - b[i] - m[0], da = a[i + 1] - b[i + 1], db = a[i + 2] - b[i + 2]; c += min(45, sqrt(dl * dl * .3 + da * da * 1.5 + db * db)); rab += min(30, sqrt((da - m[1]) ** 2 * 1.5 + (db - m[2]) ** 2)); rl += min(30, abs(dl)); } return [c / 9, abs(m[0]), rab / 9, rl / 9, abs(m[1]), abs(m[2])]; };
  const SAT = (v, k) => 1 - exp(-v / k), LB = [1, 1.08, 1.17, .94], RIM = [1, .22, .04, .03, .05];
  /* 두 물고기가 얼마나 다른지 조목조목: 둘레 다섯, 길이, 지느러미 폭, 색 여섯, 밝기, 무늬 셋, 눈, 꼬리 갈래 */
  function parts(f, r) {
    let s = null, sv = 9; for (const b of LB) { const o = f['L' + b] || (f['L' + b] = long(f, b)), q = rim(o, r), v = q[0] + q[1] * RIM[1] + q[2] * RIM[2] + q[3] * RIM[3] + q[4] * RIM[4] + (b === 1 ? 0 : .0035); if (v < sv) { sv = v; s = q; s.b = b === 1 ? 0 : 1; } } let wide = r.wd; if (wide == null) { wide = 0; for (let i = 0; i < NX * 2; i++) wide += (r.out[i] - r.inr[i]) / NX / 2; r.wd = wide; }
    const [c1, m1, rab, rl, ma, mb] = tint(f.raw, r.raw), [c2] = tint(f.nrm, r.nrm), P = (i, k) => abs(log((f.pat[i] + k) / (r.pat[i] + k))); return [s[0] * 62, s[1] * 62, SAT(s[2], .03), SAT(s[3], .05), SAT(s[4], .02), s.b, wide * 10, rab * .1, rl * .1, SAT(ma, 8), SAT(mb, 12), min(c2, 16) * .085, min(c1, c2 + 8) * .085, SAT(m1, 14), P(0, 1.5), P(1, 1.5), P(2, 2), look1(f.eyes, r), SAT(abs(f.fk[1] - r.fk[1]), .15)];
  }
  /* 조목마다 얼마나 믿을지. 흔들고 휘고 불빛을 바꾼 그림 육백 장으로 맞췄다(dev/eye_fit.js) */
  const WT = [2.55, 0.05, 1.68, 2.82, 0.99, 0.84, 0, 12.26, 6.8, 1.46, 0, 4.97, 2.42, 2.41, 3.37, 4.39, 3.1, 0.99, 3.37], PEN = [0, .8, 1.2, 1.6];
  const far = (f, r, w) => { const p = parts(f, r); let d = 0; w = w || WT; for (let i = 0; i < p.length; i++) d += p[i] * w[i]; return d; };
  /* 눈 찾기: 머리 쪽 양 끝에서 동그란 테두리를 찾는다. 눈동자가 까맣든 불빛에 번쩍이든 상관없이 둘레가 한결같이 밝아지거나 어두워지는 자리.
     → [왼쪽 끝에서의 자리(0~1), 등에서 배까지의 자리(0~1), 크기(몸길이의 몇), 그럴듯한 정도] 여러 개, 정도의 합은 1 */
  const AN = 20, CS = Array.from({ length: AN }, (_, i) => { const a = (i * 7 % AN) / AN * Math.PI * 2; return [Math.cos(a), Math.sin(a)]; }), RS = [.0115, .0145, .018, .0225, .028, .035, .044, .055];
  function eyes(cv) {
    const w = min(520, max(200, cv.width)), h = max(20, min(420, round(cv.height * w / cv.width))), c = FT.canvas(w, h), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(cv, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data, n = w * h, I = new Float32Array(n), A = new Uint8Array(n); for (let i = 0; i < n; i++) { A[i] = d[i * 4 + 3] > 150 ? 1 : 0; I[i] = sqrt(LT[d[i * 4]] * .3 + LT[d[i * 4 + 1]] * .59 + LT[d[i * 4 + 2]] * .11) * 100; }
    const top = new Int16Array(w).fill(-1), bot = new Int16Array(w).fill(-1); for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (A[y * w + x]) { if (top[x] < 0) top[x] = y; bot[x] = y; } let x0 = 0, x1 = w - 1; while (x0 < w && top[x0] < 0) x0++; while (x1 > 0 && top[x1] < 0) x1--; const Ln = x1 - x0 + 1; if (Ln < 80) return [];
    const S = new Float32Array(n); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { let s = 0; for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) s += I[(y + v) * w + x + u]; S[y * w + x] = s / 9; }
    const at = (x, y) => { const X = floor(x), Y = floor(y); if (X < 0 || Y < 0 || X >= w - 1 || Y >= h - 1) return -1; const i = Y * w + X; if (!A[i]) return -1; const u = x - X, v = y - Y; return (S[i] * (1 - u) + S[i + 1] * u) * (1 - v) + (S[i + w] * (1 - u) + S[i + w + 1] * u) * v; }, C = [];
    for (const side of [0, 1]) { const a = side ? x1 - Ln * .22 : x0 + Ln * .02, b = side ? x1 - Ln * .02 : x0 + Ln * .22, st = max(1, Ln / 260);
      for (let x = a; x < b; x += st) { const t = top[round(x)], e = bot[round(x)]; if (t < 0 || e - t < Ln * .03) continue; for (let y = t + (e - t) * .06; y < e - (e - t) * .06; y += st) { const X = min(x - x0, x1 - x) / Ln, Y = min(y - t, e - y) / (e - t), pr = 3.2 * (1 - exp(-.5 * (((X - .092) / .045) ** 2 + ((Y - .27) / .17) ** 2))); let bs = 0, br = 0; for (const q of RS) { const r = q * Ln; if (r < 2.2) continue; let m = 0, v = 0, k = 0, out = 0; for (const [p, z] of CS) { const i = at(x + p * r * .68, y + z * r * .68), o = at(x + p * r * 1.32, y + z * r * 1.32); if (i < 0) { k = 0; break; } if (o < 0) { out++; continue; } const D = max(-34, min(34, o - i)); m += D; v += D * D; k++; if (k === 7 && abs(m) < 14) { k = 0; break; } } if (k < AN * .75 || out > 4) continue; m /= k; v = sqrt(max(0, v / k - m * m)); const sc = abs(m) - v * .85 - 1 - pr * 2; if (sc > bs) { bs = sc; br = q; } } if (bs > 1.2) C.push([x, y, br, bs]); } } }
    C.sort((p, q) => q[3] - p[3]); const O = []; for (const c of C) { if (O.some((o) => (o[0] - c[0]) ** 2 + (o[1] - c[1]) ** 2 < (max(o[2], c[2]) * Ln * 1.1) ** 2)) continue; O.push(c); if (O.length > 7) break; } if (!O.length) return []; const m = O[0][3], z = O.reduce((s, o) => s + exp((o[3] - m) * .3), 0);
    return O.map((o) => [(o[0] - x0) / Ln, (o[1] - top[round(o[0])]) / (bot[round(o[0])] - top[round(o[0])]), o[2], exp((o[3] - m) * .3) / z]);
  }
  const GS = (v) => exp(-.5 * v * v), look1 = (l, r) => { if (!r.e || !l) return 1.2; let s = .035; for (const c of l) s += c[3] * GS((c[0] - r.e[0]) / .035) * GS((c[1] - r.e[1]) / .13) * GS(log(c[2] / r.e[2]) / .45); return -log(s); };
  const feats = (cv, inn) => { const f = body(cv, inn); if (f) f.eyes = eyes(cv); return f; }, four = (f) => [f, flip(f, 1, 0), flip(f, 0, 1), flip(f, 1, 1)];

  /* 도감 그림에서 미리 뽑아 둔 특징(js/eye_ref.js, dev/eye_make.js로 만든다). 한 종이 158칸 */
  let R = null, RL = null; const ref = () => (R = R || new Promise((ok, no) => { const go = () => ok((RL = unpack(FT.EYE))); if (FT.EYE) return go(); const s = document.createElement('script'); s.src = 'js/eye_ref.js'; s.onload = go; s.onerror = () => { R = null; no(new Error('견줄 자료를 못 열었어요')); }; document.head.append(s); }));
  const by = (v) => max(0, min(255, round(v))), KB = 158, pack = (f, e, pop) => [...f.out.map((v) => by((v + .1) * 340)), ...f.inr.map((v) => by((v + .1) * 340)), ...f.raw.map((v, i) => by(i % 3 ? v + 128 : v * 2.5)), ...f.nrm.map((v, i) => by(i % 3 ? v + 128 : v * 2.5)), ...f.pat.map((v) => by(v * 5)), by(f.fk[1] * 250), ...(e ? [by(e[0] * 1000), by(e[1] * 250), by(e[2] * 4000)] : [0, 0, 0]), by((pop + 1.5) * 55)];
  const unpack = (o) => { const b = Uint8Array.from(atob(o.d), (c) => c.charCodeAt(0)), c = (v, j) => (j % 3 ? v - 128 : v / 2.5); return o.id.map((id, i) => { const q = [...b.subarray(i * KB, i * KB + KB)], z = (v) => v / 340 - .1; return { id, out: q.slice(0, 48).map(z), inr: q.slice(48, 96).map(z), raw: q.slice(96, 123).map(c), nrm: q.slice(123, 150).map(c), pat: q.slice(150, 153).map((v) => v / 5), fk: [0, q[153] / 250], e: q[156] ? [q[154] / 1000, q[155] / 250, q[156] / 4000] : null, pop: q[157] / 55 - 1.5 }; }); };
  /* 네 방향 가운데 가장 닮은 쪽: [차이, 몇 번째 방향] */
  const best = (q, r) => { let d = 1e9, k = 0; q.forEach((f, i) => { const v = far(f, r) + PEN[i]; if (v < d) { d = v; k = i; } }); return [d, k]; };
  /* 그 자리, 그 달에 잡히는 물고기인가 */
  const place = (o) => { const a = o.la != null && FT.areaNear && FT.whereOf ? (FT.areaNear(o.la, o.lo) || {}).id : '', m = o.at ? +String(o.at).slice(5, 7) : 0; return (s) => { let v = 0; if (a) { const on = FT.whereOf(s).on[a] || 0; v += on >= .8 ? .6 : on >= .5 ? .4 : on >= .4 ? .2 : on ? 0 : -1.1; } const q = m && FT.season && FT.season(s.id); if (q && q.set) v += q.set.has(m) ? .2 : -.25; return v; }; };
  const rank = (l, T) => { l.sort((a, b) => b.z - a.z); const m = l.length ? l[0].z : 0, all = l.reduce((s, x) => s + exp((x.z - m) / T), 0); l.forEach((x) => { x.p = exp((x.z - m) / T) / all; }); return l; };
  FT.eye = {
    feats, pack, far, flip, ref, parts, eyes, WT, PEN,
    /* 이 어종이라면 어느 쪽으로 뒤집어야 맞는가: [좌우, 위아래, 얼마나 다른가, 다른 어종들과 견주면(1이면 아무 어종이나 고른 것과 같다)]. 견줄 자료를 아직 안 열었으면 null */
    turn(cv, id) { const r = RL && RL.find((x) => x.id === id), f = r && feats(cv); if (!f) return null; const q = four(f), [d, i] = best(q, r), m = RL.filter((_, j) => j % 3 === 0).map((x) => best(q, x)[0]).sort((a, b) => a - b); return [i & 1, i >> 1, d - PEN[i], d / m[m.length >> 1]]; },
    /* 길이(cm)를 알면 그 크기에 어울리는 순서로: 20cm짜리는 60cm쯤 되는 대구보다 20cm쯤 되는 보구치에 가깝다 */
    size(l, len) { return rank(l.map((x) => { const k = len > 0 && x.s.typ > 0 ? log(len / x.s.typ) : 0; return Object.assign({}, x, { z: x.z - .55 * min(2.6, .5 * (k / (k > 0 ? .42 : .6)) ** 2) }); }), .8); },
    /* o.w 바다·민물, o.la·o.lo 잡은 자리, o.at 잡은 때, o.net 그림 인식 모델이 낸 점수(있을 때) → 닮은 순서 */
    async look(cv, o) {
      o = o || {}; const f = cv && feats(cv), l = await ref(); if (!f && !o.net) return []; const q = f && four(f), here = place(o);
      const out = l.map((r) => { const s = FT.sp(r.id); if (!s) return null; const d = q ? best(q, r)[0] : 0; let z = (r.pop - d - (o.w && s.w !== o.w ? 3 : 0) + here(s)) * .55; if (o.net) z = z * .35 + log((o.net[r.id] || 0) + .0005) * 1.25; return { sp: r.id, s, d, z }; }).filter(Boolean); return rank(out, o.net ? 1 : .8);
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);
