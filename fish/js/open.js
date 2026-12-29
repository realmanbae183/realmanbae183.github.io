/* 여는 화면: 표지 → 물속에서 물 위 좌대로 솟는 짧은 영상 → 앱.
   처음에는 길게, 다음부터는 짧게 나오고 아무 데나 누르면 넘어간다 */
(function (G) {
  'use strict';
  const FT = (G.FT = G.FT || {}), D = document, B = D.body, el = D.getElementById('cover'), { sin, cos, min, max, atan2, random: rnd } = Math, K = (FT.open = { on: false }), off = !el || B.classList.contains('clean') || /[?&][zq]=/.test(location.search);
  const TIP = ['감성돔은 수컷으로 태어나 자라면서 암컷이 돼요', '눈이 왼쪽에 몰렸으면 광어, 오른쪽이면 도다리예요', '갈치는 꼿꼿이 서서 먹이를 기다려요', '문어는 심장이 세 개예요', '전갱이는 옆구리에 톱니 같은 비늘이 있어요', '쥐치는 놀라면 등가시를 세워요', '복어는 물을 삼켜서 몸을 부풀려요', '뱀장어는 먼바다에서 태어나 강에서 자라요', '연어는 태어난 강으로 돌아와요', '늙은 돌돔 수컷은 줄무늬가 흐려지고 입이 검어져요', '물고기를 누르면 버릇을 볼 수 있어요', '밥을 자주 주면 친해져서 먼저 다가와요'];
  if (off) { if (el) el.remove(); K.load = K.use = () => {}; return; }
  try { D.fonts.load("400 40px 'Do Hyeon'", '내가 잡은 물고기가 여기서 살아요 도감'); } catch (e) { /* 오래된 브라우저 */ }
  const bar = el.querySelector('b'), tip = el.querySelector('.cb p'), skip = el.querySelector('button'); let p = .04, n = 0, T = null, A = null, st = 0, cast = null, tt = 0, S = null, full = false, to = 0; const set = (v) => { p = max(p, v); bar.style.transform = `scaleX(${p.toFixed(3)})`; };
  let ti = Math.floor(rnd() * TIP.length); const turn = () => { tip.textContent = TIP[ti++ % TIP.length]; }; turn(); const tm = setInterval(turn, 3600); D.addEventListener('load', (e) => { if (e.target && e.target.tagName === 'SCRIPT') set(min(.42, .04 + ++n * .0062)); }, true); set(.06); B.classList.add('film');
  K.load = (v) => set(.42 + .58 * v);
  const gone = () => { clearInterval(tm); K.on = false; B.classList.remove('film'); el.classList.add('bye'); setTimeout(() => el.remove(), 700); };
  /* 바다가 준비되면 부른다. show: 영상을 보여 줄지 */
  K.use = function (tank, show) { T = tank; A = T && T.abv; let first = true, last = 0; try { last = +localStorage.getItem('film') || 0; first = !last; } catch (e) { /* 저장이 막힌 창 */ } /* 한 시간 안에 다시 열면 바로 들어간다 */ if (last > 1 && Date.now() - last < 36e5) show = false; if (!T || !T.d3 || !A || !show || matchMedia('(prefers-reduced-motion: reduce)').matches) { gone(); return; } full = first || K.again; try { localStorage.setItem('film', String(Date.now())); } catch (e) { /* 저장이 막힌 창 */ } play(); };
  const ACT = { sea: [['chamdom', 62], ['gamseong', 46], ['bangeo', 86], ['doldom', 42], ['jeongaengi', 24], ['jeongaengi', 26], ['jeongaengi', 23], ['jeongaengi', 25], ['jeongaengi', 22], ['jeongaengi', 27], ['jeongaengi', 24]], river: [['ingeo', 62], ['ssogari', 40], ['songeo', 44], ['bass', 42], ['pirami', 13], ['pirami', 12], ['pirami', 14], ['pirami', 12], ['pirami', 13]] };
  function play() {
    const L = T.L, h = L.home, own = T.mine().slice(0, 14); K.on = true; clearInterval(tm); el.classList.add('film'); el.onclick = () => end(); skip.hidden = false; skip.onclick = (e) => { e.stopPropagation(); end(); };
    A.quit(); S = { y: L.h(h.x, h.z) + 1.5, yaw: h.yaw }; cast = own.length > 3 ? own : own.concat(ACT[T.env].map(([i, l], j) => ({ key: 'act' + j, sp: FT.sp(i), len: l, img: null })).filter((q) => q.sp)); T.cast = cast; T.life.set(cast);
    /* 배우들: 눈앞을 가로질러 헤엄친다 */
    T.life.fish.forEach((f, i) => { const sm = f.L < .62, s = i % 2 ? 1 : -1; if (f.hole) { f.hole.who = null; f.hole = null; } f.A = sm ? { d: 3.6 + rnd() * 1.5, x: -3.4 - rnd() * 2.2, y: .5 + rnd() * 1, s: 1, v: 1.25, p: rnd() * 6 } : { d: 2.6 + i * .8, x: s * (-1.1 - i * .55), y: .05 + (i % 3) * .5, s, v: .55 + rnd() * .2, p: rnd() * 6 }; f.gr = 1; f.hid = 0; f.S = null; f.bury = 0; f.lay2 = 0; f.ctl = swim; });
    tt = 0; st = 1; T.tool = tool; T.goal = T.fol = null; tool.step(.001); T.life.step(.001); if (full) word('내가 잡은 물고기가', '여기서 살아요'); FT.snd && FT.snd('bloop'); to = setTimeout(() => end(), full ? 16000 : 10000);
  }
  const word = (a, b) => { const e = el.querySelector('.ct'); e.innerHTML = '<p class="w1"></p><p class="w2"></p>'; e.children[0].textContent = a; e.children[1].textContent = b; el.classList.add('say'); };
  function swim(f, dt) { const q = f.A, c = S, t = tt, x = q.x + q.s * q.v * t, F = [sin(c.yaw), -cos(c.yaw)], R = [cos(c.yaw), sin(c.yaw)], px = T.L.home.x + F[0] * (q.d + 1) + R[0] * x, pz = T.L.home.z + F[1] * (q.d + 1) + R[1] * x; f.x = px; f.z = pz; f.y = max(T.L.h(px, pz) + f.r + .1, c.y + q.y + sin(t * .9 + q.p) * .12); f.Y = atan2(R[1] * q.s, -R[0] * q.s) + sin(t * 1.1 + q.p) * .16 - .22 * q.s; f.P = sin(t * .9 + q.p + 1.4) * .06; f.roll = 0; f.v = q.v + .4; f.u[0] = f.u[1] = f.u[2] = 0; f.hold = 0; f.nohit = 1; f.bury = 0; f.lay2 = 0; void dt; }
  const tool = { tap: () => (end(), true), down() {}, up: () => true, move: () => true, wheel: () => true,
    step(dt) { if (!K.on || st !== 1) return; tt += dt; const Z = full ? 5 : 2.3, u = max(0, min(1, (tt / Z - .3) / .7)), e = u * u * (3 - 2 * u), h = T.L.home, c = T.cam; T.p = [h.x + sin(S.yaw) * tt * .22, S.y + e * e * (T.L.ys - S.y - 1.4), h.z - cos(S.yaw) * tt * .22]; T.v = [0, 0, 0]; c.yaw = S.yaw; c.pitch = -.02 + e * e * .85; if (tt > Z) { st = 2; el.classList.remove('say'); T.tool = null; A.rise(); if (FT.snd) FT.snd('splash'); watch(); } } };
  /* 물 위로 나오면 제목을 띄운다 */
  function watch() { const i = setInterval(() => { if (!K.on) return clearInterval(i); if (!A.on) return; clearInterval(i); const e = el.querySelector('.ct'); e.innerHTML = '<h1></h1><p></p>'; e.children[0].textContent = '내 물고기 도감'; e.children[1].textContent = '내가 잡은 물고기가 사는, 나만의 바다'; el.classList.add('say', 'title'); setTimeout(() => end(), full ? 3300 : 1200); }, 60); }
  function end() { if (!K.on) return; K.on = false; clearTimeout(to); st = 0; if (T.tool === tool) T.tool = null; const home = () => { T.cast = null; for (const f of T.life.fish) { f.ctl = null; f.A = null; f.nohit = 0; } T.life.set(T.mine()); T.life.rebase(); for (const f of T.life.fish) T.life.place(f); if (T.on.zone) T.on.zone(); }; if (A.on) home(); else if (A.up1) { const i = setInterval(() => { if (A.on) { clearInterval(i); home(); } }, 60); } else T.fade(() => { home(); A.open(); }); K.again = false; gone(); if (K.done) K.done(); }
  /* 다시 보기: 표지를 새로 붙여서 튼다 */
  K.replay = () => { FT.go('tank'); if (!el.isConnected) { el.className = ''; el.querySelector('.ct').innerHTML = ''; B.append(el); } B.classList.add('film'); K.again = true; full = true; const t = FT.tankOf(); if (t) { T = t; A = t.abv; setTimeout(() => { if (A && A.on) play(); else if (A) { t.fade(() => { A.open(); play(); }); } }, 80); } };
  K.dbg = () => ({ st, tt, p });
})(window);
