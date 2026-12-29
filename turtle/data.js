// 질문, 혜택, 할 일 내용. 제도 기준은 2026년 12월에 확인했다. 금액 단위는 만 원.
const fmt = v => (Math.round(v) || 0).toLocaleString("ko-KR");
const won = v => { v = Math.round(v); if (!v) return "0원"; const a = Math.abs(v), s = v < 0 ? "−" : ""; return a >= 10000 ? `${s}${fmt(Math.floor(a / 10000))}억${a % 10000 ? ` ${fmt(a % 10000)}만` : ""} 원` : `${s}${fmt(a)}만 원`; };
const diffWon = v => (Math.round(v) >= 0 ? "+" : "") + won(v);

const NOW = new Date(), THIS_Y = NOW.getFullYear();
const pad2 = n => String(n).padStart(2, "0");
const ymd = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const parseD = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addMonths = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth() + n, 1); const last = new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate(); x.setDate(Math.min(d.getDate(), last)); return x; };

const DEF = {
  v: 1, onboarded: false, sample: false, name: "", discharge: ymd(addMonths(NOW, 4)), branch: "army", serviceMonths: 18, savMonthly: 55, birthYear: THIS_Y - 23,
  marryAge: 31, goal: 0, region: "etc", bank: 200, stock: "none", icl0: 0, semesters: 2, tier: 180, tuition: 365, natSch: 180, meritN: 0, meritAmt: 100,
  gap: 11, salary: 3675, raise: 3, livingHome: 90, jobSpend: 70, house: "jeonse", living: 110, jeonse: 30000, car: "later", carPrice: 700, carDelay: 24,
  yfs: true, dreamAfter: 25, pension: 0, inv: "4", isaR: 4, todo: {}, mine: [], logs: {},
};
const sampleState = () => Object.assign({}, DEF, { onboarded: true, sample: true, name: "박군인", discharge: ymd(new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate() + 100)), birthYear: THIS_Y - 24, region: "gg3", icl0: 1000, tuition: 400, salary: 3600, todo: {}, mine: [], logs: {} });

const INV = { 3: ["예금·적금", 2.5, 3.5], 4: ["채권과 주식 섞어서", 1, 7], 7: ["주식형 ETF", -3, 12] };
const BR = { army: ["육군", 18, "helmet"], marine: ["해병대", 18, "anchor"], navy: ["해군", 20, "ship"], air: ["공군", 21, "plane"], social: ["사회복무요원", 21, "person"] };
const HOUSE = { stay: "본가에서 살기", wolse: "월세로 독립", jeonse: "전세로 독립" };
const CAR = { none: "결혼 전엔 안 사기", later: "취업하고 나서", now: "전역하자마자" };

// 저장된 답 → 계산에 넣을 값
function toParams(s) {
  const d = parseD(s.discharge), start = [d.getFullYear(), d.getMonth() + 1], sem = s.semesters;
  return {
    start, savMonthly: s.savMonthly, serviceMonths: s.serviceMonths, bank: s.bank, icl0: s.icl0, birthYear: s.birthYear, semesters: sem,
    tuitionNet: sem > 0 ? Math.max(0, s.tuition - s.natSch - s.meritN * s.meritAmt / sem) : 0,
    gap: s.gap, salary: s.salary, raise: s.raise / 100, endYear: Math.max(start[0] + 2, s.birthYear + s.marryAge), jeonse: s.jeonse,
    car: s.car, carPrice: s.carPrice, carDelay: s.carDelay, carUpkeep: s.carPrice <= 800 ? 15 : s.carPrice <= 1500 ? 20 : 25,
    house: s.house, yfs: s.yfs, dreamAfter: s.dreamAfter, pension: s.pension, isaR: s.isaR / 100,
    livingHome: s.livingHome, living: s.living, jobSpend: s.jobSpend, goal: s.goal || 0,
  };
}
// 비교용 '습관대로': 전역하자마자 1,300만 원짜리 차, 월세 독립, 남는 돈 절반 소비, 저축 상품 없음
const NOPLAN = { plan: false, car: "now", carPrice: 1300, carUpkeep: 20, house: "wolse", spendRatio: 0.5 };
const memo = new Map();
function calc(s) {
  const p = toParams(s), k = JSON.stringify(p);
  if (!memo.has(k)) { if (memo.size > 60) memo.clear(); memo.set(k, { p, r: simulate(p), n: simulate({ ...p, ...NOPLAN }) }); }
  return memo.get(k);
}
const withP = (c, o) => simulate({ ...c.p, ...o });
const tuitionLeft = s => Math.max(0, s.semesters * (s.tuition - s.natSch) - s.meritN * s.meritAmt);

/* 질문. type: text(이름) date(전역일) wheel(하나 고르기) pick(목록) num(숫자)
   core: 처음 시작할 때 묻는 질문. live: 답할 때 바로 보여 주는 계산 */
