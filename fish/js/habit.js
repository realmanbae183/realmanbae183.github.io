/* 어종마다 다른 버릇, 좋아하는 미끼, 살 색깔.
   FT.habit(id) → {k 버릇, say 한마디, tap 만졌을 때 글}, FT.BAITS, FT.likes(id) → {미끼: 0~1}, FT.flesh(id) */
(function (G) {
  'use strict';
  const FT = G.FT;
  /* ───── 버릇 ───── [이름, 평소 하는 짓, 만졌을 때] */
  const K = {
    flat: ['모래에 숨기', '모래를 덮고 눈만 내놓고 있어요', '모래를 확 뿌리고 달아났어요!'],
    ray: ['바닥 활공', '모래에 반쯤 묻혀 있다가 날개를 펄럭이며 날아올라', '커다란 모래 구름을 일으키며 날아올랐어요!'],
    hole: ['돌틈살이', '돌틈에 들어앉아 머리만 내밀고 있어요', '돌틈으로 쏙 숨었어요'],
    eel: ['구멍 속 장어', '구멍에서 머리만 내놓고 흔들흔들', '스르륵 구멍 속으로 들어갔어요'],
    hover: ['떼로 떠 있기', '바위나 해초 옆에 떼로 떠서 물살을 보고 있어요', '확 흩어졌다가 다시 모이는 중'],
    school: ['떼 지어 헤엄', '무리와 간격을 맞춰 한 몸처럼 움직여요', '무리가 폭죽처럼 갈라졌어요!'],
    cruise: ['천천히 순찰', '바위와 모래를 돌며 먹을 걸 찾아다녀', '꼬리를 한 번 세게 치고 멀어졌어요'],
    fast: ['쉬지 않고 질주', '넓게 돌며 한순간도 멈추지 않아요', '순식간에 푸른 물속으로 사라졌어요!'],
    graze: ['바위 뜯어먹기', '바위와 해초에 주둥이를 대고 톡톡 뜯어 먹어요', '몸을 홱 돌려 바위 뒤로 돌아갔어요'],
    stand: ['서서 자기', '칼처럼 꼿꼿이 서서 떠 있어요', '은빛으로 번쩍이며 위로 치솟았어요!'],
    shark: ['느긋한 순찰', '느릿느릿 크게 돌아요. 작은 물고기들이 길을 비켜요', '귀찮다는 듯 방향만 틀었어요'],
    octo: ['색 바꾸기', '항아리나 돌틈을 집으로 삼고 주변 색을 따라 해요', '먹물을 뿜고 집으로 도망갔어요!'],
    squid: ['뒤로 헤엄', '지느러미를 물결치며 떠 있다가 뒤로 쏘듯 움직여요', '먹물을 남기고 뒤로 발사!'],
    cuttle: ['무늬 바꾸기', '바닥 가까이 떠서 몸 무늬를 물결처럼 바꿔', '색이 확 변하더니 먹물을 뿜고 뒤로 갔어요!'],
    crab: ['옆걸음', '모래 위를 옆으로 걷다가 슬쩍 파고들어요', '집게를 치켜들고 옆으로 줄행랑!'],
    angler: ['낚시하는 물고기', '바닥에 엎드려 머리 위 미끼를 살랑살랑 흔들어요', '꿈쩍도 안 해요. 자기가 안 보이는 줄 알아요'],
    puffer: ['부풀리기', '작은 지느러미를 파닥이며 둥실둥실 다녀', '몸을 공처럼 부풀렸어요! 뿌우'],
    file: ['호기심쟁이', '입을 뾰족 내밀고 콕콕. 사람한테도 다가와요', '등 가시를 딱 세우고 뒤로 물러났어요'],
    sun: ['일광욕', '물낯에 옆으로 누워 햇볕을 쬐', '느릿하게 눈만 굴렸어요'],
    jump: ['물 위로 점프', '떼 지어 다니다 갑자기 물 위로 뛰어올라', '물 밖으로 풀쩍 뛰었어요!'],
    fly: ['날기', '물낯 가까이 달리다가 물 위를 날아가', '날개를 펴고 물 밖으로 날아갔어요!'],
    remora: ['얹혀 다니기', '큰 물고기 배에 빨판으로 딱 붙어 다녀', '빨판이 세서 안 떨어져요'],
    root: ['바닥 뒤지기', '머리를 박고 흙을 뒤져요. 흙탕물이 뭉게뭉게', '흙탕물을 일으키고 자리를 떴어요'],
    stream: ['물살 버티기', '물살을 거슬러 제자리에서 버티다 휙 쏘아져요', '번쩍하고 여울 위로 쏘아졌어요!'],
    turf: ['텃세 부리기', '자기 돌을 정해 두고 들어온 녀석을 쫓아내요', '화나서 한 바퀴 돌고 제자리로 돌아왔어요'],
    mud: ['진흙 파고들기', '펄에 숨어 있다가 숨 쉬러 물 위까지 올라와요', '꼬물꼬물 진흙 속으로 사라졌어요'],
    ambush: ['매복', '물풀 옆에 가만히 떠서 먹이를 기다려요', '물을 확 밀치며 튀어 나갔어요!'],
    air: ['공기 마시기', '나무 밑에 숨어 있다가 이따금 물 위로 숨 쉬러 가', '묵직하게 한 번 휘젓고 숨었어요'],
    perch: ['배로 앉기', '배지느러미를 짚고 앉아 있다 폴짝폴짝 옮겨 다녀', '폴짝 뛰어 자리를 옮겼어요'],
    stone: ['돌인 척', '돌처럼 꼼짝 않고 있어요. 가시에 독이 있는 녀석도 있어요', '안 움직여요. 만지면 손해인 물고기예요'],
    stick: ['딱 붙어 있기', '배의 빨판으로 바위에 붙어 있어요', '더 세게 달라붙었어요'],
    walk: ['걸어 다니기', '손가락 같은 지느러미로 바닥을 걸어 다녀', '나비 같은 가슴지느러미를 활짝 폈어요!'],
    dive: ['모래 다이빙', '낮에는 부지런히 다니고 밤이 되면 모래에 들어가 자요', '모래 속으로 쏙 파고들었어요'],
    lion: ['느릿한 사냥꾼', '부채 같은 지느러미를 펴고 천천히 다가와요', '독가시를 이쪽으로 돌렸어요. 건드리지 마세요'],
    drift: ['떠다니기', '가느다란 몸으로 해초인 척 떠 있어요', '스르르 해초 사이로 숨었어요'],
  };
  const T = {}; const put = (k, s) => s.split(' ').forEach((q) => (T[q] = k));
  put('flat', 'gwangeo dodari gangdodari chamgajami dolga mulga yongga gireumga beomga noranga julga dodari2 bakdae seodae');
  put('ray', 'norangga hongeo chamhong'); put('shark', 'maegaori kkachisang dutop byeolsang gwaengi gopsang cheolgap');
  put('hole', 'ureok gaebollak hwangjeom ureokbol hwanghae sejul nurusi ttibollak ssombaengi bulgeunssom jeomgampeng noraemi noraemi2 kkeokji neungseongeo jabari bulkbari dageum dodobari hongbari daewang dotdom ssogari goedo hongchi');
  put('eel', 'bungjangeo gaetjang gomchi meokjang baemjangeo janggaeng deunggasi namaks bedorachi geumulbe'); put('hover', 'bollak yeolgi dohwabol takja jaridom parangdom mangsang inssang juldohwa hwangjul beomdom saetdom ppuldom dohwadom nunbol cheolgapdung nabigogi norangchok donggaldot kkachidom');
  put('school', 'godeungeo mangchi jeongaengi garaji galjeon jeoneo hakkongchi cheongeo jeongeori myeolchi baendaeng junchi nuntung ungeo banji kkongchi kkanari dorumuk byeongeo deokdae bingeo salchi chamjogi buse boguchi hwanggang sujogi imyeonsu myeongtae kkochigogi ssoljong hwangeo pirami galgyeoni benjari');
  put('fast', 'bangeo busiri jaetbang natjaet juljeon simaaji chamchibang gt naljjaegi samchi julsamchi mulchi jaebang kkochisam mansaegi chamda hwangda gada jeomda dotsae cheongsae donggalchi yeonbyeong'); put('graze', 'doldom gangdamdom bengedom ginkkori dokgasi jwidom hokdom parangbi bineuldom ahop yeodeol eoreumdom choeo');
  put('stand', 'galchi'); put('octo', 'muneo daemun nakji jukkumi'); put('squid', 'munuiojingeo salojing hanchi hwasal kkolttugi'); put('cuttle', 'gabojingeo'); put('crab', 'kkotge mingkkot'); put('angler', 'agu'); put('puffer', 'bokseom jajubok chambok kkachibok geombok jolbok hwangbok eunmil gasibok geobukbok'); put('file', 'jwichi maljwi gaekju nalgaejwi'); put('sun', 'gaebok');
  put('jump', 'sungeo gasung yeoneo simayeon'); put('fly', 'nalchi'); put('remora', 'ppalpan'); put('root', 'bungeo tteok ingeo hyangeo koi nuchi moraemuji dongjagae daenong gunpyeong'); put('stream', 'songeo sancheoneo kkeuri gangjunchi'); put('turf', 'euneo'); put('mud', 'mikkuraji'); put('ambush', 'bass bluegill tilapia'); put('air', 'gamulchi megi miyugi');
  put('perch', 'mangdung pulmang jjangttung ssangdong hoetdae ppalganhoet yangtae maetungi'); put('stone', 'ssugimi miyeokchi samsegi tonggumeong'); put('stick', 'ttukji kkomchi migeoji'); put('walk', 'seongdae dalgang'); put('dive', 'yongchi hwangnol nollaegi eoreng okdunol hobakdom okdom okdueo boriMyeol'); put('lion', 'ssolbae honggam'); put('drift', 'hongdae dalgogi');
  FT.habit = function (id) { const s = FT.sp ? FT.sp(id) : null, k = T[id] || (s && s.art ? ({ flat: 'flat', ray: 'ray', octo: 'octo', squid: 'squid', cuttle: 'cuttle', crab: 'crab', eel: 'eel' }[s.art.k] || (s.sch > .7 ? 'school' : 'cruise')) : 'cruise'), h = K[k] || K.cruise; return { k, n: h[0], say: h[1], tap: h[2] }; };
  FT.HABITS = K;

  /* ───── 미끼 ───── e 바다/민물, top 처음에 보이는 네 가지 */
  FT.BAITS = [
    { id: 'gaet', n: '갯지렁이', e: 'sea', top: 1, say: '거의 모든 바다 물고기가 좋아해요' }, { id: 'krill', n: '크릴', e: 'sea', top: 1, say: '돔과 전갱이, 학꽁치' }, { id: 'honghap', n: '홍합', e: 'sea', top: 1, say: '껍데기째 부숴 먹는 감성돔·돌돔' }, { id: 'ojing', n: '오징어살', e: 'sea', top: 1, say: '우럭·장어·갈치가 달려들어요' },
    { id: 'chamgaet', n: '참갯지렁이', e: 'sea', say: '감성돔·돌돔용 고급 미끼' }, { id: 'saeu', n: '새우', e: 'both', say: '우럭·농어·광어, 민물에선 붕어·메기' }, { id: 'ge', n: '작은 게', e: 'sea', say: '돌돔·문어가 못 참아요' }, { id: 'seongge', n: '성게', e: 'sea', say: '돌돔이 제일 좋아해요' }, { id: 'jeonbok', n: '전복살', e: 'sea', say: '대물 돌돔과 노래미' }, { id: 'gaebul', n: '개불', e: 'sea', say: '감성돔·참돔·광어' }, { id: 'mung', n: '멍게', e: 'sea', say: '돔 종류' }, { id: 'jogae', n: '조갯살', e: 'sea', say: '도다리·노래미·혹돔' }, { id: 'salt', n: '생선살', e: 'sea', say: '갈치·장어·농어·능성어' }, { id: 'jari', n: '산 자리돔', e: 'sea', say: '방어·부시리·참치를 노릴 때' }, { id: 'ppang', n: '빵가루', e: 'sea', say: '여름 벵에돔' },
    { id: 'jireongi', n: '지렁이', e: 'river', top: 1, say: '민물고기 거의 다' }, { id: 'tteokbap', n: '떡밥', e: 'river', top: 1, say: '붕어·잉어가 냄새 맡고 모여요' }, { id: 'okssu', n: '옥수수', e: 'both', top: 1, say: '잉어·붕어, 바다에선 감성돔' }, { id: 'chambung', n: '참붕어', e: 'river', top: 1, say: '큰 붕어와 메기, 가물치' }, { id: 'geul', n: '글루텐', e: 'river', say: '떡붕어가 좋아해요' }, { id: 'gudeo', n: '구더기', e: 'river', say: '얼음낚시 빙어 미끼' }, { id: 'mikku', n: '미꾸라지', e: 'both', say: '광어·우럭, 민물에선 메기·쏘가리' }, { id: 'lure', n: '루어', e: 'both', say: '반짝이는 가짜 물고기. 사냥꾼만 속아요' },
  ];
  FT.bait = (id) => FT.BAITS.find((b) => b.id === id) || FT.BAITS[0]; FT.baitsOf = (env) => FT.BAITS.filter((b) => b.e === env || b.e === 'both').sort((a, b) => (b.top || 0) - (a.top || 0));
  /* 자료에 적힌 짝 (강하게 좋아함) */
  const L = {}; const lk = (b, s, v) => s.split(' ').forEach((q) => ((L[q] = L[q] || {})[b] = v || 1));
  lk('gaet', 'boriMyeol dodari dodari2 chamgajami dolga mulga yongga gireumga ureok bungjangeo noraemi noraemi2 mangdung pulmang chamjogi buse boguchi sujogi bollak jeongaengi yongchi hwangnol nollaegi eoreng norangchok'); lk('gaet', 'gamseong chamdom nongeo godeungeo mineo gunpyeong hakkongchi', .8);
  lk('chamgaet', 'gamseong doldom chamdom mineo nongeo chamgajami dodari dodari2 yongchi hwangnol bungjangeo chamjogi'); lk('chamgaet', 'ureok noraemi benjari gangdamdom boriMyeol', .85); lk('krill', 'gamseong bengedom ginkkori chamdom hakkongchi jeongaengi mangsang inssang jaridom bollak yeolgi hwangdom bulkdom juldohwa godeungeo cheongeo'); lk('honghap', 'gamseong doldom gangdamdom'); lk('honghap', 'hokdom noraemi hobakdom geombok jolbok muneo saenunchi', .75);
  lk('ojing', 'ureok bungjangeo ssombaengi bulgeunssom galchi daegu gaetjang agu neungseongeo'); lk('ojing', 'gwangeo nongeo mineo chamdom kkachisang dutop byeolsang ge kkotge mingkkot', .75); lk('saeu', 'ureok nongeo gwangeo mineo sujogi bollak norangga chamdom gamseong bungeo megi ssogari kkeokji bass munuiojingeo gabojingeo'); lk('ge', 'doldom gangdamdom hokdom muneo daemun hobakdom'); lk('ge', 'gamseong ureok jabari nakji geomo', .75);
  lk('seongge', 'doldom gangdamdom'); lk('seongge', 'hokdom hobakdom', .8); lk('jeonbok', 'doldom noraemi dodari'); lk('gaebul', 'gamseong chamdom gwangeo chamgajami nongeo bungjangeo'); lk('mung', 'gamseong chamdom doldom', .8); lk('jogae', 'gamseong dodari dodari2 chamgajami dolga noraemi noraemi2 hokdom doldom geombok jwichi maljwi okdom'); lk('salt', 'galchi bungjangeo gaetjang gwangeo bollak seongdae yangtae nongeo neungseongeo gomchi maetungi kkotge mingkkot kkachisang');
  lk('jari', 'bangeo busiri samchi jaetbang chamda hwangda gada jeomda chamchibang gt mansaegi dageum jabari neungseongeo daewang dotsae cheongsae munuiojingeo'); lk('ppang', 'bengedom ginkkori sungeo gasung hwangjul dokgasi'); lk('mikku', 'gwangeo ureok yangtae megi ssogari gamulchi miyugi baemjangeo'); lk('okssu', 'ingeo hyangeo koi choeo bungeo tteok'); lk('okssu', 'gamseong', .7);
  lk('jireongi', 'bungeo ingeo megi dongjagae daenong baemjangeo nuchi mikkuraji songeo sancheoneo moraemuji miyugi hwangeo pirami galgyeoni bluegill tilapia'); lk('tteokbap', 'bungeo tteok ingeo hyangeo koi nuchi tilapia'); lk('geul', 'tteok bungeo'); lk('chambung', 'megi gamulchi ssogari bass kkeuri gangjunchi baemjangeo'); lk('chambung', 'bungeo', .7); lk('gudeo', 'bingeo pirami galgyeoni salchi euneo'); lk('lure', 'bass ssogari kkeuri gangjunchi nongeo jeomnongeo samchi bangeo busiri songeo sancheoneo munuiojingeo gabojingeo galchi gamulchi chamda mansaegi'); lk('lure', 'gwangeo ureok yangtae gada', .7);
  const memo = {};
  FT.likes = function (id) {
    if (memo[id]) return memo[id]; const s = FT.sp(id) || {}, f = FT.fact ? FT.fact(id) : null, d = f ? String(f.eat || f.food || f[2] || (Array.isArray(f) ? f[2] : '') || JSON.stringify(f)) : '', o = {}, up = (k, v) => (o[k] = Math.max(o[k] || 0, v)), g = s.grp || '', fresh = s.w === 'f';
    if (fresh) { up('jireongi', .6); up('saeu', .35); } else { up('gaet', .5); up('krill', .4); up('saeu', .4); }
    if (/새우|갑각|크릴|요각/.test(d)) { up('saeu', .7); up('krill', .65); } if (/지렁이/.test(d)) { up('gaet', .85); up('chamgaet', .85); up('jireongi', .85); } if (/조개|홍합|굴|따개비|고둥/.test(d)) { up('honghap', .7); up('jogae', .8); up('jeonbok', .45); } if (/성게/.test(d)) up('seongge', .8); if (/게(?![가-힣])|게,|게·|꽃게|작은 게/.test(d)) up('ge', .7); if (/물고기|멸치|치어|어류/.test(d)) { up('salt', .7); up('jari', .5); up('mikku', .5); up('chambung', .6); up('lure', .5); } if (/오징어|꼴뚜기|문어/.test(d)) up('ojing', .8); if (/플랑크톤/.test(d)) up('krill', .6); if (/해초|해조|이끼|조류|물풀|김|파래|미역/.test(d)) { up('ppang', .5); up('okssu', .35); } if (/곤충|벌레|애벌레/.test(d)) { up('gudeo', .7); up('jireongi', .7); }
    if (g === '상어·가오리') { up('salt', .7); up('ojing', .7); } if (g === '바리') { up('salt', .8); up('jari', .8); up('ojing', .7); } if (g === '복어·쥐치') { up('krill', .7); up('jogae', .7); up('ojing', .6); }
    Object.assign(o, Object.fromEntries(Object.entries(L[id] || {}).map(([k, v]) => [k, Math.max(v, o[k] || 0)]))); FT.BAITS.forEach((b) => { if (o[b.id] == null) o[b.id] = .12; }); return (memo[id] = o);
  };
  /* 좋아하는 순서대로 [미끼, 정도] */
  FT.bestBaits = (id, n) => { const o = FT.likes(id), e = (FT.sp(id) || {}).w === 'f' ? 'river' : 'sea'; return FT.baitsOf(e).map((b) => [b, o[b.id]]).filter((q) => q[1] >= .6).sort((a, b) => b[1] - a[1]).slice(0, n || 3); };

  /* ───── 살 색깔 ───── c 살, r 붉은 결, s 껍질 쪽, ln 흰 줄(기름) */
  const F = { white: { c: '#f4e9e1', r: '#dc8f84', s: '#e9c9bf', n: '투명한 흰살에 분홍 결' }, clear: { c: '#f3eee4', r: '#e6d6c6', s: '#ddd0bf', n: '맑고 투명한 흰살' }, pink: { c: '#f3d6cb', r: '#c9655c', s: '#e3a598', n: '연분홍 살' }, amber: { c: '#ecc3ae', r: '#a5322f', s: '#cf7a68', ln: '#f7e2d6', n: '기름 도는 살에 진한 붉은 결' }, red: { c: '#b52a33', r: '#7f1420', s: '#d65a55', ln: '#e79a92', n: '새빨간 붉은살' }, blue: { c: '#dba79d', r: '#8c2a31', s: '#8fa3b0', n: '붉은 기 도는 살에 은빛 껍질' }, orange: { c: '#f0884c', r: '#d9622c', s: '#f6a873', ln: '#fbe0c8', n: '주황색 살에 흰 줄' }, squid: { c: '#f8f6f0', r: '#efe9df', s: '#e6ddd2', n: '우윳빛으로 비치는 살' }, octo: { c: '#f6e7e4', r: '#8a3646', s: '#a34a58', n: '흰살에 자줏빛 껍질' }, ray: { c: '#efb7ac', r: '#d98a80', s: '#c98078', n: '분홍빛 살에 오독한 물렁뼈' }, gray: { c: '#ece5dd', r: '#a98680', s: '#8d7d78', n: '단단한 흰살에 거뭇한 결' }, silver: { c: '#eee9e4', r: '#d9c3ba', s: '#c9d0d6', n: '하얀 살에 은빛 껍질' } };
  const C = {}; const co = (k, s) => s.split(' ').forEach((q) => (C[q] = k));
  co('clear', 'gwangeo dodari gangdodari chamgajami dolga mulga yongga gireumga beomga noranga julga dodari2 bakdae seodae noraemi noraemi2 boriMyeol byeongeo deokdae jwichi maljwi gaekju dalgogi yangtae hakkongchi'); co('gray', 'ureok bollak yeolgi gaebollak hwangjeom takja ttibollak nurusi hwanghae sejul dohwabol ureokbol ssombaengi bulgeunssom neungseongeo jabari bulkbari dageum dodobari hongbari daewang dotdom'); co('pink', 'mineo nongeo jeomnongeo hongmineo benjari sungeo gasung mansaegi samchi byeongeo2 chamjogi buse'); co('amber', 'bangeo busiri jaetbang natjaet juljeon simaaji gt chamchibang naljjaegi yeonbyeong'); co('red', 'chamda hwangda gada jeomda julsamchi mulchi dotsae cheongsae'); co('blue', 'godeungeo mangchi jeongaengi garaji galjeon jeoneo cheongeo jeongeori myeolchi baendaeng junchi nuntung kkongchi nalchi donggalchi'); co('orange', 'yeoneo simayeon songeo sancheoneo'); co('squid', 'munuiojingeo salojing hanchi hwasal kkolttugi gabojingeo'); co('octo', 'muneo jukkumi daemun nakji'); co('ray', 'norangga hongeo chamhong maegaori'); co('silver', 'galchi kkochigogi ungeo banji kkanari');
  /* 날로 못 먹는 것과 어울리는 요리 */
  const DISH = { bungeo: '붕어찜', tteok: '붕어찜', ingeo: '잉어찜', hyangeo: '향어 매운탕', megi: '메기 매운탕', dongjagae: '빠가사리 매운탕', daenong: '대농갱이 매운탕', gamulchi: '가물치 곰국', ssogari: '쏘가리 매운탕', bass: '배스 튀김', songeo: '송어 구이', bingeo: '빙어 튀김', baemjangeo: '장어 구이', cheolgap: '철갑상어 찜', tilapia: '역돔 구이', euneo: '은어 구이', sancheoneo: '산천어 구이', bluegill: '블루길 튀김', mikkuraji: '추어탕', kkotge: '꽃게찜', mingkkot: '게 된장찌개', agu: '아귀찜', gaebok: '개복치 수육', kkomchi: '물메기탕', migeoji: '곰칫국', samsegi: '삼숙이탕', ttukji: '도치 알탕', myeongtae: '생태탕', daegu: '대구탕', dorumuk: '도루묵찌개', bungjangeo: '붕장어 구이', gaetjang: '하모 샤부샤부', meokjang: '꼼장어 볶음', gomchi: '곰치 튀김', jjangttung: '짱뚱어탕', kkachisang: '상어 산적', gopsang: '상어 산적', byeolsang: '상어 산적', dutop: '두툽상어 찜', gwaengi: '상어 산적', muneo: '문어숙회', daemun: '문어숙회', jukkumi: '주꾸미 볶음' };
  FT.flesh = function (id) {
    const s = FT.sp(id) || {}, k = C[id] || (s.grp === '등푸른' ? 'blue' : 'white'), o = Object.assign({ k }, F[k]);
    if (s.art && /^(puffer|box)$/.test(s.art.sh)) return Object.assign(o, { no: '복어는 독이 있어서 자격증 있는 사람만 손질할 수 있어요. 어항에 두고 구경하세요.' }); if (/나비고기|철갑둥어|쏠배감펭|파랑돔|줄도화돔|빨판상어|홍대치/.test(s.ko || '')) return Object.assign(o, { no: '먹기보단 보는 물고기예요. 어항에 두고 구경하세요.' });
    if (DISH[id]) return Object.assign(o, { dish: DISH[id], why: s.w === 'f' ? '민물고기를 날로 먹으면 기생충(간흡충)이 옮을 수 있어서 익혀서 내요.' : '' }); if (s.w === 'f') return Object.assign(o, { dish: (s.ko || '') + ' 매운탕', why: '민물고기를 날로 먹으면 기생충(간흡충)이 옮을 수 있어서 익혀서 내요.' }); return Object.assign(o, { dish: '' });
  };
})(typeof window !== 'undefined' ? window : globalThis);
