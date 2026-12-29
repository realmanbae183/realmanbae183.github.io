/* 도감 기본 60종: 이름, 크기, 습성, 설명, 법 규정, 생김새 단서, 그림 재료(art).
   규정 출처: 수산자원관리법 시행령 별표 1·2, 내수면어업법 시행령 별표 1, 생물다양성법 제24조의3 (2026-12-25 확인) */
(function (G) {
  'use strict';
  const FT = (G.FT = G.FT || {});

  /* w: f 민물 / s 바다,  typ 흔한 크기, big 대물 기준, max 최대(cm)
     lay: 사는 층 top/mid/bot,  sch: 떼 짓는 정도 0~1,  spd: 빠르기
     tr: 생김새로 찾기용 [모양, 수염(1/0), 무늬, 색]
     rule: min(이하면 금지, cm), range(사이면 금지), closed([MM-DD, MM-DD]), some(지역에 따라 다름), note */
  const S = [
    /* ---------- 민물 ---------- */
    { id: 'bungeo', ko: '붕어', al: ['참붕어', '토종붕어', '토종 붕어'], sci: 'Carassius auratus', w: 'f', typ: 20, big: 30.3, max: 50, lay: 'mid', sch: .4, spd: .8,
      txt: '민물낚시의 기본이에요. 한 자(30.3cm)를 넘기면 월척이라고 불러요.', tr: ['보통', 0, '민무늬', '금갈색'],
      art: { sh: 'carp', c: ['#565329', '#b4994b', '#f0e3b6'], fc: '#8f7d45', tail: ['fork', .07, .15], d: [['l', .40, .72, .1, 17]], a: [['t', .66, .755, .09, 6]], pv: [.42, .1], pc: [.235, .42, .11], e: [.088, -.03, .019, '#cfa63c'], m: ['n', .034], g: .215, sc: .036, ll: .3 } },
    { id: 'tteok', ko: '떡붕어', al: ['헤라부나'], sci: 'Carassius cuvieri', w: 'f', typ: 28, big: 40, max: 55, lay: 'mid', sch: .5, spd: .8,
      txt: '일본에서 들여온 붕어예요. 등이 높고, 식물성 플랑크톤을 걸러 먹어서 떡밥낚시로 많이 잡아요.', tr: ['넓적', 0, '민무늬', '은색'],
      art: { sh: 'hera', c: ['#626b60', '#c0c5b5', '#f7f5e8'], fc: '#8b8f80', tail: ['fork', .08, .155], d: [['l', .42, .72, .1, 17]], a: [['t', .66, .755, .09, 6]], pv: [.42, .1], pc: [.23, .42, .11], e: [.09, -.018, .021, '#d9c98a'], m: ['u', .03], g: .21, sc: .034, ll: .3 } },
    { id: 'ingeo', ko: '잉어', al: ['발갱이'], sci: 'Cyprinus carpio', w: 'f', typ: 50, big: 80, max: 110, lay: 'bot', sch: .2, spd: .7,
      txt: '입가에 수염이 두 쌍 있어요. 붕어랑 헷갈리면 수염부터 보세요.', tr: ['보통', 1, '민무늬', '금갈색'],
      art: { sh: 'koi', c: ['#54461d', '#ba9039', '#f4e2aa'], fc: '#a5662f', tail: ['fork', .085, .14], d: [['l', .37, .71, .088, 20]], a: [['t', .66, .75, .085, 6]], pv: [.42, .095], pc: [.225, .5, .11], e: [.092, -.028, .014, '#caa04a'], m: ['n', .034], g: .21, sc: .031, br: 'carp', ll: .3 } },
    { id: 'hyangeo', ko: '향어', al: ['이스라엘잉어', '이스라엘 잉어', '독일잉어'], sci: 'Cyprinus carpio', w: 'f', typ: 45, big: 65, max: 90, lay: 'bot', sch: .3, spd: .7,
      txt: '비늘이 듬성듬성한 잉어 개량종이에요. 이스라엘에서 들여와서 이스라엘잉어라고도 해요.', tr: ['보통', 1, '민무늬', '금갈색'],
      art: { sh: 'mirror', c: ['#3c4025', '#8b8346', '#e2d6a2'], fc: '#7a6b3a', tail: ['fork', .08, .145], d: [['l', .37, .71, .09, 20]], a: [['t', .66, .75, .085, 6]], pv: [.42, .095], pc: [.225, .5, .11], e: [.092, -.034, .015, '#caa04a'], m: ['n', .034], g: .21, sc: 0, br: 'carp', pt: [['mirror']], ll: .25 } },
    { id: 'koi', ko: '비단잉어', al: ['코이'], sci: 'Cyprinus carpio', w: 'f', typ: 45, big: 65, max: 90, lay: 'mid', sch: .5, spd: .7,
      txt: '관상용으로 개량한 잉어예요. 무늬가 마리마다 달라요.', tr: ['보통', 1, '얼룩', '붉은색'],
      art: { sh: 'koi', c: ['#efe7da', '#fdf7ee', '#ffffff'], fc: '#fbeee0', tail: ['fork', .085, .14], d: [['l', .37, .71, .088, 20]], a: [['t', .66, .75, .085, 6]], pv: [.42, .095], pc: [.225, .5, .11], e: [.092, -.028, .014, '#caa04a'], m: ['n', .034], g: .21, sc: .031, sa: .5, br: 'carp', pt: [['patch', '#e4461d', 6, .14, 3], ['patch', '#1d2327', 5, .06, 8]], ll: .15 } },
    { id: 'megi', ko: '메기', al: [], sci: 'Silurus asotus', w: 'f', typ: 40, big: 70, max: 120, lay: 'bot', sch: 0, spd: .6,
      txt: '밤에 움직이는 사냥꾼이에요. 눈은 작지만 긴 수염으로 먹이를 찾아요.', tr: ['길쭉', 1, '얼룩', '검정'],
      art: { sh: 'cat', tb: .88, c: ['#2b2f22', '#5f5c3d', '#ded7b6'], fc: '#4a4a33', tail: ['round', .02, .06], d: [['t', .27, .305, .07, 4]], a: [['l', .43, .885, .05, 44]], pv: [.4, .05], pc: [.185, .5, .085], e: [.088, -.042, .0085, '#d8c070'], m: ['w', .07], g: .17, sc: 0, br: 'cat', pt: [['mottle', '#1d2018', 60, .02, .3]], ll: .2 } },
    { id: 'dongjagae', ko: '동자개', al: ['빠가사리', '빠가'], sci: 'Tachysurus fulvidraco', w: 'f', typ: 17, big: 25, max: 35, lay: 'bot', sch: .3, spd: .8,
      txt: '잡으면 가슴지느러미 가시로 빠각빠각 소리를 내서 빠가사리라고 불러요.', warn: '등과 가슴지느러미 가시가 날카로워요.', tr: ['보통', 1, '얼룩', '금갈색'],
      art: { sh: 'bagrid', c: ['#4a3b16', '#c59b34', '#f6e39c'], fc: '#8a6a25', tail: ['fork', .11, .12], d: [['t', .27, .355, .12, 6]], ad: [.6, .7, .035], a: [['f', .6, .72, .06, 14]], pv: [.47, .06], pc: [.2, .55, .1], e: [.078, -.028, .013, '#d9c27a'], m: ['d', .035], g: .19, sc: 0, br: 'bag', pt: [['saddle', '#33260f', [[.28, .1], [.47, .09], [.66, .08]], .75]], ll: .4 } },
    { id: 'gamulchi', ko: '가물치', al: [], sci: 'Channa argus', w: 'f', typ: 55, big: 80, max: 100, lay: 'bot', sch: 0, spd: .7,
      txt: '공기로도 숨을 쉴 수 있어서 산소가 적은 물에서도 잘 버텨요.', tr: ['길쭉', 0, '얼룩', '검정'],
      art: { sh: 'snake', tb: .86, c: ['#2f331f', '#7b784b', '#e8e3c6'], fc: '#4b4a2f', tail: ['round', .06, .075], d: [['l', .27, .85, .05, 50]], a: [['l', .48, .85, .042, 33]], pv: [.29, .06], pc: [.215, .45, .1], e: [.062, -.03, .0095, '#d8b04a'], m: ['b', .085], g: .2, sc: .02, sa: .5, pt: [['blotch', '#23261a', 9, .055, -.3, .75], ['blotch', '#23261a', 10, .04, .35, .55]], ll: .1 } },
    { id: 'ssogari', ko: '쏘가리', al: [], sci: 'Siniperca scherzeri', w: 'f', typ: 27, big: 45, max: 70, lay: 'bot', sch: 0, spd: .9,
      txt: '표범 같은 무늬가 특징인 계류의 사냥꾼이에요.', warn: '지느러미 가시가 날카로워서 맨손으로 잡으면 다쳐요.', tr: ['보통', 0, '점', '노란색'],
      rule: { min: 18, some: [['04-20', '06-30']], note: '금어기는 지역마다 달라요. 전북·전남·경북·경남은 4/20~5/30(댐·호수 5/10~6/20), 나머지 지역은 5/1~6/10(댐·호수 5/20~6/30)이에요.', law: 'f' },
      art: { sh: 'perch', c: ['#8b6a1c', '#dcae3d', '#fbf0c8'], fc: '#c79a35', tail: ['round', .05, .1], d: [['s', .29, .56, .085, 12], ['f', .555, .71, .085, 12]], a: [['f', .6, .71, .075, 9]], pv: [.31, .09], pc: [.255, .5, .095], e: [.108, -.047, .0155, '#d99a2e'], m: ['b', .085], g: .245, sc: 0, pt: [['rosette', '#2b1f0e', 34]], fp: '#2b1f0e', ll: .1 } },
    { id: 'bass', ko: '배스', al: ['큰입배스', '베스', '큰입우럭'], sci: 'Micropterus salmoides', w: 'f', typ: 33, big: 50, max: 65, lay: 'mid', sch: .2, spd: 1,
      txt: '북미에서 온 물고기예요. 입이 눈 뒤까지 찢어져 있어요.', warn: '생태계교란 생물이라 다시 풀어주면(방생) 안 돼요.', eco: 1, tr: ['보통', 0, '줄', '초록색'],
      art: { sh: 'bass', c: ['#3b4a26', '#90a45c', '#f4f4e4'], fc: '#6f7d48', tail: ['fork', .045, .115], d: [['s', .32, .5, .05, 9], ['f', .515, .69, .085, 13]], a: [['f', .6, .7, .07, 10]], pv: [.32, .085], pc: [.27, .5, .095], e: [.105, -.042, .0145, '#c98a2c'], m: ['b', .115], g: .255, sc: .02, sa: .6, pt: [['band', '#222c17', 0, .05, .8]], ll: .1 } },
    { id: 'songeo', ko: '무지개송어', al: ['송어', '석조송어'], sci: 'Oncorhynchus mykiss', w: 'f', typ: 38, big: 60, max: 80, lay: 'mid', sch: .4, spd: 1.2,
      txt: '옆구리의 분홍 띠가 이름이 됐어요. 찬물을 좋아해서 겨울 얼음낚시의 주인공이에요.', tr: ['길쭉', 0, '점', '은색'],
      art: { sh: 'trout', c: ['#4a5e50', '#b9c5bd', '#fcfbf6'], fc: '#a9a78f', tail: ['fork', .035, .12], d: [['t', .43, .55, .09, 11]], ad: [.69, .72, .035], a: [['t', .64, .725, .08, 9]], pv: [.5, .075], pc: [.215, .6, .1], e: [.075, -.03, .0135, '#cdb36a'], m: ['b', .075], g: .195, sc: 0, pt: [['stripe', '#e2707f', -.02, .34, .55, .12, .8], ['dots', '#1e2620', 150, .0055, -1, .25, .85]], fp: '#1e2620', ll: .1 } },
    { id: 'bingeo', ko: '빙어', al: ['공어'], sci: 'Hypomesus nipponensis', w: 'f', typ: 10, big: 14, max: 17, lay: 'mid', sch: 1, spd: 1.3,
      txt: '겨울 얼음낚시의 주인공이에요. 몸이 비칠 만큼 맑아요.', tr: ['길쭉', 0, '민무늬', '은색'],
      rule: { closed: [['03-01', '03-20']], law: 'f' },
      art: { sh: 'slender', c: ['#74887a', '#dbe6de', '#ffffff'], fc: '#c9d4cc', tail: ['fork', .09, .09], d: [['t', .45, .53, .08, 8]], ad: [.7, .725, .02], a: [['t', .6, .71, .055, 12]], pv: [.47, .06], pc: [.2, .5, .08], e: [.065, -.01, .017, '#e8ead8'], m: ['n', .04], g: .185, sc: 0, pt: [['stripe', '#f7fbfa', 0, .16, .7, .2, .8]], ll: 0 } },
    { id: 'baemjangeo', ko: '뱀장어', al: ['민물장어', '장어'], sci: 'Anguilla japonica', w: 'f', typ: 55, big: 80, max: 100, lay: 'bot', sch: 0, spd: .7,
      txt: '바다에서 태어나 강에서 자라고, 알을 낳으러 다시 먼바다로 가요.', tr: ['장어', 0, '민무늬', '검정'],
      rule: { range: [15, 45], closed: [['10-01', '03-31']], note: '댐·호수에서는 금어기가 적용되지 않아요.', law: 'f' },
      art: { k: 'eel', h: .031, c: ['#272d1f', '#565c3c', '#f1ecd4'], fc: '#3a4030', e: [.032, -.007, .0062, '#d7c57a'], ds: .33 } },
    { id: 'cheolgap', ko: '철갑상어', al: [], sci: 'Acipenser', w: 'f', typ: 80, big: 120, max: 250, lay: 'bot', sch: .1, spd: .7,
      txt: '이름은 상어지만 상어가 아니에요. 등과 옆구리에 뼈로 된 단단한 비늘판이 줄지어 있어요.', tr: ['길쭉', 1, '줄', '검정'],
      art: { sh: 'sturg', tb: .83, c: ['#444a43', '#8b8f82', '#f1eddf'], fc: '#5a5f57', tail: ['het', .1, .1], d: [['t', .7, .775, .055, 10]], a: [['t', .72, .785, .045, 8]], pv: [.62, .05], pc: [.23, .85, .1], e: [.128, -.026, .0062, '#d7cfa8'], m: ['s', 0], g: .215, sc: 0, br: 'sturg', pt: [['scutes', '#e4e0cf']], ll: 0 } },
    { id: 'tilapia', ko: '틸라피아', al: ['역돔', '틸리피아', '나일틸라피아'], sci: 'Oreochromis niloticus', w: 'f', typ: 27, big: 40, max: 55, lay: 'mid', sch: .3, spd: .8,
      txt: '아프리카에서 온 열대 물고기예요. 횟집에서는 역돔이라고 부르기도 해요.', tr: ['넓적', 0, '줄', '은색'],
      art: { sh: 'tila', c: ['#474a46', '#9c9b8b', '#ece6d4'], fc: '#6b6a60', tail: ['trunc', .0, .11], d: [['s', .25, .62, .07, 16], ['t2', .6, .76, .1, 11]], a: [['t2', .6, .75, .09, 9]], pv: [.31, .13], pc: [.255, .35, .13], e: [.115, -.045, .018, '#d08a3a'], m: ['n', .045], g: .24, sc: .03, pt: [['bars', '#34363a', 8, .3, .78, .022, .38]], tb2: '#3c3d3a', ll: .15 } },
    { id: 'euneo', ko: '은어', al: [], sci: 'Plecoglossus altivelis', w: 'f', typ: 18, big: 25, max: 30, lay: 'mid', sch: .7, spd: 1.2,
      txt: '맑은 강에서 돌 이끼를 먹고 살아요. 몸에서 수박이나 오이 같은 향이 나요.', tr: ['길쭉', 0, '민무늬', '초록색'],
      rule: { some: [['04-01', '05-20'], ['09-01', '11-15']], note: '강원·경북은 4/20~5/20과 9/1~10/31, 나머지 지역은 4/1~4/30과 9/15~11/15가 금어기예요.', law: 'f' },
      art: { sh: 'ayu', c: ['#5a6533', '#b7bb88', '#f9f7ea'], fc: '#c2a94a', tail: ['fork', .1, .11], d: [['t', .43, .56, .12, 11]], ad: [.69, .725, .03], a: [['l', .62, .755, .05, 15]], pv: [.47, .075], pc: [.2, .5, .1], e: [.068, -.022, .0145, '#e0d9a8'], m: ['n', .055], g: .185, sc: 0, pt: [['oval', '#ecc53a', .245, -.05, .03, .055, .85]], ll: .15 } },
    { id: 'sancheoneo', ko: '산천어', al: [], sci: 'Oncorhynchus masou', w: 'f', typ: 21, big: 30, max: 35, lay: 'mid', sch: .3, spd: 1.2,
      txt: '송어가 바다로 가지 않고 계곡에 남은 거예요. 옆구리에 타원 무늬가 줄지어 있어요.', tr: ['길쭉', 0, '점', '은색'],
      rule: { min: 20, law: 'f' },
      art: { sh: 'trout', c: ['#575634', '#c0ba92', '#fdfaf0'], fc: '#c1a765', tail: ['fork', .06, .115], d: [['t', .43, .55, .09, 11]], ad: [.69, .72, .035], a: [['t', .64, .725, .08, 9]], pv: [.5, .075], pc: [.215, .6, .1], e: [.075, -.03, .016, '#cdb36a'], m: ['b', .07], g: .195, sc: 0, pt: [['stripe', '#e79a86', 0, .2, .7, .2, .4], ['parr', '#3f4d5b', 9, .7], ['dots', '#22251c', 60, .0065, -.95, -.25, .8]], ll: .1 } },
    { id: 'bluegill', ko: '블루길', al: ['파랑볼우럭'], sci: 'Lepomis macrochirus', w: 'f', typ: 15, big: 22, max: 30, lay: 'mid', sch: .5, spd: .9,
      txt: '아가미 뚜껑 끝의 검푸른 점이 이름이 됐어요.', warn: '생태계교란 생물이라 다시 풀어주면(방생) 안 돼요.', eco: 1, tr: ['넓적', 0, '줄', '초록색'],
      art: { sh: 'gill', c: ['#36453a', '#7f926c', '#f0a548'], fc: '#5a6b55', tail: ['fork', .045, .12], d: [['s', .29, .52, .075, 10], ['f', .515, .71, .1, 12]], a: [['f', .54, .71, .09, 11]], pv: [.32, .1], pc: [.265, .3, .13], e: [.115, -.055, .023, '#b5502c'], m: ['n', .04], g: .245, sc: .028, pt: [['bars', '#26332b', 7, .3, .76, .03, .42], ['ear', '#0f2234']], ll: .1 } },
    { id: 'pirami', ko: '피라미', al: ['피래미', '불거지'], sci: 'Zacco platypus', w: 'f', typ: 12, big: 16, max: 18, lay: 'top', sch: .9, spd: 1.4,
      txt: '여름 산란기가 되면 수컷 몸에 청록색과 붉은색이 올라와요.', tr: ['길쭉', 0, '줄', '은색'],
      art: { sh: 'minnow', c: ['#47665f', '#aec7bd', '#ffffff'], fc: '#e0a27a', tail: ['fork', .1, .115], d: [['t', .45, .55, .1, 8]], a: [['t2', .58, .73, .13, 10]], pv: [.45, .085], pc: [.22, .55, .1], e: [.075, -.018, .0165, '#e07a5a'], m: ['n', .04], g: .205, sc: .026, pt: [['bars', '#2f8d95', 10, .26, .78, .026, .6], ['bars', '#ec8f88', 9, .29, .75, .014, .55]], ll: 0 } },
    { id: 'nuchi', ko: '누치', al: ['눈치'], sci: 'Hemibarbus labeo', w: 'f', typ: 40, big: 60, max: 75, lay: 'bot', sch: .4, spd: 1,
      txt: '강바닥을 뒤지며 먹이를 찾는 힘 좋은 물고기예요.', tr: ['길쭉', 1, '민무늬', '은색'],
      art: { sh: 'barbel', c: ['#5f6a63', '#c4cac2', '#ffffff'], fc: '#b7b29c', tail: ['fork', .09, .125], d: [['t', .37, .49, .115, 8]], a: [['t', .64, .72, .08, 7]], pv: [.43, .085], pc: [.23, .6, .1], e: [.11, -.036, .0165, '#dcd2a2'], m: ['d', .04], g: .225, sc: .025, br: 'one', pt: [['spots1', '#4a564f', 8, .013, -.12, .4]], ll: .35 } },
    { id: 'gangjunchi', ko: '강준치', al: [], sci: 'Chanodichthys erythropterus', w: 'f', typ: 50, big: 80, max: 100, lay: 'top', sch: .3, spd: 1.2,
      txt: '몸이 은빛 칼처럼 길고 입이 위를 향해요. 1m 가까이 자라기도 해요.', tr: ['길쭉', 0, '민무늬', '은색'],
      art: { sh: 'culter', c: ['#61726f', '#d0dada', '#ffffff'], fc: '#aab4b0', tail: ['fork', .1, .12], d: [['t', .46, .55, .1, 8]], a: [['t2', .6, .75, .075, 22]], pv: [.42, .08], pc: [.21, .7, .1], e: [.07, -.012, .0175, '#e6e0bc'], m: ['u', .045], g: .195, sc: .018, sa: .7, ll: .25 } },

    /* ---------- 바다 ---------- */
    { id: 'ureok', ko: '우럭', al: ['조피볼락'], sci: 'Sebastes schlegelii', w: 's', typ: 30, big: 45, max: 65, lay: 'bot', sch: .2, spd: .8,
      txt: '정식 이름은 조피볼락이에요. 알이 아니라 새끼를 낳아요.', tr: ['보통', 0, '얼룩', '검정'],
      rule: { min: 23, law: 's' },
      art: { sh: 'rock', c: ['#1f2326', '#50585a', '#c0c1b6'], fc: '#33393b', tail: ['fork', .012, .105], d: [['s', .27, .55, .085, 13], ['f', .54, .705, .09, 12]], a: [['f', .59, .7, .075, 8]], pv: [.31, .1], pc: [.27, .45, .14], e: [.115, -.058, .02, '#c7b47a'], m: ['b', .095], g: .265, sc: .018, sa: .5, pt: [['slant', '#111417', 4, .06, .5], ['mottle', '#0f1214', 90, .012, .4]], ll: .3 } },
    { id: 'bollak', ko: '볼락', al: ['뽈락', '뽈라구'], sci: 'Sebastes inermis', w: 's', typ: 18, big: 25, max: 35, lay: 'mid', sch: .7, spd: .8,
      txt: '눈이 큰 야행성 물고기라 밤낚시로 많이 잡아요.', tr: ['보통', 0, '줄', '금갈색'],
      rule: { min: 15, law: 's' },
      art: { sh: 'rock', c: ['#45372c', '#93785f', '#efe0cc'], fc: '#7a6450', tail: ['fork', .02, .105], d: [['s', .27, .55, .09, 13], ['f', .54, .705, .09, 13]], a: [['f', .59, .7, .08, 7]], pv: [.31, .1], pc: [.265, .45, .15], e: [.12, -.05, .03, '#d6c08a'], m: ['b', .085], g: .26, sc: .022, sa: .7, pt: [['bars', '#2e231b', 5, .3, .72, .04, .35]], ll: .25 } },
    { id: 'ssombaengi', ko: '쏨뱅이', al: ['삼뱅이'], sci: 'Sebastiscus marmoratus', w: 's', typ: 20, big: 28, max: 35, lay: 'bot', sch: 0, spd: .6,
      txt: '바위틈에 붙어서 먹이를 기다리는 물고기예요.', warn: '지느러미 가시에 독이 있어요. 꼭 집게를 쓰세요.', tr: ['보통', 0, '얼룩', '붉은색'],
      art: { sh: 'rock', c: ['#5e2416', '#b9593c', '#f6dcc8'], fc: '#a34d35', tail: ['round', .02, .1], d: [['s', .27, .55, .085, 12], ['f', .54, .705, .09, 12]], a: [['f', .59, .7, .08, 7]], pv: [.31, .1], pc: [.265, .5, .16], e: [.12, -.062, .021, '#e0b070'], m: ['b', .1], g: .265, sc: 0, pt: [['mottle', '#3a130b', 70, .018, .5], ['mottle', '#f7dfcc', 60, .012, .6]], fp: '#f0cfb8', ll: .1 } },
    { id: 'gwangeo', ko: '광어', al: ['넙치', '대광어'], sci: 'Paralichthys olivaceus', w: 's', typ: 45, big: 70, max: 100, lay: 'bot', sch: 0, spd: .6,
      txt: '정식 이름은 넙치예요. 눈이 왼쪽에 몰려 있어요. 좌광우도라고 외우면 쉬워요.', tr: ['납작', 0, '점', '금갈색'],
      rule: { min: 35, law: 's' },
      art: { k: 'flat', h: .185, c: ['#6d5b3b', '#8f7950', '#a99263'], fc: '#7d6a45', m: .1, pt: [['fdots', '#efe4c4', 60, .007, .55], ['fring', '#3b2e1a', 16, .017, .5]], tailR: .02 } },
    { id: 'dodari', ko: '문치가자미', al: ['도다리', '봄도다리', '참도다리'], sci: 'Pseudopleuronectes yokohamae', w: 's', typ: 25, big: 38, max: 50, lay: 'bot', sch: 0, spd: .6,
      txt: '봄 도다리쑥국에 들어가는 게 보통 이 물고기예요. 광어와 반대로 눈이 오른쪽에 있어요.', tr: ['납작', 0, '얼룩', '금갈색'],
      rule: { min: 20, closed: [['12-01', '01-31']], law: 's' },
      art: { k: 'flat', h: .215, face: 'r', c: ['#5f5945', '#8d8467', '#a79d7c'], fc: '#77704f', m: .045, pt: [['fblot', '#3e3a2a', 20, .04, .4], ['fdots', '#d8cfae', 40, .006, .45]], tailR: .03 } },
    { id: 'gangdodari', ko: '강도다리', al: [], sci: 'Platichthys stellatus', w: 's', typ: 32, big: 45, max: 70, lay: 'bot', sch: 0, spd: .6,
      txt: '지느러미의 검은 줄무늬가 특징이에요. 이름은 도다리인데 눈은 왼쪽에 있어요.', tr: ['납작', 0, '줄', '검정'],
      art: { k: 'flat', h: .205, c: ['#3f3f33', '#66664f', '#7e7d61'], fc: '#e2b64a', m: .05, fbar: '#1c1c17', pt: [['fdots', '#a5a283', 80, .006, .5]], tailR: .02 } },
    { id: 'chamgajami', ko: '참가자미', al: ['가자미'], sci: 'Pseudopleuronectes herzensteini', w: 's', typ: 25, big: 35, max: 50, lay: 'bot', sch: .2, spd: .6,
      txt: '동해에서 많이 잡혀요. 눈 없는 쪽 가장자리에 노란 띠가 있어요.', tr: ['납작', 0, '점', '금갈색'],
      rule: { min: 20, law: 's' },
      art: { k: 'flat', h: .195, face: 'r', c: ['#775d33', '#a0824e', '#b99a63'], fc: '#a98a4d', m: .045, pt: [['fdots', '#f0e2b6', 70, .006, .55], ['fdots', '#4b3818', 60, .006, .45]], tailR: .02 } },
    { id: 'chamdom', ko: '참돔', al: ['도미', '상사리', '빨간돔'], sci: 'Pagrus major', w: 's', typ: 40, big: 70, max: 100, lay: 'mid', sch: .2, spd: .9,
      txt: '분홍빛 몸에 파란 점이 별처럼 박혀 있어요. 바다의 여왕이라고 불려요.', tr: ['넓적', 0, '점', '붉은색'],
      rule: { min: 24, law: 's' },
      art: { sh: 'bream', c: ['#b8393f', '#ee938a', '#fff3ee'], fc: '#e27a72', tail: ['fork', .1, .145], te: '#5a2226', d: [['s', .29, .55, .085, 12], ['l', .54, .7, .06, 10]], a: [['l', .58, .69, .06, 8]], pv: [.33, .11], pc: [.27, .4, .2], e: [.14, -.075, .0225, '#d9a552'], m: ['n', .055], g: .25, sc: .022, pt: [['dots', '#3fb2ee', 60, .0055, -.95, .15, .95]], ll: .15 } },
    { id: 'gamseong', ko: '감성돔', al: ['감생이', '살감성돔'], sci: 'Acanthopagrus schlegelii', w: 's', typ: 33, big: 50, max: 65, lay: 'mid', sch: .2, spd: .9,
      txt: '어릴 때는 거의 수컷이다가 자라면서 암컷으로 바뀌어요.', tr: ['넓적', 0, '줄', '은색'],
      rule: { min: 25, closed: [['05-01', '05-31']], law: 's' },
      art: { sh: 'bream', c: ['#2a3137', '#929b9f', '#f3f4f2'], fc: '#4a5257', tail: ['fork', .075, .14], te: '#1f2529', d: [['s', .29, .55, .095, 11], ['l', .54, .7, .065, 11]], a: [['s', .58, .69, .075, 6]], pv: [.33, .11], pc: [.27, .42, .19], e: [.135, -.07, .0195, '#d5b866'], m: ['n', .055], g: .25, sc: .022, pt: [['bars', '#23292e', 7, .27, .74, .025, .4]], ll: .2 } },
    { id: 'doldom', ko: '돌돔', al: ['줄돔', '갓돔'], sci: 'Oplegnathus fasciatus', w: 's', typ: 33, big: 50, max: 75, lay: 'mid', sch: .1, spd: .8,
      txt: '이빨이 새 부리처럼 단단해서 소라와 성게를 깨 먹어요.', tr: ['넓적', 0, '줄', '검정'],
      rule: { min: 24, law: 's' },
      art: { sh: 'doldom', c: ['#77858a', '#d0d8d8', '#f6f7f3'], fc: '#23292d', tail: ['fork', .045, .125], d: [['s', .3, .55, .06, 12], ['f', .54, .72, .095, 16]], a: [['f', .56, .71, .085, 12]], pv: [.33, .11], pc: [.265, .35, .12], e: [.125, -.055, .0165, '#8b6a3a'], m: ['k', .035], g: .24, sc: 0, pt: [['bars', '#14181b', 7, .115, .79, .036, .95]], ll: 0 } },
    { id: 'dotdom', ko: '돗돔', al: ['전설의 심해어'], sci: 'Stereolepis doederleini', w: 's', typ: 110, big: 150, max: 200, lay: 'bot', sch: 0, spd: .5,
      txt: '깊은 바다에 살고 2m 가까이 자라요. 전설의 물고기라고 불려요.', tr: ['보통', 0, '줄', '검정'],
      art: { sh: 'grouper', c: ['#232324', '#5c574f', '#bfb4a0'], fc: '#33322f', tail: ['fork', .015, .115], d: [['s', .29, .53, .085, 11], ['f', .52, .7, .075, 10]], a: [['f', .59, .69, .065, 8]], pv: [.32, .1], pc: [.265, .5, .115], e: [.11, -.055, .0135, '#bfa566'], m: ['b', .1], g: .26, sc: .018, sa: .6, pt: [['stripe', '#17171a', -.35, .13, .8, .1, .4], ['stripe', '#17171a', .05, .13, .8, .1, .35]], ll: .1 } },
    { id: 'nongeo', ko: '농어', al: ['깔따구', '따오기'], sci: 'Lateolabrax japonicus', w: 's', typ: 55, big: 80, max: 100, lay: 'top', sch: .2, spd: 1.2,
      txt: '바다와 강을 오가는 사냥꾼이에요. 바늘에 걸리면 머리를 흔들며 뛰어오르는 바늘털이로 유명해요.', tr: ['길쭉', 0, '민무늬', '은색'],
      rule: { min: 30, law: 's' },
      art: { sh: 'seabass', c: ['#4b5f58', '#b8c5c2', '#ffffff'], fc: '#7d8a85', tail: ['fork', .07, .12], d: [['s', .32, .525, .1, 12], ['f', .545, .695, .075, 13]], a: [['f', .6, .69, .075, 8]], pv: [.33, .095], pc: [.25, .5, .1], e: [.1, -.037, .015, '#dcc98c'], m: ['b', .095], g: .24, sc: .015, sa: .6, ll: .35 } },
    { id: 'jeomnongeo', ko: '점농어', al: ['활점농어'], sci: 'Lateolabrax maculatus', w: 's', typ: 55, big: 80, max: 100, lay: 'top', sch: .2, spd: 1.2,
      txt: '농어와 닮았지만 등과 옆구리에 검은 점이 또렷해요. 서해에 많아요.', tr: ['길쭉', 0, '점', '은색'],
      art: { sh: 'seabass', c: ['#4f605a', '#bcc7c3', '#ffffff'], fc: '#7d8a85', tail: ['fork', .06, .12], d: [['s', .32, .525, .1, 12], ['f', .545, .695, .075, 13]], a: [['f', .6, .69, .075, 8]], pv: [.33, .095], pc: [.25, .5, .1], e: [.1, -.037, .015, '#dcc98c'], m: ['b', .095], g: .24, sc: .015, sa: .6, pt: [['dots', '#1d2523', 46, .009, -.9, .05, .85]], fp: '#1d2523', ll: .3 } },
    { id: 'hongmineo', ko: '홍민어', al: ['점성어'], sci: 'Sciaenops ocellatus', w: 's', typ: 60, big: 90, max: 140, lay: 'bot', sch: .2, spd: .9,
      txt: '꼬리 쪽 검은 점 때문에 점성어라고도 불러요. 원래 미국 대서양 쪽에 살던 물고기예요.', tr: ['보통', 0, '점', '붉은색'],
      art: { sh: 'croaker', c: ['#7f4224', '#d68b5d', '#fdf2e4'], fc: '#b06a45', tail: ['trunc', 0, .105], d: [['s', .3, .435, .085, 10], ['l', .435, .72, .06, 24]], a: [['f', .6, .685, .07, 8]], pv: [.32, .095], pc: [.255, .55, .115], e: [.095, -.045, .013, '#d9b56a'], m: ['d', .06], g: .245, sc: .022, pt: [['ocell', '#15100d', .765, -.022, .0175]], ll: .2 } },
    { id: 'mineo', ko: '민어', al: ['통치', '암치'], sci: 'Miichthys miiuy', w: 's', typ: 60, big: 90, max: 110, lay: 'bot', sch: .2, spd: .9,
      txt: '부레로 소리를 내는 물고기예요. 여름이 제철이에요.', tr: ['보통', 0, '민무늬', '은색'],
      rule: { min: 33, law: 's' },
      art: { sh: 'croaker', c: ['#56534f', '#b6aa9c', '#fdf9f1'], fc: '#6e665e', tail: ['point', .03, .075], d: [['s', .3, .42, .095, 10], ['l', .42, .75, .05, 29]], a: [['f', .6, .67, .065, 7]], pv: [.31, .095], pc: [.25, .5, .13], e: [.095, -.045, .0135, '#d8c48c'], m: ['n', .075], g: .24, sc: .018, sa: .7, ll: .25 } },
    { id: 'sungeo', ko: '숭어', al: ['모치', '보리숭어', '개숭어'], sci: 'Mugil cephalus', w: 's', typ: 45, big: 65, max: 85, lay: 'top', sch: .8, spd: 1.2,
      txt: '물 위로 높이 뛰어오르는 걸로 유명해요.', tr: ['길쭉', 0, '민무늬', '은색'],
      art: { sh: 'mullet', c: ['#46535b', '#b8c3c8', '#ffffff'], fc: '#7e8a8e', tail: ['fork', .085, .125], d: [['s', .4, .46, .08, 4], ['t', .6, .675, .075, 8]], a: [['t', .59, .675, .075, 8]], pv: [.34, .085], pc: [.215, .05, .125], e: [.07, -.018, .0155, '#e5d79a'], m: ['n', .025], g: .2, sc: .026, pt: [['lines', '#5a6a72', 6, .3]], ll: 0 } },
    { id: 'noraemi', ko: '쥐노래미', al: ['노래미', '놀래미', '게르치'], sci: 'Hexagrammos otakii', w: 's', typ: 27, big: 40, max: 60, lay: 'bot', sch: 0, spd: .7,
      txt: '놀래미라고 많이 불러요. 산란기에는 수컷이 알을 지켜요.', tr: ['보통', 0, '얼룩', '금갈색'],
      rule: { min: 20, closed: [['11-01', '12-31']], note: '백령·대청 해역은 11/15~12/14예요.', law: 's' },
      art: { sh: 'greenling', c: ['#574521', '#ad8841', '#f0dfa9'], fc: '#8a6b34', tail: ['fork', .012, .1], d: [['s', .24, .49, .05, 19], ['l', .49, .74, .055, 23]], a: [['l', .45, .74, .05, 22]], pv: [.29, .085], pc: [.225, .45, .13], e: [.085, -.04, .014, '#d8a45a'], m: ['n', .045], g: .215, sc: .013, sa: .4, pt: [['net', '#3d2e14', 60, .02, .55], ['mottle', '#f3dfa6', 40, .009, .45]], ll: .15 } },
    { id: 'neungseongeo', ko: '능성어', al: ['구문쟁이', '바리'], sci: 'Hyporthodus septemfasciatus', w: 's', typ: 50, big: 80, max: 150, lay: 'bot', sch: 0, spd: .7,
      txt: '몸에 굵은 띠가 일곱 줄 있어요.', tr: ['보통', 0, '줄', '금갈색'],
      art: { sh: 'grouper', c: ['#635343', '#ae9880', '#e4d7c2'], fc: '#5d4d3e', tail: ['round', .03, .105], d: [['s', .29, .53, .075, 11], ['f', .52, .715, .085, 15]], a: [['f', .59, .7, .08, 9]], pv: [.32, .1], pc: [.265, .5, .125], e: [.11, -.055, .0155, '#c9a05c'], m: ['b', .1], g: .26, sc: 0, pt: [['bars', '#3a2a1f', 7, .16, .79, .042, .75]], ll: 0 } },
    { id: 'jabari', ko: '자바리', al: ['다금바리', '제주 다금바리'], sci: 'Epinephelus bruneus', w: 's', typ: 55, big: 80, max: 120, lay: 'bot', sch: 0, spd: .7,
      txt: '제주에서 다금바리라고 부르는 물고기의 진짜 이름은 자바리예요.', tr: ['보통', 0, '얼룩', '금갈색'],
      art: { sh: 'grouper', c: ['#634829', '#b48d5d', '#ecdab8'], fc: '#7a5c38', tail: ['round', .03, .105], d: [['s', .29, .53, .075, 11], ['f', .52, .715, .085, 14]], a: [['f', .59, .7, .08, 8]], pv: [.32, .1], pc: [.265, .5, .125], e: [.11, -.055, .0155, '#d3a55c'], m: ['b', .105], g: .26, sc: 0, pt: [['slant', '#3f2a14', 6, .045, .7], ['mottle', '#f0dcb4', 60, .012, .5]], ll: 0 } },
    { id: 'bangeo', ko: '방어', al: ['대방어', '마래미', '야도'], sci: 'Seriola quinqueradiata', w: 's', typ: 65, big: 90, max: 130, lay: 'top', sch: .6, spd: 1.6,
      txt: '겨울에 기름이 올라 대방어로 사랑받아요.', tr: ['길쭉', 0, '줄', '푸른색'],
      rule: { min: 30, law: 's' },
      art: { sh: 'yellowtail', c: ['#1d4860', '#a0c4cc', '#ffffff'], fc: '#7c8a5a', tail: ['lunate', .14, .15], tc: '#b49a3c', d: [['s', .33, .4, .032, 5], ['t2r', .41, .745, .08, 30]], a: [['t2r', .565, .745, .065, 18]], pv: [.31, .09], pc: [.24, .45, .1], e: [.09, -.022, .0135, '#e2d6a0'], m: ['n', .06], g: .23, sc: 0, pt: [['stripe', '#eac53b', -.1, .11, .78, .085, .9]], ll: 0 } },
    { id: 'busiri', ko: '부시리', al: ['히라스'], sci: 'Seriola lalandi', w: 's', typ: 80, big: 110, max: 180, lay: 'top', sch: .5, spd: 1.7,
      txt: '방어와 똑 닮았는데 위턱 끝이 둥글어요. 당기는 힘이 아주 세요.', tr: ['길쭉', 0, '줄', '푸른색'],
      art: { sh: 'yellowtail', ys: .9, c: ['#245a78', '#adcfd4', '#ffffff'], fc: '#a08a34', tail: ['lunate', .14, .145], tc: '#d6b233', d: [['s', .33, .4, .03, 5], ['t2r', .41, .745, .075, 32]], a: [['t2r', .575, .745, .06, 20]], pv: [.31, .09], pc: [.235, .45, .085], e: [.088, -.02, .013, '#e2d6a0'], m: ['n', .065], g: .225, sc: 0, pt: [['stripe', '#f8d433', -.06, .13, .78, .06, 1]], ll: 0 } },
    { id: 'jeongaengi', ko: '전갱이', al: ['매가리', '아지'], sci: 'Trachurus japonicus', w: 's', typ: 20, big: 35, max: 50, lay: 'mid', sch: 1, spd: 1.4,
      txt: '꼬리 쪽 옆줄에 딱딱한 모비늘이 있어요. 새끼는 매가리라고 불러요.', tr: ['보통', 0, '민무늬', '은색'],
      art: { sh: 'scad', c: ['#46705a', '#c5d5c7', '#ffffff'], fc: '#b2a964', tail: ['fork', .14, .135], d: [['s', .29, .4, .085, 8], ['t2r', .405, .745, .065, 28]], a: [['t2r', .5, .745, .055, 24]], pv: [.3, .075], pc: [.235, .3, .15], e: [.09, -.022, .0225, '#e6deaa'], m: ['n', .055], g: .225, sc: 0, pt: [['scute', '#e9efe6'], ['ear', '#1e2a22', .6]], ll: 0 } },
    { id: 'galchi', ko: '갈치', al: ['풀치', '은갈치', '먹갈치'], sci: 'Trichiurus lepturus', w: 's', typ: 80, big: 110, max: 150, lay: 'mid', sch: .5, spd: .7, stand: 1,
      txt: '물속에서 머리를 위로 하고 서서 지내요.', warn: '이빨이 아주 날카로워요.', tr: ['장어', 0, '민무늬', '은색'],
      rule: { closed: [['07-01', '07-31']], note: '금어기는 북위 33도 이북 해역이에요. 금지체장은 항문장(주둥이~항문) 18cm 이하예요.', law: 's' },
      art: { k: 'ribbon' } },
    { id: 'byeongeo', ko: '병어', al: ['자랭이'], sci: 'Pampus argenteus', w: 's', typ: 25, big: 35, max: 60, lay: 'mid', sch: .8, spd: .8,
      txt: '마름모꼴 은빛 몸이 특징이에요. 입이 아주 작아요.', tr: ['넓적', 0, '민무늬', '은색'],
      art: { sh: 'pomfret', c: ['#7f95a3', '#e0e9ed', '#ffffff'], fc: '#9fb0b9', tail: ['fork', .17, .19], d: [['fal', .42, .765, .12, 30]], a: [['fal', .44, .765, .13, 30]], pc: [.225, .1, .17], e: [.085, -.012, .0145, '#f0ecd6'], m: ['n', .018], g: .16, sc: 0, pt: [['dots', '#5d727e', 160, .0028, -.98, .5, .4]], ll: .15 } },
    { id: 'mangdung', ko: '문절망둑', al: ['망둥어', '망둑어', '문절이', '꼬시래기', '운저리'], sci: 'Acanthogobius flavimanus', w: 's', typ: 17, big: 25, max: 40, lay: 'bot', sch: .1, spd: .6,
      txt: '가을 서해안에서 쉽게 만나요. 배지느러미가 빨판처럼 붙어 있어요.', tr: ['길쭉', 0, '얼룩', '금갈색'],
      art: { sh: 'goby', tb: .8, c: ['#74623a', '#bca46c', '#f3ebd0'], fc: '#b49a62', tail: ['round', .07, .075], d: [['s', .27, .37, .07, 8], ['l', .4, .655, .062, 14]], a: [['l', .44, .65, .045, 12]], pv: [.24, .08], pc: [.225, .2, .11], e: [.095, -.057, .015, '#d9b870'], m: ['b', .07], g: .21, sc: .014, sa: .4, pt: [['spots1', '#4b3c1e', 8, .017, .05, .65], ['mottle', '#54452a', 40, .008, .4]], fp: '#5a4a28', ll: 0 } },
    { id: 'bungjangeo', ko: '붕장어', al: ['아나고', '바다장어'], sci: 'Conger myriaster', w: 's', typ: 50, big: 75, max: 100, lay: 'bot', sch: 0, spd: .6,
      txt: '횟집에서 아나고라고 부르는 그 장어예요. 옆구리에 흰 점이 한 줄로 나 있어요.', tr: ['장어', 0, '점', '금갈색'],
      rule: { min: 35, law: 's' },
      art: { k: 'eel', h: .032, c: ['#63502f', '#9d8257', '#f6ecd6'], fc: '#d8c79f', fe: '#2a2115', e: [.036, -.009, .0085, '#e0d3a2'], ds: .2, wd: 1 } },
    { id: 'godeungeo', ko: '고등어', al: ['고도리', '고돌이'], sci: 'Scomber japonicus', w: 's', typ: 28, big: 40, max: 50, lay: 'top', sch: 1, spd: 1.8,
      txt: '등에 물결무늬가 있어요. 떼로 몰려다녀서 한번 물기 시작하면 계속 나와요.', tr: ['길쭉', 0, '줄', '푸른색'],
      rule: { min: 21, some: [['04-01', '06-30']], note: '금어기는 4~6월 중 해양수산부가 고시한 한 달이에요.', law: 's' },
      art: { sh: 'mackerel', c: ['#1f6468', '#a8cdca', '#ffffff'], fc: '#7d8f8c', tail: ['fork', .13, .125], d: [['s', .3, .42, .08, 9], ['t', .555, .64, .045, 11]], fl: 5, a: [['t', .57, .645, .045, 11]], pv: [.31, .07], pc: [.24, .1, .095], e: [.085, -.015, .018, '#efe8c2'], m: ['n', .06], g: .225, sc: 0, pt: [['worm', '#0e3338', 26]], ll: 0 } },
    { id: 'samchi', ko: '삼치', al: ['고시'], sci: 'Scomberomorus niphonius', w: 's', typ: 55, big: 80, max: 100, lay: 'top', sch: .7, spd: 1.9,
      txt: '빠르게 헤엄치는 사냥꾼이라 메탈 루어에 잘 덤벼요.', warn: '이빨이 날카로워요.', tr: ['길쭉', 0, '점', '푸른색'],
      rule: { closed: [['05-01', '05-31']], law: 's' },
      art: { sh: 'spanish', c: ['#36536a', '#b9cad1', '#ffffff'], fc: '#4c6170', tail: ['lunate', .15, .13], d: [['l', .25, .5, .042, 19], ['t', .525, .61, .065, 15]], fl: 8, a: [['t', .54, .62, .06, 15]], pv: [.26, .05], pc: [.215, .1, .1], e: [.08, -.012, .013, '#ece6c4'], m: ['b', .085], g: .205, sc: 0, pt: [['rows', '#3a5266', 3, .011, .6]], ll: .2 } },
    { id: 'jeoneo', ko: '전어', al: ['엽삭', '되미'], sci: 'Konosirus punctatus', w: 's', typ: 20, big: 27, max: 32, lay: 'mid', sch: 1, spd: 1.2,
      txt: '가을 하면 전어예요. 등지느러미 마지막 줄기가 실처럼 길어요.', tr: ['보통', 0, '점', '은색'],
      rule: { closed: [['05-01', '07-15']], note: '강원과 경북은 빠져요.', law: 's' },
      art: { sh: 'shad', c: ['#33625f', '#d3dbcb', '#fffef8'], fc: '#c5b368', tail: ['fork', .14, .14], d: [['t', .43, .54, .09, 14]], fil: 1, a: [['l', .62, .755, .035, 20]], pv: [.45, .06], pc: [.225, .7, .11], e: [.085, -.015, .019, '#ece6c0'], m: ['n', .025], g: .2, sc: .022, sa: .7, pt: [['rows', '#264b49', 5, .0055, .6], ['ear', '#1c2b2a', .8]], ll: 0 } },
    { id: 'hakkongchi', ko: '학꽁치', al: ['학공치', '공미리'], sci: 'Hyporhamphus sajori', w: 's', typ: 28, big: 38, max: 45, lay: 'top', sch: 1, spd: 1.3,
      txt: '아래턱이 학의 부리처럼 길게 나와 있어요.', tr: ['길쭉', 0, '줄', '은색'],
      art: { sh: 'needle', c: ['#357580', '#d6e6e6', '#ffffff'], fc: '#a9bdbb', tail: ['fork', .08, .07], beak: ['#5b6d6c', '#e2542c'], d: [['t', .66, .765, .045, 16]], a: [['t', .67, .765, .04, 16]], pv: [.55, .035], pc: [.245, -.2, .07], e: [.175, -.006, .0125, '#f0ecd2'], m: ['x', 0], g: .235, sc: 0, pt: [['stripe', '#f8fdfd', -.1, .2, .78, .35, .9]], ll: 0 } },
    { id: 'bengedom', ko: '벵에돔', al: ['벵어돔'], sci: 'Girella punctata', w: 's', typ: 28, big: 40, max: 60, lay: 'mid', sch: .5, spd: .9,
      txt: '갯바위 찌낚시의 인기 어종이에요. 해초도 뜯어 먹어요.', tr: ['넓적', 0, '민무늬', '검정'],
      art: { sh: 'girella', c: ['#1c2932', '#4b5f70', '#9fb0b8'], fc: '#2c3a45', tail: ['fork', .045, .13], d: [['s', .3, .55, .06, 14], ['f', .54, .73, .08, 14]], a: [['f', .57, .71, .075, 12]], pv: [.35, .1], pc: [.26, .35, .12], e: [.11, -.045, .018, '#4aa6cf'], m: ['n', .03], g: .235, sc: .027, ll: .15 } },
    { id: 'jwichi', ko: '쥐치', al: [], sci: 'Stephanolepis cirrhifer', w: 's', typ: 20, big: 30, max: 35, lay: 'mid', sch: .4, spd: .7,
      txt: '작은 입으로 미끼만 쏙 빼 먹어요. 머리 위에 가시가 하나 서 있어요.', tr: ['넓적', 0, '얼룩', '금갈색'],
      art: { sh: 'file', c: ['#675d46', '#aa9d7e', '#e0d6bb'], fc: '#b7a87e', tail: ['round', .015, .095], d: [['spine', .28, .3, .125, 1], ['l', .47, .75, .07, 33]], a: [['l', .5, .75, .065, 32]], pc: [.275, .05, .07], e: [.21, -.135, .0185, '#e0c27a'], m: ['k', .02], g: .25, gs: 1, sc: 0, pt: [['blotch', '#3f3626', 8, .055, -.35, .5], ['blotch', '#3f3626', 7, .045, .25, .45], ['mottle', '#4d442f', 120, .004, .35]], ll: 0 } },
    { id: 'mangsang', ko: '망상어', al: ['망시', '맹이'], sci: 'Ditrema temminckii', w: 's', typ: 18, big: 25, max: 30, lay: 'mid', sch: .6, spd: .8,
      txt: '알이 아니라 새끼를 낳는 물고기예요. 방파제에서 자주 만나요.', tr: ['넓적', 0, '민무늬', '은색'],
      art: { sh: 'surfperch', c: ['#54524f', '#bfae98', '#f8f0e4'], fc: '#80766a', tail: ['fork', .09, .135], d: [['s', .32, .48, .045, 10], ['f', .47, .715, .08, 20]], a: [['f', .5, .715, .075, 25]], pv: [.34, .09], pc: [.25, .4, .14], e: [.1, -.04, .0195, '#e2cf96'], m: ['n', .03], g: .225, sc: .022, sa: .8, ll: .2 } },
    { id: 'daegu', ko: '대구', al: ['왕대구'], sci: 'Gadus macrocephalus', w: 's', typ: 60, big: 85, max: 120, lay: 'bot', sch: .3, spd: .8,
      txt: '입이 커서 대구(大口)예요. 턱 밑에 수염이 하나 있어요.', tr: ['보통', 1, '얼룩', '금갈색'],
      rule: { min: 35, closed: [['01-16', '02-15']], law: 's' },
      art: { sh: 'cod', c: ['#645a43', '#b0a17c', '#f8f3e5'], fc: '#7a6e53', tail: ['trunc', 0, .09], d: [['t', .28, .385, .09, 12], ['t', .4, .55, .075, 17], ['t', .57, .71, .065, 17]], a: [['t', .44, .56, .06, 18], ['t', .58, .71, .055, 17]], pv: [.22, .08], pc: [.235, .3, .115], e: [.095, -.05, .0165, '#ddd0a2'], m: ['b', .09], g: .235, sc: 0, br: 'chin', pt: [['mottle', '#443b28', 120, .013, .45]], ll: .3 } },
    { id: 'bokseom', ko: '복섬', al: ['복어', '쫄복'], sci: 'Takifugu niphobles', w: 's', typ: 12, big: 17, max: 20, lay: 'mid', sch: .8, spd: .7,
      txt: '놀라면 배를 빵빵하게 부풀려요.', warn: '맹독이 있어요. 절대 직접 손질해서 먹으면 안 돼요.', tr: ['보통', 0, '점', '초록색'],
      art: { sh: 'puffer', c: ['#566233', '#a5a052', '#ffffff'], fc: '#e0cf8a', tail: ['trunc', 0, .075], d: [['f', .66, .72, .075, 12]], a: [['f', .67, .72, .065, 10]], pc: [.27, .1, .1], e: [.135, -.058, .021, '#e2d28a'], m: ['k', .02], g: .25, gs: 1, sc: 0, pt: [['stripe', '#e8c93f', .33, .12, .78, .1, .7], ['dots', '#fdfdf2', 90, .0075, -.95, -.02, .95], ['oval', '#20281a', .305, .05, .026, .035, .85]], ll: 0 } },
    { id: 'muneo', ko: '참문어', al: ['문어', '돌문어', '왜문어'], sci: 'Octopus vulgaris', w: 's', typ: 60, big: 90, max: 120, lay: 'bot', sch: 0, spd: .4,
      txt: '심장이 세 개예요. 몸에 뼈가 없어서 좁은 틈으로도 잘 빠져나가요.', tr: ['다리', 0, '얼룩', '붉은색'],
      rule: { some: [['05-01', '09-15']], note: '기본은 5/16~6/30이고, 시·도 고시로 달라질 수 있어요.', law: 's' },
      art: { k: 'octo', c: ['#8f3524', '#c2583c', '#f2c9b0'], arm: 1 } },
    { id: 'jukkumi', ko: '주꾸미', al: ['쭈꾸미'], sci: 'Amphioctopus fangsiao', w: 's', typ: 20, big: 28, max: 30, lay: 'bot', sch: .3, spd: .5,
      txt: '눈 아래에 금색 고리 무늬가 있어요. 빈 소라 껍데기에 알을 낳아요.', tr: ['다리', 0, '점', '금갈색'],
      rule: { closed: [['05-11', '08-31']], law: 's' },
      art: { k: 'octo', c: ['#6b5040', '#a58468', '#ecd9c2'], arm: .72, ring: '#f0b92e' } },
    { id: 'gabojingeo', ko: '갑오징어', al: ['참갑오징어', '갑이'], sci: 'Sepia esculenta', w: 's', typ: 22, big: 32, max: 40, lay: 'bot', sch: .2, spd: .6,
      txt: '몸속에 단단한 석회질 뼈가 들어 있어요. 순식간에 몸 색을 바꿔요.', tr: ['다리', 0, '줄', '금갈색'],
      art: { k: 'cuttle', c: ['#6a5040', '#b39277', '#ead9c3'], st: '#3d2b20' } },
    { id: 'munuiojingeo', ko: '무늬오징어', al: ['흰오징어', '흰꼴뚜기', '무늬'], sci: 'Sepioteuthis lessoniana', w: 's', typ: 28, big: 40, max: 45, lay: 'mid', sch: .4, spd: .8,
      txt: '정식 이름은 흰꼴뚜기예요. 새우 모양 가짜 미끼로 낚는 에깅의 주인공이에요.', tr: ['다리', 0, '점', '은색'],
      art: { k: 'squid', c: ['#a07a6c', '#e3cfc4', '#fbf3ee'], st: '#7b4438' } },
  ];

  const byId = {};
  let byName = {};
  const key = (n) => String(n || '').replace(/\s|\(.*?\)/g, '');
  /* 그룹: 도감에서 묶어 보기 */
  const GRP = {
    민물: 'bungeo tteok ingeo hyangeo koi megi dongjagae gamulchi ssogari bass songeo bingeo baemjangeo cheolgap tilapia euneo sancheoneo bluegill pirami nuchi gangjunchi',
    '볼락·쏨뱅이': 'ureok bollak ssombaengi',
    '넙치·가자미': 'gwangeo dodari gangdodari chamgajami',
    돔: 'chamdom gamseong doldom dotdom bengedom mangsang byeongeo',
    '농어·조기': 'nongeo jeomnongeo hongmineo mineo',
    바리: 'neungseongeo jabari',
    등푸른: 'bangeo busiri jeongaengi godeungeo samchi jeoneo hakkongchi sungeo galchi',
    장어: 'bungjangeo',
    바닥: 'noraemi mangdung daegu',
    '복어·쥐치': 'jwichi bokseom',
    '문어·오징어·게': 'muneo jukkumi gabojingeo munuiojingeo',
  };
  const RARE = { 2: 'koi cheolgap ssogari songeo euneo sancheoneo gamulchi chamdom gamseong nongeo jeomnongeo mineo hongmineo bangeo bengedom byeongeo daegu munuiojingeo samchi', 3: 'doldom busiri neungseongeo', 4: 'jabari', 5: 'dotdom' };
  for (const [g, ids] of Object.entries(GRP)) ids.split(' ').forEach((id) => { const s = S.find((x) => x.id === id); if (s) s.grp = g; });
  for (const [r, ids] of Object.entries(RARE)) ids.split(' ').forEach((id) => { const s = S.find((x) => x.id === id); if (s) s.rr = +r; });
  FT.GROUPS = ['민물', '돔', '볼락·쏨뱅이', '농어·조기', '바리', '놀래기', '등푸른', '넙치·가자미', '바닥', '장어', '상어·가오리', '복어·쥐치', '문어·오징어·게', '별난 물고기'];
  FT.RARITY = ['', '흔히 잡혀요', '가끔 잡혀요', '귀해요', '아주 귀해요', '전설이에요'];

  function index() {
    const gi = (s) => FT.GROUPS.indexOf(s.grp);
    S.sort((a, b) => gi(a) - gi(b));
    byName = {};
    S.forEach((s, i) => { s.no = i + 1; s.rr = s.rr || 1; byId[s.id] = s; if (!byName[key(s.ko)]) byName[key(s.ko)] = s; });
    S.forEach((s) => s.al.forEach((n) => { const k = key(n); if (!byName[k]) byName[k] = s; }));
  }
  /* 어종 더하기. art.as 가 있으면 그 어종의 그림 재료를 물려받는다 */
  FT.addSpecies = function (list) {
    list.forEach((s) => {
      if (s.art && s.art.as) {
        const base = S.find((x) => x.id === s.art.as) || list.find((x) => x.id === s.art.as);
        if (!base) throw new Error('그림 재료 없음: ' + s.id + ' <- ' + s.art.as);
        const own = Object.assign({}, s.art); delete own.as;
        s.art = Object.assign({}, base.art, own);
      }
      S.push(s);
    });
    index();
  };
  index();

  FT.species = S;
  FT.sp = (id) => byId[id] || null;
  /* 이름(별명 포함)으로 찾기. 못 찾으면 null */
  FT.spByName = (n) => byName[key(n)] || null;

  FT.LAW = {
    s: '수산자원관리법 시행령 별표 1(2026. 6. 23. 개정)·별표 2(2024. 6. 4. 개정)',
    f: '내수면어업법 시행령 별표 1(2024. 12. 24. 개정)',
    checked: '2026-12-25',
  };

  const md = (d) => d.slice(5);
  const inRange = (x, [a, b]) => (a <= b ? x >= a && x <= b : x >= a || x <= b);
  const pretty = ([a, b]) => { const f = (v) => +v.slice(0, 2) + '/' + +v.slice(3); return f(a) + '~' + f(b); };

  /* 규정 확인. date 'YYYY-MM-DD', len cm(없으면 null)
     돌려주는 값: [{lv:'no'|'care'|'info', t:'...'}] */
  FT.checkRule = function (s, date, len) {
    const out = [];
    if (!s) return out;
    if (s.eco) out.push({ lv: 'care', t: `${s.ko}${FT.josa(s.ko, '은', '는')} 생태계교란 생물이라 다시 풀어주면 안 돼요.` });
    const r = s.rule;
    if (!r) return out;
    const d = date ? md(date) : null;
    if (d && r.closed) r.closed.forEach((c) => { if (inRange(d, c)) out.push({ lv: 'no', t: `이날은 ${s.ko} 금어기예요 (${pretty(c)}).` }); });
    if (d && r.some) r.some.forEach((c) => { if (inRange(d, c)) out.push({ lv: 'care', t: `지역에 따라 ${s.ko} 금어기일 수 있어요.` }); });
    if (len != null && r.min && len <= r.min) out.push({ lv: 'no', t: `${s.ko}${FT.josa(s.ko, '은', '는')} ${r.min}cm 이하면 놓아줘야 해요.` });
    if (len != null && r.range && len >= r.range[0] && len <= r.range[1]) out.push({ lv: 'no', t: `${s.ko}${FT.josa(s.ko, '은', '는')} ${r.range[0]}~${r.range[1]}cm면 놓아줘야 해요.` });
    return out;
  };
  FT.ruleText = function (s) {
    const r = s && s.rule, t = [];
    if (!r) return t;
    if (r.closed) t.push('금어기 ' + r.closed.map(pretty).join(', '));
    if (r.min) t.push(`${r.min}cm 이하 금지`);
    if (r.range) t.push(`${r.range[0]}~${r.range[1]}cm 금지`);
    if (r.note) t.push(r.note);
    return t;
  };
  /* 오늘 금어기인 어종 */
  FT.closedNow = (date) => S.filter((s) => s.rule && (s.rule.closed || []).some((c) => inRange(md(date), c)));

  /* 받침에 맞는 조사 */
  FT.josa = function (w, a, b) {
    const c = String(w).charCodeAt(String(w).length - 1);
    return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 ? a : b;
  };
})(typeof window !== 'undefined' ? window : globalThis);
