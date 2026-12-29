/* 어디서 잡히나. 돈 내고 들어가는 낚시터는 넣지 않는다. 진짜 바다와 강, 호수만.
   자리와 대상 어종: 국립해양조사원 바다낚시지수(공공누리 1유형, 2026-12-27에 읽음)
   사는 바다: 해양수산부 해양생물종정보(facts.js의 '만나는 곳')
   구역별로 잘 잡힌다는 것: 낚시인들 사이에 널리 알려진 내용이라 해마다 조금씩 다르다 */
(function (G) {
  'use strict';
  const FT = (G.FT = G.FT || {});
  /* [이름표, 이름, 바다, 위도, 경도, 넓이(도), 대표하는 곳]. 자리는 물 위에 찍는다 */
  const AREA = [
    ['w1', '인천 앞바다', 'W', 37.2, 126.05, .34, '영흥도, 덕적도, 자월도'], ['w2', '당진·평택', 'W', 37.06, 126.52, .2, '국화도, 왜목마을, 도비도'], ['w3', '태안·안면도', 'W', 36.66, 126.0, .32, '모항항, 신진도, 안면도'], ['w4', '보령·서천', 'W', 36.24, 126.28, .3, '오천항, 무창포, 외연도'], ['w5', '군산·고군산', 'W', 35.86, 126.2, .32, '신시도, 선유도, 어청도'],
    ['w6', '부안·격포', 'W', 35.58, 126.3, .24, '격포, 위도, 상왕등도'], ['w7', '영광·함평', 'W', 35.26, 126.12, .26, '계마항, 안마도, 송이도'], ['w8', '목포·신안', 'W', 34.78, 125.74, .36, '비금도, 도초도, 흑산도'], ['w9', '가거도·태도', 'W', 34.24, 125.2, .32, '가거도, 상태도'],
    ['s1', '진도·조도', 'S', 34.26, 125.98, .26, '하조도, 관매도, 서망항'], ['s2', '해남·완도', 'S', 34.1, 126.78, .32, '신지도, 청산도, 여서도'], ['s3', '추자도', 'S', 33.95, 126.26, .2, '상추자, 하추자, 푸랭이'], ['s4', '고흥·나로도', 'S', 34.34, 127.34, .24, '녹동항, 나로도, 거금도'], ['s5', '여수·금오도', 'S', 34.44, 127.84, .28, '금오도, 연도, 돌산도'],
    ['s6', '거문도', 'S', 34.02, 127.36, .24, '거문도, 백도, 삼부도'], ['s7', '남해·삼천포', 'S', 34.72, 128.02, .22, '미조항, 삼천포, 사량도'], ['s8', '통영·욕지도', 'S', 34.54, 128.36, .26, '욕지도, 연화도, 척포'], ['s9', '거제·진해만', 'S', 34.72, 128.78, .26, '지세포, 해금강, 진해만'], ['s10', '부산', 'S', 34.98, 129.12, .24, '가덕도, 태종대, 기장'],
    ['e1', '울산', 'E', 35.44, 129.52, .22, '간절곶, 방어진, 정자'], ['e2', '경주·포항', 'E', 35.96, 129.7, .28, '양포항, 구룡포, 호미곶'], ['e3', '영덕·후포', 'E', 36.56, 129.66, .3, '강구항, 후포, 왕돌초'], ['e4', '울진·삼척', 'E', 37.1, 129.56, .28, '후정, 임원항, 장호항'], ['e5', '동해·강릉', 'E', 37.68, 129.2, .28, '묵호항, 주문진, 안목항'],
    ['e6', '양양·속초', 'E', 38.08, 128.88, .24, '남애항, 외옹치항, 수산항'], ['e7', '고성', 'E', 38.42, 128.66, .22, '아야진항, 거진항, 공현진항'], ['e8', '울릉도·독도', 'E', 37.42, 131.1, .34, '저동, 사동, 독도'],
    ['j1', '제주 북쪽', 'J', 33.62, 126.56, .22, '도두항, 김녕, 관탈도'], ['j2', '서귀포', 'J', 33.12, 126.6, .24, '서귀포, 범섬, 지귀도'], ['j3', '제주 서쪽', 'J', 33.28, 126.06, .22, '비양도, 모슬포, 마라도'], ['j4', '제주 동쪽', 'J', 33.44, 127.06, .2, '성산포, 우도, 섭지코지'],
  ].map(([id, n, sea, la, lo, r, say]) => ({ id, n, sea, la, lo, r, say }));
  /* 강과 호수: 누구나 갈 수 있는 자연의 물 */
  const WATER = [
    ['han', '한강', 37.53, 126.95, '서울, 팔당, 양평'], ['imjin', '임진강', 37.98, 126.92, '연천, 파주, 한탄강'], ['bukhan', '북한강', 37.85, 127.62, '의암호, 청평호, 춘천호'], ['soyang', '소양호·파로호', 38.05, 127.88, '양구, 화천, 인제'], ['namhan', '남한강·충주호', 37.0, 128.1, '단양, 충주, 제천'], ['geum', '금강', 36.35, 127.0, '공주, 부여, 옥천'], ['daecheong', '대청호', 36.42, 127.52, '청주, 옥천, 보은'],
    ['yeongsan', '영산강', 35.0, 126.72, '나주, 담양, 영산호'], ['seomjin', '섬진강', 35.2, 127.46, '구례, 하동, 옥정호'], ['nakdong', '낙동강', 35.55, 128.45, '삼랑진, 창녕, 밀양'], ['andong', '안동호·임하호', 36.62, 128.82, '안동, 예안, 임동'], ['hapcheon', '합천호·진양호', 35.5, 128.0, '합천, 진주, 산청'], ['east', '동해로 흐르는 하천', 37.55, 128.95, '양양 남대천, 연곡천, 왕피천'],
  ].map(([id, n, la, lo, say]) => ({ id, n, sea: 'F', la, lo, r: .16, say }));
  const P = (s) => { const a = s.trim().split(/[\s,]+/).map(Number), o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  /* 강줄기(어림). [경도, 위도] */
  const RIVER = {
    han: [P('126.62,37.72 126.78,37.62 126.92,37.53 127.05,37.52 127.2,37.55 127.3,37.52')], imjin: [P('126.7,37.76 126.78,37.9 126.95,38.0 127.05,38.08 127.0,38.25')], bukhan: [P('127.3,37.52 127.4,37.68 127.52,37.72 127.68,37.85 127.72,37.95')], soyang: [P('127.72,37.95 127.82,37.95 127.98,38.0 128.12,38.05'), P('127.72,37.95 127.74,38.08 127.85,38.14 127.95,38.12')],
    namhan: [P('127.3,37.52 127.5,37.46 127.64,37.3 127.72,37.2 127.9,37.03 128.05,36.98 128.2,36.95 128.36,36.98 128.46,37.15 128.6,37.2')], geum: [P('126.72,36.02 126.88,36.12 126.92,36.28 127.08,36.44 127.25,36.48 127.42,36.5')], daecheong: [P('127.42,36.5 127.5,36.42 127.58,36.32 127.62,36.12 127.55,35.95 127.5,35.82')], yeongsan: [P('126.44,34.78 126.55,34.88 126.7,35.0 126.8,35.12 126.92,35.25 126.98,35.34')],
    seomjin: [P('127.76,34.98 127.72,35.08 127.62,35.18 127.45,35.2 127.32,35.3 127.2,35.42 127.12,35.54')], nakdong: [P('128.94,35.1 128.96,35.28 128.84,35.38 128.62,35.38 128.44,35.4 128.38,35.62 128.42,35.85 128.36,36.08 128.32,36.3 128.42,36.5 128.62,36.55 128.72,36.56')], andong: [P('128.72,36.56 128.82,36.62 128.92,36.72 128.98,36.88')], hapcheon: [P('128.44,35.4 128.2,35.52 128.04,35.55 127.92,35.68'), P('128.44,35.38 128.2,35.24 128.04,35.18 127.9,35.3')],
    east: [P('128.68,38.1 128.6,38.02 128.55,37.92'), P('128.88,37.86 128.78,37.84'), P('129.38,36.98 129.3,36.95 129.2,36.98'), P('129.18,37.43 129.08,37.32')],
  };
  /* 국립해양조사원이 날마다 낚시지수를 내는 자리: 이름|위도|경도|구역|어종 */
  const POINTS = `가거도|34.07|125.11|w9|감성돔,농어,돌돔,우럭,참돔
상태도|34.43|125.29|w9|감성돔,농어,돌돔,볼락,불볼락,우럭,참돔
비금도|34.76|125.92|w8|감성돔,농어,돌돔,볼락,우럭,참돔
계마항|35.39|126.40|w7|감성돔,농어,우럭
상왕등도|35.66|126.11|w6|감성돔,농어,돌돔,불볼락
신시도|35.82|126.47|w5|농어,우럭
어청도|36.12|125.98|w5|감성돔,농어,돌돔,불볼락,우럭,참돔
방포항|36.50|126.33|w3|우럭
모항항|36.77|126.13|w3|감성돔,우럭
국화도|37.06|126.56|w2|우럭
영흥도|37.25|126.46|w1|농어,우럭
하조도|34.30|126.05|s1|감성돔,돌돔,벵에돔,불볼락
신지도|34.33|126.84|s2|감성돔,우럭
추자도|33.96|126.30|s3|감성돔,농어,돌돔,벵에돔,볼락,참돔
거문도|34.03|127.31|s6|감성돔,농어,벵에돔,볼락,불볼락,우럭,참돔
연도|34.43|127.80|s5|감성돔,농어,돌돔,벵에돔,우럭,참돔
욕지도|34.63|128.26|s8|감성돔,돌돔,벵에돔,볼락,참돔
거제도|34.74|128.68|s9|감성돔,농어,돌돔,벵에돔,볼락,우럭,참돔
부산 서부|35.02|128.92|s10|감성돔,농어,돌돔,벵에돔,볼락,우럭,참돔
부산 남부|35.05|129.08|s10|감성돔,농어,돌돔,벵에돔,볼락,불볼락,우럭,참돔
부산 동부|35.19|129.23|s10|감성돔,농어,벵에돔,볼락,불볼락,우럭,참돔
울산|35.49|129.44|e1|감성돔,농어,돌돔,벵에돔,볼락,우럭,참돔
포항|36.08|129.57|e2|감성돔,농어,벵에돔,볼락,불볼락,우럭
후포|36.68|129.46|e3|감성돔,벵에돔,볼락,불볼락,우럭
울진 후정|37.06|129.42|e4|감성돔,농어,벵에돔,볼락
남애항|37.94|128.79|e6|감성돔,돌돔,우럭
외옹치항|38.18|128.61|e6|감성돔,우럭
아야진항|38.27|128.56|e7|감성돔,우럭
대진항|38.50|128.43|e7|감성돔,농어,우럭
울릉도|37.50|130.87|e8|돌돔,벵에돔,볼락,불볼락,우럭,참돔
김녕|33.56|126.75|j1|농어,돌돔,벵에돔,우럭,참돔
비양도|33.41|126.23|j3|감성돔,돌돔,벵에돔
서귀포|33.24|126.56|j2|돌돔,벵에돔,참돔
성산포|33.46|126.93|j4|돌돔,벵에돔,참돔`;
  /* 이름난 항구와 섬(자리는 어림): 이름 위도 경도 구역 */
  const TOWNS = `덕적도 37.23 126.13 w1,자월도 37.25 126.30 w1,대부도 37.25 126.58 w1,왜목마을 37.05 126.53 w2,도비도 37.02 126.46 w2,신진도 36.68 126.13 w3,안면도 36.50 126.36 w3,오천항 36.44 126.52 w4,대천항 36.33 126.51 w4,무창포 36.25 126.54 w4,홍원항 36.16 126.50 w4,외연도 36.23 126.08 w4,비응항 35.93 126.53 w5,선유도 35.81 126.41 w5,격포 35.62 126.47 w6,위도 35.60 126.28 w6,안마도 35.34 126.02 w7,송이도 35.27 126.15 w7,도초도 34.70 125.95 w8,흑산도 34.68 125.43 w8,목포 34.79 126.38 w8,관매도 34.24 126.05 s1,서망항 34.37 126.13 s1,땅끝 34.30 126.53 s2,완도 34.31 126.76 s2,청산도 34.18 126.87 s2,여서도 33.99 126.92 s2,녹동항 34.53 127.13 s4,거금도 34.46 127.17 s4,나로도 34.46 127.45 s4,여수 34.74 127.74 s5,돌산도 34.63 127.77 s5,금오도 34.51 127.75 s5,백도 34.05 127.60 s6,미조항 34.71 128.05 s7,삼천포 34.93 128.07 s7,사량도 34.84 128.20 s7,통영 34.84 128.42 s8,척포 34.77 128.41 s8,연화도 34.65 128.35 s8,매물도 34.64 128.57 s8,지세포 34.83 128.70 s9,해금강 34.73 128.69 s9,진해 35.14 128.69 s9,가덕도 35.02 128.83 s10,태종대 35.05 129.09 s10,기장 35.24 129.22 s10,간절곶 35.36 129.36 e1,방어진 35.48 129.43 e1,정자항 35.62 129.45 e1,감포 35.81 129.50 e2,양포항 35.88 129.52 e2,구룡포 35.99 129.56 e2,호미곶 36.08 129.57 e2,강구항 36.36 129.39 e3,축산항 36.51 129.45 e3,왕돌초 36.72 129.73 e3,죽변항 37.06 129.42 e4,임원항 37.23 129.34 e4,장호항 37.29 129.32 e4,묵호항 37.55 129.11 e5,안목항 37.77 128.95 e5,주문진 37.89 128.83 e5,수산항 38.08 128.66 e6,속초 38.20 128.60 e6,공현진항 38.36 128.51 e7,거진항 38.45 128.46 e7,저동 37.50 130.91 e8,독도 37.24 131.87 e8,도두항 33.51 126.47 j1,차귀도 33.31 126.15 j3,모슬포 33.21 126.25 j3,마라도 33.12 126.27 j3,범섬 33.22 126.52 j2,지귀도 33.23 126.65 j2,섭지코지 33.42 126.93 j4,우도 33.50 126.95 j4`;
  /* 이름난 구역: 어종|구역들. 앞쪽일수록 이름난 곳 */
  const BEST = `감성돔|s5 s8 s3 w8 s6 s7 s9 w9 s1 s2 s4 s10 e1 e2 e3 e6
참돔|w5 w4 s2 s5 s6 j1 j2 j3 j4 s3 s8 w3 w6 w9 s1 s9 s10 w8
돌돔|s3 w9 s6 j1 j2 j3 j4 s2 s1 s8 e8 s9
벵에돔|j2 j3 j1 j4 s6 s3 s2 e8 s9 s8 s5 s10 e1 e2 e3
긴꼬리벵에돔|j2 j3 j1 j4 s6 s2 s3
자리돔|j2 j3 j1 j4 s6 e8
망상어|s10 e1 e2 s9 s8 s7 e3 e4 e5
학꽁치|e2 e1 s10 s9 s8 s7 s5 e3 e4 j4
고등어|s10 e2 e1 s9 s8 w5 w6 w4 s5 e3 j1
전갱이|s10 s9 e1 e2 s8 j1 j2 j3 j4 s5 s6
갈치|s5 s6 j1 j2 s2 s3 s8 s9 w8
삼치|s5 s2 s6 e2 e3 w5 w4 w6 j3
방어|j3 j2 j4 e7 e8 s3 s6 e3
부시리|w9 s3 j3 j2 j4 s2 s6 e3 s10
잿방어|j3 j2 j4 s3 s6
농어|w3 w1 w8 w9 w4 w5 j1 j3 j4 w7 s1 s5 e2 e3 s9 s10
우럭|w3 w1 w4 w5 w2 w6 w7 w8 e7 e6 s2
볼락|s8 s9 s7 s5 s6 e4 e3 e8 s10 e1 e2
불볼락|s6 s3 w9 e3 e2 s1 w5 w6 s10 e8
쏨뱅이|s6 s3 s2 j1 j2 j3 j4 s8 s9
광어|w4 w3 w1 w5 w2 w6 w7 j3 j1 j2 e6 e5 s2
문치가자미|s9 s8 s7 s10 w3 w4 e5 e4
참가자미|e4 e3 e2 e5 e6 e7
용가자미|e2 e1 e3 e4
물가자미|e3 e2 e4
돌가자미|w1 w3 w4 s9 e5
쥐노래미|w3 w4 w5 w6 w1 s8 s9 s5 e4 e5 e3
노래미|w3 w4 s8 s9 s5
민어|w8 w7 s1 s2 w1
참조기|w7 w8 w9 j1
보구치|w4 w5 w3 s5
수조기|w5 w4 w7
부세|w8 w7 s1
주꾸미|w4 w3 w5 w1 w2 w6 s5
갑오징어|w4 w5 w3 w6 s5 s2 s1 s8
무늬오징어|j1 j2 j3 j4 s5 s8 s9 e2 e3 e4 s10 s2
한치|j1 j3 j2 j4 s10 s9
살오징어|e8 e5 e6 e7 e4 e3
참문어|s5 s8 s4 s7 s2
대문어|e7 e6 e5 e4 e3
숭어|s1 s10 s9 w8 w5 e5
가숭어|w8 w7 w1 w4
붕장어|s8 s9 s10 s5 w3 w5 e1 e2 s4
갯장어|s4 s5 s2
대구|e7 e6 e5 e4 e3 s9
임연수어|e7 e6 e5 e4
도루묵|e7 e6 e5
명태|e7
청어|e2 e3 e5
황어|e5 e6 e4 e3
능성어|j2 j3 j1 j4 s6 s3
다금바리|j3 j2
붉바리|s4 s5 j1 j4
옥돔|j2 j1 j3 j4
청보리멸|e2 e3 s10 s9 s7 w3 w4 e5
문절망둑|w1 w2 w3 w4 w5 w6 w7
전어|s7 s5 w4 w5 s9
병어|w8 w7
덕대|w8 w7
성대|e1 e2 s9 s10
양태|w4 w3 w5 s5
말쥐치|s9 s10 s8 e1 e2 j1
쥐치|s8 s9 s10 j1 j4 e1 e2
독가시치|j3 j1 j2 j4 s3 s6
호박돔|j2 j3 j1 j4
용치놀래기|j1 j2 j4 s8 s9 s10
참다랑어|e2 e3 j3 s10
만새기|j2 j4 e1 e2 s10
노랑가오리|w1 w3 w5 w7 w8
참홍어|w9 w8 w1
꼼치|s9 s8 w4
눈볼대|s9 s10 s8 e1
황돔|j2 j3 j1 j4
붉돔|j1 j2 s8 s9
청돔|j2 j3
꼬치고기|j1 j2 s9 s10
은어|geum seomjin east
황복|imjin han geum
낙지|w8 w7 s2 s4
화살꼴뚜기|e3 e5 e2 e4
민꽃게|s5 w5 s8 w4
점농어|w3 w1 w5 w4 w8
자바리|j3 j2 s6
혹돔|e8 j2 j3 s6
놀래기|j1 j2 s8 e1
기름가자미|e2 e3 e5
까나리|w1 e6 w3
곰치|j2 j3
줄가자미|e2 e3
강도다리|e2 e3 e5
황돔|j2 j3 s8
풀망둑|w1 w2 w3 w4 w5
황아귀|w4 w5 s8 e2
꼴뚜기|s8 s9 s5
꽃게|w1 w3 w4 w5 w8
홍어|w9 w8 w1
쏘가리|namhan imjin bukhan geum seomjin nakdong soyang
배스|andong daecheong hapcheon namhan bukhan nakdong yeongsan han
붕어|yeongsan nakdong geum namhan andong bukhan
떡붕어|bukhan daecheong andong namhan hapcheon
잉어|han nakdong geum namhan daecheong yeongsan
향어|namhan daecheong soyang andong hapcheon
메기|nakdong geum imjin yeongsan han
동자개|geum nakdong imjin yeongsan
가물치|yeongsan nakdong geum
빙어|soyang bukhan namhan andong
뱀장어|yeongsan han imjin geum nakdong seomjin
산천어|east
꺽지|bukhan imjin seomjin namhan geum soyang
누치|han imjin namhan geum
강준치|han namhan geum nakdong
끄리|daecheong namhan nakdong andong
피라미|bukhan geum seomjin namhan imjin
황어|east e5 e6
연어|east
시마연어|east e6 e7`;
  /* 자료에 사는 바다가 안 적힌 어종: 바다 부호나 강 이름, 없으면 한마디 */
  const EXTRA = `새눈치|SJ
파랑돔|SJ
인상어|SE
까치돔|SJ
게르치|SJ
쥐돔|SJ
나비고기|SJ
황점볼락|SE
띠볼락|SE
누루시볼락|WSE
세줄볼락|E
도화볼락|SJ
점농어|WS
홍민어|WS
자바리|SJ
홍바리|SJ
대왕바리|J
놀래기|SJE
혹돔|SJE
비늘돔|SJ
파랑비늘돔|SJ
낫잿방어|SJ
흑점줄전갱이|SJ
무명갈전갱이|SJ
물치다래|SEJ
재방어|WS
돛새치|SEJ
기름가자미|E
노랑가자미|E
까나리|WSE
쏠종개|SJ
그물베도라치|SEJ
괴도라치|WSE
곰치|SJ
낙지|WS
화살꼴뚜기|SE
민꽃게|WSE
참갈겨니|imjin bukhan soyang namhan geum seomjin nakdong east
무지개송어|soyang bukhan east|북태평양 둘레가 고향이에요. 양식장에서 나온 것이 강원도 찬 계곡물에서 가끔 잡혀요.
초어|han nakdong|중국의 큰 강이 고향이에요. 예전에 풀어놓은 것이 큰 강에 드물게 남아 있어요.
비단잉어||사람이 기르는 물고기라 자연에서는 거의 만날 수 없어요.
철갑상어||예전에는 한강, 금강, 영산강 어귀까지 올라왔지만 지금은 자연에서 거의 볼 수 없어요.
틸라피아||따뜻한 물에서만 겨울을 나서 우리나라 강에서는 거의 볼 수 없어요.`;
  const sp = (n) => FT.spByName && FT.spByName(n), LV = { W: '서해', S: '남해', E: '동해', J: '제주' }, all = AREA.concat(WATER), by = new Map(all.map((a) => [a.id, a]));
  FT.AREA = AREA; FT.WATER = WATER; FT.RIVER = RIVER; FT.area = (id) => by.get(id) || null; FT.SEANAME = LV;
  let pts = null; FT.points = () => pts || (pts = POINTS.split('\n').map((l) => { const [n, la, lo, a, f] = l.split('|'); return { n, la: +la, lo: +lo, a, ids: f.split(',').map((x) => (sp(x) || {}).id).filter(Boolean) }; }));
  let towns = null; FT.towns = () => towns || (towns = TOWNS.split(',').map((l) => { const [n, la, lo, a] = l.split(' '); return { n, la: +la, lo: +lo, a }; }));
  let extra = null; const ex = () => extra || (extra = new Map(EXTRA.split('\n').map((l) => { const [n, a, t] = l.split('|'); return [(sp(n) || {}).id, { a, t: t || '' }]; }).filter((x) => x[0])));
  let best = null; const top = () => best || (best = new Map(BEST.split('\n').map((l) => { const [n, a] = l.split('|'); return [(sp(n) || {}).id, a.split(' ')]; }).filter((x) => x[0])));
  /* 자료 글 '서해, 남해' → 바다 부호 */
  const codes = (t) => { t = String(t || ''); if (!t) return ''; if (/어디나/.test(t)) return /제주를 뺀/.test(t) ? 'WSE' : 'WSEJ'; let o = ''; if (/서해/.test(t)) o += 'W'; if (/남해|남쪽|아래쪽|중남부/.test(t)) o += 'S'; if (/동해|울릉/.test(t)) o += 'E'; if (/제주|남쪽|아래쪽/.test(t)) o += 'J'; if (!o && /우리 앞바다|우리 바다/.test(t)) o = 'WSE'; return o; };
  const rivers = (t) => { t = String(t || ''); const W = ['han', 'imjin', 'bukhan', 'soyang', 'namhan', 'geum', 'daecheong', 'yeongsan', 'seomjin', 'nakdong', 'andong', 'hapcheon']; if (/고향이?$|예전|양쯔/.test(t) && !/전국/.test(t)) return []; if (/동해 쪽을 뺀|서해와 남해/.test(t)) return W; if (/동해로 흐르는/.test(t)) return ['east']; const o = []; if (/임진/.test(t)) o.push('imjin'); if (/한강/.test(t) && !/뺀/.test(t)) o.push('han', 'bukhan', 'namhan'); if (/금강/.test(t)) o.push('geum', 'daecheong'); if (o.length) return o; if (/한강을 뺀/.test(t)) return ['geum', 'yeongsan', 'seomjin', 'nakdong', 'east']; if (/댐|저수지/.test(t) && !/강/.test(t)) return ['bukhan', 'soyang', 'namhan', 'daecheong', 'andong', 'hapcheon', 'yeongsan']; return /전국/.test(t) ? W.concat('east') : []; };
  /* 어종 → {구역: 세기 0~1}, 실제 자리, 어느 바다 */
  const memo = new Map(); FT.whereOf = function (s) {
    if (!s) return null; if (memo.has(s.id)) return memo.get(s.id); const f = (FT.fact && FT.fact(s.id)) || {}, t = f.sea || '', q = FT.season && FT.season(s.id), a = {}, b = top().get(s.id) || [], x = ex().get(s.id), pt = FT.points().filter((p) => p.ids.includes(s.id)); let sea = '';
    if (s.w === 'f') (x ? x.a.split(' ').filter(Boolean) : rivers(t || '전국의 강과 저수지')).forEach((k) => (a[k] = x ? .4 : .5)); else { sea = x ? x.a : codes(t); if (q && q.sea && /[WSEJ]/.test(q.sea)) sea = [...new Set((sea + q.sea).replace(/[^WSEJ]/g, ''))].join(''); AREA.forEach((r) => { if (sea.includes(r.sea)) a[r.id] = .32; }); }
    b.forEach((k, i) => (a[k] = Math.max(a[k] || 0, 1 - .45 * i / Math.max(5, b.length)))); pt.forEach((p) => (a[p.a] = Math.max(a[p.a] || 0, .62))); if (FT.gaetOf && s.w !== 'f') { const c = {}; FT.gaetOf(s.id).forEach((p) => p.a && (c[p.a] = (c[p.a] || 0) + 1)); for (const k in c) a[k] = Math.max(a[k] || 0, c[k] >= 3 && c[k] / FT.gaetIn(k).length >= .4 ? .58 : c[k] >= 2 ? .46 : .4); } const l = Object.keys(a).map((k) => ({ a: by.get(k), v: a[k] })).filter((x) => x.a).sort((x, y) => y.v - x.v);
    const o = { sp: s, on: a, list: l, best: b.map((k) => by.get(k)), pts: pt, seas: ['W', 'S', 'E', 'J'].filter((c) => l.some((x) => x.a.sea === c)).map((c) => LV[c]), text: t, note: (x && x.t) || '' }; memo.set(s.id, o); return o;
  };
  /* 한 줄로: '서해 태안·안면도, 인천 앞바다 / 남해 여수·금오도' */
  FT.whereText = function (s, n) { const w = FT.whereOf(s); if (!w || !w.list.length) return ''; const l = (w.best.length ? w.best : []).slice(0, n || 4); if (l.length) return l.map((a) => a.n).join(', '); return s.w === 'f' ? w.text : w.seas.join(', '); };
  /* 구역 → 물고기. 달을 주면 그 달이 철인 것만 */
  FT.fishAt = function (id, m) { const o = []; for (const s of FT.species) { const w = FT.whereOf(s), v = w && w.on[id]; if (!v) continue; const q = FT.season && FT.season(s.id); if (m ? !(q && q.set.has(m)) : v < .4) continue; o.push({ s, v }); } return o.sort((x, y) => y.v - x.v || x.s.rr - y.s.rr); };
  FT.GRADE = (v) => (v >= .8 ? '이름난 곳' : v >= .5 ? '잘 잡혀요' : v >= .4 ? '잡혀요' : '가끔 잡혀요');
  /* 말 → 구역: 구역 이름, 대표하는 곳, 실제 자리 이름에서 찾는다 */
  FT.findArea = function (w) { w = String(w || '').replace(/\s+/g, ''); if (w.length < 2) return null; const hit = (n) => { n = n.replace(/\s+/g, ''); return n === w || (w.length > 1 && n.startsWith(w)) || (n.length > 1 && w.startsWith(n)); }; return all.find((a) => a.n.split(/[·\s]/).some(hit)) || all.find((a) => a.say.split(', ').some(hit)) || by.get((FT.points().concat(FT.towns()).find((p) => hit(p.n)) || {}).a) || null; };
  /* 좌표 → 가까운 구역 */
  const far = (la, lo, a, o) => { const x = (o - lo) * Math.cos(la * Math.PI / 180), y = a - la; return Math.hypot(x, y) * 111.2; };
  FT.areaNear = function (la, lo) { let b = null, d = 60; AREA.forEach((a) => { const q = Math.min(far(la, lo, a.la, a.lo), ...FT.points().concat(FT.towns()).filter((p) => p.a === a.id).map((p) => far(la, lo, p.la, p.lo))); if (q < d) { d = q; b = a; } }); WATER.forEach((a) => (RIVER[a.id] || []).forEach((L) => L.forEach((p, i) => { const n = i ? 6 : 1; for (let k = 0; k < n; k++) { const t = k / n, z = L[i - 1] || p, q = far(la, lo, p[1] + (z[1] - p[1]) * t, p[0] + (z[0] - p[0]) * t) * 1.6; if (q < d && q < 16) { d = q; b = a; } } }))); return b; };
  /* 이름난 자리 이름들: 등록할 때 장소 칸 도움말 */
  let names = null; FT.placeNames = () => { if (names) return names; const o = new Map(), put = (n, sub, la, lo) => { if (!o.has(n)) o.set(n, { name: n, sub, la, lo }); }; FT.points().concat(FT.towns()).forEach((p) => put(p.n, by.get(p.a).n, p.la, p.lo)); if (FT.gaetReg) FT.gaetReg().forEach((r) => put(r.n, r.a ? by.get(r.a).n : '갯바위', r.la, r.lo)); all.forEach((a) => a.say.split(', ').forEach((n) => put(n, a.n, a.la, a.lo))); return (names = [...o.values()]); };
})(typeof window !== 'undefined' ? window : globalThis);
