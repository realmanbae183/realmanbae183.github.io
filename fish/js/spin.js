/* 손가락으로 돌려 보는 3D 물고기. 도감 그림을 먼저 보여 주고, 준비되면 그 자리에서 헤엄치기 시작한다.
   FT.turn(어종, 너비, 높이) → 화면에 넣을 요소. 화면에서 빠지면 저절로 멈춘다. */
(function (G) {
  'use strict';
  const FT = G.FT, { h, icon } = FT, calm = matchMedia('(prefers-reduced-motion: reduce)');
  FT.turn = function (sp, w, ht) {
    const PAD = .1, c = FT.art(sp, w, ht, { now: true, pad: PAD }), tip = h('span.spintip', { 'aria-hidden': 'true' }, icon('turn'), '끌어서 돌려 보기'), box = h('div.spin', { role: 'group', tabindex: 0, 'aria-label': `${sp.ko} 3D 모습. 왼쪽, 오른쪽 화살표로 돌려요` }, c, tip); tip.hidden = true;
    let on = false, raf = 0, last = 0, vis = true, my = false, dy = 0, dp = 0, vy = 0, t = 0, ph = 2.2, fit = null, grab = null, io = null; const W = c.width, H = c.height;
    const paint = () => {
      const r = FT.shot3(sp, W, H, { pad: PAD, dy, dp, ph, hold: fit || undefined, W: Math.min(1024, Math.max(512, W)) }); if (!r) return false; fit = fit || r.fit; c._pic = null; const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.drawImage(r.c, 0, 0, r.W, r.H, 0, 0, W, H); return true;
    };
    const kick = () => { if (on && !raf && vis) { last = 0; raf = requestAnimationFrame(tick); } };
    function tick(now) {
      raf = 0; if (!c.isConnected) return stop(); if (!vis) return; const dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now; let more = !calm.matches || !!grab;
      if (!calm.matches) { ph += dt * 3.6; if (!my) { t += dt; dy = .46 * Math.sin(t * .62) * Math.min(1, t / 1.6); } }
      if (my && !grab && Math.abs(vy) > .01) { dy += vy * dt; vy *= Math.exp(-dt * 3); more = true; }
      if (!paint()) { setTimeout(kick, 1200); return; } /* 그래픽이 잠깐 끊겼으면 마지막 그림을 둔 채 기다린다 */ if (more) kick2();
    }
    const kick2 = () => { if (!raf) raf = requestAnimationFrame(tick); };
    function stop() { on = false; if (raf) cancelAnimationFrame(raf); raf = 0; if (io) io.disconnect(); }
    /* 시트가 다 열린 다음에 모형을 만든다 */
    setTimeout(async () => {
      if (!c.isConnected || !FT.shot3) return; await FT.pic(sp); if (!c.isConnected) return; try { if (!paint()) return; } catch (e) { console.warn('3D', e); return; }
      on = true; tip.hidden = false; box.classList.add('live'); if (G.IntersectionObserver) { io = new IntersectionObserver((l) => { vis = l[l.length - 1].isIntersecting; if (vis) kick(); }); io.observe(c); } kick();
    }, 260);
    const own = () => { my = true; tip.classList.add('bye'); };
    box.addEventListener('pointerdown', (e) => { if (!on || e.button) return; grab = { x: e.clientX, y: e.clientY, t: e.timeStamp }; vy = 0; try { box.setPointerCapture(e.pointerId); } catch (x) { /* 이미 뗀 손가락 */ } kick(); });
    box.addEventListener('pointermove', (e) => { if (!grab) return; const dx = e.clientX - grab.x, q = dx / (box.clientWidth || w) * 4.2, s = Math.max(.004, (e.timeStamp - grab.t) / 1000); if (dx) own(); dy += q; vy = vy * .6 + q / s * .4; if (e.pointerType === 'mouse') dp = Math.max(-.7, Math.min(.7, dp + (e.clientY - grab.y) * .006)); grab = { x: e.clientX, y: e.clientY, t: e.timeStamp }; kick(); });
    const drop = (e) => { if (!grab) return; if (e.timeStamp - grab.t > 90) vy = 0; vy = Math.max(-5, Math.min(5, vy)); grab = null; kick(); }; ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((n) => box.addEventListener(n, drop));
    box.addEventListener('keydown', (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!d || !on) return; e.preventDefault(); own(); vy = d * 1.8; kick(); });
    return box;
  };
})(window);
