/* 놀이 화면과 나 화면 */
(function (G) {
  'use strict';
  const FT = G.FT, h = FT.h, { btn, icon, fill } = FT, S = FT.store, P = FT.play, X = FT.screens, D = document;
  /* ───── 자리로 데려가기 ───── */
  const T = () => FT.tankOf(), wait = (ok, f, n) => { let i = 0; const t = setInterval(() => { if (ok() || ++i > (n || 120)) { clearInterval(t); f(); } }, 50); };
  const deckTo = (f) => { FT.go('tank'); const t = T(), A = t && t.abv; if (!A) return f(); setTimeout(() => { if (A.on) { if (FT.deck.view === 'sky') { A.sky(false); return wait(() => A.k < .05, f); } return f(); } A.rise(); wait(() => A.on && !A.bk, f); }, 60); };
  const underTo = (f) => { FT.go('tank'); const t = T(), A = t && t.abv; if (!A) return f(); setTimeout(() => { if (!A.on) return f(); if (FT.deck.view === 'sky') A.sky(false); FT.deck.down(); wait(() => !A.on, () => setTimeout(f, 900)); }, 60); };
  const open = (k) => () => { if (P.tray !== k) P.open(k); };
  const GAME = [
    ['seat', '의자에 앉아 낚시', '내가 잡은 그 녀석이 다시 물어요', () => deckTo(open('rod')), 1],
    ['duel', '물고기 대결', '친구 물고기와 한판', () => deckTo(open('duel'))], ['cut', '회 뜨기', '어종마다 다른 접시', () => deckTo(open('cut'))],
    ['dive', '바닷속 구경', '풍덩 들어가 둘러보기', () => underTo(() => {})], ['bait', '밥 주기', '자주 주면 친해져요', () => underTo(open('bait'))],
    ['rod', '물속에서 낚시', '바늘 앞의 물고기가 다 보여요', () => underTo(open('rod'))], ['plant', '바다 꾸미기', '해초와 집을 심어요', () => underTo(open('plant'))],
    ['brag', '친구 바다', '바다 코드로 놀러 가요', () => deckTo(open('brag'))], ['wall', '배경화면', '컴퓨터 바탕에 내 바다를', () => FT.go('more-wall')],
  ];
  const card = ([k, n, s, f, big]) => h('button.game' + (big ? '.big' : ''), { type: 'button', id: 'game-' + k, onclick: () => { FT.snd('tick'); f(); } }, h('img', { src: `pic/g-${k}.jpg`, alt: '', loading: big ? 'eager' : 'lazy', decoding: 'async', width: 640, height: 400 }), h('span', h('b', n), h('small', s)));
  X.play = {
    show(root) { const v = S.set.duel, rec = v && (v.w || v.l) ? `${v.w}승 ${v.l}패` : ''; const all = (FT.big && FT.big.can ? [['big', '큰바다' + (FT.big.demo ? ' 맛보기' : ''), '전국 낚시꾼의 물고기가 다 모인 바다', () => FT.big.enter(''), 1]] : []).concat(GAME); fill(root, h('header.hd', h('div.row', h('h1', '놀이'))), h('div.games', all.map((g) => { const e = card(g); if (g[0] === 'duel' && rec) e.querySelector('small').textContent = `지금까지 ${rec}`; return e; }))); },
    hide() {},
  };
  /* ───── 나 ───── */
  const row = (i, n, s, to) => h('a.mrow', { href: '#' + to, id: 'me-' + to }, h('i', icon(i)), h('span.grow', h('b', n), h('small', s)), icon('next'));
  let off = null;
  X.me = {
    show(root) {
      const draw = () => {
        const l = S.list, k = FT.mine(l).size, top = l.filter((r) => r.sp && r.len).sort((a, b) => b.len / FT.spOf(b).max - a.len / FT.spOf(a).max)[0], got = FT.badges(l).filter((b) => b.got).length, fr = FT.bond ? FT.bond.top(8) : [], num = (n, t) => h('div', h('b', FT.num(n)), h('small', t)), v = S.set.duel || {};
        fill(root, h('header.hd', h('div.row', h('h1', '나'))),
          h('section.prof', h('div.av', top ? FT.thumb(top, 112, 112) : FT.art(FT.sp('chamdom'), 104, 70, { now: true })), h('div.grow', h('h2', S.set.name ? `${S.set.name}의 바다` : '나만의 바다'), FT.tagName && FT.tagName() ? h('p.mytag', FT.tagName()) : null, h('p', top ? `가장 큰 물고기는 ${FT.nameOf(top)} ${FT.cm(top.len)}` : '첫 물고기를 기다리는 중이에요'), h('div.nums', num(k, '종'), num(l.length, '마리'), num(got, '칭호'), (v.w || v.l) ? num(v.w || 0, '승') : null))),
          fr.length ? h('section.set.tight', h('h2', '친한 물고기'), h('div.strip', fr.map(([r]) => { const b = FT.bond.lv(r.id); return h('button.bit.fishy', { type: 'button', onclick: () => FT.go('c-' + r.id) }, FT.thumb(r, 104, 58), h('b', FT.nameOf(r)), h('small', b.name)); }))) : null,
          h('nav.mlist', { 'aria-label': '내 메뉴' }, row('log', '기록장', l.length ? `${FT.num(l.length)}마리, 칭호 ${got}개` : '달력, 통계, 칭호', 'log'), FT.big && FT.big.can ? h('button.mrow', { type: 'button', id: 'me-rank', onclick: () => FT.big.rank() }, h('i', icon('medal')), h('span.grow', h('b', '랭킹'), h('small', '이달의 대물, 어종별, 도감왕')), icon('next')) : null, FT.app && FT.app.kind === 'android' ? h('button.mrow', { type: 'button', id: 'me-wall', onclick: () => FT.app.run('wall') }, h('i', icon('full')), h('span.grow', h('b', '폰 배경화면'), h('small', '내 바다가 홈 화면 뒤에서 살아 움직여요')), icon('next')) : null, row('screen', '컴퓨터 배경화면', '바탕화면에서 헤엄치게 하기', 'more-wall'), row('link', '폰과 컴퓨터 잇기', '폰에서 등록하면 컴퓨터에도 바로', 'more-conn'), h('button.mrow', { type: 'button', id: 'me-brag', onclick: () => deckTo(open('brag')) }, h('i', icon('brag')), h('span.grow', h('b', '친구에게 자랑'), h('small', '바다 코드와 사진 보내기')), icon('next')), row('ask', '낚시 비서', '철, 미끼, 규정 물어보기', 'ask')),
          h('nav.mlist', { 'aria-label': '설정' }, row('more', '설정', '별명, 소리, 진동, 천적', 'more-set'), row('down', '백업', '파일로 저장하고 되돌리기', 'more-back'), row('info', '알아두기', '자료 출처와 개인정보', 'more-about'), h('button.mrow', { type: 'button', id: 'me-film', onclick: () => { FT.open.replay ? FT.open.replay() : FT.toast('다시 열면 시작 영상이 나와요.'); } }, h('i', icon('play')), h('span.grow', h('b', '시작 영상 다시 보기'), h('small', '바닷속에서 좌대까지')), icon('next'))));
      };
      draw(); let key = ''; off = S.on((w) => { if (w === 'sync') return; const q = [S.list.length, S.set.name, S.set.tag, S.state].join(); if (q !== key) { key = q; draw(); } });
    },
    hide() { if (off) off(); off = null; },
  };
  void D; void btn;
})(window);
