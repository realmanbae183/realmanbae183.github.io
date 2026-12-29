/* 회 뜨기 화면(3D). 도마에 올려 → 머리 떼고 → 포 뜨고 → 껍질 벗기고 → 한 점씩 썰어 → 그릇에 담아 → 먹는다.
   살덩이는 그 물고기의 몸 두께를 그대로 따라간다. 길이 단위 cm, 도마 윗면 y=0, 화면 위쪽이 -z.
   그림은 raw.js가 그리고, 글과 단추, 기록은 plate.js가 맡는다 */
(function (G) {
  'use strict';
  const FT = G.FT, W = FT.Raw, M4 = FT.M4; if (!W || !M4) return;
  const D = document, { sin, cos, abs, min, max, hypot, pow, PI, round, sqrt, floor } = Math, { lin, piece, half, grid, seq, join, lathe, shard } = W, TAU = PI * 2;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, calm = matchMedia('(prefers-reduced-motion: reduce)');
  const T = M4.tr, Rx = M4.rx, Ry = M4.ry, Rz = M4.rz, Sc = (k) => M4.sc(k, k, k), X = M4.chain;

  /* ───── 어종 갈래마다 살과 껍질 ─────
     a 살, b 붉은살, l 마디 줄 · rd 붉은살 [반 너비, 깊이, 껍질 밑 층, 세기] · my 마디 [간격, 줄 세기, 휘기] · fx [결, 윤기, 무지갯빛] · op 비치는 정도(클수록 진하다)
     fm 껍질 벗긴 자리의 은막 · gp 은빛 속껍질이 남는 정도 · me 껍질 쇠 느낌 · tk 두꺼운 살의 빛깔 */
  const KIND = {
    white: { pr: .34, pa: '#c3ada3', pb: '#b24a49', a: '#d9c4ba', b: '#c2504a', l: '#f3eae5', rd: [.75, .55, .13, .82], my: [.80, .16, 2.2], fx: [1, .62, .30], op: 2.3, fm: .55, gp: 0, me: .45, tk: [1, .93, .95] },
    clear: { pr: .15, pa: '#c1b6ab', a: '#e2d8cc', b: '#c98a7c', l: '#f4eee4', rd: [.42, .45, .07, .50], my: [.75, .20, 2.4], fx: [1, .70, .35], op: 1.35, fm: .45, gp: 0, me: .12, tk: [1, .97, .93] },
    pink: { pr: .5, pa: '#c4a89d', pb: '#ae4643', a: '#dfc0b5', b: '#bd4a45', l: '#f5e8e2', rd: [.85, .60, .15, .88], my: [.80, .16, 2.2], fx: [1, .60, .30], op: 2.4, fm: .50, gp: 0, me: .60, tk: [1, .92, .93] },
    amber: { pa: '#c0a194', pb: '#c8504a', a: '#dcc3b7', b: '#d64c39', l: '#f6e9e2', rd: [1.5, .95, .26, 1], my: [.85, .17, 2.0], fx: [1, .62, .30], op: 2.6, fm: .10, gp: .60, me: .74, tk: [1, .96, .95] },
    red: { gs: .5, pr: 0, pa: '#8f2029', pb: '#5f0d18', a: '#a51d2a', b: '#6d0c17', l: '#d98f88', rd: [.9, .6, .05, .9], my: [.95, .22, 1.8], fx: [1, .62, .22], op: 7, fm: 0, gp: 0, me: .55, tk: [.80, .60, .62] },
    blue: { pa: '#b17f74', pb: '#8f2c30', a: '#cfa196', b: '#8c2a30', l: '#ecd7cf', rd: [1.3, .75, .22, .95], my: [.60, .16, 2.0], fx: [1, .66, .40], op: 3.4, fm: .15, gp: .66, me: .82, tk: [.96, .86, .86] },
    orange: { gs: .42, pr: .2, pa: '#d0642c', pb: '#b04a26', a: '#ea7a3c', b: '#c9542a', l: '#fbdcc0', rd: [.8, .5, .06, .8], my: [.62, .80, 2.4], fx: [1, .60, .20], op: 4.6, fm: .12, gp: 0, me: .50, tk: [1, .84, .72] },
    silver: { pr: .3, pa: '#c2b4aa', pb: '#b4685c', a: '#e2dad2', b: '#c99e92', l: '#f6f1ec', rd: [.5, .4, .07, .5], my: [.55, .16, 2.0], fx: [1, .62, .35], op: 2.6, fm: .55, gp: .70, me: .90, tk: [1, .96, .96] },
    gray: { pr: .28, pa: '#beaea4', pb: '#a4524e', a: '#d8cec4', b: '#a8605a', l: '#efe7de', rd: [.65, .50, .11, .70], my: [.72, .18, 2.3], fx: [1, .66, .28], op: 1.9, fm: .40, gp: 0, me: .10, tk: [1, .95, .92] },
    squid: { pr: 0, pa: '#e2e5e2', pb: '#d2d7d6', a: '#ece8dd', b: '#e5dccf', l: '#fbf9f4', rd: [.1, .1, 0, .2], my: [2.4, .05, .4], fx: [.8, .80, .45], op: 1.5, fm: .35, gp: 0, me: .05, tk: [1, .99, .97] },
    octo: { pr: 0, pa: '#cbbab0', pb: '#7c2a40', a: '#efe2da', b: '#8a2f42', l: '#fbf4ef', rd: [.1, .1, .16, 1], my: [3, .04, .3], fx: [.7, .72, .20], op: 3.2, fm: 0, gp: 0, me: .02, tk: [1, .95, .95] },
    ray: { pr: .3, pa: '#b9857a', pb: '#a9504a', a: '#e3a89c', b: '#c4645c', l: '#f6e6dd', rd: [.8, .5, .12, .7], my: [.34, .62, .6], fx: [1, .62, .20], op: 3.2, fm: .1, gp: 0, me: .02, tk: [1, .90, .90] },
  };
  const kindOf = (f) => KIND[f.k] || KIND.white;
  /* 살 셰이더에 넘길 값들. o: { S 생김새, s0 자리, skin 껍질 덮인 정도, op 비침, inn 안쪽 면, sd 씨앗, art 껍질 빛깔 } */
  const TN = [.9, 1.8, 2.1];
  function skinU(s, K, o) { const c = (s.art && s.art.c) || ['#4c6470', '#a3b5bc', '#eef1ee'], mk = (x, k) => lin(x).map((v) => min(1, v * k + .012)); void o; return { uK0: mk(c[0], 1), uK1: mk(c[1] || c[0], 1), uK2: mk(c[2] || c[1] || c[0], 1) }; }
  function flesh(s, f, o) {
    o = o || {}; const K = kindOf(f), rd = K.rd, wd = o.w || 7;
    return Object.assign({ uCa: lin(o.a || K.a), uCb: lin(o.b || K.b), uCl: lin(K.l), uRd: [rd[0] * (o.rw || 1), rd[1] * (o.rh || 1), rd[2] * (o.rh || 1), rd[3]], uMy: [K.my[0], K.my[1] * (o.ln || 1), K.my[2], wd], uFx: [K.fx[0], o.gl == null ? K.fx[1] : o.gl, K.fx[2], o.op ? K.op * o.op : 0], uSn: [o.cov == null ? .95 : o.cov, o.me == null ? K.me : o.me, o.sc || .16, o.fm == null ? K.fm : o.fm], uSz: [o.t || 1.7, o.da || 3, o.db || 3, o.sd || 0], uTn: [...TN, o.cb || .42], uTk: [...(o.tk || K.tk), o.cm || .11], uIn: o.inn || [0, 1, 1, 1], uCf: o.cf || 0, uRf: o.rf || 0, uSr: o.sr == null ? .45 : o.sr }, skinU(s, K, o), o.K0 ? { uK0: lin(o.K0), uK1: lin(o.K1), uK2: lin(o.K2) } : null);
  }

  /* ───── 그리는 판: 한 번 만들어 두고 계속 쓴다 ───── */
  let E = null, bad = false;
  function engine() {
    if (E || bad) return E;
    try { const cv = D.createElement('canvas'); cv.className = 'hq'; cv.setAttribute('aria-hidden', 'true'); const R = new W(cv, { max: 44, sh: 1024, q: .85 }); if (!R.hf) throw new Error('half float'); E = { cv, R, mv: .85 }; R.onlost = () => { const s = E && E.st; E = null; if (s) s.lost(); }; R.warmFish(); } catch (e) { bad = true; E = null; } return E;
  }

  /* ───── 물고기 몸에서 살덩이 생김새 뽑기 ───── */
  function body(md, L) {
    const m = md.m, B = m.B, a = m.a, eel = B.tb > .9, flat = !!m.flat, k = flat ? .10 : eel ? .10 : .26, xh = flat ? .245 : a.pc ? clamp(a.pc[0] + .012, .16, .30) : .25, xt = B.tb - (eel ? .10 : .025), len = (xt - xh) * L;
    const at = (s) => clamp(xh + s / L, xh - .06, B.tb), S = { len, a: (s) => max(.05, B.top(at(s)) * L * .975), b: (s) => max(.05, B.bot(at(s)) * L * .975), T: (s, h) => { const x = at(s), q = m.surf(x, clamp(h / L, -B.top(x) * .985, B.bot(x) * .985)).z * L; return max(.05, q * (flat ? 1.25 : .97)); } };
    const sl = (s, h) => s + k * h * pow(clamp(1 - s / (len * .5), 0, 1), 1.5), uv = (s, h) => { const x = clamp(xh + sl(s, h) / L, .02, B.tb), y = clamp(h / L, -B.top(x) * .97, B.bot(x) * .97); return m.UV(x, m.surf(x, y).s); };
    return { m, B, L, k, xh, xt, len, S, sl, uv, y0: max(.35, m.surf(lerp(xh, xt, .22), 0).z * L * .94), w: max(S.a(len * .15) + S.b(len * .15), S.a(len * .35) + S.b(len * .35)), wa: max(S.a(len * .1), S.a(len * .3)), wb: max(S.b(len * .1), S.b(len * .3)), tm: S.T(len * .22, 0) };
  }
  /* 머리 쪽 끝이 비스듬한 모양 */
  const slant = (Y) => (p, s, H) => { p[0] += Y.sl(s, H) - s; return p; };
  /* 몸을 가로로 자른 면. q 는 [자리, 기울기], dir 은 바라보는 쪽(+1 꼬리 쪽) */
  function capMesh(Y, xc, k, dir) {
    const { m, B, L } = Y, lim = (g, e) => { let y = 0; for (let i = 0; i < 60; i++) { const n = y + g * .006, x = clamp(xc + k * n, .01, B.tb); if (abs(n) > e(x) * .985) break; y = n; } return y; }, y0 = lim(-1, B.top), y1 = lim(1, B.bot);
    return grid(seq(30, -1, 1).map((t) => sin(t * PI / 2)), seq(44, -1, 1).map((t) => sin(t * PI / 2)), (v, u) => { const y = lerp(y0, y1, u * .5 + .5), x = clamp(xc + k * y, .01, B.tb), w = m.surf(x, y).z * .985, z = v * w; return [(x + dir * .0025 * (1 - v * v)) * L, -y * L, z * L, (x - Y.xh) * L, y * L, (w - abs(z)) * L, 0, 2.2, 0, 0]; }, { flip: dir < 0 });
  }
  /* 등뼈 쪽에서 떨어진 넓은 안쪽 면 한 장 */
  const innerSheet = (Y, up) => grid(seq(70, 0, Y.len), seq(40, -1, 1).map((t) => sin(t * PI / 2)), (s, v) => { const h = v < 0 ? v * Y.S.a(s) : v * Y.S.b(s), t = Y.S.T(s, h), q = Y.sl(s, h); return [q, up ? .06 * sin(s * 2.1 + h) * .4 : 0, up ? -h : h, q, h, t, 0, max(.4, t), 0, 0]; }, { flip: up });
  /* 껍질 한 장 */
  const skinSheet = (Y, tc) => grid(seq(110, 0, Y.len), seq(44, -1, 1).map((t) => sin(t * PI / 2)), (s, v) => { const h = (v < 0 ? v * Y.S.a(s) : v * Y.S.b(s)) * 1.005, t = Y.S.T(s, h) * pow(max(0, 1 - pow(abs(v), 9)), .12), q = Y.sl(s, h); return [q - Y.len / 2, t - tc + .035, h, q, h, 0, 1, .06, 0, 0, ...Y.uv(s, h)]; });

  /* ───── 화면 ───── */
  /* 두 점을 이은 줄에서 네모 안에 드는 부분만. 거의 안 들면 그대로 둔다 */
  const inbox = (a, b, x0, y0, x1, y1) => { const d = [b[0] - a[0], b[1] - a[1]], lo = [x0, y0], hi = [x1, y1]; let s = 0, e = 1; for (let i = 0; i < 2; i++) { if (abs(d[i]) < 1e-6) { if (a[i] < lo[i] || a[i] > hi[i]) return [a, b]; continue; } let p = (lo[i] - a[i]) / d[i], q = (hi[i] - a[i]) / d[i]; if (p > q) [p, q] = [q, p]; s = max(s, p); e = min(e, q); } return e - s < .3 ? [a, b] : [[a[0] + d[0] * s, a[1] + d[1] * s], [a[0] + d[0] * e, a[1] + d[1] * e]]; };
  class Stage {
    constructor(U, kit) { this.U = U; this.kit = kit; this.e = engine(); this.R = this.e.R; this.e.st = this; this.cv = this.e.cv; this.an = []; this.q = this.e.mv; this.dts = []; this.gl = FT.h('div.cutl', { 'aria-hidden': 'true' }, FT.h('i')); U.steps = kit.steps(); U.si = 0; this.view = { wx: 8, wz: 12, el: 1.14, at: [0, 0, 0] }; this.cv.classList.remove('on'); this.R.clear(); this.R.look = this.boardLook(); }
    boardLook() { return Object.assign({}, new0(), { r: 15.5, ex: .92, key: [-8, 30, -20], kw: 8, kd: 5, b1: 17, b2: 7, b: [15, 27, 4, 9], wl: .40, fl: [.21, .135, .075], vg: .34 }); }
    size() { const U = this.U, k = U.k; this.wide = !this.up && !this.sv && U.w > U.h * 1.15; this.R.size(U.w * k, U.h * k); this.cam(); this.place(); this.guide(); this.go(); }
    /* 글 상자를 뺀 자리 가운데에 [가로 wx, 세로 wz]가 다 들어오게 */
    fit(o) { const U = this.U, top = 64, bot = U.w < 700 ? 214 : 176, H = U.h, fr = max(.3, (H - top - bot) / H), as = U.w / H, f = o.fov || .44, t = Math.tan(f / 2), se = sin(o.el), wx = this.wide ? o.wz : o.wx, wz = this.wide ? o.wx : o.wz, d = max(wx / (t * as * (o.fx || .95)), (wz * se + (o.wy || 0) * cos(o.el)) / (t * fr)) + wz * cos(o.el) * .55; return { at: o.at, yaw: this.wide ? -PI / 2 : 0, el: o.el, d, fov: f, sx: 0, sy: (bot - top) / H, lens: o.lens || .35 }; }
    cam(v) { if (v) this.view = v; const c = this.fit(this.view); if (this.R.cam && this.R.cam.d) Object.assign(this.R.cam, c); else this.R.cam = c; this.R.look.c = this.view.c || this.view.at; this.R.touch(); }
    camTo(v, ms, end) { const a = Object.assign({}, this.view), b = Object.assign({}, a, v), F = ['wx', 'wz', 'wy', 'el']; this.play(ms, (t) => { const q = { fx: b.fx, lens: b.lens, at: a.at.map((x, i) => lerp(x, b.at[i], t)) }; F.forEach((n) => (q[n] = lerp(a[n] || 0, b[n] || 0, t))); this.cam(q); }, end); }
    /* 움직임. 끝나면 end. 움직임 줄이기나 뒤에 가려진 때는 바로 끝난다 */
    play(ms, f, end, o) { o = o || {}; if (calm.matches || D.hidden || this.quick) { f(1); this.R.touch(); this.go(); if (end) end(); return null; } const a = { ms, f, end, t0: 0, mv: o.mv, e: o.e || ((t) => t * t * (3 - 2 * t)) }; this.an.push(a); f(0); this.go(); return a; }
    wait(ms, f) { if (calm.matches || D.hidden || this.quick) return f(); const u = this; setTimeout(() => { if (!u.dead) f(); }, ms); }
    go() { if (this.raf || this.dead) return; this.t1 = 0; const f = (t) => { this.raf = 0; if (this.dead) return; let more = true; try { more = this.tick(t); } catch (e) { this.fail(e); return; } if (more) this.raf = requestAnimationFrame(f); }; this.raf = requestAnimationFrame(f); }
    tick(t) {
      const R = this.R; if (!this.ok) { if (!R.ready() || (R.g3 && !R.g3.warmed())) return true; this.ok = true; if (this.onok) this.onok(); if (this.start) { const s = this.start; this.start = null; s(); } }
      if (this.hold) return true; const gl = R.gl; if (this.t1 && t - this.t1 < 10) return true; if (this.fn) { if (gl.getSyncParameter(this.fn, gl.SYNC_STATUS) !== gl.SIGNALED && t - this.t1 < 500) return true; gl.deleteSync(this.fn); this.fn = null; } let mov = false; if (this.an.length) { const l = this.an.slice(); for (const a of l) { if (!a.t0) a.t0 = t; const q = clamp((t - a.t0) / a.ms, 0, 1); a.f(a.e(q)); if (!a.mv) mov = true; if (q >= 1) { this.an.splice(this.an.indexOf(a), 1); if (a.end) a.end(); } } } if (this.stir) { mov = true; this.stir = false; }
      if (mov) R.touch(); const busy = mov || this.an.length, dt = t - this.t1; this.t1 = t; if (busy && dt > 2 && dt < 400) { if (this.dm !== mov) { this.dm = mov; this.dts.length = 0; } this.dts.push(dt); if (this.dts.length > (mov ? 11 : 7)) { const l = this.dts.slice().sort((a, b) => a - b), m = l[l.length >> 1]; this.dts.length = 0; if (mov) { const q = m > 27 ? this.q * .82 : m < 13 ? this.q * 1.12 : this.q; if (abs(q - this.q) > .01) { this.q = clamp(q, .5, 1); this.e.mv = this.q; R.fine(this.q); } if (m > 34) R.bd = max(R.bd || 1, 2); } else R.bd = clamp((R.bd || 1) + (m > 25 ? 1 : m < 14 ? -1 : 0), 1, 4); } }
      const still = R.frame(); if (!still) { this.fn = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); } if (!this.cv.classList.contains('on') && R.items.length) this.cv.classList.add('on'); return !still || busy || this.an.length > 0;
    }
    fail(e) { this.dead = true; bad = true; this.gl.remove(); cancelAnimationFrame(this.raf); if (G.console) console.warn('회 화면', e); this.kit.fall(); }
    lost() { if (!this.dead) this.fail(new Error('화면을 잃었어요')); }
    close() { this.dead = true; cancelAnimationFrame(this.raf); this.raf = 0; this.gl.remove(); this.cv.onpointerdown = this.cv.onpointermove = this.cv.onpointerup = this.cv.onpointercancel = null; if (this.e.st === this) this.e.st = null; const R = this.R; setTimeout(() => { if (E && E.R === R && !E.st) this.wipe(); }, 400); }
    wipe() { const R = this.R; R.items.forEach((o) => { if (o.g && !o.keep) R.free(o.g); }); R.clear(); }
    add(g, p, u, m, o) { return this.R.add(Object.assign({ g: g.va ? g : this.R.mesh(g), p, u, m: m || M4.id(), b: m || M4.id() }, o || {})); }
    off(...l) { let t = 0; l.forEach((o) => { if (!o) return; if (!o.mv) t = 1; const i = this.R.items.indexOf(o); if (i >= 0) this.R.items.splice(i, 1); if (o.g && !o.keep) this.R.free(o.g); }); if (t) this.R.touch(); }
    /* 여러 조각을 함께 움직인다 */
    grp(l, A) { l.forEach((o) => { o.m = A ? M4.mul(A, o.b) : o.b; }); this.stir = true; }

    /* 도마와 칼 */
    table() { this.add(grid(seq(2, -70, 70), seq(2, -70, 70), (x, z) => [x, 0, z, 0, 0, 0, 0, 1]), 'hard', { uMt: 0, uC1: lin('#c8915a'), uC2: lin('#ba8044'), uHp: [.60, .5, 0, 0] }, null, { no: 1 }); }
    knife(ks) { const k = W.knife(), m = Sc(ks || 1); this.ks = ks || 1; this.kn = [this.add(k.blade, 'hard', { uMt: 1, uC1: [.6, .6, .6], uC2: [.7, .7, .7], uHp: [0, 0, 0, 0] }, m), this.add(k.fer, 'hard', { uMt: 9, uC1: lin('#1b1613'), uC2: lin('#2b211c'), uHp: [.6, .2, .3, .05] }, m), this.add(k.wood, 'hard', { uMt: 2, uC1: lin('#d9b27a'), uC2: lin('#b98a52'), uHp: [0, 0, 0, 0] }, m)]; }
    /* 칼 자리. 넓은 화면에서는 자루가 보는 사람 쪽으로 오게 뒤집는다 */
    kset(m) { this.km = m; const a = this.kf; if (a) { const t = ss(0, 1, (performance.now() - a.t) / 170); if (t >= 1) this.kf = null; else m = m.map((v, i) => lerp(a.m[i], v, t)); this.stir = true; } this.kl = m; this.grp(this.kn, this.wide ? M4.mul(M4.sc(-1, 1, 1), m) : m); }
    ksoft() { this.kf = this.kl && !this.quick ? { m: this.kl, t: performance.now() } : null; }

    /* 물고기를 도마 위에 */
    board() {
      const R = this.R, sp = this.U.s, L = 23, it = R.fishy(sp, {}), md = it.q.md, m = md.m, lo = md.lo, hi = md.hi, cx = (lo[0] + hi[0]) / 2, cy = (lo[1] + hi[1]) / 2; this.table(); this.fi = it; this.L = L;
      if (m.floor != null) { this.up = 1; this.B0 = X(T(0, m.floor * L, 0), Ry(-.5), T(-cx * L, 0, 0)); it.b = it.m = X(this.B0, Sc(L)); this.view = { wx: (hi[0] - lo[0]) * L * .56, wz: L * .36, wy: 3, el: .95, at: [0, 1.5, 0] }; }
      else { const Y = (this.Y = body(md, L)), y0 = m.kd ? max(.4, -lo[2] * L) : Y.y0; this.y0 = y0; this.cx = cx; this.B0 = X(T(-cy * L, y0, 0), Ry(-PI / 2), T(-cx * L, 0, 0)); it.b = it.m = X(this.B0, Rx(-PI / 2), Sc(L)); this.view = { wx: max((hi[1] - lo[1]) * L * .53, 5.4), wz: L * .56, el: 1.14, at: [0, 0, 0] }; }
      R.add(it); this.cam(); this.fins(0);
    }
    /* 칼이 지나갈 자리를 비키게 가슴·배 지느러미를 앞으로 젖힌다 */
    fins(t) { const m = this.fi.q.m, pv = m.piv; if (!pv || m.kd || m.flat) return; const pt = [1, 2, 3, 4].map((i) => { const p = pv[i]; if (!p) return null; const a = (i < 3 ? 1.5 : .8) * t, A = X(T(p[0], -p[1], p[2]), Rz(i < 3 ? -a : -a), T(-p[0], p[1], -p[2])); return A; }); (this.hd || this.fi).part = pt; }
    drop(end) {
      const go = () => { this.board(); const it = this.fi, b = it.b, s0 = () => { FT.snd('thump'); FT.snd('plop'); FT.shk.play([70, 40, 50, 60, 40], clamp((((this.U.rec && this.U.rec.len) || 40) - 20) / 80, 0, 1)); }; if (calm.matches || D.hidden) { this.R.touch(); this.go(); if (end) end(); return; } let hit = false; this.play(1150, (t) => { const f = min(1, t / .30), y = 15 * (1 - f * f); if (f >= 1 && !hit) { hit = true; s0(); } const u = clamp((t - .30) / .70, 0, 1), k = pow(1 - u, 1.7), hop = u > 0 && u < .32 ? sin(u / .32 * PI) * 1.1 : 0; it.amp = (u > 0 ? .075 : .03) * k; it.ph0 = t * 30; it.bend = .10 * k * sin(t * 26); it.m = X(T(0, y + hop, 0), Ry(.16 * (1 - f) + .03 * k * sin(t * 20)), b); }, () => { it.amp = 0; it.bend = 0; it.m = b; if (end) end(); }, { e: (t) => t }); };
      if (this.ok) go(); else { this.start = go; this.go(); }
    }

    /* ───── 칼질 ───── */
    cut() {
      const U = this.U; U.st = 'cut'; if (!this.fi) { this.start = null; this.quick = true; try { this.board(); } finally { this.quick = false; } } if (!this.kn) this.knife(.86); this.step(); const b = FT.btn('알아서 뜨기', { icon: 'play', cls: 'go', id: 'food-cut', on: () => { U.auto = true; this.auto(); } }); FT.fill(U.row, b); b.focus({ preventScroll: true }); this.hand();
    }
    /* 지금 단계의 칼 길: A에서 B로. set(p)는 0~1 만큼 그은 모습, done은 다 그은 뒤 */
    step() {
      const U = this.U, st = (this.st = U.steps[U.si]); this.job = null; if (!U.box.contains(this.gl)) U.box.append(this.gl);
      if (st === 'head') this.stHead(); else if (st === 'fillet') this.stFillet(); else if (st === 'skin') this.stSkin(); else if (st === 'slice') this.stSlice(); else this.stChunk(); this.info(); this.guide(); this.go();
    }
    info() { const q = this.kit.tell[this.st], n = this.left; this.kit.say(q[0], n && n < this.tot ? `${n}번 남았어요` : q[1]); }
    /* 하얀 길 안내 */
    guide() { const g = this.gl, j = this.job; if (!j || this.busy || this.U.st !== 'cut' || !this.R.w) { g.className = 'cutl'; return; } const U = this.U, a = this.R.at(j.A), b = this.R.at(j.B), q = inbox([a[0] * U.w, a[1] * U.h], [b[0] * U.w, b[1] * U.h], 24, 66, U.w - 24, U.h - (U.w < 700 ? 206 : 150)), x = q[0][0], y = q[0][1], dx = q[1][0] - x, dy = q[1][1] - y; this.pa = [x, y]; this.pb = [x + dx, y + dy]; g.style.cssText = `left:${x}px;top:${y}px;width:${hypot(dx, dy)}px;transform:rotate(${Math.atan2(dy, dx)}rad)`; g.className = 'cutl on'; }
    set(p) { const j = this.job; if (!j) return; j.p = p; j.set(p); this.stir = true; this.go(); }
    hand() {
      const cv = this.cv, U = this.U; let g = null; const P = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      cv.onpointerdown = (e) => { if (U.st !== 'cut' || this.busy || !this.job) return; g = { p: P(e), q: this.job.p || 0, dir: 0 }; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* 시험 */ } this.gl.classList.add('go'); };
      cv.onpointermove = (e) => { if (!g || U.st !== 'cut' || this.busy || !this.job) return; const p = P(e), a = this.pa, b = this.pb, dx = b[0] - a[0], dy = b[1] - a[1], L = hypot(dx, dy) || 1; let d = ((p[0] - g.p[0]) * dx + (p[1] - g.p[1]) * dy) / L; g.p = p; if (this.job.two) { if (!g.dir && abs(d) > .5) g.dir = d > 0 ? 1 : -1; d *= g.dir || 1; } g.q = clamp(g.q + d / (max(L, 90) * .72), 0, 1); this.set(g.q); if (g.q >= 1) { g = null; this.finish(); } };
      cv.onpointerup = cv.onpointercancel = () => { const j = this.job; if (g && j && !this.busy && j.p > 0) { const p0 = j.p; g = null; if (p0 > .62) { this.play(140, (t) => this.set(lerp(p0, 1, t)), () => this.finish()); this.busy = true; } else this.play(200, (t) => { if (this.job === j) this.set(p0 * (1 - t)); }); } g = null; this.gl.classList.remove('go'); };
    }
    finish() { const j = this.job; if (!j) return; this.busy = true; this.guide(); this.left--; if (j.snd !== 0) FT.snd('cut'); FT.buzz(j.bz || 40); j.done(() => { if (this.dead) return; this.busy = false; if (this.left > 0) { this.next(); this.info(); this.guide(); if (this.U.auto) this.auto(); return; } const U = this.U; U.si++; if (U.si >= U.steps.length) { this.job = null; this.guide(); this.kit.say('다 썰었어요!'); FT.fill(U.row); this.wait(520, () => this.kit.serve()); return; } this.step(); if (U.auto) this.wait(120, () => this.auto()); }); }
    auto() { const j = this.job; if (!j || this.busy) return; this.busy = true; this.guide(); if (j.long) FT.snd('drag'); const p0 = j.p || 0; this.play(j.ms || 420, (t) => this.set(lerp(p0, 1, t)), () => { this.busy = false; this.finish(); }, { e: (t) => t * t * (3 - 2 * t) }); }

    /* 머리 떼기 */
    stHead() {
      const Y = this.Y, L = this.L, R = this.R, B = Y.B, wt = B.top(Y.xh) * L, wb = B.bot(Y.xh) * L, k = Y.k, W0 = (h, y) => { const q = M4.pt(this.B0, [Y.xh * L + k * h, 0, h]); return [q[0], y == null ? q[1] : y, q[2]]; }, yaw = Math.atan(k), top = Y.y0 + Y.S.T(0, 0), P0 = W0(0); this.tot = this.left = 1;
      const kn = (p) => { const c = W0(wb + 6.8 - 5.2 * p); this.kset(X(T(c[0], lerp(top + 2.6, .02, ss(.12, .9, p)), c[2]), Ry(yaw), T(27 * this.ks, 0, 0), Rx(-.42 + .1 * p))); };
      const split = () => { if (this.hd) return; const it = this.fi, hd = (this.hd = R.fishy(this.U.s, {})); hd.b = hd.m = it.b; hd.part = it.part; hd.cut = [[-1, -k, 0, Y.xh]]; it.cut = [[1, k, 0, -Y.xh]]; it.part = [0, 0, 0, 0].map(() => M4.sc(0, 0, 0)); R.add(hd); const M = X(this.B0, Rx(-PI / 2)), u = flesh(this.U.s, this.U.f, { w: Y.w * .5, ln: .8, t: 3 }); this.cH = this.add(capMesh(Y, Y.xh, k, 1), 'flesh', u, M); this.cB = this.add(capMesh(Y, Y.xh, k, -1), 'flesh', u, M); const yb = wb * .42, bone = (r, col, y, dx) => this.add(lathe([[0, .10], [r * .75, .10], [r, .02], [r * 1.02, -.12], [0, -.12]].map((q) => q), 22), 'hard', { uMt: 9, uC1: lin(col[0]), uC2: lin(col[1]), uHp: [.9, .8, .8, .25] }, X(M, T((Y.xh + k * y / L) * L + dx, -y, 0), Rz(-PI / 2 - 0), M4.sc(1, 1, 1))); this.bn = [bone(min(.62, Y.tm * .34), ['#e9d3c4', '#c98a7c'], wb * .02 - wt * .05, .04), this.up ? null : bone(min(1.1, Y.tm * .5), ['#4a1216', '#7d2425'], yb, .02)].filter(Boolean); };
      this.job = { p: 0, A: W0(-wt - 1.6, top), B: W0(wb + 1.6, top), two: 1, ms: 560, bz: [30, 20, 60], set: (p) => { if (p > .02) split(); this.fins(ss(0, .4, p)); kn(p); }, done: (nx) => { FT.snd('thump'); const hs = [this.hd, this.cH, ...this.bn], k0 = this.km; this.play(460, (t) => { this.grp(hs, X(T(-1.5 * t, 0, -2.7 * t), T(P0[0], 0, P0[2]), Ry(.26 * t), T(-P0[0], 0, -P0[2]))); this.kset(X(T(17 * t * t, 4 * t, 1.5 * t), k0)); }, nx); } };
      kn(0);
    }
    /* 등뼈를 따라 포 뜨기: 칼을 눕혀서 꼬리까지 쭉 → 떠낸 포를 뒤집어 안쪽 살을 보여 준다 */
    stFillet() {
      const Y = this.Y, L = this.L, R = this.R, sp = this.U.s, f = this.U.f, z = this.B0, W0 = (s, y, h) => M4.pt(z, [Y.xh * L + s, y, h || 0]), H = W0(0, 0), E1 = W0(Y.len, 0), it = this.fi, yk = Y.y0; this.tot = this.left = 1; const wl = Y.wb;
      const u = flesh(sp, f, { w: Y.w * .5, t: Y.tm, inn: [1, Y.len, Y.wb, .62], da: Y.wa, db: Y.wb }), MP = X(this.B0, T(Y.xh * L, 0, 0)); let up = null;
      const kn = (p) => { const zz = lerp(H[2] - 1.2, E1[2] + .4, p); this.kset(X(T(H[0] - wl - 3.6 + 27 * this.ks + .5 * sin(p * 9), yk + .02 + .25 * (1 - p), zz), Ry(.05), Rx(-1.42))); };
      const split = () => { if (up) return; const top = R.fishy(sp, {}); top.b = top.m = it.b; top.part = it.part; top.nf = 1; const zc = .0022; top.cut = [[1, Y.k, 0, -Y.xh], [0, 0, 1, -zc - .002], [-1, 0, 0, Y.xt + .012]]; it.cut = [[1, Y.k, 0, -Y.xh], [0, 0, -1, zc]]; R.add(top); const cu = this.add(innerSheet(Y, 0), 'flesh', u, X(MP, T(0, .26, 0))); const cl = this.add(innerSheet(Y, 1), 'flesh', Object.assign({}, u, { uIn: [1, Y.len, Y.wb, -.62] }), X(MP, T(0, .03, 0), M4.sc(1, 1, -1))), sr = min(.30, Y.tm * .17), bn = this.add(lathe(seq(150, 0, 1).map((t) => [sr * (1 - .72 * t) * (1 + .30 * pow(abs(sin(t * PI * 25)), 3)) * (t < .002 || t > .998 ? .001 : 1), t * Y.len * .99]), 12), 'hard', { uMt: 9, uC1: lin('#a63f3e'), uC2: lin('#e6cdbd'), uHp: [.9, 1.6, 1.1, .3] }, X(MP, T(0, .02, 0), Rz(-PI / 2))); up = this.upp = { top, cu, cl, bn }; this.off(this.cB); this.cB = null; };
      const lift = (p) => { if (!up) return; const a = .15 * ss(.05, 1, p); this.grp([up.top, up.cu], X(T(0, yk, E1[2]), Rx(a), T(0, -yk, -E1[2]))); };
      const x1 = Y.wa * .45; this.job = { p: 0, A: [H[0] + x1, yk + Y.tm, H[2] + .6], B: [E1[0] + x1 * .5, yk + Y.tm * .5, E1[2] - .4], long: 1, ms: 900, bz: [40, 30, 40, 30, 90], set: (p) => { if (p > .01) split(); kn(p); lift(p); }, done: (nx) => { FT.snd('heavy'); this.flip(up, nx); } }; kn(0);
    }
    /* 떠낸 포를 뒤집는다 */
    flip(up, nx) {
      const Y = this.Y, R = this.R, sp = this.U.s, f = this.U.f, base = { S: Y.S }; void base; const ps = { n: 60, m: 100, e: 9, er: 14, warp: slant(Y) }, sm = Y.len / 2, cz = 0, M = (th, y, x) => X(T(x || 0, y, cz), Rz(th), Ry(-PI / 2)), u = flesh(sp, f, { w: Y.w * .5, t: Y.tm, inn: [1, Y.len, Y.wb, -.62], da: Y.wa, db: Y.wb, gl: .8 }), inn = this.add(piece(Y.S, 0, Y.len, Object.assign({ inv: 1, mir: 1 }, ps)), 'flesh', u, M4.id(), { hide: 1 });
      const g0 = [up.top, up.cu], a0 = up.top.m, a1 = up.cu.m, pc = M4.pt(this.B0, [(Y.xh * this.L) + sm, 0, 0]), off = [this.fi, up.cl, up.bn], hs = [this.hd, this.cH, ...(this.bn || [])], hm = hs.map((o) => o.m), k0 = this.km, z0 = this.view;
      this.play(980, (t) => { const th = PI * ss(.04, .80, t), y = 7.5 * sin(PI * min(1, t / .86)), q = ss(0, .8, t), dx = -pc[0] * q, dz = -pc[2] * q; if (th < PI / 2) { const A = X(T(pc[0] + dx, Y.y0 + y, pc[2] + dz), Rz(th), T(-pc[0], -Y.y0, -pc[2])); up.top.m = M4.mul(A, a0); up.cu.m = M4.mul(A, a1); inn.hide = 1; g0.forEach((o) => (o.hide = 0)); } else { g0.forEach((o) => (o.hide = 1)); inn.hide = 0; inn.m = M(th - PI, y * .9 * (1 - ss(.8, 1, t)), pc[0] + dx); } const s = ss(.05, .75, t); this.grp(off, T(-34 * s * s, 0, 0)); hs.forEach((o, i) => { if (o) o.m = M4.mul(T(-10 * s, 0, -26 * s * s), hm[i]); }); this.kset(X(T(26 * s, 6 * s, 0), k0)); }, () => {
        g0.forEach((o) => (o.hide = 1)); this.off(up.cu, ...off, ...hs); this.sh = up.top; this.fi = this.hd = this.upp = null; inn.m = inn.b = M(0, 0, 0); inn.hide = 0; FT.snd('plop'); this.R.touch();
        const v = { wx: max(Y.w * .60, 4.6), wz: Y.len * .60, el: 1.10, at: [0, .6, .3], fx: .92 }; this.camTo(v, 620); this.wait(1150, () => this.back(inn, nx));
      }, { e: (t) => t }); void R; void z0;
    }
    /* 다시 껍질 쪽이 위로 */
    back(inn, nx) {
      const Y = this.Y, sp = this.U.s, f = this.U.f, on = (this.on = this.kit.skinOn()), K = kindOf(f), M = (th, y) => X(T(0, y, 0), Rz(th), Ry(-PI / 2)); this.gp = !on && K.gp ? 1 : 0;
      this.fu = flesh(sp, f, { w: Y.w * .5, t: Y.tm, da: Y.wa, db: Y.wb, cov: on ? .97 : K.gp ? .52 : 0, sd: 0 }); this.fr = this.add(piece(Y.S, 0, Y.len, { n: 60, m: 110, e: 9, er: 14, warp: slant(Y), skin: this.gp }), 'flesh', this.fu, M(0, 0), { hide: 1 }); this.tc = Y.tm;
      /* 껍질: 도감 물고기의 위쪽 반을 그대로 얹는다 */
      const sh = this.sh; sh.b = X(T(0, 0, 0), Ry(-PI / 2), T(-(Y.xh * this.L + Y.len / 2), 0, 0), Rx(-PI / 2), Sc(this.L)); sh.bz = Y.tm / this.L; const set = [this.fr, sh];
      this.play(720, (t) => { const th = PI * ss(.02, .86, t), y = 6.5 * sin(PI * min(1, t / .9)); if (th < PI / 2) inn.m = M(th, y); else { inn.hide = 1; const A = X(T(0, y * (1 - ss(.86, 1, t)), 0), Rz(th - PI)); set.forEach((o) => { o.hide = 0; o.m = M4.mul(A, o.b); }); } }, () => { this.off(inn); set.forEach((o) => { o.hide = 0; o.m = o.b; }); FT.snd('plop'); nx(); }, { e: (t) => t });
    }
    /* 껍질 벗기기: 머리 쪽부터 돌돌 말려 벗겨진다 */
    stSkin() {
      const Y = this.Y, sh = this.sh, l = Y.len, tc = this.tc, L = this.L; this.tot = this.left = 1; if (this.kn) this.kset(T(60, 0, 0)); const set = (p) => { const x = lerp(Y.xh - .055, Y.xt + .11, p); sh.bd = p > .002 ? [x, 1.05 / L, -1, 2.6 - .35 * p] : null; };
      this.job = { p: 0, A: [0, tc, -l / 2 + .5], B: [0, tc, l / 2 - .8], long: 1, ms: 1150, snd: 0, bz: [20, 30, 20, 30, 20, 30, 70], set, done: (nx) => { FT.snd('plop'); const b = sh.b; this.play(380, (t) => { sh.m = X(T(0, 5 * t, 26 * t * t), b); }, () => { this.off(sh); this.sh = null; nx(); }, { e: (t) => t }); } };
    }

    /* 한 점씩 썰기: 칼을 눕혀 비스듬히 넣는다. 잘린 한 점은 칼 위로 넘어왔다가 앞쪽에 비늘처럼 겹쳐 놓인다 */
    stSlice() {
      const Y = this.Y, sty = this.kit.style, n = 7, fi = (this.phi = sty === 'petal' ? 1.10 : sty === 'whole' ? 1.04 : this.on ? .50 : .66), tn = Math.tan(fi), pt = sty === 'petal' ? .34 : sty === 'whole' ? .62 : .85, th = min(pt / cos(fi), Y.len * .10), tail = Y.len * .24; this.tot = this.left = n; this.sE = Y.len; this.cuts = []; this.th = Array.from({ length: n + 1 }, (_, i) => (i ? th : tail)); if (this.kn) this.off(...this.kn); this.knife(1); this.kset(T(60, 0, 0)); void tn;
      const S = Y.S, s0 = Y.len - tail, z0 = s0 - Y.len / 2, wf = S.T(s0 - th * 3, 0) / cos(fi); this.pit = min(1.5, wf * .42); this.zf = Y.len / 2 + .6; const zt = this.zf + this.pit * (n - 2) + .5, zh = -Y.len * .10; void z0;
      this.camTo({ wx: max(Y.w * .66, 3.6), wz: (zt - zh) / 2, el: 1.02, at: [.2, .4, (zt + zh) / 2], fx: .95 }, 560); this.vz = (zt + zh) / 2; this.pn = 0; this.next();
    }
    next() { if (this.st === 'slice') this.nextSlice(); else if (this.st === 'chunk') this.nextChunk(); }
    nextSlice() {
      const Y = this.Y, S = Y.S, i = this.tot - this.left, th = this.th[i], s1 = this.sE, s0 = s1 - th, l2 = Y.len / 2, fi = this.phi, tn = Math.tan(fi), K = kindOf(this.U.f), tt = S.T(s0, 0), yr = tt * .5, zc = s0 - l2, sb = S.b(s0), sa = S.a(s0), petal = this.kit.style === 'petal', Lb = max(3.4, tt * tn * 1.7); let sl = null, sk = null;
      const M = (s) => X(T(0, 0, s - l2), Ry(-PI / 2)), tail = i === 0; void K; void petal;
      const split = () => {
        if (sl) return; const fr = this.add(piece(S, 0, s0, { n: 60, m: 100, e: 9, er: 22, warp: slant(Y), skin: this.gp, sh: (s, y) => (yr - y) * tn * ss(0, 1, 1 - (s0 - s) / Lb) }), 'flesh', this.fu, M(s0 / 2));
        sl = this.slab(s0, s1, fi, { sd: i + 1, skin: this.gp }); sl.a0 = PI / 2 - fi; this.off(this.fr); this.fr = fr;
        if (this.on && this.sh) { const L = this.L, o = this.sh, xa = Y.xh + s0 / L, pl = [1, 0, tn, -(xa + yr * tn / L)]; sk = this.R.fishy(this.U.s, { nf: 1, part: o.part }); sk.b = sk.m = o.b; sk.cut = [pl, [0, 0, 1, -.014], o.cut[3] || o.cut[2]]; o.cut = [o.cut[0], o.cut[1], [-pl[0], 0, -pl[2], -pl[3]], pl.map((v) => -v)]; o.cut.length = 3; this.R.add(sk); }
      };
      const ze = zc + yr * tn, a0 = PI / 2 - fi, zi0 = this.zf + (i - 1) * this.pit, dl = i < this.tot - 1 ? this.th[i + 1] : 0, pose = (a, y, z, x, w) => { sl.m = X(T(x || 0, y, z), Ry(w || 0), Rx(a), Ry(PI / 2)); if (sk) sk.m = M4.mul(X(T(x || 0, y, z), Ry(w || 0), Rx(a - a0), T(0, 0, -ze)), sk.b); };
      const kn = (p) => { const u = ss(.04, .92, p), y = lerp(tt + 1.4, .03, u); this.kset(X(T(-(sb + 9.4) + 6.8 * p + 27, y, zc + (yr - y) * tn + .015), Ry(.02), Rx(-fi - .02))); };
      this.job = { p: 0, A: [sa + 1.9, tt * .9, zc - (tt * .4) * tn], B: [-sb - 1.1, tt * .9, zc - (tt * .4) * tn], two: 1, ms: 380, bz: tail ? 50 : 35, set: (p) => { if (p > .03) split(); kn(p); if (sl) pose(a0 * (1 - .22 * ss(.35, 1, p)), .02 + .10 * ss(.3, 1, p), ze + .16 * ss(.3, 1, p)); }, done: (nx) => {
        split(); this.sE = s0; const k0 = this.kl, jx = ((i * 5) % 3 - 1) * .16, jw = ((i * 7) % 5 - 2) * .022, W1 = tt / cos(fi), tk = th * cos(fi), up = i > 1 ? tk * .95 : 0, x0 = this.pit * .30, p0 = this.pn, zi = zi0 - p0 - dl, on1 = this.cuts.filter(Boolean), b1 = on1.map((o) => o.m), pan = (q) => { this.pn = p0 + dl * q; on1.forEach((o, j) => (o.m = M4.mul(T(0, 0, -dl * q), b1[j]))); this.view = Object.assign({}, this.view, { at: [this.view.at[0], this.view.at[1], this.vz - this.pn] }); this.cam(); };
        this.play(tail ? 330 : 420, (t) => { const q = ss(0, .8, t), r = ss(.42, 1, t); pan(ss(.15, 1, t)); if (tail) { pose(a0 * (.78 - .78 * q), .12 + 2.2 * sin(PI * q), ze + .16 + 1.5 * q, -24 * q * q, .5 * q); } else { pose(lerp(a0 * .78, 0, q), lerp(.12, .02, q) + (1.2 + up) * sin(PI * q), lerp(ze + .16, zi, q), jx * q, jw * q); if (!sk) sl.dr = [x0, W1 * .62, up * q, 0]; else pose(lerp(a0 * .78, Math.atan(up / W1), q), lerp(.12, .02, q) + (1.2 + up) * sin(PI * q), lerp(ze + .16, zi, q), jx * q, jw * q); } this.kset(X(T(17 * r, 1.0 * sin(PI * q) + 2.6 * r, (zi - ze) * .6 * q), T(0, 0, ze), Rx(-.42 * q), T(0, 0, -ze), k0)); }, () => { if (tail) this.off(sl, sk); else this.cuts.push(sl, sk); this.ksoft(); nx(); }, { e: (t) => t }); } };
      kn(0);
    }

    /* 얇은 한 점. 눕힌 자리표: x 0(뼈 쪽) → 위(껍질 쪽), y 두께, z 등 쪽 */
    slab(s0, s1, fi, o) {
      o = o || {}; const S = o.S || this.Y.S, c = cos(fi), tn = Math.tan(fi), th = s1 - s0, yr = S.T(s0, 0) * .5, K = kindOf(this.U.f), petal = this.kit.style === 'petal';
      return this.add(piece(S, s0, s1, { n: o.n || 64, e: o.e || 8, thin: 1, m: 8, er: o.er || 6, oh: o.oh, wob: o.wob == null ? .06 : o.wob, sd: o.sd || 0, skin: o.skin, tk: c, cut: o.cut, cw: o.cw, cd: o.cd, uv: o.uv, qs: (s, y) => (yr - y) * tn, warp: o.wp ? (p, s, h, d) => o.wp([p[1], p[0] + th / 2, -p[2]], d) : (p) => [p[1] / c, (p[0] + th / 2) * c, -p[2]] }), 'flesh', Object.assign({}, o.u || this.fu, { uFx: [K.fx[0], .95 * (K.gs || 1), K.fx[2], K.op * (o.op || (petal ? .85 : 1))], uCf: 1 }), M4.id(), { al: 1 });
    }
    /* 통째로 토막 내기: 세꼬시, 오징어, 문어, 가오리 */
    stChunk() { const U = this.U, m = this.fi.q.m, seg = !!this.hd, n = 5, lo = this.fi.q.md.lo, hi = this.fi.q.md.hi; this.tot = this.left = n; const a = seg ? this.Y.xh : m.kd === 2 && !this.up ? (m.B.sx || .38) + .02 : lo[0], b = seg ? this.Y.xt : hi[0]; void U; this.xs = Array.from({ length: n }, (_, i) => lerp(b, a, (i + (seg ? .55 : .8)) / (n + (seg ? .25 : .6)))); this.segs = [{ it: this.fi, x1: 9, z: 0 }]; if (this.kn) this.kset(T(60, 0, 0)); this.next(); }
    nextChunk() {
      const i = this.tot - this.left, xc = this.xs[i], L = this.L, R = this.R, md = this.fi.q.md, m = md.m, up = this.up, P = M4.pt(this.B0, up ? [xc * L, 0, 0] : [xc * L, 0, 0]), w0 = up ? 9 : max(2, md.hi[1] * L), w1 = up ? 9 : max(2, -md.lo[1] * L), tt = up ? 7 : this.y0 * 2, cur = this.fi; let nw = null;
      const split = () => { if (nw) return; nw = R.fishy(this.U.s, {}); nw.b = cur.b; nw.m = cur.m; const old = cur.cut || []; nw.cut = [[1, 0, 0, -xc], ...old.filter((q) => q[0] < 0).slice(0, 1)]; cur.cut = [...old.filter((q) => q[0] > 0).slice(0, 1), [-1, 0, 0, xc]]; R.add(nw); this.tails = this.tails || []; const g = [nw]; if (cur.capT) { g.push(cur.capT); cur.capT = null; } this.tails.push(g); if (!up && m.surf && m.B && !(m.kd === 1)) { const c = this.add(capMesh(this.Y, xc, 0, 1), 'flesh', flesh(this.U.s, this.U.f, { w: this.Y.w * .5, t: 3 }), X(this.B0, Rx(-PI / 2))); cur.capT = c; } };
      const kn = (p) => { const c = P; this.kset(X(T(c[0] - w1 - 7.5 + 6 * p + 27 * this.ks, lerp(tt + 2.2, .02, ss(.05, .88, p)), c[2]), Ry(.03), Rx(-.45))); };
      this.job = { p: 0, A: [P[0] + w0 + 1.2, tt * .6, P[2]], B: [P[0] - w1 - 1.2, tt * .6, P[2]], two: 1, ms: 340, bz: [40, 20, 40], set: (p) => { if (p > .03) split(); kn(p); }, done: (nx) => { split(); const k0 = this.km, l = this.tails, b0 = l.map((g) => g.map((o) => o.m)); this.play(240, (t) => { l.forEach((g, j) => g.forEach((o, q) => { o.m = M4.mul(T(0, 0, .62 * t), b0[j][q]); })); this.kset(X(T(1, 2.4 * t, 0), k0)); }, nx); } }; kn(0);
    }
  }
  /* ───── 그릇에 담기 ───── */
  const UP = [0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1];/* 눕힌 자리표를 세운다: x 위, y 보는 쪽, z 오른쪽 */
  /* 두툼한 토막의 옆모습: 왼쪽이 두껍고 오른쪽으로 얇아진다 */
  const loaf = (w, t, k) => ({ a: () => w * .5, b: () => w * .5, T: (s, h) => { const x = h / w + .5; return t * (.62 + .38 * ss(-.06, .36, x)) * (1 - (k || 0) * ss(.46, 1.05, x)) * (1 + .035 * sin(h * 1.3 + s)); } });
  Object.assign(Stage.prototype, {
    wipeAll() { const R = this.R; R.items.forEach((o) => { if (o.g && !o.keep) R.free(o.g); }); R.clear(); this.kn = this.fi = this.hd = this.fr = this.sh = null; this.an.length = 0; },
    keep(k, f) { const e = this.e; e.kp = e.kp || {}; return e.kp[k] || (e.kp[k] = this.R.mesh(f())); },
    /* 접시에서 비운 뒤 */
    serve(n) {
      const sty = this.kit.style, kind = sty === 'petal' ? 'dish' : sty === 'segosi' || sty === 'noodle' || sty === 'octo' ? 'heap' : 'bowl'; this.gl.className = 'cutl'; this.job = null; this.wide = false; this.sv = 1; this.up = 0; this.busy = true; this.start = null; this.cv.onpointerdown = this.cv.onpointermove = this.cv.onpointerup = this.cv.onpointercancel = null;
      const go = () => { if (this.dead) return; this.wipeAll(); this.bits = []; this.R.look = Object.assign(new0(), { r: 11.5, key: [-8, 30, -19], kw: 8, kd: 5, b1: 19, b2: 20, b: [1, 21, 8, 5], gc: [.05, .05, .06], fl: [.075, .078, .088], ex: 1.12, f2: .62, wl: .5, vg: .30 }); this.slate(); const t0 = performance.now(); this[kind](n); this.tb = performance.now() - t0; this.size(); this.side(); this.busy = false; };
      if (this.quick) go(); else { this.cv.classList.remove('on'); this.wait(200, () => { go(); this.land(); }); }
      return kind === 'bowl' ? this.many(n) : n;
    },
    /* 곁들임: 간장 종지 */
    side() {
      const w = [0, 0, 0]; const g = this.keep('jong', () => lathe([[0, .22], [1.5, .24], [1.95, .45], [2.18, .95, 1], [2.22, 1.02, 1], [2.3, 1.0, 1], [2.3, .92, 1], [2.05, .3], [1.5, .04], [0, 0]].flatMap((q, i, a) => i < a.length - 1 ? [0, .5].map((t) => [lerp(q[0], a[i + 1][0], t), lerp(q[1], a[i + 1][1], t), lerp(q[2] || 0, a[i + 1][2] || 0, t)]) : [q]), 64)), so = this.keep('soy', () => lathe([[0, .60], [2.03, .60], [2.04, .55], [0, .55]], 48));
      this.add(g, 'hard', { uMt: 3, uC1: lin('#22201f'), uC2: lin('#2a2523'), uHp: [0, 0, 0, 0] }, T(...w), { keep: 1 }); this.add(so, 'hard', { uMt: 6, uC1: lin('#0b0402'), uC2: lin('#170702'), uHp: [0, 0, 0, 0] }, T(...w), { keep: 1, no: 1 }); this.jg = this.R.items.slice(-2); this.place();
    },
    place() { if (!this.jg || !this.R.items.includes(this.jg[0])) return; const w = this.wide ? this.view.dp : this.R.ray(.835, .165, 0); this.jg.forEach((o) => { o.m = o.b = T(w[0], 0, w[2]); o.c = null; }); this.dip = [w[0], .9, w[2]]; this.R.touch(); },
    /* 한 점씩 내려앉는다 */
    land() {
      if (calm.matches || D.hidden || this.quick) return; const l = this.bits; this.busy = true; l.forEach((b) => b.l.forEach((o) => { o.mv = 1; o.hide = 1; o.z0 = o.m; })); this.R.touch(); let k = 0; const gap = l.length > 12 ? 46 : 95;
      l.forEach((b, i) => this.wait(260 + i * gap, () => { if (!b.l[0].mv) return; b.l.forEach((o) => (o.hide = 0)); if (i % (l.length > 12 ? 3 : 1) === 0) FT.snd('nib'); this.play(240, (t) => { b.l.forEach((o) => (o.m = M4.mul(T(0, 4.2 * (1 - t) * (1 - t), 1.2 * (1 - t)), o.z0))); }, () => { if (++k === l.length) this.settle(() => { l.forEach((q) => q.l.forEach((o) => { o.mv = 0; })); this.busy = false; this.go(); this.guess(); }); }, { mv: 1, e: (t) => t }); }));
    },
    /* 화면에서 가까운 한 점 */
    near(x, y) { let b = -1, d = 1e9; this.bits.forEach((q, i) => { if (q.gone) return; const a = this.R.at(q.p), e = hypot(a[0] * this.U.w - x, a[1] * this.U.h - y); if (e < d) { d = e; b = i; } }); return b; },
    last() { for (let i = this.bits.length - 1; i >= 0; i--) if (!this.bits[i].gone) return i; return -1; },
    /* 젓가락 */
    stix() { const g = this.keep('stix', () => lathe([[0, 0], [.12, .02], [.15, .4], [.17, 3], [.24, 9], [.32, 16], [.36, 22], [.3, 22.2], [0, 22.2]], 20)); if (!this.sx || !this.R.items.includes(this.sx[0])) this.sx = [0, 1].map(() => this.add(g, 'hard', { uMt: 9, uC1: lin('#3a1410'), uC2: lin('#1c0f0c'), uHp: [.35, .5, .55, .12] }, null, { keep: 1, mv: 1 })); this.sx.forEach((o) => { o.hide = 0; o.mv = 1; }); return this.sx; },
    /* 집어서 간장에 찍고 입으로 */
    eat(i, fast, end) {
      const R = this.R, b = this.bits[i]; if (!b || b.gone) return end(); b.gone = 1; const out = () => { this.off(...b.l); if (this.sx) this.sx.forEach((o) => (o.hide = 1)); this.go(); end(); if (!fast) this.guess(); }; if (D.hidden || this.quick) return out();
      const need = fast ? 6 : 13, t0 = performance.now(), ready = () => { const q = R.nx, t = performance.now() - t0; return !q || q.n > need || (t > (fast ? 260 : 850) && q.n > 3) || t > 2500; }, lift = () => { const ok = R.swap(); b.l.forEach((o) => { o.mv = 1; o.z0 = o.m; }); if (!ok) R.touch(); };
      R.ahead(b.l, 1); this.go(); if (calm.matches) { const w = () => { if (this.dead) return; if (D.hidden || ready()) { lift(); out(); } else setTimeout(w, 30); }; return w(); }
      const sx = this.stix(), c = b.p, d = !fast && this.dip, wd = b.w || .5, P = [[c[0], c[1], c[2]], [c[0] * .8, c[1] + 4.2, c[2] + 1], ...(d ? [[d[0], d[1] + 1.5, d[2]], [d[0], d[1] + 3.6, d[2]]] : []), [.6, 15, 17]], W = fast ? [130, 190] : d ? [260, 330, 190, 330] : [260, 380], A = W.reduce((x, y) => x + y, 0), pre = fast ? 60 : 190;
      const hold = (p, a, op, mv) => { sx.forEach((o, j) => { const s = j ? 1 : -1; o.m = X(T(p[0] + .1, p[1] - .25, p[2]), Rz(-.80), Rx(-.42), T(0, 0, s * (wd * .5 + .12 + op)), Rx(s * (.035 + op * .03))); }); if (mv) b.l.forEach((o) => { o.m = X(T(p[0], p[1], p[2]), Rz(a * .25), Rx(a), T(-c[0], -c[1], -c[2]), o.z0); }); }, near = (q) => { hold(c, 0, .9 * q); if (q) sx.forEach((o) => (o.m = M4.mul(T(4 * q, 5 * q, 0), o.m))); };
      const go = () => { lift(); let dd = 0; this.play(A, (t) => { let e = t * A, j = 0; while (j < W.length - 1 && e > W[j]) e -= W[j++]; const q = ss(0, 1, clamp(e / W[j], 0, 1)), p = P[j].map((v, k) => lerp(v, P[j + 1][k], q)); if (d && j === 2 && !dd) { dd = 1; FT.snd('drip'); } hold(p, d ? (j === 1 ? -.5 * q : j === 2 ? -.5 : j === 3 ? -.5 + .3 * q : 0) : 0, 0, 1); }, out, { mv: 1, e: (t) => t }); };
      const hang = () => (ready() ? go() : void this.play(50, () => near(0), hang, { mv: 1 })); this.play(pre, (t) => near(1 - t), hang, { mv: 1 });
    },
    /* 다 내려앉은 그림을 뒤에서 다듬은 다음 바꿔 끼운다 */
    settle(end) { const R = this.R, t0 = performance.now(); if (calm.matches || D.hidden || this.quick) { end(); R.touch(); return; } R.ahead([], 1, 1); const w = () => { const q = R.nx; if (this.dead) return; if (!q) { end(); R.touch(); return; } if (q.n > 14 || (performance.now() - t0 > 900 && q.n > 3)) { R.swap(); end(); return; } this.play(40, () => {}, w, { mv: 1 }); }; w(); },
    /* 단추를 누르면 집을 조각을 어림해 두고, 그 조각을 뺀 그림을 쉬는 동안 미리 그려 둔다 */
    guess() { const i = this.last(); if (i >= 0 && !this.dead) { this.R.ahead(this.bits[i].l); this.go(); } },
    slate() { this.add(this.keep('slate', () => grid(seq(2, -90, 90), seq(2, -90, 90), (x, z) => [x, 0, z, 0, 0, 0, 0, 1])), 'hard', { uMt: 4, uC1: lin('#40434f'), uC2: lin('#4e505c'), uHp: [0, 0, 0, 0] }, null, { no: 1, keep: 1 }); },
    /* 까만 옹기 그릇에 얼음 */
    /* 얼음 조각이 살을 뚫으면 밀어낼 거리, 안 닿으면 null */
    poke(g, M, l) {
      const v = g.v, st = W.ST; if (!g.rr) { let r = 0; for (let i = 0; i < v.length; i += st) r = max(r, hypot(v[i], v[i + 1], v[i + 2])); g.rr = r * 1.9; } for (const b of l) {
        const m = b.b, q = b.z3; if (!b.cc) { b.cc = M4.pt(m, [q[0] / 2, q[1] / 2, 0]); b.cr = hypot(q[0], q[1] + .4, q[2]) / 2 + .2; } if (hypot(M[12] - b.cc[0], M[13] - b.cc[1], M[14] - b.cc[2]) > g.rr + b.cr) continue; const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], w = q[2] / 2; for (let i = 0; i < v.length; i += st) { const p = M4.pt(M, [v[i], v[i + 1], v[i + 2]]), x = p[0] - m[12], y = p[1] - m[13], z = p[2] - m[14]; for (let j = 0; j < 3; j++) { const d = x * m[j * 4] + y * m[j * 4 + 1] + z * m[j * 4 + 2]; if (d < lo[j]) lo[j] = d; if (d > hi[j]) hi[j] = d; } }
        const A = [-.1, -.12, -w - .1], Z = [q[0] + .15, q[1] + .30, w + .1]; if (hi[0] < A[0] || lo[0] > Z[0] || hi[1] < A[1] || lo[1] > Z[1] || hi[2] < A[2] || lo[2] > Z[2]) continue;
        let best = null; [[1, Z[1] - lo[1]], [1, A[1] - hi[1]], [2, Z[2] - lo[2]], [2, A[2] - hi[2]], [0, A[0] - hi[0]]].forEach(([j, f]) => { if (!best || abs(f) < abs(best[1])) best = [j, f * 1.02]; }); const [j, f] = best; return [m[j * 4] * f, m[j * 4 + 1] * f, m[j * 4 + 2] * f, abs(f)];
      }
      return null;
    },
    pot(avoid, sl) {
      const g = this.keep('pot', () => { const P = [[0, .5], [4.4, .5], [5.2, .8], [5.75, 1.6], [6.0, 3.2], [6.05, 5.2, 1], [6.1, 5.55, 1], [6.25, 5.72, 1], [6.45, 5.75, 1], [6.62, 5.62, 1], [6.7, 5.35, 1], [6.72, 4], [6.6, 2.4], [6.3, 1], [5.9, .25], [5.6, .02], [0, 0]], Q = []; for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 4; k++) Q.push([lerp(P[i][0], P[i + 1][0], k / 4), lerp(P[i][1], P[i + 1][1], k / 4), lerp(P[i][2] || 0, P[i + 1][2] || 0, k / 4)]); Q.push(P[P.length - 1]); return lathe(Q, 96, { w: (a, y, r) => (r > 3 ? .035 * sin(a * 3 + 1) + .02 * sin(a * 7 + y) : 0) }); });
      this.add(g, 'hard', { uMt: 3, uC1: lin('#1d1c1e'), uC2: lin('#1d1c1e'), uHp: [0, 0, 0, 0] }, null, { keep: 1 });
      const N = FT.rng('ice3'), ey = sin(.95), ez = cos(.95), inner = (y) => 5.98 - 1.6 * pow(max(0, 1 - y / 3.2), 2), pile = (m, y0, dy, k0, k1, hi, fz) => { const L = []; for (let i = 0; i < m; i++) { const k = k0 + N() * k1, a = N() * TAU, u = sqrt(N()), y1 = y0 - N() * dy, r = u * (inner(y1) - k * (y0 < 4.5 ? 1.45 : 1.0)), x = cos(a) * r, z = sin(a) * r, y = y1 + hi(x, z) - r * r * .008; N.s = N(); N.f = N() < fz ? .45 + N() * .4 : N() * .10; if (avoid && avoid(x, y, z, k)) continue; const g = shard(N, k); let M = X(T(x, y, z), Ry(N() * 6.3), Rx(N() * 6.3), M4.sc(1, 1 + N() * .9, .6 + N() * .5)); if (sl) { let r = this.poke(g, M, sl), t = 0; while (r && r[3] < k * 2.4 && t++ < 4) { M = M4.mul(T(r[0], r[1], r[2]), M); r = this.poke(g, M, sl); } if (r || hypot(M[12], M[14]) > inner(M[13]) - k * .55 || M[13] > y + .7) continue; } { let out = 0; for (let j = 0; j < g.v.length; j += W.ST) { const p = M4.pt(M, [g.v[j], g.v[j + 1], g.v[j + 2]]), r = hypot(p[0], p[2]); if ((p[1] < 5.5 && r > 6.25) || r > 6.9 || (p[1] < 2 && r > 5.6)) { out = 1; break; } } if (out) continue; } L.push([M[13] * ey + M[14] * ez, g, M]); } L.sort((p, q) => p[0] - q[0]); return join(L.map((q) => [q[1], q[2]]), 1); }, IU = { uC1: lin('#1b2026') }, hill = (x, z) => 1.1 * ss(1.5, -5, z) + .8 * ss(1.5, 5, x) + .25 * sin(x * 1.1 + z);
      const av = avoid; avoid = null; this.add(pile(90, 4.1, .7, .95, .45, () => 0, .06), 'ice', Object.assign({ uOp: 1 }, IU), null, { no: 1 }); avoid = av; this.add(pile(170, 5.0, 1.3, .78, .50, hill, .07), 'ice', Object.assign({ uOp: 1 }, IU), null, { no: 1 }); this.add(pile(sl ? 340 : 230, 5.6, .8, .42, .72, hill, .05), 'ice', Object.assign({ uOp: 0 }, IU), null, { no: 1, al: 1, cull: 0, up: -50 });
    },
    /* 껍질 없는 흰살은 얇게 썬다 */
    lean() { const K = kindOf(this.U.f); return !this.kit.skinOn() && !(K.gp > 0) && /^(white|clear|gray|pink|silver|ray)$/.test(this.U.f.k); },
    many(n) { return this.lean() ? min(10, max(9, n + 2)) : min(n, 8); },
    bowl(n) {
      const s = this.U.s, f = this.U.f, K = kindOf(f), sty = this.kit.style, on = this.kit.skinOn(), sil = on || K.gp > 0, wd = 8.0, ht = 3.3; this.view = { wx: 7.05, wz: 6.4, wy: 3.4, el: .95, at: [0, 5.0, -.4], fx: .97, lens: .42, dp: [4.9, 0, 9.3] }; void sty; n = this.many(n); const fine = this.lean();
      const na = min(6, max(3, round(n * .56))), nb = n - na, C0 = (s.art && s.art.c) || ['#4c6470', '#a3b5bc', '#eef1ee'], oh = -wd * .27, base = flesh(s, f, { w: 12, t: ht, da: wd * .5 - oh, db: wd * .5 + oh, rw: fine ? 1.05 : 1.75, rh: fine ? .95 : 1.25, cov: on ? .95 : .66, ln: .7, cb: .40, a: K.pa, b: K.pb, tk: [1, .985, .975], rf: K.pr == null ? .75 : K.pr, fm: K.fm ? .8 : 0 });
      const mg = (a, b, t) => lin(a).map((v, i) => lerp(v, lin(b)[i], t)), gold = '#d9d2ae', UA = sil ? { uK0: mg(C0[1], gold, .25), uK1: mg(C0[2] || C0[1], gold, .35), uK2: mg('#f4f2ea', gold, .30) } : null, UY = sty === 'yubiki' ? { uK0: lin(C0[0]), uK1: mg(C0[0], C0[1], .55), uK2: mg(C0[1], '#f6efe6', .55), uSn: [1.25, .30, .27, 0], uSr: 0 } : null, UB = sil && !on ? { uK0: mg(C0[0], '#46514e', .72), uK1: mg(C0[0], '#8d9a93', .74), uK2: mg(C0[1], '#c3c9bd', .66), uSn: [.80, .88, .15, 0], uSr: .86 } : null;
      /* 칼집은 껍질 쪽 왼끝에서 오른끝까지. 자리는 양 끝점으로 정한다: [왼 x, y, z, 오른 x, y, z, 뒤로 눕힘] */
      const FA = [[-2.7, 9.1, -4.9, 2.4, 7.2, -3.9, -.02], [-4.2, 8.5, -3.5, 2.8, 6.8, -2.9, .08], [-5.0, 7.95, -1.8, 3.0, 6.5, -1.9, .20], [-5.4, 7.0, .1, 2.8, 6.3, -.9, .42], [-5.25, 6.25, 1.9, 2.2, 6.1, .2, .70]], FB = [[-2.6, 8.75, -1.9, 3.5, 7.0, -1.2, .30], [-3.7, 7.85, -.2, 3.4, 6.95, -.1, .60], [-2.9, 7.1, 1.5, 4.3, 6.35, 1.35, .92]];
      const on2 = (F, q) => { const u = q * (F.length - 1), i = min(F.length - 2, floor(u)), t = u - i; return F[i].map((v, j) => lerp(v, F[i + 1][j], t)); };
      const mk = (e, o) => { const a = [e[3] - e[0], e[4] - e[1], e[5] - e[2]], w = hypot(...a), z = a.map((v) => v / w), c = [(e[0] + e[3]) / 2, (e[1] + e[4]) / 2, (e[2] + e[5]) / 2], S = loaf(w, ht * (o.k || 1), o.tp || .14), tt = ht * (o.k || 1), u0 = [0, cos(e[6]), -sin(e[6])], dt = u0[0] * z[0] + u0[1] * z[1] + u0[2] * z[2], x0 = u0.map((v, i) => v - z[i] * dt), xl = hypot(...x0), x = x0.map((v) => v / xl), y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]], it = this.slab(o.s0, o.s0 + o.th, 0, Object.assign({ S, e: 13, er: 15, oh, wp: (p) => { const x = clamp(p[0] / tt, 0, 1), z = p[2] / w * 2, k = lerp(o.wt || .5, 1, ss(-.1, .85, x)); return [p[0] - (o.sh || 0) * clamp(p[1] / o.th, 0, 1) * ss(.35, 1, x), o.th - (o.th - p[1]) * k - (o.ar || 0) * z * z + (o.tw || 0) * z * (x - .5) + .09 * sin(p[2] * 1.1 + o.sd * 2.1) * (1 - x * .6), p[2]]; } }, o, { cut: o.cut ? o.cut(w) : null, u: Object.assign({}, base, o.u) })); it.m = it.b = X([x[0], x[1], x[2], 0, y[0], y[1], y[2], 0, z[0], z[1], z[2], 0, c[0], c[1], c[2], 1], T(-tt * .90, -o.th, 0)); it.c = c; it.dr = o.dr; it.z3 = [tt, o.th, w]; this.bits.push({ l: [it], p: c }); return it; };
      const cuts = (w) => { const c = []; for (let h = -w / 2 + 1.05; h < w / 2 - .5; h += 1.22) c.push(h); return c; };
      for (let i = 0; i < na; i++) { const q = na > 1 ? i / (na - 1) : 0; mk(on2(FA, q), { s0: 3 + i * 1.9, th: (fine ? 1.08 : 1.60) + .12 * sin(i * 2.3), sh: .55, skin: sil ? 1 : 0, cut: sil ? cuts : null, cw: .075, cd: .30, sd: i, wob: .08, n: 78, u: UY || UA, ar: .28, tw: .22 - .3 * q, wt: .6 }); }
      for (let i = 0; i < nb; i++) { const q = nb > 1 ? i / (nb - 1) : 0; mk(on2(FB, q), { s0: 11 + i * 1.7, th: fine ? .86 : 1.22, k: 1.28 + .06 * sin(i * 1.7), tp: .36, sh: 1.35, skin: sil ? 1 : 0, sd: i + 6, wob: .10, n: 78, u: Object.assign({ uRd: [K.rd[0] * 1.55, K.rd[1] * 2.6, K.rd[2] * 1.5, K.rd[3]] }, UB || UY || UA), ar: -.10 - .16 * q, tw: .34, wt: .34 }); }
      this.pot(null, this.bits.map((b) => b.l[0]));
      this.cam();
    },
  });
  Object.assign(Stage.prototype, {
    /* 도자기 접시에 비치도록 얇게 떠서 꽃처럼 */
    dish(n) {
      const s = this.U.s, f = this.U.f, K = kindOf(f); this.view = { wx: 8.7, wz: 8.6, wy: 1.2, el: 1.02, at: [0, 1.0, .9], fx: .97, lens: .40, dp: [5.7, 0, 10.4] }; this.R.look.r = 13; this.R.look.ex = 1.24;
      const g = this.keep('plate', () => { const P = [[0, .42], [3, .42], [5.6, .44], [6.6, .52], [7.5, .82], [8.2, 1.14, 1], [8.34, 1.20, 1], [8.42, 1.16, 1], [8.36, 1.05, 1], [7.6, .62], [5.6, .14], [5.0, .02], [0, 0]], Q = []; for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 4; k++) Q.push([lerp(P[i][0], P[i + 1][0], k / 4), lerp(P[i][1], P[i + 1][1], k / 4), lerp(P[i][2] || 0, P[i + 1][2] || 0, k / 4)]); Q.push(P[P.length - 1]); const g = lathe(Q, 120), v = g.v, st = W.ST; for (let i = 0; i < v.length; i += st) { const x = v[i], z = v[i + 2]; v[i + 8] = v[i + 4] < -.1 ? 1 : 0; v[i + 6] = hypot(x, z) / 8.42; v[i + 7] = Math.atan2(z, x) / TAU + .5; } return g; });
      this.add(g, 'hard', { uMt: 5, uC1: lin('#c9d6e2'), uC2: lin('#23478c'), uHp: [8.4, 0, 0, 0] }, null, { keep: 1 });
      const w = 4.0, t0 = 5.0, th = .27, S = { a: () => w * .5, b: () => w * .5, T: (q, h) => { const x = h / (w * .5); return t0 * (1 - .30 * pow(abs(x), 2.4)) * (1 + .05 * sin(h * 2.1 + q * 3)); } }, N = FT.rng('kk' + s.id), nc = min(3, max(1, round(n * .12))), ni = round((n - nc) * .37), no = n - nc - ni;
      const base = flesh(s, f, { w: 12, t: t0, da: w * .5, db: w * .5, rw: 1.2, rh: 1.1, a: K.pa, b: K.pb, tk: [1, 1, 1], cb: .34 }); if (f.k === 'clear') { base.uCa = lin('#fdf1ea').map((v) => v * 1.55); base.uCb = lin('#f0a79c').map((v) => v * 1.45); }
      const ring = (m, r, k, y, lift, a0) => { for (let i = 0; i < m; i++) { const a = a0 + i / m * TAU, sd = N() * 9, it = this.slab(sd + 2, sd + 2 + th, 0, { S, e: 5, er: 6, n: 46, sd, wob: .05, op: f.k === 'clear' ? .58 : .78, u: base, wp: (p) => { const x = clamp(p[0] / t0, 0, 1), z = p[2] / w * 2; return [p[0], p[1] * lerp(.7, 1, x) + .20 * z * z * (1 - x * .5) + .34 * ss(.55, 1, x) * (1 + .4 * sin(p[2] * 2.3 + sd)) + .05 * sin(p[2] * 3.1 + sd * 2) + .10 * sin(p[0] * 1.7 + sd), p[2]]; } }), m0 = X(T(cos(a) * r, y + i / m * .04, sin(a) * r), Ry(-a + (N() - .5) * .12), Rz(lift), Rx(.17), Sc(k)); it.m = it.b = m0; const p = M4.pt(m0, [t0 * .55, .3, 0]); it.c = p; it.up = r < 1 ? 1 : 0; this.bits.push({ l: [it], p, w: .5 }); } };
      ring(no, 2.15, 1, .50, .08, .2); ring(ni, .75, .84, .78, .30, .5); ring(nc, -.55, .58, 1.20, .62, .1); this.cam();
    },
    /* 얼음 그릇에 수북이: 세꼬시, 오징어채, 문어숙회 */
    heap(n) {
      const s = this.U.s, f = this.U.f, K = kindOf(f), sty = this.kit.style, N = FT.rng('hp' + s.id); this.view = { wx: 7.05, wz: 6.4, wy: 3.4, el: .95, at: [0, 5.0, -.4], fx: .97, lens: .42, dp: [4.9, 0, 9.3] };
      const spot = (i, m, r0) => { const q = (i + .5) / m, r = r0 * sqrt(1 - q) * (.92 + .16 * N()), a = i * 2.39996; return [cos(a) * r, 5.75 + 1.75 * (1 - pow(r / r0, 1.6)) + .12 * N(), sin(a) * r * .92 + .1]; };
      if (sty === 'segosi') {
        const w = 3.5, t0 = 1.75, th = .42, S = { a: () => w * .5, b: () => w * .5, T: (q, h) => { const x = h / (w * .5); return t0 * pow(max(.02, 1 - pow(abs(x), 2.3)), .62) * (x > 0 ? 1 - .10 * x : 1); } }, base = flesh(s, f, { w: 5, t: t0, da: w * .5, db: w * .5, rw: .9, rh: .8, cov: .97, a: K.pa, b: K.pb, tk: [1, 1, 1], cb: .34, sr: .2 }), bg = this.keep('bone', () => lathe([[0, .24], [.16, .24], [.2, .21], [.2, -.21], [.16, -.24], [0, -.24]], 14));
        for (let i = 0; i < n; i++) { const p = spot(i, n, 3.9), sd = N() * 9, it = this.slab(sd + 2, sd + 2 + th, 0, { S, e: 4, er: 9, n: 44, sd, wob: .05, skin: 2, op: 2.2, u: base }), M = X(T(...p), Ry(N() * TAU), Rx(-.25 - N() * .5), Rz((N() - .5) * .5), T(-t0 / 2, 0, 0)); it.m = it.b = M; it.c = p; const bn = this.add(bg, 'hard', { uMt: 9, uC1: lin('#e9dccb'), uC2: lin('#b9776b'), uHp: [.7, .8, .5, .25] }, X(M, T(t0 / 2, th / 2, -.12)), { keep: 1 }); it.z3 = [t0, th, w]; this.bits.push({ l: [it, bn], p, w: .5 }); }
      } else if (sty === 'octo') {
        const base = flesh(s, f, { w: 9, t: 2.6, da: 1.6, db: 1.6, rw: .1, cov: .97, a: K.pa, b: K.pb, tk: [1, 1, 1], cb: .3, K0: '#5e2036', K1: '#8a3a50', K2: '#a85a68', sr: .25, me: .02 });
        for (let i = 0; i < n; i++) { const p = spot(i, n, 4.0), r = 1.15 + .55 * N(), t0 = r * 2, sd = N() * 9, th = .34, S = { a: () => r, b: () => r, T: (q, h) => t0 * sqrt(max(.03, 1 - h * h / (r * r))) }, it = this.slab(sd + 2, sd + 2 + th, 0, { S, e: 2.6, er: 7, n: 40, sd, wob: .10, skin: 2, op: 2.4, u: base, wp: (q) => [q[0] + r - S.T(0, q[2]) / 2, q[1] + .10 * sin(q[2] * 3 + sd) + .08 * sin(q[0] * 4 + sd), q[2]] }), M = X(T(...p), Ry(N() * TAU), Rx(-.2 - N() * .45), Rz((N() - .5) * .6), T(-r, 0, 0)); it.m = it.b = M; it.c = p; it.z3 = [t0, th, r * 2]; this.bits.push({ l: [it], p, w: .5 }); }
      } else {
        const base = flesh(s, f, { w: 3, t: .4, a: K.pa, b: K.pb, tk: [.985, 1, 1.01], cb: .3, op: .92, gl: 1.25 }), US = [0, .0004, .010].concat(seq(22, .05, .95), [.990, .9996, 1]), sq = (v, p) => (v < 0 ? -1 : 1) * pow(abs(v), p), m = 13;
        for (let i = 0; i < n; i++) {
          const p = spot(i, n, 2.8), a0 = .42 + (N() - .5) * .85, bw = X(T(...p), Ry(a0)), far = (x, z) => { const q = M4.pt(bw, [x, 0, z]); return hypot(q[0], q[2]); }, ps = Array.from({ length: m }, (_, j) => {
            const o = [(N() - .5) * 1.1, .34 * floor(j / 5) * .8 + N() * .12, ((j % 5) - 2) * .50 + (N() - .5) * .34]; let l = 5.4 + N() * 1.5; const f1 = N() * 6, f2 = N() * 6, cr = .12 + N() * .42, w0 = (N() - .5) * .9, w1 = (N() - .5) * 1.5, hw = .19 + N() * .07, ht = .070 + N() * .02, tl = (N() - .5) * .34; for (let g = 0; g < 14; g++) { const x = l / 2, A = far(o[0] + x, o[2] + x * tl) > 5.45, B = far(o[0] - x, o[2] - x * tl) > 5.45; if (A && B) l -= .35; else if (A) o[0] -= .25; else if (B) o[0] += .25; else break; }
            const C = (u) => { const x = (u - .5) * l; return [o[0] + x, o[1] + .58 - .070 * x * x + .10 * sin(u * 7 + f2), o[2] + x * tl + cr * sin(u * 3.6 + f1)]; };
            return [grid(seq(14, 0, 1), US, (v, u) => { const c = C(u), e = C(u + .01), dx = e[0] - c[0], dz = e[2] - c[2], q = hypot(dx, dz) || 1, a = v * TAU, k = u === 0 || u === 1 ? 0 : u < .005 || u > .995 ? .90 : 1, X0 = sq(cos(a), .55) * hw * k, Y0 = sq(sin(a), .62) * ht * k, w = w0 + w1 * u, cx = X0 * cos(w) - Y0 * sin(w), cy = X0 * sin(w) + Y0 * cos(w); return [c[0] - dz / q * cx, c[1] + cy, c[2] + dx / q * cx, x5(c[0]), X0, .2, 0, .25, 0, 1]; }, { cu: 1 })];
          }), it = this.add(join(ps), 'flesh', base, X(T(...p), Ry(a0), Rz((N() - .5) * .22)), { al: 1 }); it.c = p; this.bits.push({ l: [it], p, w: 1.1 });
        }
      }
      if (this.bits[0].l[0].z3) this.pot(null, this.bits.map((b) => b.l[0])); else this.pot((x, y, z, k) => { const r = hypot(x, z); return r < 4.9 && y + k * .95 > 5.55 + 1.5 * (1 - pow(r / 5.2, 1.6)); }); this.cam();
    },
  });
  const x5 = (v) => v + 4;
  const new0 = () => ({ key: [-9, 30, -21], kw: 8, kd: 5, kc: [1.02, .985, .93], sc: [.30, .32, .37], gc: [.10, .07, .045], hz: [.055, .055, .06], sk: [.15, .155, .17], fl: [.075, .062, .052], b1: 22, b2: 9, b: [9, 27, 9, 7], f2: .34, wl: .55, ex: 1, vg: .30, bl: .10, r: 15 });

  FT.hoe = { KIND, flesh, Stage, body, engine, ok: () => !bad && !!engine(), warm: () => { if (!E && !bad && !(G.navigator && navigator.connection && navigator.connection.saveData)) engine(); }, open: (U, kit) => new Stage(U, kit), dbg: () => E };
})(window);
