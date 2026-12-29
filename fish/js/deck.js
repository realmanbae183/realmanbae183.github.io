/* 좌대 화면: 밖에서 바라보는 바다, 하늘에서 보는 네모난 지도, 물속의 작은 지도.
   그림은 above.js가 그리고 여기서는 단추와 이름표, 드나드는 일만 맡는다 */
(function (G) {
  'use strict';
  const FT = G.FT, h = FT.h, { btn, icon, fill } = FT, S = FT.store, P = FT.play, D = document, B = D.body, { sin, cos, min, max, PI } = Math;
  const K = (FT.deck = { view: 'under' }); let T = null, A = null, redraw = () => {}, tags = [], dotT = 0;

  /* ───── 작은 지도 ───── 네모난 우리 바다에서 내가 어디 있고 어디를 보는지, 물고기가 어디 있는지 */
  const mc = h('canvas', { width: 232, height: 232, 'aria-hidden': 'true' }), mn = h('span'), mini = h('button.mini', { type: 'button', id: 'mini', onclick: () => { FT.snd('bloop'); K.sky(); } }, mc, mn);
  const fishDot = (x, f, X, Y, s, me) => { const d = f.fwd ? f.fwd() : [1, 0, 0], a = Math.atan2(d[2], d[0]); x.save(); x.translate(X, Y); x.rotate(a); x.scale(s, s); x.fillStyle = me ? '#ff4b1f' : '#fff'; x.strokeStyle = me ? '#fff' : 'rgba(4,40,50,.75)'; x.lineWidth = 1; x.beginPath(); x.ellipse(.6, 0, 3.1, 1.6, 0, 0, PI * 2); x.moveTo(-2, 0); x.lineTo(-4.4, -1.7); x.lineTo(-4.4, 1.7); x.closePath(); x.stroke(); x.fill(); x.restore(); };
  function paint() {
    if (!T || !A || !mini.isConnected || !T.ok) return; const w = mc.width, x = mc.getContext('2d'), e = T.env, b = FT.seabed(e), R = b.R, m = b.ok ? FT.seaMap(e, 320) : null, X = (v) => (v + R) / (2 * R) * w; if (m) x.drawImage(m, 0, 0, w, w); else { x.fillStyle = e === 'sea' ? '#3fa9ad' : '#5d9a78'; x.fillRect(0, 0, w, w); }
    const on = A.on, px = on ? A.O[0] : T.p[0], pz = on ? A.O[2] : T.p[2], yaw = on ? A.cam.yaw : T.cam.yaw, hf = Math.atan(Math.tan(T.cam.fov / 2) * T.W / T.H), r = w * .3, g = x.createRadialGradient(X(px), X(pz), 2, X(px), X(pz), r); g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(X(px), X(pz)); x.arc(X(px), X(pz), r, yaw - PI / 2 - hf, yaw - PI / 2 + hf); x.closePath(); x.fill();
    for (const f of T.life.fish) if (!f.gone) fishDot(x, f, X(f.x), X(f.z), f.key === T.sel ? 2.7 : 1.7, f.key === T.sel);
    if (!on && A.O) { x.save(); x.translate(X(A.O[0]), X(A.O[2])); x.fillStyle = '#d9582b'; x.strokeStyle = '#fff'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(-8, 1); x.lineTo(0, -8); x.lineTo(8, 1); x.lineTo(8, 8); x.lineTo(-8, 8); x.closePath(); x.stroke(); x.fill(); x.restore(); }
    x.save(); x.translate(X(px), X(pz)); x.rotate(yaw); x.fillStyle = '#ff4b1f'; x.strokeStyle = '#fff'; x.lineWidth = 4; x.lineJoin = 'round'; x.beginPath(); x.moveTo(0, -13); x.lineTo(9.500, 9); x.lineTo(0, 4.500); x.lineTo(-9.500, 9); x.closePath(); x.stroke(); x.fill(); x.restore();
    const z = !on && T.zone && T.L.zone[T.zone], n = on ? '내 좌대' : z ? z.n : e === 'sea' ? '넓은 바다' : '물길'; if (mn.textContent !== n) { mn.textContent = n; mini.setAttribute('aria-label', `지금 ${n}. 하늘에서 내려다보기`); }
  }
  K.mini = () => (A && K.view !== 'sky' ? mini : null);

  /* ───── 하늘에서 보기 ───── 바다 위에 자리 이름표를 띄운다 */
  const sky = h('div.skyl', { hidden: true }), dots = h('canvas', { 'aria-hidden': 'true' });
  function labels() { tags = T.places().map((z) => { const home = z.id === 'home', e = h('button' + (home ? '.home' : ''), { type: 'button', id: 'to-' + z.id, title: z.say, onclick: () => { FT.snd('tick'); if (home) A.sky(false); else T.visit(z.id); } }, h('i', { 'aria-hidden': 'true' }), h('span', home ? '내 좌대' : z.n)); return { e, p: home ? [A.O[0], A.ys, A.O[2]] : [z.x, A.ys, z.z], home }; }); fill(sky, dots, tags.map((t) => t.e)); }
  /* 그림이 한 장 그려질 때마다: 이름표를 그 자리에 붙인다 */
  function after() {
    const k = A.k; if (K.view !== 'sky' || sky.hidden) return; const on = k > .93 && !A.go; if (sky.classList.contains('on') !== on) sky.classList.toggle('on', on); if (k < .6) return; const W = A.W; for (const t of tags) { const a = W.at(...t.p), X = a[0] * T.W, Y = a[1] * T.H; if (t.X !== X || t.Y !== Y) { t.X = X; t.Y = Y; t.e.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`; } }
    if (dotT-- > 0) return; dotT = 3; if (dots.width !== T.W || dots.height !== T.H) { dots.width = T.W; dots.height = T.H; } const x = dots.getContext('2d'); x.clearRect(0, 0, T.W, T.H); if (on) for (const f of T.life.fish) { if (f.gone) continue; const a = W.at(f.x, A.ys, f.z); fishDot(x, f, a[0] * T.W, a[1] * T.H, f.key === T.sel ? 2 : 1.25, f.key === T.sel); }
  }
  K.sky = () => { if (A) { P.close(); A.sky(true); } };
  /* 물속으로: 좌대 바로 앞 */
  K.down = () => { if (!A || !A.on) return; P.close(); const y = A.cam.yaw, d = 13; A.dive(A.O[0] + sin(y) * d, A.O[2] - cos(y) * d); };
  K.up = () => { if (!A) return; P.close(); if (A.on) A.sky(false); else { FT.look(null); A.rise(); } };

  /* ───── 아래 단추 ───── */
  K.dock = () => {
    if (K.view === 'sky') return null; const can = S.state === 'ready' && S.canWrite && !P.guest, deck = K.view === 'deck', L = deck ? [['rod', '낚시', 'rod'], ['cut', '회 뜨기', 'plate'], FT.duel && ['duel', '대결', 'duel'], ['brag', '자랑', 'brag'], ['dive', '들어가기', 'dive', K.down]] : [A && ['up', '위로', 'surf', K.up], ['bait', '미끼', 'food'], ['rod', '낚시', 'rod'], can && ['plant', '심기', 'sprout'], ['brag', '자랑', 'brag']];
    return h('div.dock', { role: 'toolbar', 'aria-label': deck ? '좌대에서 할 일' : '물속에서 할 일' }, L.filter(Boolean).map(([k, n, i, f]) => h('button', { type: 'button', id: 'dock-' + k, 'aria-pressed': f ? null : String(P.tray === k), onclick: f || (() => P.open(k)) }, icon(i), h('span', n))));
  };
  /* 하늘에서 볼 때 아래에 나오는 줄 */
  K.bar = () => h('div.skybar', btn('좌대로', { icon: 'back', on: () => A.sky(false) }), h('p', '가고 싶은 곳을 누르면 그 자리로 뛰어들어요'));

  /* ───── 시작 ───── */
  K.use = function (tank, f) {
    T = tank; A = T.abv; redraw = f; if (!A) return; const over = D.getElementById('over'); over.before(sky); A.after = after;
    A.ev = {
      view(v) { K.view = v; B.dataset.view = v; if (v === 'sky') labels(); sky.hidden = v !== 'sky'; sky.classList.remove('on'); if (P.tray || P.thing || P.place) P.close(); else redraw(); if (K.on) K.on(v); if (v === 'under' && FT.bond && FT.bond.meet) setTimeout(FT.bond.meet, 60); },
      splash() { FT.snd('splash'); FT.buzz([26, 30, 70]); }, surface() { FT.snd('splash'); }, leave() { sky.classList.remove('on'); FT.snd('bloop'); },
      prop(id) { FT.snd('tick'); if (id === 'ice') FT.go('log'); else P.open(id === 'cut' ? 'cut' : 'rod'); }, land() { FT.toast('거기는 얕아서 뛰어들 수 없어요.'); },
    };
    setInterval(() => { if (!D.hidden && T.run) paint(); }, 110); D.addEventListener('keydown', (e) => { if (e.key === 'Escape' && K.view === 'sky' && !D.querySelector('dialog[open]')) A.sky(false); });
  };
  K.paint = paint;

  /* ───── 어떤 물고기를 회 뜰까 ───── 내 물고기가 없으면 구경용으로 해 본다. 구경용은 먹어도 아무것도 안 지워진다 */
  const DEMO = { sea: [['gwangeo', 62], ['chamdom', 48], ['ureok', 34], ['bangeo', 84], ['yeoneo', 70], ['godeungeo', 36], ['jeoneo', 24], ['nongeo', 70], ['munuiojingeo', 28], ['muneo', 62], ['galchi', 92], ['doldom', 40], ['chamda', 160], ['bungjangeo', 60]], river: [['songeo', 42], ['ssogari', 38], ['megi', 55], ['baemjangeo', 62], ['bungeo', 28], ['ingeo', 56], ['mikkuraji', 14]] };
  P.demoOf = (e) => (DEMO[e] || DEMO.sea).filter((q) => FT.sp(q[0])).map(([sp, len]) => ({ id: 'try-' + sp, sp, len, show: true, demo: true }));
  P.cutPanel = function (tray, strip) {
    const e = T ? T.env : 'sea', mine = P.guest ? [] : S.list.filter((r) => r.sp && (FT.spOf(r).w === 'f') === (e === 'river')), l = mine.length ? mine.slice(0, 60) : P.demoOf(e);
    return tray('어떤 물고기로 할까요?', [strip('cut' + e, l.map((r) => { const s = FT.spOf(r), f = FT.flesh(s.id); return h('button.bit.fishy', { type: 'button', onclick: () => { P.close(); FT.plate.ask(r); } }, r.demo ? h('div.th', { style: 'width:104px;height:58px' }, FT.art(s, 104, 58, { now: true })) : FT.thumb(r, 104, 58), h('b', FT.nameOf(r)), h('small', f.no ? '구경만' : f.dish ? f.dish.replace(s.ko, '').trim() || f.dish : r.len ? FT.cm(r.len) : '회')); })), h('p.dim.how2', mine.length ? '다 먹으면 기록에서 빠져요. 바로 되돌릴 수도 있어요.' : '구경용 물고기예요. 먹어도 기록은 그대로예요.')]);
  };
})(window);
