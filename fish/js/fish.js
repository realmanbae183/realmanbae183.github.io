/* 물고기 그림. 3D 모형을 미리 찍어 둔 그림(열 종씩 묶은 pic/pNN.js, 크기표는 pics.js)을 불러와 칸에 맞춰 그린다.
   그림을 못 부르면 그 자리에서 3D로 찍고, 그것도 안 되면 단순한 물고기 모양을 그린다. 모두 왼쪽을 본다. */
(function (G) {
  'use strict';
  const FT = (G.FT = G.FT || {});
  const max = Math.max, min = Math.min;

  /* ───── 도구 ───── */
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const rgb = (h) => (typeof h === 'string' ? [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)] : h);
  const mix = (a, b, t) => { a = rgb(a); b = rgb(b); return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; };
  const css = (c, al) => { c = rgb(c); return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + (al == null ? 1 : +al.toFixed(3)) + ')'; };
  const dark = (c, k) => mix(c, [10, 16, 20], k);
  const light = (c, k) => mix(c, [255, 255, 250], k);
  const lum = (c) => { c = rgb(c); return (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255; };
  function rng(seed) {
    let h = 2166136261;
    for (const ch of String(seed)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    return function () { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), h | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const hash = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  function noise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    return lerp(lerp(hash(xi, yi), hash(xi + 1, yi), u), lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), u), v);
  }
  FT.canvas = function (w, h) { const c = document.createElement('canvas'); c.width = max(1, Math.ceil(w)); c.height = max(1, Math.ceil(h)); return c; };
  FT.rng = rng; FT.mix = mix; FT.css = css; FT.rgb = rgb; FT.noise2 = noise;
  FT.u = { clamp, lerp, ss, dark, light, lum };

  /* 꺾이지 않는 부드러운 곡선 보간 */
  function curve(xs, ys) {
    const n = xs.length, d = [], m = [];
    for (let i = 0; i < n - 1; i++) d[i] = (ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]);
    m[0] = d[0] * 2.6; m[n - 1] = d[n - 2];
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    return (x) => {
      if (x <= xs[0]) return ys[0];
      if (x >= xs[n - 1]) return ys[n - 1];
      let i = 0; while (x > xs[i + 1]) i++;
      const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
    };
  }

  FT.curve = curve; FT.hash = hash;

  /* ───── 도감 그림 ───── */
  const idOf = (sp) => sp.pic || sp.id, sizeOf = (sp) => (FT.PIC && FT.PIC.s[idOf(sp)]) || [560, 230], bank = new Map();
  /* 그림이 차지하는 범위(단위 1 = 그림 너비) */
  FT.box = (sp) => { const [w, h] = sizeOf(sp), y = h / w / 2; return { x0: 0, x1: 1, y0: -y, y1: y }; };
  function live(sp) { const r = FT.shot3 && FT.shot3(sp, 560, 420, { ss: 1.4, pad: .02 }); if (!r) return null; const w = Math.round(r.bw), h = Math.round(r.bh), c = FT.canvas(w, h); c.getContext('2d').drawImage(r.c, (r.W - w) / 2, (r.H - h) / 2, w, h, 0, 0, w, h); return c; }
  function plain(sp) {
    const [w, h] = sizeOf(sp), c = FT.canvas(w, h), g = c.getContext('2d'), C = sp.art.c || ['#5b6f78', '#a9b8bc', '#eef2f0'], p = g.createLinearGradient(0, 0, 0, h); C.slice(0, 3).forEach((x, i, a) => p.addColorStop(i / max(1, a.length - 1), css(x))); g.fillStyle = p;
    g.beginPath(); g.moveTo(0, h * .52); g.bezierCurveTo(w * .16, h * .02, w * .5, 0, w * .8, h * .43); g.lineTo(w, h * .12); g.quadraticCurveTo(w * .92, h * .5, w, h * .9); g.lineTo(w * .8, h * .57); g.bezierCurveTo(w * .5, h, w * .16, h, 0, h * .52); g.fill(); g.fillStyle = '#10181a'; g.beginPath(); g.arc(w * .11, h * .44, h * .035, 0, 7); g.fill(); return c;
  }
  /* 그림 묶음 한 개를 받는다. 끊기면 두 번까지 다시 받는다 (묶는 도구: tools/pack.js) */
  const raw = new Map(), packs = new Map(); let order = null;
  FT.PICS = (o) => { for (const k in o) raw.set(k, o[k]); };
  function pack(id) {
    if (!order) order = new Map(Object.keys(FT.PIC.s).map((k, i) => [k, Math.floor(i / 10)])); const n = order.get(id); let p = packs.get(n); if (p) return p;
    p = new Promise((ok, no) => { const go = (t) => { const s = document.createElement('script'); s.async = true; s.onload = () => { s.remove(); ok(); }; s.onerror = () => { s.remove(); if (t < 2) setTimeout(go, 600 * (t + 1), t + 1); else { packs.delete(n); no(); } }; s.src = 'pic/p' + String(n).padStart(2, '0') + '.js' + (t ? '?r=' + t : ''); document.head.append(s); }; go(0); });
    packs.set(n, p); return p;
  }
  function load(sp) {
    const id = idOf(sp); let e = bank.get(id); if (e) return e; bank.set(id, (e = { im: null }));
    e.p = new Promise((ok) => {
      const make = () => { let c = null; try { c = live(sp); } catch (x) { c = null; } ok((e.im = c || plain(sp))); };
      if (!FT.PIC || !FT.PIC.s[id]) return make();
      pack(id).then(() => { const b = raw.get(id); if (!b) return make(); raw.delete(id); const im = new Image(); im.onload = () => ok((e.im = im)); im.onerror = make; im.src = b; }, make);
    });
    return e;
  }
  FT.pic = (sp) => load(sp).p;

  /* 칸에 꽉 차게. 그림이 아직이면 오는 대로 그린다. sil = 그 색으로 채운 모양만 */
  FT.portrait = function (canvas, sp, o) {
    o = o || {}; const e = load(sp), my = (canvas._pic = {});
    const draw = () => {
      if (canvas._pic !== my) return; const g = canvas.getContext('2d'), W = canvas.width, H = canvas.height, pad = 1 - 2 * (o.pad == null ? .07 : o.pad), im = e.im, k = min(W * pad / im.width, H * pad / im.height), w = im.width * k, h = im.height * k;
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.imageSmoothingQuality = 'high'; if (o.flip) g.setTransform(-1, 0, 0, 1, W, 0); g.drawImage(im, (W - w) / 2, (H - h) / 2, w, h); g.setTransform(1, 0, 0, 1, 0, 0);
      if (o.sil) { g.globalCompositeOperation = 'source-in'; g.fillStyle = o.sil; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; }
    };
    if (e.im) { draw(); return Promise.resolve(); } return e.p.then(draw);
  };

  /* 3D를 못 쓰는 기기의 어항에서만 쓴다: 몸길이 L인 그림 한 장. (ox, oy) = 주둥이 끝 */
  FT.sprite = function (sp, L) { const e = load(sp), im = e.im, [w, h] = im ? [im.width, im.height] : sizeOf(sp), H = max(2, Math.round(L * h / w)), c = FT.canvas(L + 2, H + 2); if (im) { const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 1, 1, L, H); } return { c, ox: 1, oy: 1 + H / 2, L, W: c.width, H: c.height, kind: sp.art.k || 'fish', wait: !im }; };
})(typeof window !== 'undefined' ? window : globalThis);
