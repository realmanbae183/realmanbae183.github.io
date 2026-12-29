/* 도감: 250종 판과 어종 한 장 */
(function (G) {
  'use strict';
  const FT = G.FT, h = FT.h, S = FT.store, { btn, icon, fill } = FT, X = (FT.screens = FT.screens || {});
  const cssv = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

  /* 어종마다 내가 잡은 것 모으기 */
  FT.mine = function (list) { const m = new Map(); (list || S.list).forEach((r) => { if (!r.sp) return; const x = m.get(r.sp) || { n: 0, best: null, first: '' }; x.n++; if (r.len != null && (!x.best || r.len > x.best.len)) x.best = r; if (r.at && (!x.first || r.at < x.first)) x.first = r.at; m.set(r.sp, x); }); return m; };
  /* 닮은 물고기: 같은 무리이면서 생김새가 비슷한 순 */
  FT.kin = function (s, n) { return FT.species.filter((q) => q !== s && (q.w === s.w || q.grp === s.grp)).map((q) => { let p = q.grp === s.grp ? 3 : 0; if (q.tr[0] === s.tr[0]) p += 3; if (q.tr[2] === s.tr[2]) p += 1.5; if (q.tr[3] === s.tr[3]) p += 2; if (+q.tr[1] === +s.tr[1]) p += .5; if (q.art.sh === s.art.sh && q.art.k === s.art.k) p += 1; return [p - q.rr * .15, q]; }).filter((x) => x[0] >= 5.5).sort((a, b) => b[0] - a[0] || a[1].no - b[1].no).slice(0, n).map((x) => x[1]); };

  const el = (t, a, tx) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) e.setAttribute(k, a[k]); if (tx != null) e.textContent = tx; return e; };

  /* ───── 계측자: 보통 크기, 대물, 내 최고, 금지 길이를 한 자 위에 ───── */
  FT.ruler = function (s, best, W, tag) {
    tag = tag || '내 최고';
    W = Math.max(260, Math.round(W || 340));
    const top = Math.max(s.max, best || 0) * 1.08, X0 = 6, X1 = W - 6, x = (v) => X0 + (X1 - X0) * Math.min(1, v / top), raw = top / 6, p10 = Math.pow(10, Math.floor(Math.log10(raw))), step = [1, 2, 5, 10].map((k) => k * p10).find((k) => k >= raw) || p10 * 10, sub = step / 10;
    const svg = el('svg', { class: 'ruler', viewBox: `0 0 ${W} 104`, role: 'img', 'aria-label': `${s.ko} 크기 자. 보통 ${s.typ}cm, 대물 ${s.big}cm, 가장 큰 기록 약 ${s.max}cm` + (best ? `, ${tag} ${best}cm` : '') + (s.rule && s.rule.min ? `, ${s.rule.min}cm 이하는 잡으면 안 됨` : '') });
    svg.append(el('rect', { class: 'tape', x: 0, y: 30, width: W, height: 40, rx: 5 }));
    const bans = s.rule ? (s.rule.range ? [s.rule.range] : s.rule.min ? [[0, s.rule.min]] : []) : []; bans.forEach(([a, b]) => { svg.append(el('rect', { class: 'ban', x: a ? x(a) : 0, y: 30, width: x(b) - (a ? x(a) : 0), height: 40 }), el('path', { class: 'banl', d: `M${x(b)} 30v40` })); });
    if ((X1 - X0) / (top / sub) > 2.6) for (let i = 1; i * sub < top; i++) if (i % 10) svg.append(el('path', { class: 'tick', d: `M${x(i * sub).toFixed(1)} 70v${i % 5 ? -7 : -12}` }));
    for (let v = step; v < top; v += step) { svg.append(el('path', { class: 'tick big', d: `M${x(v).toFixed(1)} 70v-19` })); if (x(v) < W - 14) svg.append(el('text', { class: 'n', x: x(v).toFixed(1), y: 46, 'text-anchor': 'middle' }, String(Math.round(v * 10) / 10))); }
    /* 글자끼리 겹치지 않게 벌려 놓는다 */
    const put = (l, y, up) => { l.forEach((o) => { o.w = [...o.t].reduce((a, c) => a + (c.charCodeAt(0) > 255 ? 13 : 7.6), 0) + 8; o.c = Math.min(W - o.w / 2, Math.max(o.w / 2, x(o.v))); }); l.sort((a, b) => a.v - b.v); for (let k = 0; k < 6; k++) for (let i = 1; i < l.length; i++) { const need = (l[i].w + l[i - 1].w) / 2 - (l[i].c - l[i - 1].c); if (need > 0) { l[i].c = Math.min(W - l[i].w / 2, l[i].c + need / 2); l[i - 1].c = Math.max(l[i - 1].w / 2, l[i - 1].c - need / 2); } }
      l.forEach((o) => { svg.append(el('path', { class: 'lead', d: up ? `M${x(o.v)} 30L${x(o.v)} 25L${o.c.toFixed(1)} 20` : `M${x(o.v)} 70L${x(o.v)} 76L${o.c.toFixed(1)} 82` }), el('text', { class: o.k || '', x: o.c.toFixed(1), y, 'text-anchor': 'middle' }, o.t)); }); };
    put([{ v: s.typ, t: `보통 ${s.typ}cm` }, { v: s.big, t: `대물 ${s.big}cm` }], 15, true);
    const low = bans.map(([a, b]) => ({ v: b, t: a ? `${a}~${b}cm 금지` : `${b}cm까지 금지`, k: 'no' })); if (best) low.push({ v: best, t: `${tag} ${Math.round(best * 10) / 10}cm`, k: 'me' }); if (low.length) put(low, 97, false);
    if (best) svg.append(el('path', { class: 'mine', d: `M${x(best)} 48l8 11-8 11-8-11z` })); return svg;
  };

  /* ───── 사는 이야기: 어디서 무얼 먹고, 언제 알을 낳고, 얼마나 빨리 크나 ───── */
  const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], when = (f) => FT.monthText(f.monText), high = (f) => (f.peak.length ? FT.monthText(f.peakText) : ''), egg = (f) => (f.birth ? '새끼 낳는 때' : '알 낳는 때');
  /* 열두 달 띠: 알 낳는 달과 금어기를 겹쳐 본다 */
  FT.yearStrip = function (s, f, W) {
    const shut = (s.rule && s.rule.closed) || []; if (!f.mon.length && !shut.length) return null; W = Math.max(260, Math.round(W)); const cw = W / 12, now = new Date().getMonth(), y = f.mon.length ? 25 : 27;
    const lab = [f.mon.length && `${egg(f)} ${when(f)}`, high(f) && `한창때 ${high(f)}`, shut.length && FT.ruleText(s)[0], `지금은 ${now + 1}월`].filter(Boolean).join(', '), v = el('svg', { class: 'year', viewBox: `0 0 ${W} ${f.mon.length ? (shut.length ? 56 : 45) : 36}`, role: 'img', 'aria-label': lab });
    v.append(el('rect', { class: 'now', x: (now + .5) * cw - 12, y: 1, width: 24, height: 18, rx: 6 }));
    for (let i = 0; i < 12; i++) { v.append(el('text', { class: i === now ? 'nt' : '', x: ((i + .5) * cw).toFixed(1), y: 14, 'text-anchor': 'middle' }, String(i + 1))); if (f.mon.length) v.append(el('rect', { class: 'mo' + (f.peak.includes(i + 1) ? ' pk' : f.mon.includes(i + 1) ? ' on' : ''), x: (i * cw + 1).toFixed(1), y, width: (cw - 2).toFixed(1), height: 18, rx: 4 })); }
    const pos = (d, end) => { const m = +d.slice(0, 2) - 1; return (m + (+d.slice(3) - (end ? 0 : 1)) / DAYS[m]) * cw; }, yb = f.mon.length ? y + 22 : y; if (shut.length && !f.mon.length) v.append(el('rect', { class: 'mo', x: 1, y: yb, width: W - 2, height: 7, rx: 3.5 }));
    shut.forEach(([a, b]) => (a <= b ? [[pos(a), pos(b, 1)]] : [[0, pos(b, 1)], [pos(a), W]]).forEach(([p, q]) => v.append(el('rect', { class: 'cz', x: (p + 1).toFixed(1), y: yb, width: Math.max(4, q - p - 2).toFixed(1), height: 7, rx: 3.5 }))));
    return [v, h('p.yk', { 'aria-hidden': 'true' }, f.mon.length > 0 && h('span', h('i'), egg(f)), f.peak.length > 0 && h('span', h('i.pk'), '한창때'), shut.length > 0 && h('span', h('i.cz'), '금어기'), h('span', h('i.now'), '이번 달'))];
  };
  /* 나이마다 몸집을 같은 비율로 세워 놓는다 */
  FT.ageLine = function (s, best, W) {
    const g = FT.growth(s.id); if (!g) return null; const b = FT.box(s), ar = b.y1 - b.y0, n = (W < 460 ? 5 : 8) - (best ? 1 : 0), GAP = 8, MIN = 48;
    const rows = g.map((x, i) => { const p = x.p.length <= n ? x.p : Array.from({ length: n }, (_, j) => x.p[Math.round(j * (x.p.length - 1) / (n - 1))]); return { sex: x.sex, l: p.map(([y, c]) => ({ t: y + '살', c })).concat(best && i === g.length - 1 ? [{ t: '내 최고', c: best, me: 1 }] : []) }; });
    let z = 96 / ar / Math.max(...rows.flatMap((r) => r.l.map((o) => o.c))); const fits = () => rows.every((r) => r.l.reduce((a, o) => a + Math.max(MIN, o.c * z), GAP * (r.l.length - 1)) <= W); for (let i = 0; i < 200 && !fits(); i++) z *= .97;
    const col = cssv('--s1'), me = cssv('--go'), pic = (o) => { const w = Math.max(6, o.c * z), q = Math.max(2, 44 / w), c = FT.art(s, w * q, w * ar * q, { now: true, pad: 0, sil: o.me ? me : col }); c.style.cssText = `width:${w.toFixed(1)}px;height:${(w * ar).toFixed(1)}px`; return h('span.sz', { 'aria-hidden': 'true' }, c); };
    return rows.map((r) => [rows.length > 1 && h('h4', FT.SEX[r.sex]), h('ol.ages', r.l.map((o) => h('li' + (o.me ? '.me' : ''), pic(o), h('b', o.t), h('span', FT.cm(o.c)))))]);
  };
  function life(s, best, W) {
    const f = FT.fact(s.id); if (!f) return null; const row = (k, v) => v && [h('dt', k), h('dd', v)], age = best && FT.ageOf(s.id, best), g = FT.ageLine(s, best, W), sex = f.grow && f.grow.length === 1 && FT.SEX[f.grow[0].sex], src = h('p.dim.small.src', `자료: ${FT.FACTSRC.name}`);
    return [
      h('section.sec', h('h3', '어떻게 살아요'), h('dl.kv.top', row('사는 곳', f.live), row('먹이', f.eat), row(s.w === 'f' ? '사는 물' : '만나는 바다', f.sea), row('철 따라', f.move), row('수명', f.age), f.mon.length > 0 && [h('dt', egg(f)), h('dd', when(f), high(f) && h('span.dim', ` 한창때는 ${high(f)}`))]), FT.yearStrip(s, f, W), f.say && h('p.lsay', f.say), !g && src),
      g && h('section.sec', h('h3', '자라는 속도'), g, age && h('p.lsay', `${FT.cm(best)}면 ${age.say}`), h('p.dim.small', { style: 'margin-top:8px' }, `${sex ? sex + '을 잰 값이에요. ' : ''}나이마다 보통 이만해요. ${f.grow.every((x) => x.kind === 't') ? '' : '꼬리 끝까지 잰 길이로 바꾼 어림이고, '}사는 곳과 먹이에 따라 꽤 달라요.`), src),
    ];
  }

  /* ───── 도감 화면 ───── */
  const st = { got: 'all', grp: '', q: '' }; let E = null, off = null;
  const ING = matchMedia('(prefers-color-scheme: dark)');
  function plate(s, m) {
    const x = m.get(s.id), b = h('button.plate' + (x ? '.got' : ''), { type: 'button', 'data-id': s.id, onclick: () => FT.go('sp-' + s.id), 'aria-label': `${s.no}번 ${s.ko}, ${x ? x.n + '마리 잡음' : '아직 못 잡음'}` }, h('span.no', String(s.no).padStart(3, '0')), x && h('span.cnt', x.n > 1 ? x.n + '마리' : icon('check')), FT.art(s, 128, 77, x ? {} : { sil: E.sil }), h('span.nm', s.ko)); return b;
  }
  function draw() {
    const m = FT.mine(), all = FT.species.length, n = [...m.keys()].length; E.n.textContent = n; E.bar.style.width = n ? Math.max(1.2, n / all * 100) + '%' : '0'; E.barB.setAttribute('aria-label', `${all}종 중 ${n}종 잡음`);
    let l = st.q ? FT.search(st.q) : FT.species; if (st.grp) l = l.filter((s) => s.grp === st.grp); if (st.got !== 'all') l = l.filter((s) => m.has(s.id) === (st.got === 'yes'));
    E.sil = cssv('--sil') || '#bdd2cf';
    if (!l.length) fill(E.grid, h('div.none.span', h('h2', st.q ? `‘${st.q}’ 이름은 도감에 없어요` : st.got === 'yes' ? '아직 여기는 비어 있어요' : '다 잡았어요!'), h('p', st.q ? '별명이나 초성으로도 찾을 수 있어요.' : st.got === 'yes' ? '한 마리 등록하면 그림에 색이 들어와요.' : '이 무리는 모두 도감에 채웠어요.'), st.got === 'yes' && !st.q ? btn('물고기 등록', { icon: 'camera', cls: 'go', on: () => FT.go('add') }) : null));
    else fill(E.grid, l.map((s) => plate(s, m)));
    E.count.textContent = st.q || st.grp || st.got !== 'all' ? `${l.length}종` : '';
  }
  X.dex = {
    show(root) {
      const q = h('input', { type: 'search', id: 'dex-q', value: st.q, placeholder: '이름, 별명, 초성(ㄱㅅㄷ)', 'aria-label': '도감에서 찾기', autocomplete: 'off', enterkeyhint: 'search' }); let t = 0; q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { st.q = q.value.trim(); draw(); }, 120); });
      const seg = h('div.seg', { role: 'group', 'aria-label': '잡은 것만 보기' }), chips = h('div.chips', { role: 'group', 'aria-label': '무리' });
      const S1 = [['all', '전체'], ['yes', '잡은 것'], ['no', '못 잡은 것']], bars = () => { fill(seg, S1.map(([k, n]) => h('button', { type: 'button', 'aria-pressed': String(st.got === k), onclick: () => { st.got = k; bars(); draw(); } }, n))); fill(chips, [['', '모두']].concat(FT.GROUPS.map((g) => [g, g])).map(([k, n]) => h('button.chip', { type: 'button', 'aria-pressed': String(st.grp === k), onclick: (e) => { const x = chips.scrollLeft; st.grp = k; bars(); chips.scrollLeft = x; draw(); } }, n))); };
      E = { n: h('b'), bar: h('i'), grid: h('div.plates'), count: h('span.dim'), sil: '' }; E.barB = h('div.board', { role: 'img' }, E.bar);
      fill(root, h('header.hd', h('div.row', h('h1', '도감'), h('p.prog', E.n, h('span.dim', `/ ${FT.species.length}종`)))), E.barB, h('div.find', icon('search'), q), h('div.row', { style: 'margin:12px 0 10px;justify-content:space-between' }, seg, E.count), chips, E.grid);
      bars(); draw(); let last = ''; const key = () => [...FT.mine()].map(([k, v]) => k + v.n).join(); last = key(); off = S.on((w) => { if (w === 'data' && key() !== last) { last = key(); draw(); } }); ING.addEventListener('change', draw);
    },
    hide() { if (off) off(); off = null; ING.removeEventListener('change', draw); E = null; },
  };

  /* ───── 어종 한 장 ───── */
  FT.recRow = function (r, o) {
    o = o || {}; const sub = [r.at && FT.dayText(r.at), r.place].filter(Boolean).join(' · ');
    return h('button.rec', { type: 'button', onclick: () => FT.go('c-' + r.id) }, FT.thumb(r, 78, 50), h('span.grow', h('h3', FT.nameOf(r)), sub && h('p', sub), r.free && !o.slim && h('p', '놓아준 물고기')), h('span.len', r.len != null ? FT.cm(r.len) : h('small', '길이 없음'), o.best && h('span.bst', '내 최고')));
  };
  /* 잘 먹는 미끼. 어항에서 먹는 걸 본 미끼에는 표시가 붙는다 */
  function taste(s, own) {
    const l = FT.bestBaits(s.id, 6), seen = ((S.set.fed || {})[s.id] || '').split(','); if (!l.length) return null; const n = l.filter(([b]) => seen.includes(b.id)).length;
    return h('section.sec', h('h3', '잘 먹는 미끼'), h('ul.baits', l.map(([b]) => h('li' + (seen.includes(b.id) ? '.on' : ''), FT.play && FT.play.img('b_' + b.id), h('b', b.n), seen.includes(b.id) && h('span', icon('check'), '먹었어요')))), own && !n && h('p.dim.small', { style: 'margin-top:8px' }, '어항에서 미끼를 줘 보세요. 잘 먹은 미끼에 표시가 붙어요.'));
  }
  /* 회나 탕으로 먹은 물고기 */
  FT.ateOf = (id) => (S.set.ate || []).filter((a) => !id || a.sp === id).slice().reverse();

  FT.openSp = function (id) {
    const s = FT.sp(id); if (!s) return null; const mine = S.list.filter((r) => r.sp === id), best = mine.reduce((a, r) => (r.len != null && (!a || r.len > a.len) ? r : a), null), today = FT.nowLocal().slice(0, 10), rules = FT.ruleText(s), shut = FT.closedNow(today).includes(s), fact = FT.fact(id), eggs = fact && fact.mon.includes(+today.slice(5, 7));
    const W = Math.min(520, innerWidth - 36), kin = FT.kin(s, 6), more = h('div'), ate = FT.ateOf(id), top = Math.max(0, ...ate.map((a) => a.len || 0));
    const listMine = (n) => fill(more, mine.slice(0, n).map((r) => FT.recRow(r, { best: best && r.id === best.id && mine.length > 1 })), mine.length > n && btn(`나머지 ${mine.length - n}마리 보기`, { cls: 'bare', on: () => listMine(mine.length) })); listMine(4);
    const kids = [
      h('div.hero' + (s.w === 'f' ? '.river' : ''), FT.turn(s, Math.min(560, innerWidth), innerWidth < 900 ? 220 : 260)),
      h('p.sci', { style: 'margin-top:12px', lang: 'la' }, s.sci), s.al.length > 0 && h('p.dim', '다른 이름: ' + s.al.join(', ')),
      h('div.facts', h('span.tag', s.grp), h('span.tag', s.w === 'f' ? '민물' : '바다'), h('span.tag' + (s.rr >= 4 ? '.hot' : ''), FT.RARITY[s.rr]), eggs && h('span.tag', fact.birth ? '지금 새끼 낳는 철' : '지금 알 낳는 철'), shut && h('span.tag.no', icon('warn'), '지금 금어기')), h('p', s.txt),
      s.warn && h('div.note.care', icon('warn'), h('p', s.warn)),
      h('section.sec', h('h3', '크기'), FT.ruler(s, best && best.len, W)), FT.whereSec && FT.whereSec(s), life(s, best && best.len, W), taste(s, mine.length > 0),
      rules.length > 0 && h('section.sec', h('h3', '잡으면 안 되는 때와 크기'), h('ul.rules', rules.map((t) => h('li', t))), h('p.dim.small', { style: 'margin-top:8px' }, `${FT.LAW.checked ? FT.dayText(FT.LAW.checked, { year: 1 }) + '에 확인한 ' : ''}법령 기준 참고용이에요. 지역 고시가 따로 있을 수 있으니 출조 전에 확인하세요.`)),
      h('section.sec', h('h3', '내가 잡은 기록'), mine.length ? more : h('p.dim', '아직 못 잡았어요. 첫 마리를 등록하면 도감 그림에 색이 들어와요.'), ate.length > 0 && h('p.ateln', icon('plate'), `맛있게 먹은 ${s.ko} ${ate.length}마리`, top > 0 && `, 가장 큰 건 ${FT.cm(top)}`)),
      kin.length > 0 && h('section.sec', h('h3', '헷갈리기 쉬운 물고기'), h('div.kins', kin.map((q) => h('button.kin', { type: 'button', onclick: () => FT.go('sp-' + q.id) }, FT.art(q, 86, 50), q.ko)))),
    ];
    return FT.sheet({ cls: 'tall', view: { title: s.ko, kids, actions: btn('이 물고기로 등록', { cls: 'go grow', on: () => FT.go('add-' + s.id) }) }, onclose: FT.closeSheet });
  };
})(window);
