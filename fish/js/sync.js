/* 폰과 컴퓨터 맞추기. 우리 서버는 없다: 각자 자기 구글 드라이브의 숨은 앱 폴더에 적고, 같은 계정으로 연결한 기기끼리 읽어 간다.
   기기마다 파일 하나(d-기기.json)에 제가 아는 기록을 모두 적고 남의 파일은 읽기만 한다. 문서마다 고친 때(t)가 늦은 쪽이 남는다.
   사진은 파일 하나씩(b-사진번호). 사진 번호 → 드라이브 파일 번호는 d-기기.json의 b에 있다. */
(function (G) {
  'use strict';
  const FT = G.FT, S = FT.store, B = S.back, C = FT.CONF || {}, EXT = !!(G.chrome && G.chrome.identity && G.chrome.identity.launchWebAuthFlow); if (FT.sync && FT.sync.kind === 'box') return;
  const Y = (FT.sync = { can: !!(B && B.name === 'local' && C.google && !(FT.net && FT.net.on)), state: 'off', last: 0, peers: [] }); if (!Y.can) return;
  const T = C.test || {}, AUTH = T.auth || 'https://accounts.google.com/o/oauth2/v2/auth', API = T.api || 'https://www.googleapis.com/drive/v3', UP = T.up || 'https://www.googleapis.com/upload/drive/v3', SCOPE = 'https://www.googleapis.com/auth/drive.appdata', K = 'fish-sync', DOC = /^(catches|things|settings)\/[\w-]{1,64}$/;
  const load = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; } }, save = (o) => { const n = Object.assign(load(), o); try { localStorage.setItem(K, JSON.stringify(n)); } catch (e) { /* 저장이 막힌 창 */ } return n; };
  const rnd = () => [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(36)).join(''), wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const label = () => (EXT ? '컴퓨터(크롬)' : /Android/.test(navigator.userAgent) ? '안드로이드폰' : /iPhone|iPad/.test(navigator.userAgent) ? '아이폰' : '컴퓨터'); let me = load().dev; if (!me) { me = rnd().slice(0, 12); save({ dev: me }); }
  let listed = 0, hot = Date.now(), timer = 0, busy = false, again = false, off = false; const setState = (s) => { if (Y.state !== s) { Y.state = s; S.emit('sync'); } };

  /* ───── 구글 로그인 ───── 확장은 크롬이 창을 열어 주고, 웹과 앱은 구글에 다녀온다(link.html) */
  const home = () => (EXT ? G.chrome.identity.getRedirectURL('link') : new URL('link.html', location.href.split(/[?#]/)[0]).href);
  const url = (quiet, st) => { const q = new URLSearchParams({ client_id: C.google, redirect_uri: home(), response_type: 'token', scope: SCOPE, state: st }), w = load().who; if (quiet) q.set('prompt', 'none'); else if (!w) q.set('prompt', 'select_account'); if (w) q.set('login_hint', w); return AUTH + '?' + q; };
  const read = (u) => { const p = new URLSearchParams(String(u).split('#')[1] || ''); return { tok: p.get('access_token') || '', exp: +p.get('expires_in') || 0, state: p.get('state') || '', err: p.get('error') || '' }; };
  const got = (m) => { save({ tok: m.tok, exp: Date.now() + (m.exp - 90) * 1000, on: 1, bad: '' }); return m.tok; };
  const frame = (st) => new Promise((ok) => { const f = document.createElement('iframe'); f.hidden = true; const on = (e) => { if (e.origin === location.origin && e.source === f.contentWindow && e.data && e.data.link && e.data.link.state === st) end(e.data.link); }, t = setTimeout(() => end({ err: 'slow' }), 9000), end = (m) => { clearTimeout(t); removeEventListener('message', on); f.remove(); ok(m); }; addEventListener('message', on); f.src = url(true, st); document.body.append(f); });
  let getting = null;
  /* 열쇠는 한 시간쯤 간다. 다 되면 창을 띄우지 않고 새로 받아 보고, 안 되면 '다시 연결' 단추를 보인다 */
  const token = () => { const s = load(); if (s.tok && s.exp > Date.now()) return Promise.resolve(s.tok); if (!s.on) return Promise.resolve(''); return (getting = getting || renew().finally(() => { getting = null; })); };
  async function renew() { if (!navigator.onLine) throw { k: 'net' }; const st = rnd(); let m; if (EXT) { try { m = read(await G.chrome.identity.launchWebAuthFlow({ url: url(true, st), interactive: false })); } catch (e) { m = { err: 'quiet' }; } } else m = await frame(st); if (m.tok && (m.state === st)) return got(m); if (!EXT && calm()) { const ok = await fetch(API + '/files?spaces=appDataFolder&pageSize=1').then(() => true, () => false), l = load(); if (ok && Date.now() - (l.tried || 0) > 6e5) { save({ tried: Date.now() }); leave(true); await wait(8000); } } save({ bad: m.err || 'quiet' }); throw { k: 'rest' }; }
  /* 화면을 떠나도 되는 때: 막 열었거나 막 돌아왔고, 아무것도 열려 있지 않을 때 */
  let since = Date.now(), touched = false; const calm = () => !touched && Date.now() - since < 15000 && !document.hidden && !document.querySelector('.sheet') && !(FT.rod && FT.rod.on) && !(FT.adding && FT.adding()) && !(FT.bulkLeft && FT.bulkLeft());
  const leave = (quiet) => { const st = rnd(); try { localStorage.setItem('fish-link', JSON.stringify({ st, quiet: quiet ? 1 : 0, to: quiet ? location.hash : '#more' })); } catch (e) { return; } location.assign(url(quiet, st)); };

  /* ───── 드라이브 ───── */
  async function ask(u, o) {
    const t = await token(); if (!t) throw { k: 'off' }; let r; try { r = await fetch(u, Object.assign({}, o, { headers: Object.assign({ Authorization: 'Bearer ' + t }, o && o.headers) })); } catch (e) { throw { k: 'net' }; } if (r.ok) return r; if (r.status === 401) { save({ tok: '', exp: 0 }); throw { k: 'again' }; } if (r.status === 404) throw { k: 'gone' };
    const why = JSON.stringify(await r.json().catch(() => ({}))); throw { k: /storageQuota/i.test(why) ? 'full' : r.status === 429 || /rateLimit/i.test(why) ? 'slow' : r.status === 403 ? 'deny' : 'bad', n: r.status };
  }
  const json = async (u, o) => (await ask(u, o)).json(), ls = async (q) => { const o = []; let p = ''; do { const j = await json(`${API}/files?spaces=appDataFolder&pageSize=1000&fields=${encodeURIComponent('nextPageToken,files(id,name,modifiedTime)')}&q=${encodeURIComponent(q)}${p ? '&pageToken=' + encodeURIComponent(p) : ''}`); o.push(...(j.files || [])); p = j.nextPageToken; } while (p); return o; };
  const make = async (name, blob) => { const b = 'fish' + rnd(), body = new Blob([`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({ name, parents: ['appDataFolder'], mimeType: blob.type })}\r\n--${b}\r\nContent-Type: ${blob.type}\r\n\r\n`, blob, `\r\n--${b}--`]); return json(`${UP}/files?uploadType=multipart&fields=id,modifiedTime`, { method: 'POST', headers: { 'Content-Type': 'multipart/related; boundary=' + b }, body }); };
  const write = (id, blob) => json(`${UP}/files/${id}?uploadType=media&fields=id,modifiedTime`, { method: 'PATCH', headers: { 'Content-Type': blob.type }, body: blob });

  /* ───── 맞추기 ───── */
  const docs = () => [...B.mem.values()].filter((r) => DOC.test(r.p)), used = () => { const s = new Set(); docs().forEach((r) => { if (!r.x && r.d && r.p.startsWith('catches/')) [r.d.photo, r.d.cut].forEach((i) => i && s.add(i)); }); return s; };
  const sum = () => { let a = 0, n = 0; docs().forEach((r) => { n++; a = (a + r.t % 1e9 + r.p.length * 7) % 1e15; }); return n + '.' + a; };
  async function take(j, st) {
    if (!j || j.v !== 1 || !Array.isArray(j.docs)) return 0; const l = [], cap = Date.now() + 864e5;
    for (const r of j.docs) { if (!r || typeof r.p !== 'string' || !DOC.test(r.p) || typeof r.t !== 'number' || !(r.t > 0) || (!r.x && (!r.d || typeof r.d !== 'object'))) continue; const m = B.mem.get(r.p); if (m && (m.t > r.t || (m.t === r.t && (!!m.x === !!r.x ? JSON.stringify(m.d) >= JSON.stringify(r.x ? null : r.d) : m.x)))) continue; l.push(r.x ? { p: r.p, d: null, x: 1, t: Math.min(r.t, cap), s: 1 } : { p: r.p, d: r.d, t: Math.min(r.t, cap), s: 1 }); }
    if (l.length) await B.applyAll(l); let n = 0; if (j.b && typeof j.b === 'object') for (const k in j.b) if (/^[\w-]{8,80}$/.test(k) && typeof j.b[k] === 'string' && /^[\w-]{6,120}$/.test(j.b[k]) && !st.b[k]) { st.b[k] = j.b[k]; n++; } if (n && !l.length) S.emit('data'); return l.length;
  }
  async function round() {
    let st = load(); if (!st.on) return setState('off'); if (!st.b) st.b = {}; if (!st.o) st.o = {}; if (st.who == null) { const a = await json(API + '/about?fields=user(emailAddress)').catch(() => null); st = Object.assign(save({ who: (a && a.user && a.user.emailAddress) || '' }), { b: st.b, o: st.o }); }
    /* 1. 다른 기기가 적은 것 읽기: 새 기기가 있나는 가끔만, 아는 파일은 자주 본다 */
    let seen; if (Date.now() - listed > (Date.now() - hot < 3e5 ? (Object.keys(st.o).length ? 9e4 : 7e3) : Object.keys(st.o).length ? 3e5 : 6e4)) { const l = await ls("mimeType='application/json'"); listed = Date.now(); seen = l.filter((f) => /^d-[\w-]+\.json$/.test(f.name)); const mine = seen.filter((f) => f.name === `d-${me}.json`); st.f = mine.some((f) => f.id === st.f) ? st.f : mine.length ? mine[0].id : ''; const o = {}; seen.filter((f) => f.name !== `d-${me}.json`).forEach((f) => { o[f.id] = Object.assign(st.o[f.id] || { t: '' }, { d: f.name.slice(2, -5), now: f.modifiedTime }); }); st.o = o; }
    else await Promise.all(Object.keys(st.o).map(async (id) => { try { st.o[id].now = (await json(`${API}/files/${id}?fields=modifiedTime`)).modifiedTime; } catch (e) { if (e.k === 'gone') delete st.o[id]; else throw e; } }));
    let news = 0; for (const id in st.o) { const o = st.o[id]; if (o.t === o.now) continue; let j; try { j = await json(`${API}/files/${id}?alt=media`); } catch (e) { if (e.k === 'gone') { delete st.o[id]; continue; } if (e.k) throw e; continue; } news += await take(j, st); o.t = o.now; o.n = String(j.n || '').slice(0, 20); o.at = +j.at || 0; }
    if (news) hot = Date.now();
    /* 2. 내가 고친 것 적기. 받아 온 것뿐이면 천천히 */
    const own = docs().filter((r) => !r.s), s0 = sum(), put = async () => { const u = used(), b = {}; for (const k in st.b) if (u.has(k)) b[k] = st.b[k]; st.b = b; const sent = docs(), blob = new Blob([JSON.stringify({ v: 1, dev: me, n: label(), at: Date.now(), docs: sent.map((r) => (r.x ? { p: r.p, t: r.t, x: 1 } : { p: r.p, t: r.t, d: r.d })), b })], { type: 'application/json' }); let f; if (st.f) try { f = await write(st.f, blob); } catch (e) { if (e.k !== 'gone') throw e; } if (!f) f = await make(`d-${me}.json`, blob); st.f = f.id; st.sum = sum(); st.at = Date.now(); keep(st); await B.markAll(sent.filter((r) => own.includes(r))); };
    if (own.length || !st.f || (st.sum !== s0 && Date.now() - (st.at || 0) > 12e4)) { if (own.length) hot = Date.now(); await put(); } keep(st); Y.last = Date.now(); Y.peers = Object.values(st.o).map((o) => ({ n: o.n || '다른 기기', at: o.at || 0 })); setState('on');
    /* 3. 사진 올리기. 기록이 먼저 가고 사진이 따라간다 */
    const u = used(), have = new Set(await B.blobs()); let n = 0; for (const k of u) { if (st.b[k] || !have.has(k)) continue; const r = await B.blob(k); if (!r || !r.b) continue; const f = await make('b-' + k, r.b.type ? r.b : new Blob([r.b], { type: 'image/jpeg' })); st.b[k] = f.id; keep(st); if (++n >= 6) { again = true; break; } } if (n) await put();
    /* 4. 오래 안 쓴 기기의 파일은 치운다 (내용은 이미 내 파일에 다 들어 있다) */
    for (const id in st.o) if (st.o[id].at && st.o[id].at < Date.now() - 200 * 864e5) { await ask(`${API}/files/${id}`, { method: 'DELETE' }).catch(() => {}); delete st.o[id]; keep(st); }
  }
  const keep = (st) => save({ b: st.b, o: st.o, f: st.f, sum: st.sum, at: st.at }), lock = (f) => (navigator.locks ? navigator.locks.request('fish-sync', f) : f());
  async function go() {
    clearTimeout(timer); if (off || !load().on) return; if (busy) { again = true; return; } busy = true; again = false; let next = 0;
    try { await lock(round); } catch (e) { const k = e && e.k; if (!k) { if (G.ERR) G.ERR.push(String((e && e.stack) || e)); else console.error(e); } setState(k === 'again' ? Y.state : k === 'net' ? 'net' : k === 'rest' ? 'rest' : k === 'full' ? 'full' : k === 'off' ? 'off' : k === 'slow' ? Y.state : 'bad'); next = k === 'again' ? 500 : k === 'rest' || k === 'full' || k === 'deny' ? 6e5 : 30000; } busy = false;
    if (again) next = Math.min(next || 400, 400); plan(next || (Date.now() - hot < 6e5 ? 5000 : 10000));
  }
  const plan = (ms) => { clearTimeout(timer); if (!off && !document.hidden) timer = setTimeout(go, ms); };

  /* ───── 밖에서 쓰는 것 ───── */
  Y.join = async function () { save({ who: load().who || null }); if (!EXT) { leave(false); return; } setState('join'); const st = rnd(); let m; try { m = read(await G.chrome.identity.launchWebAuthFlow({ url: url(false, st), interactive: true })); } catch (e) { m = { err: 'closed' }; } if (m.tok && m.state === st) { got(m); listed = 0; off = false; hot = Date.now(); await go(); } else setState(load().on ? 'rest' : 'off'); return Y.state; };
  Y.now = () => { listed = 0; hot = Date.now(); return go(); };
  Y.leave = async function (wipe) { let ok = true; if (wipe) try { for (const f of await ls("name != ''")) await ask(`${API}/files/${f.id}`, { method: 'DELETE' }); } catch (e) { ok = false; } if (wipe && !ok) return false; off = true; clearTimeout(timer); const t = load().tok; if (t && wipe && !C.test) { const f = document.createElement('iframe'); f.name = 'bye'; f.hidden = true; const m = document.createElement('form'); m.method = 'post'; m.action = 'https://oauth2.googleapis.com/revoke'; m.target = 'bye'; const i = document.createElement('input'); i.name = 'token'; i.value = t; m.append(i); document.body.append(f, m); m.submit(); setTimeout(() => { f.remove(); m.remove(); }, 8000); } try { localStorage.setItem(K, JSON.stringify({ dev: me })); } catch (e) { /* 저장이 막힌 창 */ } for (const r of docs()) r.s = 0; Y.peers = []; setState('off'); off = false; return true; };
  Y.who = () => load().who || ''; B.fetch = async (id) => { const f = (load().b || {})[id]; if (!f || !load().on) return null; try { const b = await (await ask(`${API}/files/${f}?alt=media`)).blob(), r = { id, b, t: Date.now(), s: 1 }; await B.keep(r); return r; } catch (e) { return null; } };
  B.hooks.add((r) => { if (!load().on) return; if (r.toss) { const st = load(), f = st.b && st.b[r.toss]; if (f) { delete st.b[r.toss]; save({ b: st.b }); ask(`${API}/files/${f}`, { method: 'DELETE' }).catch(() => {}); } return; } hot = Date.now(); if (!document.hidden) { clearTimeout(timer); timer = setTimeout(go, 350); } else go(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(timer); return; } since = Date.now(); touched = false; listed = Math.min(listed, Date.now() - 24e4); if (Y.state === 'rest') save({ bad: '' }); plan(200); }); addEventListener('online', () => plan(200)); ['pointerdown', 'keydown'].forEach((e) => addEventListener(e, () => { touched = true; if (Date.now() - hot > 3e5) hot = Date.now() - 3e5; }, { passive: true, capture: true }));
  const boot = S.on(() => { if (S.state !== 'ready') return; boot(); const s = load(); if (!s.on) return; Y.state = 'join'; if (s.hi) { save({ hi: 0 }); setTimeout(() => FT.toast('연결했어요. 다른 기기에서도 같은 구글 계정으로 연결하면 같은 어항이 떠요.', { ms: 6000 }), 900); } go(); });
})(window);
