/* 뼈대: 화면 오가기, 바다와 민물, 어항 위의 단추, 시작 */
(function (G) {
  'use strict';
  const FT = G.FT, h = FT.h, S = FT.store, P = FT.play, { btn, icon, fill } = FT, $ = (i) => document.getElementById(i), X = FT.screens, D = document.documentElement, B = document.body;
  let cv = $('tank'); const over = $('over'), scr = $('screen'), nav = $('nav'), PC = matchMedia('(min-width: 900px)');
  const TAB = [['tank', '바다'], ['dex', '도감'], ['play', '놀이'], ['map', '지도'], ['log', '기록'], ['me', '나'], ['more', '설정']]; let cur = '', sheet = null, open = '', tank = null, demo = null, peek = null, want = '', boot = {};
  const keep = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* 저장이 막힌 창 */ } } }; FT.keep = keep;

  /* ───── 어항에 넣을 물고기 ───── 바다와 민물을 따로 센다 */
  const phone = () => !PC.matches, fresh = (r) => FT.spOf(r).w === 'f', cap = () => S.set.max || (phone() ? 26 : 44);
  const some = (l, max) => {
    if (l.length <= max) return l;
    /* 다 못 넣으면 어종마다 가장 큰 한 마리를 먼저, 나머지는 최근 순 */
    const best = new Map(); l.forEach((r) => { const k = r.sp || r.name, b = best.get(k); if (!b || (r.len || 0) > (b.len || 0)) best.set(k, r); }); const a = [...best.values()].slice(0, max), s = new Set(a); for (const r of l) { if (a.length >= max) break; if (!s.has(r)) a.push(r); } return a;
  };
  const pick = () => { const l = S.list.filter((r) => r.show), n = cap(); return some(l.filter((r) => !fresh(r)), n).concat(some(l.filter(fresh), n)); };
  let turn = 0; const xmas = () => { const d = new Date(); return d.getMonth() === 11 && (d.getDate() === 24 || d.getDate() === 25); };
  async function stock() {
    if (!tank) return; const my = ++turn; let l;
    if (P.guest) l = P.guest.fish.map((r) => ({ key: r.id, sp: FT.sp(r.sp), len: r.len, img: null })); else if (demo) l = demo.map((s, i) => ({ key: 'demo' + i, sp: s[0], len: s[1], img: null })); else {
      const rs = pick(), wait = (p) => Promise.race([p, new Promise((r) => setTimeout(() => r(null), 6000))]), im = await Promise.all(rs.map((r) => { const p = S.cut(r); return p ? wait(p) : null; })); if (my !== turn) return; l = rs.map((r, i) => ({ key: r.id, sp: FT.spOf(r), len: r.len || FT.spOf(r).typ, img: im[i] || null }));
    }
    if (xmas() && l.length) l.reduce((a, f) => (f.len / f.sp.max > a.len / a.sp.max ? f : a)).hat = true;
    const f = l.filter((x) => x.sp.w === 'f').length, env = want || (S.set.env !== 'auto' ? S.set.env : f > l.length - f ? 'river' : 'sea'); tank.o.max = 60; if (env !== tank.env || S.set.mode !== tank.mode) tank.set({ mode: S.set.mode, env }); tank.setFish(l); FT.stocked && FT.stocked(l); return l;
  }
  FT.tankOf = () => tank; FT.isPhone = phone;
  const run = () => { if (!tank) return; const hid = document.hidden || (phone() && cur !== 'tank') || (sheet && phone()); hid ? tank.stop() : tank.start(); };
  const fitTank = () => { if (!tank) return; tank.o.pb = phone() && nav.offsetHeight ? nav.offsetHeight + 16 : 0; tank.o.dpr = phone() ? 2 : 1.5; tank.resize(); };
  /* 바다 ↔ 민물 */
  const swap = (e) => { if (!tank || tank.env === e) return; want = e; look(null); FT.snd('bloop'); tank.set({ mode: S.set.mode, env: e }); hud(); };

  /* ───── 어항 위의 단추들 ───── 칸마다 따로 그려서, 글을 쓰는 중에 화면이 바뀌어도 지워지지 않게 한다 */
  const slot = {}; ['top', 'where', 'gap', 'cheer', 'mid', 'tray', 'dock', 'back'].forEach((k) => (slot[k] = h('div.' + (k === 'gap' ? 'gap' : 'slot.s-' + k)))); over.append(...Object.values(slot));
  slot.back.append(h('button.btn.back.towall', { type: 'button', id: 'to-wall', onclick: () => { FT.clean(false); FT.wallNow ? FT.wallNow() : FT.go('more-wall'); } }, icon('screen'), h('span', '컴퓨터 배경화면으로')), h('button.btn.back', { type: 'button', id: 'to-menu', onclick: () => FT.clean(false) }, icon('close'), h('span', '메뉴 다시 보기')));
  let cheer = null, ct = 0;
  function hud() { top(); mid(); tray(); }
  function top() {
    const n = S.list.length, k = new Set(S.list.map((r) => r.sp || r.name)).size, g = P.guest, tool = (i, t, f) => h('button.ib', { type: 'button', 'aria-label': t, title: t, onclick: f }, icon(i)), all = g ? g.fish.map((r) => FT.sp(r.sp)) : demo ? demo.map((d) => d[0]) : S.list.filter((r) => r.show).map(FT.spOf), nf = all.filter((s) => s.w === 'f').length;
    fill(slot.top, h('div.plaque', h('div.name', h('h1', g && g.big ? FT.big.title()[0] : g ? `${g.name || '친구'}님 바다` : S.set.name ? `${S.set.name}의 물고기 도감` : '내 물고기 도감'), g && g.big ? h('p', FT.big.title()[1]) : g ? h('p', h('b', g.fish.length), '마리 구경 중') : S.state === 'ready' && n > 0 && h('p', h('b', k), '종 ', h('b', FT.num(n)), '마리'), S.stale && !g && h('p', '저장해 둔 기록이에요')), h('div.tools', g && btn('내 바다로', { icon: 'back', on: P.leave }), tool('full', '어항만 보기', () => FT.clean(true)), phone() && tool('me', '나', () => FT.go('me')))));
    const e = tank ? tank.env : 'sea'; fill(slot.where, h('div.where', g && g.big ? FT.big.bar() : h('div.seg.big', { role: 'group', 'aria-label': '바다와 민물' }, [['sea', '바다', all.length - nf], ['river', '민물', nf]].map(([v, t, c]) => h('button', { type: 'button', 'aria-pressed': String(e === v), onclick: () => swap(v) }, t, h('b', c)))), h('div.wr', FT.deck.mini(), FT.song && FT.song.btn())));
  }
  function mid() {
    const n = S.list.length, ro = S.state === 'ready' && !S.canWrite; fill(slot.cheer, cheer); let m = null; const busy = P.tray || P.place || P.thing;
    if (busy && !peek) m = null;
    else if (peek) m = fishCard();
    else if (P.guest) m = null;
    else if (demo) m = h('div.card.slim', h('b', '구경용 물고기예요'), h('div.row', btn('치우기', { on: () => { demo = null; keep.set('demo', '0'); stock(); hud(); } }), S.canWrite && btn('등록하기', { icon: 'camera', cls: 'go', on: () => FT.go('add') })));
    else if (S.state === 'loading') m = S.slow ? h('div.card', h('h2', '기록장을 불러오는 중이에요'), h('p', '신호가 약하면 조금 걸려요. 켜 두면 이어서 불러와요.')) : null;
    else if (S.state === 'none') m = h('div.card', h('h2', '여기서는 기록을 불러올 수 없어요'), h('p', G.claude ? 'Claude 앱이나 claude.ai에 로그인해서 열면 내 어항이 나와요.' : '이 창에서는 저장이 막혀 있어요. 시크릿 창이 아닌 곳에서 열어 주세요.'), h('div.row', btn('도감 구경하기', { icon: 'dex', on: () => FT.go('dex') }), btn('물고기 풀어 보기', { on: show })));
    else if (S.state === 'error') m = h('div.card', h('h2', '기록장에 연결하지 못했어요'), h('p', '인터넷을 확인한 뒤 다시 열어 주세요. 저장한 기록은 그대로 있어요.'), h('div.row', btn('다시 연결', { cls: 'go', on: () => location.reload() })));
    else if (!n) m = ro ? h('div.card.slim', h('b', '아직 빈 바다예요')) : h('div.card.slim', h('b', '아직 빈 바다예요'), h('div.row', btn('구경용 풀기', { on: show }), btn('등록', { icon: 'camera', cls: 'go', on: () => FT.go('add') })));
    if (!m && !busy && S.lost && S.state === 'ready') m = h('div.card', h('p', '연결이 끊겨서 새 기록이 안 보일 수 있어요.'), h('div.row', btn('다시 연결', { on: () => location.reload() })));
    const vw = FT.deck.view; if (vw === 'sky') m = FT.deck.bar(); else if (!m && !busy && vw === 'deck' && tip2) m = h('p.hint', { role: 'status' }, icon('hand'), h('span', '물을 누르면 그 자리로 풍덩 들어가요')); else if (!m && !busy && tip) m = h('p.hint', { role: 'status' }, icon('hand'), h('span', phone() ? '끌면 사방을 둘러보고, 바닥을 누르면 그쪽으로 가요' : '끌면 사방을 둘러보고, 바닥을 누르면 그쪽으로 가요. 방향키로도 움직여요'));
    fill(slot.mid, m);
  }
  /* 물고기를 누르면 나오는 카드: 버릇, 따라가기, 회 뜨기 */
  function fishCard() {
    const r = S.byId.get(peek), f = tank && tank.fish.find((q) => q.key === peek), s = f ? f.sp : r ? FT.spOf(r) : null; if (!s) return null; if (P.guest && P.guest.big) { const c = FT.big.card(peek, f, () => look(null)); if (c) return c; } const H = FT.habit(s.id), own = r && !demo && !P.guest, tags = own ? [r.len != null && FT.cm(r.len), r.at && FT.dayText(r.at), r.place] : [f && f.d && FT.cm(Math.round(f.d.len)), P.guest ? `${P.guest.name || '친구'}님 물고기` : '구경용'];
    return h('div.peek', h('div.row', own ? FT.thumb(r, 92, 60) : h('div.th', { style: 'width:92px;height:60px' }, FT.art(s, 92, 60, { now: true })), h('div.grow', h('h2', own ? FT.nameOf(r) : s.ko), h('p', tags.filter(Boolean).join(' · ') || '기록 보기')), h('button.ib', { type: 'button', 'aria-label': '닫기', onclick: () => look(null) }, icon('close'))), FT.bond && !P.guest && FT.bond.row(peek), H && H.say && h('p.say', H.n && h('b', H.n), ' ', H.say),
      h('div.row.acts2', f && !f.hid && FT.bond && !P.guest && btn('밥 주기', { icon: 'food', cls: 'go', on: () => handOut(f) }), f && !f.hid && btn('따라가기', { icon: 'follow', on: () => { if (!tank.follow(peek)) FT.toast('지금은 숨어 있어요.'); else FT.toast('따라가는 중이에요. 바닥을 누르면 멈춰요.', { ms: 2600 }); } }), btn(own ? '자세히' : '도감', { icon: own ? 'log' : 'dex', on: () => FT.go(own ? 'c-' + r.id : 'sp-' + s.id) }), own && S.canWrite && FT.plate && btn('회 뜨기', { icon: 'plate', on: () => FT.plate.ask(r) })));
  }
  /* 이 물고기가 좋아하는 미끼를 바로 앞에 놓아 준다 */
  function handOut(f) { const b = (FT.bestBaits(f.sp.id, 1)[0] || [])[0]; if (!b || f.hid) return; if (tank.abv && tank.abv.on) { FT.toast('물속으로 들어가면 밥을 줄 수 있어요.'); return; } if (f.full > .9) { tank.life.emote(f, 'full', '배불러'); return; } const n = f.nose(), d = f.fwd(); tank.life.feed(b.id, n[0] + d[0] * .35, n[1] + .25, n[2] + d[2] * .35, 2, { to: f.key }); f.sm = 0; f.full = Math.min(f.full, .5); if (f.fear) f.fear = 0; FT.snd('plop'); FT.buzz(12); }
  function tray(soft) {
    const a = document.activeElement, typing = a && slot.tray.contains(a) && /^(INPUT|TEXTAREA)$/.test(a.tagName) && a.type !== 'range'; if (soft && typing) return; const id = a && a.matches && a.matches(':focus-visible') && (slot.dock.contains(a) || slot.tray.contains(a)) ? a.id : '', p = tank && tank.d3 ? P.panel() : null;
    fill(slot.tray, p); fill(slot.dock, tank && tank.d3 && !P.place ? P.dock() : null); B.classList.toggle('traying', !!p); if (id && $(id)) $(id).focus();
  }
  const show = () => { const L = [['chamdom', 48], ['gamseong', 41], ['ureok', 29], ['gwangeo', 52], ['doldom', 38], ['bangeo', 76], ['muneo', 60], ['nongeo', 66], ['jwichi', 22], ['bollak', 21], ['ingeo', 48], ['bass', 42], ['ssogari', 38], ['megi', 55], ['bungeo', 27]].map(([i, n]) => [FT.sp(i), n]).filter((q) => q[0]); for (let i = 0; i < 9; i++) L.push([FT.sp('jeongaengi'), 20 + i]); for (let i = 0; i < 6; i++) L.push([FT.sp('pirami'), 10 + i]); demo = L.filter((q) => q[0]); keep.set('demo', '1'); stock(); hud(); };
  FT.demo = show;
  const look = (id) => { peek = id; if (tank) { tank.sel = id; if (!id) tank.fol = null; } if (id && P.thing) { P.thing = null; tray(); } mid(); }; FT.look = look;
  let still = 0; const awake = () => { B.classList.remove('idle'); clearTimeout(still); if (B.classList.contains('clean')) still = setTimeout(() => B.classList.add('idle'), 3600); }; ['pointermove', 'pointerdown', 'keydown'].forEach((k) => addEventListener(k, awake, { passive: true })); addEventListener('keydown', (e) => { if (e.key === 'Escape' && B.classList.contains('clean') && !document.fullscreenElement) FT.clean(false); });
  FT.clean = (on) => { if (on) { FT.go('tank'); look(null); P.close(); } B.classList.toggle('clean', on); awake(); fitTank(); if (on) FT.toast('끌면 둘러보고, 바닥을 누르면 그쪽으로 가요.', { ms: 2600 }); if (on && D.requestFullscreen) D.requestFullscreen().catch(() => {}); else if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {}); };
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && B.classList.contains('clean') && !phone()) FT.clean(false); });
  /* 처음 한 번만 나오는 안내: 두어 번 만져 보면 사라진다 */
  let tip = !keep.get('fish-tip'), tip2 = !keep.get('deck-tip'), did = 0; FT.deck.on = (v) => { if (v === 'under' && tip2) { tip2 = false; keep.set('deck-tip', '1'); } }; const learn = () => { if (tip && ++did > 2) { tip = false; keep.set('fish-tip', '1'); mid(); } };

  /* 새로 온 물고기 축하 */
  FT.landed = function (rec, before, more) {
    const list = before.concat(rec, more || []), s = FT.sp(rec.sp), old = before.filter((r) => (rec.sp ? r.sp === rec.sp : r.name === rec.name)), top0 = old.reduce((a, r) => Math.max(a, r.len || 0), 0), was = new Set(FT.badges(before).filter((b) => b.got).map((b) => b.id)), won = FT.badges(list).filter((b) => b.got && !was.has(b.id)); demo = null; P.guest = null; P.close();
    const t = more && more.length ? [`${more.length + 1}마리 한꺼번에 등록!`, FT.mine(list).size > FT.mine(before).size ? `도감이 ${FT.mine(list).size}종으로 늘었어요` : `이제 모두 ${list.length}마리예요`] : !old.length ? [s ? `새로운 물고기, ${s.ko}!` : `${FT.nameOf(rec)} 등록!`, s ? `도감 ${FT.mine(list).size}번째 칸을 채웠어요` : '어항에 들어갔어요'] : rec.len && rec.len > top0 && top0 ? ['내 최고 기록!', `${FT.nameOf(rec)} ${FT.cm(rec.len)}, 전보다 ${FT.cm(rec.len - top0)} 커요`] : [`${FT.nameOf(rec)} 등록!`, `이제 ${old.length + 1}마리째예요`];
    const age = s && !(more && more.length) && FT.ageOf(s.id, rec.len); const card = h('div.cheer', { role: 'status' }, h('h2', t[0]), h('p', t[1]), age && h('p', `길이로 보면 ${age.text}`), won.slice(0, 3).map((b) => h('span.tag.hot', icon('medal'), `업적: ${b.name}`)), rec.show && h('div.row', btn('자랑 사진 만들기', { icon: 'brag', on: () => { cheer = null; mid(); P.shoot(rec); } }))), up = (ms) => { clearTimeout(ct); ct = setTimeout(() => { cheer = card; mid(); ct = setTimeout(() => { cheer = null; mid(); }, 9000); }, ms); }; cheer = null; peek = null; FT.go('tank', true);
    const go = async () => { for (const r of [rec].concat(more || [])) if (!S.byId.has(r.id)) { S.byId.set(r.id, r); S.list = [r].concat(S.list); } if (rec.show) want = FT.spOf(rec).w === 'f' ? 'river' : 'sea'; await stock(); if (rec.show) { tank.splash(rec.id); FT.snd('splash'); up(1700); (more || []).filter((r) => r.show && FT.spOf(r).w === FT.spOf(rec).w).slice(0, 7).forEach((r, i) => setTimeout(() => { tank.splash(r.id, i + 1); FT.snd('splash'); }, 500 + i * 380)); } else up(0); }; up(6000); go(); hud();
  };

  /* 다른 기기에서 넣은 물고기가 지금 도착했다: 이 화면에서도 풍덩 */
  async function came(l) {
    const go = l.filter((r) => r.show), n = l.length, a = l[0]; if (go.length && !P.guest && !P.tray && !(FT.rod && FT.rod.on)) { demo = null; want = FT.spOf(go[0]).w === 'f' ? 'river' : 'sea'; } await stock(); hud(); FT.toast(n > 1 ? `다른 기기에서 ${FT.nameOf(a)} 말고도 ${n - 1}마리가 더 들어왔어요.` : `다른 기기에서 ${J(FT.nameOf(a))} 들어왔어요.`, { ms: 5000 });
    if (tank && cur === 'tank' && !sheet && n < 21) go.filter((r) => (FT.spOf(r).w === 'f') === (tank.env === 'river')).slice(0, 6).forEach((r, i) => setTimeout(() => { tank.splash(r.id, i); FT.snd('splash'); }, 200 + i * 520));
  }
  const J = (w) => w + FT.josa(w, '이', '가');

  /* ───── 오가기 ───── */
  FT.go = (to, swp) => { const t = '#' + to; if (location.hash === t) return route(); if (swp) location.replace(t); else location.hash = t; };
  FT.closeSheet = () => { sheet = null; open = ''; run(); const at = cur === 'more' && X.more.sec ? 'more-' + X.more.sec : cur; if (location.hash !== '#' + at) location.replace('#' + (at || 'tank')); };
  const SHEET = [[/^sp-([\w-]+)$/, (m) => FT.openSp(m[1])], [/^c-([\w-]+)$/, (m) => FT.openRec(m[1])], [/^ink-([\w-]+)$/, (m) => FT.openInk(m[1])], [/^edit-([\w-]+)$/, (m) => FT.openAdd({ edit: m[1] })], [/^add(?:-([\w]+))?$/, (m) => FT.openAdd({ sp: m[1] })], [/^many$/, () => FT.openBulk()], [/^ask$/, () => FT.openAsk()], [/^year-(\d{4})$/, (m) => FT.openYear(m[1])]];
  function tab(k) {
    if (cur === k) return; if (cur && X[cur]) X[cur].hide(); cur = k; const on = k !== 'tank'; scr.hidden = !on; B.classList.toggle('open', on); if (on) { B.classList.remove('clean'); fill(scr); scr.scrollTop = 0; X[k].show(scr); } menu(); hud(); run(); document.title = on ? `${TAB.find((t) => t[0] === k)[1]} · 내 물고기 도감` : '내 물고기 도감';
  }
  let waitRec = '';
  async function route() {
    const k = decodeURIComponent(location.hash.slice(1)); if (FT.rod && FT.rod.on) FT.rod.quit(true); if (TAB.some((t) => t[0] === k)) { if (sheet) { const s = sheet; sheet = null; open = ''; s.close(true); } waitRec = ''; tab(k); if (k === 'more') X.more.only(''); return run(); }
    const mm = /^more-(\w+)$/.exec(k); if (mm) { if (sheet) { const s = sheet; sheet = null; open = ''; s.close(true); } waitRec = ''; tab('more'); X.more.only(mm[1]); return run(); }
    const hit = SHEET.map(([re, f]) => [re.exec(k), f]).find((x) => x[0]); if (!cur) tab('tank'); if (!hit) return FT.go('tank', true); if (open === k && sheet) return;
    /* 기록이 아직 안 왔는데 기록 주소로 들어왔으면 올 때까지 기다린다 */
    if (/^(c|ink|edit)-/.test(k) && !S.byId.has(hit[0][1])) { if (S.state === 'loading') { waitRec = k; return; } if (sheet) { const s = sheet; sheet = null; s.close(true); } FT.toast('지워졌거나 없는 기록이에요.'); open = ''; return location.replace('#' + cur); }
    if (/^sp-/.test(k) && S.state === 'loading' && !S.slow) { waitRec = k; return; }
    if (sheet) { const s = sheet; sheet = null; s.close(true); } open = k; const s = await hit[1](hit[0]); if (open !== k) { if (s) s.close(true); return; } if (!s) { open = ''; return location.replace('#' + cur); } sheet = s; run();
  }
  function menu() { fill(nav, h('div.brand', { 'aria-hidden': 'true' }, FT.art(FT.sp('chamdom'), 72, 42, { now: true })), TAB.slice(0, 2).map(link), h('button.bob', { type: 'button', id: 'nav-add', onclick: () => FT.go('add') }, h('i', { 'aria-hidden': 'true' }, icon('camera')), '등록'), TAB.slice(2, 6).map(link)); const b = nav.querySelector('.bob'); b.style.visibility = S.state === 'ready' && !S.canWrite ? 'hidden' : ''; }
  const link = ([k, n]) => h('a' + (k === 'me' ? '.last' : k === 'log' ? '.pco' : ''), { href: '#' + k, id: 'nav-' + k, 'aria-current': cur === k || (k === 'me' && cur === 'more') ? 'page' : null }, icon(k === 'play' ? 'game' : k), n);

  /* ───── 시작 ───── */
  const drop = (fl) => { const f = [...(fl || [])].filter((x) => /^image\//.test(x.type)); if (!f.length || !S.canWrite || FT.adding()) return; FT.preset = f.length > 1 ? { files: f } : { file: f[0] }; FT.go(f.length > 1 ? 'many' : 'add'); };
  function start(st) {
    boot = st || {}; tank = new FT.Tank(cv, { dpr: phone() ? 2 : 1.5, pb: 0, max: 60 }); cv = tank.cv; tank.on = tank.on || {}; tank.panes = () => [...document.querySelectorAll('#over .card, #over .peek, #over .tray, #over .dock, #over .hint, #nav')].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }).filter((r) => r[2] - r[0] > 40 && r[1] > innerHeight * .3).sort((a, b) => b[1] - a[1]);
    if (tank.d3) {
      tank.on.load = (p) => FT.open && FT.open.load(p); tank.on.ready = () => FT.open && FT.open.use(tank, cur === 'tank' && !sheet && !boot.tab); tank.on.env = (e) => { want = e; top(); }; tank.on.zone = () => FT.deck.paint(); tank.on.pick = (f) => { FT.snd('bloop'); FT.buzz(8); learn(); look(f.key); }; tank.on.eat = P.ate; tank.on.hold = () => learn(); const again = () => { if (P.tray || P.place || P.thing) peek = null; mid(); tray(); }; P.use(tank, again); if (FT.bond) { FT.bond.use(tank); FT.bond.on = (id) => { if (id === peek) mid(); }; } FT.deck.use(tank, () => { if (FT.deck.view !== 'under') { peek = null; tank.sel = null; } top(); again(); }); P.onguest = () => { want = ''; peek = null; stock().then(() => { if (P.guest) { const l = P.guest.fish; want = l.filter((r) => FT.sp(r.sp).w === 'f').length > l.length / 2 ? 'river' : 'sea'; tank.set({ mode: S.set.mode, env: want }); } P.lay(); hud(); }); };
      const t0 = tank.on.tap; tank.on.tap = (x, y) => { learn(); if (t0 && t0(x, y)) { if (peek) look(null); return true; } if (peek) { look(null); return !tank.fol; } return false; };
    } else { flat(); if (FT.open) FT.open.use(null); }
    menu(); fitTank(); hud(); stock(); route(); run();
    addEventListener('hashchange', route); addEventListener('resize', () => { fitTank(); }); PC.addEventListener('change', () => { menu(); fitTank(); hud(); run(); stock(); }); document.addEventListener('visibilitychange', run); new ResizeObserver(fitTank).observe(cv);
    let was = '', seen = '', met = false, shown = 0; S.on((w) => {
      if (w === 'sync') return; if (w === 'data') { const nw = met && S.last ? S.list.filter((r) => !S.last.has(r.id) && !S.mine.has(r.id)) : []; met = true; if (nw.length) return came(nw); }
      const m = S.state + S.canWrite; if (m !== seen) { seen = m; menu(); } if ((S.state !== 'loading' || S.slow) && waitRec) { waitRec = ''; route(); } if (w === 'things') { P.lay(); return tray(true); } if (w === 'data' || w === 'set') stock(); if (w === 'data' && !shown) { shown = 1; if (!S.list.length && S.state === 'ready' && !demo && !P.guest && keep.get('demo') === '1') show(); }
      const key = [S.state, S.slow, S.stale, S.lost, S.canWrite, S.list.length, S.set.name, peek && !S.byId.has(peek)].join(); if (peek && !demo && !P.guest && !S.byId.has(peek)) { peek = null; tank.sel = null; } if (key !== was || w === 'data') { was = key; top(); mid(); tray(true); }
    });
    S.connect(); G.addEventListener('dragover', (e) => e.preventDefault()); G.addEventListener('drop', (e) => { e.preventDefault(); drop(e.dataTransfer.files); });
    G.addEventListener('paste', (e) => { if (/^(INPUT|TEXTAREA)$/.test((e.target || {}).tagName || '')) return; drop(e.clipboardData && e.clipboardData.files); }); if (FT.deskBoot) FT.deskBoot();
  }
  /* 3D가 안 되는 기기의 그림 어항: 누르면 물고기 카드나 먹이 */
  function flat() {
    let dn = null; cv.addEventListener('pointerdown', (e) => (dn = [e.clientX, e.clientY])); cv.addEventListener('pointerup', (e) => { if (!dn || Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) > 12) return; dn = null; const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * tank.W / r.width, y = (e.clientY - r.top) * tank.H / r.height, f = tank.hit(x, y); if (f && !B.classList.contains('clean')) return look(f.key); if (peek) return look(null); tank.feed(x, y); });
  }
  const C = G.claude, hot = C && C.hot; if (hot && hot.snapshot) hot.snapshot(() => ({ tab: cur })); if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
})(window);
