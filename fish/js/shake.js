/* 폰을 떠는 손맛.
   웹에서는 진동의 세기를 고를 수 없고 켜고 끄는 것만 된다. 그래서 모터가 식을 틈을 줄이고 길게 몰아쳐서 세게 느끼게 한다.
   큰 물고기일수록 한 번이 길고 쉬는 틈이 짧다. 폰에서는 낮은 소리도 같이 내서 몸통까지 울린다.
   FT.shk.big(힘)        물고기 힘(FT.pullOf) → 0 멸치 ~ 1 방어 1m 이상
   FT.shk.pull(o)        힘겨루기 동안 매 순간. o = { b 크기, on 째는 중, beat 떨림 모양, live 남은 힘 0~1, hot 줄이 끊어지기 직전, reel 감는 중 }
   FT.shk.hit(이름, b)   한 방: nib bite set run jump stuck free last lift flap snap
   FT.shk.play(무늬, b)  어종마다 다른 입질 무늬를 크기에 맞게 키워서
   FT.shk.step(dt, 것들) 화면 흔들림 · FT.shk.stop() 뚝 */
(function (G) {
  'use strict';
  const FT = G.FT, D = document, { min, max, round, random, exp, sin, PI } = Math, clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, t) => a + (b - a) * t, rr = (a, b) => a + random() * (b - a), now = () => performance.now(), calm = G.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const K = (FT.shk = { log: null }); let end = 0, lock = 0, mode = '', am = 0, els = [], ph = 0, hum = 0;
  /* 이 폰에서 고른 세기: 3 끝까지, 2 보통, 1 살살 */
  K.level = (v) => { if (v) FT.keep.set('bz', String(v)); return clamp(+(FT.keep.get('bz') || 3) || 3, 1, 3); };
  K.big = (p) => clamp((p - .33) / .66, 0, 1);
  const fit = (L) => { const lv = K.level(), a = [0, .26, .72, 1][lv], g = [0, 2.6, 1.35, 1][lv], d = [0, 30, 6, 0][lv]; return L.slice(0, 99).map((v, i) => max(i % 2 ? 1 : 9, min(9000, round(i % 2 ? v * g + d : v * a)))); };
  const send = (L, hold) => { const P = fit(L), t = P.reduce((a, v) => a + v, 0), n = now(); if (K.log) K.log.push([n, P]); if (D.hidden) return; FT.buzz(P); end = n + t; lock = hold ? end : 0; };

  /* ───── 이어서 떨기 ───── 약 1초어치를 짜서 끝나기 직전에 다음 것을 잇는다 */
  function weave(o) {
    const b = clamp(o.b, 0, 1), L = []; let t = 0; const put = (a, g) => { a *= rr(.88, 1.14); L.push(a, g); t += a + g; }, chat = (n, a, g) => { for (let i = 0; i < n; i++) put(a, g); };
    if (o.hot) { while (t < 420) put(lerp(34, 62, b), lerp(24, 15, b)); return L; }
    if (o.on) {
      while (t < 900) {
        const q = o.beat;
        if (q === 'flutter') { chat(5, lerp(30, 66, b), lerp(24, 13, b)); put(lerp(110, 460, b), lerp(26, 13, b)); }
        else if (q === 'shake3') { chat(3, lerp(80, 210, b), lerp(54, 30, b)); chat(3, lerp(26, 70, b), lerp(24, 14, b)); }
        else if (q === 'heavy') put(lerp(300, 980, b), lerp(80, 13, b));
        else if (q === 'jet') { put(lerp(240, 760, b), 16); put(lerp(50, 80, b), 20); put(lerp(30, 60, b), 30); }
        else if (q === 'twist') { put(lerp(70, 230, b), 18); put(lerp(44, 110, b), 28); put(lerp(100, 300, b), 16); }
        else { put(lerp(120, 660, b), lerp(40, 13, b)); chat(4, lerp(32, 84, b), lerp(28, 17, b)); }
      }
      return L;
    }
    const v = .45 + .55 * clamp(o.live, 0, 1); while (t < 700) put(lerp(18, 170, b) * v, lerp(96, 22, b) / v); return L;
  }
  K.pull = function (o) {
    const n = now(), m = o.hot ? 'hot' : o.on ? 'on' : 'off'; if (n < lock) { rumble(o); return; }
    if (m !== mode || n > end - 70) { mode = m; send(weave(o)); }
    am = max(am, (o.on ? lerp(.9, 9, o.b) : lerp(.25, 3.4, o.b) * clamp(o.live, .2, 1)) * (o.hot ? 1.35 : 1)); rumble(o);
  };
  const rumble = (o) => { if (!FT.hum) return; hum = (o.on ? lerp(.10, 1, o.b) : lerp(.03, .42, o.b) * clamp(o.live, .2, 1)); FT.hum(hum, o.hot ? 17 : o.beat === 'heavy' ? 6 : o.beat === 'flutter' ? 15 : 11); };

  /* ───── 한 방 ───── */
  const H = {
    nib: (b) => [lerp(42, 95, b)],
    bite: (b) => (b < .2 ? [170, 30, 110, 30, 110, 30, 220] : [lerp(320, 900, b), 14, lerp(90, 190, b), 14, lerp(90, 190, b), 14, lerp(90, 190, b), 14, lerp(260, 900, b)]),
    set: (b) => [lerp(190, 950, b), 14, 70, 14, 70, 14, 70, 14, lerp(90, 380, b)],
    jump: (b) => Array.from({ length: 13 }, (_, i) => (i % 2 ? lerp(30, 18, b) : lerp(46, 130, b))),
    stuck: (b) => [lerp(340, 950, b)], free: (b) => [lerp(60, 170, b), 26, lerp(120, 380, b)],
    last: (b) => [lerp(240, 900, b), 14, 64, 14, 64, 14, 64, 14, lerp(180, 620, b)],
    lift: (b) => [lerp(70, 190, b), 24, lerp(70, 190, b), 24, lerp(280, 850, b)],
    flap: (b) => Array.from({ length: b > .5 ? 9 : 5 }, (_, i) => (i % 2 ? lerp(38, 20, b) : lerp(22, 105, b) * rr(.8, 1.2))),
    snap: () => [80],
  }, A = { nib: [.6, 2.4], bite: [4, 17], set: [5, 21], jump: [3, 14], stuck: [3, 13], free: [2, 7], last: [5, 19], lift: [4, 15], flap: [.8, 5], snap: [7, 16] };
  K.hit = function (k, b) { b = clamp(b || 0, 0, 1); if (!H[k]) return; send(H[k](b), k !== 'nib'); const a = A[k]; am = max(am, lerp(a[0], a[1], b)); if (FT.hum && /bite|set|last|stuck|lift/.test(k)) { FT.hum(lerp(.2, 1, b), 12); clearTimeout(K.t); K.t = setTimeout(() => FT.hum(0), min(1600, end - now())); } };
  /* 입질 무늬: 켜는 길이는 늘리고 쉬는 길이는 줄인다 */
  K.play = function (p, b) { if (!p) return; b = clamp(b || 0, 0, 1); const L = (Array.isArray(p) ? p : [p]).map((v, i) => (i % 2 ? v * lerp(.95, .6, b) : v * lerp(1.35, 2.3, b))); send(L); am = max(am, lerp(.5, 3, b)); };
  K.stop = function (soft) { end = lock = 0; mode = ''; clearTimeout(K.t); if (!soft) FT.buzz(0); if (K.log) K.log.push([now(), 0]); if (FT.hum) FT.hum(0); };

  /* ───── 화면 흔들림 ───── */
  K.step = function (dt, list) {
    ph += dt; am *= exp(-dt * 6.5); const off = calm.matches || am < .12; if (off && !els.length) return; if (off) { K.rest(); return; }
    els = list.filter(Boolean); const a = min(22, am), s = min(1.1, 1 + a * 2.1 / max(320, min(G.innerWidth, G.innerHeight))); els.forEach((e, i) => { const k = i ? .42 : 1, x = rr(-1, 1) * a * k, y = rr(-1, 1) * a * k, r = (i ? 0 : sin(ph * 41 + i) * a * .035); const c = e.style; c.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`; if (!i) { c.rotate = r.toFixed(3) + 'deg'; c.scale = s.toFixed(4); } });
  };
  K.rest = function () { am = 0; els.forEach((e) => { const c = e.style; c.translate = c.rotate = c.scale = ''; }); els = []; };

  /* 설정에서 맛보기: 물고기 한 마리와 5초 겨룬다 */
  K.taste = function (id, len) {
    if (K.on) K.on(); const s = FT.sp(id), F = new FT.Fight(id, len, s ? s.spd : 1), b = K.big(F.pw), cv = D.querySelector('main') || D.body; let t = -.95, last = now(), go = true; K.on = () => { go = false; K.on = null; K.stop(); K.rest(); }; K.hit('bite', b);
    const f = () => { if (!go) return; const n = now(), dt = min(.05, (n - last) / 1000); last = n; const t0 = t; t += dt; if (t0 < 0 && t >= 0) K.hit('set', b); if (t > 0) { F.step(dt, 0, 0); F.take(); K.pull({ b, on: F.run, beat: F.f.beat, live: F.sta }); } K.step(dt, [cv]); if (t > 4.6) return K.on(); requestAnimationFrame(f); }; f();
  };
  D.addEventListener('visibilitychange', () => { if (D.hidden) { K.stop(); K.rest(); } }); void PI;
})(window);
