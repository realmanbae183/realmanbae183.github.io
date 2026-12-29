/* 물속 땅: 높낮이, 구역, 바위와 돌틈, 물풀 자리. 그림은 없고 자료만 만든다(그리기는 world.js).
   FT.land('sea' | 'river') → {h(x, z), zones, rocks, holes, weeds, bits(칸), ...}. 1칸 ≈ 0.55m */
(function (G) {
  'use strict';
  const FT = G.FT, { clamp, lerp, ss } = FT.u, { rng } = FT, { n2, n3 } = FT.mat;
  const PI = Math.PI, TAU = PI * 2, { sin, cos, abs, min, max, sqrt, pow, hypot, floor, atan2 } = Math;

  const ZONES = {
    sea: [
      { id: 'home', n: '좌대 아래', x: 0, z: 0, r: 13, say: '모래와 갯바위, 해초가 한자리에 모인 곳' },
      { id: 'sand', n: '모래밭', x: 8, z: -44, r: 26, say: '넙치와 가자미가 숨어 있는 물결 모래' },
      { id: 'reef', n: '갯바위 돌틈', x: -36, z: -15, r: 20, say: '우럭과 노래미가 드나드는 바위 틈' },
      { id: 'kelp', n: '감태숲', x: 38, z: -11, r: 20, say: '볼락 떼가 떠 있는 키 큰 해초 숲' },
      { id: 'sarg', n: '모자반숲', x: 55, z: 30, r: 17, say: '물 위까지 자란 모자반 기둥' },
      { id: 'grass', n: '잘피밭', x: 22, z: 48, r: 19, say: '어린 물고기가 숨는 바다 풀밭' },
      { id: 'tetra', n: '방파제 테트라포드', x: -31, z: 43, r: 21, say: '방파제 아래 콘크리트 숲' },
      { id: 'wreck', n: '가라앉은 배', x: -6, z: 84, r: 17, say: '물고기 집이 된 오래된 낚싯배' },
      { id: 'cubes', n: '인공어초', x: 66, z: -54, r: 16, say: '물고기 집으로 넣어 둔 콘크리트 상자' },
      { id: 'coral', n: '연산호 언덕', x: -66, z: -50, r: 19, say: '제주 바다처럼 알록달록한 산호' },
      { id: 'arch', n: '바위 아치', x: -78, z: 14, r: 17, say: '사이로 헤엄쳐 지나가는 큰 바위 문' },
      { id: 'deep', n: '깊은 골', x: 6, z: -101, r: 25, say: '대구와 아귀가 사는 어두운 골짜기' },
      { id: 'open', n: '먼바다', x: 97, z: 4, r: 24, say: '방어와 참치가 지나가는 파란 물길' }],
    river: [
      { id: 'home', n: '좌대 아래', x: 0, z: 0, r: 12, say: '자갈과 모래, 물풀이 만나는 자리' },
      { id: 'riffle', n: '자갈 여울', x: -5, z: -42, r: 21, say: '물살이 빠르고 얕은 자갈밭' },
      { id: 'pool', n: '바위 소', x: -31, z: -9, r: 18, say: '쏘가리와 꺽지가 사는 깊은 바위 웅덩이' },
      { id: 'weed', n: '수초밭', x: 27, z: -13, r: 18, say: '붕어와 배스가 숨는 물풀 숲' },
      { id: 'lotus', n: '연잎 아래', x: 35, z: 27, r: 18, say: '연잎 그늘이 드리운 잔잔한 물' },
      { id: 'log', n: '물에 잠긴 나무', x: -21, z: 29, r: 15, say: '가물치와 메기가 좋아하는 나무 밑' },
      { id: 'mud', n: '진흙 바닥', x: 6, z: 58, r: 19, say: '잉어가 뒤지고 미꾸라지가 파고드는 펄' },
      { id: 'bridge', n: '다리 밑', x: -9, z: 90, r: 15, say: '다리 기둥 그늘' },
      { id: 'fall', n: '폭포 아래', x: -6, z: -86, r: 16, say: '거품이 쏟아지는 차고 맑은 물' },
      { id: 'reed', n: '갈대 물가', x: 52, z: -2, r: 14, say: '갈대 줄기가 늘어선 얕은 가장자리' }],
  };
  const D = (x, z, q) => hypot(x - q.x, z - q.z), near = (x, z, q, a, b) => 1 - ss(q.r * a, q.r * b, D(x, z, q));

  function make(env) {
    const Z = ZONES[env], zo = {}; Z.forEach((q) => (zo[q.id] = q)); const sea = env === 'sea', L = { env, zones: Z, zone: zo, R: sea ? 122 : 100, ys: sea ? 12 : 6.4, rocks: [], holes: [], weeds: [], solids: [], cells: new Map() };
    const R = rng('land' + env);

    /* ── 높낮이 ── */
    const mid = (z) => 7 * sin(z / 41) - 3; // 강 가운데 줄기
    const base = sea ? (x, z) => {
      const d0 = hypot(x, z), far = hypot(x, z); let y = (n2(x / 31, z / 31, 1) * 1.5 + n2(x / 12, z / 12, 2) * .5) * lerp(.22, 1, ss(5, 26, d0)) + n2(x / 3.4, z / 3.4, 3) * .07;
      const re = near(x, z, zo.reef, .35, 1.15), ke = near(x, z, zo.kelp, .4, 1.2), sg = near(x, z, zo.sarg, .3, 1.2), gr = near(x, z, zo.grass, .4, 1.15), te = zo.tetra, co = near(x, z, zo.coral, .1, 1.15), ar = near(x, z, zo.arch, .3, 1.2), sa = near(x, z, zo.sand, .5, 1.1);
      y = lerp(y, y * .45, sa); y += re * (2 + 1.1 * n2(x / 7, z / 7, 5) + .3 * abs(n2(x / 2.2, z / 2.2, 6))) + ke * (1.2 + .5 * n2(x / 6, z / 6, 7)) + sg * 1.2 + gr * 1.1 + co * (3.4 + .8 * n2(x / 6, z / 6, 8)) + ar * (.6 + .5 * n2(x / 6, z / 6, 9));
      /* 방파제: 북서쪽으로 갈수록 수면까지 올라온다 */
      const u = ((x - te.x) * -.6 + (z - te.z) * .8), v = abs((x - te.x) * .8 + (z - te.z) * .6); y += ss(-9, 19, u) * 13.5 * (1 - ss(24, 38, v));
      const dp = zo.deep; y -= 10.5 * ss(-30, 22, (dp.z + 20 - z) * 1.05 - abs(x - dp.x) * .36) * (1 - .25 * n2(x / 15, z / 15, 11)); y -= 7 * ss(20, 72, x - 62 - .12 * abs(z)) ; y -= 9 * ss(96, 150, far); return y;
    } : (x, z) => {
      const m = mid(z), u = x - m, d0 = hypot(x, z); let y = (n2(x / 21, z / 21, 1) * .8 + n2(x / 8, z / 8, 2) * .25) * lerp(.3, 1, ss(4, 18, d0)) + n2(x / 2.6, z / 2.6, 3) * .05;
      y += near(x, z, zo.riffle, .35, 1.2) * 2.7 - near(x, z, zo.pool, .1, 1.1) * 3 - near(x, z, zo.fall, .1, 1) * 2.4 - near(x, z, zo.bridge, .2, 1.1) * .8 + near(x, z, zo.lotus, .4, 1.3) * 1.3 + near(x, z, zo.weed, .4, 1.3) * .5 + near(x, z, zo.reed, .2, 1.4) * 2.6;
      const e = abs(u) + n2(x / 13, z / 13, 21) * 5; y += 8.5 * pow(ss(44, 74, e), 1.2); y += 12 * ss(-94, -104, z + n2(x / 7, 1, 22) * 3); return y;
    };
    L.h = base;
    L.nrm = (x, z) => { const e = .22, a = base(x - e, z), b = base(x + e, z), c = base(x, z - e), d = base(x, z + e), nx = (a - b) / (2 * e), nz = (c - d) / (2 * e), l = 1 / sqrt(nx * nx + nz * nz + 1); return [nx * l, l, nz * l]; };
    /* 바닥 재질: [자갈·조개 부스러기, 펄·검은 흙, 물결 자국, 바위] */
    L.mat = sea ? (x, z) => {
      const re = max(near(x, z, zo.reef, .5, 1.25), near(x, z, zo.tetra, .5, 1.3) * .9, near(x, z, zo.coral, .4, 1.2), near(x, z, zo.arch, .4, 1.2) * .8), ke = max(near(x, z, zo.kelp, .4, 1.2), near(x, z, zo.sarg, .4, 1.2)), gr = near(x, z, zo.grass, .5, 1.2), dp = ss(-18, 8, zo.deep.z + 24 - z), q = n2(x / 5, z / 5, 31), w = n2(x / 14, z / 14, 32);
      return [clamp(re * .9 + ke * .62 + ss(.25, .75, q + w * .5) * .5, 0, 1), clamp(dp * .75 + gr * .4 + ke * .2, 0, 1), clamp(1 - re - ke * .8 - gr * .75 - dp * .4 + ss(-.5, .4, w) * .2 - .1, 0, 1), clamp(re * .55 + ke * .15, 0, 1)];
    } : (x, z) => {
      const ri = near(x, z, zo.riffle, .6, 1.5), po = near(x, z, zo.pool, .5, 1.3), mu = max(near(x, z, zo.mud, .5, 1.3), near(x, z, zo.lotus, .4, 1.3) * .9, near(x, z, zo.weed, .4, 1.2) * .55, near(x, z, zo.log, .4, 1.2) * .6, near(x, z, zo.reed, .4, 1.4) * .8), q = n2(x / 7, z / 7, 31), sd = ss(.05, .6, n2(x / 11 + 3, z / 11, 32) + .1) * (1 - ri);
      return [clamp(1.05 - mu * 1.15 - sd * .85 + q * .25 + ri * .5, 0, 1), clamp(mu + ss(.2, .9, q) * .15, 0, 1), clamp(sd * 1.1 - mu * .5, 0, 1), clamp(po * .4, 0, 1)];
    };
    L.cur = sea ? (x, z) => [.35, .12, .35] : (x, z) => { const s = .5 + 1.5 * near(x, z, zo.riffle, .5, 1.5) + 1 * near(x, z, zo.fall, .3, 1.2) - .32 * max(near(x, z, zo.lotus, .4, 1.2), near(x, z, zo.weed, .3, 1.1), near(x, z, zo.mud, .3, 1.1)); return [cos(z / 41) * .17, 1, s]; };

    /* ── 바위 ── k 모양(0~5 갯바위, 6~8 강돌, 9~10 넓적바위) */
    const rk = L.rocks, rock = (x, z, s, o) => {
      o = o || {}; const k = o.k == null ? (sea ? R() * 6 | 0 : (R() < .55 ? 6 + (R() * 3 | 0) : R() * 6 | 0)) : o.k, sx = s * (o.sx || lerp(.85, 1.2, R())), sy = s * (o.sy || lerp(.62, .95, R())), sz = s * (o.sz || lerp(.85, 1.15, R())), y0 = o.y == null ? base(x, z) : o.y, y = o.y == null ? y0 + sy * (o.up == null ? .34 : o.up) : o.y;
      const r = { k, x, y, z, sx, sy, sz, yaw: o.yaw == null ? R() * TAU : o.yaw, rx: o.rx == null ? (R() - .5) * .3 : o.rx, rz: o.rz || 0, sd: R() * 40, mo: o.mo == null ? lerp(.3, 1, R()) : o.mo, cr: o.cr == null ? R() : o.cr, to: o.to == null ? lerp(.75, 1.2, R()) : o.to, rad: max(sx, sz) * .82, soft: o.soft }; rk.push(r); return r;
    };
    /* 돌틈: 양옆에 바위, 뒤에 바위, 위에 넓적바위. yaw 쪽으로 입구가 난다 */
    const den = (x, z, s, yaw, o) => {
      o = o || {}; const dx = cos(yaw), dz = sin(yaw), px = -dz, pz = dx, g = base(x, z), w = 1.02 * s, k = sea ? null : 6 + (R() * 3 | 0);
      rock(x + px * w, z + pz * w, s * .82, { sx: .8, sz: 1.05, sy: 1, up: .3, k: k == null ? undefined : k, y: g + s * .3 }); rock(x - px * w, z - pz * w, s * .86, { sx: .82, sz: 1, sy: 1.02, k: k == null ? undefined : k, y: g + s * .28 }); rock(x - dx * 1.15 * s, z - dz * 1.15 * s, s * 1.05, { y: g + s * .3 });
      rock(x - dx * .12 * s, z - dz * .12 * s, s * 1.5, { k: 9 + (R() * 2 | 0), sx: 1.02, sz: .88, sy: .62, y: g + s * (1.2 + R() * .1), rx: (R() - .5) * .2, rz: (R() - .5) * .16, yaw: yaw + (R() - .5) * .5 });
      for (let i = 0; i < 3; i++) { const a = yaw + (R() - .5) * 3, d = s * (1.7 + R() * .8); rock(x + cos(a) * d, z + sin(a) * d, s * lerp(.14, .32, R())); }
      const hole = { x: x + dx * .05 * s, z: z + dz * .05 * s, y: g + .3 * s, dx, dz, s: s * .72, deep: s * .95, who: null }; L.holes.push(hole); return hole;
    };
    /* 두 바위 사이 틈 */
    const gap = (x, z, s, yaw) => { const dx = cos(yaw), dz = sin(yaw), g = base(x, z); rock(x - dz * .72 * s, z + dx * .72 * s, s * .9, { y: g + s * .3, sx: .85 }); rock(x + dz * .74 * s, z - dx * .74 * s, s * .84, { y: g + s * .28, sx: .85 }); rock(x - dx * .8 * s, z - dz * .8 * s, s * .8, { y: g + s * .34 }); L.holes.push({ x: x + dx * .12 * s, z: z + dz * .12 * s, y: g + .24 * s, dx, dz, s: s * .42, deep: s * .55, who: null }); };
    const free = (x, z, d) => !L.holes.some((o) => hypot(o.x + o.dx * o.s * 1.6 - x, o.z + o.dz * o.s * 1.6 - z) < d + o.s * 1.2), rnd = (q, f) => { const a = R() * TAU, r = sqrt(R()) * q.r * (f || 1); return [q.x + cos(a) * r, q.z + sin(a) * r]; };
    const sprinkle = (q, n, a, b, f, o) => { for (let i = 0; i < n; i++) for (let t = 0; t < 8; t++) { const [x, z] = rnd(q, f), s = a + (b - a) * pow(R(), 2.2); if (!free(x, z, s) || hypot(x, z - 6) < 2.6 + s) continue; rock(x, z, s, Object.assign({}, o)); break; } };
    /* 구조물: k 이름, 자리, 크기 */
    const put = (k, x, z, o) => { o = o || {}; const q = Object.assign({ k, x, z, y: base(x, z) + (o.up || 0), s: 1, yaw: R() * TAU, rx: 0, sd: R() * 40, rad: 0 }, o); L.solids.push(q); return q; };

    if (sea) {
      /* 처음 자리: 왼쪽 앞 돌틈, 오른쪽 해초 바위, 멀리 아치 */
      den(-5.4, -4.6, 1.75, .62); rock(-8.2, -6.6, 2.7, { sy: 1.15, up: .3 }); rock(-7.7, -2.7, 1.25); rock(-10.6, -3.4, 2.2); rock(-9.6, 1.8, 1.3); den(5.6, -7.4, 1.35, 2.2); rock(8.2, -7.6, 2.3, { sy: 1.05 }); rock(10.6, -5.2, 1.5); rock(8.8, -10.6, 1.9); gap(-3.4, -12.4, 1.3, 1.1); rock(-5.6, -14.2, 1.8); rock(1.8, -4.4, .42); rock(2.35, -4.0, .24); rock(-1.7, -7.6, .5); rock(-6.4, 6.6, 1.5); gap(6.6, 7.6, 1.2, 3.7); rock(8.8, 8.7, 1.9); rock(-3, 13, 1.7); den(-9.8, 11.2, 1.5, -.7); rock(12.5, 2.8, 1.1); sprinkle(zo.home, 26, .12, .6, 1.3);
      /* 멀리 보이는 큰 바위 기둥 */
      [[-13, -25, 4.6, 1.5], [-9.4, -27, 3.4, 1.9], [16, -26, 3.6, 1.2], [21, -19, 2.6, 1.3], [-19, 6, 3.2, 1.3], [17, 14, 3, 1.1], [-14, 23, 3.4, 1.2], [6, 22, 2.4, 1]].forEach(([x, z, s, h]) => rock(x, z, s, { sy: h, up: .3 }));
      /* 갯바위 */
      for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + R() * .4, r = zo.reef.r * (.3 + R() * .5); den(zo.reef.x + cos(a) * r, zo.reef.z + sin(a) * r, 1.2 + R() * 1.1, a + (R() - .5) * .8); } for (let i = 0; i < 8; i++) { const [x, z] = rnd(zo.reef, .85); if (free(x, z, 1.4)) gap(x, z, 1 + R() * .7, R() * TAU); } sprinkle(zo.reef, 58, .5, 3.6, 1); sprinkle(zo.reef, 50, .15, .6, 1.15);
      for (let i = 0; i < 5; i++) { const a = R() * TAU, r = R() * 6; rock(zo.reef.x + cos(a) * r, zo.reef.z + sin(a) * r, 3.4 + R() * 1.4, { sy: 1.35 + R() * .5, up: .3 }); }
      /* 해초 숲의 낮은 바위 */
      sprinkle(zo.kelp, 46, .4, 2, 1.05); den(zo.kelp.x - 9, zo.kelp.z + 3, 1.5, 2.6); den(zo.kelp.x + 4, zo.kelp.z - 8, 1.4, 1.2); gap(zo.kelp.x + 6, zo.kelp.z + 7, 1.3, .4); sprinkle(zo.sarg, 26, .4, 1.8, 1); den(zo.sarg.x - 6, zo.sarg.z - 5, 1.4, 3.6); sprinkle(zo.sand, 12, .1, .5, 1); sprinkle(zo.grass, 10, .15, .9, 1); gap(zo.sand.x + 14, zo.sand.z + 10, 1.4, 2.4); rock(zo.sand.x - 13, zo.sand.z - 6, 2.4);
      /* 산호 언덕 */
      sprinkle(zo.coral, 44, .5, 2.6, .9); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; den(zo.coral.x + cos(a) * 11, zo.coral.z + sin(a) * 11, 1.3 + R() * .6, a); }
      /* 큰 아치 */
      { const a = zo.arch, g = base(a.x, a.z); rock(a.x - 6.4, a.z, 4.6, { y: g + 2.4, sy: 1.5, sx: .9 }); rock(a.x + 6.2, a.z + .8, 4.4, { y: g + 2.2, sy: 1.45, sx: .95 }); rock(a.x - 5.4, a.z + .3, 3.6, { y: g + 5.3, sy: 1 }); rock(a.x + 5, a.z + .5, 3.5, { y: g + 5.1, sy: 1 }); rock(a.x - .4, a.z + .4, 6.6, { k: 9, y: g + 7.6, sx: 1.25, sz: .62, sy: .8, yaw: .06, rx: 0 }); den(a.x - 11, a.z + 6, 1.7, 1.1); den(a.x + 10, a.z - 6, 1.6, -1.2); sprinkle(a, 34, .3, 2, 1.1); }
      sprinkle(zo.deep, 26, .4, 3.4, 1.1, { mo: .1, cr: .15 }); den(zo.deep.x - 8, zo.deep.z + 4, 2, .8, {}); den(zo.deep.x + 9, zo.deep.z - 2, 1.8, 2.2); gap(zo.deep.x, zo.deep.z + 9, 1.8, 1.6); sprinkle(zo.wreck, 14, .2, 1.2, 1.1); sprinkle(zo.cubes, 12, .2, 1, 1.1);
      for (let i = 0; i < 120; i++) { const a = R() * TAU, r = 18 + sqrt(R()) * 100, x = cos(a) * r, z = sin(a) * r, s = .3 + 2.6 * pow(R(), 2.6); if (free(x, z, s)) rock(x, z, s); }
      /* 테트라포드: 비탈을 따라 쌓는다 */
      { const t = zo.tetra; for (let i = -9; i <= 9; i++) for (let j = 0; j < 7; j++) { const u = -8 + j * 3.1 + (R() - .5) * 1.3 + (i % 2) * 1.4, v = i * 2.9 + (R() - .5) * 1.2, x = t.x - .6 * u + .8 * v, z = t.z + .8 * u + .6 * v; put('tetra', x, z, { up: 1.05 + R() * .5, s: 1.75 + R() * .15, yaw: R() * TAU, rx: (R() - .5) * 1.1, rz: (R() - .5) * 1.1, rad: 1.25 }); if (j < 5 && (i + j) % 2 === 0) { const g = base(x, z); L.holes.push({ x: x + .5, z: z - 1.5, y: g + .5, dx: .5, dz: -.86, s: .9, deep: 1.1, who: null, te: 1 }); } } }
      { const w = zo.wreck; put('ship', w.x, w.z, { up: .2, yaw: .5, rx: 0, rz: .26, s: 1, rad: 4 }); [[-5.6, 2.2, 2.2], [4.4, -3.6, 5.2], [1, 4.3, 1.4]].forEach(([a, b, y]) => { const g = base(w.x + a, w.z + b); L.holes.push({ x: w.x + a, z: w.z + b, y: g + .5, dx: cos(y), dz: sin(y), s: 1, deep: 1.2, who: null }); }); put('anchor', w.x + 8.5, w.z - 4, { up: 0, s: 1.1 }); put('trap', w.x - 8, w.z - 5, { s: 1 }); put('pots', w.x + 6, w.z + 7, { s: 1 }); }
      { const c = zo.cubes; [[0, 0, 0], [5.4, .6, 0], [.4, 5.2, 0], [5.8, 5.6, 0], [2.8, 2.8, 3.05], [-6, 2, 0], [-1.8, -5.6, 0]].forEach(([a, b, y]) => { put('cube', c.x + a, c.z + b, { up: y + 1.42, yaw: (R() - .5) * .3, rx: (R() - .5) * .08, s: 1, rad: 0, cube: 1 }); if (!y) L.holes.push({ x: c.x + a, z: c.z + b, y: base(c.x + a, c.z + b) + .6, dx: cos(a + b), dz: sin(a + b), s: 1.2, deep: 0, who: null, cube: 1 }); }); }
      L.jars = [[-2.7, -2.1, .95, .8], [7.4, -3.9, .8, 2.6], [zo.sand.x - 4, zo.sand.z + 6, 1, 1.2], [zo.wreck.x + 5.2, zo.wreck.z + 7.8, .9, 4]].map(([x, z, s, y]) => { const q = put('jar', x, z, { s, yaw: y, up: s * .42, rad: 0 }); const h = { x: x - cos(y) * s * .1, z: z + sin(y) * s * .1, y: q.y, dx: -cos(y), dz: sin(y), s: s * .5, deep: s * .5, who: null, jar: 1 }; L.holes.push(h); return h; });
      /* ── 해초 ── */
      const W = L.weeds, plant = (t, x, z, s, o) => W.push(Object.assign({ t, v: R() * 3 | 0, x, z, y: base(x, z) - .03, s, yaw: R() * TAU, ph: R() * TAU, c: R() }, o || {}));
      const field = (q, n, t, a, b, f, on) => { for (let i = 0; i < n; i++) for (let k = 0; k < 7; k++) { const [x, z] = rnd(q, f); if (!free(x, z, .5) || hypot(x, z - 6) < 2.2) continue; if (n2(x / 5.5, z / 5.5, 77 + t.length) < (on == null ? -.35 : on)) continue; plant(t, x, z, lerp(a, b, R())); break; } };
      field(zo.kelp, 175, 'gamtae', .9, 1.75, 1.05); field(zo.kelp, 34, 'dasima', .8, 1.5, 1.1); field(zo.kelp, 26, 'mojaban', .6, 1, 1.1); field(zo.sarg, 74, 'mojaban', .95, 1.75, .95); field(zo.sarg, 26, 'miyeok', .8, 1.4, 1.1); field(zo.sarg, 20, 'gamtae', .7, 1.2, 1.15); field(zo.grass, 520, 'jalpi', .75, 1.35, 1, -.2); field(zo.grass, 90, 'jalpi', .5, .9, 1.4, .1);
      field(zo.reef, 46, 'gamtae', .7, 1.3, 1.1); field(zo.reef, 24, 'miyeok', .7, 1.2, 1.1); field(zo.reef, 60, 'tot', .7, 1.3, 1.1); field(zo.reef, 60, 'umu', .8, 1.6, 1); field(zo.reef, 34, 'cheong', .8, 1.5, 1); field(zo.coral, 16, 'gamtae', .6, 1, 1.2, 0); field(zo.arch, 40, 'gamtae', .7, 1.2, 1.1); field(zo.arch, 30, 'umu', .8, 1.5, 1.1); field({ x: -8, z: 0, r: 30 }, 26, 'tot', .6, 1.1, 1); field(zo.wreck, 26, 'dasima', .6, 1, 1.1); field(zo.tetra, 34, 'mojaban', .5, .9, 1); field(zo.tetra, 40, 'tot', .8, 1.4, 1); field(zo.sand, 26, 'jalpi', .4, .8, 1, .2);
      /* 처음 자리는 손으로 놓는다 */
      [[-7.2, -3.6, 'gamtae', 1.25], [-9.5, -5, 'gamtae', 1.5], [-6.6, -7.6, 'gamtae', 1.3], [-11.5, -5.6, 'dasima', 1.3], [-10.4, -.6, 'gamtae', 1.05], [7, -6.1, 'gamtae', 1.2], [9.6, -7, 'gamtae', 1.5], [8, -9.4, 'gamtae', 1.35], [10.8, -8.6, 'dasima', 1.35], [11.8, -4.4, 'gamtae', 1.15], [12.6, -7.6, 'mojaban', 1.05], [13.6, -6.2, 'mojaban', 1.2], [-12.4, -8.2, 'mojaban', 1.15], [-13.2, -6.8, 'mojaban', .95], [-4.6, -13.4, 'gamtae', 1.2], [-6.9, -13, 'miyeok', 1.3], [3.7, -6.4, 'umu', 1.4], [-3.5, -3.4, 'umu', 1.3], [-3.9, -5.7, 'cheong', 1.4], [6.4, -5.9, 'cheong', 1.2], [-6.6, -2.2, 'tot', 1.2], [-8.4, 7.4, 'gamtae', 1.2], [8.2, 6.6, 'gamtae', 1.25], [10.4, 9.4, 'gamtae', 1.4], [-10, 9.6, 'miyeok', 1.3]].forEach(([x, z, t, s]) => plant(t, x, z, s));
      for (let i = 0; i < 40; i++) { const a = R() * .9 + 2.2, r = 4 + R() * 7; plant('jalpi', 3 + cos(a) * r, 2 + sin(a) * r * -1.1, .6 + R() * .5); }
      /* 바위에 붙는 것들 */
      const on = (r, t, s, o) => { const a = R() * TAU, q = sqrt(R()) * .62, dx = cos(a) * q, dz = sin(a) * q; plant(t, r.x + dx * r.sx * .8, r.z + dz * r.sz * .8, s, Object.assign({ y: r.y + r.sy * .82 * sqrt(max(.05, 1 - q * q)) - .1 }, o || {})); };
      rk.forEach((r) => { if (r.sx < .55 || r.k > 8) return; const co = near(r.x, r.z, zo.coral, .7, 1.2), dp = near(r.x, r.z, zo.deep, .9, 1.3); if (dp > .5) return; const n = 1 + R() * r.sx * 1.5 | 0; for (let i = 0; i < n; i++) { const q = R(); if (co > .3) on(r, q < .5 ? 'sanho' : q < .66 ? 'fan' : q < .82 ? 'anem' : 'umu', q < .5 ? .9 + R() * 1.3 : .8 + R() * .9); else on(r, q < .3 ? 'umu' : q < .5 ? 'tot' : q < .62 ? 'cheong' : q < .7 ? 'anem' : q < .93 ? 'gamtae' : 'miyeok', q >= .7 ? .55 + R() * .5 : .8 + R() * .7); } });
    } else {
      den(-5.2, -4.8, 1.5, .7); rock(-7.8, -6.2, 2.4, { k: 7, sy: .95 }); rock(-8.6, -2.6, 1.5, { k: 6 }); rock(5.8, -6.4, 1.9, { k: 8 }); den(7.6, -4.6, 1.15, 2.5); rock(9.4, -7.4, 2.1); rock(-1.2, -9.4, .95, { k: 7 }); rock(.4, -9.8, .6, { k: 6 }); rock(-7, 6, 1.4, { k: 8 }); gap(7, 7.6, 1.1, 3.8); rock(9, 8.6, 1.5); sprinkle(zo.home, 44, .1, .7, 1.3); [[-15, -20, 3.2, .9], [13, -21, 2.6, .8], [-17, 9, 2.6, .8], [15, 12, 2, .7], [3, -24, 1.8, .7]].forEach(([x, z, s, h]) => rock(x, z, s, { sy: h }));
      sprinkle(zo.riffle, 150, .12, 1.3, 1.1, { up: .3 }); sprinkle(zo.riffle, 10, 1.4, 2.2, .9); for (let i = 0; i < 4; i++) { const [x, z] = rnd(zo.riffle, .8); gap(x, z, .8, 1.5 + R()); }
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + R() * .4, r = zo.pool.r * (.35 + R() * .45); den(zo.pool.x + cos(a) * r, zo.pool.z + sin(a) * r, 1.2 + R() * .9, a + PI + (R() - .5)); } sprinkle(zo.pool, 44, .5, 3, 1); sprinkle(zo.pool, 40, .12, .6, 1.1); for (let i = 0; i < 6; i++) { const a = R() * TAU; rock(zo.pool.x + cos(a) * 15, zo.pool.z + sin(a) * 15, 3 + R() * 1.4, { sy: 1.15 }); }
      sprinkle(zo.fall, 54, .4, 3.2, 1.05); for (let i = 0; i < 4; i++) { const a = i * 1.5; den(zo.fall.x + cos(a) * 9, zo.fall.z + sin(a) * 8 + 2, 1.3, a + PI); } for (let i = 0; i < 14; i++) { const x = zo.fall.x - 18 + i * 2.8; rock(x, -98 + R() * 2, 3.6 + R() * 1.6, { sy: 1.4 }); }
      sprinkle(zo.weed, 14, .12, .8, 1); sprinkle(zo.log, 18, .15, 1, 1); sprinkle(zo.bridge, 26, .15, 1.2, 1); den(zo.weed.x - 9, zo.weed.z + 6, 1.1, 2.4); gap(zo.log.x + 6, zo.log.z - 6, 1.1, 1);
      for (let i = 0; i < 170; i++) { const z = (R() - .5) * 190, x = mid(z) + (R() - .5) * 86, s = .16 + 1.9 * pow(R(), 2.8), q = { x, z }; if (D(x, z, zo.mud) < 18 || D(x, z, zo.lotus) < 15 || !free(x, z, s) || hypot(q.x, q.z - 6) < 3) continue; rock(x, z, s); } for (let i = 0; i < 70; i++) { const z = (R() - .5) * 190, sd = R() < .5 ? -1 : 1, x = mid(z) + sd * (45 + R() * 12); rock(x, z, .6 + R() * 2, { mo: 1 }); }
      { const l = zo.log; put('log', l.x, l.z, { yaw: .5, up: .5, s: 1, rad: 0 }); put('log2', l.x + 5, l.z + 6, { yaw: 2.3, up: .2, s: .8 }); put('stump', l.x - 6, l.z - 3, { s: 1.1 }); [[1.6, -.8, 1.9], [-3, 1.6, 4.3], [4.4, 6.4, 1]].forEach(([a, b, y]) => L.holes.push({ x: l.x + a, z: l.z + b, y: base(l.x + a, l.z + b) + .3, dx: cos(y), dz: sin(y), s: .8, deep: .7, who: null })); }
      { const b = zo.bridge; [-15, 0, 15].forEach((x) => { put('pier', b.x + x, b.z, { yaw: 0, s: 1, rad: 2.2 }); }); L.holes.push({ x: b.x + 2.6, z: b.z + 1, y: base(b.x + 2.6, b.z + 1) + .3, dx: .8, dz: .6, s: .8, deep: .4, who: null }, { x: b.x - 12, z: b.z - 1.8, y: base(b.x - 12, b.z - 1.8) + .3, dx: .5, dz: -.8, s: .8, deep: .4, who: null }); }
      L.jars = [[-2.9, -2.3, .75, .9], [zo.mud.x - 5, zo.mud.z - 3, .8, 2]].map(([x, z, s, y]) => { const q = put('jar', x, z, { s, yaw: y, up: s * .42 }); const h = { x, z, y: q.y, dx: -cos(y), dz: sin(y), s: s * .5, deep: s * .5, who: null, jar: 1 }; L.holes.push(h); return h; });
      const W = L.weeds, plant = (t, x, z, s, o) => W.push(Object.assign({ t, v: R() * 3 | 0, x, z, y: base(x, z) - .03, s, yaw: R() * TAU, ph: R() * TAU, c: R() }, o || {}));
      const field = (q, n, t, a, b, f, on) => { for (let i = 0; i < n; i++) for (let k = 0; k < 7; k++) { const [x, z] = rnd(q, f); if (!free(x, z, .4) || hypot(x, z - 6) < 2) continue; if (n2(x / 4.5, z / 4.5, 77 + t.length) < (on == null ? -.35 : on)) continue; plant(t, x, z, lerp(a, b, R())); break; } };
      field(zo.weed, 150, 'geom', .8, 1.7, 1); field(zo.weed, 90, 'nasa', .8, 1.5, 1.05); field(zo.weed, 70, 'malj', .8, 1.6, 1.05); field(zo.weed, 60, 'bung', .8, 1.5, 1); field(zo.lotus, 40, 'bung', .6, 1.1, 1); field(zo.lotus, 40, 'geom', .6, 1.1, 1.05); field(zo.log, 26, 'nasa', .7, 1.2, 1); field(zo.log, 20, 'malj', .7, 1.2, 1); field(zo.riffle, 40, 'nasa', .5, .9, 1.1); field(zo.mud, 26, 'malj', .5, .9, 1); field(zo.bridge, 24, 'nasa', .5, 1, 1); field({ x: 0, z: 0, r: 34 }, 70, 'nasa', .5, 1.1, 1, 0); field({ x: 0, z: 0, r: 36 }, 60, 'geom', .5, 1.1, 1, 0);
      [[-6.9, -3.7, 'nasa', 1.2], [-9.2, -4.4, 'geom', 1.4], [-9.8, -5.6, 'geom', 1.2], [-6.5, -7.4, 'nasa', 1.4], [6.9, -6.4, 'geom', 1.35], [8.4, -8.2, 'geom', 1.5], [9.4, -5, 'malj', 1.5], [10.6, -6.6, 'malj', 1.35], [10, -9.4, 'nasa', 1.6], [-10.6, -2, 'malj', 1.3], [4.5, -7.6, 'nasa', 1], [-3.4, -10, 'geom', 1.1], [7.6, 5.6, 'nasa', 1.2], [-8.2, 5.4, 'geom', 1.2]].forEach(([x, z, t, s]) => plant(t, x, z, s));
      for (let i = 0; i < 190; i++) { const z = (R() - .5) * 180, sd = R() < .5 ? -1 : 1, x = mid(z) + sd * (47 + R() * 9); const y = base(x, z); if (y < L.ys - .1 && y > L.ys - 4.2) plant('budeul', x, z, .8 + R() * .5); } field(zo.reed, 70, 'budeul', .8, 1.25, .95);
      rk.forEach((r) => { if (r.sx < .4) return; const n = 1 + R() * r.sx * 2 | 0; for (let i = 0; i < n; i++) { const a = R() * TAU, q = sqrt(R()) * .6; plant('moss', r.x + cos(a) * q * r.sx * .8, r.z + sin(a) * q * r.sz * .8, 1 + R() * 1.4, { y: r.y + r.sy * .82 * sqrt(max(.05, 1 - q * q)) - .1 }); } });
      /* 물 위의 연잎과 부평초 */
      L.pads = []; for (let i = 0; i < 95; i++) { const [x, z] = rnd(zo.lotus, 1.05), s = .55 + R() * .95; if (L.pads.some((p) => hypot(p.x - x, p.z - z) < (p.s + s) * .82)) continue; L.pads.push({ x, z, s, yaw: R() * TAU, c: R(), fl: R() < .16 }); }
    }

    /* 가까운 것 빨리 찾기 */
    const C = 8, key = (i, j) => i * 4096 + j, cell = (x) => floor(x / C) + 2048; const add = (o, r) => { for (let i = cell(o.x - r); i <= cell(o.x + r); i++) for (let j = cell(o.z - r); j <= cell(o.z + r); j++) { const k = key(i, j); let a = L.cells.get(k); if (!a) L.cells.set(k, (a = [])); a.push(o); } };
    rk.forEach((r) => { if (r.rad > .2) add(r, r.rad + 1); }); L.solids.forEach((q) => { if (q.rad) { q.sx = q.sz = q.rad / .82; q.sy = q.rad * (q.k === 'pier' ? 5 : 1); add(q, q.rad + 1); } }); const NO = [];
    L.near = (x, z) => L.cells.get(key(cell(x), cell(z))) || NO;
    /* 바위 속에 있으면 밖으로 미는 방향과 깊이 */
    L.push = (x, y, z, pad, out) => { out[0] = out[1] = out[2] = 0; let hit = 0; for (const r of L.near(x, z)) { const a = r.sx * .84 + pad, b = r.sy * .84 + pad, c = r.sz * .84 + pad, dx = (x - r.x) / a, dy = (y - r.y) / b, dz = (z - r.z) / c, q = dx * dx + dy * dy + dz * dz; if (q >= 1) continue; const l = sqrt(q) || .01, k = 1 - l; out[0] += dx / l * k * a; out[1] += max(-.2, dy) / l * k * b; out[2] += dz / l * k * c; hit = 1; } if (L.more) for (const r of L.more) { const a = r.r + pad, dx = x - r.x, dy = y - r.y, dz = z - r.z, q = dx * dx + dy * dy + dz * dz; if (q >= a * a) continue; const l = sqrt(q) || .01, k = a - l; out[0] += dx / l * k; out[1] += max(-.2 * l, dy) / l * k; out[2] += dz / l * k; hit = 1; } return hit; };
    L.zoneAt = (x, z) => { let b = null, bd = 1.12; for (const q of Z) { const d = D(x, z, q) / q.r; if (d < bd) { bd = d; b = q; } } return b; };
    /* 바위 때문에 어두워지는 정도 */
    L.shade = (x, y, z) => { let a = 1; for (const r of L.near(x, z)) { const q = hypot((x - r.x) / (r.sx * .84), (y - r.y) / (r.sy * .84), (z - r.z) / (r.sz * .84)); if (q < 1.7) a *= lerp(.55, 1, ss(.75, 1.7, q)); } return a; };
    L.home = sea ? { x: 0, z: 6, y: 1.5, yaw: 0, pitch: .02 } : { x: 0, z: 6, y: 1.35, yaw: 0, pitch: .02 };
    return L;
  }
  const memo = {}; FT.land = (env) => memo[env] || (memo[env] = make(env)); FT.ZONES = ZONES;
})(typeof window !== 'undefined' ? window : globalThis);
