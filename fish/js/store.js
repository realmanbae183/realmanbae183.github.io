/* 기록 저장소. 한 마리에 문서 하나(catches/<id>), 심은 것은 things/<id>, 설정은 settings/main.
   어디에 저장할지는 뒤쪽(back)이 맡는다: Claude 안에서는 Claude 저장소, 크롬 확장과 앱에서는 이 기기(IndexedDB, sync.js가 다른 기기와 맞춘다).
   저장된 값도 남이 쓴 값일 수 있으니 읽을 때마다 모양을 맞춘다. */
(function (G) {
  'use strict';
  const FT = G.FT, subs = new Set(), C = G.claude;
  const S = (FT.store = { list: [], byId: new Map(), things: [], set: { mode: 'auto', env: 'auto', max: 0 }, state: 'loading', slow: false, stale: false, canWrite: true, canUpload: false });
  const caps = {}, use = (n) => (caps[n] = caps[n] || (C && C.use ? Promise.resolve(C.use(n)).catch(() => null) : Promise.resolve(null)));
  FT.use = use; S.on = (f) => { subs.add(f); return () => subs.delete(f); };
  const emit = (S.emit = (why) => subs.forEach((f) => { try { f(why || 'data'); } catch (e) { console.error(e); } }));

  /* ───── 값 다듬기 ───── */
  const str = (v, n) => (typeof v === 'string' ? v.slice(0, n) : ''), num = (v, a, b) => (typeof v === 'number' && isFinite(v) && v >= a && v <= b ? v : null), pic = (v) => (typeof v === 'string' && /^[\w-]{8,80}$/.test(v) ? v : ''), day = (v) => (/^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(v) ? v.slice(0, 16) : '');
  const shape = (S.shape = (id, d) => { d = d || {}; return { id, sp: FT.sp(d.sp) ? d.sp : '', name: str(d.name, 40), len: num(d.len, .5, 2000), at: day(d.at), place: str(d.place, 60), la: num(d.la, 30, 45), lo: num(d.lo, 120, 135), memo: str(d.memo, 600), way: str(d.way, 20), bait: str(d.bait, 30), kg: num(d.kg, .001, 2000), photo: pic(d.photo), cut: pic(d.cut), cy: num(d.cy, .05, .95), hy: num(d.hy, 0, 1), art: d.art === 'draw' ? 'draw' : 'photo', show: d.show !== false, free: d.free === true, created: num(d.created, 0, 1e14) || 0 }; });
  const thing = (S.shapeThing = (id, d) => { d = d || {}; const k = str(d.k, 24), x = num(d.x, -140, 140), z = num(d.z, -140, 140); return !k || x == null || z == null ? null : { id, k, env: d.env === 'river' ? 'river' : 'sea', x, z, yaw: num(d.yaw, -7, 7) || 0, s: num(d.s, .3, 3) || 1, at: num(d.at, 0, 1e14) || 0, note: str(d.note, 40) }; });
  const shapeSet = (v) => { v = v || {}; const o = { mode: /^(auto|day|dawn|dusk|night)$/.test(v.mode) ? v.mode : 'auto', env: /^(auto|sea|river)$/.test(v.env) ? v.env : 'auto', max: num(v.max, 6, 60) || 0 }; if (v.snd === false) o.snd = false; if (v.buzz === false) o.buzz = false; if (v.wild === false) o.wild = false; if (v.bond && typeof v.bond === 'object') { o.bond = {}; let n = 0; for (const k in v.bond) if (n++ < 400 && /^[\w-]{1,40}$/.test(k) && num(v.bond[k], 0, 1e5)) o.bond[k] = num(v.bond[k], 0, 1e5); } if (v.duel && typeof v.duel === 'object') { o.duel = { w: num(v.duel.w, 0, 1e6) || 0, l: num(v.duel.l, 0, 1e6) || 0 }; } if (v.name) o.name = str(v.name, 12); if (v.tag) o.tag = str(v.tag, 16); if (v.plan && typeof v.plan === 'object') { const p = Object.keys(v.plan).filter((k) => /^\d{4}-\d\d-\d\d$/.test(k)).sort().slice(-40); if (p.length) { o.plan = {}; p.forEach((k) => (o.plan[k] = str(v.plan[k], 30))); } } if (Array.isArray(v.ate)) o.ate = v.ate.slice(-80).map((a) => ({ sp: FT.sp(a && a.sp) ? a.sp : '', len: num(a && a.len, .5, 2000), at: num(a && a.at, 0, 1e14) || 0 })).filter((a) => a.sp); if (v.fed && typeof v.fed === 'object') { o.fed = {}; for (const k in v.fed) if (FT.sp(k)) o.fed[k] = str(v.fed[k], 160); } return o; };
  const pack = (r) => { const o = {}; for (const k in r) if (k !== 'id' && r[k] !== '' && r[k] != null) o[k] = r[k]; return o; };
  const order = (a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : b.created - a.created);
  S.newId = (p) => (p || 'f') + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  /* ───── 뒤쪽 1: Claude 안 ───── */
  const claude = () => {
    let db = null, assets = null; const each = (d) => ({ id: d.id, d: d.data() });
    return {
      name: 'claude',
      async open(o) { use('assets').then((a) => { assets = a; o.upload(!!a); }); use('user').then(async (u) => { if (!u) return; const w = await u.can('data.write'), e = await u.canEdit(); o.perm(e || w === null, await u.isOwner()); }); db = await use('db'); return !!db; },
      watch: (c, f, bad) => db.collection(c).onSnapshot((q) => f(q.docs.map(each), q.metadata || {}), bad), watchDoc: (p, f, bad) => db.doc(p).onSnapshot((d) => f(d.data()), bad), set: (p, d) => db.doc(p).set(d), del: (p) => db.doc(p).delete(),
      upload: async (b) => { if (!assets) assets = await use('assets'); if (!assets) throw { code: 'not_granted' }; return (await assets.upload(b, { type: b.type })).id; }, src: (id) => '/_blob/' + id, toss: (id) => { if (assets) assets.delete(id).catch(() => {}); }, usage: async () => { const a = await use('assets'); return a ? (await a.list()).usage : null; },
    };
  };

  /* ───── 뒤쪽 2: 이 기기 ───── 문서마다 고친 때(t)를 남겨 나중에 다른 기기와 맞춘다 */
  const local = () => {
    let D = null; const mem = new Map(), W = [], ch = G.BroadcastChannel ? new BroadcastChannel('fish-dex') : null, urls = new Map(), hooks = new Set();
    const tx = (st, m, f) => new Promise((ok, no) => { const t = D.transaction(st, m), r = f(t.objectStore(st)); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error); t.onabort = () => no(t.error || { code: 'quota_exceeded' }); });
    const col = (p) => p.slice(0, p.indexOf('/')), list = (c) => [...mem.values()].filter((r) => !r.x && col(r.p) === c).map((r) => ({ id: r.p.slice(c.length + 1), d: r.d }));
    const tell = (p) => { const c = col(p); for (const w of W) if (w.c === c) w.f(list(c), {}); else if (w.p === p) w.f((mem.get(p) && !mem.get(p).x && mem.get(p).d) || undefined); };
    const news = (ps) => { const c = new Set(ps.map(col)); for (const w of W) if (w.c ? c.has(w.c) : ps.includes(w.p)) { if (w.c) w.f(list(w.c), {}); else { const r = mem.get(w.p); w.f((r && !r.x && r.d) || undefined); } } };
    const put = async (r) => { const o = mem.get(r.p); mem.set(r.p, r); try { await tx('docs', 'readwrite', (s) => s.put(r)); } catch (e) { if (o) mem.set(r.p, o); else mem.delete(r.p); throw { code: 'quota_exceeded' }; } tell(r.p); if (ch) ch.postMessage({ p: r.p }); hooks.forEach((h) => h(r)); };
    /* 다른 기기에서 고친 것보다 늘 늦은 때를 적는다: 기기 시계가 달라도 본 다음에 고친 쪽이 남게 */
    const at = (p) => Math.max(Date.now(), ((mem.get(p) || {}).t || 0) + 1), many = (l) => tx('docs', 'readwrite', (s) => { l.forEach((r) => s.put(r)); });
    const me = {
      name: 'local', hooks, mem,
      async open(o) { try { D = await new Promise((ok, no) => { const r = indexedDB.open('fish-dex', 1); r.onupgradeneeded = () => { r.result.createObjectStore('docs', { keyPath: 'p' }); r.result.createObjectStore('blobs', { keyPath: 'id' }); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); r.onblocked = () => no(r.error); }); } catch (e) { return false; } (await tx('docs', 'readonly', (s) => s.getAll())).forEach((r) => mem.set(r.p, r)); if (ch) ch.onmessage = async (e) => { const p = e.data && e.data.p, all = e.data && e.data.all; if (all) { const a = await tx('docs', 'readonly', (s) => s.getAll()); a.forEach((r) => mem.set(r.p, r)); return news(all); } if (!p) return; const r = await tx('docs', 'readonly', (s) => s.get(p)); if (r) { mem.set(p, r); tell(p); } }; o.perm(true, true); o.upload(true); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); return true; },
      watch(c, f) { W.push({ c, f }); setTimeout(() => f(list(c), {}), 0); }, watchDoc(p, f) { W.push({ p, f }); const r = mem.get(p); setTimeout(() => f(r && !r.x ? r.d : undefined), 0); },
      set: (p, d) => put({ p, d, t: at(p), s: 0 }), del: (p) => put({ p, d: null, x: 1, t: at(p), s: 0 }),
      applyAll: async (l) => { await many(l); l.forEach((r) => mem.set(r.p, r)); const ps = l.map((r) => r.p); news(ps); if (ch) ch.postMessage({ all: ps }); }, markAll: async (l) => { const o = l.filter((r) => { const n = mem.get(r.p); return n && n.t === r.t && !n.s; }).map((r) => { const n = mem.get(r.p); n.s = 1; return n; }); if (o.length) await many(o); },
      upload: async (b, id) => { id = id || S.newId('b') + Math.random().toString(36).slice(2, 8); await tx('blobs', 'readwrite', (s) => s.put({ id, b, t: Date.now(), s: 0 })).catch(() => { throw { code: 'quota_exceeded' }; }); hooks.forEach((h) => h({ blob: id })); return id; },
      blob: async (id) => { const r = await tx('blobs', 'readonly', (s) => s.get(id)); return r || null; }, blobs: () => tx('blobs', 'readonly', (s) => s.getAllKeys()), keep: (r) => tx('blobs', 'readwrite', (s) => s.put(r)),
      src(id) { if (!urls.has(id)) { const p = me.blob(id).then(async (r) => { if (!r && me.fetch) r = await me.fetch(id); if (!r) { urls.delete(id); return ''; } return URL.createObjectURL(r.b); }); urls.set(id, p); } return urls.get(id); },
      toss: (id) => { tx('blobs', 'readwrite', (s) => s.delete(id)).catch(() => {}); hooks.forEach((h) => h({ toss: id })); }, usage: async () => { const k = await me.blobs(), e = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : {}; return { files: k.length, bytes: e.usage || 0, maxBytes: e.quota || 0 }; },
    }; return me;
  };
  const back = (S.back = C && C.use ? claude() : G.indexedDB && /^(https?|chrome-extension|moz-extension):$/.test(location.protocol) ? local() : null);

  S.connect = async function () {
    if (!back) { S.state = 'none'; S.canWrite = false; return emit('state'); } if (back.name === 'claude' && !C.use) { S.state = 'none'; return emit('state'); }
    const slow = setTimeout(() => { if (S.state === 'loading') { S.slow = true; emit('state'); } }, 10000);
    const ok = await back.open({ upload: (v) => { S.canUpload = v; emit('state'); }, perm: (w, o) => { S.canWrite = w; S.owner = o; emit('state'); } }); if (!ok) { clearTimeout(slow); S.state = 'none'; S.canWrite = false; return emit('state'); }
    back.watch('catches', (docs, meta) => {
      const old = S.byId, m = new Map(); docs.forEach((q) => { if (q.d) m.set(q.id, shape(q.id, q.d)); }); S.byId = m; S.list = [...m.values()].sort(order); const first = S.state !== 'ready';
      /* 저장해 둔 옛 사본만 왔고 비어 있으면 아직 모르는 것이다 */
      if (first && !docs.length && meta.fromCache) return; S.stale = !!(meta.fromCache && !meta.hasPendingWrites); S.state = 'ready'; S.slow = false; clearTimeout(slow); S.last = old; emit('data');
    }, (e) => { clearTimeout(slow); S.state = S.state === 'ready' ? 'ready' : 'error'; S.lost = true; S.err = e && e.code; emit('state'); });
    back.watch('things', (docs) => { S.things = docs.map((q) => thing(q.id, q.d)).filter(Boolean).sort((a, b) => a.at - b.at); S.thingsReady = true; emit('things'); }, () => { S.noThings = true; emit('things'); });
    back.watchDoc('settings/main', (v) => { S.set = shapeSet(v); S.setReady = true; emit('set'); }, () => {});
  };

  const again = async (f) => { try { return await f(); } catch (e) { if (e && (e.code === 'unavailable' || e.code === 'store_unavailable')) { await new Promise((r) => setTimeout(r, 500 + Math.random() * 700)); return f(); } throw e; } };
  S.say = (e) => ({ quota_exceeded: '저장 공간이 꽉 찼어요. 오래된 사진 기록을 지우면 다시 넣을 수 있어요.', quota_or_state: '사진 저장 공간이 꽉 찼어요. 사진 없이 기록하거나 오래된 기록을 지워 주세요.', resource_exhausted: '잠깐 쉬었다가 다시 눌러 주세요.', rate_limited: '잠깐 쉬었다가 다시 눌러 주세요.', invalid_argument: '이 어항은 보기만 할 수 있어요.', not_granted: '이 어항은 보기만 할 수 있어요.', revoked: '연결이 끊겼어요. 페이지를 새로 열어 주세요.', too_large: '사진이 너무 커요. 다른 사진으로 해 주세요.', upstream_auth: '로그인이 풀렸어요. 다시 로그인해 주세요.' })[e && e.code] || '저장하지 못했어요. 신호가 잡히면 다시 눌러 주세요.';
  S.upload = (blob) => again(() => back.upload(blob));
  /* 같은 문서는 한 번에 하나씩 쓴다 */
  const q = new Map(), line = (id, f) => { const p = (q.get(id) || Promise.resolve()).catch(() => {}).then(f); q.set(id, p); p.finally(() => { if (q.get(id) === p) q.delete(id); }).catch(() => {}); return p; };
  const set = (p, d) => line(p, () => again(() => back.set(p, d))), del = (p) => line(p, () => again(() => back.del(p)));
  S.mine = new Set(); S.put = (r) => { S.mine.add(r.id); return set('catches/' + r.id, pack(r)); };
  S.edit = (id, p) => { const r = S.byId.get(id); if (!r) return Promise.reject({ code: 'invalid_argument' }); return S.put(Object.assign({}, r, p)); };
  S.remove = async (id, keep) => { const r = S.byId.get(id); await del('catches/' + id); if (r && !keep) S.toss([r.photo, r.cut], id); return r; };
  /* 이제 아무 기록도 쓰지 않는 사진은 지워서 자리를 비운다 */
  S.toss = (l, id) => { for (const a of l) if (a && !S.list.some((x) => x.id !== id && (x.photo === a || x.cut === a))) back.toss(a); };
  S.putThing = (t) => set('things/' + t.id, pack(t)); S.delThing = (id) => del('things/' + id);
  S.save = (p) => { const n = shapeSet(Object.assign({}, S.set, p)); S.set = n; emit('set'); if (!back || !S.canWrite || !S.setReady) return Promise.resolve(); return set('settings/main', n); };
  S.usage = async () => (back ? back.usage() : null);
  /* 사진 주소는 바로 나올 수도, 조금 뒤에 나올 수도 있다 */
  S.src = (id) => (back ? back.src(id) : ''); S.pic = (im, id) => { const u = S.src(id), no = () => im.dispatchEvent(new Event('error')); if (typeof u === 'string') im.src = u; else u.then((x) => { if (x) im.src = x; else no(); }, no); return im; };

  /* 오려낸 사진을 어항에서 쓸 캔버스로 */
  const cuts = new Map();
  S.cut = function (r) {
    if (!r.cut || r.art === 'draw') return null; const k = r.cut; if (cuts.has(k)) return cuts.get(k);
    const p = new Promise((ok) => { const im = new Image(); im.onload = () => { const z = Math.min(1, 760 / im.naturalWidth), c = FT.canvas(Math.max(1, Math.round(im.naturalWidth * z)), Math.max(1, Math.round(im.naturalHeight * z))); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); c.midY = r.cy || .5; c.headY = r.hy == null ? .1 : r.hy; ok(c); }; im.onerror = () => { cuts.delete(k); ok(null); }; S.pic(im, k); });
    cuts.set(k, p); return p;
  };
  S.keepCut = (id, c) => cuts.set(id, Promise.resolve(c));

  /* 쓰다 만 기록: 신호가 없는 바다에서 창이 닫혀도 남도록 이 기기에만 잠깐 둔다 */
  const box = () => new Promise((ok, no) => { try { const r = indexedDB.open('fish-draft', 1); r.onupgradeneeded = () => r.result.createObjectStore('d'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); } catch (e) { no(e); } });
  const tx = async (m, f) => { const d = await box(); return new Promise((ok, no) => { const t = d.transaction('d', m), r = f(t.objectStore('d')); t.oncomplete = () => { d.close(); ok(r && r.result); }; t.onerror = () => { d.close(); no(t.error); }; }); };
  S.draft = { get: () => tx('readonly', (s) => s.get('one')).catch(() => null), put: (v) => tx('readwrite', (s) => s.put(v, 'one')).catch(() => null), clear: () => tx('readwrite', (s) => s.delete('one')).catch(() => null) };
})(window);
