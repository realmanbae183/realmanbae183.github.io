/* 살아 있는 어항. 폰 화면과 컴퓨터 배경화면이 같은 엔진을 쓴다.
   const t = new FT.Tank(canvas, {fps, dpr, pb}); t.setFish([{key, sp, len, img, hat}]); t.start(); */
(function (G) {
  'use strict';
  const FT = G.FT, { clamp, lerp, ss, dark, light } = FT.u, css = FT.css, mix = FT.mix, rgb = FT.rgb, rng = FT.rng, noise = FT.noise2;
  const PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.random;

  /* ───── 물빛: 시간대 ───── */
  const PAL = {
    day: { w: ['#a5e8d9', '#4bbab6', '#17818c', '#0d5b66'], sand: '#dccb9f', ray: '#f0fff8', ra: .5, dim: 0 },
    dawn: { w: ['#f8d8b8', '#93c9b8', '#318a8f', '#155762'], sand: '#d3bc98', ray: '#ffe7c9', ra: .44, dim: .05 },
    dusk: { w: ['#f6ae86', '#a3ab9e', '#31777e', '#134c56'], sand: '#c9a482', ray: '#ffcfa6', ra: .42, dim: .09 },
    night: { w: ['#459a8f', '#1d676a', '#0e464d', '#083037'], sand: '#7c8c7e', ray: '#c4eee0', ra: .2, dim: .22 },
  };
  const blendPal = (a, b, t) => ({ w: a.w.map((c, i) => mix(c, b.w[i], t)), sand: mix(a.sand, b.sand, t), ray: mix(a.ray, b.ray, t), ra: lerp(a.ra, b.ra, t), dim: lerp(a.dim, b.dim, t) });
  /* 우리나라 해 뜨고 지는 때를 어림잡아 물빛을 섞는다 */
  FT.sunTimes = function (d) { const n = (d - new Date(d.getFullYear(), 0, 0)) / 864e5, k = cos((n - 5) / 365 * TAU); return [6.5 + 1.25 * k, 18.6 - 1.25 * k]; };
  FT.waterAt = function (mode, env, d) {
    d = d || new Date();
    let p;
    if (PAL[mode]) p = PAL[mode];
    else {
      const h = d.getHours() + d.getMinutes() / 60, [r, s] = FT.sunTimes(d), st = [[r - 1.2, 'night'], [r - .1, 'dawn'], [r + .5, 'dawn'], [r + 1.7, 'day'], [s - 1.5, 'day'], [s - .3, 'dusk'], [s + .3, 'dusk'], [s + 1.3, 'night']];
      if (h <= st[0][0] || h >= st[7][0]) p = PAL.night;
      else { let i = 0; while (h > st[i + 1][0]) i++; p = blendPal(PAL[st[i][1]], PAL[st[i + 1][1]], (h - st[i][0]) / (st[i + 1][0] - st[i][0])); }
    }
    p = blendPal(p, p, 0);
    if (env === 'river') { p.w = p.w.map((c, i) => mix(c, ['#c9e2a4', '#6d9c62', '#3c6a45', '#244a35'][i], .42 - p.dim * .5)); p.sand = mix(p.sand, '#8f8767', .5); }
    return p;
  };
  FT.season = (d) => { const m = (d || new Date()).getMonth(); return m >= 2 && m <= 4 ? 'spring' : m <= 7 && m >= 5 ? 'summer' : m >= 8 && m <= 10 ? 'autumn' : 'winter'; };

  /* ───── 바위: 높이 지도를 만들고 빛을 비춘다 ───── */
  const rockCache = {};
  function rock(w, h, seed, river) {
    const key = [w | 0, h | 0, seed, river].join(); if (rockCache[key]) return rockCache[key];
    const s = min(1, 440 / max(w, h)), W = max(8, Math.round(w * s)), H = max(8, Math.round(h * s)), R = rng('r' + seed), n = 4 + (R() * 3 | 0), B = [];
    for (let i = 0; i < n; i++) { const r = lerp(.3, .52, R()), x = lerp(.26, .74, n > 1 ? (i + .5) / n : .5) + (R() - .5) * .12, t = lerp(.45, .98, i === (n >> 1) ? 1 : R()); B.push([x * W, H * 1.04, r * W * .62, H * t]); }
    const z = new Float32Array(W * H), sd = R() * 50;
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      let f = -1; for (const b of B) { const u = (i - b[0]) / b[2], v = (j - b[1]) / b[3], q = 1 - Math.pow(abs(u), 2.6) - Math.pow(abs(v), 2.3); if (q > f) f = q; }
      if (f < -.35) { z[j * W + i] = 0; continue; }
      const k = 11 / max(W, H), g = noise(i * k * .9 + sd, j * k + sd) * .62 + noise(i * k * 2.4 + sd, j * k * 2.4) * .28 + noise(i * k * 6.5, j * k * 6.5 + sd) * .075;
      f += (g - .52) * .55; z[j * W + i] = f <= 0 ? 0 : Math.sqrt(f) * W * .3 + g * W * .1;
    }
    const c = FT.canvas(W, H), x = c.getContext('2d'), im = x.createImageData(W, H), d = im.data, A = rgb(river ? '#a5a18c' : '#a8998a'), D = rgb(river ? '#77755f' : '#7a6e66'), M1 = rgb(river ? '#6f8a3e' : '#6d8748'), M2 = rgb('#b36d7f');
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const o = j * W + i, q = z[o]; if (!q) continue;
      const zx = (z[o + (i < W - 1 ? 1 : 0)] || q * .4) - (z[o - (i ? 1 : 0)] || q * .4), zy = (z[o + (j < H - 1 ? W : 0)] || q) - (z[o - (j ? W : 0)] || q * .4), l = 1 / Math.sqrt(zx * zx + zy * zy + 1.6);
      const df = max(0, (zx * .26 + zy * .82 + .52) * l), up = zy * l, g = noise(i * .13 + sd, j * .13), g2 = noise(i * .045 + 9, j * .045 + sd);
      let col = mix(D, A, g * .7 + .15); const m = ss(.12, .75, up) * ss(.4, .7, g2); col = mix(col, g > .56 && !river ? M2 : M1, m * .62);
      const li = (.46 + .86 * df) * (1 - .4 * ss(.62, 1, j / H)), e = o * 4;
      d[e] = col[0] * li; d[e + 1] = col[1] * li; d[e + 2] = col[2] * li; d[e + 3] = 255 * ss(0, W * .012, q);
    }
    x.putImageData(im, 0, 0);
    if (!river) { for (let i = 0; i < 26; i++) { const a = (R() * W) | 0, b = (H * .25 + R() * H * .6) | 0; if (z[b * W + a] > W * .06) { const r = W * (.006 + R() * .008); x.fillStyle = 'rgba(232,226,210,.85)'; x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); x.fillStyle = 'rgba(60,54,50,.9)'; x.beginPath(); x.arc(a, b - r * .1, r * .42, 0, TAU); x.fill(); } } }
    return (rockCache[key] = c);
  }

  /* ───── 물결 그물빛: 빛을 굴절시켜 모이는 곳을 센다 (이어 붙일 수 있음) ───── */
  let caust = null;
  function caustics() {
    if (caust) return caust;
    const N = 168, F = 10, M = 252, R = rng('caustic'), wv = [];
    for (let i = 0; i < 11; i++) wv.push([Math.round((R() * 2 - 1) * 5), Math.round((R() * 2 - 1) * 5), R() * TAU, R() < .5 ? 1 : -1]);
    caust = [];
    for (let f = 0; f < F; f++) {
      const b = new Float32Array(N * N);
      for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
        const x = i / M * TAU, y = j / M * TAU; let gx = 0, gy = 0;
        for (const w of wv) { const q = cos(w[0] * x + w[1] * y + w[2] + w[3] * f / F * TAU) / (1 + abs(w[0]) + abs(w[1])); gx += w[0] * q; gy += w[1] * q; }
        const px = ((i / M + gx * .031) % 1 + 1) % 1 * N, py = ((j / M + gy * .031) % 1 + 1) % 1 * N, a = px | 0, c = py | 0, u = px - a, v = py - c, a1 = (a + 1) % N, c1 = (c + 1) % N;
        b[c % N * N + a % N] += (1 - u) * (1 - v); b[c % N * N + a1] += u * (1 - v); b[c1 * N + a % N] += (1 - u) * v; b[c1 * N + a1] += u * v;
      }
      const c = FT.canvas(N, N), x = c.getContext('2d'), im = x.createImageData(N, N), av = M * M / (N * N);
      for (let i = 0; i < N * N; i++) { const q = clamp((b[i] / av - .9) * .42, 0, 1); im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = 255; im.data[i * 4 + 3] = q * 255; }
      x.putImageData(im, 0, 0); caust.push(c);
    }
    return caust;
  }

  /* ───── 헤엄: 세로로 잘라 물결치듯 이어 그린다 ───── */
  function swim(ctx, s, x, y, k, Y, pitch, ph, amp) {
    const cy = cos(Y), mir = cy < 0 ? -1 : 1, c = max(.15, abs(cy)), S = Math.sqrt(max(0, 1 - c * c)) * (sin(Y) < 0 ? -1 : 1), L = s.L * k, n = clamp(Math.round(L / 12), 7, 24), sw = s.W / n;
    const zf = (u) => { const q = clamp(u, 0, 1.15); return amp * (.12 + .95 * q * q) * sin(ph - q * 5.1); };
    ctx.save(); ctx.translate(x, y); ctx.scale(mir, 1); if (pitch) ctx.rotate(-pitch);
    let u0 = -s.ox / s.L, X = (u0 - .45) * c, z0 = zf(u0);
    for (let i = 0; i < n; i++) {
      const u1 = u0 + sw / s.L, z1 = zf(u1), sl = (z1 - z0) / (u1 - u0), cf = 1 / Math.sqrt(1 + sl * sl), dx = max(.0006, (u1 - u0) * cf * c + (z1 - z0) * S * .8), hs = 1 + .2 * ((.45 - u0) * S + z0 * c);
      ctx.drawImage(s.c, i * sw, 0, min(sw + .8, s.W - i * sw), s.H, X * L, -s.oy * k * hs, dx * L + .7, s.H * k * hs);
      X += dx; u0 = u1; z0 = z1;
    }
    ctx.restore();
  }
  FT.swim = swim;

  /* ───── 물고기 한 마리 ───── */
  class Fish {
    constructor(T, d) {
      const R = rng(d.key), sp = d.sp; this.T = T; this.d = d; this.key = d.key; this.sp = sp; this.R = R;
      this.kind = d.img ? 'fish' : sp.art.k || (sp.art.sh === 'angler' ? 'angler' : 'fish'); this.lay = sp.lay || 'mid'; this.sch = sp.sch || 0; this.spd = sp.spd || .8; this.stand = !!sp.stand;
      this.floor = !d.img && /^(flat|octo|crab|ray|angler)$/.test(this.kind); if (d.img && (sp.art.k === 'flat' || sp.art.k === 'ray')) this.floor = this.lay === 'bot';
      this.z = this.floor ? .15 + R() * .7 : R() * .95; this.x = R(); this.y = R(); this.vx = (R() - .5) * 20; this.vy = 0; this.Y = R() < .5 ? 0 : PI; this.face = this.Y ? 1 : -1; this.pitch = 0; this.ph = R() * TAU;
      this.rest = 0; this.t = 0; this.wait = R() * 4; this.flap = R() * TAU; this.enter = 0; this.placed = false; this.off = [(R() - .5), (R() - .5), (R() - .5) * .3]; this.dev = 0; this.turn = 0; this.lean = (R() - .4) * .34; this.R0 = R() * .5;
    }
    size() {
      const T = this.T, l = clamp(this.d.len || this.sp.typ || 25, 4, 400), k = { octo: .72, crab: 2.5, squid: 1.5, cuttle: 1.45 }[this.kind] || 1;
      return clamp(T.unit * Math.pow(l * k / 30, .52), T.unit * .34, T.unit * 2.6) * T.crowd;
    }
    scale() { return 1 - .42 * this.z; }
    place() { const T = this.T; this.x = lerp(.08, .92, this.x) * T.W; const [a, b] = this.range(); this.y = this.floor ? T.floorY(this.z) : lerp(a, b, this.y); this.pick(); this.placed = true; }
    range() {
      const T = this.T, f = T.floorY(this.z), t = T.sea && T.sea.cy ? lerp(T.top, T.sea.cy - (T.sea.cy - T.top) * .58, this.z * .7) : T.top, h = f - t, m = this.size() * .22 * this.scale();
      if (this.lay === 'top') return [t + h * .1 + m, t + h * .42];
      if (this.lay === 'bot') return [f - h * .26 - m, f - m * 1.05];
      return [t + h * .22 + m, f - h * .16 - m];
    }
    pick() {
      const T = this.T, [a, b] = this.range(), L = this.size() * .5, W = T.W;
      let far = 0; for (let i = 0; i < 4; i++) { const x = lerp(-L * .25, W + L * .25, rnd()); if (abs(x - this.x) > far) { far = abs(x - this.x); this.tx = x; } }
      this.ty = this.lay === 'bot' && !this.floor ? (rnd() < .72 ? b : lerp(a, b, rnd())) : lerp(a, b, rnd());
      if (rnd() < .5) this.tz = clamp(this.z + (rnd() - .5) * .6, .02, this.floor ? .9 : .97); else this.tz = this.z;
      if (this.floor || this.stand) this.tx = clamp(this.x + (rnd() - .5) * W * .6, W * .06, W * .94);
      this.t = 0; this.life = 6 + rnd() * 10; if (!T.sea || !T.sea.rk) return;
      /* 문어는 가끔 항아리로, 나머지는 바위가 없는 자리로 */
      if (this.kind === 'octo' && T.jar && rnd() < .4) { this.tx = T.jar.x - T.jar.s * 1.15; this.tz = T.jar.z - .05; return; }
      for (let i = 0; i < 7 && !T.sea.free(this.tx, this.floor ? T.floorY(this.tz) : this.ty, this.tz, this.size()); i++) { this.tx = lerp(.1, .9, rnd()) * W; if (this.floor) this.tz = .1 + rnd() * .75; else this.ty = lerp(a, b, rnd()); }
    }
    step(dt, slow) {
      const T = this.T, L = this.size() * this.scale(); this.t += dt; this.L = L;
      if (this.enter > 0) { this.enter -= dt; this.y += this.vy * dt; this.vy = max(26, this.vy - this.vy * 2.4 * dt); this.pitch = lerp(this.pitch, .9, min(1, dt * 5)); this.ph += dt * 13; this.amp = .1; if (rnd() < dt * 26) T.bubble(this.x + (rnd() - .5) * L * .5, this.y - L * .1, .5 + rnd()); if (this.enter <= 0) this.pick(); return; }
      /* 먹이 */
      let food = null; if (T.food.length && !this.stand) { let bd = 1e9; for (const f of T.food) { const q = abs(f.x - this.x) + abs(f.y - this.y) * 1.2; if (q < bd && (!this.floor || f.land)) { bd = q; food = f; } } }
      let tx = this.tx, ty = this.ty, v0 = this.spd * lerp(20, L * .34, .75) * slow;
      if (food) { tx = food.x; ty = this.floor ? T.floorY(this.z) : food.y; if (this.floor) this.tz = food.z; v0 *= 2.1; this.wait = 0; const mx = this.x + this.face * L * .36; if (abs(mx - food.x) < max(12, L * .16) && abs(this.y - food.y) < max(16, L * .22)) { food.eat = true; for (let i = 0; i < 3; i++) T.bubble(food.x, food.y, .35 + rnd() * .4); this.pick(); } }
      else if (this.sch > .5 && this.S) { const S = this.S; tx = S.x + this.off[0] * S.r * 2.2; ty = S.y + this.off[1] * S.r * .9 + sin(T.time * .6 + this.off[0] * 9) * 6; this.tz = clamp(S.z + this.off[2], 0, .97); }
      const dx = tx - this.x, dy = ty - this.y, D = Math.hypot(dx, dy);
      if (!food && !(this.sch > .5 && this.S) && (D < L * .3 || this.t > this.life)) { if (this.wait <= 0) { this.wait = this.lay === 'bot' || this.floor ? 3 + rnd() * 11 : rnd() * 1.8; this.pick(); } }
      let vx = 0, vy = 0;
      if (this.wait > 0 && !food) { this.wait -= dt; if (this.lay !== 'bot') { vx = this.face * v0 * .22; vy = sin(T.time + this.ph) * 2; } }
      else if (D > 1) {
        const burst = this.floor ? .7 + .5 * max(0, sin(this.ph * .4)) : .72 + .4 * sin(this.t * .9 + this.off[0] * 8), v = v0 * burst * clamp(D / (L * .6), .25, this.sch > .5 && this.S ? 2 : 1);
        vx = dx / D * v; vy = dy / D * v * (this.floor ? 1 : .62);
      }
      const ease = min(1, dt * (food ? 3.4 : 1.5)); this.vx += (vx - this.vx) * ease; this.vy += (vy - this.vy) * ease;
      /* 돌기 */
      if (abs(vx) > 3 && !this.stand && this.kind !== 'crab') this.face = vx < 0 ? -1 : 1;
      if (T.sea) { const go = this.kind === 'crab' || this.kind === 'octo' ? 0 : clamp(this.tz - this.z, -.09, .09) * 1.5 * slow * T.sea.D * .72; this.dev += (clamp(-Math.atan2(go, abs(this.vx) + 14), -.8, .75) + this.lean * (this.sch > .5 && this.S ? .3 : 1) - this.dev) * min(1, dt * 1.6); }
      const Yt = this.face < 0 ? this.dev : PI - this.dev, dY = Yt - this.Y, y0 = this.Y; this.Y += clamp(dY * 4, -4.2, 4.2) * dt * (food ? 1.5 : 1); if (abs(dY) < .004) this.Y = Yt; this.turn += ((this.Y - y0) / max(dt, .001) - this.turn) * min(1, dt * 6);
      const tk = this.floor ? 1 : .35 + .65 * abs(cos(this.Y));
      this.x += this.vx * dt * tk; this.y += this.vy * dt; this.z += clamp(this.tz - this.z, -.09, .09) * dt * 1.5 * slow;
      if (T.sea) T.sea.push(this, dt); const [a, b] = this.range(); if (this.floor) this.y = T.floorY(this.z); else { if (this.y < a) this.y += (a - this.y) * dt * 2; if (this.y > b) this.y += (b - this.y) * dt * 4; }
      const sp = Math.hypot(this.vx, this.vy); this.pitch += (clamp(Math.atan2(this.vy, abs(this.vx) + 12), -.42, .42) - this.pitch) * min(1, dt * 3);
      const q = clamp(sp / (L * .5 + 1), 0, 2); this.ph += dt * (2.1 + q * 9.5) * clamp(1.35 - L / 900, .5, 1.3); this.amp = .03 + .075 * min(1, q * 1.2); this.flap += dt * (1.6 + q * 5);
    }
    /* 3D를 못 쓰는 기기: 도감 그림을 물결치게 움직인다 */
    sprite(z) {
      const T = this.T, px = this.size() * T.dpr, L = Math.round(px / 8) * 8, b = Math.round(clamp(z, 0, 1) * 3), key = (this.d.img ? 'i' + this.key : this.sp.id) + '|' + L + '|' + b + '|' + T.palKey; let s = T.tint.get(key); if (s) return s;
      const o = this.d.img ? photoSprite(this.d.img, L) : FT.sprite(this.sp, L), c = FT.canvas(o.W, o.H), g = c.getContext('2d'); g.drawImage(o.c, 0, 0); g.globalCompositeOperation = 'source-atop';
      const P = T.pal; g.fillStyle = css(mix(P.w[1], P.w[2], .6), .03 + .33 * b / 3); g.fillRect(0, 0, o.W, o.H); if (P.dim) { g.fillStyle = css(P.w[3], P.dim * .8); g.fillRect(0, 0, o.W, o.H); }
      s = Object.assign({}, o, { c }); if (!o.wait) { T.tint.set(key, s); if (T.tint.size > 260) T.tint.delete(T.tint.keys().next().value); } return s;
    }
    draw(ctx) {
      const T = this.T, s = this.sprite(this.z), L = this.L || this.size() * this.scale(), k = L / s.L, x = this.x, y = this.y, hh = max(L * .16, s.H * k * .36); this.box = [x - L * .5, y - hh, x + L * .5, y + hh];
      const fy = T.floorY(this.z), hgt = fy - y, low = !this.d.img && /octo|crab|flat|ray|angler/.test(this.kind), shade = (a, w) => { ctx.fillStyle = css(T.pal.w[3], a); ctx.beginPath(); ctx.ellipse(x, fy, L * w, L * .045, 0, 0, TAU); ctx.fill(); };
      if (low) shade(.28, .4); else if (hgt < L * 1.2 && !this.floor) shade(.26 * (1 - hgt / (L * 1.2)), .34);
      if (T.sel === this.key) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2.5; ctx.setLineDash([8, 7]); ctx.lineDashOffset = -T.time * 14; ctx.beginPath(); ctx.ellipse(x, y, L * .62, max(L * .26, s.H * k * .5), 0, 0, TAU); ctx.stroke(); ctx.restore(); }
      if (low) { ctx.save(); ctx.translate(x, fy); ctx.scale(cos(this.Y) < 0 ? -1 : 1, 1); ctx.drawImage(s.c, -.5 * L, -s.H * k * .86, s.W * k, s.H * k); ctx.restore(); this.box = [x - L * .45, fy - s.H * k, x + L * .45, fy + 6]; return; }
      if (this.stand && !this.enter) { ctx.save(); ctx.translate(x, y); ctx.rotate(PI / 2 + sin(T.time * .4 + this.off[0] * 7) * .07); ctx.drawImage(s.c, -.5 * L, -s.H * k / 2, s.W * k, s.H * k); ctx.restore(); this.box = [x - max(16, L * .07), y - L * .5, x + max(16, L * .07), y + L * .5]; return; }
      swim(ctx, s, x, y, k, this.Y, this.pitch, this.ph, this.amp || .04);
      if (this.d.hat) this.hat(ctx, L);
    }
    /* 성탄절 산타 모자 */
    hat(ctx, L) {
      const a = this.sp.art, hx = .1, hy = this.d.img ? -(this.d.img.headY || .1) : headTop(this.sp, hx); const c = cos(this.Y); if (abs(c) < .3) return;
      ctx.save(); ctx.translate(this.x, this.y); ctx.scale(c < 0 ? -1 : 1, 1); ctx.rotate(-this.pitch); ctx.translate((hx - .45) * L * abs(c), hy * L); ctx.rotate(-.5); const s = L * .12; ctx.scale(s, s);
      ctx.fillStyle = '#d8322a'; ctx.beginPath(); ctx.moveTo(-.55, .02); ctx.quadraticCurveTo(-.35, -.95, .3, -1.05); ctx.quadraticCurveTo(.95, -1.0, 1.12, -.45); ctx.quadraticCurveTo(.75, -.72, .5, -.62); ctx.quadraticCurveTo(.5, -.3, .58, .02); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(90,10,8,.25)'; ctx.beginPath(); ctx.moveTo(.5, -.62); ctx.quadraticCurveTo(.5, -.3, .58, .02); ctx.lineTo(.15, .02); ctx.quadraticCurveTo(.4, -.4, .5, -.62); ctx.fill();
      ctx.fillStyle = '#fffdf6'; ctx.beginPath(); ctx.ellipse(0, .05, .72, .17, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(1.13, -.38, .2, 0, TAU); ctx.fill(); ctx.restore();
    }
  }
  function photoSprite(im, L) { const w = im.width, h = im.height, H = Math.round(L * h / w), c = FT.canvas(L, H), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, L, H); return { c, ox: 0, oy: H * (im.midY || .5), L, W: L, H, kind: 'fish' }; }
  const headTop = (sp, x) => { try { const s = FT.sprite(sp, 120); if (s.wait) return -.12; const d = s.c.getContext('2d').getImageData(clamp(Math.round(s.ox + x * 120), 0, s.W - 1), 0, 1, s.H).data; let j = 0; while (j < s.H && d[j * 4 + 3] < 120) j++; return (j - s.oy) / 120; } catch (e) { return -.12; } };

  /* ───── 어항 ───── */
  const dt30 = (T) => performance.now() - T.seen > 5e4;
  class Tank {
    constructor(cv, o) {
      this.cv = cv; this.q = 1; this.o = Object.assign({ dpr: 2, fps: 60, pb: 0, top: 14, unit: 1, slow: 1 }, o); this.sea = null;
      if (FT.Sea && !this.o.flat) try { this.sea = new FT.Sea(this); } catch (e) { FT.no3 = String(e && e.message || e); if (G.console) console.warn('3D', FT.no3); const n = cv.cloneNode(); if (cv.parentNode) cv.replaceWith(n); this.cv = cv = n; }
      if (!this.sea) this.ctx = cv.getContext('2d', { alpha: false });
      this.fish = []; this.food = []; this.bub = []; this.drop = []; this.schools = {}; this.time = rnd() * 100; this.mode = 'auto'; this.env = 'sea'; this.tint = new Map(); this.crowd = 1; this.sel = null; this.run = false; this.last = 0; this.frames = 0; this.cost = 0;
      this.dust = Array.from({ length: 70 }, () => [rnd(), rnd(), .3 + rnd() * .9, rnd() * TAU]); this.calm = !!(G.matchMedia && G.matchMedia('(prefers-reduced-motion: reduce)').matches);
      this.tick = this.tick.bind(this); this.resize();
    }
    resize() {
      const w = this.cv.clientWidth || this.cv.width, h = this.cv.clientHeight || this.cv.height; if (!w || !h) return;
      this.dpr = min(this.o.dpr, G.devicePixelRatio || 1) * this.q; const pw = Math.round(w * this.dpr), ph = Math.round(h * this.dpr);
      if (this.W === w && this.H === h && this.cv.width === pw && this.pbAt === this.o.pb) return; this.pbAt = this.o.pb;
      const kx = this.W ? w / this.W : 1, ky = this.H ? h / this.H : 1; this.W = w; this.H = h; this.cv.width = pw; this.cv.height = ph;
      this.top = this.o.top; this.unit = clamp(min(w * .27, h * .23), 84, 250) * this.o.unit * (this.sea ? 1.18 : 1); this.near = h - this.o.pb - h * .022; this.farY = this.near - clamp(h * .15, 70, 170);
      this.fish.forEach((f) => { f.x *= kx; f.y *= ky; if (f.placed) f.pick(); }); this.scene();
    }
    floorY(z) { return lerp(this.near, this.farY, z); }
    set(o) { if (o.mode != null) this.mode = o.mode; if (o.env != null && o.env !== this.env) { this.env = o.env; } this.scene(); }

    /* 움직이지 않는 것들은 미리 그려 둔다 */
    scene() {
      if (!this.W) return;
      const { W, H, dpr } = this, P = (this.pal = FT.waterAt(this.mode, this.env)), river = this.env === 'river', R = rng('scene' + this.env); this.palAt = Date.now(); this.palKey = P.w.map((c) => c.map((v) => v | 0).join()).join('/'); this.tint.clear();
      this.season = FT.season(); this.float = Array.from({ length: river || this.season !== 'winter' ? 9 : 26 }, () => ({ x: rnd() * W, y: rnd(), r: rnd() * TAU, s: .7 + rnd() * .7, v: 4 + rnd() * 9, k: rnd() }));
      if (this.sea) { this.sea.scene(); return; }
      const bg = (this.bg = FT.canvas(W * dpr, H * dpr)), g = bg.getContext('2d'); g.scale(dpr, dpr);
      const wg = g.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, css(P.w[0])); wg.addColorStop(.16, css(mix(P.w[0], P.w[1], .72))); wg.addColorStop(.36, css(P.w[1])); wg.addColorStop(.72, css(P.w[2])); wg.addColorStop(1, css(P.w[3])); g.fillStyle = wg; g.fillRect(0, 0, W, H);
      const lg = g.createRadialGradient(W * .42, -H * .1, 10, W * .42, -H * .1, H * .9); lg.addColorStop(0, css(P.ray, .5 * (P.ra + .3))); lg.addColorStop(1, css(P.ray, 0)); g.fillStyle = lg; g.fillRect(0, 0, W, H);
      /* 먼 바위 그림자 */
      for (let l = 0; l < 3; l++) { const y0 = lerp(this.farY - H * .16, this.farY + 8, l / 2), c = mix(mix(P.w[1], P.w[2], .75), P.w[3], .12 + l * .2); g.fillStyle = css(c, .55 + l * .15); g.beginPath(); g.moveTo(0, H); const sd = R() * 90; for (let x = 0; x <= W + 8; x += 8) { const u = x / max(420, W * .7), e = Math.pow(abs(x / W - .5) * 2, 1.4); g.lineTo(x, y0 - (noise(u * 2.4 + sd, l) * .7 + noise(u * 7 + sd, l) * .3) * H * (.05 + .15 * e) * (1 - l * .22)); } g.lineTo(W, H); g.fill(); }
      /* 모래 바닥 */
      const fy = this.farY - 4, sg = g.createLinearGradient(0, fy, 0, H), sand = rgb(P.sand); sg.addColorStop(0, css(mix(sand, P.w[2], .72))); sg.addColorStop(.35, css(mix(sand, P.w[2], .4))); sg.addColorStop(1, css(mix(sand, P.w[3], .16 + P.dim))); g.fillStyle = sg; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W + 6; x += 6) g.lineTo(x, fy + sin(x / W * 5 + 1) * 5 + noise(x / 70, 3) * 7); g.lineTo(W, H); g.fill();
      for (let i = 0; i < 26; i++) { const t = i / 26, y = lerp(fy + 12, H, Math.pow(t, 1.5)); g.strokeStyle = css(i % 2 ? light(sand, .5) : dark(sand, .45), .05 + t * .09); g.lineWidth = 1 + t * 2.6; g.beginPath(); for (let x = -10; x <= W + 10; x += 14) { const yy = y + sin(x * .02 * (1.5 - t) + i * 2.1) * (2 + t * 5) + noise(x * .012, i) * 7 * t; x < 0 ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke(); }
      for (let i = 0; i < W * .55; i++) { const t = Math.pow(R(), .7), y = lerp(fy + 8, H, t), x = R() * W, r = (.5 + R() * 1.7) * (.4 + t); g.fillStyle = css(R() < .5 ? light(sand, .55) : dark(sand, .5), .16 + R() * .3); g.beginPath(); g.ellipse(x, y, r * 1.3, r * .75, 0, 0, TAU); g.fill(); }
      const peb = river ? 90 : 26; for (let i = 0; i < peb; i++) { const z = R(), y = lerp(this.near + H * .02, this.farY + 4, z), x = R() * W, r = (river ? 5 + R() * 13 : 3 + R() * 6) * (1 - .6 * z), c = mix(['#8d8474', '#a79a82', '#6e7468', '#b7a98f', '#7a6a5c'][R() * 5 | 0], P.w[2], .2 + z * .5); g.fillStyle = css(P.w[3], .3); g.beginPath(); g.ellipse(x + 1, y + r * .42, r * 1.15, r * .4, 0, 0, TAU); g.fill(); const q = g.createLinearGradient(0, y - r * .7, 0, y + r * .6); q.addColorStop(0, css(light(c, .28))); q.addColorStop(1, css(dark(c, .35))); g.fillStyle = q; g.beginPath(); g.ellipse(x, y, r, r * .66, R() * .5, 0, TAU); g.fill(); }
      /* 바위와 물풀 */
      const wide = W > H, rk = [], b = min(W * (wide ? .3 : .52), 460);
      rk.push([-.02, .8, b * .95, b * .62, 1], [1.02, .74, b * .85, b * .74, 2], [wide ? .24 : .3, .97, b * .42, b * .24, 3], [wide ? .7 : .72, .9, b * .5, b * .3, 4]); if (wide) rk.push([.47, 1, b * .3, b * .16, 5]);
      this.props = rk.map(([x, z, w, h, sd]) => { const k = 1 - .3 * z, ww = w * k, hh = h * k, c = FT.canvas(ww * dpr, hh * dpr), q = c.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(rock(w, h, sd, river), 0, 0, c.width, c.height); q.globalCompositeOperation = 'source-atop'; q.fillStyle = css(mix(P.w[1], P.w[2], .7), .1 + z * .42); q.fillRect(0, 0, c.width, c.height); if (P.dim) { q.fillStyle = css(P.w[3], P.dim * 1.2); q.fillRect(0, 0, c.width, c.height); } q.globalCompositeOperation = 'destination-out'; const sk = q.createLinearGradient(0, c.height * .8, 0, c.height); sk.addColorStop(0, 'rgba(0,0,0,0)'); sk.addColorStop(1, 'rgba(0,0,0,1)'); q.fillStyle = sk; q.fillRect(0, 0, c.width, c.height); return { z, c, x: x * W - ww / 2, y: this.floorY(z) - hh * .94, w: ww, h: hh }; });
      const pl = (this.plants = []), add = (x, z, n, kind, l) => { for (let i = 0; i < n; i++) pl.push({ x: x * W + (R() - .5) * b * .34, z: clamp(z + (R() - .5) * .1, 0, 1), kind, l: l * (.65 + R() * .55), ph: R() * TAU, s: .7 + R() * .6, w: .8 + R() * .5, k: R() }); };
      const hl = min(H * .34, 330);
      if (river) { add(.07, .82, 9, 'blade', hl * .9); add(.94, .78, 8, 'hyd', hl * .8); add(.3, .95, 5, 'hyd', hl * .55); if (wide) add(.6, .96, 5, 'blade', hl * .6); add(.99, .1, 4, 'blade', hl * .75); }
      else { add(.05, .84, 6, 'kelp', hl * 1.05); add(.95, .8, 5, 'sarg', hl * .95); add(.27, .96, 7, 'grass', hl * .4); if (wide) { add(.74, .95, 4, 'kelp', hl * .7); add(.5, .98, 7, 'grass', hl * .32); } add(.0, .08, 3, 'kelp', hl * .85); add(1, .1, 3, 'grass', hl * .4); }
      pl.forEach((p) => { const base = p.kind === 'kelp' ? mix('#7d6a24', '#5d6b2a', p.k) : p.kind === 'sarg' ? mix('#9a7a2e', '#7f7a2c', p.k) : p.kind === 'hyd' ? mix('#3f7d3a', '#5c9440', p.k) : mix('#5f9a45', '#3f8350', p.k); p.c = mix(mix(base, mix(P.w[1], P.w[2], .7), .08 + p.z * .48), P.w[3], P.dim); });
      this.jar = river ? null : { x: (wide ? .62 : .5) * W, z: .72 };
      if (this.jar) { const j = this.jar, s = clamp(this.unit * .5, 40, 100) * (1 - .42 * j.z), c = FT.canvas(s * 2.2 * dpr, s * 1.4 * dpr), q = c.getContext('2d'); q.scale(dpr, dpr); q.translate(s * 1.05, s * .72); q.rotate(-.12); const gr = q.createLinearGradient(0, -s * .55, 0, s * .55); gr.addColorStop(0, '#a5643a'); gr.addColorStop(.3, '#8a4a2a'); gr.addColorStop(1, '#3d1e14'); q.fillStyle = gr; q.beginPath(); q.moveTo(-s * .62, -s * .3); q.bezierCurveTo(-s * .3, -s * .62, s * .55, -s * .6, s * .82, -s * .2); q.quadraticCurveTo(s * .92, s * .1, s * .8, s * .26); q.bezierCurveTo(s * .5, s * .62, -s * .3, s * .6, -s * .62, s * .32); q.closePath(); q.fill(); q.strokeStyle = 'rgba(255,220,180,.22)'; q.lineWidth = s * .035; [.1, .42].forEach((t) => { q.beginPath(); q.ellipse(s * t, 0, s * .1, s * .5, 0, PI * .55, PI * 1.45, true); q.stroke(); }); q.fillStyle = '#b9764a'; q.beginPath(); q.ellipse(-s * .62, 0, s * .16, s * .37, 0, 0, TAU); q.fill(); q.fillStyle = '#1b0f0b'; q.beginPath(); q.ellipse(-s * .63, 0, s * .105, s * .29, 0, 0, TAU); q.fill(); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = css(mix(P.w[1], P.w[2], .7), .12 + j.z * .36 + P.dim * .5); q.fillRect(0, 0, c.width, c.height); Object.assign(j, { c, w: s * 2.2, h: s * 1.4, s }); }
      /* 빛줄기 */
      const rc = (this.ray = FT.canvas(128, 256)), r = rc.getContext('2d'), im = r.createImageData(128, 256), cr = rgb(P.ray); for (let j = 0; j < 256; j++) for (let i = 0; i < 128; i++) { const u = (i / 127 - .5) * 2, o = (j * 128 + i) * 4; im.data[o] = cr[0]; im.data[o + 1] = cr[1]; im.data[o + 2] = cr[2]; im.data[o + 3] = 255 * Math.exp(-u * u * 5) * (1 - abs(u)) * Math.pow(1 - j / 255, 1.35); } r.putImageData(im, 0, 0);
      /* 앞쪽 어두운 테두리 */
      const fg = (this.fg = FT.canvas(W * dpr / 2, H * dpr / 2)), q = fg.getContext('2d'); q.scale(dpr / 2, dpr / 2); const vg = q.createRadialGradient(W / 2, H * .46, min(W, H) * .45, W / 2, H * .5, max(W, H) * .78); vg.addColorStop(0, css(P.w[3], 0)); vg.addColorStop(1, css(dark(P.w[3], .3), .46)); q.fillStyle = vg; q.fillRect(0, 0, W, H);
    }

    setFish(list) {
      const old = new Map(this.fish.map((f) => [f.key, f])); list = list.slice(0, this.o.max || 44); this.crowd = clamp(Math.pow(14 / max(14, list.length), .3), .62, 1);
      this.fish = list.map((d) => { const f = old.get(d.key); if (f && f.sp === d.sp && f.d.img === d.img) { f.d = d; return f; } const n = new Fish(this, d); if (f) { n.x = f.x; n.y = f.y; n.z = f.z; n.placed = true; n.pick(); } return n; });
      const g = {}; this.fish.forEach((f) => { f.S = null; if (f.sch > .5 && !f.floor && !f.stand) (g[f.sp.id] = g[f.sp.id] || []).push(f); }); const sc = {};
      for (const id in g) if (g[id].length > 1) { const S = this.schools[id] || { x: rnd() * (this.W || 300), y: 0, z: rnd() * .7, tx: 0, ty: 0, t: 99, life: 0 }; S.f = g[id]; S.r = 34 + this.unit * .3 * Math.sqrt(g[id].length); g[id].forEach((f) => (f.S = S)); sc[id] = S; } this.schools = sc;
      this.fish.forEach((f) => { if (!f.placed && this.W) f.place(); });
      return this;
    }
    /* 새 물고기가 물에 풍덩 */
    splash(key) {
      const f = this.fish.find((q) => q.key === key); if (!f) return; this.wake(); const L = f.size(); f.z = .06; f.tz = .12; f.x = this.W * .5; f.y = -L * .4; f.vy = this.H * .95; f.enter = 1.15; f.pitch = .9;
      setTimeout(() => { for (let i = 0; i < 34; i++) this.drop.push({ x: f.x + (rnd() - .5) * L * .5, y: this.top + 6, vx: (rnd() - .5) * 230, vy: -90 - rnd() * 300, r: 1.5 + rnd() * 4.5, t: 0 }); for (let i = 0; i < 46; i++) this.bubble(f.x + (rnd() - .5) * L * .8, this.top + 20 + rnd() * L * .8, .5 + rnd() * 1.6); }, 130);
    }
    feed(x, y) { this.wake(); for (let i = 0; i < 6; i++) if (this.food.length < 60) this.food.push({ x: x + (rnd() - .5) * 46, y: max(this.top + 8, y - 10 + rnd() * 16), z: rnd() * .5, v: 20 + rnd() * 16, p: rnd() * TAU, t: 0 }); }
    bubble(x, y, s) { if (this.bub.length < 150) this.bub.push({ x, y, r: 1.2 + s * 2.6, p: rnd() * TAU, v: 34 + s * 34 }); }
    hit(x, y) { this.wake(); const l = this.fish.filter((f) => f.box).sort((a, b) => a.z - b.z); for (const f of l) { const [a, b, c, d] = f.box, m = 8; if (x > a - m && x < c + m && y > b - m && y < d + m) return f; } return null; }

    /* 한참 안 만지면 천천히 그려서 배터리를 아낀다 */
    wake() { this.seen = performance.now(); }
    start() { this.wake(); if (!this.run) { this.run = true; this.last = 0; requestAnimationFrame(this.tick); } return this; }
    stop() { this.run = false; }
    tick(now) {
      if (!this.run) return; requestAnimationFrame(this.tick);
      if (!this.W) { this.resize(); return; }
      if (this.last && now - this.last < 1000 / (this.o.fps > 30 && now - this.seen > 6e4 ? 30 : this.o.fps) - 3) return;
      const dt = this.last ? clamp((now - this.last) / 1000, .001, .06) : .016; this.last = now; const t0 = performance.now(); this.step(dt); this.draw(); this.cost = lerp(this.cost, performance.now() - t0, .06); this.frames++; if (this.sea) this.pace(dt * 1000);
      if (Date.now() - this.palAt > 6e5) this.scene();
    }
    /* 느린 기기에서는 선명함을 한 단계씩 낮춘다. 낮춰도 그대로면(절전으로 묶인 화면) 되돌린다 */
    pace(ms) {
      const p = this.pc || (this.pc = { n: 0, a: 0 }); if (p.off || dt30(this) || this.fish.some((f) => !f.q)) { p.n = 0; p.a = 0; return; }
      if (++p.n < 40) return; p.a += ms; if (p.n < 130) return; const a = p.a / 91, want = 1000 / this.o.fps; p.n = 0; p.a = 0;
      if (p.was) { if (a > p.was * .87) { this.q = p.old; p.off = 1; p.was = 0; this.resize(); return; } p.was = 0; }
      if (a > want * 1.45 && this.dpr > 1) { p.was = a; p.old = this.q; this.q *= max(1, this.dpr * .75) / this.dpr; this.resize(); } else if (++p.ok > 6) p.off = 1; p.ok = p.ok || 1;
    }
    step(dt) {
      const slow = (this.calm ? .22 : 1) * this.o.slow * (1 - this.pal.dim * .9); this.time += dt * (this.calm ? .3 : 1);
      for (const id in this.schools) { const S = this.schools[id]; S.t += dt; const f = S.f[0], v = f.spd * f.size() * .3 * slow; const D = Math.hypot(S.tx - S.x, S.ty - S.y); if (D < 40 || S.t > S.life) { const [a, b] = f.range(); let far = 0; for (let i = 0; i < 4; i++) { const x = lerp(-S.r * .3, this.W + S.r * .3, rnd()); if (abs(x - S.x) > far) { far = abs(x - S.x); S.tx = x; } } S.ty = lerp(a, b, rnd()); S.tz = rnd() * .85; S.t = 0; S.life = 9 + rnd() * 9; if (!S.y) S.y = S.ty; } const d2 = max(1, Math.hypot(S.tx - S.x, S.ty - S.y)); S.x += (S.tx - S.x) / d2 * v * dt; S.y += (S.ty - S.y) / d2 * v * .55 * dt; S.z += clamp(S.tz - S.z, -.06, .06) * dt; }
      const F = this.fish; F.forEach((f) => { if (!f.placed) f.place(); f.step(dt, slow); });
      for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) { const a = F[i], b = F[j]; if (a.floor !== b.floor || abs(a.z - b.z) > .3 || a.enter > 0 || b.enter > 0) continue; const dx = b.x - a.x, dy = b.y - a.y, rx = (a.L + b.L) * .42, ry = (a.L + b.L) * (a.floor ? .06 : .15); if (abs(dx) < rx && abs(dy) < ry) { const q = (1 - abs(dx) / rx) * (1 - abs(dy) / ry) * 46 * dt; if (a.floor) { const s = dx < 0 ? -1 : 1; a.x -= s * q; b.x += s * q; } else { const s = dy < 0 ? -1 : 1; a.y -= s * q; b.y += s * q; if (abs(a.z - b.z) < .1) { a.z = clamp(a.z - .02 * dt * 6, 0, .97); b.z = clamp(b.z + .02 * dt * 6, 0, .97); } } } }
      this.food.forEach((f) => { f.t += dt; const fl = this.floorY(f.z); if (f.y < fl) { f.y += f.v * dt; f.x += sin(this.time * 2 + f.p) * 8 * dt; } else f.land = true; }); this.food = this.food.filter((f) => !f.eat && f.t < 24);
      this.bub.forEach((b) => { b.y -= b.v * dt; b.x += sin(this.time * 4 + b.p) * 14 * dt; b.r += dt * .25; }); this.bub = this.bub.filter((b) => b.y > this.top + 3);
      this.drop.forEach((d) => { d.t += dt; d.vy += 820 * dt; d.x += d.vx * dt; d.y += d.vy * dt; }); this.drop = this.drop.filter((d) => d.t < 1.2 && d.y < this.top + 26);
      if (!this.calm) { if (this.jar && rnd() < dt * .5) { const n = 1 + rnd() * 3 | 0; for (let i = 0; i < n; i++) this.bubble(this.jar.x - this.jar.s * .7 + rnd() * 5, this.floorY(this.jar.z) - this.jar.s * .5, rnd() * .8); } if (rnd() < dt * .35 && F.length) { const f = F[rnd() * F.length | 0]; if (f.L) this.bubble(f.x + f.face * f.L * .44, f.y, rnd() * .5); } }
    }
    plant(ctx, p) {
      const n = p.kind === 'kelp' ? 13 : 11, x0 = p.x, y0 = this.floorY(p.z) + 4, k = 1 - .3 * p.z, l = p.l * k, t = this.time * p.s, X = [], Y = [];
      for (let i = 0; i <= n; i++) { const u = i / n; X.push(x0 + (sin(t * .9 + p.ph - u * 2.6) * .5 + sin(t * .37 + p.ph * 2 - u) * .5) * l * .15 * Math.pow(u, 1.4) + (p.k - .5) * l * .22 * u); Y.push(y0 - l * u * (1 - .04 * sin(t + u))); }
      if (p.kind === 'kelp') {
        const w = 13 * k * p.w, W = (u) => w * Math.pow(sin(PI * min(1, .07 + u * .93)), .55) * (1 + .22 * sin(u * 24 + p.ph)); ctx.fillStyle = css(p.c, .94); ctx.beginPath(); ctx.moveTo(X[0], Y[0]); for (let i = 1; i <= n; i++) ctx.quadraticCurveTo(X[i - 1] - W((i - .5) / n) * 1.15, (Y[i - 1] + Y[i]) / 2, X[i] - W(i / n), Y[i]); for (let i = n; i > 0; i--) ctx.quadraticCurveTo(X[i] + W((i - .5) / n) * 1.15, (Y[i - 1] + Y[i]) / 2, X[i - 1] + W((i - 1) / n), Y[i - 1]); ctx.fill();
        ctx.strokeStyle = css(light(p.c, .35), .5); ctx.lineWidth = 2.2 * k; ctx.beginPath(); ctx.moveTo(X[0], Y[0]); for (let i = 1; i <= n; i++) ctx.lineTo(X[i], Y[i]); ctx.stroke(); return;
      }
      if (p.kind === 'blade' || p.kind === 'grass') { const w = (p.kind === 'grass' ? 3.4 : 4.6) * k * p.w; ctx.fillStyle = css(p.c, .94); ctx.beginPath(); ctx.moveTo(X[0] - w * .5, Y[0]); for (let i = 1; i <= n; i++) ctx.lineTo(X[i] - w * .5 * (1 - Math.pow(i / n, 3)), Y[i]); for (let i = n - 1; i >= 0; i--) ctx.lineTo(X[i] + w * .5 * (1 - Math.pow(i / n, 3)), Y[i]); ctx.fill(); return; }
      ctx.strokeStyle = css(dark(p.c, .15)); ctx.lineWidth = 2.4 * k; ctx.beginPath(); ctx.moveTo(X[0], Y[0]); for (let i = 1; i <= n; i++) ctx.lineTo(X[i], Y[i]); ctx.stroke(); ctx.fillStyle = css(p.c, .95); ctx.beginPath();
      const m = p.kind === 'hyd' ? 26 : 22, s = (p.kind === 'hyd' ? 12 : 15) * k * p.w; for (let i = 2; i < m; i++) { const u = i / m * n, a = u | 0, f = u - a, x = lerp(X[a], X[a + 1], f), y = lerp(Y[a], Y[a + 1], f), q = s * (1 - .45 * i / m), w = sin(t * 1.4 + i) * .12; for (const d of [-1, 1]) { const an = -.55 * d + w + (d < 0 ? PI : 0) + (p.kind === 'hyd' ? 0 : (i % 3 - 1) * .3), ex = x + cos(an) * q, ey = y + sin(an) * q * (d < 0 ? 1 : 1) - q * .1, nx = -sin(an) * q * .2, ny = cos(an) * q * .2; ctx.moveTo(x, y); ctx.quadraticCurveTo((x + ex) / 2 + nx, (y + ey) / 2 + ny, ex, ey); ctx.quadraticCurveTo((x + ex) / 2 - nx, (y + ey) / 2 - ny, x, y); } } ctx.fill();
      if (p.kind === 'sarg') { ctx.fillStyle = css(light(p.c, .3)); ctx.beginPath(); for (let i = 3; i < m; i += 3) { const u = i / m * n, a = u | 0, x = X[a] + (i % 2 ? 6 : -6) * k, y = Y[a]; ctx.moveTo(x + 2.6 * k, y); ctx.arc(x, y, 2.6 * k, 0, TAU); } ctx.fill(); }
    }
    /* 멈춘 화면: 물고기를 모두 불러와서 한 장 그린다 */
    shot() { if (this.sea) this.sea.rush = 1; this.draw(); if (this.sea) this.sea.rush = 0; }
    draw() {
      if (this.sea) { this.sea.draw(); return; }
      const { ctx, W, H, dpr, pal: P, time: t } = this; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(this.bg, 0, 0); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* 바닥에 일렁이는 빛 */
      const C = caustics(), f = t * 3.2, a = (f | 0) % C.length, b = (a + 1) % C.length, m = f % 1, fy = this.farY, ct = max(.05, P.ra * .62);
      ctx.save(); ctx.beginPath(); ctx.rect(0, fy, W, H - fy); ctx.clip(); ctx.globalCompositeOperation = 'lighter'; const cw = clamp(W * .3, 230, 420);
      for (let r = 0; r < 3; r++) { const y0 = lerp(fy, H, r / 3), h = (H - fy) / 3 + 1, k = .62 + r * .3; for (let x = -((t * 5 + r * 90) % (cw * k)); x < W; x += cw * k) { ctx.globalAlpha = ct * (.32 + r * .2) * (1 - m); ctx.drawImage(C[a], 0, r * 52, 168, 60, x, y0, cw * k + .5, h); ctx.globalAlpha = ct * (.32 + r * .2) * m; ctx.drawImage(C[b], 0, r * 52, 168, 60, x, y0, cw * k + .5, h); } } ctx.restore();
      /* 빛줄기 */
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const nr = W > 700 ? 8 : 5; for (let i = 0; i < nr; i++) { const u = (i + .5) / nr, x = (u + sin(t * .07 + i * 2.1) * .06) * W * 1.05, w = W * (.13 + .07 * sin(i * 3.3)) + 40, al = P.ra * .34 * (.45 + .55 * sin(t * .33 + i * 1.7)); if (al <= .01) continue; ctx.globalAlpha = al; ctx.setTransform(dpr, 0, (u - .38) * -.5 * dpr - .12 * dpr, dpr, x * dpr, 0); ctx.drawImage(this.ray, -w / 2, -10, w, H * (.7 + .2 * sin(i * 5.1))); } ctx.restore(); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* 깊은 곳부터 앞으로 */
      const Q = []; this.props.forEach((p) => Q.push([p.z, 0, p])); this.plants.forEach((p) => Q.push([p.z, 1, p])); this.fish.forEach((q) => Q.push([q.enter > 0 ? -.1 : q.z, 2, q])); this.food.forEach((q) => Q.push([q.z, 3, q])); if (this.jar) Q.push([this.jar.z, 4, this.jar]); Q.sort((p, q) => q[0] - p[0]);
      for (const [, k, o] of Q) {
        if (k === 0) { ctx.fillStyle = css(P.w[3], .25); ctx.beginPath(); ctx.ellipse(o.x + o.w / 2, o.y + o.h * .95, o.w * .46, o.h * .07, 0, 0, TAU); ctx.fill(); ctx.drawImage(o.c, o.x, o.y, o.w, o.h); }
        else if (k === 1) this.plant(ctx, o); else if (k === 2) o.draw(ctx);
        else if (k === 3) { ctx.fillStyle = css(mix('#c98a4a', P.w[2], .15)); ctx.beginPath(); ctx.arc(o.x, o.y, 2.6, 0, TAU); ctx.fill(); }
        else { ctx.fillStyle = css(P.w[3], .3); ctx.beginPath(); ctx.ellipse(o.x + o.s * .1, this.floorY(o.z) + 2, o.s * .95, o.s * .16, 0, 0, TAU); ctx.fill(); ctx.drawImage(o.c, o.x - o.w * .48, this.floorY(o.z) - o.h * .84, o.w, o.h); }
      }
      /* 물속 먼지, 거품 */
      ctx.fillStyle = css(P.ray, .34); ctx.beginPath(); this.dust.forEach((d) => { const x = ((d[0] * W + t * d[2] * 5 + sin(t * .4 + d[3]) * 12) % (W + 10) + W + 10) % (W + 10), y = ((d[1] * H + t * d[2] * 3) % H); ctx.moveTo(x + d[2], y); ctx.arc(x, y, d[2], 0, TAU); }); ctx.fill();
      this.bub.forEach((b2) => { ctx.strokeStyle = 'rgba(240,255,252,.62)'; ctx.lineWidth = max(.7, b2.r * .2); ctx.fillStyle = 'rgba(230,255,250,.13)'; ctx.beginPath(); ctx.arc(b2.x, b2.y, b2.r, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(b2.x - b2.r * .35, b2.y - b2.r * .35, b2.r * .24, 0, TAU); ctx.fill(); });
      /* 물 표면 */
      const y0 = this.top; [[.4, 0, 5], [.62, 1.7, 3.4]].forEach(([al, p, h]) => { ctx.fillStyle = css(light(P.w[0], .55), al); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, y0); for (let x = 0; x <= W + 16; x += 16) ctx.lineTo(x, y0 + sin(x * .021 + t * 1.1 + p) * h + sin(x * .047 - t * .8 + p) * h * .5 - p * 3); ctx.lineTo(W, 0); ctx.fill(); });
      this.surface(ctx, y0, t); this.drop.forEach((d) => { ctx.fillStyle = 'rgba(245,255,253,.9)'; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, TAU); ctx.fill(); });
      ctx.drawImage(this.fg, 0, 0, W, H);
    }
    /* 계절: 봄 꽃잎, 여름 나뭇잎, 가을 단풍·은행잎, 겨울 눈 */
    surface(ctx, y0, t) {
      const s = this.season, W = this.W; this.float.forEach((o, i) => {
        if (s === 'winter') { const q = (o.y + t * .035 * o.s) % 1, y = y0 + q * this.H * .2, x = ((o.x + sin(t * .7 + o.r) * 16) % W + W) % W; ctx.globalAlpha = (1 - q) * .85; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 1.3 + o.s * 1.9 * (1 - q * .7), 0, TAU); ctx.fill(); ctx.globalAlpha = 1; return; }
        const x = ((o.x + t * o.v) % (W + 40) + W + 40) % (W + 40) - 20, y = y0 + 1 + sin(x * .021 + t * 1.1) * 4, r = sin(t * .6 + o.r) * .3, z = 7 * o.s; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(1, .42);
        ctx.fillStyle = s === 'spring' ? ['#ffd3de', '#ffc0d0', '#fff0f3'][i % 3] : s === 'summer' ? ['#5fa24a', '#79b757', '#4c8f43'][i % 3] : ['#d9482b', '#eeb42c', '#e07a2a'][i % 3];
        ctx.beginPath(); if (s === 'autumn' && i % 3 !== 1) { for (let k = 0; k < 10; k++) { const an = k / 10 * TAU, q = k % 2 ? z * .55 : z * 1.45; ctx.lineTo(cos(an) * q, sin(an) * q); } } else if (s === 'autumn') { ctx.moveTo(0, z); ctx.quadraticCurveTo(-z * 1.7, -z * .3, 0, -z * .9); ctx.quadraticCurveTo(z * 1.7, -z * .3, 0, z); } else { ctx.moveTo(-z * 1.3, 0); ctx.quadraticCurveTo(0, -z * 1.25, z * 1.3, 0); ctx.quadraticCurveTo(0, z * 1.25, -z * 1.3, 0); } ctx.fill(); ctx.restore();
      });
    }
  }
  FT.Tank2 = Tank; /* 3D가 안 되는 기기에서 쓰는 그림 어항. 평소에는 dive.js의 FT.Tank를 쓴다 */
})(typeof window !== 'undefined' ? window : globalThis);
