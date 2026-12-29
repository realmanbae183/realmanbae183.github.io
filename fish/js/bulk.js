/* 여러 마리 한꺼번에 등록: 사진을 여러 장 고르고 어종과 크기만 적는다. AI를 쓰지 않는다 */
(function (G) {
  'use strict';
  const FT = G.FT, h = FT.h, S = FT.store, btn = FT.btn, icon = FT.icon, fill = FT.fill;
  let B = null, sheet = null, E = null, busy = false, seq = 0, line = Promise.resolve();
  const MAX = 60, isPic = (f) => /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic)$/i.test(f.name || '');
  const row = (o) => Object.assign({ k: 'r' + ++seq, id: S.newId(), pic: null, sp: '', name: '', len: null, at: '', atBy: '', place: '', la: null, lo: null, memo: '', free: false, more: false, wait: null }, o);
  const who = (r) => (r.sp ? FT.sp(r.sp).ko : r.name), needs = (r) => (!(r.sp || r.name) ? 'who' : !(r.len > 0) ? 'len' : ''), ready = (r) => !needs(r);

  /* 크기를 어림으로 고르는 단추: 그 어종의 흔한 크기에서 */
  const near = (v) => (v < 10 ? Math.round(v * 2) / 2 : v < 40 ? Math.round(v) : Math.round(v / 5) * 5);
  const sizes = (s) => [['작은 편', near(s.typ * .7)], ['보통', near(s.typ)], ['큰 편', near(Math.min(s.max, (s.typ + s.big) / 2))]].filter((x, i, l) => x[1] > 0 && !l.slice(0, i).some((y) => y[1] === x[1]));
  /* 자주 쓰는 어종: 지금 적고 있는 것, 내가 많이 잡은 것, 흔한 것 */
  function often(r) { const n = new Map(), add = (id, w) => { if (id && FT.sp(id)) n.set(id, (n.get(id) || 0) + w); }; B.rows.forEach((x) => x !== r && add(x.sp, 100)); S.list.forEach((x) => add(x.sp, 1)); ['ureok', 'gwangeo', 'gamseong', 'godeungeo', 'jeongaengi', 'chamdom', 'nongeo', 'bungeo'].forEach((x) => add(x, .1)); return [...n].sort((a, b) => b[1] - a[1]).slice(0, 7).map((x) => FT.sp(x[0])); }

  /* ───── 사진 받기: 한 장씩 차례로 줄여서 담는다 ───── */
  function take(files) {
    const l = [...files].filter(isPic), room = MAX - B.rows.length; if (!l.length) return FT.toast('사진 파일이 없어요.', { bad: true }); if (l.length > room) FT.toast(`한 번에 ${MAX}마리까지 적을 수 있어요. 앞에서부터 ${Math.max(0, room)}장만 담았어요.`);
    B.rows = B.rows.filter((r) => r.pic || r.sp || r.name || r.len || r.memo); const more = l.slice(0, Math.max(0, room)).map((f) => { const r = row({ pic: { st: 'load', blob: null, th: null, up: '' } }); r.wait = line = line.then(() => read(r, f)); return r; }); B.rows.push(...more); draw(); return more;
  }
  async function read(r, f) {
    try {
      const { c, ex, blob } = await FT.readPhoto(f), k = 176, t = FT.canvas(k, k), m = Math.min(c.width, c.height), g = t.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, (c.width - m) / 2, (c.height - m) / 2, m, m, 0, 0, k, k); Object.assign(r.pic, { blob, th: t, st: 'ok' }); if (FT.eye && !r.sp && !r.name) { const z = Math.min(1, 760 / Math.max(c.width, c.height)), s = FT.canvas(Math.round(c.width * z), Math.round(c.height * z)); s.getContext('2d').drawImage(c, 0, 0, s.width, s.height); peek(r, s, ex); } c.width = c.height = 0;
      if (ex.at && r.atBy !== 'me') { r.at = ex.at; r.atBy = 'exif'; } if (ex.la && !r.place) { const p = await FT.nearPlace(ex.la, ex.lo).catch(() => null); if (p && !r.place) Object.assign(r, { place: p.name, la: p.la, lo: p.lo }); }
    } catch (e) { r.pic.st = 'bad'; }
    r.wait = null; if (r.ui) { r.ui.pic(); r.ui.note(); r.ui.more(); }
  }
  /* 사진에서 닮은 어종 셋을 골라 둔다. 이 기기 안에서만 하고, 정하는 건 사람이 누른다 */
  let eyes = Promise.resolve(); const peek = (r, c, ex) => { eyes = eyes.then(async () => { try { if (r.sp || r.name || !B.rows.includes(r)) return; const m = await FT.cutMask(c, {}), q = m && m.part >= .004 && FT.cutPose(m.c, { head: '', flat: false }); if (!q) return; const a = ex.la != null && FT.areaNear ? FT.areaNear(ex.la, ex.lo) : null, w = a ? (a.sea === 'F' ? 'f' : 's') : FT.tankOf && FT.tankOf() && FT.tankOf().env === 'river' ? 'f' : 's'; r.eyes = await FT.eye.look(q, { w, la: ex.la, lo: ex.lo, at: ex.at }); if (r.ui) r.ui.note(); await new Promise((k) => setTimeout(k, 30)); } catch (e) { /* 못 알아봐도 직접 적으면 된다 */ } finally { c.width = c.height = 0; } }); };
  const choose = () => { const i = h('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp', multiple: true, hidden: true, id: 'bk-file' }); i.addEventListener('change', () => { if (i.files.length) take(i.files); i.remove(); }); document.body.append(i); i.click(); };

  /* ───── 어종 칸: 몇 글자만 쳐도 아래에 뜬다 ───── */
  function whoBox(r, after) {
    const art = h('span.bkart'), q = h('input', { type: 'text', value: who(r), placeholder: '어종 (두 글자만 쳐도 떠요)', maxlength: 30, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'next', 'aria-label': '어종', role: 'combobox', 'aria-expanded': 'false', id: 'bk-who-' + r.k }), sug = h('div.bksug'); let l = [], at = 0, open = false;
    const show = () => fill(art, r.sp ? FT.art(FT.sp(r.sp), 58, 34, { now: true }) : null), shut = () => { open = false; q.setAttribute('aria-expanded', 'false'); fill(sug); };
    const pick = (s, name) => { r.sp = s ? s.id : ''; r.name = s ? '' : name; q.value = who(r); shut(); show(); after(true); };
    const hold = (b) => { b.addEventListener('pointerdown', (e) => e.preventDefault()); return b; };
    const list = () => {
      open = true; q.setAttribute('aria-expanded', 'true'); const t = q.value.trim(); if (!t || t === who(r)) { l = often(r); at = -1; return fill(sug, h('div.bkquick', l.map((s) => hold(h('button.chip', { type: 'button', onclick: () => pick(s) }, s.ko))))); }
      l = FT.search(t).slice(0, 5); at = 0; const own = !l.some((s) => FT.match(s, t) >= 4.5); fill(sug, h('div.sug', l.map((s, i) => hold(h('button.bkhit' + (i === at ? '.on' : ''), { type: 'button', onclick: () => pick(s) }, FT.art(s, 58, 34, { now: true }), h('span.grow', s.ko, h('small', s.al.length ? s.al.slice(0, 2).join(', ') : s.w === 'f' ? '민물' : '바다'))))), own && hold(h('button', { type: 'button', onclick: () => pick(null, t) }, `‘${t}’ 그대로 쓰기`, h('small', '도감에 없는 이름이에요')))));
    };
    const mark = () => sug.querySelectorAll('.bkhit').forEach((b, i) => b.classList.toggle('on', i === at));
    q.addEventListener('focus', () => { q.select(); list(); }); q.addEventListener('input', () => { if (r.sp || r.name) { r.sp = r.name = ''; show(); after(); } list(); });
    q.addEventListener('blur', () => { const t = q.value.trim(); if (t && !r.sp && !r.name) { const s = FT.species.find((x) => x.ko === t || x.al.includes(t)); if (s) { r.sp = s.id; q.value = s.ko; show(); } after(); } setTimeout(() => { if (document.activeElement !== q) shut(); }, 120); });
    q.addEventListener('keydown', (e) => { if (e.isComposing || e.keyCode === 229) return; if (e.key === 'Enter') { e.preventDefault(); const t = q.value.trim(); if (t && t !== who(r) && l[at]) pick(l[at]); else if (who(r)) after(true); } else if (/^Arrow(Up|Down)$/.test(e.key) && open && at >= 0) { e.preventDefault(); at = Math.max(0, Math.min(l.length - 1, at + (e.key === 'ArrowDown' ? 1 : -1))); mark(); } else if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); shut(); } });
    show(); return { el: h('div.bkwho', art, q, sug), q, pick };
  }
  /* 잡은 곳 칸 (선택) */
  function placeBox(o, id, ph) {
    const p = h('input', { type: 'text', value: o.place, id, placeholder: ph || '예: 영흥도 선착장', maxlength: 60, autocomplete: 'off' }), sug = h('div'); let n = 0;
    const hint = async () => { const my = ++n, l = await FT.placeHints(p.value.trim()).catch(() => []); if (my !== n || document.activeElement !== p) return; fill(sug, l.length > 0 && h('div.sug', l.slice(0, 4).map((x) => { const b = h('button', { type: 'button', onclick: () => { Object.assign(o, { place: x.name, la: x.la, lo: x.lo }); p.value = x.name; n++; fill(sug); } }, x.name, x.sub && h('small', x.sub)); b.addEventListener('pointerdown', (e) => e.preventDefault()); return b; }))); };
    p.addEventListener('input', () => { Object.assign(o, { place: p.value.trim(), la: null, lo: null }); hint(); }); p.addEventListener('focus', hint); p.addEventListener('blur', () => { n++; setTimeout(() => fill(sug), 120); }); return [p, sug];
  }

  /* ───── 한 마리 ───── */
  function item(r) {
    if (r.el) return r.el; const ui = (r.ui = {}), pic = h('button.bkpic', { type: 'button' }), len = h('input', { type: 'number', inputmode: 'decimal', min: .5, max: 2000, step: .1, value: r.len == null ? '' : r.len, 'aria-label': '크기 (cm)', placeholder: '크기', enterkeyhint: 'next', id: 'bk-len-' + r.k }), quick = h('div.bksize'), note = h('div'), more = h('div');
    const next = () => { const l = B.rows, n = l.slice(l.indexOf(r) + 1).concat(l).find((x) => x !== r && needs(x)); if (n) focus(n); else len.blur(); };
    const w = whoBox(r, (go) => { ui.size(); ui.note(); foot(); if (go) { if (!(r.len > 0)) len.focus(); else next(); } });
    ui.pic = () => { const p = r.pic; pic.disabled = !p || p.st !== 'ok'; pic.setAttribute('aria-label', p && p.st === 'ok' ? '사진 크게 보기' : '사진 없음'); fill(pic, !p ? icon('camera') : p.st === 'load' ? h('span.busy') : p.st === 'bad' ? icon('warn') : p.th && copy(p.th)); };
    ui.size = () => { const s = FT.sp(r.sp); fill(quick, s && !(r.len > 0) && sizes(s).map(([t, v]) => h('button.chip', { type: 'button', onclick: () => { r.len = v; len.value = v; ui.size(); ui.note(); foot(); next(); } }, t + ' ', h('b', String(v))))); len.placeholder = s ? `보통 ${s.typ}` : '크기'; };
    ui.note = () => { if (r.eyes && !r.sp && !r.name) r.eye = (r.len > 0 ? FT.eye.size(r.eyes, r.len) : r.eyes).slice(0, 3).map((x) => x.sp); const s = FT.sp(r.sp), l = s && r.len > 0 ? FT.checkRule(s, (r.at || B.all.at || FT.nowLocal()).slice(0, 10), r.len) : []; fill(note, !r.sp && !r.name && r.eye && r.eye.length > 0 && h('div.bkquick', { style: 'margin-top:6px;align-items:center' }, h('span.dim.small', '닮은 어종'), r.eye.map((id) => h('button.chip', { type: 'button', onclick: () => w.pick(FT.sp(id)) }, FT.sp(id).ko))), r.pic && r.pic.st === 'bad' && h('p.bksay', '이 사진은 열 수 없어요. 사진 없이 적을 수는 있어요.'), r.miss && needs(r) && h('p.bksay.no', needs(r) === 'who' ? (w.q.value.trim() ? '목록에서 어종을 골라 주세요.' : '어종을 적어 주세요.') : '크기를 적어 주세요.'), l.slice(0, 1).map((x) => h('p.bksay', x.t))); r.el.classList.toggle('ok', ready(r)); };
    ui.more = () => { if (!r.more) return fill(more); const t = h('input', { type: 'datetime-local', value: r.at || B.all.at || '', max: FT.nowLocal(new Date(Date.now() + 864e5)), id: 'bk-at-' + r.k }), me = h('textarea', { maxlength: 600, id: 'bk-me-' + r.k, placeholder: '미끼, 물때, 같이 간 친구' }), f = h('input', { type: 'checkbox', checked: r.free }); me.value = r.memo; t.addEventListener('change', () => { r.at = t.value.slice(0, 16); r.atBy = 'me'; ui.note(); }); me.addEventListener('input', () => (r.memo = me.value)); f.addEventListener('change', () => (r.free = f.checked)); fill(more, h('div.bkmore', h('label.field', { htmlFor: 'bk-pl-' + r.k }, h('span.lb', '어디서')), placeBox(r, 'bk-pl-' + r.k, B.all.place), h('label.field', { htmlFor: t.id }, h('span.lb', '언제')), t, h('label.field', { htmlFor: me.id }, h('span.lb', '메모')), me, h('label.row.sw', h('span.grow', '놓아줬어요'), f))); };
    len.addEventListener('input', () => { const v = parseFloat(len.value); r.len = v > 0 && v <= 2000 ? v : null; ui.size(); ui.note(); foot(); }); len.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); next(); } });
    pic.addEventListener('click', () => { const u = URL.createObjectURL(r.pic.blob); sheet.push({ title: who(r) || '사진', kids: h('img.bkbig', { src: u, alt: '고른 사진' }), onpop: () => URL.revokeObjectURL(u) }); });
    const mb = btn('더 적기', { icon: 'edit', cls: 'bare', on: () => { r.more = !r.more; mb.setAttribute('aria-expanded', r.more); ui.more(); } }), dup = btn('한 마리 더', { icon: 'plus', cls: 'bare', on: () => { if (B.rows.length >= MAX) return FT.toast(`한 번에 ${MAX}마리까지예요.`); const n = row({ pic: r.pic, sp: r.sp, name: r.name, at: r.at, atBy: r.atBy, place: r.place, la: r.la, lo: r.lo, wait: r.wait }); B.rows.splice(B.rows.indexOf(r) + 1, 0, n); draw(); focus(n); } }), out = h('button.ib.bkout', { type: 'button', 'aria-label': '이 줄 빼기', onclick: () => { const i = B.rows.indexOf(r); B.rows.splice(i, 1); draw(); FT.toast('한 마리 뺐어요.', { act: '되돌리기', on: () => { if (!B) return; B.rows.splice(i, 0, r); draw(); } }); } }, icon('close'));
    r.el = h('li.bk', pic, h('div.bkin', h('div.bktop', w.el, h('div.bklen', h('div.unit', len, h('span', 'cm')), quick), out), note, h('div.bkact', mb, dup), more)); ui.who = w.q; ui.len = len; ui.pic(); ui.size(); ui.note(); ui.more(); return r.el;
  }
  const copy = (c) => { const o = h('canvas', { width: c.width, height: c.height }); o.getContext('2d').drawImage(c, 0, 0); return o; };
  const focus = (r) => { const i = needs(r) === 'len' ? r.ui.len : r.ui.who; r.el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); i.focus({ preventScroll: true }); };

  /* ───── 전체 ───── */
  function foot() { if (!E || busy) return; const n = B.rows.length, k = B.rows.filter(ready).length; E.save.querySelector('span').textContent = !n ? '어항에 풍덩' : k === n ? `${n}마리 어항에 풍덩` : `어항에 풍덩 (${k}/${n})`; E.save.disabled = !n; }
  /* 어항에 넣을 모습: 모두 한꺼번에 */
  function looks() { const on = B.rows.some((r) => r.pic); E.look.hidden = !on; if (!on) return; fill(E.look, h('span.grow', '어항 속 모습'), h('div.seg', { role: 'group', 'aria-label': '어항 속 모습' }, [['draw', '모형'], ['photo', '내 사진']].map(([k, t]) => { const b = h('button', { type: 'button', id: 'bk-look-' + k, onclick: () => { B.look = k; FT.looking.put(k); looks(); } }, t); b.setAttribute('aria-pressed', String((B.look || 'draw') === k)); return b; }))); }
  function draw() {
    if (!E) return; const n = B.rows.length; E.top.hidden = !n; looks(); fill(E.list, B.rows.map(item)); E.list.hidden = !n;
    fill(E.none, !n && h('div.drop', h('div.bkfan', { 'aria-hidden': 'true' }, ['chamdom', 'gwangeo', 'godeungeo'].map((x) => FT.art(FT.sp(x), 104, 58, { now: true }))), h('p', '사진을 여러 장 고르면 한 줄에 한 마리씩 떠요. 어종이랑 크기만 적으면 끝이에요.'), h('div.row.wrap', { style: 'justify-content:center' }, btn('사진 여러 장 고르기', { icon: 'album', cls: 'go', id: 'bk-pick', on: choose }), btn('사진 없이 적기', { id: 'bk-blank', on: () => { B.rows.push(row()); draw(); focus(B.rows[B.rows.length - 1]); } }))));
    fill(E.add, n > 0 && n < MAX && [btn('사진 더 넣기', { icon: 'album', on: choose }), btn('사진 없이 한 마리 더', { icon: 'plus', on: () => { const r = row(); B.rows.push(r); draw(); focus(r); } })]); foot();
  }
  async function save(only, noPic) {
    if (busy || !B.rows.length) return; if (!S.canWrite) return FT.toast('이 어항은 보기만 할 수 있어요.', { bad: true }); if (S.state !== 'ready') return FT.toast('아직 기록장에 연결하고 있어요. 잠시 뒤에 다시 눌러 주세요.');
    const ok = B.rows.filter(ready), no = B.rows.filter((r) => !ready(r)); if (!ok.length || (no.length && !only)) { no.forEach((r) => { r.miss = true; r.ui.note(); }); focus(no[0]); return FT.toast(ok.length ? `${no.length}마리가 아직 비어 있어요.` : '어종과 크기를 적어 주세요.', ok.length ? { act: `적은 ${ok.length}마리만 넣기`, on: () => save(true, noPic), ms: 8000 } : {}); }
    busy = true; let up = false; const t = E.save.querySelector('span'), before = S.list.slice(), done = [], my = B; let lost = 0; my.rows.forEach((r) => { if (r.pic) r.pic.many = my.rows.filter((x) => x.pic === r.pic).length > 1; }); E.save.disabled = true; E.root.classList.add('wait');
    try {
      for (const r of ok) {
        t.textContent = `${done.length + 1}/${ok.length} 넣는 중`; if (r.wait) await r.wait; const p = r.pic; if (p && p.blob && !p.up && !noPic) { up = true; p.up = await S.upload(p.blob); up = false; }
        /* 내 사진으로 넣기: 그 자리에서 오려 어종에 맞게 눕히고 편다. 한 장에 여러 마리면 누가 누군지 몰라서 모형으로 */
        let cu = null; if (my.look === 'photo' && p && p.blob && p.up && !noPic && !p.many) { try { const im = await FT.picCanvas(p.blob); cu = await FT.cutFish(im, FT.sp(r.sp)); im.width = im.height = 0; } catch (e) { cu = null; } if (cu) { up = true; const id = await S.upload(await FT.cutBlob(cu)); up = false; S.keepCut(id, cu); cu = { id, cy: cu.midY, hy: cu.headY }; } else lost++; } else if (my.look === 'photo' && p && p.many) lost++;
        const at = r.at || my.all.at || FT.nowLocal(), pl = r.place ? r : my.all, rec = S.shape(r.id, { sp: r.sp, name: r.name, len: r.len, at, place: pl.place, la: pl.la, lo: pl.lo, memo: r.memo.trim(), photo: (p && p.up) || '', cut: cu ? cu.id : '', cy: cu ? cu.cy : null, hy: cu ? cu.hy : null, art: cu ? 'photo' : 'draw', show: true, free: r.free, created: Date.now() }); await S.put(rec); done.push(rec); my.rows.splice(my.rows.indexOf(r), 1); r.el.remove();
      }
    } catch (e) {
      const pic = up && !/unavailable/.test((e && e.code) || ''); FT.toast((done.length ? `${done.length}마리는 넣었어요. ` : '') + S.say(e), pic ? { bad: true, act: '사진 없이 저장', on: () => save(only, true), ms: 9000 } : { bad: true, ms: 6000 }); busy = false; E.root.classList.remove('wait'); return foot();
    }
    busy = false; const left = my.rows.length; if (!left) B = null; const s = sheet; sheet = null; E = null; s.close(true); FT.landed(done[0], before, done.slice(1)); if (left) FT.toast(`적다 만 ${left}마리는 등록 화면에 남겨 뒀어요.`, { ms: 6000 }); else if (lost) FT.toast(`${lost}마리는 사진에서 한 마리만 골라내지 못해 모형으로 넣었어요. 기록에서 바꿀 수 있어요.`, { ms: 7000 });
  }

  /* 적다 만 것: 등록 화면에서 이어서 쓰게 알려 준다 */
  FT.bulkLeft = () => (B && !sheet ? B.rows.filter((r) => r.pic || r.sp || r.name || r.len).length : 0);
  FT.bulkDrop = () => { if (!sheet) B = null; };
  FT.bulking = () => !!sheet;
  FT.openBulk = async function () {
    const pre = FT.preset; FT.preset = null; if (!B) B = { rows: [], look: FT.looking.get() === 'photo' ? 'photo' : 'draw', all: { place: '', la: null, lo: null, at: '' } }; busy = false;
    const all = h('div'), t = h('input', { type: 'datetime-local', id: 'bk-at', max: FT.nowLocal(new Date(Date.now() + 864e5)), value: B.all.at }), ab = btn('장소·날짜', { icon: 'pin', id: 'bk-all', on: () => { const on = all.hidden; all.hidden = !on; ab.setAttribute('aria-expanded', on); } }); t.addEventListener('change', () => { B.all.at = t.value.slice(0, 16); }); all.className = 'bkall'; all.hidden = !(B.all.place || B.all.at); fill(all, h('label.field', { htmlFor: 'bk-pl' }, h('span.lb', '모두 어디서')), placeBox(B.all, 'bk-pl'), h('label.field', { htmlFor: 'bk-at' }, h('span.lb', '모두 언제')), t, h('p.dim.small', '비워 둔 줄에만 들어가요. 사진에 날짜가 담겨 있으면 그 날짜가 먼저예요.'));
    E = { top: h('div.bkhead', h('p.grow', '어종이랑 크기만 적으면 돼요.'), ab), none: h('div'), look: h('div.row.lookrow', { hidden: true }), list: h('ul.bklist'), add: h('div.row.wrap.bkadd'), save: btn('어항에 풍덩', { cls: 'go grow', id: 'bk-save', on: () => save() }) }; E.root = h('div', E.none, E.top, all, E.look, E.list, E.add);
    const paste = (e) => { const f = [...((e.clipboardData && e.clipboardData.files) || [])].filter(isPic); if (f.length) { e.preventDefault(); take(f); } }; addEventListener('paste', paste);
    const s = FT.sheet({ cls: 'tall wide many', view: { title: '여러 마리 등록', kids: E.root, actions: E.save }, ongone: () => { removeEventListener('paste', paste); if (sheet === s) { sheet = null; E = null; } }, onclose: FT.closeSheet }); sheet = s;
    s.dlg.addEventListener('dragover', (e) => { e.preventDefault(); s.dlg.classList.add('over'); }); s.dlg.addEventListener('dragleave', () => s.dlg.classList.remove('over')); s.dlg.addEventListener('drop', (e) => { e.preventDefault(); s.dlg.classList.remove('over'); if (e.dataTransfer.files.length) take(e.dataTransfer.files); });
    B.rows.forEach((r) => { r.el = null; }); draw(); if (pre && pre.files) take(pre.files); return s;
  };
})(window);
