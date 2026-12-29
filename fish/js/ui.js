/* 화면 만드는 도구: 요소, 아이콘, 시트, 알림, 그림 조각 */
(function (G) {
  'use strict';
  const FT = G.FT, D = document;

  /* h('button.main', {onclick}, '글자'): 글자는 언제나 글자로만 들어간다 */
  const put = (el, k) => { if (k == null || k === false || k === true) return; if (Array.isArray(k)) k.forEach((q) => put(el, q)); else el.append(k.nodeType ? k : String(k)); };
  const PROP = /^(value|checked|disabled|hidden|selected|indeterminate|tabIndex|htmlFor|className)$/;
  const h = (FT.h = function (tag, a, ...kids) {
    const m = /^([a-z][a-z0-9-]*)?((?:\.[\w-]+)*)$/i.exec(tag), el = D.createElement(m[1] || 'div');
    if (m[2]) el.className = m[2].slice(1).replace(/\./g, ' ');
    if (a && (a.nodeType || Array.isArray(a) || typeof a !== 'object')) { kids.unshift(a); a = null; }
    for (const k in a) { const v = a[k]; if (v == null || v === false) continue; if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else if (PROP.test(k)) el[k] = v; else el.setAttribute(k, v === true ? '' : v); }
    put(el, kids); return el;
  });
  /* 켜고 끄는 단추 */
  FT.sw = (t, sub, v, f) => { const b = h('button.sw', { type: 'button', role: 'switch', 'aria-checked': String(!!v), onclick: () => { const n = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', String(n)); f(n); } }, h('span.grow', t, sub && h('span.dim.small', { style: 'display:block;line-height:1.35' }, sub)), h('span.knob', { 'aria-hidden': 'true' })); return b; };
  FT.fill = (el, ...kids) => { el.replaceChildren(); put(el, kids); return el; };

  const P = {
    tank: '<path d="M3.5 5.5h17v13.5h-17z"/><path d="M3.5 9.2c1.9-1.3 3.8-1.3 5.7 0s3.8 1.3 5.6 0 3.8-1.3 5.7 0"/><path d="M9.3 14.6c1.7-1.9 4.5-1.9 6.2 0-1.7 1.9-4.5 1.9-6.2 0zm0 0-1.9-1.4v2.8z"/>',
    dex: '<path d="M12 6.6C10 5.2 7 4.7 3.5 5.1v13c3.5-.4 6.500 8.500 1.500 2-1.500 5-1.900 8.500-1.500v-13c-3.500-.4-6.500.1-8.500 1.500z"/><path d="M12 6.600v13"/>',
    map: '<path d="M12 21c4.500-5 7-8.200 7-11.300a7 7 0 0 0-14 0C5 12.800 7.500 16 12 21z"/><circle cx="12" cy="9.700" r="2.500"/>',
    log: '<path d="M5.500 3.800h13v16.400h-13z"/><path d="M8.800 8.300h6.400M8.800 12h6.400M8.800 15.700h3.600"/>',
    game: '<path d="M8 7.500h8c3.300 0 5 3 5 6.700 0 2.300-1 3.800-2.600 3.800-1.900 0-2.500-2.500-4.400-2.500h-4c-1.900 0-2.500 2.500-4.400 2.500C4 18 3 16.500 3 14.200 3 10.500 4.700 7.500 8 7.500z"/><path d="M8.500 10.200v3.200M6.900 11.800h3.200M15.300 11.200h.010M17.300 12.900h.010"/>',
    me: '<circle cx="12" cy="8.300" r="3.800"/><path d="M4.800 19.800c.700-3.900 3.500-6 7.200-6s6.500 2.100 7.200 6"/>',
    next: '<path d="M9.500 5.500 16 12l-6.500 6.500"/>',
    screen: '<path d="M3.500 5h17v11h-17zM9 20h6M12 16v4"/><path d="M6.500 12.400c1.400-1 2.700-1 4 0s2.700 1 4 0 2.200-.9 3-.4"/>',
    ask: '<path d="M4 5h16v11.500h-8.500L7 20v-3.500H4z"/><path d="M9.800 9.300c.3-1.300 1.200-1.900 2.300-1.900 1.300 0 2.300.8 2.300 2 0 1.600-2.300 1.700-2.300 3.200M12.100 14.400h.010"/>',
    info: '<circle cx="12" cy="12" r="8.200"/><path d="M12 11v5M12 8h.010"/>',
    more: '<path d="M4 7.200h8.500M18.500 7.200H20M4 16.800h1.500M11.500 16.800H20"/><circle cx="15.500" cy="7.200" r="2.600"/><circle cx="8.500" cy="16.800" r="2.600"/>',
    camera: '<path d="M3.500 8.200h3.600l1.600-2.700h6.600l1.600 2.700h3.600v10.800h-17z"/><circle cx="12" cy="13.300" r="3.500"/>',
    album: '<path d="M4 4.500h16v15H4z"/><path d="m4.500 16.500 4.500-5 3.700 4 2.500-2.500 4.300 4"/><circle cx="15.300" cy="8.800" r="1.500"/>',
    rod: '<path d="M4 20 17.500 4.500M17.500 4.500c2.300 1.200 3 4 2.600 8.500"/><path d="M20.100 13v3.200a2.300 2.300 0 0 1-4.600 0v-1.100l1.700 1.300"/><circle cx="8.200" cy="16.800" r="1.900"/>', sprout: '<path d="M12 20.500V10.500M12 13c0-4-2.700-6.200-7.500-6.200 0 4.300 2.700 6.500 7.500 6.200zM12 10.500c0-3.900 2.600-6.300 7.500-6.500 0 4.500-2.600 6.700-7.500 6.500zM6.500 20.500h11"/>', compass: '<circle cx="12" cy="12" r="8.500"/><path d="m15.800 8.200-2.300 5.300-5.300 2.300 2.300-5.300z"/>', brag: '<path d="M4 10v4.500h3l6.500 4V6L7 10zM16.500 9.200c1.300 1.700 1.300 4.400 0 6.100M19 6.800c2.600 3.300 2.600 7.700 0 11"/><path d="M7.500 14.500 8.700 20h2.300"/>', plate: '<ellipse cx="12" cy="14" rx="9" ry="5"/><path d="M6.500 12.500c1.500-2.500 3.500-2.500 5 0M10.500 12c1.500-2.700 3.700-2.700 5.200 0M14.200 12.500c1-2 2.500-2.200 3.600-.300"/>', photos: '<path d="M7.500 7.500h13v12h-13z"/><path d="M16.500 7.500v-3h-13v12h4"/><path d="m8 17.500 3.800-4 3 3 2-1.800 3.400 3"/>', turnl: '<path d="M5 5v5h5"/><path d="M5.500 10a7.500 7.500 0 1 1-.700 5"/>', turnr: '<path d="M19 5v5h-5"/><path d="M18.500 10a7.500 7.500 0 1 0 .700 5"/>', move: '<path d="M12 3.500v17M3.500 12h17M9.500 6 12 3.500 14.500 6M9.500 18l2.500 2.500 2.500-2.500M6 9.500 3.500 12 6 14.500M18 9.500l2.500 2.500-2.500 2.500"/>', lock: '<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>', follow: '<path d="M4 12c2.500-4.700 5.200-6.500 8-6.500s5.500 1.800 8 6.500c-2.500 4.700-5.200 6.500-8 6.500S6.500 16.700 4 12z"/><circle cx="12" cy="12" r="2.800"/>', sound: '<path d="M4 9.500v5h3.500l5 4v-13l-5 4zM16 9c1.500 1.800 1.500 4.200 0 6M18.500 6.800c2.700 3 2.700 7.400 0 10.400"/>', mute: '<path d="M4 9.500v5h3.500l5 4v-13l-5 4zM16 9.500l5 5M21 9.500l-5 5"/>', sync: '<path d="M5 10a7.300 7.300 0 0 1 13-2.200M19 4v4.300h-4.300M19 14a7.300 7.300 0 0 1-13 2.200M5 20v-4.300h4.300"/>', copy: '<path d="M8.500 8.500h11v11h-11z"/><path d="M15.500 8.500v-4h-11v11h4"/>', hand: '<path d="M8 12.500V6.200a1.500 1.500 0 0 1 3 0V11M11 11V4.700a1.500 1.500 0 0 1 3 0V11M14 11V6.200a1.500 1.500 0 0 1 3 0v8.300c0 3.500-2.200 6-5.500 6-2.600 0-4-1.200-5.300-3.500L4 13.200c1.300-1.300 2.700-.800 4 1"/>', wave2: '<path d="M3 9c2-1.500 4-1.500 6 0s4 1.500 6 0 4-1.500 6 0M3 15c2-1.500 4-1.500 6 0s4 1.500 6 0 4-1.500 6 0"/>',
    search: '<circle cx="10.500" cy="10.500" r="6"/><path d="m15 15 5 5"/>', close: '<path d="m6 6 12 12M18 6 6 18"/>', back: '<path d="m14.500 5-7 7 7 7"/>', next: '<path d="m9.500 5 7 7-7 7"/>', check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
    trash: '<path d="M4.500 7h15M9.500 7V4.500h5V7M6.700 7l.9 12.500h8.800L17.300 7M10.300 10.500v5.500M13.700 10.500v5.500"/>', edit: '<path d="m4.500 19.500 1-4.200L16 4.800l3.200 3.200L8.700 18.500z"/><path d="m13.700 7.100 3.200 3.200"/>',
    flipx: '<path d="M12 3.500v17" stroke-dasharray="2.500 2.500"/><path d="M9 8v9H3.500zM15 8v9h5.500z"/>', flipy: '<path d="M3.500 12h17" stroke-dasharray="2.500 2.500"/><path d="M8 9h9V3.500zM8 15h9v5.500z"/>',
    ruler: '<path d="m3.300 15.700 12.400-12.400 5 5L8.300 20.700z"/><path d="m6.600 12.400 2 2M9.300 9.700l2.900 2.900M12 7l2 2"/>', down: '<path d="M12 4v11.500M7.300 11l4.700 4.700 4.700-4.700M5 20h14"/>', up: '<path d="M12 16V4.500M7.300 9 12 4.300 16.700 9M5 20h14"/>',
    scan: '<path d="M4 8.500V4h4.500M15.500 4H20v4.500M20 15.500V20h-4.500M8.500 20H4v-4.500"/><path d="M9 12c1.800-2.100 5-2.100 7 0-2 2.100-5.200 2.100-7 0zm0 0-2-1.600v3.200z"/>',
    lasso: '<path d="M12 4.200c5 0 8.700 2.300 8.700 5.300S17 14.800 12 14.800 3.300 12.500 3.300 9.500 7 4.200 12 4.200z"/><path d="M7.300 14.200c-1.700 1.300-1.100 3.600 1 3.700 1.700 0 2.100 1.500 1.100 2.500"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', out: '<path d="M14 4.500h5.500V10M19 5l-8 8M10 6H4.500v13.500H18V14"/>', eye: '<path d="M2.800 12c4.800-7 13.600-7 18.400 0-4.800 7-13.600 7-18.400 0z"/><circle cx="12" cy="12" r="2.800"/>', eyeoff: '<path d="M2.800 12c4.800-7 13.600-7 18.400 0-4.800 7-13.600 7-18.400 0zM4 20 20 4"/>',
    ink: '<path d="M4 4.500h11v15H4z"/><path d="M6.500 12c1.500-1.700 4-1.700 5.700 0-1.700 1.700-4.200 1.700-5.700 0z"/><path d="M17.500 14.500h3v5h-3z"/>', wave: '<path d="M3 9c2-1.700 4-1.700 6 0s4 1.700 6 0 4-1.700 6 0M3 15c2-1.700 4-1.700 6 0s4 1.700 6 0 4-1.700 6 0"/>',
    note: '<path d="M9 17.800V6l10-2.200v11.900"/><circle cx="6.500" cy="17.800" r="2.500"/><circle cx="16.500" cy="15.700" r="2.500"/>',
    dive: '<path d="M12 3.500v9.500M8.300 9.300 12 13l3.700-3.700M3 17.500c2-1.500 4-1.500 6 0s4 1.500 6 0 4-1.500 6 0"/>', surf: '<path d="M12 13V3.700M8.300 7.300 12 3.600l3.700 3.700M3 17.500c2-1.500 4-1.500 6 0s4 1.500 6 0 4-1.500 6 0"/>', duel: '<path d="M3 9.500c2.300-2.600 5-2.600 7 0-2 2.600-4.700 2.600-7 0zM21 9.500c-2.300-2.600-5-2.600-7 0 2 2.600 4.700 2.600 7 0z"/><path d="M12 5v2M12 12v2M7.500 16.500l3-1.500M16.500 16.500l-3-1.500M12 17v2.500"/>', heart: '<path d="M12 19.500C5.500 15 3.500 11.800 3.500 8.900c0-2.500 1.900-4.400 4.200-4.400 1.800 0 3.400 1.100 4.300 2.900.900-1.800 2.500-2.900 4.300-2.900 2.300 0 4.200 1.900 4.200 4.400 0 2.900-2 6.100-8.500 10.600z"/>', play: '<path d="M7 4.800v14.400l12-7.200z"/>',
    pc: '<path d="M3.500 4.500h17v11.500h-17zM9 20h6M12 16v4"/>', chat: '<path d="M4 5h16v11h-9l-4.500 3.700V16H4z"/>', full: '<path d="M9 4H4v5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', warn: '<path d="M12 4 2.800 19.500h18.400z"/><path d="M12 10v4.500M12 16.800v.4"/>',
    link: '<path d="M10 13.500 14 9.500M8.300 11.200l-2.600 2.600a3.300 3.300 0 0 0 4.600 4.600l2.600-2.600M15.700 12.800l2.600-2.600a3.300 3.300 0 0 0-4.600-4.600l-2.600 2.600"/>',
    even: '<path d="M3.500 9.500c4-5 13-5 17 0"/><path d="M3.500 17.500h17"/>',
    turn: '<path d="M4.500 12c0-2.200 3.400-4 7.500-4s7.500 1.800 7.500 4-3.400 4-7.500 4"/><path d="m14.500 13-3 3 3 3"/>',
    calendar: '<path d="M4.500 6.500h15v13h-15zM4.500 10.500h15M8.500 4v4M15.500 4v4"/>',
    help: '<path d="M8.500 9.200c0-2.200 1.500-3.700 3.600-3.700s3.500 1.300 3.500 3.200c0 2.700-3.600 2.900-3.600 5.500M12 18v.5"/>', pin: '<path d="M12 13v7.500M8 4h8l-1 5 2.500 4h-11L9 9z"/>', medal: '<circle cx="12" cy="14.500" r="5.500"/><path d="m9 9.700L6.500 3.500h4L12 7.500l1.500-4h4L15 9.700"/>', undo: '<path d="M8 5 4 9l4 4M4.500 9H14a5.500 5.500 0 0 1 0 11H9"/>', food: '<circle cx="8" cy="7" r="1.600"/><circle cx="14" cy="5.500" r="1.600"/><circle cx="12" cy="11" r="1.600"/><path d="M4 17c2-1.700 4-1.700 6 0s4 1.700 6 0 3-1.500 4-.9"/>',
  };
  P.dex = '<path d="M12 6.600C10 5.200 7 4.700 3.500 5.100v13c3.500-.4 6.500.1 8.500 1.500 2-1.400 5-1.900 8.500-1.500v-13c-3.500-.4-6.500.1-8.500 1.500z"/><path d="M12 6.600v13"/>';
  const icon = (FT.icon = (n, c) => { const s = D.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ic' + (c ? ' ' + c : '')); s.setAttribute('aria-hidden', 'true'); s.innerHTML = P[n] || ''; return s; });
  FT.btn = (label, o) => { o = o || {}; const b = h('button.btn' + (o.cls ? '.' + o.cls.replace(/ /g, '.') : ''), { type: 'button', onclick: o.on, title: o.title, 'aria-label': o.aria, disabled: o.disabled, id: o.id }, o.icon && icon(o.icon), label != null && h('span', label)); return b; };

  /* 알림 */
  let tt = 0; const live = D.getElementById('live');
  FT.toast = function (t, o) {
    o = o || {}; const old = D.querySelector('.toast'); if (old) old.remove(); clearTimeout(tt);
    const el = h('div.toast' + (o.bad ? '.bad' : ''), h('span', t), o.act && h('button', { type: 'button', onclick: () => { el.remove(); o.on(); } }, o.act)), ds = D.querySelectorAll('dialog[open]');
    (ds.length ? ds[ds.length - 1] : D.body).append(el); if (live) live.textContent = t; tt = setTimeout(() => el.remove(), o.ms || (o.act ? 7000 : 3600)); return el;
  };

  /* 시트: 안에서 화면을 겹겹이 쌓을 수 있다 */
  let sid = 0;
  FT.sheet = function (o) {
    const dlg = h('dialog.sheet' + (o.cls ? '.' + o.cls.replace(/ /g, '.') : '')), S = { dlg, views: [], closed: false };
    const show = () => S.views.forEach((v, i) => (v.el.hidden = i !== S.views.length - 1));
    S.push = function (v) {
      const id = 'sh' + ++sid, first = !S.views.length, t = h('h2', { id, tabindex: '-1' }, v.title || '');
      v.body = h('div.sbody'); put(v.body, v.kids); v.foot = v.actions ? h('footer.sfoot') : null; if (v.foot) put(v.foot, v.actions);
      v.el = h('section.view' + (v.cls ? '.' + v.cls : ''), h('header.shead', first ? null : h('button.ib', { type: 'button', 'aria-label': '뒤로', onclick: () => S.pop() }, icon('back')), t, v.tool, h('button.ib', { type: 'button', 'aria-label': '닫기', onclick: () => S.close() }, icon('close'))), v.body, v.foot);
      v.setTitle = (x) => (t.textContent = x); S.views.push(v); dlg.append(v.el); dlg.setAttribute('aria-labelledby', id); show(); if (dlg.open) t.focus({ preventScroll: true }); else v.t = t; return v;
    };
    S.pop = function () { if (S.views.length < 2) return S.close(); const v = S.views.pop(); v.el.remove(); if (v.onpop) v.onpop(); show(); };
    S.close = function (quiet) { if (S.closed) return; S.closed = true; while (S.views.length) { const v = S.views.pop(); if (v.onpop) v.onpop(); } if (dlg.open) dlg.close(); dlg.remove(); if (o.ongone) o.ongone(); if (o.onclose && !quiet) o.onclose(); };
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); S.views.length > 1 ? S.pop() : S.close(); });
    dlg.addEventListener('close', () => S.close());
    let down = null; dlg.addEventListener('pointerdown', (e) => (down = e.target)); dlg.addEventListener('click', (e) => { if (e.target === dlg && down === dlg) S.close(); });
    D.body.append(dlg); if (o.view) S.push(o.view); dlg.showModal(); if (S.views[0] && S.views[0].t) S.views[0].t.focus({ preventScroll: true }); return S;
  };
  /* 되돌릴 수 없는 일은 한 번 더 눌러야 한다 */
  FT.twice = function (b, ask, go) { let t = 0; const s = b.querySelector('span'), a = s.textContent; b.addEventListener('click', () => { if (t) { clearTimeout(t); t = 0; s.textContent = a; b.classList.remove('sure'); go(); return; } s.textContent = ask; b.classList.add('sure'); t = setTimeout(() => { t = 0; s.textContent = a; b.classList.remove('sure'); }, 4500); }); return b; };

  /* 보일 때만 그리기 */
  let io; const jobs = new WeakMap();
  FT.lazy = function (el, f) { if (!G.IntersectionObserver) { f(); return el; } io = io || new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const j = jobs.get(e.target); io.unobserve(e.target); jobs.delete(e.target); if (j) j(); }), { rootMargin: '240px', scrollMargin: '240px' }); jobs.set(el, f); io.observe(el); return el; };
  const dpr = Math.min(2, G.devicePixelRatio || 1);
  FT.art = function (sp, w, ht, o) { o = o || {}; const c = h('canvas.art', { width: Math.round(w * dpr), height: Math.round(ht * dpr), role: 'img', 'aria-label': o.label || sp.ko }); c.style.setProperty('--aw', Math.round(w) + 'px'); const go = () => FT.portrait(c, sp, o); o.now ? go() : FT.lazy(c, go); return c; };

  /* 도감에 없는 물고기는 이 그림으로 */
  FT.ETC = Object.assign({}, FT.sp('hwangeo') || FT.sp('nuchi'), { id: 'etc', pic: (FT.sp('hwangeo') || FT.sp('nuchi')).id, ko: '이름 모를 물고기', al: [], w: 's', rule: null, eco: 0, warn: '', no: 0, sch: 0 });
  FT.spOf = (r) => FT.sp(r.sp) || FT.ETC;
  FT.nameOf = (r) => (FT.sp(r.sp) ? FT.sp(r.sp).ko : r.name || '이름 모를 물고기');
  FT.cm = (n) => (n == null ? '' : (Math.round(n * 10) / 10).toString() + 'cm');
  FT.num = (n) => Number(n).toLocaleString('ko-KR');
  /* 기록 한 건의 작은 그림: 오려낸 사진이 있으면 사진, 없으면 그림 */
  FT.thumb = function (r, w, ht) {
    const box = h('span.th', { style: `width:${w}px;height:${ht}px` }), draw = () => FT.fill(box, FT.art(FT.spOf(r), w, ht, { label: FT.nameOf(r), pad: .08 }));
    if (r.cut && r.art !== 'draw') { const im = h('img', { alt: FT.nameOf(r) + ' 사진', decoding: 'async', onerror: draw }); box.append(FT.store.pic(im, r.cut)); } else draw(); return box;
  };

  /* 초성으로도 찾는다: ㄱㅅㄷ → 감성돔 */
  const CH = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', cho = (s) => [...s].map((c) => { const k = c.charCodeAt(0) - 0xac00; return k >= 0 && k < 11172 ? CH[(k / 588) | 0] : c; }).join('');
  const low = (s) => s.toLowerCase().replace(/\s+/g, '');
  FT.match = function (s, q) { q = low(q); if (!q) return 1; const c = /^[ㄱ-ㅎ]+$/.test(q); let best = 0; [s.ko, ...s.al, c ? '' : s.sci].forEach((n, i) => { const x = c ? cho(low(n)) : low(n), p = x.indexOf(q); if (p < 0) return; best = Math.max(best, (x === q ? 5 : p === 0 ? 3 : 2) - (i ? .5 : 0)); }); return best; };
  FT.search = (q, list) => (list || FT.species).map((s) => [FT.match(s, q), s]).filter((x) => x[0]).sort((a, b) => b[0] - a[0] || a[1].no - b[1].no).map((x) => x[1]);
  FT.has = (t, q) => low(t).includes(low(q));
})(window);
