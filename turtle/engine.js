// 전역거북 계산 엔진. 단위는 만 원, 한 달씩 전역한 달부터 결혼하는 해 12월까지 계산한다.
// start: [전역 연도, 월]. 기본값 [2026, 11]이면 예전 앱과 같은 결과가 나온다.
function simulate(o) {
  const p = Object.assign({
    start: [2026, 11],
    savMonthly: 55, serviceMonths: 18, bank: 200, icl0: 1000, semesters: 2, tuitionNet: 220,
    gap: 11, salary: 3600, raise: 0.03, house: "jeonse", car: "later", carPrice: 700, carUpkeep: 15,
    carDelay: 24, yfs: true, yfsMonthly: 50, dream: 10, dreamAfter: 25, pension: 0, tax: true,
    isaR: 0.04, parkR: 0.02, infl: 0.02, endYear: 2033, endMonth: 12, plan: true, spendRatio: 0,
    jeonse: 30000, living: 110, livingHome: 90, jobSpend: 70, birthYear: 2002, goal: 0,
  }, o || {});
  const START = p.start;
  const idx = (y, m) => (y - START[0]) * 12 + (m - START[1]);
  const ymOf = i => [START[0] + Math.floor((START[1] - 1 + i) / 12), (START[1] - 1 + i) % 12 + 1];
  const wage = y => y <= 2026 ? 10320 : (y === 2027 ? 10700 : 10700 * Math.pow(1.03, y - 2027));
  const part = (y, h) => { const hol = h >= 15 ? h / 40 * 8 : 0; return (h + hol) * 4.345 * wage(y) / 10000 * 0.967; };

  // 적금 만기금 = 원금 + 정부 매칭(원금만큼) + 이자(연 5% 단리)
  const n = p.serviceMonths, principal = p.savMonthly * n;
  const seed = principal * 2 + principal * 0.05 * ((n + 1) / 2) / 12;

  // 복학은 전역 다음에 오는 첫 학기(3월 또는 9월). half는 반년 단위 번호(짝수면 봄 학기)
  const half0 = START[1] <= 2 ? START[0] * 2 : START[1] <= 8 ? START[0] * 2 + 1 : (START[0] + 1) * 2;
  const semMonths = new Set(), tuitionMonths = new Set();
  for (let s = 0; s < p.semesters; s++) {
    const h = half0 + s, y = Math.floor(h / 2), spring = h % 2 === 0;
    (spring ? [3, 4, 5, 6] : [9, 10, 11, 12]).forEach(m => semMonths.add(idx(y, m)));
    tuitionMonths.add(idx(y, spring ? 2 : 8));
  }
  let grad = 0;
  if (p.semesters > 0) { const h = half0 + p.semesters - 1, y = Math.floor(h / 2); grad = h % 2 === 0 ? idx(y, 7) : idx(y + 1, 3); }
  const schoolStart = p.semesters === 0 ? 0 : idx(Math.floor(half0 / 2), half0 % 2 === 0 ? 3 : 9);
  const empI = grad + p.gap;
  const ey = ymOf(empI)[0];
  const endI = idx(p.endYear, p.endMonth);

  let cash = seed + p.bank, yfsDep = 0, yfsPaid = null, dream = 0, isa = 0, isaIn = 0, pen = 0, icl = p.icl0;
  let deposit = 0, carVal = 0, carOwned = false, moveI = null, minCash = Infinity, minAt = 0, firstNeg = null, carCost = 0;
  const gross = {}, repay = {}, refund = {}, dreamYear = {}, penYear = {}, path = [];
  const yfsMax = p.yfsMonthly * 36;
  for (let i = 0; i <= endI; i++) {
    const [y, m] = ymOf(i);
    const infl = Math.pow(1 + p.infl, y - 2026);
    const employed = i >= empI;
    let inc = 0, exp = 0, phase, save = 0, debt = 0, isaMove = 0;
    if (i < schoolStart) { inc += part(y, 25); exp += 60; phase = "pre"; }
    else if (i < grad) { inc += part(y, semMonths.has(i) ? 12 : 25); exp += 75 * infl; phase = "school"; }
    else if (!employed) { inc += part(y, 15); exp += p.jobSpend * infl; phase = "job"; }
    else {
      const g = p.salary * Math.pow(1 + p.raise, y - ey);
      gross[y] = (gross[y] || 0) + g / 12; inc += g * 0.865 / 12; phase = "work";
    }
    if (phase === "work") exp += (moveI !== null && i >= moveI) ? p.living * infl : p.livingHome * infl;
    exp += 1.5; // 실손보험료
    if (tuitionMonths.has(i)) exp += p.tuitionNet;
    if (!p.plan && i === 1) exp += 200;

    // 독립: 취업 3개월 뒤부터, 보증금과 이사비와 비상금 6개월치가 모였을 때
    const need = (p.house === "jeonse" ? 2000 : 1000) + 150 + 6 * 160 * infl;
    if (moveI === null && p.house !== "stay" && employed && i >= empI + 3 && (!p.plan || cash >= need)) moveI = i;
    const moved = moveI !== null && i >= moveI;
    if (moveI === i) {
      exp += 150;
      if (p.house === "jeonse") { cash -= 2000; deposit = 2000; } else { cash -= 1000; deposit = 1000; }
    }
    if (moved) exp += p.house === "jeonse" ? (8000 * 0.023 / 12 + 10 + 10000 * 0.0012 / 12) : 60 * Math.pow(1 + p.infl, y - ey);

    // 차: 취득세 7%, 나이별 보험료, 유지비
    const buy = (p.car === "now" && i === 1) || (p.car === "later" && i === empI + p.carDelay);
    if (buy) { const c = p.carPrice * 1.07; cash -= c; carCost += c; carOwned = true; carVal = p.carPrice; }
    if (carOwned) {
      const age = y - p.birthYear, ins = ({ 24: 230, 25: 200, 26: 170, 27: 150 })[age] || (age < 24 ? 260 : 120);
      exp += ins / 12 + p.carUpkeep; carCost += ins / 12 + p.carUpkeep; carVal *= Math.pow(0.88, 1 / 12);
    } else if (p.car === "none" && employed) { exp += 5; carCost += 5; }

    // 취업 후 상환 학자금: 연 1.7%, 기준소득을 넘는 금액의 20%
    icl *= 1 + 0.017 / 12;
    if (m === 1 && gross[y - 1] !== undefined) {
      const thr = 3037 * Math.pow(1.03, y - 1 - 2026);
      let due = Math.max(0, (gross[y - 1] - thr) * 0.2); if (due > 0) due = Math.max(due, 36);
      repay[y] = due;
    }
    const rp = Math.min(icl, (repay[y] || 0) / 12); icl -= rp; exp += rp; debt += rp;
    if (moved && p.house === "jeonse") debt += 8000 * 0.023 / 12;
    if (m === 2 && p.tax && refund[y - 1] !== undefined) inc += refund[y - 1];

    if (p.plan) {
      if (p.yfs && yfsPaid === null && yfsDep < yfsMax) { yfsDep += p.yfsMonthly; exp += p.yfsMonthly; }
      if (p.yfs && yfsPaid === null && i === 36) { yfsPaid = 2082 * yfsDep / 1800; cash += yfsPaid; }
      if (p.dream > 0) {
        const r = i < 12 ? 0.037 : (i < 24 ? 0.042 : 0.045);
        const dd = moved ? p.dreamAfter : p.dream;
        dream = dream * (1 + r / 12) + dd; exp += dd; save += dd;
        if (moved && employed) dreamYear[y] = (dreamYear[y] || 0) + dd;
      }
      if (p.pension && (moved || (p.house === "stay" && employed))) { pen = pen * (1 + p.isaR / 12) + p.pension; exp += p.pension; save += p.pension; penYear[y] = (penYear[y] || 0) + p.pension; }
      if (m === 12 && employed) {
        const gy = gross[y] || 0;
        const ded = gy <= 7000 ? Math.min((dreamYear[y] || 0) * 0.4, 120) : 0;
        const cr = gy <= 5500 ? 0.165 : 0.132;
        refund[y] = ded * 0.165 + Math.min(penYear[y] || 0, 600) * cr;
      }
    }
    if (p.plan && p.yfs && yfsPaid === null && yfsDep > 0 && i < 36) save += p.yfsMonthly;
    let surplus = inc - exp;
    if (!p.plan && surplus > 0 && employed) surplus *= 1 - p.spendRatio;
    cash += surplus;
    let rc = p.plan ? p.parkR : 0.001; if (cash < 0) rc = 0.07;
    cash *= 1 + rc / 12; isa *= 1 + p.isaR / 12;
    if (p.plan && ((moved && i > moveI) || (p.house === "stay" && employed && i > empI))) {
      const res = 6 * 160 * infl;
      if (cash > res) { isaMove = cash - res; isa += isaMove; isaIn += isaMove; cash = res; }
    }
    if (cash < minCash) { minCash = cash; minAt = i; }
    if (cash < 0 && firstNeg === null) firstNeg = i;
    const reserve = phase === "work" ? 6 * 160 * infl : 300;
    const yfsBal = yfsPaid === null ? yfsDep : 0;
    const net = cash + yfsBal + dream + isa + deposit - icl;
    const depFull = moved ? (p.house === "jeonse" ? 10000 : 1000) : 0;
    const loan = moved && p.house === "jeonse" ? 8000 : 0;
    const fin = Math.max(cash, 0) + yfsBal + dream + isa + pen;
    path.push({ i, y, m, phase, net: net - Math.min(Math.max(cash, 0), reserve), cash, inc, cons: exp - save - rp,
      save: save + isaMove, debt, fin, assets: fin + depFull + carVal, debts: icl + loan + Math.max(-cash, 0) });
  }
  const reserveEnd = 6 * 160 * Math.pow(1 + p.infl, p.endYear - 2026);
  let isaTax = 0;
  if (p.tax && p.plan) { const lim = p.salary * Math.pow(1 + p.raise, p.endYear - ey) <= 5000 ? 400 : 200; isaTax = Math.max(0, isa - isaIn - lim) * 0.099; }
  const fund = cash + dream + (isa - isaTax) + deposit + (yfsPaid === null ? yfsDep : 0) - icl - Math.min(cash, reserveEnd);
  const lab = i => { const [y, m] = ymOf(i); return `${y}년 ${m}월`; };
  const yrs = p.endYear - 2026 + (p.endMonth - 12) / 12;
  const baseTarget = 5912 / 2 * Math.pow(1.02, yrs) + p.jeonse * 0.2 / 2 * Math.pow(1.02, yrs);
  return { fund, target: p.goal > 0 ? p.goal : baseTarget, baseTarget, seed, principal, minCash, minAt: lab(minAt),
    firstNeg: firstNeg === null ? null : lab(firstNeg), empI, moveI, gradI: grad, schoolI: schoolStart, endI, tuitionI: [...tuitionMonths].sort((a, b) => a - b),
    emp: lab(empI), move: moveI === null ? null : lab(moveI), grad: lab(grad), yfsPaid, icl, isa: isa - isaTax,
    dream, pen, deposit, carCost, path, lab, ymOf, idx, p };
}

// 한국FP학회 가계재무비율 (연도별)
function ratios(r, year) {
  const rows = r.path.filter(d => d.y === year);
  if (!rows.length) return null;
  const s = k => rows.reduce((a, d) => a + d[k], 0);
  const inc = s("inc"), cons = s("cons"), save = s("save"), debt = s("debt"), last = rows[rows.length - 1];
  return {
    budget: cons / inc * 100, emergency: Math.max(last.cash, 0) / (cons / rows.length), debtPay: debt / inc * 100,
    debtLoad: last.assets > 0 ? last.debts / last.assets * 100 : 0, insurance: 1.5 * rows.length / inc * 100,
    saving: save / inc * 100, finShare: last.assets > 0 ? last.fin / last.assets * 100 : 0,
  };
}
