// 보기 바꾸기, 글자 움직임, 구름 필름, 소개 영역
{
  const root = document.documentElement, $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches, clamp = x => Math.min(1, Math.max(0, x));
  const plain = () => root.dataset.view === 'plain';

  /* 글자를 하나씩 나눕니다. 화면 낭독기에는 원래 문장을 그대로 둡니다 */
  const split = (el, step, from) => { let d = from; const text = el.innerHTML.replace(/<br>/g, ' ').replace(/<[^>]+>/g, '').trim(), box = document.createElement('span'); box.setAttribute('aria-hidden', 'true'); box.append(...el.childNodes);
    const cut = n => [...n.childNodes].forEach(k => { if (k.nodeType !== 3) return cut(k); const f = document.createDocumentFragment(); k.data.split(/(\s+)/).forEach(w => { if (!w.trim()) { if (w) f.append(' '); return; } const a = document.createElement('span'); a.className = 'w'; for (const ch of w) { const c = document.createElement('span'); c.className = 'c'; c.textContent = ch; c.style.setProperty('--d', Math.round(d)); d += step; a.append(c); } f.append(a); }); k.replaceWith(f); }); cut(box);
    const sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = text; el.append(sr, box); return d; };
  $$('.film-view .beat').forEach(b => { let d = 120; [...b.children].forEach(e => { const top = b.closest('.film'); if (/^H[12]$/.test(e.tagName)) d = split(e, top ? 42 : 58, d) + 100; else if (/^(P|SMALL)$/.test(e.tagName) && !e.matches('.mail,.wait')) d = split(e, top ? 14 : 21, d) + 140; else { e.style.setProperty('--d', Math.round(d)); d += 160; } }); b.dataset.t = Math.round(d); });

  /* 들어오면 제목이 뜬 뒤 바로 내려갑니다. 한눈에 보기는 머리글 메뉴에 있습니다 */
  const auto = window.__auto = { on: !calm, hold: Infinity, busy: 0 }; if (calm) $('#play').hidden = true; let started = 0, tick0 = 0;
  const start = () => { if (started) return; started = 1; reels(); const s = document.createElement('script'); s.src = 'js/app.js'; s.onerror = () => window.__nogl(); document.body.append(s); };
  window.__nogl = () => { root.classList.add('nogl', 'ready'); $$('[data-go=film]').forEach(b => b.hidden = true); show('plain'); };
  const show = (v, y = 0) => { root.dataset.view = v; try { sessionStorage.view = v; } catch {} if (v === 'film') start(); scrollTo({ top: y, behavior: 'instant' }); };
  const stop = () => { cancelAnimationFrame(auto.busy); auto.busy = 0; };
  const descend = () => { stop(); if (calm) { scrollTo(0, $('#world').offsetTop + innerHeight * .2); return; } const from = scrollY, to = $('#world').offsetTop + $('#world').offsetHeight * .42 - innerHeight * .25, t0 = performance.now(), D = 3900 * Math.max(.4, (to - from) / to), E = 1.6; const go = n => { const k = clamp((n - t0) / D); scrollTo(0, from + (to - from) * (k < .5 ? (2 * k) ** E / 2 : 1 - (2 - 2 * k) ** E / 2)); if (k < 1) auto.busy = requestAnimationFrame(go); else { auto.busy = 0; auto.hold = performance.now() + 250; } }; auto.busy = requestAnimationFrame(go); };
  window.__descend = descend;
  const playing = on => { auto.on = on; root.classList.toggle('paused', !on); $('#play').setAttribute('aria-label', on ? '자동 재생 멈추기' : '자동 재생'); if (!on) stop(); };
  $('#play').addEventListener('click', () => { const on = !auto.on; playing(on); if (!on) return; auto.hold = performance.now(); if (scrollY > endT + endH - innerHeight - 8) { scrollTo(0, 0); descend(); } });
  document.addEventListener('click', e => { const b = e.target.closest?.('[data-go]'), c = e.target.closest?.('[data-copy]'); if (b) { const v = b.dataset.go; if (v === 'plain') { stop(); show('plain'); } else { if (plain()) show('film'); if (!calm) playing(true); descend(); } }
    if (c) { const t = c.dataset.copy, ok = () => { c.textContent = '복사했습니다'; setTimeout(() => c.textContent = '주소 복사', 1800); }; const old = () => { const r = document.createRange(), s = getSelection(); r.selectNodeContents(c.parentElement.querySelector('a')); s.removeAllRanges(); s.addRange(r); c.textContent = '길게 눌러 복사하세요'; setTimeout(() => c.textContent = '주소 복사', 2600); }; try { navigator.clipboard.writeText(t).then(ok, old); } catch { old(); } } });
  // 손을 대면 멈췄다가, 손을 떼고 잠시 뒤에 이어 갑니다
  const wait = ms => { if (auto.hold !== Infinity || scrollY > innerHeight * .3) auto.hold = Math.max(auto.hold === Infinity ? 0 : auto.hold, performance.now() + ms); count(); };
  let seen = 0; const idle = () => !plain() && !calm && auto.on && !auto.busy && scrollY < innerHeight * .3 && !document.hidden;
  const count = () => { clearTimeout(tick0); if (idle()) tick0 = setTimeout(begin, seen ? 1400 : 100); };
  const begin = () => { if (!idle()) return; if (!root.classList.contains('ready') || (!window.__few && performance.now() < 7000)) { tick0 = setTimeout(begin, 100); return; } if (!seen) { seen = 1; tick0 = setTimeout(begin, 1900); return; } descend(); };
  for (const e of ['wheel', 'touchstart', 'touchmove', 'keydown', 'pointerdown']) addEventListener(e, ev => { if (ev.target.closest?.('#play,[data-go]')) return; stop(); wait(3200); }, { passive: true });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && (e.movementX || e.movementY) && !auto.busy && scrollY > innerHeight * .3) wait(1200); }, { passive: true });
  document.addEventListener('visibilitychange', count); addEventListener('hashchange', () => { if (location.hash === '#simple' && !plain()) { stop(); show('plain'); } });

  /* 구름 필름: 스크롤이 곧 재생 위치. 압축된 채로 들고 있다가 근처 장면만 미리 풉니다 */
  const cv = $('#film'), x = cv.getContext('2d', { alpha: false }), port = innerWidth / innerHeight < .95, sec = $('section.film'), end = $('.end'), beat = $('.film .beat'), P = i => String(i + 1).padStart(2, '0');
  const reel = (n, url, near) => { const src = [], bm = [], busy = [];
    const get = i => src[i] ??= fetch(url(i)).then(r => { if (!r.ok) throw 0; return r.blob(); }).catch(() => new Promise((ok, no) => { const m = new Image(); m.onload = () => ok(m); m.onerror = no; m.src = url(i); })).catch(() => { src[i] = undefined; return null; });
    const open = i => { if (i < 0 || i >= n || bm[i] || busy[i]) return; busy[i] = 1; get(i).then(b => b && createImageBitmap(b)).then(b => { busy[i] = 0; if (b) { bm[i] = b; redo = 1; } }).catch(() => { busy[i] = 0; }); };
    return { n, get, bm, at(i) { open(i); for (let k = 1; k <= near; k++) { open(i + k); open(i - k); } for (const k in bm) if (Math.abs(k - i) > near + 2 && bm[k] && ready(i)) { bm[k].close?.(); delete bm[k]; } let a = i, b = i; while (a >= 0 || b < n) { if (bm[a]) return a; if (bm[b]) return b; a--; b++; } return -1; } }; function ready(i) { return !!bm[i]; } };
  let redo = 1; const A = reel(62, i => `img/sky/${port ? 'p' : 'w'}${P(i)}.webp`, 5), B = reel(31, i => `img/dusk/${P(i)}.webp`, 3);
  const reels = async () => { await A.get(0); for (const s of [8, 4, 2, 1]) { const q = []; for (let i = 0; i < A.n; i += s) q.push(i); while (q.length) await Promise.all(q.splice(0, 6).map(A.get)); if (s === 4) window.__few = 1; } window.__filmDone = 1; };
  let at = 0, bt = 0, was = '', born = 0, W = 0, H = 0; const fit = () => { W = innerWidth; H = cv.clientHeight || innerHeight; const d = Math.min(2, devicePixelRatio || 1, 2000 / W); cv.width = W * d; cv.height = H * d; was = ''; };
  addEventListener('resize', () => { if (innerWidth !== W || Math.abs((cv.clientHeight || innerHeight) - H) > 140) fit(); }); fit();
  const draw = (r, f, ax, ay) => { const i = Math.min(r.n - 1, Math.floor(f)), mix = f - i, k = r.at(i); if (k < 0) return 0; const put = (m, o) => { const s = Math.max(cv.width / m.width, cv.height / m.height), w = m.width * s, h = m.height * s; x.globalAlpha = o; x.drawImage(m, (cv.width - w) * ax, (cv.height - h) * ay, w, h); }; put(r.bm[k], 1); if (k === i && mix > .02 && r.bm[i + 1]) put(r.bm[i + 1], mix); x.globalAlpha = 1; return 1; };
  let topH = 1, endT = 1e9, endH = 1; const measure = () => { topH = sec.offsetHeight; endT = end.offsetTop; endH = end.offsetHeight; }; new ResizeObserver(measure).observe(document.body); measure();
  let lt = 0; const loop = now => {
    requestAnimationFrame(loop); if (plain()) return; const dt = Math.min(.05, (now - lt) / 1000); lt = now; const y = scrollY, h = innerHeight, on = y < h * .62; beat.classList.toggle('on', on); if (on) root.dataset.tone = 'dusk'; root.classList.toggle('moving', y > h * .9);
    const tail = y > endT - h * 1.3; if (!tail && window.__bg === 1) return;
    if (tail) { const g = clamp((y - endT + h) / (endH)) * 24 + (calm ? 0 : (1 - Math.cos(now / 9000)) * 3); bt += (g - bt) * (1 - Math.exp(-dt * 6)); const k = 'b' + bt.toFixed(2); if (k !== was || redo) { redo = 0; if (draw(B, bt, .5, .62)) was = k; } return; }
    if (!born && root.classList.contains('ready')) born = now; const p = clamp(y / Math.max(1, topH)), drift = born && !calm ? 4 * (1 - Math.exp(-(now - born) / 3500)) : 0, g = drift + p * (A.n - 1 - drift); at += (g - at) * (1 - Math.exp(-dt * 9)); const k = 'a' + at.toFixed(2); if (k !== was || redo) { redo = 0; if (draw(A, at, port ? .5 : .66, .5)) { was = k; root.classList.add('ready'); } }
  };
  requestAnimationFrame(loop); setTimeout(() => root.classList.add('ready'), 6000);

  /* 소개와 기록 */
  const say = $('.say'); split(say, 46, 80);
  const line = $('.track i'), track = $('.track'), log = $('.log>ol'), sheet = $('.sheet');
  const tick = () => { if (plain()) return; const r = sheet.getBoundingClientRect(); if (r.top > innerHeight * 1.2 || r.bottom < -50) { root.classList.remove('past'); return; } root.classList.toggle('past', r.top < 32 && r.bottom > 32); const l = log.getBoundingClientRect(); track.style.height = l.height + 'px'; line.style.transform = `scaleY(${clamp((innerHeight * .6 - l.top) / l.height)})`; };
  addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); tick();
  const see = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { rootMargin: '0px 0px -12% 0px' }); $$('.film-view :is(.log>ol>li,.spec>li,.say)').forEach(e => see.observe(e));
  // 차단기 그림은 다시 볼 때마다 처음부터 뛰어옵니다
  const gate = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.intersectionRatio > .55 || (e.isIntersecting && e.target.classList.contains('in')))), { threshold: [0, .55] }); $$('.guard').forEach(e => gate.observe(e));
  if (!plain()) start(); count();
}
