/* 짧은 효과음(직접 만든 소리)과 폰 진동. 소리는 설정에서 끌 수 있다 */
(function (G) {
  'use strict';
  const FT = G.FT; let ac = null, nz = null;
  const on = () => FT.store.set.snd !== false, ctx = () => { if (!ac) { const A = G.AudioContext || G.webkitAudioContext; if (!A) return null; ac = new A(); nz = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nz.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } if (ac.state === 'suspended') ac.resume().catch(() => {}); return ac; };
  FT.actx = ctx;
  /* 음 하나: 시작 높이 → 끝 높이 */
  const tone = (f0, f1, t, v, type, at) => { const c = ctx(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), n = c.currentTime + (at || 0); o.type = type || 'sine'; o.frequency.setValueAtTime(f0, n); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), n + t); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .008); g.gain.exponentialRampToValueAtTime(.0008, n + t); o.connect(g).connect(c.destination); o.start(n); o.stop(n + t + .02); };
  /* 물소리와 바람 빠지는 소리 */
  const hiss = (f0, f1, q, t, v, at) => { const c = ctx(); if (!c) return; const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(), n = c.currentTime + (at || 0); s.buffer = nz; s.loop = true; b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f0, n); b.frequency.exponentialRampToValueAtTime(f1, n + t); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .012); g.gain.exponentialRampToValueAtTime(.0008, n + t); s.connect(b).connect(g).connect(c.destination); s.start(n, Math.random() * .5); s.stop(n + t + .02); };
  const N = {
    drip: () => { tone(620, 1250, .055, .05); tone(240, 160, .09, .05, 'sine', .03); },
    bloop: () => { tone(280, 720, .09, .06); tone(420, 1100, .07, .04, 'sine', .07); }, plop: () => { tone(520, 160, .12, .1); hiss(900, 300, 1.2, .16, .05); }, splash: () => { hiss(1800, 420, .7, .55, .16); hiss(5200, 1500, .8, .35, .07, .04); tone(210, 60, .25, .12); }, tick: () => { hiss(3200, 2600, 6, .022, .09); }, nib: () => { tone(150, 95, .07, .2, 'triangle'); }, bite: () => { tone(120, 42, .22, .34, 'triangle'); hiss(700, 200, 1, .2, .08); }, snap: () => { hiss(4200, 600, 1.4, .16, .24); tone(900, 120, .14, .1, 'square'); }, ding: () => { [659, 784, 988, 1319].forEach((f, i) => { tone(f, f, .42, .07, 'triangle', i * .09); }); }, cut: () => { hiss(5200, 2300, 2.2, .13, .12); tone(170, 90, .07, .12, 'triangle', .1); }, chomp: () => { hiss(1400, 500, 2, .07, .12); hiss(1200, 420, 2, .07, .1, .12); }, cast: () => { hiss(700, 3800, 1.1, .3, .12); hiss(2600, 1500, 5, .5, .035, .22); }, drag: () => { hiss(4300, 3700, 9, .016, .075); }, thump: () => { tone(96, 46, .13, .3, 'sine'); }, heavy: () => { tone(82, 40, .36, .3, 'sine'); }, flut: () => { for (let i = 0; i < 6; i++) tone(190, 120, .035, .13, 'triangle', i * .062); }, splash2: () => { hiss(2300, 700, .8, .2, .07); }, plant: () => { tone(170, 90, .12, .16, 'triangle'); hiss(600, 260, 1, .22, .07); }, flee: () => { hiss(500, 2100, .9, .26, .1); }, no: () => { tone(260, 180, .16, .08, 'triangle'); },
  };
  FT.snd = (k) => { if (!on() || !N[k]) return; try { N[k](); } catch (e) { /* 소리가 안 나도 노는 데는 지장 없다 */ } };
  /* 낮은 울림. 폰은 스피커가 몸통을 떨게 하는 높이(170Hz쯤)로 세게, 컴퓨터는 은은하게. v 0이면 멎는다, z 떨리는 빠르기 */
  let U = null; const touch = !!(G.matchMedia && matchMedia('(pointer: coarse)').matches);
  FT.hum = (v, z) => {
    if (!(v > .01) || !on()) { if (U) { const q = U, n = ac.currentTime; U = null; q.g.gain.cancelScheduledValues(n); q.g.gain.setTargetAtTime(0, n, .035); q.o.forEach((o) => o.stop(n + .3)); } return; }
    try { const c = ctx(); if (!c) return; const n = c.currentTime; if (!U) { const g = c.createGain(), a = c.createGain(), l = c.createOscillator(), d = c.createGain(), w = (t, f, k) => { const o = c.createOscillator(), q = c.createGain(); o.type = t; o.frequency.value = f; q.gain.value = k; o.connect(q).connect(a); o.start(); return o; }; g.gain.value = 0; a.gain.value = .62; l.type = 'triangle'; d.gain.value = .38; l.connect(d).connect(a.gain); l.start(); a.connect(g).connect(c.destination); U = { g, l, o: touch ? [w('sine', 172, .8), w('triangle', 86, .5), l] : [w('sine', 58, .9), w('triangle', 87, .35), l] }; } U.l.frequency.setTargetAtTime(z || 11, n, .05); U.g.gain.setTargetAtTime(v * (touch ? .55 : .20), n, .03); } catch (e) { /* 소리가 막힌 창 */ }
  };
  /* 진동은 안드로이드 폰에서만 된다 */
  FT.buzz = (p) => { if (p && FT.store.set.buzz === false) return false; try { return !!(navigator.vibrate && navigator.vibrate(p)); } catch (e) { return false; } };
  FT.canBuzz = () => !!navigator.vibrate && matchMedia('(pointer: coarse)').matches;
})(window);
