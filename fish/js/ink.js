/* 어탁: 오려낸 물고기를 먹으로 찍은 것처럼 한지에 올린다 */
(function (G) {
  'use strict';
  const FT = G.FT, h = FT.h, S = FT.store, { btn, fill } = FT, { clamp } = FT.u, W = 1080, H = 1350, FONT = '"Nanum Brush Script", "Do Hyeon", serif';
  let paper = null, fontJob = null;
  const font = (t) => { if (!fontJob) { const l = h('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Nanum+Brush+Script&display=swap' }); fontJob = new Promise((r) => { l.onload = l.onerror = r; setTimeout(r, 4000); }); document.head.append(l); } return fontJob.then(() => Promise.race([document.fonts.load('100px "Nanum Brush Script"', t), new Promise((r) => setTimeout(r, 4000))])).catch(() => {}); };

  /* 한지: 얼룩과 닥나무 섬유 */
  function sheet() {
    if (paper) return paper; const c = FT.canvas(W, H), g = c.getContext('2d'), im = g.createImageData(W, H), d = im.data, R = FT.rng('hanji'), n = FT.noise2;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const o = (y * W + x) * 4, a = n(x / 160, y / 160) * .55 + n(x / 38, y / 46) * .3 + n(x / 5, y / 6) * .15, e = Math.pow(Math.max(Math.abs(x / W - .5), Math.abs(y / H - .5)) * 2, 7), k = (a - .5) * 17 + (R() - .5) * 7 - e * 20; d[o] = 243 + k; d[o + 1] = 236 + k * 1.05; d[o + 2] = 220 + k * 1.25; d[o + 3] = 255; }
    g.putImageData(im, 0, 0); g.lineCap = 'round';
    for (let i = 0; i < 620; i++) { const x = R() * W, y = R() * H, l = 18 + R() * 78, a = R() * 6.283, b = a + (R() - .5) * 1.6; g.strokeStyle = R() < .62 ? `rgba(255,253,244,${.2 + R() * .4})` : `rgba(150,120,78,${.06 + R() * .16})`; g.lineWidth = .6 + R() * 1.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * .5, y + Math.sin(a) * l * .5, x + Math.cos(b) * l, y + Math.sin(b) * l); g.stroke(); }
    return (paper = c);
  }
  /* 물고기 → 먹. 밝기에서 잔 무늬만 뽑아 진하게, 붓이 덜 닿은 곳은 비운다 */
  function ink(src, w, ht) {
    const k = Math.min(w / src.width, ht / src.height), cw = Math.max(2, Math.round(src.width * k)), ch = Math.max(2, Math.round(src.height * k)), c = FT.canvas(cw, ch), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, cw, ch); const im = g.getImageData(0, 0, cw, ch), d = im.data, N = cw * ch, l = new Float32Array(N), al = new Float32Array(N);
    let mn = 0, sw = 0; for (let i = 0; i < N; i++) { const a = d[i * 4 + 3] / 255; al[i] = a; l[i] = a ? (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / 255 : .5; mn += l[i] * a; sw += a; } mn /= sw || 1; for (let i = 0; i < N; i++) if (al[i] < .5) l[i] = mn;
    const blur = (A, r) => { const B = new Float32Array(N), O = new Float32Array(N), z = 2 * r + 1; for (let y = 0; y < ch; y++) { let s = 0; const o = y * cw; for (let x = -r; x <= r; x++) s += A[o + clamp(x, 0, cw - 1)]; for (let x = 0; x < cw; x++) { B[o + x] = s / z; s += A[o + Math.min(cw - 1, x + r + 1)] - A[o + Math.max(0, x - r)]; } } for (let x = 0; x < cw; x++) { let s = 0; for (let y = -r; y <= r; y++) s += B[clamp(y, 0, ch - 1) * cw + x]; for (let y = 0; y < ch; y++) { O[y * cw + x] = s / z; s += B[Math.min(ch - 1, y + r + 1) * cw + x] - B[Math.max(0, y - r) * cw + x]; } } return O; };
    const f = blur(l, Math.max(2, Math.round(cw / 170))), m = blur(l, Math.max(6, Math.round(cw / 26))), ea = blur(al, Math.max(3, Math.round(cw / 120))); let v = 0; for (let i = 0; i < N; i++) if (al[i] > .5) { const q = l[i] - f[i]; v += q * q; } const sd = Math.sqrt(v / (sw || 1)) + .012, n = FT.noise2;
    for (let i = 0; i < N; i++) { const x = i % cw, y = (i / cw) | 0, det = (f[i] - l[i]) / sd, wide = (mn - m[i]) * 1.5, edge = clamp((1 - ea[i]) * 1.5, 0, 1); let t = .5 + det * .24 + wide * .8 + edge * .5; const dry = n(x / 7, y / 24) * .5 + n(x / 3, y / 3.4) * .5, wash = n(x / 90, y / 60); t *= .72 + wash * .55; t -= clamp(.62 - dry, 0, 1) * 1.15 * (1 - edge * .7); t = clamp(t, 0, 1); t = t * t * (3 - 2 * t); d[i * 4] = 24; d[i * 4 + 1] = 22; d[i * 4 + 2] = 24; d[i * 4 + 3] = 255 * clamp(t * .95, .05, .95) * al[i]; }
    g.putImageData(im, 0, 0); return c;
  }
  const down = (g, t, x, y, s, gap) => { g.font = `400 ${s}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; let q = y; [...t].forEach((c) => { if (c === ' ') { q += s * .42; return; } g.fillText(c, x, q + s / 2); q += s * (gap || .94); }); return q; };
  function seal(g, t, x, y, s) {
    const c = FT.canvas(s, s), q = c.getContext('2d'), R = FT.rng('seal' + t), L = [...t.replace(/\s/g, '')].slice(0, 4); q.fillStyle = '#b3271d'; q.beginPath(); q.roundRect(3, 3, s - 6, s - 6, s * .12); q.fill(); q.strokeStyle = 'rgba(246,236,218,.95)'; q.lineWidth = s * .025; q.beginPath(); q.roundRect(s * .09, s * .09, s * .82, s * .82, s * .07); q.stroke(); q.fillStyle = '#f7eedb'; q.textAlign = 'center'; q.textBaseline = 'middle';
    const z = L.length > 2 ? .4 : L.length === 2 ? .42 : .62; q.font = `400 ${s * z}px "Do Hyeon", sans-serif`; const P = L.length === 1 ? [[.5, .52]] : L.length === 2 ? [[.5, .31], [.5, .71]] : [[.69, .31], [.69, .71], [.31, .31], [.31, .71]]; L.forEach((ch, i) => q.fillText(ch, s * P[i][0], s * P[i][1]));
    q.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 300; i++) { q.fillStyle = `rgba(0,0,0,${R() * .75})`; q.beginPath(); q.arc(R() * s, R() * s, R() * 1.9, 0, 7); q.fill(); } g.save(); g.translate(x + s / 2, y + s / 2); g.rotate(-.035); g.globalAlpha = .93; g.drawImage(c, -s / 2, -s / 2); g.restore();
  }
  /* 도감 그림으로 뜰 때: 종이에 눌러 찍은 것처럼 똑바로 옆에서(가오리와 게는 위에서) 본 모습 */
  async function side(s) {
    const k = s.art.k, c = FT.canvas(1000, 600), g = c.getContext('2d'); let q = null; try { q = FT.shot3(s, 1000, 600, Object.assign({ pad: .02 }, k === 'ray' || k === 'crab' ? { pitch: 1.5, yaw: 0 } : k === 'eel' || k === 'ribbon' || k === 'octo' ? {} : { pitch: 0, yaw: 0, bend: 0, amp: 0 })); } catch (e) { q = null; }
    if (q) g.drawImage(q.c, 0, 0, q.W, q.H, 0, 0, 1000, 600); else await FT.portrait(c, s, { pad: .02 }); return trim(c);
  }
  FT.inkCard = async function (r, mark) {
    const name = FT.nameOf(r), place = (r.place || '').slice(0, 22), date = r.at ? FT.dayText(r.at, { year: 1 }) : ''; await font(name + place + date + '0123456789.cm년월일에서길이'); await document.fonts.load('40px "Do Hyeon"', mark).catch(() => {});
    let src = await (S.cut(r) || null); if (!src) { src = await side(FT.spOf(r)); }
    const c = FT.canvas(W, H), g = c.getContext('2d'); g.drawImage(sheet(), 0, 0); g.globalCompositeOperation = 'multiply'; const p = ink(src, 930, 520), fy = 800; g.drawImage(p, (W - p.width) / 2, fy - p.height / 2);
    g.globalCompositeOperation = 'source-over'; g.fillStyle = '#1b191a'; const s = clamp(410 / [...name].length, 56, 138), x0 = W - 128; down(g, name, x0, 92, s); let x = x0 - s * .5 - 62; const nm = [date, place && place + (/[에서]$/.test(place) ? '' : '에서')].filter(Boolean); g.fillStyle = 'rgba(27,25,26,.88)'; nm.forEach((t) => { const z = clamp(440 / [...t].length, 30, 50); down(g, t, x, 100, z, .92); x -= z + 22; });
    if (r.len != null) { g.fillStyle = '#1b191a'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = `400 132px ${FONT}`; const t = String(Math.round(r.len * 10) / 10); let q = 92; const [a, b] = t.split('.'); g.fillText(a, q, 1238); q += g.measureText(a).width; if (b) { g.beginPath(); g.ellipse(q + 12, 1229, 8.5, 6.5, -.5, 0, 7); g.fill(); q += 28; g.fillText(b, q, 1238); q += g.measureText(b).width; } g.font = `400 70px ${FONT}`; g.fillText('cm', q + 14, 1238); }
    seal(g, mark, W - 190, 1132, 104); return c;
  };
  function trim(c) { const g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height).data; let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0; for (let y = 0; y < c.height; y += 2) for (let x = 0; x < c.width; x += 2) if (d[(y * c.width + x) * 4 + 3] > 20) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } if (x1 <= x0) return c; const o = FT.canvas(x1 - x0 + 6, y1 - y0 + 6); o.getContext('2d').drawImage(c, 3 - x0, 3 - y0); return o; }

  FT.openInk = function (id) {
    const r = S.byId.get(id); if (!r) return null; const s = FT.sp(r.sp); let own = ''; try { own = localStorage.getItem('fish-seal') || ''; } catch (e) { own = ''; } let mark = own || (r.free ? '방생' : s && r.len >= s.big ? '대물' : '손맛'), c = null, n = 0, url = '';
    const im = h('img', { alt: `${FT.nameOf(r)} 어탁`, class: 'inkimg', hidden: true }), wait = h('p.none', h('span.busy', '먹을 갈고 있어요')), i = h('input', { type: 'text', id: 'ink-seal', maxlength: 4, value: mark, autocomplete: 'off' }), save = btn('사진으로 저장', { icon: 'down', cls: 'go grow', disabled: true, on: async () => { const d = await FT.use('downloads'); if (!d || !c) return; const b = await new Promise((q) => c.toBlob(q, 'image/png')); try { await d.save({ filename: `어탁_${FT.nameOf(r)}${r.at ? '_' + r.at.slice(0, 10) : ''}.png`, data: b }); } catch (e) { if (!e || !/declin|cancel|denied|not_granted/.test(e.code || '')) FT.toast('저장하지 못했어요. 그림을 길게 눌러 저장해 보세요.', { bad: true }); } } });
    const draw = async () => { const my = ++n; const k = await FT.inkCard(r, mark).catch((e) => { console.error(e); return null; }); if (my !== n) return; if (!k) { fill(wait, '어탁을 만들지 못했어요. 창을 닫고 다시 눌러 주세요.'); return; } c = k; k.toBlob((b) => { if (my !== n) return; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b); im.src = url; im.hidden = false; wait.hidden = true; save.disabled = false; }, 'image/jpeg', .93); };
    let t = 0; i.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { mark = i.value.trim() || '손맛'; try { localStorage.setItem('fish-seal', i.value.trim()); } catch (e) { /* 저장 못 해도 그만 */ } draw(); }, 350); });
    const sh = FT.sheet({ cls: 'tall', view: { title: '어탁', kids: [wait, im, h('label.field', { htmlFor: 'ink-seal' }, h('span.lb', '도장에 새길 글자 ', h('small', '네 글자까지, 별명을 넣어도 좋아요'))), i, h('p.dim.small', { style: 'margin-top:10px' }, '폰에서는 그림을 길게 눌러도 저장할 수 있어요.')], actions: save }, ongone: () => { n++; clearTimeout(t); if (url) URL.revokeObjectURL(url); }, onclose: FT.closeSheet }); FT.use('downloads').then((d) => { if (!d) save.hidden = true; }); draw(); return sh;
  };
})(window);
