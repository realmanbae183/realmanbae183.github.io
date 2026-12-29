/* 등록 흐름: 사진 → 알아보기 → 오려내기 → 길이 → 때와 곳 → 어항으로 */
(function (G) {
  'use strict';
  const FT = G.FT, h = FT.h, S = FT.store, btn = FT.btn, icon = FT.icon, fill = FT.fill, { clamp } = FT.u;
  let dr = null, sheet = null, ui = null, saving = false;
  const blank = () => ({ id: '', edit: '', sp: '', name: '', picked: false, len: null, at: FT.nowLocal(), atBy: '', place: '', placeBy: '', la: null, lo: null, memo: '', way: '', bait: '', kg: null, free: false, show: true, art: 'draw', artBy: '', even: true, turned: false, quarter: 0, bent: false, raw: null, eye: null, photo: null, pic: null, cut: null, box: null, head: '', lying: 'side', lasso: null, fg: [], bg: [], fx: false, fy: false, scan: null, up: { photo: '', cut: '' }, meas: null });
  const blobOf = (c, t, q) => new Promise((ok) => c.toBlob(ok, t, q)), cutBlob = async (c) => { const b = await blobOf(c, 'image/webp', .9); return b && b.type === 'image/webp' ? b : blobOf(c, 'image/png'); };
  const sp = () => FT.sp(dr.sp), who = () => (sp() ? sp().ko : dr.name), topView = () => dr.lying === 'top' || (sp() && /^(flat|ray|octo|crab)$/.test(sp().art.k || ''));

  /* 어항에 넣을 모습. 직접 고르기 전에는 지난번에 고른 대로, 처음이면 모형. 도감에 없는 이름은 모형이 따로 없으니 내 사진 */
  const LOOK = { get: () => { try { return localStorage.getItem('fish-look') || ''; } catch (e) { return ''; } }, put: (v) => { try { localStorage.setItem('fish-look', v); } catch (e) { /* 이번만 쓴다 */ } } };
  const artOf = (d) => (d.artBy ? d.art : (!FT.sp(d.sp) && d.name) || LOOK.get() === 'photo' ? 'photo' : 'draw');
  /* 아직 안 골랐으면 가장 닮은 어종으로 미리 보여 준다 */
  const like = () => sp() || (!dr.name && !dr.odd && dr.eye && dr.eye[0] && dr.eye[0].s) || null;

  /* ───── 사진 불러오기 ───── */
  async function decode(file) {
    try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { /* 아래 방법으로 다시 */ }
    const u = URL.createObjectURL(file); try { const im = new Image(); im.src = u; await im.decode(); return im; } finally { setTimeout(() => URL.revokeObjectURL(u), 4000); }
  }
  /* 사진 한 장: 1600px로 줄이고, 담긴 날짜와 위치만 읽는다 (새로 만든 그림이라 원본의 자세한 정보는 남지 않는다) */
  FT.readPhoto = async function (file) {
    let ex = {}; try { ex = FT.exif(await file.slice(0, 1 << 20).arrayBuffer()); } catch (e) { ex = {}; }
    const im = await decode(file), W = im.width || im.naturalWidth, H = im.height || im.naturalHeight, k = Math.min(1, 1600 / Math.max(W, H)), c = FT.canvas(Math.max(1, Math.round(W * k)), Math.max(1, Math.round(H * k))), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); if (im.close) im.close(); return { c, ex, blob: await blobOf(c, 'image/jpeg', .86) };
  };
  async function load(file) {
    if (!file) return; const my = dr; ui.photo('busy'); let c, ex, blob; try { ({ c, ex, blob } = await FT.readPhoto(file)); } catch (e) { ui.photo(); return FT.toast('이 사진은 열 수 없어요. JPG나 PNG 사진으로 해 주세요.', { bad: true }); }
    if (my !== dr) return; Object.assign(dr, { pic: c, photo: blob, cut: null, box: null, lasso: null, fg: [], bg: [], fx: false, fy: false, turned: false, quarter: 0, even: true, bent: false, raw: null, mask: null, eye: null, scan: null, meas: null }); dr.up = { photo: '', cut: '' };
    if (ex.at && dr.atBy !== 'me') { dr.at = ex.at; dr.atBy = 'exif'; }
    if (ex.la && dr.placeBy !== 'me') { const p = await FT.nearPlace(ex.la, ex.lo).catch(() => null); if (p) Object.assign(dr, { place: p.name, la: p.la, lo: p.lo, placeBy: 'exif' }); }
    if (!sheet) return; ui.photo(); ui.who(); ui.when(); keep(); if (!dr.edit && !dr.picked) see(); else { dr.quiet = true; await cut(); if (my === dr) dr.quiet = false; }
  }
  /* 고치기: 저장된 사진 다시 불러오기 */
  async function reload() { if (dr.pic || !dr.up.photo) return dr.pic; const im = new Image(); im.src = await S.src(dr.up.photo); await im.decode(); const c = FT.canvas(im.naturalWidth, im.naturalHeight); c.getContext('2d').drawImage(im, 0, 0); return (dr.pic = c); }

  /* ───── 이 기기 안에서 알아보기 ───── 사진을 고르면 바로 한다. 인터넷도 AI 사용량도 쓰지 않는다 */
  const water = () => dr.w || (dr.la != null && FT.areaNear ? (((FT.areaNear(dr.la, dr.lo) || {}).sea === 'F') ? 'f' : 's') : FT.tankOf && FT.tankOf() && FT.tankOf().env === 'river' ? 'f' : 's');
  const guess = (l) => { const T = l.slice(0, 5).map((x) => x.sp), tip = FT.tellApart ? T.slice(1).map((b) => FT.tellApart(T[0], b)).find(Boolean) || T.flatMap((a, i) => T.slice(i + 1).map((b) => FT.tellApart(a, b))).find(Boolean) || '' : ''; return { by: 'eye', ok: l.length > 0, ask: tip, cands: l.slice(0, 5).map((x) => ({ sp: x.sp, name: x.s.ko, conf: x.p * 100, why: `${{ 보통: '평범한 몸매', 장어: '장어처럼 긴 몸', 가오리: '가오리 모양', 다리: '다리가 여럿', 게: '게 모양' }[x.s.tr[0]] || x.s.tr[0] + '한 몸'}, ${x.s.tr[2] === '민무늬' ? '무늬 없음' : x.s.tr[2] + ' 무늬'}, ${x.s.tr[3]} · 보통 ${x.s.typ}cm` })) }; };
  /* 길이를 적으면 그 크기에 맞게 순서를 다시 잡는다. 이미 고른 뒤에는 건드리지 않는다 */
  let sizeT = 0; const sized = () => { clearTimeout(sizeT); sizeT = setTimeout(() => { if (!dr || !dr.eyes || !dr.eyes.length || dr.picked || dr.sp || dr.name || dr.scanning || !dr.scan || dr.scan.by !== 'eye') return; const a = dr.eye[0].sp; dr.eye = dr.len > 0 ? FT.eye.size(dr.eyes, dr.len) : dr.eyes; dr.scan = guess(dr.eye); if (dr.eye[0].sp !== a) { if (dr.mask && !dr.turned) pose(); ui.photo(); } ui.who(); }, 400); };
  async function see(again) {
    if (!FT.eye || !dr || (!dr.pic && !dr.up.photo && !dr.cut)) return; const my = dr; my.scanning = 'eye'; ui.photo(); ui.who();
    try {
      if (!my.cut && !again) { my.quiet = true; await cut(); my.quiet = false; } if (my !== dr) return; my.w = water(); const l = my.cut ? await FT.eye.look(my.cut, { w: my.w, la: my.la, lo: my.lo, at: my.at, net: FT.eye.net && (await FT.eye.net(my.pic, my.mask).catch(() => null)) }) : []; if (my !== dr) return;
      my.eyes = l; my.eye = my.len > 0 && l.length ? FT.eye.size(l, my.len) : l; if (my.mask && l.length) pose(); my.scan = guess(my.eye);
    } catch (e) { my.scan = { by: 'eye', ok: false, cands: [] }; } finally { my.quiet = false; my.scanning = ''; if (my === dr && sheet) { ui.photo(); ui.who(); ui.len(); keep(); } }
  }
  /* 다른 앱(구글 렌즈, 갤러리 검색)으로 사진 보내기 */
  const lensOk = () => { try { return !!(FT.app && FT.app.lens) || (!G.claude && matchMedia('(pointer:coarse)').matches && !!navigator.canShare && navigator.canShare({ files: [new File([new Blob(['a'])], 'a.jpg', { type: 'image/jpeg' })] })); } catch (e) { return false; } };
  async function lens() { try { const p = await reload(), b = await blobOf(p, 'image/jpeg', .9); if (FT.app && FT.app.lens) return FT.app.lens(b); await navigator.share({ files: [new File([b], 'fish.jpg', { type: 'image/jpeg' })] }); } catch (e) { if (!e || e.name !== 'AbortError') FT.toast('사진을 보내지 못했어요.', { bad: true }); } }

  /* ───── AI로 알아보기 ───── */
  const DEEP = (l) => l.map((s) => `- ${s.ko}: ${s.txt} (모양 ${s.tr[0]}, 무늬 ${s.tr[2]}, 색 ${s.tr[3]})`).join('\n');
  function prompt(w, ht, prev) {
    const names = FT.species.map((s) => s.ko).join(', '); let more = '';
    if (prev && prev.length) { const c = prev.map((x) => FT.sp(x.sp)).filter(Boolean), near = new Set(c); c.slice(0, 2).forEach((s) => FT.kin(s, 6).forEach((q) => near.add(q))); more = `\n이번에는 더 꼼꼼히 봐 줘. 앞서 나온 후보는 ${prev.map((x) => x.name).join(', ')}인데 틀렸을 수 있어. 닮은 어종과 하나씩 견주어 지느러미 모양, 입 위치, 무늬, 몸 높이를 다시 확인해.\n견줄 어종:\n${DEEP([...near].slice(0, 14))}\n`; }
    return `너는 한국 낚시인이 잡은 물고기 사진을 보고 어종을 알아보는 도우미야.\n사진은 가로 ${w}픽셀, 세로 ${ht}픽셀이야.\n\n할 일\n1. 사진에서 주인공 한 마리(물고기, 문어, 오징어, 게)를 찾아.\n2. 후보를 많아야 3개, 그럴듯한 순서로 적어. 아래 목록에 있으면 목록의 이름을 그대로 쓰고, 없으면 네가 아는 한국 이름을 써.\n3. conf는 정말 그렇게 믿는 정도(0~100)야. 흐리거나 가려져 있으면 낮게 적어. why는 사진에 실제로 보이는 특징만 40자 안으로, "~해요"체로 적어. 안 보이는 특징은 지어내지 마.\n4. box는 그 한 마리의 몸 전체(꼬리와 지느러미 끝까지)를 꼭 맞게 감싸는 네모야. 사진 왼쪽 위가 0,0인 픽셀 좌표로 [왼쪽, 위, 오른쪽, 아래].\n5. head는 머리가 향한 쪽이야. "left", "right", "up", "down" 가운데 하나.\n6. lying은 옆모습이면 "side", 등을 위에서 내려다본 모습이면 "top".\n7. ask는 후보를 가르려면 어디를 확인하면 되는지 60자 안의 한 문장이야. 확실하면 "".\n먹어도 되는지, 독이 있는지는 적지 마. 물고기가 없으면 fish는 false, cands는 [].\n${more}\n목록: ${names}\n\n답은 이런 JSON 하나만 써.\n{"fish":true,"cands":[{"name":"감성돔","conf":80,"why":"등지느러미가 날카롭고 몸이 은빛이에요"}],"box":[120,80,900,520],"head":"left","lying":"side","ask":""}`;
  }
  const SAY = { not_granted: 'AI 사용을 허락하지 않아서 알아보기를 쓸 수 없어요. 직접 골라 주세요.', sampling_disabled: '이 계정에서는 AI 알아보기를 쓸 수 없어요. 직접 골라 주세요.', rate_limited: '지금은 AI를 너무 많이 썼어요. 잠시 뒤에 다시 하거나 직접 골라 주세요.', image_rejected: '이 사진은 AI가 볼 수 없어요. 다른 사진으로 해 주세요.', images_unavailable: '여기서는 사진을 AI에게 보낼 수 없어요. 직접 골라 주세요.', session_expired: '로그인이 풀렸어요. 다시 로그인해 주세요.', refused: 'AI가 이 사진에는 답하지 않았어요. 직접 골라 주세요.' };
  let ctl = null;
  async function scan(deep) {
    const my = dr, sample = await FT.use('sample'), lim = sample && (await sample.limits().catch(() => null)); if (!sample || !lim || !lim.images) { FT.noAI = true; ui.who(); return FT.toast(SAY.images_unavailable, { bad: true }); }
    ctl = new AbortController(); my.scanning = deep ? 'deep' : 'go'; ui.photo(); ui.who();
    try {
      const p = await reload(), k = Math.min(1, 1440 / Math.max(p.width, p.height), Math.sqrt(1.1e6 / (p.width * p.height))), w = Math.round(p.width * k), ht = Math.round(p.height * k), c = FT.canvas(w, ht), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(p, 0, 0, w, ht);
      const o = { images: [await blobOf(c, 'image/jpeg', .9)], modelTier: deep ? 'complex' : 'default', signal: ctl.signal }; if (deep) o.cache = false;
      const a = await sample.json(prompt(w, ht, deep && my.scan && my.scan.cands), o); if (my !== dr) return;
      const seen = new Set(), cands = (Array.isArray(a && a.cands) ? a.cands : []).map((x) => { const n = String((x && x.name) || '').trim().slice(0, 30), s = FT.spByName(n); return { sp: s ? s.id : '', name: s ? s.ko : n, conf: clamp(Math.round(+(x && x.conf) || 0), 0, 100), why: String((x && x.why) || '').slice(0, 90) }; }).filter((x) => x.name && !seen.has(x.name) && seen.add(x.name)).slice(0, 3);
      const b = Array.isArray(a && a.box) ? a.box.slice(0, 4).map(Number) : []; my.scan = { ok: !!(a && a.fish) && cands.length > 0, cands, ask: String((a && a.ask) || '').slice(0, 120), deep: !!deep };
      if (b.length === 4 && b.every(isFinite)) { const q = [clamp(Math.min(b[0], b[2]) / w, 0, 1), clamp(Math.min(b[1], b[3]) / ht, 0, 1), clamp(Math.max(b[0], b[2]) / w, 0, 1), clamp(Math.max(b[1], b[3]) / ht, 0, 1)]; if (q[2] - q[0] > .04 && q[3] - q[1] > .03) my.box = q; }
      my.head = /^(left|right|up|down)$/.test(a && a.head) ? a.head : ''; my.lying = a && a.lying === 'top' ? 'top' : 'side';
      if (my.scan.ok && !my.picked) { const t = cands[0]; if (t.conf >= 55) { my.sp = t.sp; my.name = t.sp ? '' : t.name; } }
      my.scanning = ''; ui.photo(); ui.who(); ui.len(); if (my.scan.ok && !my.lasso) await cut(); keep();
    } catch (e) { if (my !== dr) return; my.scanning = ''; ui.photo(); ui.who(); if (e && e.code === 'cancelled') return; if (e && /^(not_granted|sampling_disabled|images_unavailable)$/.test(e.code)) { FT.noAI = true; ui.who(); } FT.toast(SAY[e && e.code] || '알아보지 못했어요. 다시 누르거나 직접 골라 주세요.', { bad: true }); }
    finally { ctl = null; }
  }

  /* ───── 오려내기 ───── */
  async function cut() {
    const my = dr; my.cutting = true; ui.photo();
    try { const p = await reload(), b = my.box && [Math.max(0, my.box[0] - .015), Math.max(0, my.box[1] - .015), Math.min(1, my.box[2] + .015), Math.min(1, my.box[3] + .015)], r = await FT.cutMask(p, { box: my.lasso ? null : b, lasso: my.lasso, fg: my.fg, bg: my.bg }); if (my !== dr) return null; my.mask = r.c; if (FT.eye) await FT.eye.ref().catch(() => 0); if (my !== dr) return null; pose(); if (!my.cut || r.part < .004) { my.cut = null; if (!my.quiet) FT.toast('물고기를 찾지 못했어요. 올가미로 둘러 주세요.', { bad: true }); } return r; }
    catch (e) { if (my === dr && !my.quiet) FT.toast('오려내지 못했어요. 다시 해 주세요.', { bad: true }); return null; } finally { my.cutting = false; if (my === dr) ui.photo(); }
  }
  /* 눕히고, 고른 어종에 맞게 뒤집고, 휘었으면 편다. 사람이 뒤집은 뒤로는 방향을 건드리지 않는다 */
  function pose() {
    if (!dr.mask) return; const s = sp() || (dr.eye && dr.eye[0] && dr.eye[0].s) || null, t = topView() || /^(flat|ray|octo|crab)$/.test((s && s.art.k) || ''), q = s ? FT.cutLay(dr.mask, s, { head: dr.head, flat: t, flipX: dr.fx, flipY: dr.fy, turned: dr.turned, even: dr.even, sure: !!sp() }) : { c: FT.cutPose(dr.mask, { head: dr.head, flat: t, flipX: dr.fx, flipY: dr.fy }) };
    dr.raw = q && (q.raw || q.c); dr.cut = q && q.c; dr.bent = !!(q && q.bent); dr.odd = !!(q && q.odd); if (q && s) { dr.fx = q.fx; dr.fy = q.fy; }
    for (let i = 0; dr.cut && i < dr.quarter; i++) dr.cut = FT.cutTurn(dr.cut); dr.up.cut = '';
  }
  /* 뒤집기, 돌리기, 펴기 */
  const flat2 = (c, k) => { const o = FT.canvas(c.width, c.height), g = o.getContext('2d', { willReadFrequently: true }); if (k === 'fx') { g.translate(c.width, 0); g.scale(-1, 1); } else { g.translate(0, c.height); g.scale(1, -1); } g.drawImage(c, 0, 0); o.midY = k === 'fy' ? 1 - (c.midY || .5) : c.midY; o.headY = c.headY; return o; };
  function turn(k) {
    dr.turned = true; if (k === 'q') { if (dr.mask) { dr.quarter = (dr.quarter + 1) % 4; pose(); } else { dr.cut = dr.raw = FT.cutTurn(dr.cut); dr.bent = false; } }
    else if (dr.mask) { if (dr.quarter % 2) k = k === 'fx' ? 'fy' : 'fx'; dr[k] = !dr[k]; pose(); } else { dr.cut = dr.raw = flat2(dr.cut, k); dr.bent = false; } dr.up.cut = ''; ui.hold = true; ui.photo(); keep();
  }
  function unbend() {
    if (dr.bent) { dr.even = false; dr.bent = false; if (dr.mask) pose(); else dr.cut = dr.raw; } else { dr.even = true; if (dr.mask) pose(); else { const q = FT.cutFlat(dr.cut, FT.spineOf(like())); if (q) { dr.raw = dr.cut; dr.cut = q.c; dr.bent = true; } } if (!dr.bent) FT.toast('이미 곧게 펴져 있어요.'); }
    dr.up.cut = ''; ui.hold = true; ui.photo(); keep();
  }

  function cutView() {
    let mode = 'lasso', path = null, busy = false, auto = false; const cv = h('canvas'), g = cv.getContext('2d'), hold = h('div.pic.poke', cv), msg = h('p.dim.small', { style: 'margin-top:10px' });
    const SAYM = { lasso: '물고기 둘레를 손가락으로 한 바퀴 넉넉하게 그려 주세요.', add: '빠진 곳을 문질러 더해 주세요.', sub: '물고기가 아닌 곳을 문질러 빼 주세요.' }, his = [], tools = h('div.acts');
    const size = () => { const p = dr.pic, w = hold.clientWidth || 340, mh = Math.max(220, innerHeight * .5), k = Math.min(w / p.width, mh / p.height), d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(p.width * k * d); cv.height = Math.round(p.height * k * d); cv.style.width = p.width * k + 'px'; draw(); };
    function draw() {
      const W = cv.width, H = cv.height; g.globalAlpha = 1; g.drawImage(dr.pic, 0, 0, W, H); if (dr.mask) { g.fillStyle = 'rgba(3,30,34,.72)'; g.fillRect(0, 0, W, H); g.drawImage(dr.mask, 0, 0, W, H); }
      if (path && path.length) { g.lineJoin = g.lineCap = 'round'; if (mode === 'lasso') { g.beginPath(); path.forEach(([x, y], i) => (i ? g.lineTo(x * W, y * H) : g.moveTo(x * W, y * H))); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = W / 90; g.stroke(); g.strokeStyle = '#ffd62e'; g.lineWidth = W / 150; g.stroke(); } else { g.strokeStyle = mode === 'add' ? 'rgba(90,235,190,.75)' : 'rgba(255,90,50,.75)'; g.lineWidth = W * .044; g.beginPath(); path.forEach(([x, y], i) => (i ? g.lineTo(x * W, y * H) : g.moveTo(x * W, y * H))); if (path.length < 2) g.lineTo(path[0][0] * W + 1, path[0][1] * H); g.stroke(); } }
    }
    const menu = () => { fill(tools, [['lasso', 'lasso', '올가미'], ['add', 'plus', '더하기'], ['sub', 'minus', '빼기']].map(([m, i, t]) => { const b = btn(t, { icon: i, on: () => { mode = m; menu(); }, disabled: m !== 'lasso' && !dr.mask }); b.setAttribute('aria-pressed', mode === m); return b; }), btn('되돌리기', { icon: 'undo', disabled: !his.length || busy, on: async () => { const p = his.pop(); Object.assign(dr, { lasso: p.lasso, fg: p.fg, bg: p.bg }); if (p.none) { dr.mask = dr.cut = null; draw(); menu(); } else await go(); } })); msg.textContent = busy ? '오려내고 있어요.' : auto && dr.mask && mode === 'lasso' ? '잘 오려졌으면 다 됐어요를 누르세요. 아니면 물고기 둘레를 한 바퀴 그려 주세요.' : SAYM[mode]; };
    async function go(self) { busy = true; auto = !!self; menu(); const r = await cut(); busy = false; if (r) draw(); if (mode === 'lasso' && r && !self) mode = 'add'; menu(); }
    const at = (e) => { const r = cv.getBoundingClientRect(); return [clamp((e.clientX - r.left) / r.width, 0, 1), clamp((e.clientY - r.top) / r.height, 0, 1)]; };
    cv.addEventListener('pointerdown', (e) => { if (busy) return; e.preventDefault(); cv.setPointerCapture(e.pointerId); path = [at(e)]; draw(); });
    cv.addEventListener('pointermove', (e) => { if (!path) return; const l = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (l.length ? l : [e]).forEach((q) => { const p = at(q), z = path[path.length - 1]; if (Math.hypot(p[0] - z[0], p[1] - z[1]) > .006) path.push(p); }); draw(); });
    const end = async () => {
      if (!path) return; const p = path; path = null; const was = { lasso: dr.lasso, fg: dr.fg, bg: dr.bg, none: !dr.mask };
      if (mode === 'lasso') { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } if (p.length < 8 || Math.abs(a) < .012) { draw(); return FT.toast('조금 더 크게 둘러 주세요.'); } his.push(was); Object.assign(dr, { lasso: p, fg: [], bg: [] }); }
      else { his.push(was); const k = mode === 'add' ? 'fg' : 'bg', dots = p.map(([x, y]) => [x, y, .02]), o = mode === 'add' ? 'bg' : 'fg'; dr[k] = dr[k].concat(dots); dr[o] = dr[o].filter((q) => !dots.some((d) => Math.hypot(d[0] - q[0], d[1] - q[1]) < .02)); }
      await go();
    };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', () => { path = null; draw(); });
    const v = sheet.push({ title: '오려내기', kids: [hold, tools, msg], actions: btn('다 됐어요', { cls: 'go grow', on: () => sheet.pop() }), onpop: () => { removeEventListener('resize', size); if (!sheet) return; ui.photo(); keep(); if (dr.mask && dr.mask !== m0 && !dr.picked && !dr.edit && (!dr.scan || dr.scan.by === 'eye')) see(true); } });
    const m0 = dr.mask; addEventListener('resize', size); menu(); size(); if (!dr.mask) go(true); return v;
  }

  /* ───── 사진으로 길이 재기 ───── */
  const REF = [['신용카드 긴 쪽', 8.56], ['500원 동전 지름', 2.65], ['만원 지폐 긴 쪽', 14.8], ['종이컵 높이처럼 직접 잰 것', 0]];
  /* 오려낸 모양에서 주둥이 끝과 꼬리 끝을 찾아 선을 미리 맞춘다 */
  function ends(c) {
    const w = c.width, ht = c.height, d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, ht).data; let n = 0, mx = 0, my = 0, xx = 0, yy = 0, xy = 0; const P = []; for (let y = 0; y < ht; y += 3) for (let x = 0; x < w; x += 3) if (d[(y * w + x) * 4 + 3] > 127) { P.push(x, y); n++; mx += x; my += y; } if (n < 60) return null; mx /= n; my /= n;
    for (let i = 0; i < P.length; i += 2) { const u = P[i] - mx, v = P[i + 1] - my; xx += u * u; yy += v * v; xy += u * v; } const a = .5 * Math.atan2(2 * xy, xx - yy), ca = Math.cos(a), sa = Math.sin(a); let lo = 1e9, hi = -1e9; for (let i = 0; i < P.length; i += 2) { const q = (P[i] - mx) * ca + (P[i + 1] - my) * sa; if (q < lo) lo = q; if (q > hi) hi = q; }
    return [lo, hi].map((q) => [clamp((mx + q * ca) / w, 0, 1), clamp((my + q * sa) / ht, 0, 1)]);
  }
  function measureView() {
    const e = dr.mask && dr.cut && ends(dr.mask), b = e ? [Math.min(e[0][0], e[1][0]), Math.min(e[0][1], e[1][1]), Math.max(e[0][0], e[1][0]), Math.max(e[0][1], e[1][1]) + .12] : dr.box || [.12, .3, .88, .6], m = dr.meas || (dr.meas = { ref: 0, own: 10, p: [e ? e[0] : [b[0], (b[1] + b[3]) / 2], e ? e[1] : [b[2], (b[1] + b[3]) / 2], [.3, Math.min(.94, b[3] + .12)], [.5, Math.min(.94, b[3] + .12)]] }); let hold = -1, off = [0, 0];
    const cv = h('canvas'), g = cv.getContext('2d'), box = h('div.pic.poke', cv), out = h('p', { style: 'font:400 34px/1.1 var(--f1);margin-top:12px' }), own = h('input', { type: 'number', inputmode: 'decimal', min: .5, max: 300, step: .1, value: m.own, 'aria-label': '기준 물건 길이(cm)' }), ownBox = h('div.unit', { hidden: m.ref !== 3, style: 'margin-top:8px' }, own, h('span', 'cm')), sel = h('select', { 'aria-label': '기준 물건' }, REF.map(([t, n], i) => h('option', { value: i, selected: i === m.ref }, n ? `${t} (${n}cm)` : t)));
    let D = 1; const size = () => { const p = dr.pic, w = box.clientWidth || 340, mh = Math.max(220, innerHeight * .46), k = Math.min(w / p.width, mh / p.height); D = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(p.width * k * D); cv.height = Math.round(p.height * k * D); cv.style.width = p.width * k + 'px'; draw(); };
    const len = () => { const { width: w, height: ht } = dr.pic, d = (a, c) => Math.hypot((a[0] - c[0]) * w, (a[1] - c[1]) * ht), r = d(m.p[2], m.p[3]), k = m.ref === 3 ? +own.value || 0 : REF[m.ref][1]; return r < 4 || !k ? null : d(m.p[0], m.p[1]) / r * k; };
    function draw() {
      const W = cv.width, H = cv.height, R = 11 * D, X = (p) => [p[0] * W, p[1] * H]; g.drawImage(dr.pic, 0, 0, W, H); g.fillStyle = 'rgba(3,30,34,.22)'; g.fillRect(0, 0, W, H);
      [[0, '#ff5a2e', '물고기'], [2, '#ffd62e', '기준']].forEach(([i, c, t]) => { const a = X(m.p[i]), z = X(m.p[i + 1]); g.lineCap = 'round'; g.beginPath(); g.moveTo(...a); g.lineTo(...z); g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 5 * D; g.stroke(); g.strokeStyle = c; g.lineWidth = 2.6 * D; g.stroke(); [a, z].forEach((p) => { g.beginPath(); g.arc(p[0], p[1], R, 0, 7); g.fillStyle = 'rgba(0,0,0,.25)'; g.fill(); g.lineWidth = 3 * D; g.strokeStyle = c; g.stroke(); g.beginPath(); g.arc(p[0], p[1], 1.6 * D, 0, 7); g.fillStyle = '#fff'; g.fill(); }); g.font = `500 ${14 * D}px sans-serif`; const mx = (a[0] + z[0]) / 2, my = Math.max(18 * D, Math.min(a[1], z[1]) + Math.abs(a[1] - z[1]) / 2 - 14 * D), tw = g.measureText(t).width + 14 * D; g.fillStyle = c; g.beginPath(); g.roundRect(mx - tw / 2, my - 11 * D, tw, 21 * D, 6 * D); g.fill(); g.fillStyle = i ? '#2b2200' : '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, mx, my); });
      if (hold >= 0) { /* 돋보기 */ const p = X(m.p[hold]), r = 52 * D, ax = p[0] < W / 2 ? W - r - 8 * D : r + 8 * D, ay = r + 8 * D, z = 2.6; g.save(); g.beginPath(); g.arc(ax, ay, r, 0, 7); g.clip(); g.fillStyle = '#000'; g.fillRect(ax - r, ay - r, r * 2, r * 2); g.drawImage(dr.pic, ax - p[0] * z, ay - p[1] * z, W * z, H * z); g.restore(); g.strokeStyle = '#fff'; g.lineWidth = 3 * D; g.beginPath(); g.arc(ax, ay, r, 0, 7); g.stroke(); g.strokeStyle = hold < 2 ? '#ff5a2e' : '#ffd62e'; g.lineWidth = 1.5 * D; g.beginPath(); g.moveTo(ax - 14 * D, ay); g.lineTo(ax + 14 * D, ay); g.moveTo(ax, ay - 14 * D); g.lineTo(ax, ay + 14 * D); g.stroke(); }
      const l = len(); out.textContent = l == null ? '기준 선을 맞춰 주세요' : FT.cm(l);
    }
    const at = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, r]; };
    cv.addEventListener('pointerdown', (e) => { const [x, y, r] = at(e); let bd = 46; m.p.forEach((p, i) => { const d = Math.hypot((p[0] - x) * r.width, (p[1] - y) * r.height); if (d < bd) { bd = d; hold = i; } }); if (hold < 0) return; e.preventDefault(); cv.setPointerCapture(e.pointerId); off = [m.p[hold][0] - x, m.p[hold][1] - y]; draw(); });
    cv.addEventListener('pointermove', (e) => { if (hold < 0) return; const [x, y] = at(e); m.p[hold] = [clamp(x + off[0], 0, 1), clamp(y + off[1], 0, 1)]; draw(); }); const up = () => { hold = -1; draw(); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    sel.addEventListener('change', () => { m.ref = +sel.value; ownBox.hidden = m.ref !== 3; draw(); }); own.addEventListener('input', () => { m.own = +own.value || 0; draw(); });
    sheet.push({ title: '사진으로 길이 재기', kids: [box, out, h('label.field', h('span.lb', '사진 속 기준 물건'), sel), ownBox, h('p.dim.small', { style: 'margin-top:10px' }, '주황 선은 주둥이 끝에서 꼬리 끝까지, 노란 선은 기준 물건 양 끝에 맞춰 주세요. 둘이 같은 바닥에 있고 위에서 똑바로 찍은 사진일수록 잘 맞아요.')], actions: btn('이 길이로 넣기', { cls: 'go grow', on: () => { const l = len(); if (l == null) return FT.toast('기준 선을 먼저 맞춰 주세요.'); dr.len = Math.round(l * 10) / 10; sheet.pop(); ui.len(); sized(); keep(); } }), onpop: () => removeEventListener('resize', size) }); addEventListener('resize', size); size();
  }

  /* ───── 어종 고르기 ───── */
  const choose = (s, name) => { dr.sp = s ? s.id : ''; dr.name = s ? '' : name; dr.picked = true; while (sheet && sheet.views.length > 1) sheet.pop(); if (dr.mask) pose(); ui.who(); ui.len(); ui.photo(); keep(); };
  const line = (s, sub, on) => h('button.pick', { type: 'button', onclick: on }, FT.art(s, 84, 48), h('span.grow', h('h3', s.ko), h('p', sub)));
  function pickView() {
    const q = h('input', { type: 'search', placeholder: '이름, 별명, 초성(ㄱㅅㄷ)', 'aria-label': '어종 이름', autocomplete: 'off' }), out = h('div', { style: 'margin-top:10px' });
    const mine = [...new Set(S.list.map((r) => r.sp).filter(Boolean))].slice(0, 6).map(FT.sp), draw = () => {
      const t = q.value.trim(), l = t ? FT.search(t).slice(0, 40) : mine; const s = [];
      if (!t && mine.length) s.push(h('p.dim.small', '전에 잡은 물고기'));
      l.forEach((x) => s.push(line(x, [x.al.slice(0, 3).join(', '), x.w === 'f' ? '민물' : '바다'].filter(Boolean).join(' · '), () => choose(x))));
      if (t && !FT.species.some((x) => FT.match(x, t) >= 4.5)) s.push(h('button.pick', { type: 'button', onclick: () => choose(null, t.slice(0, 30)) }, h('span.th', { style: 'width:84px;height:48px' }, icon('plus')), h('span.grow', h('h3', `‘${t.slice(0, 30)}’ 이름으로 등록`), h('p', '도감에 없는 물고기도 기록할 수 있어요'))));
      if (!t) { const rest = FT.species.filter((x) => !mine.includes(x)); s.push(h('p.dim.small', { style: 'margin-top:16px' }, '도감 순서')); rest.forEach((x) => s.push(line(x, [x.al.slice(0, 3).join(', '), x.w === 'f' ? '민물' : '바다'].filter(Boolean).join(' · '), () => choose(x)))); }
      fill(out, s);
    };
    q.addEventListener('input', draw); sheet.push({ title: '어떤 물고기예요?', kids: [h('div.find', icon('search'), q), btn('생김새로 찾기', { icon: 'help', cls: 'bare', on: traitView }), out] }); draw(); if (matchMedia('(min-width:900px)').matches) q.focus();
  }
  /* 생김새로 찾기: 인터넷이 약해도 쓸 수 있다 */
  const SHAPE = [['보통', 'ureok'], ['넓적', 'gamseong'], ['길쭉', 'samchi'], ['장어', 'bungjangeo'], ['납작', 'gwangeo'], ['가오리', 'norangga'], ['다리', 'muneo'], ['게', 'kkotge']], PAT = [['민무늬', 'sungeo'], ['점', 'jeomnongeo'], ['줄', 'doldom'], ['얼룩', 'noraemi']], COL = [['은색', '#b9c4c8'], ['검정', '#34383a'], ['붉은색', '#d4553f'], ['금갈색', '#a5803f'], ['노란색', '#e2bb35'], ['초록색', '#5f8448'], ['푸른색', '#3e74a5']];
  function traitView() {
    const f = { w: '', sh: '', be: '', pt: '', co: '' }, box = h('div'), out = h('div'), E = dr && dr.eye && dr.eye.length ? new Map(dr.eye.map((x) => [x.sp, Math.max(-3.2, x.z - dr.eye[0].z)])) : null;
    if (E) { const t = dr.eye.slice(0, 10), vote = (k, w) => { const m = new Map(); t.forEach((x) => m.set(x.s.tr[k], (m.get(x.s.tr[k]) || 0) + x.p + .03)); const [v, p] = [...m].sort((a, b) => b[1] - a[1])[0], all = [...m.values()].reduce((a, b) => a + b); return p / all > w ? v : ''; }; f.w = dr.w || ''; f.sh = vote(0, .5); f.pt = vote(2, .62); f.co = vote(3, .62); }
    const set = (k, v) => { f[k] = f[k] === v ? '' : v; draw(); }, opt = (k, v, kids) => { const b = h('button.opt', { type: 'button', onclick: () => set(k, v) }, kids); b.setAttribute('aria-pressed', f[k] === v); return b; };
    const draw = () => {
      fill(box, E && h('p.note', icon('eye'), h('span', '사진에서 본 걸 먼저 골라 뒀어요. 틀린 것만 고쳐 주세요.')), h('h3.lbh', '어디서 잡았어요?'), h('div.opts', opt('w', 's', '바다'), opt('w', 'f', '민물')), h('h3.lbh', '몸 모양'), h('div.opts', SHAPE.map(([v, id]) => opt('sh', v, [FT.art(FT.sp(id), 84, 46, { sil: '#5f7f7c', now: true }), v]))), h('h3.lbh', '입가 수염'), h('div.opts', opt('be', 1, '있어요'), opt('be', 0, '없어요')), h('h3.lbh', '무늬'), h('div.opts', PAT.map(([v, id]) => opt('pt', v, [FT.art(FT.sp(id), 84, 46, { now: true }), v]))), h('h3.lbh', '몸 색'), h('div.opts', COL.map(([v, c]) => opt('co', v, [h('span.sw1', { style: 'background:' + c }), v]))));
      const n = Object.values(f).filter((x) => x !== '').length; if (!n) return fill(out, h('p.dim', { style: 'margin-top:18px' }, '보이는 것만 골라도 돼요.'));
      const l = FT.species.map((s) => { let p = 0; if (f.w) p += s.w === f.w ? 2 : -6; if (f.sh) p += s.tr[0] === f.sh ? 3 : -3; if (f.be !== '') p += +s.tr[1] === f.be ? 1.5 : -1.5; if (f.pt) p += s.tr[2] === f.pt ? 2 : -1; if (f.co) p += s.tr[3] === f.co ? 1.5 : -1; return [p - (s.rr - 1) * .3 + (E ? 1.6 + (E.get(s.id) || -3.2) : 0), s]; }).filter((x) => x[0] > 0).sort((a, b) => b[0] - a[0] || a[1].rr - b[1].rr).slice(0, 18);
      fill(out, h('h3.lbh', l.length ? '닮은 물고기' : '맞는 물고기가 없어요'), l.map(([, s]) => line(s, s.txt, () => choose(s))));
    };
    draw(); sheet.push({ title: '생김새로 찾기', kids: [box, out] });
  }

  /* ───── 등록 시트 ───── */
  let kt = 0; const keep = () => { clearTimeout(kt); if (!dr || dr.edit) return; kt = setTimeout(async () => { const my = dr; if (!my || my.edit || saving || (!my.photo && !my.sp && !my.name)) return; const d = {}, c = my.cut; for (const k of ['sp', 'name', 'picked', 'len', 'at', 'atBy', 'place', 'placeBy', 'la', 'lo', 'memo', 'way', 'bait', 'kg', 'free', 'show', 'art', 'artBy', 'box', 'head', 'lying', 'photo']) d[k] = my[k]; d.cutB = c ? await cutBlob(c) : null; d.cy = c && c.midY; d.hy = c && c.headY; if (dr === my) S.draft.put(d); }, 700); };
  const toCanvas = async (b) => { const im = await decode(b), c = FT.canvas(im.width, im.height); c.getContext('2d').drawImage(im, 0, 0); return c; };

  FT.openAdd = async function (o) {
    o = o || {}; const old = dr;
    if (o.edit) { const r = S.byId.get(o.edit); if (!r) return null; dr = Object.assign(blank(), r, { edit: r.id, id: r.id, picked: true, atBy: 'me', placeBy: 'me', up: { photo: r.photo, cut: r.cut }, photo: null, cut: null }); dr.artBy = 'me'; if (r.cut) S.cut(Object.assign({}, r, { art: 'photo' })).then((c) => { if (dr && dr.edit === r.id && c && !dr.cut) { dr.cut = dr.raw = c; if (sheet) ui.photo(); } }); }
    else if (!old || old.edit || o.fresh) dr = blank();
    const pre = FT.preset; FT.preset = null; if (pre && pre.file) o.file = pre.file; if (pre && pre.place && !dr.edit) Object.assign(dr, { place: pre.place, la: pre.la, lo: pre.lo, placeBy: 'me' });
    if (o.sp && FT.sp(o.sp)) { dr.sp = o.sp; dr.name = ''; dr.picked = true; }
    ui = {}; const E = { photo: h('div'), who: h('div'), len: h('div'), when: h('div'), how: h('div'), memo: h('div') }, saveB = btn(dr.edit ? '고친 내용 저장' : '어항에 풍덩', { cls: 'go grow', on: save });
    const many = (files) => { FT.preset = { files }; FT.go('many'); };
    const filePick = (cam) => { const i = h('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp', hidden: true }); if (cam) i.setAttribute('capture', 'environment'); else if (!dr.edit) i.multiple = true; i.addEventListener('change', () => { if (i.files.length > 1) many([...i.files]); else load(i.files[0]); i.remove(); }); document.body.append(i); i.click(); };
    ui.photo = (st) => {
      const has = dr.pic || dr.up.photo || dr.cut, touch = matchMedia('(pointer:coarse)').matches;
      if (st === 'busy') return fill(E.photo, h('div.drop', h('p.busy', '사진을 여는 중이에요')));
      if (!has) { const d = h('div.drop', FT.art(sp() || FT.sp('chamdom'), 170, 92, { sil: sp() ? null : 'rgba(120,155,150,.55)', now: true, label: '물고기 모양' }), touch ? h('p', '물고기가 옆으로 누운 모습을 위에서 찍으면 가장 잘 나와요.') : h('p', '사진을 여기로 끌어다 놓거나 붙여 넣어도 돼요.'), h('div.row.wrap', { style: 'justify-content:center' }, touch && btn('사진 찍기', { icon: 'camera', cls: 'go', on: () => filePick(true) }), btn(touch ? '앨범에서 고르기' : '사진 고르기', { icon: 'album', cls: touch ? '' : 'go', on: () => filePick(false) })), h('p.dim.small', dr.edit ? '사진이 없으면 아래에서 어종만 골라도 돼요.' : '여러 장을 고르면 한꺼번에 등록할 수 있어요.'), !dr.edit && btn('여러 마리 한꺼번에 등록', { icon: 'album', cls: 'bare', id: 'go-many', on: () => FT.go('many') })); return fill(E.photo, d); }
      const art = artOf(dr), busy = !!(dr.scanning || dr.cutting), showCut = art === 'photo' && dr.cut && !busy, stage = h('div.pic' + (showCut ? '.check' : ''), showCut ? cutPic() : dr.pic ? thumbPic() : dr.up.photo ? S.pic(h('img', { alt: '등록한 사진' }), dr.up.photo) : cutPic(), busy && h('span.beam', { 'aria-hidden': 'true' })), was = E.photo.querySelector('.pic'); if (was && ui.hold) stage.style.minHeight = was.offsetHeight + 'px'; ui.hold = false;
      const lasso = async () => { try { await reload(); cutView(); } catch (e) { FT.toast('원본 사진을 불러오지 못했어요.', { bad: true }); } };
      fill(E.photo, stage, lookBox(art, busy, lasso), h('div.acts', showCut && [btn('좌우 뒤집기', { icon: 'flipx', on: () => turn('fx') }), btn('위아래 뒤집기', { icon: 'flipy', on: () => turn('fy') }), btn('돌리기', { icon: 'turn', on: () => turn('q') }), !dr.odd && FT.spineOf(like()) && (() => { const b = btn('몸 펴기', { icon: 'even', on: unbend }); b.setAttribute('aria-pressed', String(!!dr.bent)); return b; })()], (dr.pic || dr.up.photo) && btn(dr.cut ? '다시 오려내기' : '오려내기', { icon: 'lasso', disabled: busy, on: lasso }), btn('사진 바꾸기', { icon: 'album', on: () => filePick(false) })), showCut && h('p.dim.small', '머리가 왼쪽, 배가 아래로 가면 어항에서 자연스러워요.'));
    };
    /* 모형과 내 사진 가운데 고르기 */
    const lookBox = (art, busy, lasso) => {
      const s = like(), small = (c) => { const k = Math.min(300 / c.width, 150 / c.height), o = h('canvas', { width: Math.max(1, Math.round(c.width * k)), height: Math.max(1, Math.round(c.height * k)), 'aria-hidden': 'true' }), g = o.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, o.width, o.height); o.style.width = o.width / 2 + 'px'; return o; };
      const card = (k, t, sub, pic) => { const b = h('button', { type: 'button', id: 'look-' + k, onclick: () => { if (k === 'photo' && !dr.cut) { if (busy) return; dr.art = k; dr.artBy = 'me'; return lasso(); } dr.art = k; dr.artBy = 'me'; LOOK.put(k); ui.hold = true; ui.photo(); keep(); const n = document.getElementById('look-' + k); if (n) n.focus({ preventScroll: true }); } }, h('span.pv', pic), h('b', t), h('small', sub)); b.setAttribute('aria-pressed', String(art === k)); return b; };
      return h('div', h('h3.lbh', '어항에 어떤 모습으로 넣을까요?'), h('div.looks', { role: 'group', 'aria-label': '어항에 넣을 모습' }, card('draw', '모형', sp() ? '도감 속 ' + sp().ko : dr.name ? '비슷한 물고기로' : '고른 어종의 모습으로', FT.art(s || FT.ETC, 150, 76, s ? { now: true } : { now: true, sil: 'rgba(8,60,66,.42)' })), card('photo', '내 사진', dr.cut && !busy ? '찍은 모습 그대로' : busy ? '오려내고 있어요' : '눌러서 오려내기', dr.cut && !busy ? small(dr.cut) : busy ? h('span.busy') : icon('lasso'))));
    };
    const cutPic = () => { const c = h('canvas', { width: dr.cut.width, height: dr.cut.height, role: 'img', 'aria-label': '오려낸 물고기', style: 'padding:14px' }); c.getContext('2d').drawImage(dr.cut, 0, 0); return c; }, thumbPic = () => { const k = Math.min(1, 1000 / Math.max(dr.pic.width, dr.pic.height)), c = h('canvas', { width: Math.round(dr.pic.width * k), height: Math.round(dr.pic.height * k), role: 'img', 'aria-label': '찍은 사진' }); c.getContext('2d').drawImage(dr.pic, 0, 0, c.width, c.height); return c; };
    ui.who = () => {
      const s = sp(), sc = dr.scan, ai = !!G.claude && !FT.noAI, k = [h('h3.lbh', '누구예요?')];
      if (dr.scanning) k.push(h('div.think', h('p.busy.grow', dr.scanning === 'eye' ? '도감 250종이랑 견주어 보고 있어요' : dr.scanning === 'deep' ? '닮은 물고기와 견주어 보고 있어요' : '생김새를 살펴보고 있어요'), dr.scanning !== 'eye' && btn('그만', { on: () => ctl && ctl.abort() })), dr.scanning !== 'eye' && h('p.dim.small', '보통 10초에서 1분쯤 걸려요.'));
      else {
        const eye = sc && sc.by === 'eye', again = (w) => { dr.w = w; see(true); };
        if (sc && !sc.ok) k.push(h('div.note.care', icon('warn'), h('p', eye ? '사진에서 물고기만 골라내지 못했어요. 위에서 오려내기를 눌러 물고기를 한 바퀴 둘러 주면 다시 찾아볼게요.' : '사진에서 물고기를 알아보지 못했어요. 가까이서 밝게 찍은 사진이면 더 잘 알아봐요.')));
        if (eye && sc.ok) k.push(h('div.row.wrap', { style: 'margin-bottom:8px' }, h('p.grow', '이 중에 있어요?'), h('div.seg', { role: 'group', 'aria-label': '바다와 민물' }, [['s', '바다'], ['f', '민물']].map(([v, t]) => h('button', { type: 'button', 'aria-pressed': String(dr.w === v), onclick: () => again(v) }, t)))));
        if (sc && sc.ok) { sc.cands.forEach((c) => { const q = FT.sp(c.sp), on = c.sp ? c.sp === dr.sp : c.name === dr.name, b = h('button.cand', { type: 'button', onclick: () => { dr.sp = c.sp; dr.name = c.sp ? '' : c.name; dr.picked = true; if (dr.mask) pose(); ui.photo(); ui.who(); ui.len(); keep(); } }, FT.art(q || FT.ETC, 92, 54, q ? { now: true } : { now: true, sil: '#8fa9a6' }), h('span.grow', h('h3', c.name), h('p', c.why)), h('span.pc', eye ? (c.conf >= 45 ? '아주 닮음' : c.conf >= 12 ? '닮음' : '조금 닮음') : c.conf >= 80 ? '거의 확실' : c.conf >= 55 ? '아마도' : c.conf >= 30 ? '혹시' : '글쎄요')); b.setAttribute('aria-pressed', on); k.push(b); }); if (eye && !dr.picked && !(dr.len > 0)) k.push(h('p.note', icon('ruler'), h('span', '아래에 길이를 적으면 크기까지 보고 순서를 다시 맞춰요.'))); if (sc.ask) k.push(h('p.note', icon('eye'), h('span', sc.ask))); }
        const inC = sc && sc.ok && sc.cands.some((c) => (c.sp ? c.sp === dr.sp : c.name === dr.name));
        if ((s || dr.name) && !inC) k.push(h('div.who', { style: 'margin-top:8px' }, FT.art(s || FT.ETC, 104, 62, { now: true }), h('span.grow', h('h3', s ? s.ko : dr.name), h('p', s ? (s.al.length ? s.al.slice(0, 2).join(', ') : s.sci) : '도감에 없는 이름'))));
        const pic = dr.pic || dr.up.photo; k.push(h('div.row.wrap', { style: 'margin-top:10px' }, eye && btn('생김새로 좁히기', { icon: 'help', on: traitView }), btn(s || dr.name ? '다른 어종 고르기' : '이름으로 찾기', { icon: 'search', on: pickView }), pic && lensOk() && btn('구글 렌즈로 물어보기', { icon: 'scan', on: lens }), pic && ai && (!sc || eye) && btn('AI에게 물어보기', { icon: 'scan', on: () => scan(false) }), pic && ai && sc && !eye && !sc.deep && btn('더 꼼꼼히 보기', { icon: 'scan', on: () => scan(true) })));
        if (pic && ai && (!sc || eye)) k.push(h('p.dim.small', { style: 'margin-top:8px' }, 'AI에게 물어보기는 내 Claude 사용량을 조금 써요.'));
        if (eye && sc.ok) k.push(h('p.dim.small', { style: 'margin-top:8px' }, '이 기기 안에서 도감과 견준 거라 인터넷도 AI 사용량도 안 써요. 틀릴 수 있으니 먹어도 되는지는 이걸로 판단하지 마세요.')); else if (sc && sc.ok) k.push(h('p.dim.small', { style: 'margin-top:8px' }, 'AI도 틀릴 수 있어요. 먹어도 되는지는 이 결과로 판단하지 마세요.'));
      }
      fill(E.who, k);
    };
    const rules = h('div'); ui.rules = () => { const s = sp(); fill(rules, s && FT.checkRule(s, (dr.at || '').slice(0, 10), dr.len).map((x) => h('div.note.' + x.lv, icon('warn'), h('p', x.t))), s && s.warn && h('div.note.care', icon('warn'), h('p', s.warn)), s && FT.checkRule(s, (dr.at || '').slice(0, 10), dr.len).length > 0 && h('p.dim.small', { style: 'margin-top:6px' }, '참고용이에요. 지역 고시가 따로 있을 수 있어요.')); };
    ui.len = () => { const i = h('input', { type: 'number', inputmode: 'decimal', min: .5, max: 2000, step: .1, value: dr.len == null ? '' : dr.len, id: 'f-len', placeholder: sp() ? '보통 ' + sp().typ : '' }); i.addEventListener('input', () => { const v = parseFloat(i.value); dr.len = v > 0 && v <= 2000 ? v : null; ui.rules(); sized(); keep(); }); fill(E.len, h('label.field', { htmlFor: 'f-len' }, h('span.lb', '길이')), h('div.row', h('div.unit.grow', i, h('span', 'cm')), (dr.pic || dr.up.photo) && btn('사진으로 재기', { icon: 'ruler', on: async () => { try { await reload(); measureView(); } catch (e) { FT.toast('원본 사진을 불러오지 못했어요.', { bad: true }); } } })), rules); ui.rules(); if (ui.how) ui.how(); };
    ui.when = () => {
      const t = h('input', { type: 'datetime-local', value: dr.at, max: FT.nowLocal(new Date(Date.now() + 864e5)), id: 'f-at' }), p = h('input', { type: 'text', value: dr.place, id: 'f-pl', placeholder: '예: 영흥도 선착장', maxlength: 60, autocomplete: 'off' }), sug = h('div'); t.addEventListener('change', () => { if (t.value) { dr.at = t.value.slice(0, 16); dr.atBy = 'me'; ui.rules(); keep(); } });
      let n = 0; const hint = async () => { const my = ++n, q = p.value.trim(), l = await FT.placeHints(q).catch(() => []); if (my !== n) return; fill(sug, l.length > 0 && h('div.sug', l.map((x) => h('button', { type: 'button', onclick: () => { Object.assign(dr, { place: x.name, la: x.la, lo: x.lo, placeBy: 'me' }); p.value = x.name; n++; fill(sug); keep(); } }, x.name, x.sub && h('small', x.sub))))); };
      p.addEventListener('input', () => { Object.assign(dr, { place: p.value.trim(), la: null, lo: null, placeBy: 'me' }); hint(); keep(); }); p.addEventListener('focus', () => { if (!p.value) hint(); });
      fill(E.when, h('label.field', { htmlFor: 'f-at' }, h('span.lb', '언제')), t, dr.atBy === 'exif' && h('p.dim.small', { style: 'margin-top:5px' }, '사진에 담긴 날짜로 채웠어요.'), h('label.field', { htmlFor: 'f-pl' }, h('span.lb', '어디서')), p, sug, dr.placeBy === 'exif' && h('p.dim.small', { style: 'margin-top:5px' }, '사진에 담긴 위치로 채웠어요. 자세한 좌표는 남기지 않아요.'));
    };
    const sw = (k, t, sub) => { const b = h('button.sw', { type: 'button', role: 'switch', onclick: () => { dr[k] = !dr[k]; b.setAttribute('aria-checked', dr[k]); keep(); } }, h('span.grow', t, sub && h('span.dim.small', { style: 'display:block;line-height:1.35' }, sub)), h('span.knob')); b.setAttribute('aria-checked', dr[k]); return b; };
    ui.memo = () => { const memo = h('textarea', { id: 'f-me', maxlength: 600, placeholder: '날씨, 같이 간 친구, 기억하고 싶은 것' }); memo.value = dr.memo; memo.addEventListener('input', () => { dr.memo = memo.value; keep(); }); fill(E.memo, h('label.field', { htmlFor: 'f-me' }, h('span.lb', '메모')), memo, h('div', { style: 'margin-top:10px' }, sw('show', '어항에 넣기'), sw('free', '놓아줬어요', '방생한 물고기도 어항에서는 계속 헤엄쳐요'))); }; ui.memo();
    if (FT.howBox) { const hb = FT.howBox(dr, keep); fill(E.how, hb); ui.how = hb.redraw; } const root = [E.photo, E.who, E.len, E.when, E.how, E.memo]; saving = false;
    const s = FT.sheet({ cls: 'tall add', ongone: () => { if (ctl) ctl.abort(); removeEventListener('paste', paste); if (sheet === s) sheet = null; if (dr && dr.edit) dr = null; }, onclose: FT.closeSheet }); sheet = s; ui.saveB = saveB;
    const paste = (e) => { const f = [...((e.clipboardData && e.clipboardData.files) || [])].find((x) => /^image\//.test(x.type)); if (f) { e.preventDefault(); load(f); } }; addEventListener('paste', paste);
    s.dlg.addEventListener('dragover', (e) => { e.preventDefault(); s.dlg.querySelectorAll('.drop').forEach((x) => x.classList.add('over')); }); s.dlg.addEventListener('dragleave', () => s.dlg.querySelectorAll('.drop').forEach((x) => x.classList.remove('over'))); s.dlg.addEventListener('drop', (e) => { e.preventDefault(); const f = [...e.dataTransfer.files].filter((x) => /^image\//.test(x.type)); if (f.length > 1 && !dr.edit) many(f); else if (f[0]) load(f[0]); });
    s.push({ title: dr.edit ? '기록 고치기' : '물고기 등록', kids: root, actions: saveB }); s.views[0].t = null; ui.photo(); ui.who(); ui.len(); ui.when();
    if (o.file) load(o.file);
    /* 기록 화면에서 '내 사진으로'를 눌렀는데 오려 둔 게 없을 때 */
    if (pre && pre.cut && dr.edit && !dr.up.cut && dr.up.photo) { const my = dr; my.art = 'photo'; my.artBy = 'me'; cut().then(() => { if (my === dr && sheet) ui.photo(); }); }
    const left = !dr.edit && FT.bulkLeft ? FT.bulkLeft() : 0; if (left) { const n = h('div.note', icon('edit'), h('div.grow', h('p', `한꺼번에 적다 만 ${left}마리가 있어요.`), h('div.row', { style: 'margin-top:8px' }, btn('이어서 적기', { on: () => FT.go('many') }), btn('버리기', { cls: 'bare', on: () => { n.remove(); FT.bulkDrop(); } })))); E.photo.before(n); }
    if (!dr.edit && !dr.photo && !old && !o.file) S.draft.get().then((d) => { if (!d || !sheet || !dr || dr.photo || (!d.photo && !d.sp && !d.name)) return; const n = h('div.note', icon('edit'), h('div.grow', h('p', `쓰다 만 기록이 있어요${d.sp && FT.sp(d.sp) ? ': ' + FT.sp(d.sp).ko : d.name ? ': ' + d.name : ''}.`), h('div.row', { style: 'margin-top:8px' }, btn('이어서 쓰기', { on: async () => { n.remove(); const { cutB, cy, hy, ...r } = d; dr = Object.assign(blank(), r); if (d.photo) dr.pic = await toCanvas(d.photo); if (cutB) { dr.cut = dr.raw = await toCanvas(cutB); dr.cut.midY = cy; dr.cut.headY = hy; } ui.memo(); ui.photo(); ui.who(); ui.len(); ui.when(); } }), btn('버리기', { cls: 'bare', on: () => { n.remove(); S.draft.clear(); } })))); E.photo.before(n); });
    return s;
  };

  async function save() {
    if (saving) return; if (!dr.sp && !dr.name) { E_who(); return FT.toast('어떤 물고기인지 골라 주세요.'); }
    if (!S.canWrite) return FT.toast('이 어항은 보기만 할 수 있어요.', { bad: true }); if (S.state !== 'ready') return FT.toast('아직 기록장에 연결하고 있어요. 잠시 뒤에 다시 눌러 주세요.');
    saving = true; const b = ui.saveB, t = b.querySelector('span'), was = t.textContent; b.disabled = true; const step = (x) => (t.textContent = x), before = S.list.slice(), my = dr;
    try {
      const id = my.edit || my.id || (my.id = S.newId()); if (my.photo && !my.up.photo && !my.noPic) { step('사진을 올리는 중'); my.up.photo = await S.upload(my.photo); }
      if (my.cut && !my.up.cut && !my.noPic) { step('물고기를 옮기는 중'); my.up.cut = await S.upload(await cutBlob(my.cut)); } if (my.cut && my.up.cut) S.keepCut(my.up.cut, my.cut);
      step('적는 중'); const old = my.edit && S.byId.get(id), rec = S.shape(id, { sp: my.sp, name: my.name, len: my.len, at: my.at, place: my.place, la: my.la, lo: my.lo, memo: my.memo.trim(), way: my.way, bait: my.bait, kg: my.kg, photo: my.up.photo, cut: my.up.cut, cy: my.cut ? my.cut.midY : my.cy, hy: my.cut ? my.cut.headY : my.hy, art: my.up.cut ? artOf(my) : 'draw', show: my.show, free: my.free, created: old ? old.created : Date.now() }); await S.put(rec); if (old) S.toss([old.photo, old.cut].filter((x) => x !== rec.photo && x !== rec.cut), id);
      dr = null; clearTimeout(kt); S.draft.clear(); const s = sheet; sheet = null; s.close(true); my.edit ? FT.go('c-' + id, true) : FT.landed(rec, before); if (my.edit) FT.toast('고쳤어요.');
    } catch (e) { keep(); const pic = e && /too_large|quota|unsupported_type|not_granted|capability/.test(e.code || '') && !my.noPic && my.photo; FT.toast(S.say(e), pic ? { bad: true, act: '사진 없이 저장', on: () => { my.noPic = true; save(); }, ms: 9000 } : { bad: true, ms: 6000 }); }
    finally { saving = false; b.disabled = false; t.textContent = was; }
  }
  const E_who = () => { const x = sheet && sheet.views[0].body.children[1]; if (x) x.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  FT.cutBlob = cutBlob; FT.picCanvas = toCanvas; FT.looking = LOOK;
  FT.adding = () => !!sheet || (FT.bulking && FT.bulking());
})(window);
