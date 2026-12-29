{
  const $ = id => document.getElementById(id), scr = $("scr"), tabs = $("tabs"), sheet = $("sheet");
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 저장 ---------- */
  const KEY = "jeonyeok-turtle-v2", KEY_OB = KEY + "-draft";
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const write = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
  // 저장본이나 백업 코드에서 아는 값만 골라 온다
  function clean(o) {
    const s = { ...DEF, todo: {}, mine: [], logs: {} };
    if (!o || typeof o !== "object") return s;
    for (const k in DEF) if (!["todo", "mine", "logs", "v"].includes(k) && typeof o[k] === typeof DEF[k] && (typeof o[k] !== "number" || Number.isFinite(o[k]))) s[k] = o[k];
    s.name = s.name.slice(0, 12);
    if (!/^20\d\d-\d\d-\d\d$/.test(s.discharge)) s.discharge = DEF.discharge;
    QS.forEach(q => { const v = s[q.k]; if (q.type === "pick" && !q.opts.some(x => x.v === v)) s[q.k] = DEF[q.k]; if (q.type === "num") s[q.k] = Math.min(q.max, Math.max(q.k === "isaR" ? -10 : q.min, v)); if (q.type === "wheel") s[q.k] = Math.round(Math.min(q.range[1], Math.max(q.range[0], v))); });
    if (o.inv === "custom") s.inv = "custom";
    s.serviceMonths = Math.min(36, Math.max(12, Math.round(s.serviceMonths)));
    for (const k in o.todo || {}) if (/^[a-z0-9]{2,24}$/.test(k) && o.todo[k]) s.todo[k] = true;
    if (Array.isArray(o.mine)) s.mine = o.mine.filter(x => x && /^m\d+$/.test(x.id) && Array.isArray(x.ym) && x.ym.every(Number.isInteger) && typeof x.t === "string").map(x => ({ id: x.id, ym: x.ym.slice(0, 2), t: x.t.slice(0, 40) }));
    for (const k in o.logs || {}) if (/^20\d\d-\d\d$/.test(k) && Number.isFinite(o.logs[k])) s.logs[k] = Math.max(0, o.logs[k]);
    return s;
  }
  let S = clean(read(KEY)), OB = null, canSave = true;
  const save = () => { canSave = write(KEY, S); };

  /* ---------- 공통 ---------- */
  let toastT; const toast = t => { const e = $("toast"); e.textContent = t; e.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove("on"), 2400); };
  function countUp(el, to, f = fmt, ms = 1000) {
    if (calm) { el.textContent = f(to); return; }
    const t0 = performance.now(), go = t => { const k = Math.min(1, (t - t0) / ms); el.textContent = f(to * (1 - Math.pow(1 - k, 4))); if (k < 1 && el.isConnected) requestAnimationFrame(go); };
    el.textContent = f(0); requestAnimationFrame(go);
    setTimeout(() => { el.textContent = f(to); }, ms + 80); // 화면이 가려져 애니메이션이 멈춰도 마지막 값은 맞춘다
  }
  function openSheet(html, after) {
    sheet.innerHTML = `<div class="grab"></div><div class="sh">${html}</div>`;
    if (!sheet.open) sheet.showModal(); sheet.scrollTop = 0;
    const g = sheet.firstChild; let y0 = null;
    g.onpointerdown = e => { y0 = e.clientY; g.setPointerCapture(e.pointerId); sheet.style.transition = "none"; };
    g.onpointermove = e => { if (y0 !== null) sheet.style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`; };
    g.onpointerup = g.onpointercancel = e => { const d = e.clientY - y0; y0 = null; sheet.style.transition = "transform .2s"; sheet.style.transform = ""; if (d > 90) sheet.close(); };
    if (after) after();
  }
  sheet.addEventListener("click", e => { if (e.target === sheet) { const b = sheet.getBoundingClientRect(); if (e.clientY < b.top || e.clientY > b.bottom || e.clientX < b.left || e.clientX > b.right) sheet.close(); } });
  const row = (a, ic, b, small, right = IC.chev.replace('"ic"', '"ic c"'), cls = "") => `<button class="row ${cls}" data-a="${a}">${ic ? `<i class="bi">${ic}</i>` : ""}<span><b>${b}</b>${small ? `<small>${small}</small>` : ""}</span>${right}</button>`;
  const topbar = t => `<header class="top sub"><button class="ib" data-a="back" aria-label="뒤로">${IC.back}</button><h1>${t}</h1></header>`;
  const more = (go, t = "모두 보기") => `<button class="lnk" data-a="go:${go}">${t}${IC.chev}</button>`;
  const ymNow = () => [new Date().getFullYear(), new Date().getMonth() + 1];
  const ymK = ([y, m]) => `${y}-${pad2(m)}`;
  const hello = () => esc(S.name || "거북이");

  /* ---------- 질문 부품: 처음 시작할 때와 고칠 때 같이 쓴다 ---------- */
  let QC = null; // {q, s: 고치는 중인 사본, base, pick}
  function wheelHTML(vals, cur, f, n) { return `<div class="wh" tabindex="0" role="listbox" aria-label="${n}" data-n="${n}">${vals.map(v => `<div role="option" data-v="${v}" aria-selected="${v === cur}">${f(v)}</div>`).join("")}</div>`; }
  const seq = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  function qHTML(q, s) {
    const v = s[q.k];
    if (q.type === "text") return `<div class="ni tx"><input id="qi" type="text" maxlength="12" autocomplete="nickname" placeholder="예: 민준" value="${esc(v)}" aria-label="${q.l}"></div>`;
    if (q.type === "pick") return `<div role="group">${q.opts.map((o, i) => `<button class="opt" data-a="pick:${i}" aria-pressed="${o.v === v}">${o.ic ? IC[o.ic] : ""}<span><b>${o.t}</b>${o.sub ? `<small>${o.sub}</small>` : ""}</span>${IC.tick}</button>`).join("")}</div>`;
    if (q.type === "wheel") return `<div class="whs">${wheelHTML(seq(...q.range), v, q.fmt || (x => x + q.u), "v")}</div>`;
    if (q.type === "date") { const d = parseD(v); return `<div class="whs">${wheelHTML(seq(Math.max(2026, THIS_Y - 1), THIS_Y + 4), d.getFullYear(), x => x + "년", "y")}${wheelHTML(seq(1, 12), d.getMonth() + 1, x => x + "월", "m")}${wheelHTML(seq(1, 31), d.getDate(), x => x + "일", "d")}</div>`; }
    return `<div class="ni"><button class="ib" data-a="step:-1" aria-label="줄이기">−</button><input id="qi" type="text" inputmode="decimal" autocomplete="off" value="${v.toLocaleString("ko-KR")}" aria-label="${q.l}"><em>${q.u}</em><button class="ib" data-a="step:1" aria-label="늘리기">+</button></div><p class="eok"></p>
      <div class="chips wr">${q.chips.map(([x, t]) => `<button class="chip" data-a="chip:${x}" aria-pressed="${x === v}">${t}</button>`).join("")}</div>`;
  }
  function setV(v, typing) {
    const { q, s } = QC; s[q.k] = v; if (q.after) q.after(s);
    const i = $("qi"); if (q.type === "num" && i && !typing) i.value = v.toLocaleString("ko-KR");
    syncQ();
  }
  function syncQ() {
    const { q, s, host } = QC, v = s[q.k];
    if (q.type === "pick") host.querySelectorAll(".opt").forEach((b, i) => b.setAttribute("aria-pressed", q.opts[i].v === v));
    if (q.type === "num") { host.querySelectorAll(".chip").forEach(b => b.setAttribute("aria-pressed", Number(b.dataset.a.split(":")[1]) === v)); host.querySelector(".eok").textContent = q.u === "만 원" && v >= 10000 ? won(v) : ""; }
    const lv = $("live"); if (!lv) return;
    const c = calc(s);
    if (QC.base !== undefined) { const d = Math.round(c.r.fund - QC.base); lv.innerHTML = `결혼할 때 <b>${won(c.r.fund)}</b>${d ? ` <span class="${d > 0 ? "good" : "bad"}">${diffWon(d)}</span>` : ""}`; }
    else lv.innerHTML = q.live ? q.live(c, s) : "";
  }
  function mountQ(host) {
    QC.host = host;
    host.querySelectorAll(".wh").forEach(w => {
      const it = [...w.querySelectorAll("div")], at = () => Math.min(it.length - 1, Math.max(0, Math.round(w.scrollTop / 48)));
      let cur = Math.max(0, it.findIndex(e => e.getAttribute("aria-selected") === "true"));
      w.scrollTop = cur * 48;
      const to = i => w.scrollTo({ top: Math.min(it.length - 1, Math.max(0, i)) * 48, behavior: calm ? "auto" : "smooth" });
      w.addEventListener("scroll", () => { const i = at(); if (i === cur) return; it[cur].setAttribute("aria-selected", false); it[i].setAttribute("aria-selected", true); cur = i; fromWheels(host); });
      w.addEventListener("click", e => { const i = it.indexOf(e.target); if (i >= 0) to(i); });
      w.addEventListener("keydown", e => { const d = { ArrowDown: 1, ArrowUp: -1, PageDown: 5, PageUp: -5 }[e.key]; if (d) { e.preventDefault(); to(cur + d); } });
    });
    const i = $("qi");
    if (i && QC.q.type === "text") i.addEventListener("input", () => { QC.s.name = i.value.trim().slice(0, 12); });
    if (i && QC.q.type === "num") {
      i.addEventListener("focus", () => i.select());
      i.addEventListener("input", () => { const raw = i.value.replace(/[^\d.]/g, ""), n = Math.min(QC.q.max, parseFloat(raw) || 0); if (!raw.endsWith(".")) i.value = raw === "" ? "" : n.toLocaleString("ko-KR"); setV(n, true); });
    }
    if (i) i.addEventListener("keydown", e => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); QC.done(); } });
    syncQ();
  }
  function fromWheels(host) {
    const g = n => Number(host.querySelector(`.wh[data-n="${n}"] [aria-selected=true]`).dataset.v);
    if (QC.q.type === "date") { const y = g("y"), m = g("m"), d = Math.min(g("d"), new Date(y, m, 0).getDate()); setV(`${y}-${pad2(m)}-${pad2(d)}`); } else setV(g("v"));
  }
  const settle = () => { const { q, s } = QC; if (q.type === "num" && s[q.k] < q.min) { s[q.k] = q.min; if (q.after) q.after(s); } };

  function editQ(k) {
    const q = QMAP[k], before = calc(S).r.fund;
    QC = { q, s: { ...S }, base: before };
    QC.done = () => { settle(); const s = QC.s; sheet.close(); Object.assign(S, s); save(); render("keep"); const d = Math.round(calc(S).r.fund - before); toast(d ? `저장했어요. 결혼할 때 ${diffWon(d)}` : "저장했어요"); };
    openSheet(`<h2>${q.t}</h2><p class="mut" style="margin-top:-8px">${q.h}</p><div id="qh">${qHTML(q, S)}</div><p id="live" class="live" style="text-align:left;padding:0"></p><button class="btn" data-a="qdone">저장하기</button>`, () => mountQ($("qh")));
  }

  /* ---------- 처음 시작: 질문 ---------- */
  const obList = () => QS.filter(q => q.core && !(q.skip && q.skip(OB.s)));
  function askView(rev) {
    const L = obList(); OB.i = Math.min(OB.i, L.length - 1); const q = L[OB.i], last = OB.i === L.length - 1;
    QC = { q, s: OB.s, done: () => next() };
    const next = () => {
      settle(); write(KEY_OB, OB);
      if (OB.i < obList().length - 1) { OB.i++; askView(); return; }
      S = { ...clean(OB.s), onboarded: true, sample: false }; save(); OB = null; write(KEY_OB, null); go("story");
    };
    scr.innerHTML = `<div class="ob"><div class="obt"><button class="ib" data-a="obback" aria-label="앞 질문">${IC.back}</button><progress max="${L.length}" value="${OB.i + 1}" aria-label="진행"></progress><span>${OB.i + 1} / ${L.length}</span></div>
      <div class="obq${rev ? " rev" : ""}"><h2>${q.t}</h2><p class="qh">${q.h}</p><div class="qb" id="qh">${qHTML(q, OB.s)}</div></div>
      <div class="obf"><p id="live" class="live"></p><button class="btn" data-a="qdone">${last ? "내 결과 보기" : "다음"}</button></div></div>`;
    scr.className = ""; scr.scrollTop = 0; mountQ($("qh"));
  }
  function introView() {
    const d = read(KEY_OB), resume = d && d.s && d.i > 0;
    scr.innerHTML = `<div class="intro">${POSTER}<div><p class="brand">전역거북</p><h1>전역부터 결혼까지<br>한 걸음씩</h1><p>장병적금 만기금이 결혼할 때 얼마가 되어 있을지 매달 계산해 드려요. 질문 13개면 충분해요.</p>
      <button class="btn" data-a="start${resume ? ":resume" : ""}">${resume ? "이어서 답하기" : "시작하기"}</button><button class="btn sec" data-a="sample">예시로 먼저 둘러보기</button></div></div>`;
  }

  /* ---------- 결과 발표 ---------- */
  function storyView() {
    const c = calc(S), { r, n, p } = c, df = Math.round(r.fund - r.target), mx = Math.max(r.fund, n.fund, 1), carLoss = r.fund - withP(c, { car: "now", carPrice: 1300, carUpkeep: 20 }).fund;
    const acts = [
      ["car", p.car === "none" ? "차는 결혼 전까지 참기" : p.car === "now" ? "차는 취업한 뒤로 미루기" : `차는 취업하고 ${p.carDelay}개월 뒤에`, p.car === "now" ? `안 사면 ${won(withP(c, { car: "none" }).fund - r.fund)}이 더 모여요` : `전역하자마자 1,300만 원짜리를 사면 ${won(Math.max(0, carLoss))}이 줄어요`],
      ["save", p.yfs ? "청년미래적금은 끝까지" : "청년미래적금 가입하기", p.yfs ? `3년 뒤 약 ${won(r.yfsPaid || 2082)}, 정부가 6%를 얹어 줘요` : "월 50만 원씩 3년, 정부가 6%를 얹어 줘요"],
      ["house", p.house === "stay" ? "본가에 있을 때 최대한 모으기" : "독립은 비상금 6개월치 모은 뒤에", p.house === "stay" ? "집값이 안 드는 지금이 가장 많이 모이는 때예요" : r.move ? `${r.move}쯤이면 나갈 수 있어요` : "지금 계획으로는 결혼 전 독립이 어려워요"],
    ];
    scr.innerHTML = `<div class="story"><div class="stp" id="stp">
      <section><svg class="art" viewBox="0 0 320 200" aria-hidden="true">${cloud(20, 20, 1)}${cloud(230, 40, .8)}<ellipse cx="160" cy="186" rx="150" ry="12" class="gd"/><g transform="translate(160 186) scale(1.25)">${BUILD.wed}</g><g transform="translate(92 118) scale(.8)" class="walk">${turtle("wed")}</g><g transform="translate(176 118) scale(.72)">${rabbit}</g></svg>
        <h2>${p.endYear}년 12월, ${hello()} 님이<br>결혼할 때 쓸 수 있는 돈</h2><p class="big" id="st0">0</p><p>목표 ${won(r.target)}보다 <b class="${df >= 0 ? "good" : "bad"}">${won(Math.abs(df))} ${df >= 0 ? "더 모여요" : "부족해요"}</b><br>${df >= 0 ? "지금 계획을 지켰을 때 이야기예요." : "조건을 바꾸면 달라져요. 뒤에서 같이 찾아봐요."}</p></section>
      <section><h2>계획 없이 지내면<br>이만큼 달라요</h2><div class="cols"><div>${won(r.fund)}<i id="cb1" style="height:4px;background:var(--plan)"></i>계획대로</div><div class="bad">${won(n.fund)}<i id="cb2" style="height:4px;background:var(--habit)"></i><span style="color:var(--sky-ink)">습관대로</span></div></div>
        <p>${n.firstNeg ? `습관대로면 <b class="bad">${n.firstNeg}</b>에 통장이 마이너스가 돼요. ` : ""}전역하자마자 차를 사고, 남는 돈 절반을 쓰고, 월세로 나간다고 봤어요.</p></section>
      <section><h2>그래서 이 세 가지를<br>지키면 돼요</h2><ul class="act3">${acts.map(a => `<li><i class="bi">${IC[a[0]]}</i><span><b>${a[1]}</b><small>${a[2]}</small></span></li>`).join("")}</ul></section></div>
      <div class="stf"><div class="dots"><i class="on"></i><i></i><i></i></div><button class="btn" data-a="stnext" id="stn">다음</button></div></div>`;
    countUp($("st0"), r.fund, won, 1500);
    const st = $("stp"); let cur = 0;
    st.addEventListener("scroll", () => { const i = Math.round(st.scrollLeft / st.clientWidth); if (i === cur) return; cur = i; document.querySelectorAll(".dots i").forEach((d, k) => d.classList.toggle("on", k === i)); $("stn").textContent = i === 2 ? "홈으로 가기" : "다음";
      if (i === 1) { $("cb1").style.height = `${Math.max(2, r.fund / mx * 170)}px`; $("cb2").style.height = `${Math.max(4, n.fund / mx * 170)}px`; } });
  }

  /* ---------- 홈 ---------- */
  function journey(c, s) {
    const { p, r } = c, st = parseD(s.discharge), en = addMonths(st, -p.serviceMonths), ymD = i => { const [y, m] = r.ymOf(i); return new Date(y, m - 1, 1); }, w = d => `${d.getFullYear()}.${pad2(d.getMonth() + 1)}`;
    const L = [{ key: "in", name: "입대", at: en, hat: "army", build: "army", mid: 1 }, { key: "out", name: "전역", at: st, i: 0, hat: p.semesters ? "cap" : "tie" }];
    if (p.semesters && r.gradI < r.endI) L.push({ key: "grad", name: "졸업", at: ymD(r.gradI), i: r.gradI, hat: "tie", build: "school" });
    if (r.empI < r.endI) L.push({ key: "emp", name: "첫 출근", at: ymD(r.empI), i: r.empI, hat: "tie", build: "work" });
    if (r.moveI !== null) L.push({ key: "move", name: "독립", at: ymD(r.moveI), i: r.moveI, hat: "tie", build: "house" });
    L.push({ key: "wed", name: "결혼", at: ymD(r.endI), i: r.endI, hat: "wed", build: "wed" });
    L.forEach(x => { x.when = w(x.at); });
    const now = Date.now(); let k = 0; while (k < L.length - 1 && L[k + 1].at <= now) k++;
    const pos = k === L.length - 1 ? k : k + Math.min(.94, Math.max(.06, (now - L[k].at) / (L[k + 1].at - L[k].at)));
    return { L, k, pos };
  }
  const paidMonths = (s, y, m) => { const d = parseD(s.discharge), left = (d.getFullYear() - y) * 12 + d.getMonth() + 1 - m; return Math.min(s.serviceMonths, Math.max(0, s.serviceMonths - left)); };
  // 그달에 통장에 있어야 할 돈(보증금과 정부 매칭 전 금액은 뺀다)
  function planAt(c, s, [y, m]) { const i = c.r.idx(y, m); if (i >= 0) return c.r.path[Math.min(i, c.r.endI)].fin; return s.bank + s.savMonthly * paidMonths(s, y, m); }
  function homeView() {
    const c = calc(S), { p, r, n } = c, J = journey(c, S), today = new Date(); today.setHours(0, 0, 0, 0);
    const st = parseD(S.discharge), dd = Math.round((st - today) / 864e5), nx = J.L[J.k + 1], df = Math.round(r.fund - r.target), mx = Math.max(r.fund, n.fund, 1), [Y, M] = ymNow();
    const pct = Math.min(100, Math.max(0, (today - J.L[0].at) / (st - J.L[0].at) * 100));
    const hero = dd > 0 ? [`${hello()} 님, 전역까지`, `D-${fmt(dd)}`, `${st.getFullYear()}년 ${st.getMonth() + 1}월 ${st.getDate()}일 · 복무 ${fmt(pct)}%`] : dd === 0 ? [`${hello()} 님`, "오늘 전역이에요", "그동안 고생 많았어요"]
      : nx ? [`${hello()} 님, ${nx.name}까지`, `${fmt(Math.max(1, (nx.at.getFullYear() - Y) * 12 + nx.at.getMonth() + 1 - M))}개월`, `전역하고 ${fmt(-dd)}일째`] : [`${hello()} 님`, "도착했어요", "전역부터 결혼까지 걸어왔어요"];
    const paid = paidMonths(S, Y, M), T = todos(c, S), nowK = Y * 12 + M, up = T.filter(x => !x.done && x.key >= nowK - 1).slice(0, 3), B = benefits(c, S).filter(b => b.st === "ok");
    const lk = Object.keys(S.logs).sort().pop(), thisLog = S.logs[ymK([Y, M])], lastD = lk ? S.logs[lk] - planAt(c, S, lk.split("-").map(Number)) : 0;
    scr.innerHTML = `${S.sample ? `<div class="samp"><span>박군인 님의 예시로 둘러보는 중이에요</span><button class="btn sm" data-a="start">내 걸로 시작</button></div>` : ""}
      <section class="sky"><div class="hero"><div><p>${hero[0]}</p><h1>${hero[1]}</h1><small>${hero[2]}</small></div><button class="ib" data-a="go:me" aria-label="내 정보와 설정">${IC.gear}</button></div><div class="pano" id="pano" tabindex="0" aria-label="여정 길, 옆으로 밀어 보세요"></div></section>
      <div class="blks">
      <section class="blk lift full fund"><p class="k">${p.endYear}년 12월, 결혼할 때 쓸 수 있는 돈</p><p class="v" id="hv">${won(r.fund)}</p><p class="d ${df >= 0 ? "good" : "bad"}">${df >= 0 ? `목표보다 ${won(df)} 많아요` : `목표까지 ${won(-df)} 부족해요`}</p>
        <div class="meter" role="img" aria-label="목표의 ${fmt(r.fund / r.target * 100)}퍼센트"><i style="width:${Math.max(2, Math.min(100, r.fund / Math.max(r.fund, r.target) * 100))}%"></i><em style="left:${Math.min(99.5, r.target / Math.max(r.fund, r.target) * 100)}%"></em></div><div><span>목표 ${won(r.target)}</span><button class="lnk" data-a="goal">목표 바꾸기${IC.chev}</button></div>
        <div class="chipline"><button class="btn sec sm" data-a="go:flow">통장 흐름</button><button class="btn sec sm" data-a="go:whatif">조건 바꿔 보기</button></div></section>
      ${dd > 0 && S.savMonthly > 0 ? `<section class="blk"><div class="hd"><h2>장병적금 ${paid}번째 납입</h2><button class="lnk" data-a="edit:savMonthly">월 ${S.savMonthly}만 원${IC.chev}</button></div><div class="sav" role="img" aria-label="${S.serviceMonths}개월 중 ${paid}개월">${seq(1, S.serviceMonths).map(i => `<i class="${i <= paid ? "on" : ""}"></i>`).join("")}</div><p class="note">매달 넣었다면 지금 ${won(paid * S.savMonthly)}이에요. 전역하는 날 정부 지원금과 이자까지 <b>${won(r.seed)}</b>을 받아요.</p></section>` : ""}
      <section class="blk"><div class="hd"><h2>이번에 할 일</h2>${more("todo")}</div>${up.map(x => todoBtn(x, true)).join("") || `<p class="note">당장 할 일은 다 끝냈어요.</p>`}</section>
      <section class="blk"><div class="hd"><h2>${M}월 통장 기록</h2>${lk ? more("record", "지난 기록") : ""}</div>${thisLog !== undefined ? `<p class="fund"><span class="v" style="font-size:30px">${won(thisLog)}</span></p><p class="d ${lastD >= 0 ? "good" : "bad"}"><b>${Math.abs(lastD) < 1 ? "계획과 딱 맞아요" : lastD > 0 ? `계획보다 ${won(lastD)} 많아요` : `계획보다 ${won(-lastD)} 적어요`}</b></p><button class="btn sec sm" style="margin-top:14px" data-a="log">고치기</button>` : `<p class="note" style="margin-bottom:14px">지금 가진 돈을 한 달에 한 번 적으면 계획대로 가고 있는지 보여 드려요.</p><button class="btn sm" data-a="log">${M}월 기록하기</button>`}</section>
      <section class="blk"><div class="hd"><h2>계획 없이 지내면</h2></div><div class="vs"><div><span>계획대로</span><u><i style="width:${Math.max(1, r.fund / mx * 100)}%;background:var(--plan)"></i></u><b>${won(r.fund)}</b></div><div><span>습관대로</span><u><i style="width:${Math.max(1, n.fund / mx * 100)}%;background:var(--habit)"></i></u><b>${won(n.fund)}</b></div></div><p class="note" style="margin-top:12px">${n.firstNeg ? `습관대로면 ${n.firstNeg}에 통장이 마이너스가 돼요. ` : ""}전역하자마자 1,300만 원짜리 차를 사고, 남는 돈 절반을 쓰고, 월세로 나간다고 봤어요.</p></section>
      <section class="blk"><div class="hd"><h2>받을 수 있는 혜택 ${B.length}개</h2>${more("benefits")}</div>${B.slice(0, 3).map(b => row("bene:" + b.id, IC[BCAT[b.cat]], b.name, b.amt)).join("")}</section></div>`;
    const pano = $("pano"), H = innerWidth >= 760 ? 350 : 312;
    const draw = first => { const g = journeySVG(J.L, J.pos, pano.clientWidth, H); pano.innerHTML = g.svg; if (first) pano.scrollLeft = g.tx - pano.clientWidth * .5; };
    draw(true); watch(pano, () => draw(false)); dragScroll(pano);
  }
  let ro; function watch(el, f) { if (ro) ro.disconnect(); let w = el.clientWidth; ro = new ResizeObserver(() => { if (el.clientWidth !== w && el.isConnected) { w = el.clientWidth; f(); } }); ro.observe(el); }
  function dragScroll(el) { // 마우스로도 끌어서 볼 수 있게
    let x = null, s0 = 0, moved = false;
    el.addEventListener("pointerdown", e => { if (e.pointerType === "mouse") { x = e.clientX; s0 = el.scrollLeft; moved = false; } });
    el.addEventListener("pointermove", e => { if (x !== null) { if (Math.abs(e.clientX - x) > 5) moved = true; el.scrollLeft = s0 - (e.clientX - x); } });
    ["pointerup", "pointerleave"].forEach(t => el.addEventListener(t, () => { x = null; }));
    el.addEventListener("click", e => { if (moved) { e.stopPropagation(); moved = false; } }, true);
  }
  function nodeSheet(k) {
    const c = calc(S), { r, p } = c, d = journey(c, S).L[k], x = d.i !== undefined ? r.path[Math.min(d.i, r.endI)] : null;
    const say = { in: `${BR[S.branch][0]}에서 ${p.serviceMonths}개월 복무로 계산했어요.`, out: `장병적금 만기금 ${won(r.seed)}이 들어오는 날이에요.`, grad: `남은 ${p.semesters}학기를 마치고 취업 준비를 시작해요.`, emp: `연봉 ${won(p.salary)}이면 한 달에 약 ${won(p.salary * .865 / 12)}이 들어와요.`, move: p.house === "jeonse" ? "보증금 1억 전세로 나가요. 2,000만 원은 내 돈, 8,000만 원은 버팀목 대출이에요." : "보증금 1,000만 원, 월 60만 원 월세로 나가요.", wed: `목표 ${won(r.target)}까지 ${r.fund >= r.target ? "도착했어요." : `${won(r.target - r.fund)}이 모자라요.`}` }[d.key];
    openSheet(`<p class="mut">${d.at.getFullYear()}년 ${d.at.getMonth() + 1}월</p><h2 style="margin-top:-10px">${d.name}</h2><p>${say}</p>${x ? `<dl class="kv"><div><dt>통장 잔액</dt><dd>${won(x.cash)}</dd></div><div><dt>남은 학자금</dt><dd>${won(d.key === "wed" ? r.icl : iclAt(r, x))}</dd></div><div><dt>결혼자금으로 쓸 수 있는 돈</dt><dd>${won(d.key === "wed" ? r.fund : x.net)}</dd></div></dl>` : ""}<button class="btn sec" data-a="closesheet">닫기</button>`);
  }
  // 그달 빚에서 전세대출과 마이너스 통장을 빼면 학자금만 남는다
  const iclAt = (r, x) => Math.max(0, x.debts - (r.p.house === "jeonse" && r.moveI !== null && x.i >= r.moveI ? 8000 : 0) - Math.max(0, -x.cash));
  function goalSheet() {
    const c = calc(S), b = Math.round(c.r.baseTarget), y = Math.round((5912 + S.jeonse * .2) / 2);
    openSheet(`<h2>목표 금액</h2><p class="mut" style="margin-top:-8px">둘이 반씩 낸다고 볼 때 내 몫이에요.</p><dl class="kv"><div><dt>결혼 준비 비용<small>집값을 뺀 평균, 듀오 2026년 조사</small></dt><dd>5,912만 원</dd></div><div><dt>신혼집에 드는 우리 돈<small>전세 ${won(S.jeonse)}의 20%</small></dt><dd>${won(S.jeonse * .2)}</dd></div><div><dt>반으로 나누면</dt><dd>${won(y)}</dd></div><div><dt>${c.p.endYear}년 물가로<small>해마다 2%씩 오른다고 가정</small></dt><dd>${won(b)}</dd></div></dl>
      <label for="gi">직접 정할 수도 있어요</label><div class="ni"><input id="gi" type="text" inputmode="numeric" autocomplete="off" value="${Math.round(c.r.target).toLocaleString("ko-KR")}"><em>만 원</em></div><button class="btn" data-a="goalset">이 금액을 목표로</button>${S.goal ? `<button class="btn sec" data-a="goalauto">자동 계산으로 되돌리기</button>` : ""}<button class="btn sec" data-a="edit:jeonse">신혼집 전세 금액 바꾸기</button>`, () => {
      const g = $("gi"); g.addEventListener("input", () => { const n = Math.min(99999, Number(g.value.replace(/\D/g, ""))); g.value = n ? n.toLocaleString("ko-KR") : ""; }); });
  }

  /* ---------- 그래프 ---------- */
  const niceStep = v => { const s = v / 4, p = 10 ** Math.floor(Math.log10(s || 1)), f = s / p; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p; };
  // o: {n, lines:[{pts:[값], c, w}], dots:[[i,값]], goal, year:i=>[연,월], sel, pick}
  function chart(host, o) {
    const draw = () => {
      const W = host.clientWidth, H = W > 560 ? 300 : 230, L = 50, R = 12, T = 22, B = 26;
      const all = o.lines.flatMap(l => l.pts).concat((o.dots || []).map(d => d[1]), o.goal || 0, 0), step = niceStep(Math.max(...all) - Math.min(...all)), hi = Math.ceil(Math.max(...all) / step) * step || 1, lo = Math.floor(Math.min(...all) / step) * step;
      const X = i => L + (o.n < 2 ? 0 : i / (o.n - 1)) * (W - L - R), Y = v => T + (hi - v) / (hi - lo) * (H - T - B);
      const ticks = []; for (let v = lo; v <= hi + 1; v += step) ticks.push(v);
      const yrs = seq(0, o.n - 1).filter(i => o.year(i)[1] === 1), ev = Math.ceil(yrs.length / ((W - L - R) / 54));
      const tl = v => v === 0 ? "0" : Math.abs(v) >= 10000 ? `${+(v / 10000).toFixed(1)}억` : `${v < 0 ? "−" : ""}${Math.abs(v).toLocaleString("ko-KR")}만`;
      host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}" aria-hidden="true">${ticks.map(v => `<line class="gl" x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${tl(v)}</text>`).join("")}
        ${yrs.filter((_, k) => k % ev === 0).map(i => `<text x="${Math.min(W - R - 14, X(i))}" y="${H - 5}" text-anchor="middle">${String(o.year(i)[0]).slice(2)}년</text>`).join("")}
        ${o.goal ? `<line class="goal" x1="${L}" x2="${W - R}" y1="${Y(o.goal)}" y2="${Y(o.goal)}"/><text class="lab" x="${L + 4}" y="${Y(o.goal) - 7}">목표 ${won(o.goal)}</text>` : ""}
        ${o.lines.map((l, k) => (k === 0 && o.fill ? `<path d="M${X(0)} ${Y(Math.max(0, lo))}${l.pts.map((v, i) => `L${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join("")}L${X(l.pts.length - 1)} ${Y(Math.max(0, lo))}z" fill="${l.c}" opacity=".1"/>` : "") + `<path d="${l.pts.map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join("")}" fill="none" stroke="${l.c}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`).reverse().join("")}
        <g class="cur"></g>${(o.dots || []).map(([i, v]) => `<circle cx="${X(i)}" cy="${Y(v)}" r="5.5" fill="var(--gold)" stroke="var(--bg)" stroke-width="2"/>`).join("")}</svg>`;
      const cur = host.querySelector(".cur"), mark = () => { const i = o.sel; cur.innerHTML = `<line x1="${X(i)}" x2="${X(i)}" y1="${T - 8}" y2="${H - B}" stroke="var(--ink)" stroke-width="1"/>${o.lines.map(l => l.pts[i] === undefined ? "" : `<circle cx="${X(i)}" cy="${Y(l.pts[i])}" r="5" fill="${l.c}" stroke="var(--bg)" stroke-width="2"/>`).join("")}`; };
      const set = i => { i = Math.min(o.n - 1, Math.max(0, i)); if (i !== o.sel) { o.sel = i; mark(); o.pick(i); host.setAttribute("aria-valuenow", i); host.setAttribute("aria-valuetext", o.say(i)); } };
      if (o.pick) {
        mark(); const at = e => set(Math.round((e.clientX - host.getBoundingClientRect().left - L) / (W - L - R) * (o.n - 1)));
        host.onpointerdown = e => { host.setPointerCapture(e.pointerId); at(e); }; host.onpointermove = e => { if (e.pointerType === "mouse" || e.buttons) at(e); };
        host.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: 12, ArrowDown: -12 }[e.key]; if (d) { e.preventDefault(); set(o.sel + d); } };
      }
      o.set = set;
    };
    draw(); watch(host, draw);
  }

  /* ---------- 통장 흐름 ---------- */
  const PH = { pre: "학교 가기 전", school: "학교 다니는 중", job: "취업 준비", work: "직장인" };
  let flowI = null;
  const phase = (r, d) => d.phase === "work" && r.moveI !== null && d.i >= r.moveI ? "독립한 직장인" : d.phase === "work" ? "본가에서 출퇴근" : PH[d.phase];
  function flowView() {
    const c = calc(S), { r, n, p } = c, [Y, M] = ymNow(), I = r.idx(Y, M); if (flowI === null || flowI > r.endI) flowI = Math.min(r.endI, Math.max(0, I < 0 ? 0 : I));
    const card = i => { const d = r.path[i], h = n.path[i]; return `<h3>${d.y}년 ${d.m}월<span>${phase(r, d)}</span></h3><dl><div><dt>들어온 돈</dt><dd>${won(d.inc)}</dd></div><div><dt>쓴 돈</dt><dd>${won(d.cons)}</dd></div><div><dt>저축한 돈</dt><dd>${won(d.save)}</dd></div><div><dt>통장 잔액</dt><dd class="${d.cash < 0 ? "bad" : ""}">${won(d.cash)}</dd></div><div><dt>계획대로 모은 돈</dt><dd>${won(d.net)}</dd></div><div><dt>습관대로면</dt><dd class="${h.net < 0 ? "bad" : ""}">${won(h.net)}</dd></div></dl>`; };
    const ev = [[0, "전역, 적금 만기", "+" + won(r.seed)], p.semesters && [r.schoolI, `복학, ${p.semesters}학기`, tuitionLeft(S) ? "−" + won(tuitionLeft(S)) : "학비 0원"], [r.empI, `첫 출근, 연봉 ${won(p.salary)}`, `월 ${won(p.salary * .865 / 12)}`], r.yfsPaid && [36, "청년미래적금 만기", "+" + won(r.yfsPaid)],
      p.car !== "none" && r.carCost > 0 && [p.car === "now" ? 1 : r.empI + p.carDelay, "차 구입", "−" + won(p.carPrice * 1.07)], r.move && [r.moveI, p.house === "jeonse" ? "전세로 독립" : "월세로 독립", "보증금 " + won(r.deposit)], [r.endI, "결혼", won(r.fund)]].filter(e => e && e[0] <= r.endI).sort((a, b) => a[0] - b[0]);
    const gs = []; r.path.forEach(d => { const k = phase(r, d), l = gs[gs.length - 1]; if (l && l.k === k) l.d.push(d); else gs.push({ k, d: [d] }); });
    const avg = (d, k) => d.reduce((a, x) => a + x[k], 0) / d.length, yrs = [...new Set(r.path.map(d => d.y))];
    scr.innerHTML = `<header class="top wide"><h1>통장 흐름</h1><button class="btn sec sm" data-a="go:health">재무 검진</button></header><div class="wrap wide">
      <p class="mut">그래프를 손가락으로 밀면 그달 통장이 보여요.</p><div class="lgd" style="margin-top:14px"><span><i style="background:var(--plan)"></i>계획대로</span><span><i style="background:var(--habit)"></i>습관대로</span></div>
      <div class="plot" id="plot" role="slider" tabindex="0" aria-label="달 고르기" aria-valuemin="0" aria-valuemax="${r.endI}" aria-valuenow="${flowI}"></div><div class="mon" id="mon" aria-live="polite">${card(flowI)}</div>
      <p class="note" style="margin:12px 0 28px">모은 돈은 예금과 투자, 보증금에서 빚과 비상금을 뺀 금액이에요. 투자 수익률은 가정이에요.</p></div>
      <div class="blks"><section class="blk"><h2>큰돈이 오가는 때</h2><ul class="tl">${ev.map(e => `<li><span>${r.path[e[0]].y}.${pad2(r.path[e[0]].m)}</span><b>${e[1]}</b><em>${e[2]}</em></li>`).join("")}</ul></section>
      <section class="blk"><h2>시기별 한 달 평균</h2>${gs.map(g => { const a = avg(g.d, "inc"), b = avg(g.d, "cons"); return `<div class="ph"><div><span>${g.k}</span><span class="${a >= b ? "good" : "bad"}">${diffWon(a - b)}</span></div><small>${g.d[0].y}년 ${g.d[0].m}월부터 ${g.d.length}개월 · ${won(a)} 벌고 ${won(b)} 써요</small></div>`; }).join("")}</section>
      <section class="blk full"><details class="tb"><summary>연도별 표로 보기</summary><table><thead><tr><th>해</th><th>번 돈</th><th>쓴 돈</th><th>모은 돈</th></tr></thead><tbody>${yrs.map(y => { const d = r.path.filter(x => x.y === y); return `<tr><td>${y}년</td><td>${fmt(d.reduce((a, x) => a + x.inc, 0))}</td><td>${fmt(d.reduce((a, x) => a + x.cons, 0))}</td><td>${fmt(d[d.length - 1].net)}</td></tr>`; }).join("")}</tbody></table><p class="note" style="margin-top:8px">단위는 만 원이에요.</p></details>
        ${row("go:record", IC.pencil, "통장 기록", "실제로 모은 돈과 계획 비교하기")}${row("go:basis", IC.book, "계산 기준", "어떤 숫자로 계산했는지 보기")}</section></div>`;
    chart($("plot"), { n: r.path.length, fill: true, lines: [{ pts: r.path.map(d => d.net), c: "var(--plan)" }, { pts: n.path.map(d => d.net), c: "var(--habit)" }], goal: r.target, year: i => r.ymOf(i), sel: flowI, say: i => `${r.lab(i)} ${won(r.path[i].net)}`, pick: i => { flowI = i; $("mon").innerHTML = card(i); } });
  }

  /* ---------- 만약에 ---------- */
  const WI = [["gap", "취업까지", 0, 36, 1, v => v ? `${v}개월` : "바로"], ["salary", "첫 연봉", 2000, 8000, 100, won], ["marry", "결혼 나이", 24, 45, 1, v => `${v}세`], ["spend", "한 달 생활비", -50, 50, 5, v => v ? diffWon(v) : "지금 계획대로"], ["car", "차 값", 0, 4000, 100, v => v ? won(v) : "안 사기"], ["ret", "투자 수익률", -5, 15, .5, v => `연 ${v}%`]];
  let W = null, wOn = -1;
  const wBase = p => ({ gap: Math.min(36, p.gap), salary: p.salary, marry: p.endYear - p.birthYear, spend: 0, car: p.car === "none" ? 0 : p.carPrice, ret: Math.round(p.isaR * 1000) / 10 });
  const wPar = (p, w, b) => ({ ...(w.gap !== b.gap ? { gap: w.gap } : {}), salary: w.salary, endYear: Math.max(p.start[0] + 2, p.birthYear + w.marry), livingHome: Math.max(20, p.livingHome + w.spend), living: Math.max(30, p.living + w.spend), jobSpend: Math.max(20, p.jobSpend + w.spend), car: w.car === 0 ? "none" : p.car === "none" ? "later" : p.car, carPrice: w.car || p.carPrice, carUpkeep: (w.car || p.carPrice) <= 800 ? 15 : (w.car || p.carPrice) <= 1500 ? 20 : 25, isaR: w.ret / 100 });
  const PRE = [["취업이 6개월 늦으면", b => ({ gap: Math.min(36, b.gap + 6) })], ["연봉이 300만 원 낮으면", b => ({ salary: Math.max(2000, b.salary - 300) })], ["차를 안 사면", () => ({ car: 0 })], ["결혼을 1년 늦추면", b => ({ marry: Math.min(45, b.marry + 1) })], ["생활비를 20만 원 줄이면", () => ({ spend: -20 })], ["투자 수익이 0%면", () => ({ ret: 0 })]];
  function whatView() {
    const c = calc(S), b = wBase(c.p); if (!W) W = { ...b };
    scr.innerHTML = `<header class="top"><h1>만약에</h1><button class="btn sec sm" data-a="wreset">처음으로</button></header><div class="wout"><div id="wo" aria-live="polite"></div></div><div class="wrap"><div class="chips">${PRE.map((x, i) => `<button class="chip" data-a="pre:${i}" aria-pressed="${wOn === i}">${x[0]}</button>`).join("")}</div>
      ${WI.map(([k, t, lo, hi, st, f]) => `<label class="sl" for="w-${k}"><span><b>${t}</b><em id="wv-${k}"></em></span><input type="range" id="w-${k}" data-w="${k}" min="${lo}" max="${hi}" step="${st}" value="${W[k]}"><small>${k === "spend" ? "계획한 생활비에서 더하거나 빼요" : `지금은 ${f(b[k])}`}</small></label>`).join("")}
      <button class="btn" data-a="wapply" style="margin:14px 0 28px">이 조건을 내 계획에 넣기</button></div>`;
    whatSync();
  }
  function whatSync() {
    const c = calc(S), q = withP(c, wPar(c.p, W, wBase(c.p))), d = Math.round(q.fund - c.r.fund), t = Math.round(q.fund - q.target);
    $("wo").innerHTML = `<p class="mut">이렇게 되면 결혼할 때</p><p class="v">${won(q.fund)}</p><p style="margin-top:6px"><span class="pill ${d < 0 ? "bad" : ""}">${d === 0 ? "지금 계획과 같아요" : `지금보다 ${diffWon(d)}`}</span> <span class="mut" style="font-size:15px;margin-left:6px">${t >= 0 ? "목표를 넘어요" : `목표까지 ${won(-t)} 부족해요`}</span></p>`;
    WI.forEach(([k, , lo, hi, , f]) => { $("wv-" + k).textContent = f(W[k]); const e = $("w-" + k); e.style.setProperty("--p", `${(W[k] - lo) / (hi - lo) * 100}%`); e.setAttribute("aria-valuetext", f(W[k])); });
  }

  /* ---------- 혜택 ---------- */
  let bSt = "ok", bCat = "전체";
  const STN = { ok: "받을 수 있어요", mid: "확인해 봐요", no: "지금은 어려워요" };
  function beneView() {
    const B = benefits(calc(S), S), n = k => B.filter(b => b.st === k).length, L = B.filter(b => b.st === bSt), cats = ["전체", ...new Set(L.map(b => b.cat))]; if (!cats.includes(bCat)) bCat = "전체";
    const V = L.filter(b => bCat === "전체" || b.cat === bCat);
    scr.innerHTML = `<header class="top"><h1>혜택</h1></header><div class="wrap"><div class="cnt"><b>지금 받을 수 있는<br>혜택이 ${n("ok")}개 있어요</b><span class="mut">답한 조건으로 고른 거예요. 실제 자격은 기관이 심사해요.</span></div>
      <div class="seg" role="group" aria-label="자격">${Object.keys(STN).map(k => `<button data-a="bst:${k}" aria-pressed="${k === bSt}">${{ ok: "지금 가능", mid: "확인 필요", no: "아직" }[k]} ${n(k)}</button>`).join("")}</div>
      <div class="chips">${cats.map(k => `<button class="chip" data-a="bcat:${k}" aria-pressed="${k === bCat}">${k}</button>`).join("")}</div><div class="bene ${bSt === "no" ? "off" : ""}">${V.map(b => row("bene:" + b.id, IC[BCAT[b.cat]], b.name, b.amt)).join("")}</div><div style="height:28px"></div></div>`;
  }
  function beneSheet(id) {
    const b = benefits(calc(S), S).find(x => x.id === id); if (!b) return;
    const has = S.mine.some(m => m.t === `${b.name} 신청하기`);
    openSheet(`<div style="display:flex;gap:14px;align-items:center"><i class="bi">${IC[BCAT[b.cat]]}</i><span class="pill" ${b.st === "ok" ? "" : `style="background:var(--soft);color:var(--ink)"`}>${STN[b.st]}</span></div><h2>${b.name}</h2><p style="font-size:19px;font-weight:600;margin-top:-8px" class="good">${b.amt}</p><p>${b.why}</p><dl class="kv"><div><dt>신청하는 곳</dt><dd>${b.where}</dd></div></dl><a class="btn" style="text-decoration:none" href="${b.url}" target="_blank" rel="noopener">공식 사이트 열기</a>${b.st !== "no" ? `<button class="btn sec" data-a="benetodo:${b.id}" ${has ? "disabled" : ""}>${has ? "할 일에 넣었어요" : "할 일에 넣기"}</button>` : ""}`);
  }

  /* ---------- 할 일 ---------- */
  const todoBtn = (x, when) => `<button class="row todo" data-a="tick:${x.id}" aria-pressed="${x.done}"><i class="tk">${IC.tick}</i><span><b>${esc(x.t)}</b>${when ? `<small>${x.ym[0]}년 ${x.ym[1]}월</small>` : x.d ? `<small>${x.d}</small>` : ""}</span></button>`;
  let tSt = "todo";
  function todoView() {
    const T = todos(calc(S), S), done = T.filter(x => x.done), L = tSt === "done" ? done : T.filter(x => !x.done), [Y, M] = ymNow(), k0 = Y * 12 + M, G = new Map();
    L.forEach(x => { const g = tSt === "done" ? "끝낸 일" : x.key < k0 ? "지난달까지" : x.key === k0 ? "이번 달" : `${x.ym[0]}년 ${x.ym[1]}월`; if (!G.has(g)) G.set(g, []); G.get(g).push(x); });
    scr.innerHTML = `<header class="top"><h1>할 일</h1><button class="btn sec sm" data-a="copytodo">복사하기</button></header><div class="wrap"><div class="meter" role="img" aria-label="${T.length}개 중 ${done.length}개 끝냄" style="margin-top:4px"><i style="width:${T.length ? done.length / T.length * 100 : 0}%"></i></div><div><span>${T.length}개 중 ${done.length}개 끝냈어요</span></div>
      <div class="seg" style="margin-top:14px"><button data-a="tst:todo" aria-pressed="${tSt === "todo"}">할 일 ${T.length - done.length}</button><button data-a="tst:done" aria-pressed="${tSt === "done"}">끝낸 일 ${done.length}</button></div>
      ${[...G].map(([g, xs]) => `<section class="tgrp"><h3>${g}</h3>${xs.map(x => `<div class="trow">${todoBtn(x)}${x.mine ? `<button class="ib" data-a="deltodo:${x.id}" aria-label="지우기">${IC.trash}</button>` : ""}</div>`).join("")}</section>`).join("") || `<div class="empty"><svg viewBox="0 0 126 92" aria-hidden="true">${turtle("army")}</svg>${tSt === "done" ? "아직 끝낸 일이 없어요.<br>하나씩 체크해 보세요." : "할 일을 모두 끝냈어요."}</div>`}<div style="height:12px"></div></div>
      <div class="fab"><button class="btn" data-a="newtodo">${IC.plus}할 일 추가</button></div>`;
  }
  let NT = null;
  function ymStep(lab) { return `<div style="display:flex;align-items:center;justify-content:space-between;background:var(--soft);border-radius:14px;padding:4px"><button class="ib" data-a="ym:-1" aria-label="앞 달">${IC.back}</button><b id="yml">${lab}</b><button class="ib" data-a="ym:1" aria-label="다음 달">${IC.chev}</button></div>`; }
  const ymMove = (ym, d) => { const x = new Date(ym[0], ym[1] - 1 + d, 1); return [x.getFullYear(), x.getMonth() + 1]; };
  function newTodo() { NT = { kind: "todo", ym: ymNow() }; openSheet(`<h2>할 일 추가</h2><div class="ni tx"><input id="nt" type="text" maxlength="40" placeholder="예: 토익 접수하기" autocomplete="off" aria-label="할 일"></div>${ymStep(`${NT.ym[0]}년 ${NT.ym[1]}월`)}<button class="btn" data-a="addtodo">추가하기</button>`, () => $("nt").focus()); }

  /* ---------- 통장 기록 ---------- */
  function logSheet(k) {
    NT = { kind: "log", ym: k ? k.split("-").map(Number) : ymNow() };
    const c = calc(S), v = S.logs[ymK(NT.ym)];
    openSheet(`<h2>지금 가진 돈을 모두<br>더하면 얼마예요?</h2><p class="mut" style="margin-top:-8px">예금, 적금, 주식을 더하고 전세 보증금은 빼 주세요.</p>${ymStep(`${NT.ym[0]}년 ${NT.ym[1]}월`)}<div class="ni"><input id="lg" type="text" inputmode="numeric" autocomplete="off" value="${v !== undefined ? fmt(v) : ""}" placeholder="0" aria-label="가진 돈"><em>만 원</em></div><p class="note" id="lgp"></p><button class="btn" data-a="savelog">기록하기</button>${v !== undefined ? `<button class="btn sec" data-a="dellog">이 달 기록 지우기</button>` : ""}`, () => {
      const g = $("lg"); logHint(c); g.addEventListener("input", () => { const n = g.value.replace(/\D/g, "").slice(0, 7); g.value = n ? Number(n).toLocaleString("ko-KR") : ""; }); g.addEventListener("keydown", e => { if (e.key === "Enter") A.savelog(); }); if (!k) g.focus(); });
  }
  const logHint = c => { $("lgp").textContent = `계획대로라면 이달엔 ${won(planAt(c, S, NT.ym))}이 있어야 해요.`; };
  function recordView() {
    const c = calc(S), K = Object.keys(S.logs).sort(), a = K.length ? K[0].split("-").map(Number) : ymNow(), z = K.length ? K[K.length - 1].split("-").map(Number) : a, n0 = (z[0] - a[0]) * 12 + z[1] - a[1] + 1, n = Math.max(6, n0 + 2), ymAt = i => ymMove(a, i);
    scr.innerHTML = `${topbar("통장 기록")}<div class="wrap">${K.length ? `<div class="lgd"><span><i style="background:var(--plan)"></i>계획</span><span><i style="background:var(--gold);width:10px;height:10px;border-radius:5px;vertical-align:-1px"></i>내 기록</span></div><div class="plot" id="rp" style="cursor:default"></div><div style="margin-top:10px">${K.slice().reverse().map(k => { const ym = k.split("-").map(Number), d = S.logs[k] - planAt(c, S, ym); return row("log:" + k, "", won(S.logs[k]), `${ym[0]}년 ${ym[1]}월`, `<b class="${d >= 0 ? "good" : "bad"}" style="font-size:15px">${Math.abs(d) < 1 ? "계획대로" : diffWon(d)}</b>`); }).join("")}</div>` : `<div class="empty"><svg viewBox="0 0 126 92" aria-hidden="true">${turtle("army")}</svg>아직 기록이 없어요.<br>한 달에 한 번, 가진 돈을 적어 보세요.</div>`}
      <button class="btn" data-a="log" style="margin:16px 0 28px">${ymNow()[1]}월 기록하기</button></div>`;
    if (K.length) chart($("rp"), { n, lines: [{ pts: seq(0, n - 1).map(i => planAt(c, S, ymAt(i))), c: "var(--plan)" }], dots: K.map(k => { const y = k.split("-").map(Number); return [(y[0] - a[0]) * 12 + y[1] - a[1], S.logs[k]]; }), year: i => { const y = ymAt(i); return i === 0 && y[1] !== 1 ? [y[0], 1] : y; } });
  }

  /* ---------- 재무 검진 ---------- */
  let hY = null;
  function healthView() {
    const c = calc(S), { r, n, p } = c, ys = [...new Set([p.start[0] + 1, r.empI < r.endI ? r.path[r.empI].y + 1 : 0, p.endYear])].filter(y => y > p.start[0] && y <= p.endYear); if (!ys.includes(hY)) hY = ys[Math.min(1, ys.length - 1)];
    const a = ratios(r, hY), b = ratios(n, hY), good = RATIO.filter(x => x[3](a[x[0]]) === true).length;
    const shock = [["취업이 6개월 더 늦어지면", { gap: p.gap + 6 }], ["첫 연봉이 300만 원 낮으면", { salary: p.salary - 300 }]], fix = [p.car !== "none" && ["차를 결혼 뒤로 미루세요", { car: "none" }], p.car === "later" && ["차 구입을 1년 더 늦추세요", { carDelay: p.carDelay + 12 }], ["결혼을 1년 늦춰 보세요", { endYear: p.endYear + 1 }]].filter(Boolean);
    const rule = shock.map(([t, o]) => { const q = withP(c, o); if (q.fund >= q.target) return [t, `그래도 목표를 지켜요. ${won(q.fund)}이 남아요.`]; const f = fix.map(([ft, fo]) => [ft, withP(c, { ...o, ...fo })]).find(x => x[1].fund >= x[1].target); return [t, f ? `${f[0]}. 결혼자금이 ${won(f[1].fund)}으로 돌아와요.` : `목표까지 ${won(q.target - q.fund)}이 모자라요. 목표 금액이나 시점을 다시 정해야 해요.`]; });
    scr.innerHTML = `${topbar("재무 검진")}<div class="wrap"><div class="cnt"><b>${hY}년 내 통장은<br>7개 중 ${good}개가 좋아요</b><span class="mut">한국FP학회 가계재무비율로 봤어요.</span></div><div class="seg">${ys.map(y => `<button data-a="hy:${y}" aria-pressed="${y === hY}">${y}년</button>`).join("")}</div>
      ${RATIO.map(([k, t, std, ok, f, mx, mk]) => { const v = ok(a[k]); return `<div class="hl"><div><span>${t}</span><span class="${v === false ? "bad" : ""}">${f(a[k])}</span></div><div class="gauge"><i class="${v === false ? "no" : ""}" style="width:${Math.max(1, Math.min(100, a[k] / mx * 100))}%"></i><em style="left:${mk / mx * 100}%"></em></div><small><span>${v === true ? "좋아요. " : v === false ? "살펴봐요. " : ""}${std}</span><span>습관대로면 ${f(b[k])}</span></small></div>`; }).join("")}
      <h2 style="font-size:19px;margin:28px 0 4px">계획이 틀어지면 이렇게</h2>${rule.map(x => `<div class="hl"><div>${x[0]}</div><p class="mut" style="font-size:15px;margin-top:4px">${x[1]}</p></div>`).join("")}<div style="height:28px"></div></div>`;
  }

  /* ---------- 내 정보 ---------- */
  function meView() {
    const g = new Map(); QS.filter(q => !(q.skip && q.skip(S))).forEach(q => { if (!g.has(q.ch)) g.set(q.ch, []); g.get(q.ch).push(q); });
    scr.innerHTML = `${topbar("내 정보")}<div class="blks" style="grid-template-columns:minmax(0,1fr);max-width:720px"><section class="blk" style="padding-top:6px"><p class="note">누르면 바로 고칠 수 있어요. 묻지 않은 것은 평균으로 넣어 뒀어요.</p></section>
      ${[...g].map(([ch, qs]) => `<section class="blk"><h2>${ch}</h2>${qs.map(q => `<button class="row" style="min-height:52px;padding:10px 0" data-a="edit:${q.k}"><span class="mut">${q.l}</span><b style="text-align:right;max-width:60%">${esc(answerText(q, S))}</b>${IC.chev.replace('"ic"', '"ic c"')}</button>`).join("")}</section>`).join("")}
      <section class="blk"><h2>화면 밝기</h2><div class="seg" role="group" aria-label="화면 밝기">${[["auto", "자동"], ["light", "밝게"], ["dark", "어둡게"]].map(([k, t]) => `<button data-a="look:${k}" aria-pressed="${k === (document.documentElement.dataset.look || "auto")}">${t}</button>`).join("")}</div><p class="mut" style="margin-top:8px;font-size:14px">자동은 휴대폰이 어두운 설정일 때만 어두워져요.</p></section><section class="blk"><h2>앱</h2>${row("go:basis", IC.book, "계산 기준과 이용안내", "제도와 숫자의 출처")}${row("backup", IC.save, "백업하고 옮기기", "다른 휴대폰에서도 이어서 쓰기")}<claude-share hidden><button class="row"><i class="bi">${IC.gift}</i><span><b>친구에게 보내기</b><small>내 답은 함께 가지 않아요</small></span></button></claude-share>${row("resetask", IC.trash, "처음부터 다시 하기", "답과 기록을 모두 지워요")}</section></div>`;
  }
  function basisView() {
    scr.innerHTML = `${topbar("계산 기준")}<div class="wrap"><p class="mut">2026년 12월에 확인한 제도예요. 제도는 바뀔 수 있으니 가입하기 전에 기관 공지를 꼭 확인하세요.</p><dl style="margin-top:8px">${BASIS.map(b => `<div class="hl"><dt style="font-weight:600">${b[0]}</dt><dd class="mut" style="font-size:15px;margin-top:3px">${b[1]}</dd></div>`).join("")}</dl>
      <h2 style="font-size:19px;margin:28px 0 8px">알아 두세요</h2><p>금융상품을 팔거나 특정 은행, 종목을 추천하지 않아요. 수익률을 보장하지 않고, 세금 신고를 대신하지 않아요.</p><p style="margin-top:10px">내가 넣은 답과 기록은 이 기기에만 저장되고 서버로 보내지 않아요. 브라우저 기록을 지우면 함께 사라지니 가끔 백업해 두세요.</p>
      <button class="btn sec" data-a="copyprompt" style="margin:20px 0 28px">계산 내용 복사해서 검산 맡기기</button></div>`;
  }
  const promptText = () => { const { p, r } = calc(S); return `아래는 전역자 재무설계 계산 결과입니다. 숫자와 제도가 맞는지 공식 출처를 찾아 확인하고, 틀린 부분은 근거 링크와 함께 알려 주세요.

- 전역: ${r.lab(0)}, 장병내일준비적금 월 ${p.savMonthly}만 원 × ${p.serviceMonths}개월, 정부 매칭 100%, 만기 약 ${fmt(r.seed)}만 원
- 청년미래적금: ${p.yfs ? "월 50만 원 × 36개월, 기여금 6%, 만기 약 2,082만 원" : "가입 안 함"}
- 취업 후 상환 학자금 ${fmt(p.icl0)}만 원, 연 1.7%, 상환기준소득 3,037만 원 초과분 20%
- 남은 학기 ${p.semesters}, 학기당 자부담 ${fmt(p.tuitionNet)}만 원
- 졸업 ${p.gap}개월 뒤 취업(${r.emp}), 첫 연봉 ${fmt(p.salary)}만 원, 연 ${(p.raise * 100).toFixed(1)}% 인상
- 독립: ${HOUSE[p.house]}, ${r.move || "결혼 전 독립 없음"}
- ISA 기대수익률 연 ${(p.isaR * 100).toFixed(1)}%, 물가 연 2%
- 결과: ${p.endYear}년 12월 결혼자금 약 ${fmt(r.fund)}만 원, 목표 ${fmt(r.target)}만 원`; };
  const enc = s => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(s)))), dec = t => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.trim()), c => c.charCodeAt(0))));
  const copy = (t, ok) => navigator.clipboard.writeText(t).then(() => toast(ok), () => openSheet(`<h2>길게 눌러 복사하세요</h2><textarea readonly>${esc(t)}</textarea><button class="btn sec" data-a="closesheet">닫기</button>`));

  /* ---------- 누르면 하는 일 ---------- */
  const A = {
    go: k => go(k), back: () => { if (depth > 0) history.back(); else go("home"); }, closesheet: () => sheet.close(),
    start: a => { const d = a === "resume" && read(KEY_OB); OB = d ? { s: { ...clean(d.s) }, i: d.i } : { s: clean({ ...DEF }), i: 0 }; if (route() !== "start") go("start"); else askView(); },
    sample: () => { S = sampleState(); save(); go("home"); },
    obback: () => { if (OB.i === 0) { OB = null; render("pop"); } else { OB.i--; askView(true); } },
    qdone: () => QC.done(),
    pick: i => { const o = QC.q.opts[i]; setV(o.v); if (OB) { const q = QC.q; setTimeout(() => { if (OB && QC.q === q) QC.done(); }, 280); } },
    chip: v => setV(Number(v)), step: d => { const { q, s } = QC, v = s[q.k], n = Number(d) > 0 ? Math.floor(v / q.step + 1 + 1e-9) * q.step : Math.ceil(v / q.step - 1 - 1e-9) * q.step; setV(Math.min(q.max, Math.max(q.min, Math.round(n * 10) / 10))); },
    stnext: () => { const s = $("stp"), i = Math.round(s.scrollLeft / s.clientWidth); if (i >= 2) go("home"); else s.scrollTo({ left: (i + 1) * s.clientWidth, behavior: calm ? "auto" : "smooth" }); },
    node: k => nodeSheet(Number(k)), edit: k => editQ(k), goal: goalSheet,
    goalset: () => { const v = Number($("gi").value.replace(/\D/g, "")), b = Math.round(calc(S).r.baseTarget); S.goal = v && v !== b ? Math.max(500, v) : 0; save(); sheet.close(); render("keep"); toast(`목표를 ${won(S.goal || b)}으로 정했어요`); },
    goalauto: () => { S.goal = 0; save(); sheet.close(); render("keep"); toast("자동 계산으로 되돌렸어요"); },
    wreset: () => { W = null; wOn = -1; whatView(); }, pre: i => { const b = wBase(calc(S).p); wOn = Number(i); W = { ...b, ...PRE[i][1](b) }; const x = scr.querySelector(".chips").scrollLeft; whatView(); scr.querySelector(".chips").scrollLeft = x; },
    wapply: () => { const b = wBase(calc(S).p); if (W.gap !== b.gap) S.gap = W.gap; S.salary = W.salary; if (W.marry !== b.marry) S.marryAge = W.marry; ["livingHome", "living", "jobSpend"].forEach(k => { S[k] = Math.max(20, S[k] + W.spend); }); if (W.car === 0) S.car = "none"; else { if (S.car === "none") S.car = "later"; S.carPrice = Math.max(200, W.car); } if (W.ret !== b.ret) { S.isaR = W.ret; S.inv = INV[W.ret] ? String(W.ret) : "custom"; } W = null; wOn = -1; save(); go("home"); toast("내 계획에 넣었어요"); },
    bst: k => { bSt = k; beneView(); }, bcat: k => { bCat = k; const x = scr.querySelector(".chips").scrollLeft; beneView(); scr.querySelector(".chips").scrollLeft = x; }, bene: beneSheet,
    benetodo: id => { const b = benefits(calc(S), S).find(x => x.id === id); S.mine.push({ id: "m" + Date.now(), ym: ymNow(), t: `${b.name} 신청하기` }); save(); sheet.close(); render("keep"); toast("할 일에 넣었어요"); },
    tick: id => { if (S.todo[id]) delete S.todo[id]; else S.todo[id] = true; save(); const on = !!S.todo[id]; document.querySelectorAll(`[data-a="tick:${id}"]`).forEach(b => b.setAttribute("aria-pressed", on)); clearTimeout(A.t); A.t = setTimeout(() => { if (["todo", "home"].includes(route())) render("keep"); }, 700); },
    tst: k => { tSt = k; todoView(); }, newtodo: newTodo,
    addtodo: () => { const t = $("nt").value.trim(); if (!t) { $("nt").focus(); return; } S.mine.push({ id: "m" + Date.now(), ym: NT.ym, t }); save(); sheet.close(); tSt = "todo"; render("keep"); toast("추가했어요"); },
    deltodo: id => { const x = S.mine.find(m => m.id === id); S.mine = S.mine.filter(m => m.id !== id); delete S.todo[id]; save(); render("keep"); toast(`'${x.t}'을(를) 지웠어요`); },
    copytodo: () => copy(todos(calc(S), S).filter(x => !x.done).map(x => `[${x.ym[0]}.${pad2(x.ym[1])}] ${x.t}`).join("\n"), "할 일을 복사했어요"),
    ym: d => { NT.ym = ymMove(NT.ym, Number(d)); $("yml").textContent = `${NT.ym[0]}년 ${NT.ym[1]}월`; if (NT.kind === "log") { const v = S.logs[ymK(NT.ym)]; if (v !== undefined) $("lg").value = fmt(v); logHint(calc(S)); } },
    log: k => logSheet(k), savelog: () => { const t = $("lg").value.replace(/\D/g, ""); if (t === "") { $("lg").focus(); return; } S.logs[ymK(NT.ym)] = Number(t); save(); sheet.close(); render("keep"); toast(`${NT.ym[1]}월 통장을 기록했어요`); },
    dellog: () => { delete S.logs[ymK(NT.ym)]; save(); sheet.close(); render("keep"); toast("기록을 지웠어요"); },
    hy: y => { hY = Number(y); healthView(); }, copyprompt: () => copy(promptText(), "복사했어요. AI에 붙여 넣어 보세요"),
    look: k => { document.documentElement.dataset.look = k; try { localStorage.setItem("jeonyeok-turtle-look", k); } catch { } document.querySelectorAll("[data-a^='look:']").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === "look:" + k)); },
    backup: () => openSheet(`<h2>백업하고 옮기기</h2><p class="mut" style="margin-top:-8px">코드를 복사해 두었다가 다른 휴대폰의 이 화면에 붙여 넣으면 그대로 이어져요.</p><button class="btn" data-a="copybackup">내 코드 복사하기</button><label for="bk">가져올 코드</label><textarea id="bk" placeholder="여기에 붙여 넣으세요"></textarea><p id="bkm" class="note bad" role="alert"></p><button class="btn sec" data-a="restore">이 코드로 바꾸기</button>`),
    copybackup: () => copy(enc(S), "코드를 복사했어요"),
    restore: () => { try { const o = dec($("bk").value); if (!o || !o.discharge) throw 0; S = { ...clean(o), onboarded: true }; save(); sheet.close(); go("home"); toast("그대로 가져왔어요"); } catch { $("bkm").textContent = "코드가 맞지 않아요. 처음부터 끝까지 복사했는지 확인해 주세요."; } },
    resetask: () => openSheet(`<h2>처음부터 다시 할까요?</h2><p>답과 할 일, 통장 기록이 모두 지워지고 되돌릴 수 없어요.</p><button class="btn" style="background:#c9372a" data-a="reset">모두 지우고 다시 하기</button><button class="btn sec" data-a="closesheet">그대로 두기</button>`),
    reset: () => { S = clean(null); save(); write(KEY_OB, null); OB = null; W = null; flowI = null; sheet.close(); go("start"); },
  };
  document.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (!b || b.disabled) return; const [k, ...a] = b.dataset.a.split(":"); if (A[k]) A[k](a.length ? a.join(":") : undefined); });
  document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches?.("g[data-a]")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", { bubbles: true })); } });
  document.addEventListener("input", e => { const k = e.target.dataset?.w; if (k) { W[k] = Number(e.target.value); if (wOn >= 0) { wOn = -1; scr.querySelectorAll(".chip").forEach(b => b.setAttribute("aria-pressed", false)); } whatSync(); } });

  /* ---------- 화면 이동 ---------- */
  const TAB = [["home", "홈", "home"], ["flow", "흐름", "flow"], ["whatif", "만약에", "sliders"], ["benefits", "혜택", "gift"], ["todo", "할 일", "check"]];
  const VIEW = { home: homeView, flow: flowView, whatif: whatView, benefits: beneView, todo: todoView, me: meView, record: recordView, health: healthView, basis: basisView, story: storyView, start: () => OB ? askView() : introView() };
  const isTab = k => TAB.some(t => t[0] === k);
  let last = null, depth = 0, going = false, animT;
  const route = () => { const h = location.hash.slice(1); return !S.onboarded ? "start" : VIEW[h] ? h : "home"; };
  function go(k) { if (sheet.open) sheet.close(); if (location.hash.slice(1) === k) { render(); return; } going = true; location.hash = k; }
  function render(mode) {
    const k = route(), keep = mode === "keep", y = scr.scrollTop;
    const px = keep && $("pano") ? $("pano").scrollLeft : null;
    if (k !== "start") OB = null;
    VIEW[k]();
    tabs.hidden = !isTab(k); tabs.innerHTML = TAB.map(([id, t, ic]) => `<button data-a="go:${id}" ${id === k ? 'aria-current="page"' : ""}>${IC[ic]}${t}</button>`).join("");
    if (keep) { scr.scrollTop = y; if (px !== null && $("pano")) $("pano").scrollLeft = px; scr.className = ""; } else { scr.scrollTop = 0; scr.className = ""; void scr.offsetWidth; if (k !== "start" || !OB) scr.className = mode === "pop" ? "pop" : last === null || last === "start" || last === "story" || isTab(k) && isTab(last) || k === "story" || k === "start" ? "fade" : isTab(k) ? "pop" : "push"; clearTimeout(animT); animT = setTimeout(() => { scr.className = ""; }, 340); } // 화면이 가려져 효과가 멈춰도 흐린 채로 남지 않게 끝낸다
    last = k;
  }
  addEventListener("hashchange", () => { depth = going ? depth + 1 : Math.max(0, depth - 1); going = false; if (sheet.open) sheet.close(); render(); });
  // 날이 바뀐 채로 열려 있으면 디데이를 새로 그린다
  let dayK = ymd(new Date()); document.addEventListener("visibilitychange", () => { if (!document.hidden && ymd(new Date()) !== dayK) { dayK = ymd(new Date()); if (!sheet.open && !OB) render("keep"); } });

  const hot = window.claude?.hot;
  const boot = d => { if (d && d.S) S = clean(d.S); if (d && d.OB) OB = { s: clean(d.OB.s), i: d.OB.i | 0 }; render(); if (!canSave) toast("이 브라우저에서는 저장이 안 돼요"); };
  hot?.snapshot?.(() => ({ S, OB }));
  if (hot?.ready) hot.ready(boot); else boot(hot?.data);
}
