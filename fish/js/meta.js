/* 사진 속 날짜·위치(EXIF) 읽기, 음력과 물때 */
(function (G) {
  'use strict';
  const FT = (G.FT = G.FT || {});

  /* ───── EXIF: 찍은 때와 위치만 꺼낸다 ───── */
  FT.exif = function (buf) {
    const v = new DataView(buf), out = {}; if (v.byteLength < 12) return out;
    let p = 0, t = -1;
    if (v.getUint16(0) === 0xFFD8) { p = 2; while (p + 10 < v.byteLength) { const m = v.getUint16(p); if ((m & 0xFF00) !== 0xFF00) break; const l = v.getUint16(p + 2); if (m === 0xFFE1 && v.getUint32(p + 4) === 0x45786966) { t = p + 10; break; } if (m === 0xFFDA) break; p += 2 + l; } }
    else if (v.getUint32(0) === 0x52494646 && v.getUint32(8) === 0x57454250) { p = 12; while (p + 8 < v.byteLength) { const id = v.getUint32(p), l = v.getUint32(p + 4, true); if (id === 0x45584946) { t = p + 8; if (v.getUint32(t) === 0x45786966) t += 6; break; } p += 8 + l + (l & 1); } }
    else if (v.getUint32(0) === 0x89504E47) { p = 8; while (p + 12 < v.byteLength) { const l = v.getUint32(p), id = v.getUint32(p + 4); if (id === 0x65584966) { t = p + 8; break; } p += 12 + l; } }
    if (t < 0) return out;
    try {
      const le = v.getUint16(t) === 0x4949, u16 = (o) => v.getUint16(t + o, le), u32 = (o) => v.getUint32(t + o, le), Z = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };
      const ifd = (o) => { const r = {}, n = u16(o); for (let i = 0; i < n && i < 200; i++) { const e = o + 2 + i * 12, ty = u16(e + 2), c = u32(e + 4), sz = (Z[ty] || 1) * c, at = sz <= 4 ? e + 8 : u32(e + 8); r[u16(e)] = { ty, c, at }; } return r; };
      const str = (f) => { let s = ''; for (let i = 0; i < f.c - 1 && i < 64; i++) s += String.fromCharCode(v.getUint8(t + f.at + i)); return s; }, rat = (o) => { const b = u32(o + 4); return b ? u32(o) / b : 0; };
      const a = ifd(u32(4)), ex = a[0x8769] ? ifd(u32(a[0x8769].at)) : {}, dt = ex[0x9003] || ex[0x9004] || a[0x132];
      if (dt) { const m = /^(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d)/.exec(str(dt)); if (m && +m[1] > 1990 && +m[2]) out.at = `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}`; }
      if (a[0x8825]) { const g = ifd(u32(a[0x8825].at)); if (g[2] && g[4]) { const q = (f) => rat(f.at) + rat(f.at + 8) / 60 + rat(f.at + 16) / 3600; let la = q(g[2]), lo = q(g[4]); if (g[1] && str({ c: 2, at: g[1].at }) === 'S') la = -la; if (g[3] && str({ c: 2, at: g[3].at }) === 'W') lo = -lo; if ((la || lo) && Math.abs(la) <= 90 && Math.abs(lo) <= 180) { out.la = la; out.lo = lo; } } }
    } catch (e) { /* 읽을 수 없는 정보는 없는 셈 친다 */ }
    return out;
  };

  /* ───── 음력 ───── */
  let fmt; const two = (n) => String(n).padStart(2, '0');
  FT.lunar = function (d) {
    try { fmt = fmt || new Intl.DateTimeFormat('en-u-ca-dangi', { month: 'numeric', day: 'numeric' }); const p = {}; fmt.formatToParts(new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12)).forEach((x) => (p[x.type] = x.value)); const m = parseInt(p.month, 10), q = parseInt(p.day, 10); return m && q ? { m, d: q, leap: /\D/.test(p.month) } : null; } catch (e) { return null; }
  };
  /* 물때: 서해는 7물때식, 남해·동해는 8물때식 */
  FT.tide = function (d, west) {
    const l = FT.lunar(d); if (!l) return null; const x = ((l.d - 1) % 15) + 1; let n, name;
    if (west) { n = x <= 7 ? x + 6 : x === 8 ? 14 : x === 9 ? 0 : x - 9; name = x === 8 ? '조금' : x === 9 ? '무시' : n + '물'; if (l.d === 30) name = '6물'; }
    else { n = x <= 7 ? x + 7 : x === 8 ? 0 : x - 8; name = x === 8 ? '조금' : n + '물'; if (l.d === 30) name = '7물'; }
    /* 물살 세기 0~4: 보름·그믐 이틀 뒤가 가장 세고 조금이 가장 약하다 */
    const k = Math.abs(Math.cos(((x - 2) / 15) * Math.PI)), flow = k >= .95 ? 4 : k >= .6 ? 3 : k >= .4 ? 2 : k >= .2 ? 1 : 0;
    return { name, lunar: `음력 ${l.leap ? '윤' : ''}${l.m}월 ${l.d}일`, flow, say: ['물살이 가장 약한 때', '물살이 약한 때', '물살이 보통인 때', '물살이 센 때', '물살이 가장 센 때(사리)'][flow] };
  };
  const WEST = /인천|경기|충청남도|충남|전북|전라북도|목포|신안|무안|영광|함평|해남|진도|고창|부안|군산/;
  FT.isWest = (place) => WEST.test(place || '');

  /* ───── 날짜 ───── */
  FT.nowLocal = (d) => { d = d || new Date(); return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}T${two(d.getHours())}:${two(d.getMinutes())}`; };
  FT.parseLocal = (s) => { const m = /^(\d{4})-(\d\d)-(\d\d)(?:T(\d\d):(\d\d))?/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3], +(m[4] || 12), +(m[5] || 0)) : new Date(NaN); };
  FT.dayText = (s, o) => { const d = FT.parseLocal(s); if (isNaN(d)) return ''; const y = d.getFullYear() === new Date().getFullYear() && !(o && o.year) ? '' : d.getFullYear() + '년 '; return `${y}${d.getMonth() + 1}월 ${d.getDate()}일` + (o && o.dow ? ` ${'일월화수목금토'[d.getDay()]}요일` : ''); };
  FT.timeText = (s) => { const d = FT.parseLocal(s), h = d.getHours(); if (isNaN(d)) return ''; return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${d.getMinutes() ? ' ' + d.getMinutes() + '분' : ''}`; };

  /* 두 지점 사이 거리(km) */
  FT.dist = (a, b, c, d) => { const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
})(typeof window !== 'undefined' ? window : globalThis);