const O = (v, t, sub) => ({ v, t, sub });
const QS = [
  { k: "name", ch: "나", core: 1, type: "text", t: "뭐라고 불러 드릴까요?", l: "이름", h: "홈 화면에만 보여요. 별명도 좋아요." },
  { k: "discharge", ch: "나", core: 1, type: "date", t: "전역일이 언제예요?", l: "전역일", h: "이날부터 매달 통장을 계산해요. 이미 전역했다면 전역한 날을 골라 주세요.", show: s => { const d = parseD(s.discharge); return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`; } },
  { k: "branch", ch: "나", core: 1, type: "pick", t: "어디에서 복무하나요?", l: "복무", h: "복무 기간에 따라 장병적금을 넣는 달 수가 달라져요.", opts: Object.entries(BR).map(([k, v]) => ({ v: k, t: v[0], sub: v[1] + "개월", ic: v[2] })), after: s => { s.serviceMonths = BR[s.branch][1]; }, show: s => `${BR[s.branch][0]} ${s.serviceMonths}개월` },
  { k: "birthYear", ch: "나", core: 1, type: "wheel", t: "몇 년생이에요?", l: "태어난 해", h: "청년 혜택 자격과 자동차보험료 계산에 써요.", range: [THIS_Y - 38, THIS_Y - 18], u: "년" },
  { k: "region", ch: "나", type: "pick", t: "어디에 살아요?", l: "사는 곳", h: "경기도에 3년 넘게 살았다면 만 24세에 청년기본소득을 받을 수 있어요.", opts: [O("gg3", "경기도, 3년 넘게 살았어요"), O("gg", "경기도, 3년이 안 됐어요"), O("seoul", "서울"), O("etc", "그 밖의 지역")] },

  { k: "savMonthly", ch: "지금 가진 돈", core: 1, type: "num", t: "장병적금을 한 달에\n얼마 넣고 있어요?", l: "장병적금 월 납입", h: "두 은행에 나눠 넣고 있다면 합친 금액이에요. 정부가 넣은 만큼 똑같이 더 얹어 줘요.", u: "만 원", min: 0, max: 55, step: 5, chips: [[55, "최대 55만"], [40, "40만"], [30, "30만"], [20, "20만"], [0, "안 넣어요"]], live: c => c.r.seed > 0 ? `전역할 때 약 <b>${won(c.r.seed)}</b>을 받아요` : "적금 없이 계산할게요" },
  { k: "bank", ch: "지금 가진 돈", core: 1, type: "num", t: "적금 말고 지금\n가진 돈은 얼마예요?", l: "그 밖에 가진 돈", h: "예금, 주식, 코인을 모두 더한 금액이에요. 장병적금은 빼고 적어 주세요.", u: "만 원", min: 0, max: 10000, step: 50, chips: [[0, "거의 없어요"], [100, "100만"], [300, "300만"], [500, "500만"], [1000, "1,000만"]] },
  { k: "stock", ch: "지금 가진 돈", type: "pick", t: "그중 주식과 코인은\n얼마나 돼요?", l: "주식·코인 비중", h: "결혼에 쓸 돈은 원금이 흔들리면 안 돼서 따로 확인해요.", skip: s => s.bank === 0, opts: [O("none", "없어요"), O("some", "절반이 안 돼요"), O("half", "절반이 넘어요"), O("all", "거의 전부예요")] },
  { k: "icl0", ch: "지금 가진 돈", core: 1, type: "num", t: "갚아야 할 학자금 대출이\n있어요?", l: "학자금 대출", h: "취업 후 상환 학자금 대출 잔액이에요. 이자는 연 1.7%로 계산해요.", u: "만 원", min: 0, max: 10000, step: 50, chips: [[0, "없어요"], [500, "500만"], [1000, "1,000만"], [1500, "1,500만"], [2500, "2,500만"]] },

  { k: "semesters", ch: "학교", core: 1, type: "wheel", t: "학교는 몇 학기\n남았어요?", l: "남은 학기", h: "전역하고 처음 오는 새 학기에 복학한다고 보고 계산해요.", range: [0, 8], fmt: v => v === 0 ? "없어요" : `${v}학기`, show: s => s.semesters === 0 ? "없음" : `${s.semesters}학기` },
  { k: "tier", ch: "학교", core: 1, type: "pick", t: "우리 집 소득은\n어느 정도예요?", l: "집 소득", h: "국가장학금과 청년 혜택 자격을 볼 때 써요. 2027년부터 학자금 지원구간이 가~마 다섯 단계로 바뀌었어요. 잘 모르면 보통을 골라 주세요.", opts: [O(300, "넉넉하지 않은 편", "가 구간 · 학기 최대 300만 원"), O(220, "보통", "나 구간 · 학기 최대 220만 원"), O(180, "조금 여유 있는 편", "다 구간 · 학기 최대 180만 원"), O(50, "여유 있는 편", "라 구간 · 학기 최대 50만 원"), O(0, "아주 여유 있는 편", "마 구간 · 지원 없음")], after: s => { s.natSch = Math.min(s.tier, s.tuition); } },
  { k: "tuition", ch: "학교", core: 1, type: "num", t: "한 학기 등록금은\n얼마예요?", l: "학기 등록금", h: "장학금을 받기 전, 고지서에 적힌 금액이에요.", skip: s => s.semesters === 0, u: "만 원", min: 0, max: 1000, step: 10, chips: [[250, "250만"], [365, "4년제 평균 365만"], [450, "450만"], [550, "550만"]], after: s => { s.natSch = Math.min(s.tier, s.tuition); }, live: (c, s) => `남은 학비 중 내가 낼 돈은 약 <b>${won(tuitionLeft(s))}</b>이에요` },
  { k: "natSch", ch: "학교", type: "num", t: "국가장학금은 한 학기에\n얼마 받아요?", l: "국가장학금(학기)", h: "집 소득으로 미리 넣어 뒀어요. 실제로 받은 금액이 있으면 바꿔 주세요.", skip: s => s.semesters === 0, u: "만 원", min: 0, max: 700, step: 10, chips: [[0, "못 받아요"], [50, "50만"], [180, "180만"], [220, "220만"], [300, "300만"]] },
  { k: "meritN", ch: "학교", type: "wheel", t: "성적장학금은 몇 번\n받을 것 같아요?", l: "성적장학금 횟수", h: "학교에서 주는 장학금이에요.", skip: s => s.semesters === 0, range: [0, 8], fmt: v => v === 0 ? "안 받아요" : `${v}번`, show: s => s.meritN === 0 ? "없음" : `${s.meritN}번` },
  { k: "meritAmt", ch: "학교", type: "num", t: "성적장학금은 한 번에\n얼마 받아요?", l: "성적장학금(1번)", h: "학교마다 달라요.", skip: s => s.semesters === 0 || s.meritN === 0, u: "만 원", min: 0, max: 1000, step: 10, chips: [[50, "50만"], [100, "100만"], [200, "200만"]] },

  { k: "gap", ch: "취업", core: 1, type: "num", t: "학교를 마치고 취업까지\n얼마나 걸릴까요?", l: "취업까지", h: "통계청 조사(2026년 5월)로는 첫 취업까지 평균 11개월이 걸려요.", u: "개월", min: 0, max: 48, step: 1, chips: [[0, "바로 취업"], [3, "3개월"], [6, "6개월"], [11, "평균 11개월"], [18, "1년 반"], [24, "2년"]], live: c => `첫 출근은 <b>${c.r.emp}</b>쯤이에요` },
  { k: "salary", ch: "취업", core: 1, type: "num", t: "첫 연봉은 얼마로\n예상해요?", l: "첫 연봉", h: "세금을 떼기 전 금액이에요. 평균은 경총 대졸 초임 분석(2023년)이에요.", u: "만 원", min: 1500, max: 12000, step: 100, chips: [[2700, "2,700만"], [3238, "300인 미만 평균 3,238만"], [3675, "전체 평균 3,675만"], [5001, "300인 이상 평균 5,001만"]], live: (c, s) => `한 달에 약 <b>${won(s.salary * .865 / 12)}</b>이 통장에 들어와요` },
  { k: "raise", ch: "취업", type: "num", t: "연봉은 해마다\n얼마나 오를까요?", l: "연봉 인상률", h: "가정이에요. 보통 3% 안팎으로 봐요.", u: "%", min: 0, max: 8, step: .5, chips: [[0, "안 올라요"], [2, "2%"], [3, "3%"], [5, "5%"]] },

  { k: "marryAge", ch: "결혼 목표", core: 1, type: "wheel", t: "몇 살쯤 결혼하고 싶어요?", l: "결혼 나이", h: "정해진 게 없으면 대충 골라도 돼요. 언제든 바꿀 수 있어요.", range: [24, 45], u: "세", live: c => `${c.p.endYear}년 12월까지 <b>${won(c.r.target)}</b>이 목표예요` },
  { k: "jeonse", ch: "결혼 목표", type: "num", t: "신혼집 전세는\n얼마쯤으로 볼까요?", l: "신혼집 전세", h: "이 중 20%를 둘이 반씩 낸다고 보고 목표에 넣어요.", u: "만 원", min: 5000, max: 80000, step: 1000, chips: [[20000, "2억"], [30000, "3억"], [40000, "4억"], [50000, "5억"]] },

  { k: "livingHome", ch: "생활비와 집", type: "num", t: "본가에서 직장 다닐 때\n한 달에 얼마 쓸까요?", l: "본가 생활비", h: "식비, 교통비, 통신비, 용돈을 더한 금액이에요. 저축은 빼고요.", u: "만 원", min: 20, max: 300, step: 5, chips: [[60, "60만"], [90, "90만"], [120, "120만"], [150, "150만"]] },
  { k: "jobSpend", ch: "생활비와 집", type: "num", t: "취업을 준비하는 동안\n한 달에 얼마 쓸까요?", l: "취준 생활비", h: "학원비와 응시료 같은 준비 비용까지 넣어 주세요.", u: "만 원", min: 20, max: 300, step: 5, chips: [[50, "50만"], [70, "70만"], [90, "90만"], [120, "120만"]] },
  { k: "house", ch: "생활비와 집", type: "pick", t: "결혼 전에 독립할\n생각이 있어요?", l: "독립", h: "비상금 6개월치와 보증금이 모였을 때 나가는 걸로 계산해요.", opts: [O("stay", "본가에서 살래요", "집값이 안 들어요"), O("wolse", "월세로 독립", "보증금 1,000만, 월 60만 원"), O("jeonse", "전세로 독립", "보증금 1억, 버팀목 대출 8,000만 원")], show: s => HOUSE[s.house] },
  { k: "living", ch: "생활비와 집", type: "num", t: "독립하면 한 달 생활비는\n얼마일까요?", l: "독립 후 생활비", h: "월세와 관리비는 빼고 적어 주세요.", skip: s => s.house === "stay", u: "만 원", min: 40, max: 300, step: 5, chips: [[90, "90만"], [110, "110만"], [140, "140만"], [170, "170만"]] },

  { k: "car", ch: "차", type: "pick", t: "차는 언제 살\n생각이에요?", l: "차 사는 때", h: "20대 중반 첫 가입은 자동차보험료가 비싼 편이에요.", opts: [O("none", "결혼 전엔 안 살래요", "필요할 땐 카셰어링"), O("later", "취업하고 나서"), O("now", "전역하자마자")], show: s => CAR[s.car] },
  { k: "carPrice", ch: "차", type: "num", t: "얼마짜리 차를\n생각해요?", l: "차 값", h: "취득세 7%와 보험료, 유지비는 알아서 더해요.", skip: s => s.car === "none", u: "만 원", min: 200, max: 8000, step: 50, chips: [[700, "경차 중고 700만"], [1300, "준중형 중고 1,300만"], [2500, "2,500만"], [3500, "3,500만"]] },
  { k: "carDelay", ch: "차", type: "num", t: "취업하고 얼마 뒤에\n살까요?", l: "취업 뒤 몇 개월", h: "늦게 살수록 보험료가 내려가고 돈도 더 모여요.", skip: s => s.car !== "later", u: "개월", min: 0, max: 60, step: 1, chips: [[0, "바로"], [12, "1년"], [24, "2년"], [36, "3년"]] },

  { k: "yfs", ch: "저축과 투자", type: "pick", t: "청년미래적금을\n끝까지 넣을 거예요?", l: "청년미래적금", h: "월 50만 원씩 3년 넣으면 정부가 6%를 더 얹어 주고, 이자에 세금이 없어요.", opts: [O(true, "끝까지 넣을래요", "만기 때 약 2,082만 원"), O(false, "안 넣을래요")], show: s => s.yfs ? "끝까지 넣기" : "안 넣기" },
  { k: "dreamAfter", ch: "저축과 투자", type: "num", t: "독립하면 청약통장에\n한 달 얼마 넣을까요?", l: "독립 후 청약", h: "세대주가 되면 연 300만 원 납입분까지 40%를 소득공제 받아요. 독립 전에는 월 10만 원으로 계산해요.", skip: s => s.house === "stay", u: "만 원", min: 0, max: 100, step: 5, chips: [[10, "10만"], [25, "공제 한도 25만"], [50, "50만"]] },
  { k: "pension", ch: "저축과 투자", type: "num", t: "연금저축도\n넣을래요?", l: "연금저축", h: "세금을 돌려받는 대신 55세 전에 빼면 다시 내야 해서, 결혼자금에는 넣지 않고 계산해요.", u: "만 원", min: 0, max: 150, step: 5, chips: [[0, "안 넣을래요"], [10, "10만"], [25, "25만"], [50, "50만"]] },
  { k: "inv", ch: "저축과 투자", type: "pick", t: "남는 돈은 어디에\n굴릴까요?", l: "남는 돈 굴리기", h: "ISA 계좌 안에서 굴린다고 보고 계산해요. 수익률은 가정이고, 보장되지 않아요.", opts: [O("3", "예금·적금", "연 3% 가정"), O("4", "채권과 주식 섞어서", "연 4% 가정"), O("7", "주식형 ETF", "연 7% 가정, 크게 출렁여요")], after: s => { s.isaR = Number(s.inv); }, show: s => INV[s.inv] ? `${INV[s.inv][0]} (연 ${s.isaR}%)` : `연 ${s.isaR}%` },
];
const QMAP = Object.fromEntries(QS.map(q => [q.k, q]));
const answerText = (q, s) => { if (q.show) return q.show(s); const v = s[q.k]; if (q.type === "text") return v || "이름 없음"; if (q.type === "pick") return (q.opts.find(o => o.v === v) || {}).t || String(v);
  return q.u === "만 원" ? won(v) : `${v.toLocaleString("ko-KR", { useGrouping: q.k !== "birthYear" })}${q.u || ""}`; };

// 혜택: [id, 분류, 이름, 한 줄 금액, 상태(ok|mid|no), 설명, 신청하는 곳, 링크]
const BCAT = { 모으기: "save", 학비: "cap", 취업: "bag", 주거: "house", 생활: "bus", 세금: "receipt", "군 복무": "helmet", 결혼: "ring" };
function benefits(c, s) {
  const { p, r } = c, age = THIS_Y - s.birthYear, yAt = i => r.path[Math.min(i, r.path.length - 1)].y;
  const salMove = p.salary * Math.pow(1 + p.raise, Math.max(0, (r.moveI !== null ? yAt(r.moveI) : p.endYear) - (r.path[r.empI] ? yAt(r.empI) : p.endYear)));
  const young = age >= 19 && age <= 34 + Math.min(6, Math.round(p.serviceMonths / 12)), low = s.tier >= 300, midLow = s.tier >= 220, school = p.semesters > 0, moved = p.house !== "stay", gg = s.region;
  const no34 = "만 19~34세만 가입할 수 있어요. 병역을 마쳤으면 복무 기간만큼(최대 6년) 나이를 빼 줘요.";
  return [
    ["yfs", "모으기", "청년미래적금", "월 50만 원, 정부가 6% 더", young ? (s.tier >= 180 ? "ok" : "mid") : "no", young ? "월 최대 50만 원씩 3년 넣는 적금이에요. 일반형은 넣은 돈의 6%를 정부가 더해 주고 이자에 세금이 없어요. 우대형은 12%인데 2027년 모집부터 15%로 오를 예정이에요. 3차 모집은 2027년 1분기로 예고됐고, 정확한 날짜는 아직 나오지 않았어요." : no34, "은행 앱, 서민금융진흥원 1397", "https://www.kinfa.or.kr"],
    ["dream", "모으기", "청년 주택드림 청약통장", "금리 연 최고 4.5%", young ? "ok" : "no", young ? "현역병은 직전 연도 소득 신고가 없어도 가입할 수 있어요. 나중에 청년 주택드림 대출로 이어져요." : no34, "청약통장을 파는 은행 앱", "https://nhuf.molit.go.kr"],
    ["isa", "모으기", "ISA 서민형", "이익 400만 원까지 세금 0원", p.salary <= 5000 ? "ok" : "mid", "총급여가 5천만 원 이하면 3년 뒤 이익 400만 원까지 세금이 없어요. 넘으면 일반형으로 200만 원까지예요.", "증권사나 은행 앱", "https://www.fss.or.kr"],
    ["tomorrow", "모으기", "청년내일저축계좌", "월 10만 원 넣으면 정부가 더", low ? "mid" : "no", low ? "일하는 저소득 청년이 월 10만 원을 넣으면 정부가 더 넣어 주는 통장이에요. 가구 소득 기준이 있어 복지로에서 확인하세요." : "가구 소득이 낮은 청년 대상이라 지금 고른 소득 수준으로는 어려워요.", "복지로", "https://www.bokjiro.go.kr"],
    ["natsch", "학비", "국가장학금", school && s.natSch > 0 ? `학기 최대 ${fmt(s.natSch)}만 원` : "학기 최대 300만 원", school ? (s.natSch > 0 ? "ok" : "no") : "no", school ? (s.natSch > 0 ? "복학생도 1차에 신청하는 게 원칙이에요. 2027년 1학기 1차 신청은 1월 7일 오후 6시까지, 서류 제출과 가구원 동의는 1월 14일까지예요." : "집 소득이 가장 높은 구간은 지원 대상이 아니에요.") : "남은 학기가 없어요.", "한국장학재단 앱", "https://www.kosaf.go.kr"],
    ["work", "학비", "국가근로장학금", "교내 시급 1만 320원", school ? "ok" : "no", school ? "학교 밖 기관에서 일하면 시급 1만 2,790원이에요(2026년 기준). 학기 중 아르바이트 대신 시간표에 맞춰 일할 수 있어요." : "재학생만 신청할 수 있어요.", "한국장학재단 앱", "https://www.kosaf.go.kr"],
    ["iclfree", "학비", "학자금대출 이자 면제", "연 1.7% 이자 0원", p.icl0 > 0 && midLow ? "ok" : "no", p.icl0 > 0 ? (midLow ? "소득이 보통 이하인 가구는 취업 후 상환 학자금대출 이자를 내지 않을 수 있어요. 내 구간은 재단에서 확인하세요." : "지금 고른 소득 구간은 이자 면제 대상이 아니에요. 이자 연 1.7%는 계산에 넣었어요.") : "학자금 대출이 없어요.", "한국장학재단", "https://www.kosaf.go.kr"],
    ["housesch", "학비", "주거안정장학금", "월 최대 20만 원", school && low ? "mid" : "no", "집이 먼 기초생활수급·차상위 대학생에게 월세를 지원해요.", "한국장학재단", "https://www.kosaf.go.kr"],
    ["jobpay", "취업", "국민취업지원제도", "월 60만 원씩 6개월", midLow ? "mid" : "no", midLow ? "가구 소득이 중위 120% 이하면 청년 특례로 구직촉진수당을 받을 수 있어요. 고용센터에서 확인하세요." : "수당은 가구 소득 기준이 있어 어려워요. 상담과 직업훈련은 소득과 상관없이 이용할 수 있어요.", "고용24", "https://www.work24.go.kr"],
    ["card", "취업", "국민내일배움카드", "훈련비 300만~500만 원", "ok", "취업 준비생도 발급받아 5년 동안 직업훈련비를 지원받아요.", "고용24", "https://www.work24.go.kr"],
    ["beotimok", "주거", "청년 버팀목 전세대출", "보증금의 80%까지", moved ? (salMove <= 5000 ? "ok" : "no") : "mid", moved ? `독립할 때 연 소득이 약 ${fmt(salMove)}만 원으로 예상돼요. 연 소득 5천만 원 이하 무주택 세대주면 낮은 금리로 빌릴 수 있어요.` : "지금은 독립 계획이 없어요. 독립하게 되면 다시 확인하세요.", "주택도시기금", "https://nhuf.molit.go.kr"],
    ["rent", "주거", "청년월세 지원", "월 최대 20만 원, 24개월", p.house === "wolse" ? "mid" : "no", "2026년부터 언제든 신청할 수 있어요. 청년 가구 소득이 중위 60% 이하여야 해서 정규직 첫 월급이면 대부분 넘어요.", "복지로", "https://www.bokjiro.go.kr"],
    ["dreamtax", "주거", "청약통장 소득공제", "연 300만 원 납입분의 40%", moved ? "ok" : "no", moved ? "독립해서 무주택 세대주가 되고 총급여가 7천만 원 이하면 연말정산 때 공제받아요." : "세대주가 아니면 받을 수 없어요.", "연말정산 때 회사에", "https://www.hometax.go.kr"],
    ["guar", "주거", "전세보증금 반환보증", "집주인이 못 주면 대신", p.house === "jeonse" ? "ok" : "no", "전세로 들어가면 꼭 가입하세요. 집주인이 보증금을 못 돌려줄 때 보증기관이 대신 줘요.", "주택도시보증공사", "https://www.khug.or.kr"],
    ["guarfee", "주거", "반환보증 보증료 지원", "최대 40만 원", p.house === "jeonse" ? "ok" : "no", "청년이 반환보증에 가입하면 낸 보증료를 돌려받아요. 보증에 가입한 뒤 신청해요.", "사는 곳 지자체", "https://www.khug.or.kr"],
    ["hfguar", "주거", "청년 특례 전세대출 보증", "최대 2억 원 보증", p.house === "jeonse" ? "mid" : "no", "만 39세 이하 청년은 보증금의 90%까지 전세대출 보증을 받을 수 있어요(2026년 10월부터). 은행 심사와 금리는 따로 확인하세요.", "한국주택금융공사", "https://www.hf.go.kr"],
    ["local", "주거", "지자체 전월세 이자 지원", "연 수십만~200만 원", moved ? "mid" : "no", "사는 시·군에 따라 전월세 대출 이자를 대신 내주는 곳이 있어요. 독립할 지역의 청년 정책을 확인하세요.", "온통청년", "https://www.youthcenter.go.kr"],
    ["kpass", "생활", "K-패스 교통비 환급", "쓴 교통비의 30%", age <= 34 ? "ok" : "mid", "한 달에 대중교통을 15번 넘게 타면 청년은 30%를 돌려받아요. 정해진 금액을 넘긴 교통비를 모두 돌려주는 '모두의 카드'도 있어요.", "K-패스 앱", "https://korea-pass.kr"],
    ["ggbasic", "생활", "경기도 청년기본소득", "1년에 100만 원", gg === "gg3" ? (age === 24 ? "ok" : age < 24 ? "mid" : "no") : gg === "gg" ? "mid" : "no", gg === "gg3" ? (age === 24 ? "분기마다 25만 원을 지역화폐로 받아요. 일부 시는 빠질 수 있어 확인하세요." : age < 24 ? "만 24세가 되는 해에 받을 수 있어요. 분기마다 25만 원씩 지역화폐로 줘요." : "만 24세 한 해만 받는 제도라 나이가 지났어요.") : gg === "gg" ? "경기도에 3년 이상 계속 살았거나, 합쳐서 10년 이상 살았어야 해요." : "경기도에 사는 만 24세만 받을 수 있어요.", "잡아바 어플라이", "https://apply.jobaba.net"],
    ["sunshine", "생활", "햇살론유스", "평생 최대 1,200만 원 대출", young ? "mid" : "no", "급하게 돈이 필요할 때 카드론 대신 쓸 수 있는 청년 정책대출이에요. 연 소득 3,500만 원 이하가 대상이고, 이 계획에는 넣지 않았어요.", "서민금융진흥원", "https://www.kinfa.or.kr"],
    ["sme", "세금", "중소기업 취업자 소득세 감면", "5년 동안 소득세 90%", "mid", "중소기업에 취업한 청년은 1년에 최대 200만 원까지 소득세를 줄여 줘요. 원래 2026년 12월 31일까지 취업한 사람이 대상인데, 2029년까지 늘리는 법 개정이 보도됐어요. 취업할 때 홈택스에서 꼭 확인하세요.", "다니는 회사에 신청서 제출", "https://www.hometax.go.kr"],
    ["eitc", "세금", "근로장려금", "최대 165만 원", p.gap > 0 || school ? "mid" : "no", "혼자 사는 가구는 1년 총소득이 2,200만 원 미만이면 받을 수 있어요. 학교에 다니거나 취업을 준비하며 아르바이트만 한 해에 확인해 보세요. 5월에 신청해요.", "홈택스", "https://www.hometax.go.kr"],
    ["pentax", "세금", "연금저축 세액공제", "넣은 돈의 16.5%", "mid", "세금을 돌려받지만 55세 전에 빼면 다시 내요. 결혼자금과 겹치니 결혼한 뒤에 시작하는 걸 권해요.", "증권사나 은행 앱", "https://www.fss.or.kr"],
    ["reserve", "군 복무", "예비군 훈련비", "동원훈련 Ⅰ형 9만 5천 원", "ok", "2026년에 오른 금액이에요. 대학생 예비군 기본훈련에도 1만 원이 새로 생겼어요. 계좌를 미리 등록해 두세요.", "예비군 홈페이지", "https://www.yebigun1.mil.kr"],
    ["pension", "군 복무", "국민연금 군복무 크레딧", parseD(s.discharge).getFullYear() >= 2027 ? "복무 기간 전부 인정" : "최대 12개월 인정", "ok", "2026년 전역자는 최대 12개월, 2027년 전역자부터는 복무 기간 전체를 국민연금 가입 기간으로 인정해요. 따로 신청하지 않고 연금을 받을 때 반영돼요.", "국민연금공단", "https://www.nps.or.kr"],
    ["newly", "결혼", "신혼부부 전세·구입 대출", "신혼 전용 금리", "mid", "혼인신고를 하면 신혼부부 버팀목 전세대출, 보금자리론 같은 상품을 쓸 수 있어요. 2026년 10월부터 보금자리론의 맞벌이 소득 기준이 완화됐어요.", "주택도시기금, 한국주택금융공사", "https://www.hf.go.kr"],
    ["firsthome", "결혼", "생애최초 취득세 감면", "첫 집 취득세 할인", "mid", "처음 집을 살 때 취득세를 줄여 주는 제도예요. 신혼집을 살 때 확인하세요.", "위택스", "https://www.wetax.go.kr"],
  ].map(([id, cat, name, amt, st, why, where, url]) => ({ id, cat, name, amt, st, why, where, url }));
}

// 할 일: 전역일과 계획에 맞춰 날짜가 정해진다. ym은 [연도, 월]
function todos(c, s) {
  const { p, r } = c, [Y, M] = p.start, L = [], at = i => r.ymOf(i), add = (id, ym, t, d) => L.push({ id, ym, t, d });
  add("bankdoc", at(-1), "적금 만기 해지 방법 알아 두기", "가입한 은행 앱에서 만기일과 필요한 서류를 확인하세요. 은행이 두 곳이면 둘 다예요.");
  add("park", [Y, M], "만기금을 파킹통장으로 옮기기", `약 ${won(r.seed)}이 들어와요. 여기서 적금과 청약이 자동으로 빠져나가게 해 두세요.`);
  if (p.yfs) add("yfs", [Y, M], "청년미래적금 가입하기", Y < 2027 || (Y === 2027 && M <= 3) ? "3차 모집이 2027년 1분기로 예고됐어요. 날짜가 나오면 바로 신청하세요." : "모집 기간에만 가입할 수 있어요. 금융위원회 공지를 확인하세요.");
  add("dream", [Y, M], "청년 주택드림 청약통장 만들기", "월 10만 원씩 자동이체를 걸어 두세요.");
  add("ins", [Y, M], "실손보험 가입 확인하기", "보험다모아에서 보험료를 비교할 수 있어요. 부모님이 들어 둔 게 있는지 먼저 확인하세요.");
  add("kpass", at(1), "K-패스 카드 만들고 앱에 등록하기", "대중교통을 한 달에 15번 넘게 타면 30%를 돌려받아요.");
  if (p.semesters > 0) {
    const [sy, sm] = at(r.schoolI), first = sy === 2027 && sm === 3;
    add("sch0", first ? [2027, 1] : sm === 3 ? [sy - 1, 12] : [sy, 6], "국가장학금 1차 신청하기", first ? "2027년 1월 7일 오후 6시까지예요. 서류와 가구원 동의는 1월 14일까지고, 국가근로장학금도 같이 신청하세요." : `${sm === 3 ? "보통 11월 말부터 1월 초까지" : "보통 5월 말부터 6월 말까지"}예요. 국가근로장학금도 같이 신청하세요.`);
    add("back", at(r.schoolI - 2), "복학 신청하기", "신청 기간은 학교마다 달라요. 학사 공지에서 확인하세요.");
    if (p.tuitionNet > 0) r.tuitionI.forEach((i, k) => add("tui" + k, at(i), `등록금 ${won(p.tuitionNet)} 내기`, `남은 ${p.semesters}학기 중 ${k + 1}번째예요. 장학금을 뺀 금액이에요.`));
    add("grad", at(r.gradI), "고용센터에 구직 등록하기", "국민취업지원제도 상담과 국민내일배움카드 발급을 한 번에 할 수 있어요.");
  }
  add("emp", at(r.empI), "취업하면 회사에 서류 내기", p.icl0 > 0 ? "중소기업이면 소득세 감면 신청서를 내세요. 학자금 의무상환이 월급에서 빠지는지도 확인하세요." : "중소기업이면 소득세 감면 신청서를 내세요.");
  if (p.yfs) add("yfsend", at(36), "청년미래적금 만기금 받기", `약 ${won(r.yfsPaid || 2082)}이에요. 신혼집이나 독립 보증금으로 남겨 두세요.`);
  if (r.move) add("move", at(r.moveI), p.house === "jeonse" ? "전세 계약하고 전입신고 하기" : "월세 계약하고 전입신고 하기", p.house === "jeonse" ? "등기부등본과 전세가율을 확인하고, 반환보증에 꼭 가입하세요. 버팀목 대출은 계약 뒤 바로 신청해요." : "계약 전에 등기부등본을 확인하세요.");
  if (r.move) add("dreamup", at(r.moveI + 1), `청약 납입을 월 ${p.dreamAfter}만 원으로 바꾸기`, "세대주가 되면 연말정산 때 소득공제를 받아요. 남는 돈은 ISA 서민형으로 옮기세요.");
  if (p.car === "later" && r.empI + p.carDelay <= r.endI) add("car", at(r.empI + p.carDelay), `차는 ${won(p.carPrice)} 안에서 고르기`, "할부 대신 현금으로 사고, 보험은 다이렉트로 비교하세요.");
  add("wed", at(r.endI - 12), "예식장과 신혼집 알아보기", "결혼 1년 전부터 준비하면 여유 있어요. 투자해 둔 돈은 이때부터 예금으로 옮기세요.");
  (s.mine || []).forEach(x => L.push({ id: x.id, ym: x.ym, t: x.t, d: "", mine: true }));
  return L.map(x => ({ ...x, done: !!s.todo[x.id], key: x.ym[0] * 12 + x.ym[1] })).sort((a, b) => a.key - b.key);
}

const RATIO = [
  ["budget", "번 돈 중 쓰는 비율", "70% 이하면 좋아요", v => v <= 70, v => `${fmt(v)}%`, 140, 70],
  ["emergency", "비상금으로 버티는 기간", "2~6개월이면 좋아요", v => v >= 2, v => `${v.toFixed(1)}개월`, 12, 2],
  ["debtPay", "소득 중 빚 갚는 비율", "30% 이하면 좋아요", v => v <= 30, v => `${v.toFixed(1)}%`, 60, 30],
  ["debtLoad", "자산에 비해 빚", "40% 이하면 좋아요", v => v <= 40, v => `${fmt(v)}%`, 120, 40],
  ["insurance", "소득 중 보험료", "8~10%, 혼자 살면 낮아도 괜찮아요", v => v >= 8 ? true : null, v => `${v.toFixed(1)}%`, 20, 8],
  ["saving", "소득 중 저축 비율", "30% 이상이면 좋아요", v => v >= 30, v => `${fmt(v)}%`, 100, 30],
  ["finShare", "자산 중 금융자산", "40% 이상이면 좋아요", v => v >= 40, v => `${fmt(v)}%`, 100, 40],
];
const BASIS = [
  ["장병내일준비적금", "개인 월 55만 원까지, 넣은 만큼 정부가 100% 더하고 이자는 연 5% 단리로 계산"],
  ["청년미래적금", "월 50만 원씩 3년, 일반형 기여금 6%, 만기 2,082만 원 (금융위원회 예시)"],
  ["청년 주택드림 청약", "연 3.7~4.5%, 무주택 세대주는 연 300만 원 납입분의 40% 소득공제"],
  ["학자금 대출", "연 1.7%, 연 소득 3,037만 원을 넘는 금액의 20%를 의무상환"],
  ["국가장학금", "학기당 가 300만, 나 220만, 다 180만, 라 50만 원, 마 구간 없음 (2027년 1학기부터)"],
  ["최저임금", "2026년 1만 320원, 2027년 1만 700원, 그 뒤로는 연 3% 오른다고 가정"],
  ["취업까지 걸리는 기간", "평균 11.2개월 (통계청, 2026년 5월)"],
  ["결혼 준비 비용", "집값을 뺀 평균 5,912만 원 (듀오, 2026년 조사)"],
  ["재무 검진 기준", "한국FP학회 가계재무비율"],
  ["가정한 값", "생활비는 연 2% 오르고, 파킹통장은 연 2%를 준다고 봤어요. 투자 수익률은 보장되지 않아요."],
];
