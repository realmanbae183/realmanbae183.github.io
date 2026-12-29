/* 컴퓨터 앱: 설치 안내, 배경화면 어항 켜고 끄기, 새 물고기를 배경화면으로 보내기 */
(function (G) {
  'use strict';
  const FT = G.FT, h = FT.h, S = FT.store, { btn, icon, fill } = FT, HOME = '~/FishTank', NOTE = HOME + '/fishtank.json', wait = (n) => new Promise((r) => setTimeout(r, n));
  /* D 컴퓨터 기능, app 설치된 앱 창인가, perm 허용 상태, mark 이 컴퓨터에 깔아 둔 어항의 쪽지, run 지금 켜져 있나 */
  let D, app = false, win = false, perm = '', mark = null, run = false, st = {}, busy = '', err = '', inst = '', dir = '', fish = null, box = null, known = null, timer = 0, sent = '', tried = 0;
  const mine = new Set(), kept = new Set(), mem = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) { /* 저장을 막아 둔 창 */ } } };
  const fail = (say, more) => Object.assign(new Error(say), { say, more });
  const tell = (e) => { if (e && e.say) return e; const m = String((e && e.message) || ''), c = m.split(':')[0]; return fail({ ENOTSUP: '이 창을 앞에 띄운 채로 다시 눌러 주세요.', EPERM: '허용을 받지 못해서 켤 수 없어요.', ENOSPC: '컴퓨터 저장 공간이 모자라요.', EAGAIN: '잠깐 뒤에 다시 눌러 주세요.', EBUSY: '잠깐 뒤에 다시 눌러 주세요.', ENOSYS: '이 컴퓨터에서는 앱이 파일을 쓰거나 프로그램을 켤 수 없게 되어 있어요.' }[c] || '하다가 막혔어요. 다시 눌러 주세요.', m.slice(0, 200)); };
  const kit = () => (FT.KIT ? Promise.resolve(FT.KIT) : new Promise((ok, no) => { const s = document.createElement('script'), bad = () => no(fail('배경화면 파일을 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.')); s.src = 'js/wallkit.js'; s.onload = () => (FT.KIT ? ok(FT.KIT) : bad()); s.onerror = bad; document.head.append(s); }));
  const sh = (cmd, ms) => D.childProcess.exec(cmd, { cwd: dir, timeout: ms || 20000 }), exe = (a) => sh(`"${dir}\\FishWall.exe" ${a}`), read = async (f) => { try { return JSON.parse(await D.fs.readFile(HOME + '/' + f, 'utf8')); } catch (e) { return null; } };

  /* ───── 앱 아이콘 ───── */
  async function tile(n) {
    const c = FT.canvas(n, n), g = c.getContext('2d'), w = g.createLinearGradient(0, 0, 0, n); g.beginPath(); g.roundRect(n * .03, n * .03, n * .94, n * .94, n * .22); g.clip(); w.addColorStop(0, '#5fb8b0'); w.addColorStop(.3, '#2b8a8a'); w.addColorStop(1, '#0d4650'); g.fillStyle = w; g.fillRect(0, 0, n, n);
    g.fillStyle = 'rgba(255,255,255,.13)'; [[.2, .1], [.52, .16], [.8, .08]].forEach(([x, k]) => { g.beginPath(); g.moveTo(n * x, 0); g.lineTo(n * (x + k), 0); g.lineTo(n * (x + k - .3), n); g.lineTo(n * (x - .34), n); g.fill(); });
    const p = FT.canvas(n * 1.04, n * .7), sp = FT.sp('chamdom'); let r = null; try { r = FT.shot3(sp, p.width, p.height, { pad: .02, ss: n < 128 ? 4 : 2 }); } catch (e) { r = null; } if (r) { const q = p.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(r.c, 0, 0, r.W, r.H, 0, 0, p.width, p.height); } else await FT.portrait(p, sp, { pad: .02 }); g.save(); g.translate(n * .5, n * .56); g.rotate(-.16); g.shadowColor = 'rgba(0,30,34,.5)'; g.shadowBlur = n * .05; g.shadowOffsetY = n * .02; g.drawImage(p, -p.width / 2, -p.height / 2); g.restore(); return c.toDataURL('image/png');
  }

  /* ───── 물고기 보내기: data.js 한 장과 오려낸 그림들(cut/이름.js) ───── */
  const cutName = (id) => id.replace(/[^\w-]/g, '_') + '.js', ready = () => app && win && perm === 'granted' && mark;
  function letter() {
    const L = S.list, big = L.reduce((a, r) => (r.len && (!a || r.len > a.len) ? r : a), null), lite = (r) => r && { name: FT.nameOf(r), len: r.len, at: r.at, place: r.place };
    return { v: 2, mode: S.set.mode, env: S.set.env || 'auto', things: S.things.map((q) => ({ id: q.id, k: q.k, env: q.env, x: q.x, z: q.z, yaw: q.yaw, s: q.s, at: q.at })), kinds: new Set(L.map((r) => r.sp || r.name)).size, total: L.length, last: lite(L[0]) || null, best: lite(big) || null, fish: fish.map((f) => { const r = S.byId.get(f.key); return { key: r.id, sp: r.sp, name: FT.nameOf(r), len: r.len, at: r.at, place: r.place, img: f.img ? cutName(r.cut) : '', cy: r.cy, hy: r.hy }; }) };
  }
  async function send() {
    if (!ready() || !fish || S.state !== 'ready' || fish.some((f) => !S.byId.has(f.key))) return false; const list = fish, p = letter(), key = JSON.stringify(p); if (key === sent) return true;
    for (const f of list) { if (!f.img) continue; const n = cutName(S.byId.get(f.key).cut); if (kept.has(n)) continue; await D.fs.writeFile(`${HOME}/cut/${n}`, `FT.CUT(${JSON.stringify(n)},${JSON.stringify(f.img.toDataURL('image/webp', .92))});\n`, 'utf8'); kept.add(n); }
    await D.fs.writeFile(HOME + '/data.js', `FT.WALL(${JSON.stringify(Object.assign({ at: Date.now() }, p)).replace(/</g, '\\u003c').replace(/[\u2028\u2029]/g, ' ')});\n`, 'utf8'); sent = key;
    const use = new Set(p.fish.map((f) => f.img)); for (const n of [...kept]) if (!use.has(n)) { kept.delete(n); await D.fs.rm(`${HOME}/cut/${n}`, { force: true }).catch(() => {}); } return true;
  }
  let line = Promise.resolve(); const sync = () => (line = line.catch(() => {}).then(send));
  FT.stocked = (l) => { fish = l; clearTimeout(timer); timer = setTimeout(() => sync().catch((e) => { console.error(e); if (tried++ < 3) timer = setTimeout(() => FT.stocked(fish), 4000); }), 900); };

  /* 폰에서 새 물고기가 오면 알려 준다 */
  async function news() {
    if (S.state !== 'ready' || S.stale) return; const now = new Set(S.list.map((r) => r.id)), n = known ? S.list.filter((r) => !known.has(r.id) && !mine.has(r.id)) : []; known = now; if (!n.length || !run || mem.get('fish-bell') === '0') return;
    try { if ((await D.permissions.state('notifications')) !== 'granted') return; const t = (r) => FT.nameOf(r) + (r.len ? ' ' + FT.cm(r.len) : ''); await D.notification.show({ body: (n.length === 1 ? `새 물고기가 들어왔어요: ${t(n[0])}` : `새 물고기 ${n.length}마리가 들어왔어요: ${n.slice(0, 5).map(t).join(', ')}`).slice(0, 280) }); } catch (e) { console.error(e); }
  }
  async function tray() {
    try { if (!run) return await D.tray.remove(); if ((await D.permissions.state('menu-bar')) !== 'granted') return; await D.tray.set({ icon: await tile(64), iconIsTemplate: false, toolTip: '새로 등록한 물고기를 배경화면에 보내고 있어요', menu: [{ label: '내 어항 열기', click: () => D.window.show().catch(() => {}) }, { label: '물고기 등록', click: () => { D.window.show().catch(() => {}); FT.go('add'); } }, { type: 'separator' }, { label: '배경화면 끄기', click: off }] }); } catch (e) { console.error(e); }
  }

  /* ───── 상태 ───── */
  async function look() {
    try { perm = await D.permissions.state('full-access'); } catch (e) { perm = 'unavailable'; }
    if (perm === 'granted') { dir = dir || (await D.os.homedir()).replace(/[\\/]+$/, '') + '\\FishTank'; mark = await read('fishtank.json'); if (mark && mark.app !== 'my-fish-dex') mark = null; if (mark) { const was = run; try { run = (await exe('status')).code === 0; } catch (e) { run = false; } st = (await read('state.json')) || {}; if (run !== was) tray(); } else run = false; }
    draw();
  }
  async function job(say, f) { if (busy) return; busy = say; err = ''; draw(); try { await f(); } catch (e) { console.error(e); err = tell(e); } busy = ''; draw(); }
  const step = (t) => { busy = t; draw(); };

  /* ───── 켜기 ───── */
  async function build() {
    let c; for (const a of ['Framework64', 'Framework']) { c = await sh(`"%WINDIR%\\Microsoft.NET\\${a}\\v4.0.30319\\csc.exe" /nologo /target:winexe /codepage:65001 /optimize+ "/out:${dir}\\FishWall.exe" "${dir}\\FishWall.cs"`, 60000); if (c.code === 0) return; }
    throw fail('배경화면 프로그램을 만들지 못했어요. 윈도우 업데이트를 마친 뒤 다시 눌러 주세요.', `csc ${c.code}`);
  }
  const on = () => job('허용을 기다리고 있어요', async () => {
    if (perm !== 'granted') { perm = (await D.permissions.request(['full-access']))['full-access']; if (perm !== 'granted') return; }
    step('어항 파일을 넣고 있어요'); const k = await kit(); dir = (await D.os.homedir()).replace(/[\\/]+$/, '') + '\\FishTank'; mark = await read('fishtank.json'); if (mark && mark.app !== 'my-fish-dex') mark = null;
    if (!mark && (await D.fs.exists(HOME)) && (await D.fs.readdir(HOME)).length) throw fail('내 폴더에 이름이 FishTank인 다른 폴더가 있어요. 그 폴더 이름을 바꾼 뒤 다시 눌러 주세요.');
    await D.fs.mkdir(HOME + '/cut', { recursive: true });
    if (!mark || mark.v !== k.v || !(await D.fs.exists(HOME + '/FishWall.exe'))) {
      const note = (v) => D.fs.writeFile(NOTE, JSON.stringify({ app: 'my-fish-dex', v, about: '내 물고기 도감이 만든 배경화면 어항 폴더예요. 앱의 컴퓨터 배경화면 칸에서 지울 수 있어요.' }, null, 1), 'utf8');
      await note(''); if (await D.fs.exists(HOME + '/FishWall.exe')) await exe('stop'); for (const n in k.files) await D.fs.writeFile(`${HOME}/${n}`, k.files[n], 'utf8'); step('배경화면 프로그램을 만들고 있어요'); await build(); await note(k.v); mark = await read('fishtank.json');
    }
    step('물고기를 옮기고 있어요'); sent = ''; kept.clear(); for (const f of await D.fs.readdir(HOME + '/cut')) if (f.isFile) kept.add(f.name); await sync();
    step('바탕화면에 깔고 있어요'); await sh(`explorer.exe "${dir}\\FishWall.exe"`); run = false; for (let i = 0; i < 24 && !run; i++) { await wait(500); run = (await exe('status')).code === 0; }
    if (!run) throw fail('배경화면 프로그램이 켜지지 않았어요. 백신이 FishWall.exe를 막았는지 확인하고 다시 눌러 주세요.'); st = (await read('state.json')) || {}; mem.set('fish-wall', '1'); tray();
  });
  const off = () => job('끄고 있어요', async () => { await exe('stop'); run = (await exe('status')).code === 0; if (run) throw fail('끄지 못했어요. 작업 표시줄 오른쪽 찌 아이콘에서 꺼 주세요.'); mem.set('fish-wall', null); tray(); });
  const flip = (k, v) => job('바꾸고 있어요', async () => { const c = (await exe(`${k} ${v ? 'on' : 'off'}`)).code; st = (await read('state.json')) || st; if (c) throw fail('바꾸지 못했어요. 배경화면을 껐다가 다시 켜 주세요.'); });
  const wipe = () => job('지우고 있어요', async () => {
    if (st.auto) { if (!run) { await sh(`explorer.exe "${dir}\\FishWall.exe"`); for (let i = 0; i < 16 && (await exe('status')).code; i++) await wait(500); } await exe('auto off'); }
    await exe('stop'); await wait(1200); await D.shell.trashItem(dir); mark = null; run = false; st = {}; sent = ''; kept.clear(); mem.set('fish-wall', null); tray(); FT.toast('휴지통으로 옮겼어요.');
  });

  /* ───── 더보기 화면의 배경화면 칸 ───── */
  const sw = (t, sub, v, f) => h('button.sw', { type: 'button', role: 'switch', 'aria-checked': String(!!v), onclick: f, disabled: !!busy }, h('span.grow', t, sub && h('span.dim.small', { style: 'display:block;line-height:1.35' }, sub)), h('span.knob'));
  const HOW = ['컴퓨터에서 Claude 앱을 켜고 이 도감을 열어요.', '‘나’의 컴퓨터 배경화면 칸에서 ‘컴퓨터에 설치’를 눌러요.', '설치된 앱에서 같은 칸을 열고 ‘배경화면 켜기’를 눌러요.'];
  function draw() {
    if (!box || !box.isConnected) return; const top = h('h2', '컴퓨터 배경화면'), bad = err && h('div.note.no', { role: 'alert' }, icon('warn'), h('div', err.say, err.more && h('div.small', { style: 'overflow-wrap:anywhere' }, err.more))), what = '내 물고기가 컴퓨터 바탕화면 아이콘 뒤에서 헤엄쳐요. 폰에서 등록한 물고기도 들어와요.'; box.hidden = false;
    if (D === undefined) return fill(box, top, h('p', what));
    if (!app) {
      if (inst === 'available') return fill(box, top, h('p', what + ' 먼저 이 도감을 컴퓨터 앱으로 설치해 주세요.'), h('div.row', btn('컴퓨터에 설치', { icon: 'pc', cls: 'go', on: async () => { try { const r = await D.install.request(); if (r === 'installed') { inst = 'installed'; FT.toast('설치하고 있어요. 앱이 뜨면 거기서 나, 컴퓨터 배경화면을 열어 주세요.', { ms: 8000 }); } else if (r !== 'cancelled') { err = fail('설치하지 못했어요. 이 도감 창의 메뉴에서 앱으로 설치를 눌러 보세요.'); } } catch (e) { err = tell(e); } draw(); } })), bad);
      if (inst === 'installed') return fill(box, top, h('p', what + ' 이 컴퓨터에는 앱이 깔려 있어요. 앱을 열고 나, 컴퓨터 배경화면에서 켜세요.'), D.install.open && h('div.row', btn('설치한 앱 열기', { icon: 'pc', cls: 'go', on: () => D.install.open().catch((e) => { err = tell(e); draw(); }) })), bad);
      return fill(box, top, h('p', what), h('ol.steps', { style: 'list-style:none;padding:0' }, HOW.map((t) => h('li', h('span', t)))));
    }
    if (!win) return fill(box, top, h('p', '배경화면으로 까는 건 아직 윈도우에서만 돼요. 지금은 어항만 보기로 크게 띄워 두세요.'), h('div.row', btn('어항만 보기', { icon: 'full', on: () => FT.clean(true) })));
    if (busy) return fill(box, top, h('p', what), h('p.busy', { role: 'status', style: 'margin-top:12px' }, busy));
    if (perm === 'denied') return fill(box, top, h('p', '이 앱이 컴퓨터에 파일을 넣지 못하게 되어 있어서 배경화면을 켤 수 없어요. 허용을 바꾸면 켤 수 있어요.'), h('div.row', btn('허용 바꾸기', { on: () => D.permissions.manage().catch(() => {}).then(look) })), bad);
    if (perm === 'unavailable' || !perm) return fill(box, top, h('p', '지금은 배경화면을 켤 수 없어요. Claude 앱에 로그인되어 있는지 확인한 뒤 다시 눌러 주세요.'), h('div.row', btn('다시 확인', { on: look })), bad);
    const old = FT.KIT && mark && mark.v !== FT.KIT.v, del = mark && FT.twice(btn('배경화면 파일 지우기', { icon: 'trash' }), '한 번 더 누르면 지워요', wipe);
    if (run) return fill(box, top, h('p', '켜져 있어요. 바탕화면 빈 곳을 누르면 먹이가 떨어지고, 물고기를 누르면 이름이 나와요.'), h('div.row.wrap', old && btn('새 버전으로 바꾸기', { cls: 'go', on }), btn('배경화면 끄기', { on: off })), bad,
      h('div', { style: 'margin-top:8px' }, sw('컴퓨터 켤 때 같이 켜기', '', st.auto, () => flip('auto', !st.auto)), st.screens > 1 && sw('모든 모니터에 띄우기', '', st.all, () => flip('all', !st.all)), sw('새 물고기 알림', '이 앱이 켜져 있는 동안 폰에서 등록하면 알려 줘요', mem.get('fish-bell') !== '0', () => { mem.set('fish-bell', mem.get('fish-bell') === '0' ? null : '0'); draw(); })),
      h('p.small', { style: 'margin-top:8px' }, '새로 등록한 물고기는 이 앱이 켜져 있을 때 배경화면에 들어가요. 꺼 두었다면 다음에 열 때 들어가요.'));
    fill(box, top, h('p', perm === 'prompt' && mem.get('fish-wall') ? '앱이 새 버전이 되어서 허용을 한 번 더 받아야 해요. 그래야 새 물고기를 배경화면에 보낼 수 있어요.' : what), h('div.row.wrap', btn(perm === 'prompt' && mem.get('fish-wall') ? '배경화면 다시 잇기' : '배경화면 켜기', { icon: 'pc', cls: 'go', on })), perm === 'prompt' && h('p.small', { style: 'margin-top:10px' }, 'Claude가 이 앱에 컴퓨터를 쓰게 해 줄지 물어보면 허용을 눌러 주세요.'), bad,
      h('details', { style: 'margin-top:12px;border:0' }, h('summary', '누르면 컴퓨터에서 하는 일'), h('div', h('p', '내 사용자 폴더에 FishTank 폴더를 만들고 어항 화면과 물고기 그림을 넣어요.'), h('p', '윈도우에 들어 있는 도구로 작은 프로그램(FishWall.exe)을 만들어 켜요. 이 프로그램이 엣지 창 하나를 바탕화면 아이콘 뒤에 깔아요.'), h('p', '쓰던 배경화면 설정은 바꾸지 않아요. 끄면 원래 배경화면이 그대로 나와요.'), h('p', '내 기록은 이 컴퓨터 안에서만 쓰고 밖으로 보내지 않아요.'), del)));
  }
  FT.wall = (el) => { box = el; err = ''; draw(); if (app && win && !busy) look(); };

  /* ───── 시작 ───── */
  /* 전체 보기에서 바로 깔기: 이 앱에서 켤 수 있으면 켜고, 아니면 안내 화면으로 보낸다 */
  FT.wallNow = async () => {
    if (!app || !win) return FT.go('more-wall'); if (busy) return; if (!dir) await look(); if (run && !(FT.KIT && mark && mark.v !== FT.KIT.v)) return FT.toast('이미 바탕화면에 깔려 있어요.', { act: '설정', on: () => FT.go('more-wall'), ms: 6000 });
    FT.toast('바탕화면에 까는 중이에요. 허용을 물어보면 눌러 주세요.', { ms: 60000 }); await on(); if (err) FT.toast(err.say, { bad: true, ms: 9000 }); else if (run) FT.toast('바탕화면에 깔았어요. 창을 모두 내리면 보여요.', { ms: 8000 }); else FT.toast('허용을 받지 못해서 깔지 못했어요.', { bad: true });
  };
  FT.deskBoot = async function () {
    D = (await FT.use('desktop')) || null; app = !!(D && D.fs); if (!app) { try { inst = D && D.install ? await D.install.state() : 'unavailable'; } catch (e) { inst = 'unavailable'; } return draw(); }
    try { tile(256).then((i) => D.app.dock.setIcon(i)).catch(console.error); D.window.setOptions({ width: 1180, height: 800, minWidth: 360, minHeight: 560 }).catch(console.error); } catch (e) { console.error(e); }
    try { win = (await D.os.platform()) === 'win32'; } catch (e) { win = false; } if (!win) return draw(); const land = FT.landed; FT.landed = (r, b) => { mine.add(r.id); return land(r, b); };
    for (let i = 0; i < 8; i++) { await look(); if (perm !== 'unavailable') break; await wait(2500); } if (mark) kit().then(draw, () => {});
    S.on((w) => { if (w === 'data') news(); if ((w === 'things' || w === 'set') && fish) FT.stocked(fish); }); news(); if (ready()) { for (const f of await D.fs.readdir(HOME + '/cut').catch(() => [])) if (f.isFile) kept.add(f.name); if (fish) FT.stocked(fish); }
    if (perm === 'prompt' && mem.get('fish-wall')) FT.toast('새 물고기를 배경화면에 보내려면 허용이 한 번 더 필요해요.', { act: '다시 잇기', on: () => { FT.go('more-wall'); on(); }, ms: 15000 });
    addEventListener('focus', () => { if (!busy && box && box.isConnected) look(); });
  };
})(window);
