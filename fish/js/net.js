/* 우리 서버와 말하기, 그리고 폰과 컴퓨터 잇기. 주소(FT.CONF.api)가 비어 있으면 통째로 잔다.
   잇기: 기록과 사진은 이 기기에서 잠가서(AES-GCM) 보낸다. 열쇠는 여섯 자리 번호로 만난 두 기기가 직접 주고받아서 서버는 열어 볼 수 없다. */
(function (G) {
  'use strict';
  const FT = G.FT, { h, btn, icon, fill } = FT, S = FT.store, B = S.back, C = FT.CONF || {}, url = String(C.api || (/\.workers\.dev$/.test(location.hostname) ? location.origin : '')).replace(/\/+$/, ''), N = (FT.net = { on: !!url, sky: false });
  N.call = async function (m, p, body, au, raw) {
    if (!url) throw { k: 'off' }; let r; const c = new AbortController(), t = setTimeout(() => c.abort(), raw || (typeof body === 'string' && body.length > 1e5) ? 45000 : 15000);
    try { r = await fetch(`${url}/api/${p}`, { method: m, headers: Object.assign({}, au && { Authorization: 'Bearer ' + au }), body: body == null ? undefined : typeof body === 'string' ? body : JSON.stringify(body), signal: c.signal, credentials: 'omit' }); if (r.ok) return raw ? await r.text() : await r.json(); } catch (e) { throw { k: 'net' }; } finally { clearTimeout(t); }
    const j = await r.json().catch(() => ({})); throw { k: j.k || 'bad', s: r.status };
  };
  N.say = (e) => ({ net: '인터넷이 끊겼어요. 이어지면 다시 눌러 주세요.', slow: '너무 자주 눌렀어요. 잠시 뒤에 다시 해 주세요.', name: '그 별명은 쓸 수 없어요. 다른 별명으로 바꿔 주세요.', len: '그 어종치고 크기가 너무 커요. 크기를 확인해 주세요.', code: '맞는 번호가 없어요. 번호를 다시 확인해 주세요.', old: '번호가 지났어요. 새 번호를 만들어 주세요.', hid: '신고가 쌓여서 지금은 보낼 수 없어요.' }[e && e.k] || '지금은 서버가 쉬고 있어요. 잠시 뒤에 다시 해 주세요.');
  if (!N.on) return; const local = B && B.name === 'local';
  N.call('GET', 'ok').then((r) => { N.sky = !!r.sky; S.emit('sync'); }).catch(() => {});

  /* ───── 큰바다에서 쓰는 나 ───── 이름도 메일도 없이 번호 하나. 이은 기기끼리는 같은 번호를 쓴다 */
  const SEA = 'settings/sea', doc = () => { const r = local && B.mem.get(SEA); return r && !r.x && r.d && r.d.id ? r.d : null; }, tok = (d) => `m.${d.id}.${d.key}`;
  N.me = () => { const d = doc(); return d ? tok(d) : ''; }; N.id = () => { const d = doc(); return d ? d.id : ''; };
  let making = null; N.hi = () => { if (N.me()) return Promise.resolve(N.me()); return (making = making || N.call('POST', 'hi').then(async (r) => { await B.set(SEA, { id: r.id, key: r.key }); return N.me(); }).finally(() => { making = null; })); };
  N.bye = async () => { const t = N.me(); if (t) await N.call('DELETE', 'me', null, t).catch((e) => { if (e.k !== 'who') throw e; }); await B.del(SEA); };

  /* ───── 잠그고 열기 ───── */
  if (!local || !G.crypto || !crypto.subtle) return; const U = crypto.subtle, enc = (s) => new TextEncoder().encode(s), dec = (u) => new TextDecoder().decode(u);
  const b64 = (a) => { const u = new Uint8Array(a); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); }, un = (s) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < u.length; i++) u[i] = b.charCodeAt(i); return u; };
  const lock = async (k, u, tag) => { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await U.encrypt({ name: 'AES-GCM', iv, additionalData: enc(tag) }, k, u)), o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12); return b64(o); };
  const unlock = async (k, s, tag) => { const u = un(s); return new Uint8Array(await U.decrypt({ name: 'AES-GCM', iv: u.subarray(0, 12), additionalData: enc(tag) }, k, u.subarray(12))); };
  const aes = (raw) => U.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']), pair = () => U.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveKey']), pub = async (k) => b64(await U.exportKey('raw', k.publicKey)), meet = async (k, their) => U.deriveKey({ name: 'ECDH', public: await U.importKey('raw', un(their), { name: 'ECDH', namedCurve: 'P-256' }, false, []) }, k.privateKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);

  /* ───── 맞추기 ───── sync.js(구글 드라이브)와 같은 얼굴을 한다 */
  const Y = (FT.sync = { can: true, kind: 'box', state: 'off', last: 0, peers: [] }), K = 'fish-box', DOC = /^(catches|things|settings)\/[\w-]{1,64}$/, EXT = location.protocol === 'chrome-extension:';
  const load = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; } }, save = (o) => { const n = Object.assign(load(), o); try { localStorage.setItem(K, JSON.stringify(n)); } catch (e) { /* 저장이 막힌 창 */ } return n; }, rid = () => [...crypto.getRandomValues(new Uint8Array(9))].map((b) => 'abcdefghijkmnpqrstuvwxyz23456789'[b & 31]).join('');
  let dev = load().dev; if (!dev) { dev = rid(); save({ dev }); } const label = () => (EXT ? '컴퓨터(크롬)' : FT.app ? '폰 앱' : /Android/.test(navigator.userAgent) ? '안드로이드폰' : /iPhone|iPad/.test(navigator.userAgent) ? '아이폰' : '컴퓨터');
  const setState = (s) => { if (Y.state !== s) { Y.state = s; S.emit('sync'); } }, auth = (st) => `b.${st.id}.${st.key}`; let kc = null, kk = ''; const keyOf = async (st) => { if (kk !== st.ek) { kc = await aes(un(st.ek)); kk = st.ek; } return kc; };
  const docs = () => [...B.mem.values()].filter((r) => DOC.test(r.p)), pics = (l) => { const o = []; l.forEach((r) => { if (!r.x && r.d && r.p.startsWith('catches/')) [r.d.cut, r.d.photo].forEach((i) => i && o.push(i)); }); return o; }, live = () => new Set(pics(docs()));
  async function take(l, k) {
    const a = []; let n = 0; for (const [p, t, x, v] of l) {
      if (!DOC.test(p) || !(t > 0)) continue; let d = null; if (!x) { try { d = JSON.parse(dec(await unlock(k, v, p))); } catch (e) { continue; } if (!d || typeof d !== 'object') continue; } const m = B.mem.get(p); if (m && m.t > t) continue;
      if (m && m.t === t) { const same = !!m.x === !!x && (x || JSON.stringify(m.d) === JSON.stringify(d)); if (same) { if (!m.s) a.push(Object.assign({}, m, { s: 1 })); continue; } if (m.x || (!x && JSON.stringify(m.d) > JSON.stringify(d))) { a.push(Object.assign({}, m, { t: t + 1, s: 0 })); continue; } }
      if (p === SEA && m && m.d && d && m.d.id !== d.id) N.call('DELETE', 'me', null, tok(m.d)).catch(() => {}); a.push(x ? { p, d: null, x: 1, t, s: 1 } : { p, d, t, s: 1 }); n++;
    } if (a.length) await B.applyAll(a); return n;
  }
  const push = async (st, k, id) => { const r = await B.blob(id); if (!r || !r.b) return false; const t = enc(r.b.type || 'image/jpeg'), b = new Uint8Array(await r.b.arrayBuffer()), u = new Uint8Array(1 + t.length + b.length); u[0] = t.length; u.set(t, 1); u.set(b, 1 + t.length); if (u.length > 1.38e6) return true; await N.call('PUT', `box/pic/${id}?d=${dev}`, await lock(k, u, 'b-' + id), auth(st)); return true; };
  const miss = new Map(); async function pull(id) {
    const st = load(); if (!st.on) return null; try { const u = await unlock(await keyOf(st), await N.call('GET', 'box/pic/' + id, null, auth(st), true), 'b-' + id), n = u[0], r = { id, b: new Blob([u.subarray(1 + n)], { type: dec(u.subarray(1, 1 + n)) }), t: Date.now(), s: 1 }; await B.keep(r); miss.delete(id); const s = load(); (s.up = s.up || {})[id] = 1; save({ up: s.up }); return r; }
    catch (e) { const m = miss.get(id); if (e && e.k === 'gone' && !(m && m.asked)) N.call('POST', 'box/want', { ids: [id], d: dev }, auth(st)).catch(() => {}); miss.set(id, { asked: !!(e && e.k === 'gone') || !!(m && m.asked), n: (m ? m.n : 0) + 1, at: Date.now() }); return null; }
  }
  B.fetch = pull; let hot = Date.now(), hi = 0, busy = false, again = false, timer = 0, off = false;
  async function round() {
    let st = load(); if (!st.on) return setState('off'); const k = await keyOf(st), a = auth(st); if (!st.up) st.up = {}; let j, news = 0;
    do { j = await N.call('GET', 'box/docs?since=' + (st.q || 0), null, a); news += await take(j.docs || [], k); st = save({ q: j.seq }); } while (j.more); if (news) hot = Date.now(); Y.peers = (j.dev || []).filter((d) => d.id !== dev).map((d) => ({ n: d.n || '다른 기기', at: d.at })); const up = st.up || {};
    const use = live(), have = new Set(await B.blobs()), own = docs().filter((r) => !r.s), send = async (id) => { if (await push(st, k, id)) { up[id] = 1; save({ up }); } };
    for (const id of j.want || []) if (have.has(id) && use.has(id)) await send(id);
    /* 새 물고기는 사진이 먼저 간다: 다른 기기에 뜰 때 바로 그 모습이게 */
    for (const id of pics(own.slice(-4)).filter((i) => have.has(i) && !up[i])) await send(id);
    if (own.length || Date.now() - hi > 18e5) { if (own.length) hot = Date.now(); let i = 0; do { const part = own.slice(i, i + 50); await N.call('POST', 'box/docs', { dev: { id: dev, n: label() }, docs: await Promise.all(part.map(async (r) => (r.x ? [r.p, r.t, 1] : [r.p, r.t, 0, await lock(k, enc(JSON.stringify(r.d)), r.p)]))) }, a); if (part.length) await B.markAll(part); i += 50; } while (i < own.length); hi = Date.now(); }
    Y.last = Date.now(); setState('on'); let n = 0; for (const id of use) { if (up[id] || !have.has(id)) continue; await send(id); if (++n >= 5) { again = true; break; } }
    let came = 0; for (const [id, m] of [...miss].slice(0, 8)) { if (!use.has(id)) { miss.delete(id); continue; } if (Date.now() - m.at < Math.min(6e5, 3000 * m.n * m.n)) continue; if (await pull(id)) came++; } if (came) S.emit('data'); for (const id in up) if (!use.has(id)) { delete up[id]; save({ up }); }
  }
  const once = (f) => (navigator.locks ? navigator.locks.request('fish-box', f) : f()), plan = (ms) => { clearTimeout(timer); if (!off && !document.hidden) timer = setTimeout(go, ms); };
  async function go() {
    clearTimeout(timer); if (off || !load().on) return; if (busy) { again = true; return; } busy = true; again = false; let next = 0;
    try { await once(round); } catch (e) { const k = e && e.k; if (!k) { if (G.ERR) G.ERR.push(String((e && e.stack) || e)); else console.error(e); } if (k === 'who') { save({ on: 0 }); setState('gone'); } else setState(k === 'net' ? 'net' : 'bad'); next = k === 'slow' ? 6e4 : 2e4; } busy = false; const w = Date.now() - hot; if (again) next = next || 400; plan(next || (rung && !miss.size ? 6e5 : w < 18e4 ? 5000 : w < 6e5 ? 12000 : w < 36e5 ? 40000 : 18e4)); if (Y.state === 'on') listen();
  }
  /* 종: 새 기록이 오면 서버가 알려 준다. 종이 안 되는 곳에서는 전처럼 가끔 물어본다 */
  let bell = null, rung = 0, tries = 0, bt = 0, beat = 0, alive = 0;
  const hush = () => { clearTimeout(bt); clearInterval(beat); bt = 0; rung = 0; const b = bell; bell = null; if (b) try { b.close(); } catch (e) { /* 아직 안 이어진 선 */ } };
  const listen = () => {
    const st = load(); if (bell || bt || off || !st.on || document.hidden || !G.WebSocket) return; let w; try { w = new WebSocket(`${url.replace(/^http/, 'ws')}/api/box/bell?d=${dev}`, ['box', auth(st)]); } catch (e) { return; } bell = w;
    w.onopen = () => { if (bell !== w) return; rung = 1; tries = 0; alive = Date.now(); clearInterval(beat); beat = setInterval(() => { if (Date.now() - alive > 13e4) return w.close(); try { w.send('ping'); } catch (e) { /* 곧 닫힌다 */ } }, 5e4); if (!busy) plan(300); };
    w.onmessage = (e) => { alive = Date.now(); if (e.data !== 'new') return; if (busy) again = true; else plan(60); };
    w.onclose = () => { if (bell !== w) return; clearInterval(beat); bell = null; const was = rung; rung = 0; bt = setTimeout(() => { bt = 0; listen(); }, Math.min(3e5, 4000 * 2 ** tries++)); if (was && !busy) plan(5000); };
  };
  const start = async (o) => { kk = ''; miss.clear(); for (const r of docs()) r.s = 0; save(Object.assign({ on: 1, q: 0, up: {} }, o)); off = false; hot = Date.now(); hi = 0; Y.state = 'join'; S.emit('sync'); await go(); };
  /* 아직 안 이었으면 내 자리를 새로 만든다 */
  const mk = async () => { if (!load().on) { const r = await N.call('POST', 'box'), ek = b64(crypto.getRandomValues(new Uint8Array(32))); await start({ id: r.id, key: r.key, ek }); } return load(); };
  /* 컴퓨터 배경화면 주소: # 뒤는 서버로 가지 않는다. 그 화면을 연 컴퓨터만 열쇠를 읽는다 */
  Y.link = async () => { const st = await mk(); return `${url}/wall.html#j=${encodeURIComponent(btoa([st.id, st.key, st.ek].join(' ')))}`; };
  const HASH = FT.bgonly ? location.hash : '', fromLink = () => { const m = /^#j=([\w%+/=-]{40,400})$/.exec(HASH); if (!m) return false; try { const [id, key, ek] = atob(decodeURIComponent(m[1])).split(' '); if (!id || !key || un(ek).length !== 32 || (load().on && load().id === id)) return false; start({ id, key, ek }); return true; } catch (e) { return false; } };
  Y.now = () => { hot = Date.now(); return go(); }; Y.who = () => ''; Y.on = () => !!load().on;
  Y.leave = async (wipe) => { const st = load(); if (wipe && st.on) { try { await N.call('DELETE', 'box', null, auth(st)); } catch (e) { if (e.k !== 'who') return false; } } off = true; clearTimeout(timer); hush(); try { localStorage.setItem(K, JSON.stringify({ dev })); } catch (e) { /* 저장이 막힌 창 */ } Y.peers = []; setState('off'); off = false; return true; };
  B.hooks.add((r) => { if (!load().on) return; if (r.toss) { const st = load(), up = st.up || {}; delete up[r.toss]; save({ up }); N.call('POST', 'box/toss', { ids: [r.toss] }, auth(st)).catch(() => {}); return; } if (r.blob) return; hot = Date.now(); if (document.hidden) go(); else { clearTimeout(timer); timer = setTimeout(go, 300); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { hush(); return clearTimeout(timer); } hot = Math.max(hot, Date.now() - 12e4); plan(150); }); addEventListener('online', () => plan(200));
  const boot = S.on(() => { if (S.state !== 'ready') return; boot(); if (fromLink()) return; if (load().on) { Y.state = 'join'; go(); } });

  /* ───── 여섯 자리 번호 ───── */
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)), big = (c) => h('div.code6', { 'aria-label': '연결 번호 ' + c.split('').join(' ') }, c.split('').map((d, i) => h('b' + (i === 3 ? '.gap3' : ''), d)));
  Y.give = async function () {
    let dead = false; const box = h('div.pairbox', h('p', { role: 'status' }, '번호를 만드는 중이에요.')), sh = FT.sheet({ view: { title: '다른 기기 잇기', kids: [box] }, ongone: () => { dead = true; } });
    try {
      const st = await mk(), a = auth(st), p = await N.call('POST', 'pair', {}, a), k = await pair(), left = h('span'); if (dead) return;
      fill(box, h('ol.steps', ['다른 기기에서도 이 앱을 열어요. 컴퓨터는 크롬 확장이나 웹 주소로 열면 돼요.', '나 › 폰과 컴퓨터 잇기 › 번호 넣기를 눌러요.', '이 번호를 넣어요.'].map((t) => h('li', h('span', t)))), big(p.c), h('p.dim.center', { role: 'status' }, left)); const tick = () => { const s = Math.max(0, Math.round((p.exp - Date.now()) / 1000)); left.textContent = s ? `기다리는 중이에요. ${Math.floor(s / 60)}분 ${String(s % 60).padStart(2, '0')}초 남았어요.` : ''; }; let q = null;
      while (!dead) { tick(); if (Date.now() > p.exp) throw { k: 'old' }; for (let i = 0; i < 2 && !dead; i++) { await wait(1000); tick(); } if (dead) return; q = await N.call('GET', 'pair?c=' + p.c, null, a).catch((e) => { if (e.k === 'net') return null; throw e; }); if (q && q.pub) break; } if (dead) return; FT.snd('ding'); FT.buzz && FT.buzz(20);
      const yes = await new Promise((ok) => { fill(box, h('p.big', h('b', `${q.n || '다른 기기'}`), '에서 이 번호를 넣었어요. 내 기기가 맞나요?'), h('p.dim', '맞다고 하면 두 기기가 같은 기록과 사진을 봐요.'), h('div.row.wrap', btn('맞아요, 이어요', { icon: 'link', cls: 'go', id: 'pair-yes', on: () => ok(true) }), btn('아니에요', { on: () => ok(false) }))); const t = setInterval(() => { if (dead) { clearInterval(t); ok(false); } }, 300); }); if (!yes) return sh.close();
      const w = await lock(await meet(k, q.pub), enc(JSON.stringify({ id: st.id, key: st.key, ek: st.ek })), 'pair' + p.c); await N.call('POST', 'pair/give', { c: p.c, pub: await pub(k), w }, a); hot = Date.now(); go(); sh.close(); FT.toast('이었어요. 이제 어느 기기에서 넣어도 같이 떠요.', { ms: 5000 });
    } catch (e) { if (!dead) fill(box, h('p', N.say(e)), h('div.row', btn('새 번호 만들기', { cls: 'go', on: () => { sh.close(); Y.give(); } }))); }
  };
  Y.take = function () {
    let dead = false; const inp = h('input', { type: 'text', inputmode: 'numeric', maxlength: 7, autocomplete: 'one-time-code', placeholder: '000 000', 'aria-label': '연결 번호 여섯 자리', id: 'pair-in' }), say = h('p.dim', { role: 'status' }, '이미 쓰던 기기에서 번호 만들기를 누르면 여섯 자리 번호가 나와요.'), b = btn('잇기', { icon: 'link', cls: 'go', id: 'pair-go', on: () => run() }), sh = FT.sheet({ view: { title: '번호 넣기', kids: [h('div.pairbox', say, inp)], actions: [b] }, ongone: () => { dead = true; } });
    const run = async () => {
      const c = inp.value.replace(/\D/g, ''); if (c.length !== 6) { say.textContent = '여섯 자리 숫자를 넣어 주세요.'; return inp.focus(); } b.disabled = inp.disabled = true; try {
        const k = await pair(), r = await N.call('POST', 'pair/join', { c, pub: await pub(k), n: label() }); say.textContent = '번호를 만든 기기에서 "맞아요, 이어요"를 눌러 주세요.'; let g = null; const end = Date.now() + 5 * 6e4; while (!dead) { await wait(1500); if (Date.now() > end) throw { k: 'old' }; g = await N.call('GET', `pair/got?c=${c}&j=${r.j}`).catch((e) => { if (e.k === 'net') return null; throw e; }); if (g && g.w) break; } if (dead) return;
        const o = JSON.parse(dec(await unlock(await meet(k, g.pub), g.w, 'pair' + c))), had = S.list.length; say.textContent = '기록을 받아 오는 중이에요.'; if (load().on) await Y.leave(false); await start({ id: o.id, key: o.key, ek: o.ek }); if (Y.state !== 'on') throw { k: 'net' }; sh.close(); FT.snd('splash'); FT.toast(S.list.length > had ? `이었어요. 물고기 ${S.list.length - had}마리가 건너왔어요.` : '이었어요. 이제 어느 기기에서 넣어도 같이 떠요.', { ms: 5000 });
      } catch (e) { b.disabled = inp.disabled = false; say.textContent = N.say(e); inp.select(); }
    }; inp.addEventListener('input', () => { const d = inp.value.replace(/\D/g, '').slice(0, 6); inp.value = d.length > 3 ? d.slice(0, 3) + ' ' + d.slice(3) : d; if (d.length === 6) run(); }); inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') run(); }); setTimeout(() => inp.focus(), 60);
  };
  const ago = (t) => { const m = Math.floor((Date.now() - t) / 6e4); return m < 1 ? '방금' : m < 60 ? `${m}분 전` : m < 1440 ? `${Math.floor(m / 60)}시간 전` : `${Math.floor(m / 1440)}일 전`; };
  Y.draw = function (el) {
    const t = h('h2', '폰이랑 컴퓨터 연결'), st = Y.state, pl = '기록과 사진은 이 기기에서 잠근 채로 오가서, 만든 사람도 열어 볼 수 없어요.'; el.hidden = false;
    if (st === 'off' || st === 'gone') return fill(el, t, st === 'gone' && h('p', { role: 'status' }, '다른 기기에서 연결을 지웠어요. 기록은 이 기기에 그대로 있어요.'), h('p', '폰에서 넣은 물고기가 컴퓨터 바다에도 바로 뛰어들어요. 가입 없이 여섯 자리 번호만 있으면 돼요.'), h('div.row.wrap', btn('번호 만들기', { icon: 'link', cls: 'go', id: 'link-give', on: Y.give }), btn('번호 넣기', { id: 'link-take', on: Y.take })), h('p.small.dim', pl));
    const say = { join: '연결하는 중이에요.', on: `이어져 있어요. ${ago(Y.last)} 맞췄어요.`, net: '인터넷이 끊겨서 잠깐 쉬고 있어요. 이어지면 알아서 맞춰요.', bad: '지금은 맞추지 못했어요. 알아서 다시 해 볼게요.' }[st];
    fill(el, t, h('p', { role: 'status' }, say), st === 'on' && h('p.small.dim', { style: 'margin-top:-6px' }, Y.peers.length ? `같이 쓰는 기기: ${Y.peers.map((p) => `${p.n} (${ago(p.at)})`).join(', ')}` : '아직 이 기기 하나예요. 번호를 만들어 다른 기기에 넣어 주세요.'), h('div.row.wrap', btn(Y.peers.length ? '기기 더하기' : '번호 만들기', { icon: 'link', cls: Y.peers.length ? '' : 'go', id: 'link-give', on: Y.give }), btn('지금 맞추기', { on: async () => { await Y.now(); if (Y.state === 'on') FT.toast('방금 맞췄어요.'); } }), btn('연결 끊기', { cls: 'bare', on: () => { const sh = FT.sheet({ view: { title: '연결을 끊을까요?', kids: h('p', '이 기기에 있는 기록은 그대로 남아요. 서버에 잠가 둔 것까지 지우면 다른 기기와도 더는 이어지지 않아요.'), actions: [btn('이 기기만 끊기', { cls: 'go', on: async () => { await Y.leave(false); sh.close(); FT.toast('연결을 끊었어요.'); } }), btn('서버에서도 지우기', { on: async (e) => { const q = e.currentTarget; q.disabled = true; const ok = await Y.leave(true); q.disabled = false; FT.toast(ok ? '서버에 잠가 둔 기록을 지우고 연결을 끊었어요.' : '지우지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.', { bad: !ok }); if (ok) sh.close(); } })] } }); } })), h('p.small.dim', pl));
  };
  void icon;
})(window);
