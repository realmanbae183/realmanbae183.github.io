// 그림: 거북이, 토끼, 건물, 여정 길. 색은 app.css의 변수로 낮과 밤이 바뀐다. 빛은 왼쪽 위에서 온다.

const icon = (d, extra = "") => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}${extra}</svg>`;
const IC = {
  home: icon(`<path d="M4 11l8-6.5L20 11v8.5h-5.5V14h-5v5.5H4z"/>`),
  flow: icon(`<path d="M4 18.5l5-6 4 3.5 7-9"/><path d="M15.5 7H20v4.5"/>`),
  sliders: icon(`<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>`),
  gift: icon(`<path d="M4.5 11.5h15v8h-15zM3.5 8h17v3.500h-17zM12 8v11.500M12 8C9 8 7.500 6.800 7.800 5.200 8.100 3.700 11 3.800 12 8c1-4.200 3.900-4.300 4.200-2.800C16.500 6.800 15 8 12 8z"/>`),
  check: icon(`<rect x="4" y="4.500" width="16" height="15.500" rx="3"/><path d="M8.500 12.300l2.500 2.500 4.700-5"/>`),
  gear: icon(`<path d="M4 7h16M4 12h16M4 17h10"/>`),
  back: icon(`<path d="M14.500 5L8 12l6.500 7"/>`),
  chev: icon(`<path d="M9.500 6l6 6-6 6"/>`),
  close: icon(`<path d="M6 6l12 12M18 6L6 18"/>`),
  plus: icon(`<path d="M12 5v14M5 12h14"/>`),
  tick: icon(`<path d="M6 12.500l4 4 8-9"/>`),
  helmet: icon(`<path d="M3.500 15.500a8.500 8 0 0 1 17 0z"/><path d="M2.500 15.500h19M12 7.500V11"/>`),
  anchor: icon(`<circle cx="12" cy="5" r="2"/><path d="M12 7v13M8 10.500h8M4.500 13.500c.5 4 3.500 6.500 7.500 6.500s7-2.500 7.500-6.500"/>`),
  ship: icon(`<path d="M3.500 14h17l-2.500 5.500H6zM7 14V9.500h7V14M10.500 9.500V5l5 4.500"/>`),
  plane: icon(`<path d="M12 3c1.200 0 1.700 1.500 1.700 3v3.500l6.800 4v2l-6.800-1.800v3.800l2 1.500v1.500L12 19.500l-3.700 1V19l2-1.500v-3.800L3.500 15.500v-2l6.800-4V6c0-1.500.5-3 1.700-3z"/>`),
  person: icon(`<circle cx="12" cy="8" r="3.500"/><path d="M5 20c.5-4 3.500-6 7-6s6.500 2 7 6"/>`),
  wallet: icon(`<rect x="3.500" y="6" width="17" height="13.500" rx="3"/><path d="M3.500 10h17M15.500 14.500h2"/>`),
  cap: icon(`<path d="M2.500 9.500L12 5l9.500 4.500L12 14z"/><path d="M6.500 11.700V16c3 2.300 8 2.300 11 0v-4.300M21.500 9.500V15"/>`),
  bag: icon(`<rect x="3.500" y="7.500" width="17" height="12" rx="2.500"/><path d="M9 7.500V5h6v2.500M3.500 12.500h17"/>`),
  house: icon(`<path d="M4 11l8-6.500L20 11v8.500H4z"/><path d="M10 19.500V14h4v5.500"/>`),
  bus: icon(`<rect x="5" y="4" width="14" height="14" rx="3"/><path d="M5 11.500h14M8 18v2M16 18v2M8.500 14.800h.1M15.500 14.800h.1"/>`),
  receipt: icon(`<path d="M6 3.500h12v17l-3-2-3 2-3-2-3 2z"/><path d="M9.500 8.500h5M9.500 12h5"/>`),
  ring: icon(`<circle cx="9" cy="14" r="5.500"/><circle cx="15" cy="14" r="5.500"/>`),
  car: icon(`<path d="M3.500 16v-3.500l2.300-5h12.400l2.300 5V16z"/><path d="M3.500 12.500h17"/><circle cx="7.500" cy="16.500" r="1.800"/><circle cx="16.500" cy="16.500" r="1.800"/>`),
  save: icon(`<path d="M5 20V10M10 20V6M15 20v-8M20 20V4"/>`),
  pencil: icon(`<path d="M5 19l1-4L16 5l3 3L9 18z"/>`),
  trash: icon(`<path d="M5 7h14M9.500 7V4.500h5V7M7 7l.8 12.500h8.400L17 7"/>`),
  pulse: icon(`<path d="M3 12.500h4l2.500-6 4.500 11 2.500-5H21"/>`),
  book: icon(`<path d="M5 4.500h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 12.500h6"/>`),
};

// 거북이 (오른쪽을 보고 걷는다). hat: army | cap | tie | wed
function turtle(hat) {
  const hats = {
    army: `<path d="M85 29C84 15 96 11 103 12c9 1 13 8 12 17z" fill="#55662f"/><path d="M85 29C84.500 22 87 17.500 91 14.500c-1 6 1 10 3 14.500z" fill="#6f8340"/><path d="M84 28.500h37c2 0 2.500 4-1 4H86c-3 0-3.500-4-2-4z" fill="#3c4a20"/><circle cx="104" cy="21" r="2.600" fill="#f2b33a"/>`,
    cap: `<path d="M90 24h24v7H90z" fill="#24324a"/><path d="M80 21l22-9 22 9-22 9z" fill="#31456a"/><path d="M80 21l22-9 8 3.300L88 24.300z" fill="#4a628f"/><path d="M121 22v9" stroke="#f2b33a" stroke-width="2"/><circle cx="121" cy="32" r="2.200" fill="#f2b33a"/>`,
    tie: `<path d="M89 57l8-1-2.500 5 4 9-5 6-5-6 2.500-8z" fill="#cf3a2d"/><path d="M89 57l8-1-2.500 5-3 .5z" fill="#a82a20"/>`,
    wed: `<path d="M91 14h21v15H91z" fill="#2a3140"/><path d="M91 23h21v3.500H91z" fill="#f2b33a"/><path d="M85 28.500h33v3.500H85z" fill="#2a3140"/><path d="M93 59l-8-5v10zM93 59l8-5v10z" fill="#2a3140"/><circle cx="93" cy="59" r="2.200" fill="#f2b33a"/>`,
  };
  return `<g class="tt"><ellipse cx="56" cy="87" rx="48" ry="3.500" fill="#12251a" opacity=".18"/>
    <path d="M13 66C6 67 2 71 1 76c6 1 12-1 16-5z" fill="#8fbf6a"/>
    <rect class="lg b" x="26" y="66" width="14" height="19" rx="6.500" fill="#7dab5b"/><rect class="lg a" x="76" y="66" width="14" height="19" rx="6.500" fill="#7dab5b"/>
    <path d="M78 68c9 0 12-8 12-18l1-10 17 6c0 14-7 25-24 28z" fill="#9ccc76"/><path d="M80 73c12-2 20-9 24-20l3 0c-2 12-9 19-23 21z" fill="#7dab5b"/>
    <circle cx="101" cy="39" r="16.500" fill="#a8d684"/><path d="M89 51a16.500 16.500 0 0 0 28.500-10c-7 9-18 13-28.500 10z" fill="#8fbf6a"/>
    <circle cx="106.500" cy="36.500" r="2.900" fill="#1c2a1e"/><circle cx="107.500" cy="35.500" r="1" fill="#fff"/><ellipse cx="101" cy="45" rx="3.800" ry="2.200" fill="#f39a8b" opacity=".75"/><path d="M108 45.500c2.200 1.700 4.700 1.400 6.300-.4" fill="none" stroke="#1c2a1e" stroke-width="1.700" stroke-linecap="round"/>
    <path d="M10 68C9 33 32 16 54 16s43 19 42 52z" fill="#5f8f3f"/>
    <path d="M10 68c-.2-7 .6-13 2.200-18.500C28 60 72 62 95.500 54c.5 4.500.7 9 .5 14z" fill="#4b7631"/>
    <path d="M42 24h23l10 17-21 12-22-12zM32 42L20 49M75 41l13 6M54 53v14M42 24l-6-4M65 24l6-3" fill="#78a950" stroke="#8fbf62" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M17 46C22 30 36 21 50 20" fill="none" stroke="#b7dc8f" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <rect x="5" y="64" width="96" height="9" rx="4.500" fill="#3b5f28"/><rect x="5" y="64" width="96" height="4" rx="2" fill="#4f7a36"/>
    <rect class="lg a" x="17" y="69" width="15" height="18" rx="7" fill="#a8d684"/><rect class="lg b" x="66" y="69" width="15" height="18" rx="7" fill="#a8d684"/>
    ${hats[hat] || ""}</g>`;
}

const rabbit = `<g><ellipse cx="36" cy="99" rx="34" ry="3" fill="#12251a" opacity=".16"/><path d="M30 20C22 4 24-10 30-10s8 14 6 30zM42 20c-2-16 2-30 8-28s4 16-3 29z" fill="#fff"/><path d="M31 12c-3-8-2-16 0-16s2 9 2 16zM44 12c0-7 2-14 4.500-13s1 7-1.500 13z" fill="#ffc3cf"/>
  <path d="M22 26C30 8 48 8 55 27l10 62c-8 6-14 0-20 4S14 92 8 91z" fill="#fff" opacity=".55"/><path d="M27 52h20l12 42c-14 6-32 6-46 0z" fill="#fff"/><path d="M41 52h6l12 42c-5 2-10 3-15 3.500z" fill="#e7ebf4"/>
  <circle cx="37" cy="35" r="17" fill="#fff"/><path d="M24 46a17 17 0 0 0 30-10c-7 9-19 13-30 10z" fill="#e7ebf4"/><circle cx="29" cy="34" r="2.600" fill="#2a2f3a"/><circle cx="41" cy="34" r="2.600" fill="#2a2f3a"/><ellipse cx="25" cy="40" rx="3.500" ry="2.200" fill="#ffb3c1"/><ellipse cx="46" cy="40" rx="3.500" ry="2.200" fill="#ffb3c1"/><path d="M32.500 41q2.500 2.500 5 0" fill="none" stroke="#2a2f3a" stroke-width="1.600" stroke-linecap="round"/>
  <path d="M23 24q6-8 14-6 8-3 14 5" fill="none" stroke="#f2b33a" stroke-width="3" stroke-linecap="round"/><circle cx="21" cy="66" r="6" fill="#ff8fa6"/><circle cx="14" cy="63" r="5" fill="#ffd36a"/><circle cx="17" cy="71" r="5" fill="#fff" stroke="#ffc3cf"/><path d="M18 76l-3 10M21 76l1 10" stroke="#5f8f3f" stroke-width="2.200" stroke-linecap="round"/></g>`;

// 건물은 바닥이 y=0, 가운데가 x=0
const windows = (x, y, cols, rows, dx, dy, w, h) => Array.from({ length: cols * rows }, (_, i) => `<rect x="${x + (i % cols) * dx}" y="${y + Math.floor(i / cols) * dy}" width="${w}" height="${h}" rx="1" class="win"/>`).join("");
const BUILD = {
  army: `<path d="M-62 0v-44h112V0z" fill="#8c9668"/><path d="M50 0v-44l12 8V0z" fill="#697248"/><path d="M-68-42l10-16h104l20 16z" fill="#566036"/>${windows(-54, -34, 5, 1, 21, 0, 12, 12)}<path d="M-12 0v-20h15V0z" fill="#4b5530"/><path d="M78 0v-92" stroke="#c9cfc4" stroke-width="3"/><path d="M79-91c12-5 20 5 34 0v21c-14 5-22-5-34 0z" fill="#fff"/><path d="M90-81a6 6 0 0 1 12 0c-3-3-5-1-6 0s-3 3-6 0z" fill="#d8403a"/><path d="M90-81a6 6 0 0 0 12 0c-3-3-5-1-6 0s-3 3-6 0z" fill="#2b5fa8"/>`,
  school: `<path d="M-66 0v-50H66V0z" fill="#c9785a"/><path d="M30 0v-50h36V0z" fill="#ab5f45"/><path d="M-22 0v-66h44V0z" fill="#dd9270"/><path d="M-28-64L0-88l28 24z" fill="#7d3f2d"/><circle cy="-62" r="8" fill="#fff"/><path d="M0-66.500v4.500l3.500 2" stroke="#33413a" stroke-width="1.800" fill="none" stroke-linecap="round"/>${windows(-58, -40, 2, 2, 17, 18, 10, 11)}${windows(31, -40, 2, 2, 17, 18, 10, 11)}<path d="M-9 0v-24q9-9 18 0V0z" fill="#6b3a2a"/><path d="M-72-50H-24M24-50H72" stroke="#8e4d38" stroke-width="4"/>`,
  work: `<path d="M-58 0v-84h46V0z" fill="#7fa3b8"/><path d="M-20 0v-84h8V0z" fill="#5f8399"/><path d="M-8 0v-118h52V0z" fill="#93b9cd"/><path d="M34 0v-118l10 6V0z" fill="#6d95ab"/>${windows(-52, -76, 3, 5, 11, 14, 7, 8)}${windows(-1, -109, 4, 7, 9, 14, 6, 8)}<path d="M6 0v-10h16V0z" fill="#3d5c6d"/><path d="M52 0v-58h30V0z" fill="#a9c2b8"/>${windows(57, -50, 2, 3, 11, 15, 8, 8)}`,
  house: `<path d="M-40 0v-42h80V0z" fill="#f3e7cf"/><path d="M18 0v-42h22V0z" fill="#dccba9"/><path d="M20-52v-24h12v34z" fill="#a65a42"/><path d="M-52-38L0-80l52 42z" fill="#d2694c"/><path d="M0-80l52 42H34z" fill="#af4f36"/><path d="M-10 0v-26h18V0z" fill="#7a5a3a"/>${windows(-32, -30, 1, 1, 0, 0, 14, 13)}${windows(18, -30, 1, 1, 0, 0, 14, 13)}`,
  wed: `<path d="M-46 0v-60C-46-122 46-122 46-60V0" fill="none" stroke="#fff7e6" stroke-width="13" stroke-linecap="round"/><path d="M-41 0v-60C-41-114 41-114 41-60V0" fill="none" stroke="#e5cf9d" stroke-width="3"/>${[[-46, -40], [-45, -66], [-33, -89], [-13, -103], [11, -104], [32, -90], [45, -67], [46, -41]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9.500" fill="${["#ff9db0", "#fff", "#ffc3cf"][i % 3]}"/><circle cx="${x - 2}" cy="${y - 2}" r="3.200" fill="${["#ffc3cf", "#ffe3e9", "#fff"][i % 3]}"/>`).join("")}<path d="M-8-86q8-14 16 0l2 13h-20z" fill="#f2b33a"/><circle cy="-71" r="3.500" fill="#c98a1a"/>`,
};
const tree = (x, y, s, k) => `<g transform="translate(${x} ${y}) scale(${s})">${k % 2 ? `<path d="M-3 0v-16h6V0z" fill="#7a5a3a"/><circle cy="-30" r="17" class="lf"/><path d="M-12-20a17 17 0 0 0 29-10c-8 10-18 14-29 10z" class="lfd"/>` : `<path d="M-3 0v-10h6V0z" fill="#7a5a3a"/><path d="M0-58l17 26H9l13 24h-44l13-24h-8z" class="lf"/><path d="M0-58l17 26H9l13 24H4z" class="lfd"/>`}</g>`;
const cloud = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M10 24a12 12 0 0 1 4-23 17 17 0 0 1 32 3 11 11 0 0 1 4 20z" class="cl"/>`;
const hill = (W, y, amp, len, ph, bottom) => { let d = `M0 ${bottom}`; for (let x = 0; x <= W + 24; x += 24) d += `L${x} ${(y + Math.sin(x / len + ph) * amp + Math.sin(x / len * 2.3 + ph) * amp * .35).toFixed(1)}`; return d + `L${W + 24} ${bottom}z`; };

// 여정 길: nodes [{key,name,when,build,hat}] 와 거북이 위치(0 ~ nodes-1)를 받아 옆으로 긴 그림을 만든다.
function journeySVG(nodes, pos, minW, H) {
  const n = nodes.length, pad = 96, gap = Math.max(214, (minW - pad * 2) / (n - 1)), W = Math.round(pad * 2 + gap * (n - 1));
  const gy = H - 108, X = i => pad + i * gap, tx = X(Math.floor(pos)) + (pos % 1) * gap;
  const near = Math.floor(pos), hat = nodes[Math.min(n - 1, near)].hat;
  let trees = "";
  for (let i = 0; i < n - 1; i++) (nodes[i].mid ? [.12, .8] : [.40, .60, .76]).forEach((f, k) => { trees += tree(X(i) + gap * f + (k === 1 ? 8 : 0), gy + 2 - (k % 2) * 4, .62 + ((i * 3 + k) % 4) * .1, i + k); });
  const flags = nodes.map((d, i) => {
    const done = i <= pos, cx = X(i);
    return `<g class="nd" data-a="node:${i}" role="button" tabindex="0" aria-label="${d.name} ${d.when}"><rect x="${cx - 60}" y="${gy + 8}" width="120" height="78" fill="transparent"/><circle cx="${cx}" cy="${gy + 23}" r="7.500" class="${done ? "ndone" : "nnext"}"/>${done ? `<path d="M${cx - 3.500} ${gy + 23}l2.500 2.600 4.700-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` : ""}<text x="${cx}" y="${gy + 56}" class="nn">${d.name}</text><text x="${cx}" y="${gy + 74}" class="nw">${d.when}</text></g>`;
  }).join("");
  const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="group" aria-label="입대부터 결혼까지의 길">
    ${Array.from({ length: Math.ceil(W / 260) }, (_, i) => cloud(40 + i * 260, 12 + (i * 37) % 40, .7 + (i % 3) * .2)).join("")}
    <path d="${hill(W, gy - 62, 20, 120, 1, H)}" class="h1"/><path d="${hill(W, gy - 30, 13, 84, 3, H)}" class="h2"/>
    ${nodes.map((d, i) => d.build ? `<g transform="translate(${X(i) + (d.mid ? gap * .45 : d.build === "wed" ? 0 : 6)} ${gy + 2})">${BUILD[d.build]}</g>` : "").join("")}
    ${trees}<path d="M0 ${gy}h${W}v${H - gy}H0z" class="gd"/><path d="M0 ${gy + 10}h${W}v26H0z" class="rd"/><path d="M0 ${gy + 10}h${W}v3H0z" class="rdl"/><path d="M0 ${gy + 23}h${tx}" class="trail"/>
    ${pos < n - 1 ? `<g transform="translate(${X(n - 1) + 6} ${gy - 48}) scale(.68)">${rabbit}</g>` : ""}
    ${flags}<g transform="translate(${tx - 50} ${gy - 46}) scale(.86)" class="walk">${turtle(hat)}</g></svg>`;
  return { svg, tx, W };
}

// 첫 화면 그림: 언덕 위 예식장까지 굽이진 길
const POSTER = `<svg viewBox="0 0 400 470" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <circle cx="86" cy="86" r="34" class="sun"/>${cloud(170, 44, 1.200)}${cloud(300, 96, .9)}${cloud(20, 140, .8)}
  <path d="M-10 250C50 190 110 214 170 190c60-24 120-60 240 10v280H-10z" class="h1"/>
  <path d="M-10 300c70-50 130-30 190-70 50-34 90-66 150-56 40 8 60 30 80 50v260H-10z" class="h2"/>
  <g transform="translate(296 186) scale(.62)">${BUILD.wed}</g><g transform="translate(286 144) scale(.42)">${rabbit}</g>
  <path d="M-10 356c80-40 170-34 240-60 70-24 120-20 180 0v190H-10z" class="gd"/>
  <path d="M34 480C96 414 336 404 296 340c-26-40-136-36-128-76 6-30 84-36 116-78h14c-22 50-86 58-86 80 0 26 126 24 150 74 30 64-96 86-132 140z" class="rd"/>
  <g transform="translate(118 282) scale(.6)">${BUILD.work}</g>${tree(176, 262, .55, 0)}${tree(236, 232, .45, 1)}${tree(356, 232, .55, 0)}
  <g transform="translate(330 330) scale(.62)">${BUILD.school}</g>${tree(388, 344, .8, 1)}
  <g transform="translate(66 366) scale(.7)">${BUILD.army}</g>${tree(8, 372, .9, 0)}${tree(376, 420, 1.100, 0)}${tree(346, 436, .85, 1)}
  <g transform="translate(116 352) scale(1.180)" class="walk">${turtle("army")}</g></svg>`;
