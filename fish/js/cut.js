/* 사진에서 물고기만 오려내기. 바깥 도움 없이 기기 안에서 끝난다.
   색 분포(가우시안 혼합) + 최소 절단(min-cut)을 번갈아 돌리고, 가장자리는 원본 해상도에서 다시 다듬는다.
   워커로도, 그냥 스크립트로도 돈다. */
(function (G) {
  'use strict';
  const INF = 1e9;

  /* ───── 최소 절단: 두 나무를 양쪽에서 키우는 방식 ───── */
  function mincut(N, off, tr, cap) {
    const tree = new Uint8Array(N), par = new Int8Array(N).fill(-1), ts = new Int32Array(N), ds = new Int32Array(N), nx = new Int32Array(N).fill(-1), E = 1e-6;
    let qf = -1, ql = -1, time = 0, cur = -1, orp = [], oi = 0;
    const act = (p) => { if (nx[p] === -1) { if (ql >= 0) nx[ql] = p; else qf = p; ql = p; nx[p] = p; } };
    const pop = () => { for (;;) { const p = qf; if (p < 0) return -1; const n = nx[p]; if (n === p) qf = ql = -1; else qf = n; nx[p] = -1; if (par[p] !== -1) return p; } };
    const orphan = (p) => { par[p] = 9; orp.push(p); };
    for (let p = 0; p < N; p++) { if (tr[p] > 0) { tree[p] = 1; par[p] = 8; ds[p] = 1; act(p); } else if (tr[p] < 0) { tree[p] = 2; par[p] = 8; ds[p] = 1; act(p); } }
    for (;;) {
      let p = cur; if (p !== -1) { nx[p] = -1; if (par[p] === -1) p = -1; }
      if (p === -1) { p = pop(); if (p === -1) break; }
      let a = -1, b = -1, e = -1;
      const S = tree[p] === 1;
      for (let d = 0; d < 8; d++) {
        const q = p + off[d], c = S ? cap[p * 8 + d] : cap[q * 8 + (d ^ 1)];
        if (c <= 0) continue;
        if (par[q] === -1) { tree[q] = tree[p]; par[q] = d ^ 1; ts[q] = ts[p]; ds[q] = ds[p] + 1; act(q); }
        else if (tree[q] !== tree[p]) { if (S) { a = p; b = q; e = d; } else { a = q; b = p; e = d ^ 1; } break; }
        else if (ts[q] <= ts[p] && ds[q] > ds[p]) { par[q] = d ^ 1; ts[q] = ts[p]; ds[q] = ds[p] + 1; }
      }
      time++;
      if (a < 0) { cur = -1; continue; }
      nx[p] = p; cur = p;
      /* 흘릴 수 있는 만큼 흘리기 */
      let f = cap[a * 8 + e];
      for (let i = a; ;) { const k = par[i]; if (k === 8) { f = Math.min(f, tr[i]); break; } const j = i + off[k]; f = Math.min(f, cap[j * 8 + (k ^ 1)]); i = j; }
      for (let i = b; ;) { const k = par[i]; if (k === 8) { f = Math.min(f, -tr[i]); break; } f = Math.min(f, cap[i * 8 + k]); i += off[k]; }
      cap[a * 8 + e] -= f; cap[b * 8 + (e ^ 1)] += f; if (cap[a * 8 + e] < E) cap[a * 8 + e] = 0;
      for (let i = a; ;) { const k = par[i]; if (k === 8) { tr[i] -= f; if (tr[i] < E) { tr[i] = 0; orphan(i); } break; } const j = i + off[k]; cap[i * 8 + k] += f; cap[j * 8 + (k ^ 1)] -= f; if (cap[j * 8 + (k ^ 1)] < E) { cap[j * 8 + (k ^ 1)] = 0; orphan(i); } i = j; }
      for (let i = b; ;) { const k = par[i]; if (k === 8) { tr[i] += f; if (tr[i] > -E) { tr[i] = 0; orphan(i); } break; } const j = i + off[k]; cap[j * 8 + (k ^ 1)] += f; cap[i * 8 + k] -= f; if (cap[i * 8 + k] < E) { cap[i * 8 + k] = 0; orphan(i); } i = j; }
      /* 부모를 잃은 점들 다시 붙이기 */
      while (oi < orp.length) {
        const i = orp[oi++], T = tree[i]; let best = -1, dm = INF;
        for (let d = 0; d < 8; d++) {
          const j = i + off[d]; if (tree[j] !== T || par[j] === -1) continue;
          if ((T === 1 ? cap[j * 8 + (d ^ 1)] : cap[i * 8 + d]) <= 0) continue;
          let dd = 0, k = j;
          for (;;) { if (ts[k] === time) { dd += ds[k]; break; } const m = par[k]; dd++; if (m === 8) { ts[k] = time; ds[k] = 1; break; } if (m === 9 || m === -1) { dd = INF; break; } k += off[m]; }
          if (dd < INF) { if (dd < dm) { best = d; dm = dd; } for (k = j; ts[k] !== time; k += off[par[k]]) { ts[k] = time; ds[k] = dd--; } }
        }
        par[i] = best;
        if (best >= 0) { ts[i] = time; ds[i] = dm + 1; continue; }
        for (let d = 0; d < 8; d++) {
          const j = i + off[d], m = par[j]; if (tree[j] !== T || m === -1) continue;
          if ((T === 1 ? cap[j * 8 + (d ^ 1)] : cap[i * 8 + d]) > 0) act(j);
          if (m !== 8 && m !== 9 && j + off[m] === i) orphan(j);
        }
      }
      orp.length = 0; oi = 0;
    }
    const out = new Uint8Array(N); for (let p = 0; p < N; p++) out[p] = tree[p] === 1 && par[p] !== -1 ? 1 : 0; return out;
  }

  /* ───── 색 분포 ───── */
  function gmm(K) {
    const w = new Float64Array(K), mu = new Float64Array(K * 3), iv = new Float64Array(K * 9), dt = new Float64Array(K);
    return {
      learn(px, idx, asg) {
        const n = new Float64Array(K), s = new Float64Array(K * 3), p = new Float64Array(K * 9);
        for (let t = 0; t < idx.length; t++) { const k = asg[t], o = idx[t] * 3; n[k]++; for (let a = 0; a < 3; a++) { s[k * 3 + a] += px[o + a]; for (let b = 0; b < 3; b++) p[k * 9 + a * 3 + b] += px[o + a] * px[o + b]; } }
        for (let k = 0; k < K; k++) {
          w[k] = n[k] / Math.max(1, idx.length); if (n[k] < 3) { w[k] = 0; continue; }
          const c = new Float64Array(9), m = mu.subarray(k * 3, k * 3 + 3); for (let a = 0; a < 3; a++) m[a] = s[k * 3 + a] / n[k];
          for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) c[a * 3 + b] = p[k * 9 + a * 3 + b] / n[k] - m[a] * m[b] + (a === b ? 12 : 0);
          const D = c[0] * (c[4] * c[8] - c[5] * c[7]) - c[1] * (c[3] * c[8] - c[5] * c[6]) + c[2] * (c[3] * c[7] - c[4] * c[6]); dt[k] = Math.max(1e-6, D);
          const v = iv.subarray(k * 9, k * 9 + 9), q = 1 / dt[k];
          v[0] = (c[4] * c[8] - c[5] * c[7]) * q; v[1] = (c[2] * c[7] - c[1] * c[8]) * q; v[2] = (c[1] * c[5] - c[2] * c[4]) * q; v[3] = (c[5] * c[6] - c[3] * c[8]) * q; v[4] = (c[0] * c[8] - c[2] * c[6]) * q; v[5] = (c[2] * c[3] - c[0] * c[5]) * q; v[6] = (c[3] * c[7] - c[4] * c[6]) * q; v[7] = (c[1] * c[6] - c[0] * c[7]) * q; v[8] = (c[0] * c[4] - c[1] * c[3]) * q;
        }
      },
      one(k, r, g, b) { if (!w[k]) return 0; const m = k * 3, v = k * 9, x = r - mu[m], y = g - mu[m + 1], z = b - mu[m + 2]; return w[k] / Math.sqrt(dt[k]) * Math.exp(-.5 * (x * (x * iv[v] + y * iv[v + 3] + z * iv[v + 6]) + y * (x * iv[v + 1] + y * iv[v + 4] + z * iv[v + 7]) + z * (x * iv[v + 2] + y * iv[v + 5] + z * iv[v + 8]))); },
      p(r, g, b) { let s = 0; for (let k = 0; k < K; k++) s += this.one(k, r, g, b); return s; },
      pick(r, g, b) { let j = 0, m = -1; for (let k = 0; k < K; k++) { const q = this.one(k, r, g, b); if (q > m) { m = q; j = k; } } return j; },
    };
  }
  function kmeans(px, idx, K, rnd) {
    const n = idx.length, c = [], asg = new Uint8Array(n), d = new Float64Array(n).fill(1e12), st = Math.max(1, n / 2500 | 0);
    let o = idx[(rnd() * n) | 0] * 3; c.push([px[o], px[o + 1], px[o + 2]]);
    while (c.length < K) { let s = 0; const q = c[c.length - 1]; for (let t = 0; t < n; t += st) { const p = idx[t] * 3, e = (px[p] - q[0]) ** 2 + (px[p + 1] - q[1]) ** 2 + (px[p + 2] - q[2]) ** 2; if (e < d[t]) d[t] = e; s += d[t]; } let r = rnd() * s, t = 0; for (; t < n - st; t += st) { r -= d[t]; if (r <= 0) break; } o = idx[t] * 3; c.push([px[o], px[o + 1], px[o + 2]]); }
    for (let it = 0; it < 7; it++) {
      const s = c.map(() => [0, 0, 0, 0]);
      for (let t = 0; t < n; t++) { if (it < 6 && t % st) continue; const p = idx[t] * 3; let j = 0, m = 1e12; for (let k = 0; k < K; k++) { const q = c[k], e = (px[p] - q[0]) ** 2 + (px[p + 1] - q[1]) ** 2 + (px[p + 2] - q[2]) ** 2; if (e < m) { m = e; j = k; } } asg[t] = j; const g = s[j]; g[0] += px[p]; g[1] += px[p + 1]; g[2] += px[p + 2]; g[3]++; }
      if (it < 6) s.forEach((g, k) => { if (g[3]) c[k] = [g[0] / g[3], g[1] / g[3], g[2] / g[3]]; });
    }
    return asg;
  }

  /* lab: 0 확실한 배경, 1 확실한 물고기, 2 아마 배경, 3 아마 물고기. bias: 물고기일 것 같은 정도 */
  function segment(img, w, h, lab, bias, iters) {
    const n = w * h, px = new Float32Array(n * 3 + 9000); for (let i = 0; i < n; i++) { px[i * 3] = img[i * 4]; px[i * 3 + 1] = img[i * 4 + 1]; px[i * 3 + 2] = img[i * 4 + 2]; }
    let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    let m = new Uint8Array(n); for (let i = 0; i < n; i++) m[i] = lab[i] & 1;
    /* 바깥 색을 어둡게 한 것은 그림자로 친다 */
    const out = []; for (let i = 0; i < n; i++) if (!lab[i]) out.push(i); const dark = []; if (out.length > n * .03) { const st = Math.max(1, Math.floor(out.length / 1400)); for (let t = 0; t < out.length && dark.length < 2900; t += st) { const k = dark.length % 2 ? .52 : .72, a = out[t] * 3, b = (n + dark.length) * 3; px[b] = px[a] * k; px[b + 1] = px[a + 1] * k; px[b + 2] = px[a + 2] * k; dark.push(n + dark.length); } }
    /* 바깥 색으로 잘 설명되는 곳은 일단 배경으로 보고 시작한다 */
    if (out.length > n * .03) {
      const g = gmm(6), S = out.concat(dark); g.learn(px, S, kmeans(px, S, 6, rnd)); const L = [], st = Math.max(1, Math.floor(out.length / 1500)); for (let t = 0; t < out.length; t += st) { const q = out[t] * 3; L.push(g.p(px[q], px[q + 1], px[q + 2])); } L.sort((a, b) => a - b); const T = L[Math.floor(L.length * .07)]; let a = 0, c = 0; const f = m.slice(); for (let i = 0; i < n; i++) if (m[i]) { a++; if (g.p(px[i * 3], px[i * 3 + 1], px[i * 3 + 2]) > T) { f[i] = 0; c++; } }
      const q = lump(f, w, h); if (q.big > a * .012) { m = q.m; if (bias && q.big < a * .22) for (let i = 0; i < n; i++) bias[i] = bias[i] * .35 + (q.near[i] ? .5 : -1.1); } else for (let i = 0; i < n; i++) if (m[i] && bias && bias[i] < .5) m[i] = 0;
    }
    /* 가장자리 힘 */
    const W = w + 2, N = W * (h + 2), off = [1, -1, W, -W, W + 1, -W - 1, W - 1, -W + 1], DX = [1, -1, 0, 0, 1, -1, -1, 1], DY = [0, 0, 1, -1, 1, -1, 1, -1], R = Math.SQRT1_2;
    const dif = (a, b) => (px[a * 3] - px[b * 3]) ** 2 + (px[a * 3 + 1] - px[b * 3 + 1]) ** 2 + (px[a * 3 + 2] - px[b * 3 + 2]) ** 2;
    let s = 0, c = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let d = 0; d < 8; d += 2) { const X = x + DX[d], Y = y + DY[d]; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; s += dif(y * w + x, Y * w + X); c++; }
    const beta = c && s ? c / (2 * s) : 0, gam = 42, base = new Float32Array(N * 8);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let d = 0; d < 8; d++) { const X = x + DX[d], Y = y + DY[d]; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; base[((y + 1) * W + x + 1) * 8 + d] = gam * (d > 3 ? R : 1) * (.02 + .98 * Math.exp(-beta * dif(y * w + x, Y * w + X))); }
    const bg = gmm(5), fg = gmm(5), idx = () => { const A = [], B = []; for (let i = 0; i < n; i++) (m[i] ? B : A).push(i); return [A.concat(dark), B]; };
    let [A, B] = idx(); if (A.length < 20 || B.length < 20) return m; bg.learn(px, A, kmeans(px, A, 5, rnd)); fg.learn(px, B, kmeans(px, B, 5, rnd));
    for (let it = 0; it < iters; it++) {
      const as = (g, I) => { const o = new Uint8Array(I.length); for (let t = 0; t < I.length; t++) { const p = I[t] * 3; o[t] = g.pick(px[p], px[p + 1], px[p + 2]); } return o; };
      if (it) { bg.learn(px, A, as(bg, A)); fg.learn(px, B, as(fg, B)); }
      const tr = new Float32Array(N), cap = base.slice();
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x, q = (y + 1) * W + x + 1;
        if (lab[i] === 0) tr[q] = -9000; else if (lab[i] === 1) tr[q] = 9000;
        else { const p = i * 3, a = -Math.log(bg.p(px[p], px[p + 1], px[p + 2]) + 1e-12), b = -Math.log(fg.p(px[p], px[p + 1], px[p + 2]) + 1e-12); tr[q] = Math.max(-22, Math.min(22, a - b)) + (bias ? bias[i] : 0) || 1e-4; }
      }
      const r = mincut(N, off, tr, cap); let ch = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = r[(y + 1) * W + x + 1], i = y * w + x; if (v !== m[i]) { ch++; m[i] = v; } }
      [A, B] = idx(); if (B.length < 20 || A.length < 20) break; if (it && ch < n * .0012) break;
    }
    return tidy(m, w, h, lab);
  }
  /* 덩어리마다 물고기일 만한 점수(sc)를 매긴다. 크고 가운데에 가까울수록 높고, 네모반듯한 것(카드, 상자)은 물고기로 보지 않는다. C[i][0]은 넓이 */
  function rate(C, m, id, w, h) {
    const n = w * h; C.forEach((q) => { q.x = q.y = q.xx = q.yy = q.xy = 0; q.e = [1e9, -1e9, 1e9, -1e9]; }); for (let i = 0; i < n; i++) if (m[i]) { const q = C[id[i]], x = i % w, y = (i / w) | 0; q.x += x; q.y += y; q.xx += x * x; q.yy += y * y; q.xy += x * y; }
    C.forEach((q) => { const c = q[0]; q.x /= c; q.y /= c; const a = .5 * Math.atan2(2 * (q.xy / c - q.x * q.y), q.xx / c - q.x * q.x - q.yy / c + q.y * q.y); q.c = Math.cos(a); q.s = Math.sin(a); }); for (let i = 0; i < n; i++) if (m[i]) { const q = C[id[i]], x = i % w - q.x, y = ((i / w) | 0) - q.y, u = x * q.c + y * q.s, v = y * q.c - x * q.s, e = q.e; if (u < e[0]) e[0] = u; if (u > e[1]) e[1] = u; if (v < e[2]) e[2] = v; if (v > e[3]) e[3] = v; }
    C.forEach((q) => { const u = q.x / w - .5, v = q.y / h - .5, a = q.e[1] - q.e[0] + 1, b = q.e[3] - q.e[2] + 1; q.box = q[0] > 60 && q[0] / (a * b) > .87 && a / b < 3.2; q.sc = q[0] * (.25 + Math.exp(-7 * (u * u + v * v))) * (q.box ? .1 : 1); });
  }
  /* 흩어진 점을 지운 뒤 큰 덩어리만 남긴다. near: 그 덩어리 가까이 */
  function lump(f, w, h) {
    const n = w * h, s = new Int32Array((w + 1) * (h + 1)); for (let y = 0; y < h; y++) { let r = 0; for (let x = 0; x < w; x++) { r += f[y * w + x]; s[(y + 1) * (w + 1) + x + 1] = s[y * (w + 1) + x + 1] + r; } }
    const sum = (S, x, y, r) => { const x0 = Math.max(0, x - r), y0 = Math.max(0, y - r), x1 = Math.min(w, x + r + 1), y1 = Math.min(h, y + r + 1); return [S[y1 * (w + 1) + x1] - S[y0 * (w + 1) + x1] - S[y1 * (w + 1) + x0] + S[y0 * (w + 1) + x0], (x1 - x0) * (y1 - y0)]; }, m = new Uint8Array(n); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const [c, t] = sum(s, x, y, 2); m[y * w + x] = c > t * .5 ? 1 : 0; }
    const id = new Int32Array(n).fill(-1), st = [], C = []; for (let i = 0; i < n; i++) { if (!m[i] || id[i] >= 0) continue; let c = 0; st.push(i); id[i] = C.length; while (st.length) { const p = st.pop(), x = p % w, y = (p / w) | 0; c++; for (const q of [x ? p - 1 : -1, x < w - 1 ? p + 1 : -1, y ? p - w : -1, y < h - 1 ? p + w : -1]) if (q >= 0 && m[q] && id[q] < 0) { id[q] = C.length; st.push(q); } } C.push([c]); }
    rate(C, m, id, w, h); let top = null; C.forEach((q) => { if (!top || q.sc > top.sc) top = q; }); const big = top ? top[0] : 0; for (let i = 0; i < n; i++) if (m[i] && C[id[i]] !== top && (C[id[i]].box || C[id[i]][0] < big * .3)) m[i] = 0; const S = new Int32Array((w + 1) * (h + 1)), near = new Uint8Array(n), r = Math.max(3, Math.round(w * .02)); for (let y = 0; y < h; y++) { let q = 0; for (let x = 0; x < w; x++) { q += m[y * w + x]; S[(y + 1) * (w + 1) + x + 1] = S[y * (w + 1) + x + 1] + q; } } for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) near[y * w + x] = sum(S, x, y, r)[0] > 0 ? 1 : 0;
    return { m, big, near };
  }
  /* 자잘한 조각은 버리고 구멍은 메운다 */
  function tidy(m, w, h, lab) {
    const n = w * h, id = new Int32Array(n).fill(-1), st = new Int32Array(n);
    const flood = (val) => { const C = []; id.fill(-1); for (let i = 0; i < n; i++) { if (m[i] !== val || id[i] >= 0) continue; let t = 0, c = 0, e = 0, f = 0; st[t++] = i; id[i] = C.length; while (t) { const p = st[--t], x = p % w, y = (p / w) | 0; c++; if (!x || !y || x === w - 1 || y === h - 1) e = 1; if (lab && lab[p] === (val ? 1 : 0)) f = 1; if (x && m[p - 1] === val && id[p - 1] < 0) { id[p - 1] = C.length; st[t++] = p - 1; } if (x < w - 1 && m[p + 1] === val && id[p + 1] < 0) { id[p + 1] = C.length; st[t++] = p + 1; } if (y && m[p - w] === val && id[p - w] < 0) { id[p - w] = C.length; st[t++] = p - w; } if (y < h - 1 && m[p + w] === val && id[p + w] < 0) { id[p + w] = C.length; st[t++] = p + w; } } C.push([c, e, f]); } return C; };
    let C = flood(1), big = 0, main = -1, bs = 0; rate(C, m, id, w, h); C.forEach((q, i) => { const s = q.sc * (q[2] ? 9 : 1); if (s > bs) { bs = s; main = i; big = q[0]; } });
    const gap = Math.max(2, Math.round(Math.max(w, h) * .02)), S = new Int32Array((w + 1) * (h + 1)), by = new Uint8Array(C.length); for (let y = 0; y < h; y++) { let r = 0; for (let x = 0; x < w; x++) { r += m[y * w + x] && id[y * w + x] === main ? 1 : 0; S[(y + 1) * (w + 1) + x + 1] = S[y * (w + 1) + x + 1] + r; } }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!m[i] || by[id[i]]) continue; const x0 = Math.max(0, x - gap), y0 = Math.max(0, y - gap), x1 = Math.min(w, x + gap + 1), y1 = Math.min(h, y + gap + 1); if (S[y1 * (w + 1) + x1] - S[y0 * (w + 1) + x1] - S[y1 * (w + 1) + x0] + S[y0 * (w + 1) + x0] > 0) by[id[i]] = 1; }
    for (let i = 0; i < n; i++) if (m[i] && id[i] !== main && !C[id[i]][2] && (C[id[i]][0] < big * .12 || !by[id[i]])) m[i] = 0;
    C = flood(0); for (let i = 0; i < n; i++) if (!m[i] && !C[id[i]][1] && !C[id[i]][2] && C[id[i]][0] < big * .05) m[i] = 1;
    return m;
  }

  /* 몸 폭(P, 50칸)만 보고 머리가 앞쪽 칸에 있는지. 꼬리는 잘록했다가 다시 벌어진다. 장어처럼 안 벌어지면 굵은 쪽이 머리 */
  function ahead(P) {
    const N = P.length, wide = (f) => { let a = 0, b = 1e9; for (let i = 0; i < 18; i++) { const v = f(i); if (i < 7) a = Math.max(a, v); else b = Math.min(b, v); } return a / Math.max(1, b); }, L = wide((i) => P[i]), Q = wide((i) => P[N - 1 - i]); let e = 0; for (let i = 0; i < 11; i++) e += P[i] - P[N - 1 - i]; return Math.max(L, Q) > 1.15 && Math.abs(L - Q) > .15 ? L < Q : e > 0;
  }

  /* ───── 꼬리 되찾기 ─────
     몸은 밝은데 꼬리지느러미만 바닥과 비슷하면(밤 갑판의 까만 꼬리, 하얀 도마의 투명한 꼬리) 위에서 통째로 떨어져 나간다.
     몸 양 끝 너머를 바로 옆 바닥하고만 견주어, 바닥과 다르면서 부채꼴로 이어진 쪽을 꼬리로 보고 붙인다. no: 사람이 바닥이라고 한 곳 */
  function tail(img, w, h, m, no) {
    const n = w * h, { hypot, sqrt, abs, max, min, exp, round } = Math; let c = 0, mx = 0, my = 0; for (let i = 0; i < n; i++) if (m[i]) { c++; mx += i % w; my += (i / w) | 0; } if (c < 150) return null; mx /= c; my /= c;
    let xx = 0, yy = 0, xy = 0; for (let i = 0; i < n; i++) if (m[i]) { const x = i % w - mx, y = ((i / w) | 0) - my; xx += x * x; yy += y * y; xy += x * y; } { const a = (xx + yy) / 2, b = hypot((xx - yy) / 2, xy); if ((a + b) / max(1, a - b) < 2.6) return null; }
    const an = .5 * Math.atan2(2 * xy, xx - yy), ca = Math.cos(an), sa = Math.sin(an); let t0 = 1e9, t1 = -1e9; const E = []; for (let i = 0; i < n; i++) if (m[i]) { const x = i % w, y = (i / w) | 0, t = (x - mx) * ca + (y - my) * sa; E.push([x, y, t]); if (t < t0) t0 = t; if (t > t1) t1 = t; }
    const M = 50, P = new Float64Array(M), len = t1 - t0; E.forEach((e) => P[min(M - 1, ((e[2] - t0) / len * M) | 0)]++);
    const near = (x, y) => { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const X = x + i, Y = y + j; if (X >= 0 && Y >= 0 && X < w && Y < h && m[Y * w + X]) return true; } return false; };
    const DX = [1, -1, 0, 0, 1, -1, -1, 1], DY = [0, 0, 1, -1, 1, -1, 1, -1];
    /* 한쪽 끝(sgn) 너머 살피기 */
    const look = (sgn) => {
      const W = (k) => P[sgn > 0 ? k : M - 1 - k] * M / len, pos = (e) => (sgn > 0 ? e[2] - t0 : t1 - e[2]) / len; let kp = M - 2, lo = 1e9; for (let k = round(M * .66); k < M - 1; k++) { const v = (W(k - 1) + W(k) * 2 + W(min(M - 1, k + 1))) / 4; if (v < lo) { lo = v; kp = k; } } lo = max(lo, len * .03);
      const up = (kp + .5) / M, cen = (a, b) => { let x = 0, y = 0, q = 0; for (const e of E) { const s = pos(e); if (s >= a && s <= b) { x += e[0]; y += e[1]; q++; } } return q ? [x / q, y / q] : null; }, A = cen(up - .26, up - .14), O = cen(up - .03, up + .03); if (!A || !O) return null;
      let dx = O[0] - A[0], dy = O[1] - A[1]; const r = hypot(dx, dy) || 1; dx /= r; dy /= r; if ((dx * ca + dy * sa) * sgn < .8) { dx = ca * sgn; dy = sa * sgn; }
      const far = len * .40, half = (u) => min(len * .25, lo * .6 + len * .05 + max(0, u) * .75), U = new Float32Array(n).fill(1e6), V = new Float32Array(n), px = new Float32Array(n * 3), S = []; let bx0 = w, bx1 = 0, by0 = h, by1 = 0;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, u = (x - O[0]) * dx + (y - O[1]) * dy, v = (y - O[1]) * dx - (x - O[0]) * dy, a = abs(v), g = half(u); if (u < -len * .04 || u > far + len * .12 || a > g + len * .20) continue; for (let k = 0; k < 3; k++) { let s = 0, q = 0; for (let j = max(0, y - 1); j <= min(h - 1, y + 1); j++) for (let z = max(0, x - 1); z <= min(w - 1, x + 1); z++) { s += sqrt(img[(j * w + z) * 4 + k]); q++; } px[i * 3 + k] = s / q * 16; }
        if (u <= far && a <= g) { U[i] = u; V[i] = v; bx0 = min(bx0, x); bx1 = max(bx1, x); by0 = min(by0, y); by1 = max(by1, y); } else if ((a > g + 1 || u > far) && !m[i] && !near(x, y)) S.push([i, u / len, v / len]); }
      if (S.length < 60 || bx1 <= bx0) return null;
      /* 둘레 바닥 색: 자리마다 밝기가 달라서 비스듬한 면으로 맞추고, 튀는 점은 빼며 세 번 */
      const co = [0, 1, 2].map(() => [0, 0, 0]); let on = S, iv = null; const fit = (k, u, v) => co[k][0] + co[k][1] * u + co[k][2] * v, quad = (v) => v[0] * (v[0] * iv[0] + v[1] * iv[3] + v[2] * iv[6]) + v[1] * (v[0] * iv[1] + v[1] * iv[4] + v[2] * iv[7]) + v[2] * (v[0] * iv[2] + v[1] * iv[5] + v[2] * iv[8]);
      for (let it = 0; it < 4; it++) {
        for (let k = 0; k < 3; k++) { const a = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]; for (const s of on) { const q = [1, s[1], s[2], px[s[0] * 3 + k]]; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) a[i][j] += q[i] * q[j]; } a[1][1] += .02 * on.length; a[2][2] += .02 * on.length; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (j !== i) { const f = a[j][i] / (a[i][i] || 1e-9); for (let z = i; z < 4; z++) a[j][z] -= f * a[i][z]; } co[k] = [0, 1, 2].map((i) => a[i][3] / (a[i][i] || 1e-9)); }
        const C = new Float64Array(9), res = (s) => [0, 1, 2].map((k) => px[s[0] * 3 + k] - fit(k, s[1], s[2])); for (const s of on) { const q = res(s); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) C[i * 3 + j] += q[i] * q[j] / on.length; } for (let i = 0; i < 3; i++) C[i * 4] += 7;
        const D = C[0] * (C[4] * C[8] - C[5] * C[7]) - C[1] * (C[3] * C[8] - C[5] * C[6]) + C[2] * (C[3] * C[7] - C[4] * C[6]), q = 1 / D; iv = [(C[4] * C[8] - C[5] * C[7]) * q, (C[2] * C[7] - C[1] * C[8]) * q, (C[1] * C[5] - C[2] * C[4]) * q, (C[5] * C[6] - C[3] * C[8]) * q, (C[0] * C[8] - C[2] * C[6]) * q, (C[2] * C[3] - C[0] * C[5]) * q, (C[3] * C[7] - C[4] * C[6]) * q, (C[1] * C[6] - C[0] * C[7]) * q, (C[0] * C[4] - C[1] * C[3]) * q];
        if (it < 3) { const z = S.map((s) => quad(res(s))), T = z.slice().sort((a, b) => a - b)[Math.floor(z.length * .86)]; on = S.filter((_, i) => z[i] <= T); }
      }
      /* 부채꼴 안에서 바닥과 다른 정도 → 최소 절단. 바닥보다 어두워지기만 한 곳은 그림자 */
      const bw = bx1 - bx0 + 1, bh = by1 - by0 + 1, G = bw + 2, N = G * (bh + 2), tr = new Float32Array(N), cap = new Float32Array(N * 8), Z = new Float32Array(n), off = [1, -1, G, -G, G + 1, -G - 1, G - 1, -G + 1], dif = (a, b) => (px[a * 3] - px[b * 3]) ** 2 + (px[a * 3 + 1] - px[b * 3 + 1]) ** 2 + (px[a * 3 + 2] - px[b * 3 + 2]) ** 2; let sd = 0, sc = 0;
      for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) { const i = y * w + x; if (U[i] > 1e5) continue; for (const d of [0, 2]) { const X = x + DX[d], Y = y + DY[d]; if (X <= bx1 && Y <= by1 && U[Y * w + X] < 1e5 && !m[i]) { sd += dif(i, Y * w + X); sc++; } } }
      const zed = (i, u, v) => { const b = [0, 1, 2].map((k) => fit(k, u, v)), q = b.map((f, k) => px[i * 3 + k] - f), lb = hypot(...b) || 1, s = (q[0] * b[0] + q[1] * b[1] + q[2] * b[2]) / lb; if (s < 0 && (lb < 215 || sqrt(max(0, q[0] * q[0] + q[1] * q[1] + q[2] * q[2] - s * s)) < -s * .5)) return 0; return quad(q); };
      const zq = S.map((s) => zed(s[0], s[1], s[2])).sort((a, b) => a - b), thr = min(9, max(2.6, zq[Math.floor(zq.length * .9)] * 1.25)); const beta = sc && sd ? sc / (2 * sd) : 0; for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) {
        const i = y * w + x, p = (y - by0 + 1) * G + x - bx0 + 1; for (let d = 0; d < 8; d++) { const X = x + DX[d], Y = y + DY[d]; if (X < bx0 || Y < by0 || X > bx1 || Y > by1) continue; cap[p * 8 + d] = 5 * (d > 3 ? Math.SQRT1_2 : 1) * (.06 + .94 * exp(-beta * dif(i, Y * w + X))); }
        if (m[i]) { tr[p] = 60; continue; } tr[p] = -60; if (U[i] > 1e5 || (no && no[i])) continue; const u = U[i], v = V[i], z = zed(i, u / len, v / len), e = v / half(u); Z[i] = z; tr[p] = min(9, z > thr ? (z - thr) * .55 : (z - thr) / thr * 1.7) - 1.6 * e * e - 2.5 * max(0, (u - len * .30) / (len * .10));
      }
      const R = mincut(N, off, tr, cap), f = new Uint8Array(n), o3 = new Uint8Array(n); for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) { const i = y * w + x; if (!m[i] && U[i] < 1e5 && R[(y - by0 + 1) * G + x - bx0 + 1]) f[i] = 1; }
      /* 몸 둘레에 한두 점 두께로 번진 테는 빼고, 두께가 있는 덩어리만. 그중 몸에 붙은 것 */
      for (let y = by0 + 1; y < by1; y++) for (let x = bx0 + 1; x < bx1; x++) { let q = 1; for (let j = -1; j <= 1 && q; j++) for (let i = -1; i <= 1; i++) if (!f[(y + j) * w + x + i]) { q = 0; break; } if (q) for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) o3[(y + j) * w + x + i] = 1; }
      const add = [], st = [], seen = new Uint8Array(n); for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) { const i = y * w + x; if (m[i] && U[i] < 1e5) { seen[i] = 1; st.push(i); } }
      while (st.length) { const i = st.pop(), x = i % w, y = (i / w) | 0; for (let d = 0; d < 4; d++) { const X = x + DX[d], Y = y + DY[d], j = Y * w + X; if (X < bx0 || Y < by0 || X > bx1 || Y > by1 || seen[j] || m[j] || !o3[j]) continue; seen[j] = 1; add.push(j); st.push(j); } }
      /* 꼬리답게 생겼나: 넓이, 바닥과의 차이, 가운데서 벗어난 정도, 부채꼴 밖으로 끝없이 이어지지는 않는지 */
      let zs = 0, vs = 0, ue = -1e9, open = 0, edge = 0; for (const i of add) { zs += sqrt(Z[i]); vs += V[i]; if (U[i] > ue) ue = U[i]; if (U[i] > far - 1.6 || abs(V[i]) > half(U[i]) - 1.2) open++; } for (const i of add) for (let d = 0; d < 4; d++) { const j = i + DX[d] + DY[d] * w; if (!m[j] && !seen[j]) { edge++; break; } }
      const k = add.length, r2 = { add: k, body: c, z: k ? zs / k : 0, side: k ? vs / k / lo : 0, out: ue / len, wide: lo / len, open: open / max(1, edge), thr, L: add, dir: sgn, x: O[0], y: O[1], dx, dy, len }; r2.ok = k > c * .012 && r2.z > 3.3 && abs(r2.side) < .75 && r2.open < .16 && r2.out > .05; r2.sc = k * r2.z; return r2;
    };
    const a = look(1), b = look(-1), q = !a || !a.ok ? b : !b || !b.ok ? a : a.sc > b.sc ? a : b; if (!q) return a; const L = q.L; delete q.L; if (q.ok) { for (const i of L) m[i] = 1; smooth(m, w, h, L); } return q;
  }
  /* 새로 붙은 곳(L) 언저리의 계단을 둥글게 */
  function smooth(m, w, h, L) {
    const on = new Set(); for (const i of L) { const x = i % w, y = (i / w) | 0; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const X = x + a, Y = y + b; if (X > 1 && Y > 1 && X < w - 2 && Y < h - 2) on.add(Y * w + X); } }
    for (let it = 0; it < 3; it++) { const o = []; for (const i of on) { let s = 0; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) s += m[i + b * w + a] * (3 - Math.abs(a)) * (3 - Math.abs(b)); o.push([i, s > (it ? 40.5 : 50) ? 1 : 0]); } for (const [i, v] of o) m[i] = v; }
  }

  /* 원본 해상도에서 가장자리 다시 다듬기 */  /* 원본 해상도에서 가장자리 다시 다듬기 */
  function boxf(a, w, h, r) {
    const t = new Float32Array(w * h), o = new Float32Array(w * h);
    for (let y = 0; y < h; y++) { let s = 0, c = 0; const q = y * w; for (let x = 0; x < Math.min(r, w); x++) { s += a[q + x]; c++; } for (let x = 0; x < w; x++) { if (x + r < w) { s += a[q + x + r]; c++; } if (x - r - 1 >= 0) { s -= a[q + x - r - 1]; c--; } t[q + x] = s / c; } }
    for (let x = 0; x < w; x++) { let s = 0, c = 0; for (let y = 0; y < Math.min(r, h); y++) { s += t[y * w + x]; c++; } for (let y = 0; y < h; y++) { if (y + r < h) { s += t[(y + r) * w + x]; c++; } if (y - r - 1 >= 0) { s -= t[(y - r - 1) * w + x]; c--; } o[y * w + x] = s / c; } }
    return o;
  }
  /* 가장자리와 비치는 지느러미. 자리마다 바로 안쪽 물고기 색(F)과 바로 바깥 바닥 색(B)을 구해, 그 둘 사이 어디쯤인지로 테두리를 가르고
     묻어 들어온 바닥 색을 걷어 낸다. 바닥이 비쳐 보이는 지느러미는 물속에서도 비치게 둔다. tl: 꼬리 자리(tail이 준 것) */
  function refine(img, w, h, m, mw, mh, sm, tl) {
    const n = w * h, nn = mw * mh, P = new Float32Array(n), I = new Float32Array(n), sx = mw / w, sy = mh / h, rgb = new Uint8ClampedArray(img), min = Math.min, max = Math.max;
    for (let y = 0; y < h; y++) { const v = max(0, min(mh - 1.001, (y + .5) * sy - .5)), j = v | 0, f = v - j; for (let x = 0; x < w; x++) { const u = max(0, min(mw - 1.001, (x + .5) * sx - .5)), i = u | 0, e = u - i, o = j * mw + i; P[y * w + x] = (m[o] * (1 - e) + m[o + 1] * e) * (1 - f) + (m[o + mw] * (1 - e) + m[o + mw + 1] * e) * f; } }
    const mf = Float32Array.from(m), near2 = boxf(mf, mw, mh, 2), in1 = boxf(mf, mw, mh, 1), wt = (fn) => { const a = new Float32Array(nn); for (let i = 0; i < nn; i++) a[i] = fn(i); return a; };
    /* 가까운 곳부터 넓혀 가며 평균 낸 색 */
    const mean = (W, R) => { const o = new Float32Array(nn * 3), q = [0, 1, 2].map((k) => { const a = new Float32Array(nn); for (let i = 0; i < nn; i++) a[i] = W[i] * sm[i * 4 + k]; return a; }); let g = 1; const d = new Float32Array(nn); for (const r of R) { const s = boxf(W, mw, mh, r); for (let i = 0; i < nn; i++) d[i] += s[i] * g; for (let k = 0; k < 3; k++) { const t = boxf(q[k], mw, mh, r); for (let i = 0; i < nn; i++) o[i * 3 + k] += t[i] * g; } g *= .03; } for (let i = 0; i < nn; i++) for (let k = 0; k < 3; k++) o[i * 3 + k] = d[i] > 1e-9 ? o[i * 3 + k] / d[i] : 128; return o; };
    const B = mean(wt((i) => (near2[i] < 1e-5 ? 1 : 0)), [4, 12, 40]), F = mean(wt((i) => (in1[i] > .999 ? 1 : m[i] ? .02 : 0)), [2, 6, 30]);
    /* 지느러미 자리: 몸통에서 얇게 튀어나온 곳과 꼬리자루 너머 */
    let area = 0; for (let i = 0; i < nn; i++) area += m[i]; const rr = max(2, Math.sqrt(area) * .062), dist = (a) => { const d = new Float32Array(nn).fill(1e6), at = (x, y) => (x < 0 || y < 0 || x >= mw || y >= mh ? 0 : d[y * mw + x]); for (let i = 0; i < nn; i++) if (!a[i]) d[i] = 0; for (let y = 0; y < mh; y++) for (let x = 0; x < mw; x++) { const i = y * mw + x; if (d[i]) d[i] = min(d[i], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + 1.414, at(x + 1, y - 1) + 1.414); } for (let y = mh - 1; y >= 0; y--) for (let x = mw - 1; x >= 0; x--) { const i = y * mw + x; if (d[i]) d[i] = min(d[i], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + 1.414, at(x - 1, y + 1) + 1.414); } return d; };
    const D = dist(m), far = dist(wt((i) => (D[i] > rr ? 0 : 1))), fin = wt((i) => (m[i] && far[i] > rr + 1 ? 1 : 0)); if (tl && tl.ok) for (let i = 0; i < nn; i++) if (m[i]) { const u = (i % mw - tl.x) * tl.dx + (((i / mw) | 0) - tl.y) * tl.dy; const q = (u / tl.len + .04) / .14; if (q > 0) fin[i] = max(fin[i], min(1, q)); }
    const Fn = boxf(boxf(fin, mw, mh, 1), mw, mh, 2), body = mean(wt((i) => (m[i] && !fin[i] ? 1 : 0)), [8, 30, 90]);
    /* 등지느러미처럼 몸에 이어진 비치는 살: 어두운 바닥에서, 바로 안쪽 몸은 밝은데 테두리만 바닥색인 곳 */
    const dl = Math.sqrt(area) * .19, core = mean(wt((i) => (D[i] > dl * 1.05 && !fin[i] ? 1 : m[i] && !fin[i] ? .001 : 0)), [7, 20, 70]), rim = wt((i) => { if (!m[i]) return 0; const q = i * 3, l = (B[q] * .3 + B[q + 1] * .59 + B[q + 2] * .11), c = Math.hypot(core[q] - B[q], core[q + 1] - B[q + 1], core[q + 2] - B[q + 2]); return max(0, min(1, (dl - D[i]) / (dl * .45))) * max(0, min(1, (78 - l) / 25)) * max(0, min(1, (c - 65) / 45)); }), Rm = boxf(rim, mw, mh, 1);
    const lie = (A, i) => { let s = 0, l = 60; for (let c = 0; c < 3; c++) { const b = B[i * 3 + c], d = A[i * 3 + c] * .8 - b; s += (sm[i * 4 + c] - b) * d; l += d * d; } return s / l; }, T0 = new Float32Array(nn); let see = 0;
    for (let i = 0; i < nn; i++) if (m[i]) { let t = 1; if (Fn[i] > .01) t = 1 - (1 - max(.6, min(1, lie(body, i)))) * Fn[i]; if (Rm[i] > .01) { const s = lie(core, i); t = min(t, 1 - (1 - max(.6, min(1, s))) * max(0, min(1, (.62 - s) / .3)) * Rm[i]); } T0[i] = 1 - t; if (t < .98) see = 1; }
    const Ta = see ? boxf(T0, mw, mh, 2) : T0, Tm = see ? boxf(mf, mw, mh, 2) : mf, Tr = wt((i) => (Tm[i] > 1e-3 ? Ta[i] / Tm[i] : 0));
    const r = max(3, Math.round(1.6 / sx)), near = boxf(P, w, h, r * 3), at = (A, x, y, o) => { const u = max(0, min(mw - 1.001, (x + .5) * sx - .5)), v = max(0, min(mh - 1.001, (y + .5) * sy - .5)), i = u | 0, j = v | 0, e = u - i, f = v - j, q = (j * mw + i) * 3, a = (1 - e) * (1 - f), b = e * (1 - f), c = (1 - e) * f, d = e * f, z = mw * 3; o[0] = A[q] * a + A[q + 3] * b + A[q + z] * c + A[q + z + 3] * d; o[1] = A[q + 1] * a + A[q + 4] * b + A[q + z + 1] * c + A[q + z + 4] * d; o[2] = A[q + 2] * a + A[q + 5] * b + A[q + z + 2] * c + A[q + z + 5] * d; return o; }, at1 = (A, x, y) => { const u = max(0, min(mw - 1.001, (x + .5) * sx - .5)), v = max(0, min(mh - 1.001, (y + .5) * sy - .5)), i = u | 0, j = v | 0, e = u - i, f = v - j, q = j * mw + i; return (A[q] * (1 - e) + A[q + 1] * e) * (1 - f) + (A[q + mw] * (1 - e) + A[q + mw + 1] * e) * f; }, f3 = [0, 0, 0], b3 = [0, 0, 0];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (near[i] < .002 || near[i] > .998) { I[i] = P[i] > .5 ? 1 : 0; continue; } at(F, x, y, f3); at(B, x, y, b3); const o = i * 4, d0 = f3[0] - b3[0], d1 = f3[1] - b3[1], d2 = f3[2] - b3[2]; I[i] = max(-.3, min(1.3, ((img[o] - b3[0]) * d0 + (img[o + 1] - b3[1]) * d1 + (img[o + 2] - b3[2]) * d2) / (d0 * d0 + d1 * d1 + d2 * d2 + 90))); }
    const mul = (a, b) => { const o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = a[i] * b[i]; return o; };
    const mI = boxf(I, w, h, r), mP = boxf(P, w, h, r), cIP = boxf(mul(I, P), w, h, r), cII = boxf(mul(I, I), w, h, r), a = new Float32Array(n), b = new Float32Array(n);
    for (let i = 0; i < n; i++) { const v = cII[i] - mI[i] * mI[i]; a[i] = (cIP[i] - mI[i] * mP[i]) / (v + .016); b[i] = mP[i] - a[i] * mI[i]; }
    const mA = boxf(a, w, h, r), mB = boxf(b, w, h, r), out = new Uint8ClampedArray(n);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, o = i * 4, g = mA[i] * I[i] + mB[i]; let q = (g * .7 + P[i] * .3 - .38) / .42; q = q < 0 ? 0 : q > 1 ? 1 : q; if (near[i] > .995) q = 1; if (near[i] < .004) q = 0; q = q * q * (3 - 2 * q); if (!q) continue;
      const v = max(0, min(mh - 1, (y * sy) | 0)) * mw + max(0, min(mw - 1, (x * sx) | 0)), t = see && Tr[v] ? 1 - at1(Tr, x, y) : 1, ed = near[i] < .995; if (!ed && t > .985) { out[i] = 255; continue; } at(B, x, y, b3);
      /* 테두리: 섞인 바닥 색 빼기 */
      if (ed) { const e = max(0, min(1, g)); if (e < .97) { at(F, x, y, f3); const k = min(1, (1 - e) * 1.6); for (let c = 0; c < 3; c++) rgb[o + c] = img[o + c] + (f3[c] - img[o + c]) * k; } }
      /* 비치는 지느러미: 바닥 색과 몸 색 사이에 있는 만큼만 불투명 */
      if (t < .985) { for (let c = 0; c < 3; c++) rgb[o + c] = (rgb[o + c] - (1 - t) * b3[c]) / t; q *= t; }
      out[i] = q * 255;
    }
    return { alpha: out, rgb };
  }

  /* 한 번에: 작은 그림에서 가르고  /* 한 번에: 작은 그림에서 가르고, 큰 그림에서 다듬는다 */
  function run(o) {
    const { small, sw, sh, big, bw, bh, box, lasso, fg, bg } = o, lab = new Uint8Array(sw * sh), bias = new Float32Array(sw * sh);
    if (lasso) {
      const P = lasso.map(([x, y]) => [x * sw, y * sh]), n = P.length;
      for (let y = 0; y < sh; y++) { const xs = []; for (let i = 0; i < n; i++) { const [x0, y0] = P[i], [x1, y1] = P[(i + 1) % n], Y = y + .5; if ((y0 <= Y) !== (y1 <= Y)) xs.push(x0 + (Y - y0) / (y1 - y0) * (x1 - x0)); } xs.sort((a, b) => a - b); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.max(0, Math.ceil(xs[k] - .5)); x < Math.min(sw, xs[k + 1] - .5); x++) lab[y * sw + x] = 3; }
    }
    const bx = box || (lasso ? [Math.min(...lasso.map((p) => p[0])), Math.min(...lasso.map((p) => p[1])), Math.max(...lasso.map((p) => p[0])), Math.max(...lasso.map((p) => p[1]))] : [.04, .04, .96, .96]);
    const x0 = bx[0] * sw, y0 = bx[1] * sh, x1 = bx[2] * sw, y1 = bx[3] * sh, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = Math.max(2, (x1 - x0) / 2), ry = Math.max(2, (y1 - y0) / 2), ex = rx * .14 + 1, ey = ry * .16 + 1;
    for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) { const i = y * sw + x, inb = x >= x0 - 1 && x <= x1 && y >= y0 - 1 && y <= y1; if (!lasso) { if (inb) lab[i] = 3; else if (box && x >= x0 - ex && x <= x1 + ex && y >= y0 - ey && y <= y1 + ey) lab[i] = 2; } const u = (x + .5 - cx) / rx, v = (y + .5 - cy) / ry, q = u * u * .8 + v * v; bias[i] = lasso ? 2.4 * (.7 - q) : 3 * (.62 - q); }
    const paint = (S, v) => (S || []).forEach(([x, y, r]) => { const X = x * sw, Y = y * sh, q = Math.max(.8, r * sw); for (let j = Math.max(0, Math.floor(Y - q)); j <= Math.min(sh - 1, Y + q); j++) for (let i = Math.max(0, Math.floor(X - q)); i <= Math.min(sw - 1, X + q); i++) if ((i + .5 - X) ** 2 + (j + .5 - Y) ** 2 <= q * q) lab[j * sw + i] = v; });
    paint(fg, 1); paint(bg, 0);
    const m = segment(small, sw, sh, lab, bias, 5), no = new Uint8Array(sw * sh); if (lasso) for (let i = 0; i < no.length; i++) no[i] = lab[i] ? 0 : 1; if (bg && bg.length) { const k = lab.slice(); lab.fill(9); paint(bg, 0); for (let i = 0; i < no.length; i++) if (!lab[i]) no[i] = 1; lab.set(k); } const tl = o.notail ? null : tail(small, sw, sh, m, no); let c = 0; for (let i = 0; i < m.length; i++) c += m[i];
    const r = refine(big, bw, bh, m, sw, sh, small, tl); return { alpha: r.alpha, rgb: r.rgb, part: c / m.length, tail: tl };
  }

  if (typeof document === 'undefined' && typeof importScripts === 'function') { G.onmessage = (e) => { try { const r = run(e.data); G.postMessage({ id: e.data.id, alpha: r.alpha, rgb: r.rgb, part: r.part, tail: r.tail }, [r.alpha.buffer, r.rgb.buffer]); } catch (x) { G.postMessage({ id: e.data.id, err: String(x && x.message) }); } }; return; }

  const FT = (G.FT = G.FT || {});
  FT.cutCore = { mincut, segment, refine, run };
  if (typeof document === 'undefined') return;
  let wk = null, bad = false, seq = 0; const wait = new Map();
  const src = document.currentScript && document.currentScript.src;
  function call(o) {
    if (!bad && !wk) { try { wk = new Worker(src); wk.onmessage = (e) => { const f = wait.get(e.data.id); wait.delete(e.data.id); if (f) e.data.err ? f[1](new Error(e.data.err)) : f[0](e.data); }; wk.onerror = () => { bad = true; wk = null; wait.forEach((f) => f[2]()); wait.clear(); }; } catch (e) { bad = true; } }
    const here = () => new Promise((ok) => setTimeout(() => ok(run(o)), 30));
    if (bad) return here();
    o.id = ++seq; return new Promise((ok, no) => { wait.set(o.id, [ok, no, () => here().then(ok, no)]); wk.postMessage(o); });
  }
  const grab = (src2, w, h) => { const c = FT.canvas(w, h), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(src2, 0, 0, w, h); return g.getImageData(0, 0, w, h); };

  /* pic: 그릴 수 있는 그림. o: {box, lasso, fg, bg} (모두 0~1 좌표). 결과: 알파가 든 캔버스 */
  FT.cutMask = async function (pic, o) {
    const W = pic.width, H = pic.height, k = Math.min(1, 1100 / Math.max(W, H)), bw = Math.round(W * k), bh = Math.round(H * k), s = Math.min(1, 250 / Math.max(W, H)), sw = Math.max(16, Math.round(W * s)), sh = Math.max(16, Math.round(H * s));
    const b = grab(pic, bw, bh), t = grab(pic, sw, sh), r = await call({ small: t.data, sw, sh, big: b.data, bw, bh, box: o.box, lasso: o.lasso, fg: o.fg, bg: o.bg, notail: o.notail });
    const c = FT.canvas(bw, bh), g = c.getContext('2d', { willReadFrequently: true }), im = g.createImageData(bw, bh); im.data.set(r.rgb); for (let i = 0; i < r.alpha.length; i++) im.data[i * 4 + 3] = r.alpha[i]; g.putImageData(im, 0, 0);
    return { c, part: r.part, tail: r.tail };
  };

  /* 몸 가운데 줄과 머리 꼭대기 위치 */
  const mark = (c) => { const W = c.width, H = c.height, q = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H).data; let s = 0, m = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x += 2) if (q[(y * W + x) * 4 + 3] > 127) { s += y; m++; } const mid = m ? s / m / H : .5, X = Math.round(W * .1); let hy = 0; while (hy < H && q[(hy * W + X) * 4 + 3] < 120) hy++; c.midY = mid; c.headY = (mid * H - hy) / W; return c; };

  /* 오려낸 그림을 옆으로 눕히고, 머리는 왼쪽·배는 아래로 */
  FT.cutPose = function (cut, o) {
    o = o || {}; const w = cut.width, h = cut.height, d = cut.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
    let n = 0, mx = 0, my = 0; for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) { const a = d[(y * w + x) * 4 + 3] / 255; if (a > .5) { n++; mx += x; my += y; } } if (n < 40) return null; mx /= n; my /= n;
    let xx = 0, yy = 0, xy = 0; for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (d[(y * w + x) * 4 + 3] > 127) { const u = x - mx, v = y - my; xx += u * u; yy += v * v; xy += u * v; }
    let an = .5 * Math.atan2(2 * xy, xx - yy); const long = Math.sqrt((xx + yy) / 2 + Math.hypot((xx - yy) / 2, xy)) / Math.sqrt(Math.max(1, (xx + yy) / 2 - Math.hypot((xx - yy) / 2, xy)));
    if (long < 1.18 || o.keep || o.asis) an = 0; const ca = Math.cos(-an), sa = Math.sin(-an);
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const row = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 40) { const u = (x - mx) * ca - (y - my) * sa, v = (x - mx) * sa + (y - my) * ca; if (u < x0) x0 = u; if (u > x1) x1 = u; if (v < y0) y0 = v; if (v > y1) y1 = v; }
    const dir = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[o.head]; let left;
    if (o.asis) left = true; else if (dir) left = dir[0] * ca - dir[1] * sa < 0;
    else {
      /* 꼬리는 잘록했다가 다시 벌어진다. 그런 쪽의 반대가 머리. 장어처럼 안 벌어지면 굵은 쪽이 머리 */
      const N = 50, P = new Float64Array(N); for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (d[(y * w + x) * 4 + 3] > 127) P[Math.max(0, Math.min(N - 1, Math.floor(((x - mx) * ca - (y - my) * sa - x0) / (x1 - x0) * N)))]++;
      left = ahead(P);
    }
    let up = [0, 0], dn = [0, 0]; for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) { const q = (y * w + x) * 4; if (d[q + 3] < 200) continue; const v = (x - mx) * sa + (y - my) * ca, l = d[q] * .3 + d[q + 1] * .59 + d[q + 2] * .11, g = v < 0 ? up : dn; g[0] += l; g[1]++; }
    let turn = false; if (!o.flat && !o.asis && Math.abs(an) > .9 && up[1] && dn[1]) turn = up[0] / up[1] > dn[0] / dn[1] + 14; if (o.flipY) turn = !turn; if (o.flipX) left = !left;
    const bw = x1 - x0 + 4, bh = y1 - y0 + 4, k = Math.min(1, 760 / bw, 620 / bh), W = Math.max(8, Math.round(bw * k)), H = Math.max(8, Math.round(bh * k)), c = FT.canvas(W, H), g = c.getContext('2d', { willReadFrequently: true });
    g.imageSmoothingQuality = 'high'; g.translate(left ? 0 : W, turn ? H : 0); g.scale(left ? k : -k, turn ? -k : k); g.translate(-x0 + 2, -y0 + 2); g.rotate(-an); g.translate(-mx, -my); g.drawImage(cut, 0, 0);
    c.long = long; c.where = (X, Y) => { const u = (X - mx) * ca - (Y - my) * sa - x0 + 2, v = (X - mx) * sa + (Y - my) * ca - y0 + 2; return [left ? u * k : W - u * k, turn ? H - v * k : v * k]; }; return mark(c);
  };

  /* 등뼈 줄: 몸 안을 지나는 가장 두꺼운 길을 머리(왼쪽)에서 꼬리까지 64점으로 찍는다. 둥근 것(길이가 두께의 두 배도 안 되는 것)은 null */
  const NS = 64, hyp = Math.hypot, dirAt = (l, i) => { const n = l.length, p = l[Math.max(0, i - 2)], q = l[Math.min(n - 1, i + 2)], r = hyp(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / r, (q[1] - p[1]) / r]; }, grow = (l, m) => { const p = dirAt(l, 0), q = dirAt(l, l.length - 1), z = l[l.length - 1]; return [[l[0][0] - p[0] * m, l[0][1] - p[1] * m], ...l, [z[0] + q[0] * m, z[1] + q[1] * m]]; };
  /* 같은 간격으로 다시 찍기, 몸 두께만큼 부드럽게 하기 */
  const even = (l) => { const s = [0]; for (let i = 1; i < l.length; i++) s.push(s[i - 1] + hyp(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1])); const T = s[s.length - 1], o = []; let j = 0; for (let i = 0; i < NS; i++) { const t = T * i / (NS - 1); while (j < l.length - 2 && s[j + 1] < t) j++; const e = Math.max(1e-6, s[j + 1] - s[j]), q = Math.min(1, (t - s[j]) / e); o.push([l[j][0] + (l[j + 1][0] - l[j][0]) * q, l[j][1] + (l[j + 1][1] - l[j][1]) * q]); } o.len = T; return o; };
  const soft = (l, wt, sg) => { const N = NS, o = []; for (let i = 0; i < N; i++) { let x = 0, y = 0, c = 0; for (let j = -N; j < N * 2; j++) { const g = Math.exp(-.5 * ((j - i) / sg) ** 2); if (g < .002) continue; let q, m; if (j < 0) { const z = Math.min(N - 1, -j); q = [2 * l[0][0] - l[z][0], 2 * l[0][1] - l[z][1]]; m = wt[z]; } else if (j >= N) { const z = Math.max(0, 2 * N - 2 - j); q = [2 * l[N - 1][0] - l[z][0], 2 * l[N - 1][1] - l[z][1]]; m = wt[z]; } else { q = l[j]; m = wt[j]; } x += q[0] * g * m; y += q[1] * g * m; c += g * m; } o.push([x / c, y / c]); } return o; };
  FT.spine = function (src) {
    const W = src.width, H = src.height, k = Math.min(1, 160 / Math.max(W, H)), w = Math.max(8, Math.round(W * k)), h = Math.max(8, Math.round(H * k)), n = w * h, a = grab(src, w, h).data, D = new Float32Array(n), at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : D[y * w + x]);
    let area = 0, mx = 0, top = 0; for (let i = 0; i < n; i++) if (a[i * 4 + 3] > 127) { D[i] = 1e6; area++; } if (area < 150) return null;
    /* 가장자리에서 떨어진 거리 */
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (D[i]) D[i] = Math.min(D[i], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + 1.414, at(x + 1, y - 1) + 1.414); }
    for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const i = y * w + x; if (D[i]) { D[i] = Math.min(D[i], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + 1.414, at(x - 1, y + 1) + 1.414); if (D[i] > mx) { mx = D[i]; top = i; } } }
    /* 몸 안으로만 걷는 가장 짧은 길. thick이면 두꺼운 가운데로 붙어 다닌다 */
    const go = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
    const walk = (s, thick) => {
      const d = new Float32Array(n).fill(1e9), p = new Int32Array(n).fill(-1), Q = [s], done = new Uint8Array(n); let far = s; d[s] = 0;
      const up = (i) => { while (i) { const j = (i - 1) >> 1; if (d[Q[j]] <= d[Q[i]]) break; [Q[i], Q[j]] = [Q[j], Q[i]]; i = j; } }, down = () => { let i = 0; for (;;) { let j = i * 2 + 1; if (j >= Q.length) break; if (j + 1 < Q.length && d[Q[j + 1]] < d[Q[j]]) j++; if (d[Q[i]] <= d[Q[j]]) break; [Q[i], Q[j]] = [Q[j], Q[i]]; i = j; } };
      while (Q.length) { const c = Q[0], z = Q.pop(); if (Q.length) { Q[0] = z; down(); } if (done[c]) continue; done[c] = 1; if (d[c] > d[far]) far = c; const x = c % w, y = (c / w) | 0; for (const [u, v, l] of go) { const X = x + u, Y = y + v, i = Y * w + X; if (X < 0 || Y < 0 || X >= w || Y >= h || !D[i] || done[i]) continue; const e = d[c] + l * (thick ? 1 / Math.pow(.05 + D[i] / mx, 1.6) : 1); if (e < d[i]) { d[i] = e; p[i] = c; Q.push(i); up(Q.length - 1); } } }
      return { p, far, d };
    };
    let A = walk(top).far, B = walk(A).far; if (A % w > B % w) [A, B] = [B, A]; const G0 = walk(A), R1 = walk(A, 1), P = []; for (let i = B; i >= 0; i = R1.p[i]) P.unshift(i); if (P.length < 12) return null;
    /* 머리에서 몸속으로 잰 거리마다 몸의 폭을 센다. 뒤쪽에서 잘록해졌다가 다시 벌어지는 자리가 꼬리자루 */
    const M = 48, dm = G0.d[G0.far], cn = new Float32Array(M); for (let i = 0; i < n; i++) if (D[i] && G0.d[i] < 1e8) cn[Math.min(M - 1, Math.floor(G0.d[i] / dm * M))]++; const sm = cn.map((_, i) => ((cn[i - 1] || cn[i]) + cn[i] * 2 + (cn[i + 1] || cn[i])) / 4); let pb = -1, lo = 1e9; for (let i = Math.round(M * .6); i < M - 3; i++) if (sm[i] < lo) { lo = sm[i]; pb = i; } let hi = 0; for (let i = pb + 1; i < M; i++) hi = Math.max(hi, sm[i]);
    const xy = (i) => [i % w, (i / w) | 0], thin = mx * .2; let a0 = 0, b0 = P.length - 1; while (a0 < P.length * .25 && D[P[a0]] < thin) a0++; while (b0 > P.length * .75 && D[P[b0]] < thin) b0--;
    let l = P.slice(a0, b0 + 1), tail = 0; const N = NS;
    if (hi > lo * 1.22) {
      const dp = (pb + .5) / M * dm, q = l.filter((i) => G0.d[i] <= dp), e = xy(q[q.length - 1] || A); let x = 0, y = 0, c = 0; for (let i = 0; i < n; i++) if (D[i] && G0.d[i] < 1e8 && G0.d[i] > dp + 1) { x += i % w; y += (i / w) | 0; c++; }
      if (q.length > 8 && c > 6) { const u = [x / c - e[0], y / c - e[1]], r = hyp(...u) || 1; u[0] /= r; u[1] /= r; let far = 0; for (let i = 0; i < n; i++) if (D[i] && G0.d[i] < 1e8 && G0.d[i] > dp) far = Math.max(far, (i % w - e[0]) * u[0] + (((i / w) | 0) - e[1]) * u[1]); l = q.map(xy); tail = far; for (let t = 1; t <= far; t++) l.push([e[0] + u[0] * t, e[1] + u[1] * t]); }
    }
    if (!tail) l = l.map(xy); let C = even(grow(l, 0)); const hd = Math.min(thin, D[P[a0]] || 1); { const t = dirAt(C, 0); C = even([[C[0][0] - t[0] * hd, C[0][1] - t[1] * hd], ...C]); } if (C.len / (2 * mx) < 1.9) return null;
    const R = Math.ceil(mx * 1.5), sg = (q) => Math.max(2, q * mx / C.len * N); let nk = N; const mark2 = () => { nk = tail ? Math.round((1 - tail / C.len) * (N - 1)) : N; }; mark2(); C = even(soft(C, new Array(N).fill(1), sg(.8)));
    for (let it = 0; it < 3; it++) {
      const O = [], wt = []; mark2();
      C.forEach((c, i) => { if (i >= nk) { O.push(c); wt.push(.8); return; } const t = dirAt(C, i), m = [-t[1], t[0]]; let best = 0, bo = 0; for (let v = -R; v <= R; v += .5) { const q = at(Math.round(c[0] + m[0] * v), Math.round(c[1] + m[1] * v)); if (q > best) { best = q; bo = v; } } O.push([c[0] + m[0] * bo, c[1] + m[1] * bo]); wt.push(.1 + best / mx); });
      C = even(soft(O, wt, sg(it < 2 ? .9 : .7)));
    }
    /* 등뼈에서 가장 멀리 나간 지느러미까지의 거리 */
    let out = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (D[y * w + x]) { let m = 1e9; for (let i = 0; i < N; i += 2) { const u = (C[i][0] - x) ** 2 + (C[i][1] - y) ** 2; if (u < m) m = u; } if (m > out) out = m; }
    return { C: C.map(([x, y]) => [(x + .5) / k - .5, (y + .5) / k - .5]), len: C.len / k, mx: mx / k, out: Math.sqrt(out) / k + 3, area: area / k / k };
  };
  /* 도감 모형의 등뼈 줄. 참돔처럼 원래 등이 높은 물고기를 휜 걸로 잘못 보지 않게 기준으로 쓴다 */
  const SPN = new Map(); FT.spineOf = function (s) {
    if (!s || !FT.shot3 || /^(ray|octo|crab)$/.test((s.art && s.art.k) || '')) return null; if (SPN.has(s.id)) return SPN.get(s.id); let r = null;
    try { const W = 480, H = 300, o = { pad: .06, W: 512, amp: 0, bend: 0 }; if ((s.art && s.art.k) !== 'flat') o.yaw = o.pitch = 0; const q = FT.shot3(s, W, H, o); if (q) { const c = FT.canvas(W, H); c.getContext('2d', { willReadFrequently: true }).drawImage(q.c, 0, 0, W, H, 0, 0, W, H); r = FT.spine(c); } } catch (e) { r = null; } SPN.set(s.id, r); return r;
  };

  /* 휘어지거나 기울어진 물고기 펴기. ref는 그 어종 모형의 등뼈 줄(FT.spineOf). 사진의 등뼈 줄이 모형의 줄과 겹치게 다시 그린다. 이미 곧으면 null */
  FT.cutFlat = function (src, ref) {
    const S = ref && FT.spine(src); if (!S) return null; const N = NS, A = S.C, q = S.len / ref.len, B = ref.C.map((p) => [p[0] * q, p[1] * q]), mid = (l) => l.reduce((m, p) => [m[0] + p[0] / N, m[1] + p[1] / N], [0, 0]), a0 = mid(A), b0 = mid(B);
    /* 모형 줄을 돌리고 옮겨 사진에 가장 잘 포갠다. 그러고도 남는 어긋남이 휜 정도다 */
    let c0 = 0, s0 = 0; A.forEach((p, i) => { const u = B[i][0] - b0[0], v = B[i][1] - b0[1], x = p[0] - a0[0], y = p[1] - a0[1]; c0 += u * x + v * y; s0 += u * y - v * x; }); const tilt = Math.atan2(s0, c0), ca = Math.cos(tilt), sa = Math.sin(tilt); let bend = 0; A.forEach((p, i) => { const u = B[i][0] - b0[0], v = B[i][1] - b0[1], x = p[0] - a0[0] - (u * ca - v * sa), y = p[1] - a0[1] - (u * sa + v * ca), t = dirAt(A, i); bend = Math.max(bend, Math.abs(x * -t[1] + y * t[0]) / S.len); });
    if (bend < .014 && Math.abs(tilt) < .03) return null; const m = S.mx * 1.7, A2 = grow(A, m), B2 = grow(B, m), n = A2.length, an = (l) => { const o = l.map((_, i) => { const t = dirAt(l, i); return Math.atan2(t[1], t[0]); }); for (let i = 1; i < o.length; i++) { while (o[i] - o[i - 1] > Math.PI) o[i] -= 2 * Math.PI; while (o[i] - o[i - 1] < -Math.PI) o[i] += 2 * Math.PI; } return o; }, ta = an(A2), tb = an(B2), dt = ta.map((v, i) => v - tb[i]);
    /* 안쪽이 접힐 만큼 급하게 꺾였으면 건드리지 않는다 */
    for (let i = 2; i < n - 2; i++) if (Math.abs(dt[i + 1] - dt[i - 1]) / (2 * S.len / (N - 1)) * S.mx > .9) return null;
    const W = src.width, H = src.height, sd = grab(src, W, H).data, bx = B2.map((p) => p[0]), by = B2.map((p) => p[1]), X0 = bx[0], X1 = bx[n - 1], Y0 = Math.min(...by) - S.out, Y1 = Math.max(...by) + S.out, z = Math.min(1, 900 / (X1 - X0)), oW = Math.round((X1 - X0) * z), oH = Math.round((Y1 - Y0) * z), c = FT.canvas(oW, oH), g = c.getContext('2d', { willReadFrequently: true }), im = g.createImageData(oW, oH), out = im.data; let j = 0, x0 = oW, x1 = 0, y0 = oH, y1 = 0, big = 0;
    for (let u = 0; u < oW; u++) {
      const X = X0 + (u + .5) / z; while (j < n - 2 && bx[j + 1] < X) j++; const e = Math.min(1, Math.max(0, (X - bx[j]) / Math.max(1e-6, bx[j + 1] - bx[j]))), yb = by[j] + (by[j + 1] - by[j]) * e, px = A2[j][0] + (A2[j + 1][0] - A2[j][0]) * e, py = A2[j][1] + (A2[j + 1][1] - A2[j][1]) * e, d = dt[j] + (dt[j + 1] - dt[j]) * e, sn = Math.sin(d), cs = Math.cos(d);
      for (let v = 0; v < oH; v++) {
        const y = Y0 + (v + .5) / z - yb, x2 = px - sn * y, y2 = py + cs * y, XX = Math.floor(x2), YY = Math.floor(y2); if (XX < -1 || YY < -1 || XX >= W || YY >= H) continue; const fx = x2 - XX, fy = y2 - YY; let R0 = 0, G0 = 0, B0 = 0, A0 = 0;
        for (let i = 0; i < 4; i++) { const xx = XX + (i & 1), yy = YY + (i >> 1); if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; const o = (yy * W + xx) * 4, w = (i & 1 ? fx : 1 - fx) * (i >> 1 ? fy : 1 - fy) * sd[o + 3]; R0 += sd[o] * w; G0 += sd[o + 1] * w; B0 += sd[o + 2] * w; A0 += w; }
        if (A0 < 1) continue; const o = (v * oW + u) * 4; out[o] = R0 / A0; out[o + 1] = G0 / A0; out[o + 2] = B0 / A0; out[o + 3] = A0; if (A0 > 30) { if (u < x0) x0 = u; if (u > x1) x1 = u; if (v < y0) y0 = v; if (v > y1) y1 = v; } if (A0 > 127) big++;
      }
    }
    const ar = big / (S.area * z * z); if (x1 - x0 < 20 || ar < .82 || ar > 1.22) return null; g.putImageData(im, 0, 0);
    const bw = x1 - x0 + 5, bh = y1 - y0 + 5, zz = Math.min(1, 760 / bw, 620 / bh), r = FT.canvas(Math.round(bw * zz), Math.round(bh * zz)), rg = r.getContext('2d', { willReadFrequently: true }); rg.imageSmoothingQuality = 'high'; rg.drawImage(c, x0 - 2, y0 - 2, bw, bh, 0, 0, r.width, r.height); return { c: mark(r), bend, tilt };
  };
  /* 시계 방향으로 한 번(90도) 돌리기 */
  FT.cutTurn = function (c) { const o = FT.canvas(c.height, c.width), g = o.getContext('2d', { willReadFrequently: true }); g.translate(c.height, 0); g.rotate(Math.PI / 2); g.drawImage(c, 0, 0); return mark(o); };
  /* 오려낸 것을 그 어종(s)에 맞게 뒤집고 편다. 그 어종과 너무 다르면(물고기가 아닌 것) 둥근 것은 찍은 그대로 두고, 길쭉한 것은 눕히기만 한다.
     o: { head, flat, flipX, flipY, turned(사람이 뒤집었다), even(펴기), sure(false면 아직 짐작한 어종. 둥근 것은 물고기가 아닐 수 있으니 더 깐깐하게 본다) } */
  const ODD = .8;
  FT.cutLay = function (mask, s, o) {
    o = Object.assign({ head: '', flat: false, flipX: false, flipY: false, turned: false, even: true }, o); let c = FT.cutPose(mask, o); if (!c) return null; const k = (s && s.art && s.art.k) || '', t = s && FT.eye && FT.eye.turn ? FT.eye.turn(c, s.id) : null, odd = !s || !!(t && t[3] > (o.sure === false && c.long < 1.7 ? .55 : ODD));
    if (odd) { if (c.long < 1.7) c = FT.cutPose(mask, Object.assign({}, o, { asis: true })); } else if (t && !o.turned && (t[0] || t[1])) { if (t[0]) o.flipX = !o.flipX; if (t[1]) o.flipY = !o.flipY; c = FT.cutPose(mask, o); }
    const f = o.even && !odd && !/^(ray|octo|crab)$/.test(k) ? FT.cutFlat(c, FT.spineOf(s)) : null; return { c: f ? f.c : c, raw: c, bent: !!f, odd, fx: o.flipX, fy: o.flipY };
  };
  /* 사진 한 장에서 물고기 하나를 오려 눕히고 펴기까지 한 번에. 못 찾으면 null */
  FT.cutFish = async function (pic, s) { const m = await FT.cutMask(pic, {}); if (!m || m.part < .004) return null; if (s && FT.eye) await FT.eye.ref().catch(() => 0); const r = FT.cutLay(m.c, s, { flat: /^(flat|ray|octo|crab)$/.test((s && s.art && s.art.k) || '') }); return r && r.c; };
})(typeof window !== 'undefined' ? window : typeof self !== 'undefined' ? self : globalThis);
