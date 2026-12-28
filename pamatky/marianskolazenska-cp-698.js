// Dům Mariánskolázeňská 698/37: velký žlutý činžovní dům za evangelickým kostelem, tmavší bosovaný parter s výkladci,
// čtyři patra s balkony v úsecích a zděné podkroví nad korunní římsou. Tři risality (západní konec, střed, východní konec)
// nesou nízké vypouklé břidlicové věžičky se světlou plošinkou a špicí, mezi nimi žlutě rámované oblé vikýře.
// Západní štít nad domem 516 je holá sytě žlutá zeď. Podle fotek 01–04 a fotek kostela (06, 07), ortofota a laseru ČÚZK.
// Rámec G: s podél ulice od domu 516 k domu 602, t do svahu, h nad ulicí před západní částí (v mapě ulice stoupá k východu).
export default function (M, K) {
  const ZED = '#e4cf9a', DET = '#efe6cf', STIT = '#dcb84e', RUST = '#c9ab66', SPARA = '#a98f55', SKLO = '#3a424c', VYKL = '#2f353c';
  const BRID = '#474e57', PLECH = '#7a8187', ZAB = '#2c2f33', RAMV = '#c9ab45';
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (p) => [p[0] - OX, p[1] - OY];
  const A0 = w([1501.07, 477.81]), B0 = w([1534.11, 462.56]), ANG = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]), L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
  const G = K.svet.sub(A0[0], A0[1], ANG, 12.1 - M.g), DNO = K.dno - (12.1 - M.g);   // h = výška nad 12.1 (úroveň ulice v mapě)
  const ul = (s) => K.vyskaF(G, s, -1.5);                            // chodník před průčelím (ulice v mapě stoupá k východu)
  // tělo domu pod střechou s profilem [[t, h], …]: stěny po hranách až ke střeše, střecha po pásech
  const vyskaT = (R, t) => { if (t <= R[0][0]) return R[0][1]; for (let i = 1; i < R.length; i++) if (t <= R[i][0]) return R[i - 1][1] + (R[i][1] - R[i - 1][1]) * (t - R[i - 1][0]) / (R[i][0] - R[i - 1][0]); return R[R.length - 1][1]; };
  const orez = (P, t, k) => { const o = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length], da = (a[1] - t) * k, db = (b[1] - t) * k; if (da >= 0) o.push(a); if (da * db < 0) { const u = da / (da - db); o.push([a[0] + (b[0] - a[0]) * u, t]); } }); return o; };
  const telo = (P, R, barvaZdi, barvyStrech) => {
    P.forEach((a, i) => {
      const b = P[(i + 1) % P.length], c = barvaZdi(i), us = [0, 1];
      for (const [t] of R) if ((a[1] - t) * (b[1] - t) < 0) us.push((t - a[1]) / (b[1] - a[1]));
      us.sort((x, y) => x - y);
      for (let j = 0; j + 1 < us.length; j++) { const p = us[j], q = us[j + 1], X = [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p], Y = [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; K.quad('X', G, [...X, DNO], [...Y, DNO], [...Y, vyskaT(R, Y[1])], [...X, vyskaT(R, X[1])], c); }
    });
    for (let i = 0; i + 1 < R.length; i++) {
      const Q = orez(orez(P, R[i][0], 1), R[i + 1][0], -1); if (Q.length < 3) continue;
      const hh = [R[i][1], R[i + 1][1]], aw = [1, G.P(0, 0, Math.max(...hh))[1], G.P(0, 0, Math.min(...hh))[1], 0];
      for (let j = 1; j + 1 < Q.length; j++) K.tri('R', G, ...[Q[0], Q[j], Q[j + 1]].map((q) => [q[0], q[1], vyskaT(R, q[1]) + 0.03]), barvyStrech[i], barvyStrech[i] === PLECH ? undefined : aw);
    }
  };
  const okno = (u, h0, h1, o = {}) => K.okna(G, [0, 0], [L, 0], { pozice: [u], pocet: 1, sirka: 1.05, rady: [[h0, h1]], sklo: SKLO, ram: DET, ramS: 0.14, pricle: '#eceae2', sviti: 0.3, ...o });
  // otvor v přízemí stojící na chodníku (kde je ulice výš, je nižší)
  const vchod = (u, sir, h1, o = {}) => { const h0 = Math.max(0, ul(u)) + (o.sokl || 0.02); if (h1 - h0 > 0.7) okno(u, h0, h1, { sirka: sir, parapet: false, pricle: null, ...o }); };
  // balkon: deska na konzolách a černé kovové zábradlí
  const balkon = (s0, s1, h, d = 0.95) => {
    K.box(G, s0, s1, -d, 0, h - 0.2, h, DET, { dno: true });
    const n = Math.max(2, Math.round((s1 - s0) / 1.9) + 1);
    for (let i = 0; i < n; i++) { const s = s0 + 0.25 + (s1 - s0 - 0.5) * i / (n - 1); K.quad('X', G, [s - 0.12, -d + 0.15, h - 0.2], [s + 0.12, -d + 0.15, h - 0.2], [s + 0.12, 0, h - 0.7], [s - 0.12, 0, h - 0.7], K.sv(DET, 0.85)); }
    K.box(G, s0, s1, -d, -d + 0.06, h + 0.92, h + 1.0, ZAB); K.box(G, s0, s1, -d, -d + 0.05, h + 0.1, h + 0.16, ZAB);
    for (const s of [s0, s1 - 0.06]) K.box(G, s, s + 0.06, -d, 0, h + 0.92, h + 1.0, ZAB);
    const m = Math.round((s1 - s0) / 0.34);
    for (let i = 0; i <= m; i++) { const s = s0 + (s1 - s0 - 0.05) * i / m; K.box(G, s, s + 0.05, -d, -d + 0.05, h, h + 0.95, ZAB); }
    for (const s of [s0, s1 - 0.05]) for (const t of [-d * 0.65, -d * 0.3]) K.box(G, s, s + 0.05, t, t + 0.05, h, h + 0.95, ZAB);
  };
  const KOR = 17.7, ATIKA = 20.3;                                     // korunní římsa, vršek zděného podkroví
  const Tz = 13.15, R = [[0, ATIKA], [0.5, ATIKA], [2.1, 22.4], [6.4, 23.9], [Tz + 0.1, 21.9]];
  const P = [[0, 0], [L, 0], [L, Tz], [0, Tz]];
  telo(P, R, (i) => [ZED, K.sv(ZED, 0.97), K.sv(ZED, 0.9), STIT][i], [PLECH, BRID, PLECH, K.sv(PLECH, 0.95)]);

  // ---------- osy: tři risality po třech oknech, mezi nimi úseky po čtyřech ----------
  const RIZ = [[0, 6.0], [15.2, 21.2], [L - 6.0, L]], USEK = [[6.0, 15.2], [21.2, L - 6.0]], OSY = [], osyR = [];
  for (const [a] of RIZ) for (const u of [1.15, 3.0, 4.85]) { OSY.push(a + u); osyR.push(a + u); }
  for (const [a, b] of USEK) for (let i = 0; i < 4; i++) OSY.push(a + (b - a) * (i + 0.5) / 4);
  const vRiz = (u) => osyR.includes(u);
  for (const [a, b] of RIZ) { K.box(G, a, b, -0.18, 0, DNO, ATIKA, ZED); for (const u of [a + 0.22, b - 0.22]) K.box(G, u - 0.2, u + 0.2, -0.28, 0, 4.5, KOR, DET); }
  const LIC = (u) => (vRiz(u) ? 0.22 : 0.04);

  // ---------- parter ----------
  K.box(G, 0, L, -0.24, 0, DNO, 4.0, RUST);
  K.pasy(G, [0, 0], [L, 0], -0.5, 4.0, 0.45, SPARA, { od: 0.26 });
  for (const u of OSY) { const vst = Math.abs(u - 18.2) < 0.1; vchod(u, vst ? 1.5 : 1.4, 3.1, { oblouk: 'seg', sklo: vst ? '#4a3a2c' : VYKL, ram: DET, ramS: 0.12, sviti: 0.7, od: 0.29, sokl: vst ? 0.02 : 0.35 }); }
  K.box(G, -0.05, L + 0.05, -0.42, 0, 4.0, 4.3, DET);

  // ---------- čtyři patra ----------
  const PATRA = [4.55, 7.8, 11.05, 14.3];
  PATRA.forEach((h, p) => {
    if (p) K.box(G, 0, L, -0.26, 0, h - 0.42, h - 0.2, DET);
    for (const u of OSY) {
      okno(u, h + 0.1, h + 2.3, { sirka: 1.05, od: LIC(u), ramS: 0.16, parapet: false, oblouk: p === 3 ? 'seg' : 0 });
      if (p < 3) K.box(G, u - 0.78, u + 0.78, -LIC(u) - 0.2, 0, h + 2.47, h + 2.63, DET);
    }
    for (const [a, b] of RIZ) balkon(a + 0.35, b - 0.35, h, 1.15);
    for (const [a, b] of USEK) { const k = (b - a) / 4; if (p % 2 === 0) balkon(a + 0.35, b - 0.35, h, 0.95); else balkon(a + k + 0.1, b - k - 0.1, h, 0.95); }
  });
  // korunní římsa a zděné podkroví s pilastry
  K.box(G, 0, L, -0.3, 0, KOR - 0.55, KOR - 0.2, DET); K.box(G, -0.1, L + 0.1, -0.75, 0, KOR - 0.2, KOR + 0.08, '#5a5650');
  for (const u of OSY) okno(u, KOR + 0.55, KOR + 2.0, { sirka: 0.95, od: LIC(u), ramS: 0.13, sviti: 0.25 });
  for (let u = 0.3, i = 0; u < L; u += (L - 0.6) / 18, i++) { K.box(G, u - 0.18, u + 0.18, -0.3, 0, KOR + 0.1, ATIKA, DET); K.box(G, u - 0.3, u + 0.3, -0.36, 0.1, ATIKA, ATIKA + 0.4, DET); }
  K.box(G, 0, L, -0.34, 0.1, ATIKA - 0.18, ATIKA + 0.1, DET);

  // ---------- věžičky ----------
  const vezicka = (s, t, w, h0, spice) => {
    const q = Math.SQRT2 / 2, prof = [[1, 0], [0.86, 0.75], [0.76, 1.55], [0.7, 2.5], [0.68, 3.1]];   // mírně prohnuté boky
    K.box(G, s - w / 2 - 0.1, s + w / 2 + 0.1, t - w / 2 - 0.1, t + w / 2 + 0.1, h0 - 0.12, h0, DET);
    for (let i = 0; i + 1 < prof.length; i++) K.jehlan(G, s, t, w * prof[i][0] * q, w * prof[i + 1][0] * q, h0 + prof[i][1], h0 + prof[i + 1][1], 4, K.sv(BRID, 1 - i * 0.03));
    const r = w * 0.34, z = h0 + 3.1;
    K.box(G, s - r - 0.12, s + r + 0.12, t - r - 0.12, t + r + 0.12, z, z + 0.18, K.sv(BRID, 0.8));
    K.jehlan(G, s, t, r * Math.SQRT2, 0, z + 0.18, z + 0.75, 4, '#a3b0b1', { buf: 'X' });              // světlá plošinka z ortofota
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) K.box(G, s + x * r - 0.06, s + x * r + 0.06, t + y * r - 0.06, t + y * r + 0.06, z, z + 0.7, ZAB);
    if (spice) { K.jehlan(G, s, t, 0.16, 0.03, z + 0.6, z + 2.6, 6, ZAB, { buf: 'X' }); K.koule(G, s, t, z + 1.3, 0.17, ZAB); }
  };
  for (const [a, b] of RIZ) vezicka((a + b) / 2, 2.25, 4.9, ATIKA + 0.1, true);

  // ---------- oblé vikýře v úsecích (po třech) ----------
  for (const [a, b] of USEK) for (let i = 0; i < 3; i++) {
    const u = a + (b - a) * (i + 0.5) / 3, h0 = ATIKA + 0.1, wv = 1.9, n = 8, kr = [];
    for (let j = 0; j <= n; j++) { const f = Math.PI * (1 - j / n); kr.push([Math.cos(f) * wv / 2, h0 + 1.35 + Math.sin(f) * 0.65]); }
    K.box(G, u - wv / 2, u + wv / 2, 0.35, 2.6, h0 - 0.3, h0 + 1.35, BRID);
    K.profil(G, [u - wv / 2, 0.35], [u + wv / 2, 0.35], [[0, h0 - 0.1], [wv, h0 - 0.1], ...kr.slice().reverse().map(([x, h]) => [x + wv / 2, h])], 0.12, RAMV);
    for (let j = 0; j < n; j++) K.quad('R', G, [u + kr[j][0], 0.2, kr[j][1] + 0.03], [u + kr[j + 1][0], 0.2, kr[j + 1][1] + 0.03], [u + kr[j + 1][0], 3.6, kr[j + 1][1] + 0.03], [u + kr[j][0], 3.6, kr[j][1] + 0.03], BRID);
    K.okna(G, [u - wv / 2, 0.23], [u + wv / 2, 0.23], { pozice: [0.6, 1.3], pocet: 2, sirka: 0.5, rady: [[h0 + 0.25, h0 + 1.5]], sklo: SKLO, ram: DET, ramS: 0.07, parapet: false });
  }

  // ---------- západní štít, komíny, světlík ----------
  K.tram(G, [0, 0.5, ATIKA + 0.1], [0, 2.1, 22.5], 0.3, 0.14, BRID); K.tram(G, [0, 2.1, 22.5], [0, 6.4, 24.0], 0.3, 0.14, BRID); K.tram(G, [0, 6.4, 24.0], [0, Tz, 22.0], 0.3, 0.14, BRID);
  K.box(G, 0.15, 1.15, 5.6, 7.4, 23.0, 25.3, '#dcd9cf', { top: '#8d8a82' });
  K.box(G, 0.6, 0.66, 6.4, 6.46, 25.3, 27.6, ZAB); K.box(G, 0.6, 0.66, 5.8, 7.0, 27.1, 27.16, ZAB);
  for (const [t, h] of [[5.9, 25.9], [7.0, 26.2]]) { const D = G.sub(0.5, t, 0.5); K.valec(D, 0, 0, 0.05, 25.3, h, 5, ZAB); K.profil(D, [-0.5, 0], [0.5, 0], Array.from({ length: 8 }, (_, i) => [0.5 + Math.cos(i * Math.PI / 4) * 0.45, h + Math.sin(i * Math.PI / 4) * 0.45]), 0.08, '#cfd2d2'); }
  for (const [s, t] of [[13.6, 6.0], [28.5, 5.6], [34.6, 8.0]]) K.box(G, s - 0.6, s + 0.6, t - 0.4, t + 0.4, 22.8, 24.9, '#b9a184', { top: '#6b6259' });
  K.box(G, 21.7, 24.9, 8.4, 11.6, 21.5, 23.6, PLECH); K.jehlan(G, 23.3, 10, 1.6 * Math.SQRT2, 0, 23.6, 24.5, 4, '#9fb0b3', { buf: 'X' });   // skleněný světlík u dvorního traktu

  // ---------- dvorní strana (bez fotek): vlevo a vpravo od zadního traktu ----------
  const RD = [[7.9, 9.6], [11.1, 12.8], [14.4, 16.1], [17.8, 19.3]];
  K.okna(G, [10.4, Tz], [0, Tz], { pocet: 4, okraj: 1.0, sirka: 1.0, rady: RD, sklo: SKLO, ram: DET, ramS: 0.12 });
  K.okna(G, [L, Tz], [27.2, Tz], { pocet: 3, okraj: 1.2, sirka: 1.0, rady: RD, sklo: SKLO, ram: DET, ramS: 0.12 });
}
