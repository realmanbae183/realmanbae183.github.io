/* 잔잔한 음악: 아침 바다, 노을, 물속, 밤바다. 처음 손을 대면 조용히 시작하고, 자리와 시간이 바뀌면 천천히 넘어간다.
   곡과 악기는 모두 직접 만든 것(dev/song_make.js). 다른 앱에서 듣던 노래를 끊지 않게 효과음과 같은 길로 튼다 */
(function (G) {
  'use strict';
  const FT = G.FT, h = FT.h, D = document, B = D.body, { min, max } = Math;
  const LEN = { day: 87.2727, dusk: 87.8049, deep: 88, night: 87.2727 }, NAME = { day: '아침 바다', dusk: '노을', deep: '물속', night: '밤바다' }, NEXT = { day: 'dusk', dusk: 'night', deep: 'night', night: 'dusk' }, HEAD = .06;
  /* 켜고 끔과 크기는 기계마다 따로 적어 둔다(폰은 켜고 컴퓨터는 끄고) */
  const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* 이번 한 번만 기억한다 */ } }; let yes = get('fish-song') !== '0', loud = +(get('fish-songv') || .5);
  const on = () => yes && !FT.newtab, vol = () => Math.pow(max(0, min(1, loud || 0)), 1.5);
  let live = false, cur = null, busy = 0, place = '', since = 0, duck = 1, duckT = 0, ac = null, out = null, tick = 0, bad = 0; const bufs = new Map(), btns = new Set();
  /* 지금 자리에 맞는 곡 */
  function here() { if (B.dataset.view === 'under') return 'deep'; const d = new Date(), t = d.getHours() + d.getMinutes() / 60, [r, s] = FT.sunTimes(d); return t > r + .4 && t < s - 1.2 ? 'day' : t >= s - 1.2 && t < s + .9 ? 'dusk' : t > r - .8 && t <= r + .4 ? 'dusk' : 'night'; }
  /* 폰 기억을 아끼려고 24kHz로 풀고, 곡은 두 개까지만 들고 있는다 */
  async function load(k) {
    if (bufs.has(k)) { const b = bufs.get(k); bufs.delete(k); bufs.set(k, b); return b; } const r = await fetch(`song/${k}.mp4`); if (!r.ok) throw new Error('노래 파일'); const a = await r.arrayBuffer(), O = G.OfflineAudioContext || G.webkitOfflineAudioContext; let c = null; try { c = new O(2, 1, 24000); } catch (e) { c = ac; }
    const b = await new Promise((ok, no) => { const p = c.decodeAudioData(a, ok, no); if (p && p.catch) p.then(ok, no); }); bufs.set(k, b); while (bufs.size > 2) bufs.delete(bufs.keys().next().value); return b;
  }
  const fade = (q, v, t) => { const n = ac.currentTime, g = q.g.gain; g.cancelScheduledValues(n); g.setValueAtTime(q.v, n); q.v0 = q.v; q.t0 = n; q.v1 = v; q.td = t; g.linearRampToValueAtTime(v, n + t); }, now = (q) => (q.v = q.td ? q.v0 + (q.v1 - q.v0) * min(1, (ac.currentTime - q.t0) / q.td) : q.v);
  function stop(t) { const q = cur; cur = null; if (!q) return; now(q); fade(q, 0, t); q.s.stop(ac.currentTime + t + .1); q.s.onended = () => q.g.disconnect(); }
  async function go(k, t) {
    const my = ++busy; let b; try { b = await load(k); } catch (e) { bad++; if (my === busy) busy++; return; } if (my !== busy || !live || !on() || D.hidden) return;
    const wait = cur ? 2.4 : 0; if (cur) stop(3); const s = ac.createBufferSource(), g = ac.createGain(), at = ac.currentTime + wait; s.buffer = b; s.loop = true; s.loopStart = HEAD; s.loopEnd = min(b.duration - .02, HEAD + LEN[k]); g.gain.value = 0; s.connect(g).connect(out); s.start(at, HEAD); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(1, at + (t || 1.6)); cur = { k, s, g, v: 0, v0: 0, v1: 1, t0: at, td: t || 1.6, end: at + LEN[k] * 2 }; since = performance.now(); mark();
  }
  function beat() {
    if (!live || !ac) return; if (D.hidden || !on()) return; if (ac.state === 'suspended') { ac.resume().catch(() => {}); return; } const t = performance.now(); if (duck < 1 && t > duckT) { duck = 1; level(1.8); }
    const w = here(); if (!cur) { if (!wait) { wait = 1; go(w, 2.6).finally(() => { wait = 0; place = w; }); } return; } if (wait) return;
    if (w !== place && t - since > 3500) { wait = 1; go(w).finally(() => { wait = 0; place = w; }); } else if (ac.currentTime > cur.end - 3.1) { wait = 1; go(cur.k === place ? NEXT[place] : place, 2).finally(() => { wait = 0; }); }
  }
  let wait = 0; const level = (t) => { if (out) out.gain.setTargetAtTime(vol() * duck * .95, ac.currentTime, (t || .3) / 3); };
  function start() { if (live || !on() || bad > 2) return; ac = FT.actx && FT.actx(); if (!ac) return; live = true; if (!out) { out = ac.createGain(); out.gain.value = vol() * .95; out.connect(ac.destination); } clearInterval(tick); tick = setInterval(beat, 400); beat(); }
  function halt(t) { live = false; busy++; wait = 0; clearInterval(tick); if (cur) stop(t || .6); mark(); }
  /* 입질이 오거나 물고기와 버틸 때는 노래가 비켜 준다 */
  const low = (ms, k) => { if (!cur) return; duck = k || .28; duckT = performance.now() + ms; level(.25); }, hum = FT.hum, snd = FT.snd; FT.hum = (v, z) => { if (v > .01) low(1500); hum(v, z); }; FT.snd = (k) => { if (k === 'bite' || k === 'snap' || k === 'ding') low(2200, .4); snd(k); };
  const mark = () => btns.forEach((b) => { if (!b.isConnected && b.dataset.was) { btns.delete(b); return; } if (b.isConnected) b.dataset.was = 1; const o = on(); b.setAttribute('aria-pressed', String(o)); b.setAttribute('aria-label', o ? '노래 끄기' : '노래 켜기'); b.title = o ? '노래 끄기' : '노래 켜기'; });
  const set = (v) => { yes = v; put('fish-song', v ? '1' : '0'); if (v) { bad = 0; start(); } else halt(.5); setTimeout(mark, 0); };
  let one = null;
  FT.song = {
    /* 화면 위의 음표 단추 */
    btn() { if (FT.newtab) return null; if (one) return one; const b = one = h('button.tune', { type: 'button', id: 'note', onclick: () => { const v = !on(); set(v); FT.toast(v ? '노래를 켰어요' : '노래를 껐어요'); } }, FT.icon('note')); btns.add(b); setTimeout(mark, 0); return b; },
    /* 더보기의 설정 */
    rows() { const r = h('input', { type: 'range', id: 'set-song', min: 5, max: 100, step: 5, value: Math.round(loud * 100) }), f = h('label.field', { htmlFor: 'set-song', hidden: !on() }, h('span.lb', '노래 크기'), r); r.addEventListener('input', () => { loud = r.value / 100; level(.1); put('fish-songv', String(loud)); });
      return [FT.sw('잔잔한 노래', '자리와 시간에 맞춰 네 곡이 흘러요. 입질이 오면 작아져요', on(), (v) => { set(v); f.hidden = !v; }), f]; },
    get now() { return cur ? { k: cur.k, n: NAME[cur.k], place, duck, level: out ? +out.gain.value.toFixed(3) : 0, voice: +cur.g.gain.value.toFixed(3), state: ac.state } : { state: ac ? ac.state : 'none', live, bad }; }, here, start, halt,
  };
  const wake = () => { if (on()) start(); if (live && ac.state === 'suspended') ac.resume().catch(() => {}); }; ['pointerdown', 'keydown', 'touchend'].forEach((e) => D.addEventListener(e, wake, { passive: true, capture: true }));
  D.addEventListener('visibilitychange', () => { if (!ac) return; if (D.hidden) { if (cur) ac.suspend().catch(() => {}); } else if (live) ac.resume().catch(() => {}); });
})(window);
