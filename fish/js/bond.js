/* 친밀도와 천적.
   밥을 주고, 놀아 주고, 낚시로 다시 만날수록 가까워진다. 친해지면 먼저 다가온다.
   천적은 자연 그대로 쫓고 삼킨다. 삼켜진 물고기는 조금 뒤 다시 헤엄쳐 오고 기록은 그대로다 */
(function (G) {
  'use strict';
  const FT = G.FT, h = FT.h, S = FT.store, D = document, { sin, cos, min, max, hypot, floor, random: rnd } = Math, clamp = (v, a, b) => (v < a ? a : v > b ? b : v), rr = (a, b) => a + rnd() * (b - a);
  const K = (FT.bond = {}), LV = [[0, '낯선 사이', '가까이 가면 피해요'], [12, '아는 사이', '밥 주는 사람을 알아봐요'], [40, '친한 사이', '눌러도 안 도망가요'], [110, '단짝', '자꾸 옆으로 와요'], [260, '가족', '멀리서도 찾아와요']], GAIN = { like: 4, ok: 1, pet: 1, hand: 5, duel: 4 };
  let T, life, demo = {}, day = {}, dk = '', cool = new Map(), sv = 0;
  const own = (id) => S.byId.has(id), mine = () => S.set.bond || {};
  K.pts = (id) => (own(id) ? +mine()[id] || 0 : +demo[id] || 0);
  K.lv = (id) => { const p = K.pts(id); let n = 0; for (let i = 1; i < LV.length; i++) if (p >= LV[i][0]) n = i; const a = LV[n], b = LV[n + 1]; return { n, name: a[1], say: a[2], pts: p, p: b ? (p - a[0]) / (b[0] - a[0]) : 1, left: b ? Math.ceil(b[0] - p) : 0, next: b ? b[1] : '' }; };
  /* 하루에 너무 빨리 친해지지는 않게: 마흔 점을 넘기면 천천히 오른다 */
  K.add = function (id, kind, f) {
    if (!id || (FT.play && FT.play.guest)) return 0; const now = Date.now(), ck = id + kind; if (kind !== 'hand' && kind !== 'duel' && now - (cool.get(ck) || 0) < (kind === 'pet' ? 25000 : 2500)) return 0; cool.set(ck, now); const d = new Date().toDateString(); if (d !== dk) { dk = d; day = {}; }
    const was = K.lv(id), g = (GAIN[kind] || 1) * ((day[id] || 0) > 40 ? .25 : 1); day[id] = (day[id] || 0) + g; const v = Math.round((was.pts + g) * 4) / 4;
    if (own(id)) { if (S.state === 'ready' && S.canWrite) { S.set.bond = Object.assign({}, mine(), { [id]: v }); clearTimeout(sv); sv = setTimeout(() => S.save({}).catch(() => {}), 5000); } } else { demo[id] = v; FT.keep.set('bond-demo', JSON.stringify(demo)); }
    const is = K.lv(id); f = f || (life && life.fish.find((q) => q.key === id)); if (is.n > was.n && f) { const n = f.sp.ko; life.love(f); setTimeout(() => life.love(f), 350); life.emote(f, 'love', is.n > 2 ? '너 좋아!' : '반가워!'); FT.snd('ding'); FT.buzz([20, 40, 20]); FT.toast(`${n}${FT.josa(n, '과', '와')} ${is.name}가 됐어요. ${is.say}.`); f.wantT = 1; } else if (f && kind === 'like' && rnd() < .5) life.love(f); if (K.on) K.on(id); return g;
  };
  /* 카드에 붙는 친밀도 줄 */
  const HEART = 'M12 20.500C5 15.500 2.800 11.800 2.800 8.600a4.700 4.700 0 0 1 9.200-1.500 4.700 4.700 0 0 1 9.200 1.500c0 3.200-2.200 6.900-9.200 11.900z';
  K.row = function (id) { const l = K.lv(id), e = h('div.bond', { role: 'img', 'aria-label': `친밀도 ${l.name}` }); e.innerHTML = `<span class="hs">${[1, 2, 3, 4].map((i) => { const p = i <= l.n ? 1 : i === l.n + 1 ? clamp(l.p, .02, 1) : 0; return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART}" class="h0"/><g style="clip-path:inset(${Math.round(100 - 88 * p - (p ? 6 : 0))}% 0 0 0)"><path d="${HEART}" class="h1"/></g></svg>`; }).join('')}</span><b></b><small></small>`; e.children[1].textContent = l.name; e.children[2].textContent = l.next ? `${l.next}까지 ${l.left}` : l.say; return e; };
  /* 친한 순서 */
  K.top = (n) => S.list.map((r) => [r, K.pts(r.id)]).filter((q) => q[1] >= 1).sort((a, b) => b[1] - a[1]).slice(0, n || 5);

  /* ───── 누가 누구를 먹나 ───── 자연에서 알려진 먹이와, 입에 들어갈 만한 크기로 정한다 */
  const E = {}, put = (l, way, r, eat) => l.split(' ').forEach((i) => (E[i] = { way, r, eat }));
  put('bangeo busiri jaetbang natjaet samchi jaebang kkochisam gt chamda hwangda gada jeomda julsamchi mansaegi yeonbyeong chamchibang naljjaegi dotsae cheongsae donggalchi mulchi julsimaaji simaaji juljeon', 'dash', .42, 'fs'); put('nongeo jeomnongeo hongmineo mineo daegu myeongtae sujogi buse yeoneo simayeon', 'gulp', .4, 'fsc'); put('gwangeo yangtae maetungi hoetdae ppalganhoet samsegi pulmang mangdung', 'ambush', .44, 'fs'); put('agu', 'lure', .75, 'fs');
  put('neungseongeo jabari bulkbari dageum dodobari hongbari daewang dotdom', 'suck', .5, 'fsco'); put('ureok ssombaengi gaebollak hwangjeom ttibollak nurusi hwanghae sejul ureokbol bulgeunssom jeomgampeng noraemi ssolbae honggam dalgogi', 'suck', .36, 'fc'); put('galchi', 'dash', .3, 'fs'); put('kkachisang dutop byeolsang gwaengi gopsang', 'bite', .5, 'fsco'); put('gomchi', 'bite', .5, 'fo'); put('gaetjang bungjangeo janggaeng', 'bite', .34, 'fc'); put('muneo daemun', 'arm', .7, 'cf'); put('nakji jukkumi', 'arm', .8, 'c'); put('munuiojingeo salojing hanchi hwasal gabojingeo', 'arm', .7, 'fc'); put('norangga hongeo chamhong maegaori', 'cover', .4, 'c'); put('gamseong doldom gangdamdom hokdom bokseom jajubok chambok kkachibok geombok', 'crush', .4, 'c');
  put('gamulchi', 'ambush', .5, 'f'); put('bass ssogari kkeokji', 'suck', .45, 'f'); put('megi miyugi daenong', 'gulp', .46, 'f'); put('kkeuri gangjunchi songeo', 'dash', .36, 'f'); put('baemjangeo dongjagae bluegill', 'gulp', .28, 'f');
  const kind = (s) => { const k = FT.habit(s.id).k; return k === 'crab' ? 'c' : k === 'octo' ? 'o' : k === 'squid' || k === 'cuttle' ? 's' : /^(puffer|stone|lion|ray|shark|sun|angler|remora)$/.test(k) ? 'x' : 'f'; }, thin = (s) => (/^(eel|stand)$/.test(FT.habit(s.id).k) ? .6 : 1), WAY = { dash: '쫓아가서 낚아채요', gulp: '큰 입으로 삼켜요', ambush: '숨어 있다가 덮쳐요', lure: '가짜 미끼로 꾀어서 삼켜요', suck: '입을 벌려 빨아들여요', bite: '이빨로 물어요', arm: '다리로 감싸요', cover: '몸으로 덮쳐요', crush: '이빨로 부숴 먹어요' };
  FT.prey = function (a, al, b, bl) { const e = E[a.id]; if (!e || a.id === b.id || !e.eat.includes(kind(b))) return null; const k = kind(b) === 'c' ? bl * 1.6 : kind(b) === 'o' ? bl * .6 : bl * thin(b); return k <= al * e.r * (e.way === 'arm' && kind(b) === 'f' ? .4 : 1) ? { way: e.way, say: WAY[e.way] } : null; };
  /* 자연에서 천적 사이인지: 크기는 빼고 */
  FT.foe = (a, b) => !!(E[a.id] && E[a.id].eat.includes(kind(b)) && b.typ < a.max * E[a.id].r);

  /* ───── 삼키기 ───── 먹잇감이 입으로 빨려 들어간다. 끝나면 done */
  K.swallow = function (a, b, done) {
    const L0 = b.L, p = [b.x, b.y, b.z], Y0 = b.Y; let t = 0, bit = 0; b.hold = 1; b.nohit = 1; b.em = null; FT.snd('chomp'); life.emote(a, 'yum', '꿀꺽!');
    b.ctl = (g, dt) => { t += dt; const k = clamp(t / .3, 0, 1), n = a.nose(), q = k * k; g.x = p[0] + (n[0] - p[0]) * q; g.y = p[1] + (n[1] - p[1]) * q; g.z = p[2] + (n[2] - p[2]) * q; g.L = L0 * (1 - .93 * q); g.Y = Y0 + k * 1.2; g.u[0] = g.u[1] = g.u[2] = 0; if (k >= 1 && !bit) { bit = 1; g.hid = 1; life.bub(n[0], n[1], n[2], 14, .5); a.full = 1; g.L = L0; if (done) done(); } };
    return L0;
  };

  /* 물에 들어가면 내 물고기 몇 마리가 앞을 지나간다. 친한 물고기가 먼저 온다 */
  K.meet = () => {
    if (!T || !life || !T.ok || T.o.tour || T.cast || T.tool || (T.abv && T.abv.on) || life.fish.some((f) => f.st === 'in')) return 0; const c = T.cam, L = T.L, F = [sin(c.yaw), -Math.cos(c.yaw)], R = [Math.cos(c.yaw), sin(c.yaw)], w = T.w3.tx2 || .5, eye = (T.goal && T.goal.p ? T.goal.p[1] : min(c.y, L.h(c.x, c.z) + 1.85)) + .1;
    const far = (f) => hypot(f.x - c.x, f.y - c.y, f.z - c.z), seen = life.fish.filter((f) => { const q = (f.x - c.x) * F[0] + (f.z - c.z) * F[1]; return !f.hid && f.L > .34 && q > .8 && q < 6.5 && f.y > eye - 1.2 && f.y < eye + 3 && Math.abs((f.x - c.x) * R[0] + (f.z - c.z) * R[1]) < q * w + .4; }).length, l = life.fish.filter((f) => can(f) && !f.S && !f.anch && !f.hole && !f.lay2 && !f.bury && /^(cruise|graze|hover|fast|puffer|jump|shark|school)$/.test(f.k) && f.L < 2.2 && (far(f) > 7 || (f.x - c.x) * F[0] + (f.z - c.z) * F[1] < 0)).map((f) => [f, K.lv(f.key).n + rnd()]).sort((x, y) => y[1] - x[1]).slice(0, max(0, 4 - seen)).map((x) => x[0]);
    l.forEach((f, i) => {
      const s = i % 2 ? 1 : -1, d = 2.5 + i * 1.1 + f.L * .9, lat = i < 2 ? min(d * w * .8, 3.2) + f.L * .3 : min(d * w, 4.6) + f.L * .7 + .3, at = (k) => [c.x + F[0] * d + R[0] * s * k, c.z + F[1] * d + R[1] * s * k], p = at(-lat), q = at(lat + 1.6), y = (x, z) => clamp(eye + (i % 3 - 1) * .4, L.h(x, z) + f.r + .2, L.ys - .5), v = clamp(lat * 2 / 7, f.v0 * .8, 1.25); let t = 0;
      f.x = p[0]; f.z = p[1]; f.y = y(p[0], p[1]); life.free(f); f.gr = 1; f.v = v; f.P = f.roll = 0; f.Y = Math.atan2(R[1] * s, -R[0] * s); f.home = [q[0], q[1]]; const ty = y(q[0], q[1]);
      f.ctl = (g, dt) => { t += dt; if (g.st === 'bolt') { g.ctl = null; return; } const dx = q[0] - g.x, dy = ty - g.y, dz = q[1] - g.z, n = hypot(dx, dy, dz) || 1, a2 = Math.atan2(dz, -dx) + sin(t * 1.1 + i * 2) * .13; g.x += dx / n * v * dt; g.y += (dy / n * v + sin(t * .9 + i) * .05) * dt; g.z += dz / n * v * dt; g.Y += Math.atan2(sin(a2 - g.Y), cos(a2 - g.Y)) * min(1, dt * 4); g.P = sin(t * .9 + i + 1.4) * .05; g.v = v + .2; g.u[0] = dx / n * v; g.u[1] = 0; g.u[2] = dz / n * v; life.free(g); if (t > 16 || n < .9) { g.ctl = null; life.done(g); } };
    }); return l.length;
  };

  /* ───── 어항 안의 사냥 ───── */
  let H = null, nx = 34, told = false; K.wild = () => S.set.wild !== false; K.dbg = () => ({ H, nx, pairs: pairs().length });
  const can = (f) => !f.ctl && !f.hid && !f.gone && f.st !== 'in' && f.st !== 'eat' && f.st !== 'bolt' && !(f.away > life.t);
  const pairs = () => { const F = life.fish.filter(can), c = T.cam, o = []; for (const a of F) for (const b of F) { const d = hypot(a.x - b.x, a.y - b.y, a.z - b.z); if (a === b || d > 15 || b.hole || min(hypot(a.x - c.x, a.z - c.z), hypot(b.x - c.x, b.z - c.z)) > 15) continue; const p = FT.prey(a.sp, a.d.len, b.sp, b.d.len); if (p) o.push([a, b, p, d]); } return o; };
  function hunt(dt) {
    if (H) return; nx -= dt; if (nx > 0 || !K.wild() || T.tool || T.cast || (T.abv && T.abv.on) || (FT.play && FT.play.guest)) return; nx = rr(45, 90); const l = pairs(); if (!l.length) return; const [a, b, p] = l[floor(rnd() * l.length)]; H = { a, b, p, t: 0, st: 'stalk', w: rr(1.6, 3), got: rnd() < (K.lv(b.key).n > 1 ? .22 : .5) }; life.shift && a.S && (a.S = a.S); life.emote(a, 'see');
  }
  function chase(f, dt) {
    const { a, b } = H; if (f === a) { H.t += dt; const n = a.nose(), d = hypot(n[0] - b.x, n[1] - b.y, n[2] - b.z); a.bury = max(0, a.bury - dt * 2); a.maxP = 1; a.turnk = 1.8; if (a.anch) a.on2 = .1;
      if (H.st === 'stalk') { life.go(a, b.x, b.y, b.z, a.v0 * 1.1 + .4, 1.2); if (H.t > H.w || d < 1.1) { H.st = 'dash'; H.t = 0; life.emote(b, 'huh', '앗!'); if (a.far < 13) FT.snd('flee'); } }
      else if (H.st === 'dash') { life.go(a, b.x, b.y, b.z, H.got ? 5.4 : 3.7, .1); a.beat = 6; if (rnd() < dt * 9) life.bub(a.x, a.y, a.z, 1, .3); if (H.got && d < .22 + b.L * .25 + a.L * .06) { end(1); return; } if (H.t > (H.got ? 4.5 : 1.9)) end(0); } }
    else { b.maxP = 1; b.turnk = 2; b.on2 = null; if (H.st === 'stalk') { life.go(b, b.x - Math.cos(b.Y) * 2, b.y, b.z + sin(b.Y) * 2, b.v0, .5); } else { const dx = b.x - a.x, dz = b.z - a.z, l = hypot(dx, dz) || 1, w = sin(life.t * 5 + b.sd * 9) * .7; life.go(b, b.x + (dx / l - dz / l * w) * 3, b.y + sin(life.t * 3 + b.sd * 5) * .8, b.z + (dz / l + dx / l * w) * 3, H.got ? 3.4 : 5.2, .1); b.beat = 7; } }
  }
  function end(got) {
    const { a, b } = H; H = null; for (const f of [a, b]) { f.beat = 0; f.turnk = 1; life.done(f); }
    if (!got) { life.emote(a, 'no', '놓쳤다'); life.emote(b, 'hi', '휴…'); b.home && (b.home[0] = b.x, b.home[1] = b.z); return; }
    const near = a.far < 16, an = a.sp.ko, bn = b.sp.ko; K.swallow(a, b, () => { const back = life.t + rr(38, 60); b.ctl = (g) => { g.hid = 1; if (life.t > back) { g.ctl = null; g.hid = 0; g.nohit = 0; g.L = FT.unitLen(g.sp, g.d.len); g.gr = 0; life.place(g); life.emote(g, 'hi', '나 왔어'); } }; });
    if (near && !told) { told = true; FT.keep.set('wild-tip', '1'); FT.toast(`${an}${FT.josa(an, '이', '가')} ${bn}${FT.josa(bn, '을', '를')} 삼켰어요. 천적이라 그래요. 기록은 그대로고 조금 뒤 다시 와요.`, { ms: 9000, act: '사냥 끄기', on: () => { S.set.wild = false; S.save({}).catch(() => {}); FT.toast('이제 서로 안 잡아먹어요. 더보기에서 다시 켤 수 있어요.'); } }); }
  }

  /* ───── 친한 물고기의 버릇 ───── 가끔 눈앞으로 와서 인사한다 */
  function mind(f, dt) {
    if (H && (f === H.a || f === H.b)) { if (!can(H.a) && f === H.a || !life.fish.includes(H.a) || !life.fish.includes(H.b)) { H = null; return false; } chase(f, dt); return true; }
    if (f.anch || f.hid || f.hole || /^(hole|eel|sun)$/.test(f.k) || T.tool || (T.abv && T.abv.on)) { f.come = 0; return false; } if (!((f.blT = (f.blT || 0) - dt) > 0)) { f.blT = 2 + rnd(); f.bl = K.lv(f.key).n; }
    if (!f.bl) return false; const c = T.cam; if (!f.come) { f.wantT = (f.wantT == null ? rr(6, 30) : f.wantT) - dt; if (f.wantT > 0) return false; const d = hypot(f.x - c.x, f.y - c.y, f.z - c.z); f.wantT = [0, 95, 55, 30, 18][f.bl] * rr(.7, 1.4); if (d > [0, 8, 11, 16, 24][f.bl] || life.fish.filter((q) => q.come).length > 2) return false; f.come = rr(4.5, 8); f.sideC = rr(-.42, .42); f.hiC = rr(-.25, .3); f.hail = 0; }
    f.come -= dt; const a = c.yaw + f.sideC, r = 1.5 + f.L * 1.1, x = c.x + sin(a) * r, y = c.y + f.hiC, z = c.z - cos(a) * r, d = hypot(f.x - x, f.y - y, f.z - z); f.maxP = .8; if (d > .7) life.go(f, x, y, z, f.v0 * 2 + .8, .8); else { f.hold = 1; f.hY = Math.atan2(c.z - f.z, -(c.x - f.x)) + (f.sideC > 0 ? .75 : -.75); f.hP = 0; f.beat = 1.5; if (!f.hail) { f.hail = 1; life.emote(f, f.bl > 2 ? 'love' : 'hi', f.bl > 2 ? '' : ['안녕', '밥 줘', '왔어?'][floor(rnd() * 3)]); if (f.bl > 2) life.love(f); } }
    if (f.come <= 0) { f.come = 0; f.beat = 0; life.done(f); return false; } return true;
  }
  /* 친하면 눌러도 안 도망간다 */
  function pokeF(f) { const l = K.lv(f.key); K.add(f.key, 'pet', f); if (l.n < 2 || (H && (H.a === f || H.b === f))) return false; f.wantT = 0; life.love(f); life.emote(f, 'love', l.n > 2 ? '헤헤' : ''); FT.snd('bloop'); return true; }
  K.use = function (tank) { try { demo = JSON.parse(FT.keep.get('bond-demo') || '{}') || {}; } catch (e) { demo = {}; } told = !!FT.keep.get('wild-tip'); T = tank; life = T.life; if (!life || T.o.tour) return; life.mind = mind; life.kind = pokeF; const e0 = T.each; T.each = (dt) => { if (e0) e0(dt); hunt(dt); }; };
  K.now = () => { nx = 0; };
})(window);
