/* 물때 달력, 잡은 방법, 낚시 가는 날, 올해 낚시 결산 */
(function (G) {
  'use strict';
  const FT = G.FT, h = FT.h, S = FT.store, { btn, icon, fill } = FT, two = (n) => String(n).padStart(2, '0'), Q = Math.PI / 180, sin = (a) => Math.sin(a * Q), cos = (a) => Math.cos(a * Q);
  /* ───── 해 뜨고 지는 때: 위도와 경도로 셈한다 ───── */
  FT.sunAt = function (d, la, lo) {
    const n = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 12) / 864e5 + 2440587.5 - 2451545, J = n - lo / 360, M = (357.5291 + .98560028 * J) % 360, L = (M + 1.9148 * sin(M) + .02 * sin(2 * M) + .0003 * sin(3 * M) + 282.9372) % 360, T = 2451545 + J + .0053 * sin(M) - .0069 * sin(2 * L), dec = Math.asin(sin(L) * sin(23.4397)) / Q, w = Math.acos((sin(-.833) - sin(la) * sin(dec)) / (cos(la) * cos(dec))) / Q;
    const f = (j) => { const t = new Date(Math.round((j - 2440587.5) * 1440 + 540) * 6e4); return `${two(t.getUTCHours())}:${two(t.getUTCMinutes())}`; }; return { up: f(T - w / 360), down: f(T + w / 360) };
  };
  /* ───── 어느 바다의 물때로 볼까 ───── */
  const COAST = { W: ['서해', 37.45, 126.6], S: ['남해', 34.75, 127.75], E: ['동해', 36.05, 129.4], J: ['제주', 33.5, 126.53] };
  const coastOf = (la, lo) => (la == null ? '' : la < 34 && lo < 127.2 ? 'J' : lo > 129 && la > 35.3 ? 'E' : lo < 126.9 && la > 34.4 ? 'W' : la < 35.4 ? 'S' : ''); FT.coastOf = coastOf;
  const coast = (k) => { try { if (k) localStorage.setItem('fish-coast', k); const v = localStorage.getItem('fish-coast'); if (COAST[v]) return v; } catch (e) { /* 못 적어도 그만 */ } const r = S.list.find((x) => coastOf(x.la, x.lo)); return k || (r ? coastOf(r.la, r.lo) : 'W'); };
  /* ───── 달 ───── */
  const MOON = (d) => (d <= 1 || d >= 29 ? '그믐달 무렵' : d < 7 ? '초승달' : d <= 9 ? '상현달' : d < 14 ? '차오르는 달' : d <= 16 ? '보름달' : d < 22 ? '기우는 달' : d <= 24 ? '하현달' : '그믐달');
  function moon(d, z) {
    const a = ((d - 1) / 29.53) * 2 * Math.PI, r = z / 2 - 1, c = z / 2, k = Math.cos(a), wax = a < Math.PI, NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'), el = (t, o) => { const e = document.createElementNS(NS, t); for (const q in o) e.setAttribute(q, o[q]); s.append(e); };
    s.setAttribute('viewBox', `0 0 ${z} ${z}`); s.setAttribute('width', z); s.setAttribute('height', z); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'moon'); el('circle', { cx: c, cy: c, r, class: 'md' }); el('path', { class: 'ml', d: `M${c} ${c - r}A${r} ${r} 0 0 ${wax ? 1 : 0} ${c} ${c + r}A${Math.abs(k) * r} ${r} 0 0 ${(k > 0) === wax ? 0 : 1} ${c} ${c - r}Z` }); return s;
  }
  /* ───── 낚시 가는 날 ───── */
  const today = () => FT.nowLocal().slice(0, 10), gap = (iso) => Math.round((FT.parseLocal(iso + 'T12:00') - FT.parseLocal(today() + 'T12:00')) / 864e5);
  FT.nextTrip = () => { const l = Object.keys(S.set.plan || {}).filter((k) => gap(k) >= 0).sort(); return l.length ? { at: l[0], n: gap(l[0]), place: S.set.plan[l[0]] } : null; };
  const plan = (iso, place) => { const o = Object.assign({}, S.set.plan); if (place == null) delete o[iso]; else o[iso] = place; for (const k in o) if (gap(k) < -60) delete o[k]; return S.save({ plan: o }).catch((e) => FT.toast(S.say(e), { bad: true })); };

  /* ───── 달력 ───── */
  const st = { y: 0, m: 0, d: '' };
  FT.calendar = function (box) {
    if (!st.y) { const n = new Date(); st.y = n.getFullYear(); st.m = n.getMonth(); st.d = today(); }
    const by = new Map(); S.list.forEach((r) => { const k = r.at.slice(0, 10); if (k) by.set(k, (by.get(k) || []).concat(r)); });
    const cc = coast(), west = cc === 'W', first = new Date(st.y, st.m, 1), n = new Date(st.y, st.m + 1, 0).getDate(), cells = [], td = today(), PL = S.set.plan || {};
    const go = (q) => () => { const d = new Date(st.y, st.m + q, 1); st.y = d.getFullYear(); st.m = d.getMonth(); const same = td.startsWith(`${st.y}-${two(st.m + 1)}`); st.d = same ? td : `${st.y}-${two(st.m + 1)}-01`; FT.calendar(box); };
    for (let i = 0; i < first.getDay(); i++) cells.push(h('i.cblank'));
    for (let i = 1; i <= n; i++) {
      const d = new Date(st.y, st.m, i), iso = `${st.y}-${two(st.m + 1)}-${two(i)}`, t = FT.tide(d, west), l = by.get(iso) || [], ld = FT.lunar(d), big = ld && (ld.d === 1 || ld.d === 8 || ld.d === 15 || ld.d === 23), w = d.getDay();
      cells.push(h('button.cday' + (iso === td ? '.now' : '') + (iso === st.d ? '.on' : '') + (w === 0 ? '.sun' : w === 6 ? '.sat' : ''), { type: 'button', 'data-d': iso, 'aria-pressed': String(iso === st.d), 'aria-label': `${st.m + 1}월 ${i}일${t ? ', ' + t.name : ''}${l.length ? `, ${l.length}마리` : ''}${PL[iso] != null ? ', 낚시 가는 날' : ''}`, onclick: () => { st.d = iso; FT.calendar(box); } }, h('b', i), big ? moon(ld.d, 12) : null, t && h('span.cw', { 'data-f': t.flow }, t.name), l.length ? h('em', l.length) : PL[iso] != null ? h('em.go') : null));
    }
    const nx = FT.nextTrip(); fill(box,
      nx && h('button.note.trip', { type: 'button', onclick: () => { const d = FT.parseLocal(nx.at); st.y = d.getFullYear(); st.m = d.getMonth(); st.d = nx.at; FT.calendar(box); } }, icon('calendar'), h('span', h('b', nx.n === 0 ? '오늘 낚시 가는 날' : `낚시까지 ${nx.n}일`), ` ${FT.dayText(nx.at)}${nx.place ? ', ' + nx.place : ''} · ${(FT.tide(FT.parseLocal(nx.at), west) || {}).name || ''}`)),
      h('div.chead', h('button.ib', { type: 'button', 'aria-label': '지난달', onclick: go(-1) }, icon('back')), h('h2', `${st.y}년 ${st.m + 1}월`), h('button.ib', { type: 'button', 'aria-label': '다음 달', onclick: go(1) }, icon('next')), h('div.seg', { role: 'group', 'aria-label': '어느 바다' }, Object.entries(COAST).map(([k, v]) => h('button', { type: 'button', 'aria-pressed': String(k === cc), onclick: () => { coast(k); FT.calendar(box); } }, v[0])))),
      h('div.cgrid', '일월화수목금토'.split('').map((t, i) => h('span.cdow' + (i === 0 ? '.sun' : i === 6 ? '.sat' : ''), t)), cells), dayBox(box, by, cc));
  };
  function dayBox(box, by, cc) {
    const iso = st.d, d = FT.parseLocal(iso + 'T12:00'), [nm, la, lo] = COAST[cc], t = FT.tide(d, cc === 'W'), ld = FT.lunar(d), sun = FT.sunAt(d, la, lo), l = by.get(iso) || [], mon = d.getMonth() + 1, shut = FT.closedNow(iso), good = FT.seasons().filter((e) => e.set.has(mon) && e.sea.includes(cc) && !shut.some((s) => s.id === e.id)).map((e) => FT.sp(e.id)).filter(Boolean).sort((a, b) => a.rr - b.rr).slice(0, 7), PL = S.set.plan || {}, on = PL[iso] != null, k = gap(iso);
    const chip = (s) => h('button.chip', { type: 'button', onclick: () => FT.go('sp-' + s.id) }, s.ko), pl = h('input', { type: 'text', id: 'trip-pl', maxlength: 30, value: PL[iso] || '', placeholder: '어디로 가요? (안 적어도 돼요)', autocomplete: 'off' }); pl.addEventListener('change', () => plan(iso, pl.value.trim()));
    return h('section.cbox', h('h3', FT.dayText(iso, { year: 1, dow: 1 }), k === 0 && h('span.dim', ' 오늘')),
      h('div.cfacts', t && h('div', h('small', `${nm} 물때`), h('b', t.name), h('span', t.say)), ld && h('div', h('small', t ? t.lunar : '달'), h('b', moon(ld.d, 22)), h('span', MOON(ld.d))), h('div', h('small', `해 (${nm})`), h('b', sun.up), h('span', `${sun.down}에 져요`))),
      cc === 'E' && h('p.dim.small', '동해는 물 높이가 하루에 조금만 바뀌어서 물때보다 파도와 바람을 더 봐요.'), (FT.seaBox && FT.seaBox(iso, cc)) || h('p.dim.small', '만조와 간조 시각은 ', h('a', { href: 'https://www.khoa.go.kr', target: '_blank', rel: 'noopener' }, '국립해양조사원'), '에서 꼭 확인하세요. 여기 물때는 음력으로 셈한 값이에요.'),
      l.length > 0 && h('div', h('h4', `이날 잡은 물고기 ${l.length}마리`), l.slice(0, 20).map((r) => FT.recRow(r, {}))),
      good.length > 0 && h('div.shut.good', h('span', `${mon}월에 잘 잡혀요`), good.map(chip)), shut.length > 0 && h('div.shut', h('span', '금어기라 놓아줘야 해요'), shut.slice(0, 14).map(chip)),
      k >= 0 && S.canWrite && h('div.tripset', on ? [pl, btn('취소', { on: () => { plan(iso, null); FT.calendar(box); } })] : btn(k === 0 ? '오늘 낚시 가요' : '이날 낚시 가요', { icon: 'calendar', cls: 'go', on: () => { plan(iso, ''); FT.calendar(box); setTimeout(() => { const q = document.getElementById('trip-pl'); if (q) q.focus(); }, 30); } })));
  }

  /* ───── 잡은 방법 ───── */
  FT.WAYS = { s: ['찌낚시', '루어', '원투', '선상', '에깅', '지깅', '타이라바', '카드채비'], f: ['대낚시', '루어', '릴찌', '플라이', '견지', '얼음낚시'] };
  FT.howBox = function (dr, keep) {
    const box = h('details.how'), draw = () => {
      const s = FT.sp(dr.sp), W = FT.WAYS[s && s.w === 'f' ? 'f' : 's'], n = new Map(); S.list.forEach((r) => r.bait && n.set(r.bait, (n.get(r.bait) || 0) + 1)); const B = [...new Set([...(s ? FT.bestBaits(s.id, 5).map((x) => x[0].n) : []), ...[...n].sort((a, b) => b[1] - a[1]).map((x) => x[0])])].slice(0, 8);
      const pick = (k, l) => h('div.row.wrap.picks', l.map((t) => h('button.chip', { type: 'button', 'aria-pressed': String(dr[k] === t), onclick: () => { dr[k] = dr[k] === t ? '' : t; if (k === 'bait') bt.value = dr.bait; keep(); box.querySelectorAll('.picks').forEach((e, i) => { const q = ['way', 'bait'][i]; [...e.children].forEach((c) => c.setAttribute('aria-pressed', String(c.textContent === dr[q]))); }); } }, t)));
      const bt = h('input', { type: 'text', id: 'f-bait', maxlength: 30, value: dr.bait || '', placeholder: '미끼 이름이나 루어 이름', autocomplete: 'off' }), kg = h('input', { type: 'number', id: 'f-kg', inputmode: 'decimal', min: .01, max: 2000, step: .01, value: dr.kg == null ? '' : dr.kg }); bt.addEventListener('input', () => { dr.bait = bt.value.trim(); keep(); }); kg.addEventListener('input', () => { const v = parseFloat(kg.value); dr.kg = v > 0 && v <= 2000 ? v : null; keep(); });
      fill(box, h('summary', '방법, 미끼, 무게', h('small', [dr.way, dr.bait, dr.kg && dr.kg + 'kg'].filter(Boolean).join(', ') || '안 적어도 돼요')), h('div', h('span.lb', '어떻게 잡았어요?'), pick('way', W), h('label.field', { htmlFor: 'f-bait' }, h('span.lb', '미끼')), pick('bait', B), bt, h('label.field', { htmlFor: 'f-kg' }, h('span.lb', '무게')), h('div.unit', kg, h('span', 'kg'))));
    }; draw(); box.redraw = () => { const o = box.open; draw(); box.open = o; }; if (dr.way || dr.bait || dr.kg) box.open = !!dr.edit; return box;
  };

  /* ───── 대표 칭호 ───── */
  FT.tagName = () => { const id = S.set.tag, b = id && FT.badges(S.list).find((x) => x.id === id && x.got); return b ? b.name : ''; };

  /* ───── 올해 낚시 결산: 인스타 스토리 크기 그림 한 장 ───── */
  FT.yearOf = function (y) {
    const l = S.list.filter((r) => r.at.startsWith(y + '-')); if (!l.length) return null; const cnt = (f) => { const m = new Map(); l.forEach((r) => { const k = f(r); if (k) m.set(k, (m.get(k) || 0) + 1); }); return [...m].sort((a, b) => b[1] - a[1]); };
    const len = l.filter((r) => r.len), best = len.slice().sort((a, b) => b.len / FT.spOf(b).max - a.len / FT.spOf(a).max)[0] || l[0], mon = cnt((r) => +r.at.slice(5, 7)), sp = cnt((r) => FT.nameOf(r)); return { y, l, n: l.length, k: sp.length, days: cnt((r) => r.at.slice(0, 10)).length, best, mon: mon[0], top: sp[0], free: l.filter((r) => r.free).length, places: cnt((r) => r.place).length };
  };
  FT.yearCard = async function (y) {
    const o = FT.yearOf(y); if (!o) return null; const W = 1080, H = 1920, c = FT.canvas(W, H), g = c.getContext('2d'), T = FT.tankOf && FT.tankOf(), r = o.best, s = FT.spOf(r), F1 = "'Do Hyeon', sans-serif", F2 = "'IBM Plex Sans KR', sans-serif", who = S.set.name ? `${S.set.name}의` : '나의', tag = FT.tagName();
    try { await Promise.all([document.fonts.load("200px 'Do Hyeon'", `${y}${who}낚시 결산`), document.fonts.load("500 40px 'IBM Plex Sans KR'", '올해의 한 마리')]); } catch (e) { /* 기본 글꼴로 */ }
    let bg = null; try { if (T && T.still) { const e = T.env, m = T.mode; T.set({ mode: 'day', env: s.w === 'f' ? 'river' : 'sea' }); bg = T.still(W, H); T.set({ mode: m, env: e }); T.draw(); } } catch (e) { bg = null; }
    const L = g.createLinearGradient(0, 0, 0, H); if (bg) { g.filter = 'blur(5px)'; g.drawImage(bg, -12, -12, W + 24, H + 24); g.filter = 'none'; L.addColorStop(0, 'rgba(3,44,56,.72)'); L.addColorStop(.42, 'rgba(3,60,70,.18)'); L.addColorStop(.62, 'rgba(2,34,44,.55)'); L.addColorStop(1, 'rgba(1,18,26,.93)'); } else { L.addColorStop(0, '#0a6c78'); L.addColorStop(.5, '#0a4a58'); L.addColorStop(1, '#03202c'); } g.fillStyle = L; g.fillRect(0, 0, W, H);
    const tx = (t, x, yy, z, f, a, col, al) => { g.font = `${f === 1 ? 400 : f} ${z}px ${f === 1 ? F1 : F2}`; g.textAlign = a || 'left'; g.fillStyle = col || '#fff'; g.globalAlpha = al || 1; g.textBaseline = 'alphabetic'; g.fillText(t, x, yy); g.globalAlpha = 1; return g.measureText(t).width; };
    tx(String(y), 70, 292, 250, 1); tx(`${who} 낚시 결산`, 78, 384, 66, 1, 'left', '#ffe14d'); if (tag) { g.font = `400 38px ${F1}`; const w = g.measureText(tag).width + 52; g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.roundRect(78, 420, w, 66, 33); g.fill(); tx(tag, 104, 466, 38, 1); }
    let q = null; if (r.cut) q = await S.cut(r).catch(() => null); if (q) { const k = Math.min(960 / q.width, 560 / q.height); g.save(); g.shadowColor = 'rgba(0,20,30,.6)'; g.shadowBlur = 46; g.shadowOffsetY = 26; g.drawImage(q, W / 2 - q.width * k / 2, 800 - q.height * k / 2, q.width * k, q.height * k); g.restore(); } else { const z = FT.shot3(s, 1000, 620, { pad: .03 }); if (z) { const t = FT.canvas(1000, 620); t.getContext('2d').drawImage(z.c, 0, 0, z.W, z.H, 0, 0, 1000, 620); g.save(); g.shadowColor = 'rgba(0,20,30,.55)'; g.shadowBlur = 46; g.shadowOffsetY = 26; g.drawImage(t, 40, 490); g.restore(); } else { const t = FT.canvas(900, 540); await FT.portrait(t, s, { now: true }); g.drawImage(t, 90, 530); } }
    tx('올해의 한 마리', W / 2, 1150, 36, 500, 'center', '#cfeeea'); tx(`${FT.nameOf(r)}${r.len ? ' ' + FT.cm(r.len) : ''}`, W / 2, 1240, 92, 1, 'center');
    [[o.n, '마리'], [o.k, '종'], [o.days, '번 출조']].forEach(([v, u], i) => { const x = 70 + i * 318; g.fillStyle = 'rgba(255,255,255,.11)'; g.beginPath(); g.roundRect(x, 1300, 302, 190, 28); g.fill(); const z = String(v).length > 3 ? 84 : 108; tx(FT.num(v), x + 151, 1412, z, 1, 'center'); tx(u, x + 151, 1462, 36, 500, 'center', '#cfeeea'); });
    const ls = [o.top && [`가장 자주 만난 물고기`, `${o.top[0]} ${o.top[1]}마리`], o.mon && ['손맛이 제일 좋던 달', `${o.mon[0]}월 ${o.mon[1]}마리`], o.free ? ['다시 바다로 보낸 물고기', `${o.free}마리`] : o.places > 1 && ['돌아다닌 곳', `${o.places}군데`]].filter(Boolean); ls.forEach(([a, b], i) => { const yy = 1568 + i * 78; tx(a, 78, yy, 38, 500, 'left', '#cfeeea'); tx(b, W - 78, yy, 46, 1, 'right'); g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(78, yy + 24, W - 156, 2); });
    tx('내 물고기 도감', W / 2, H - 70, 40, 1, 'center', '#fff', .85); return c;
  };
  FT.openYear = function (y) {
    y = +y || new Date().getFullYear(); if (!FT.yearOf(y)) { FT.toast(`${y}년 기록이 아직 없어요.`); return null; } let c = null; const im = h('img', { alt: `${y}년 낚시 결산`, class: 'yearimg', hidden: true }), wait = h('p.none', h('span.busy', '한 해를 되돌아보고 있어요')); let url = '';
    const file = () => new Promise((ok) => c.toBlob(ok, 'image/jpeg', .92)), can = (() => { try { return navigator.canShare && navigator.canShare({ files: [new File([new Blob(['a'])], 'a.jpg', { type: 'image/jpeg' })] }); } catch (e) { return false; } })(), share = btn('보내기', { icon: 'out', disabled: true, on: async () => { try { await navigator.share({ files: [new File([await file()], `낚시결산${y}.jpg`, { type: 'image/jpeg' })] }); } catch (e) { if (!e || e.name !== 'AbortError') FT.toast('여기서는 바로 보낼 수 없어요. 저장해서 보내 주세요.'); } } }), save = btn('사진 저장', { icon: 'down', cls: 'go', disabled: true, on: async () => FT.saveFile(`낚시결산${y}.jpg`, await file()) });
    const sh = FT.sheet({ cls: 'tall', view: { title: `${y}년 낚시 결산`, kids: [wait, im, h('p.dim.small', { style: 'margin-top:10px' }, '인스타 스토리에 딱 맞는 크기예요. 잡은 곳 이름은 넣지 않았어요.')], actions: [can && share, save] }, ongone: () => { if (url) URL.revokeObjectURL(url); url = '-'; }, onclose: FT.closeSheet });
    setTimeout(async () => { c = await FT.yearCard(y).catch((e) => { console.error(e); return null; }); if (url === '-') return; if (!c) return fill(wait, '그림을 만들지 못했어요. 창을 닫고 다시 눌러 주세요.'); url = URL.createObjectURL(await file()); im.src = url; im.hidden = false; wait.hidden = true; save.disabled = share.disabled = false; }, 60); return sh;
  };
})(window);
