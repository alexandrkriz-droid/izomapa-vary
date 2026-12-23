// Zámecký vrch 2140: bytový dům postavený v historizujícím stylu mezi domem Telegraf (513) a Králem anglickým (463).
// Světle žlutá fasáda s bílými římsami a tmavě hnědými okny, přízemí s obloukovými okny + 3 patra + břidlicová střecha s bílými
// vikýři; v JZ průčelí zaoblený arkýř přes dvě patra, žluté čtvercové ozdoby v parapetech, nahoře francouzská okna; na SZ konci
// terasa s bílou ocelovou konstrukcí ve tvaru jehlanu (jen podle ortofota a laseru).
// Podle fotek z Commons (04, 05 pravá část průčelí; 01 arkýř a boční stěna k Telegrafu; 08 vikýře), ortofota (tvar střechy, vikýře,
// konstrukce) a laseru DMP 1G (okap ~15 m, hřeben ~20 m nad dvorem). SV strana do parku je odhad.
// Rámec G: s podél JZ průčelí od Z nároží (0) k čp. 463 (12,8), t dovnitř (k SV), h nad dvorem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const O = [1350.4 - OX, 1197.5 - OY], ANG = Math.atan2(1189.2 - 1197.5, 1360.2 - 1350.4);
  const Z0 = 18.2, G = K.ramec(O[0], O[1], Z0, ANG), DNO = Math.min(M.b - Z0, -8);
  const ZED = '#e9e2b8', PART = '#e2d596', BILA = '#f0eee6', ZLUT = '#e3cf83', SKLO = '#39404a', RAM = '#4d342a', BRID = '#59616a', BRID2 = '#646c75', MED = '#7fa396', KOV = '#eceeec', DLA = '#b9b2a4';
  const EP = 4.1, K3 = 11.0, E = 15.0, H = 20.2, HT = 15.8;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.6);
  const A = [0, 0], B = [12.83, 0], C = [12.3, 13.8], D = [0, 14.3], Es = [-7.2, 13.9], F = [-13.6, 7.7], W = [-13.4, 5.0], T = [-7.2, 7.7];
  K.hranol(G, P, DNO, 0.4, '#d6d0bf', { vicko: false });
  K.hranol(G, P, 0.4, EP, PART, { vicko: false });
  K.hranol(G, P, EP, E, ZED, { vicko: DLA });
  K.rimsa(G, P, EP - 0.3, 0.45, 0.22, BILA);
  K.rimsa(G, P, K3 - 0.35, 0.5, 0.35, BILA);
  K.rimsa(G, P, E - 0.5, 0.5, 0.45, BILA, { top: MED });

  // ===== střecha: strmější k průčelí, plochá dozadu, hřeben h = 20
  const R0 = [7.6, 5.4, H], R1 = [1.0, 5.2, H], R2 = [T[0], T[1], H], aw = [1, Z0 + H, Z0 + E, 0], ZH = 17.2;
  const e = (p, h = E) => [p[0], p[1], h];
  K.quad('R', G, e([0, -0.3]), e([12.8, -0.3]), R0, R1, BRID, aw);
  K.quad('R', G, e([-13.6, 4.7]), e([0, -0.3]), R1, R2, BRID2, aw); K.tri('R', G, e(F), e([-13.6, 4.7]), R2, BRID2, aw);
  K.tri('R', G, e([12.8, -0.3]), e([12.5, 13.9], ZH), R0, BRID, aw);
  K.quad('R', G, e([12.5, 13.9], ZH), e(D, ZH), R1, R0, BRID, aw); K.quad('R', G, e(D, ZH), e(Es, ZH), R2, R1, BRID, aw);
  K.quad('X', G, e(C), e(D), e(D, ZH), e(C, ZH), ZED); K.quad('X', G, e(D), e(Es), e(Es, ZH), e(D, ZH), ZED); K.tri('X', G, e(B), e(C), e(C, ZH), ZED);
  K.quad('X', G, e(T), e(Es), e(Es, ZH), R2, ZED); K.tri('X', G, e(F), e(T), R2, ZED);

  // ===== terasa na SZ konci s bílou ocelovou konstrukcí
  {
    const c = [-10.35, 11.0], q = 3.0, S = G.sub(c[0], c[1]), v = 20.9, r = [[-q, -q], [q, -q], [q, q], [-q, q]];
    K.box(G, -13.4, -7.3, 7.8, 13.9, E, E + 0.3, DLA);
    for (const [a, b, x, y] of [[-13.6, -13.4, 7.7, 14.0], [-13.6, -7.2, 13.85, 14.05]]) K.box(G, a, b, x, y, E, HT + 0.3, BILA);
    for (let i = 0; i < 4; i++) {
      const [a, b] = r[i], n = r[(i + 1) % 4];
      K.box(S, a - 0.22, a + 0.22, b - 0.22, b + 0.22, E, 17.7, KOV); K.koule(S, a * 1.08, b * 1.08, 17.6, 0.42, KOV);
      K.tram(S, [a, b, 17.6], [n[0], n[1], 17.6], 0.3, 0.3, KOV);
      K.tram(S, [a, b, 17.7], [0, 0, v], 0.3, 0.3, KOV);
      K.tram(S, [(a + n[0]) / 2, (b + n[1]) / 2, 17.7], [0, 0, v], 0.18, 0.18, KOV);
      K.tram(S, [a / 2, b / 2, 19.3], [n[0] / 2, n[1] / 2, 19.3], 0.2, 0.2, KOV);
    }
    K.koule(S, 0, 0, v - 0.2, 0.3, KOV);
  }

  // ===== bílé vikýře: U = rámec na stěně (u podél, t dovnitř)
  const vik = (U, u, w, t0, t1, v, n) => {
    K.box(U, u - w / 2, u + w / 2, t0, t1, E, E + v, BILA);
    K.box(U, u - w / 2 - 0.25, u + w / 2 + 0.25, t0 - 0.3, t1, E + v, E + v + 0.22, BILA);
    K.box(U, u - w / 2 - 0.12, u + w / 2 + 0.12, t0 - 0.15, t1, E + v + 0.22, E + v + 0.4, '#e3e6e3');
    K.okna(U, [u - w / 2, t0], [u + w / 2, t0], { pocet: n, okraj: 0.35, sirka: 0.85, rady: [[E + 0.7, E + v - 0.35]], sklo: SKLO, ram: RAM, ramS: 0.08, parapet: false });
  };
  vik(G, 3.0, 5.0, 0.7, 4.6, 2.9, 4);
  const LEV = G.sub(0, 0, Math.atan2(-5.0, 13.4)), LB = Math.hypot(13.4, 5.0);   // stěna k Telegrafu: u = −LB .. 0
  vik(LEV, -11.8, 1.9, 0.6, 3.4, 2.4, 1); vik(LEV, -8.2, 1.9, 0.6, 3.4, 2.4, 1);
  const PR = G.sub(12.5, 0, Math.PI / 2); vik(PR, 7.0, 4.2, 0.9, 5.2, 3.2, 3);
  const ZAD = G.sub(0, 14.1, Math.PI); vik(ZAD, 5.0, 3.0, 0.3, 4.6, 3.3, 2); vik(ZAD, 1.2, 4.6, -0.1, 5.4, 3.3, 3); vik(ZAD, -4.4, 3.6, 0.3, 4.6, 3.3, 2); vik(ZAD, -9.2, 3.0, 0.3, 4.2, 3.0, 2);
  K.box(G, 4.0, 4.7, 5.7, 6.4, H - 0.6, H + 1.6, ZED, { top: MED }); K.box(G, 8.6, 9.3, 9.6, 10.3, 18, H + 1.0, ZED, { top: MED });

  // ===== JZ průčelí
  const o = { sklo: SKLO, ram: RAM, ramS: 0.1, pricle: RAM, parapet: false };
  const OSY = [7.2, 9.4, 11.6];
  K.okna(G, A, B, { ...o, pozice: OSY, pocet: 3, sirka: 1.2, rady: [[4.95, 6.85], [8.3, 10.2]] });
  K.okna(G, A, B, { ...o, pozice: [1.4, 3.3, 5.2, ...OSY], pocet: 6, sirka: 1.2, rady: [[11.35, 14.0]] });
  K.okna(G, A, B, { ...o, pozice: [1.5, 5.0, ...OSY], pocet: 5, sirka: 1.25, rady: [[1.0, 2.9]], oblouk: 'seg' });
  K.dvere(G, A, B, 3.25, 1.5, 2.9, { h0: 0, oblouk: 'seg', barva: RAM, ram: BILA, ramS: 0.18 });
  for (const u of OSY) {
    for (const h of [4.45, 7.45]) { K.box(G, u - 0.55, u + 0.55, -0.07, 0, h - 0.35 + 0.05, h + 0.4, BILA); K.box(G, u - 0.32, u + 0.32, -0.1, -0.07, h - 0.13, h + 0.23, ZLUT); }
    for (const h of [4.85, 8.2, 6.95, 10.3]) K.box(G, u - 0.75, u + 0.75, -0.13, 0, h - 0.1, h, BILA);
    K.box(G, u - 0.6, u + 0.6, -0.1, -0.06, 11.35, 12.2, '#2f2a28');
  }
  for (const u of [8.3, 10.5, 12.5, 6.1]) K.box(G, u - 0.22, u + 0.22, -0.06, 0, 11.6, 14.0, ZLUT);
  // zaoblený arkýř přes 1. a 2. patro
  {
    const c = 3.3, r = 2.6, d = 1.25, n = 8, pt = (k, z = 0) => { const a = Math.PI * k / n; return [c - Math.cos(a) * (r + z), -Math.sin(a) * (d + z) - (z ? 0 : 0)]; };
    const po = Array.from({ length: n + 1 }, (_, k) => pt(k)), pv = Array.from({ length: n + 1 }, (_, k) => pt(k, 0.22));
    K.hranol(G, [...po, [c + r, 0.1], [c - r, 0.1]], EP - 0.2, K3 + 0.1, ZED);
    for (const [h0, h1] of [[EP - 0.35, EP + 0.1], [7.3, 7.5], [K3 - 0.35, K3 + 0.15]]) K.hranol(G, [...pv, [c + r + 0.2, 0.1], [c - r - 0.2, 0.1]], h0, h1, BILA, { dno: true });
    K.jehlan(G.sub(c, 0), 0, 0, 0.9, 1.35, EP - 1.3, EP - 0.3, 10, BILA, { buf: 'X' });
    for (const k of [1, 3, 4.5, 6]) { const a = pt(k - 0.05 + (k === 4.5 ? -0.5 : 0)), b = pt(k + 1.05 + (k === 4.5 ? -0.5 : 0)); K.okna(G, a, b, { ...o, pocet: 1, sirka: 0.8, rady: [[5.0, 6.9], [8.3, 10.2]], od: 0.08 }); }
    for (let k = 0; k < n; k++) K.box(G.sub(...pt(k + 0.5), Math.atan2(pt(k + 1)[1] - pt(k)[1], pt(k + 1)[0] - pt(k)[0])), -0.55, 0.55, -0.02, 0.05, K3 + 0.15, K3 + 0.95, '#3a3230');
  }
  // ===== stěna k Telegrafu a k SZ: sdružená okna
  const ST = [[4.95, 6.85], [8.3, 10.2], [11.35, 14.0]];
  K.okna(LEV, [-LB, 0], [0, 0], { ...o, pozice: [1.6, 2.7, 5.6, 6.7, 10.0, 11.1], pocet: 6, sirka: 0.85, rady: [[1.2, 3.0], ...ST] });
  for (const u of [3.9, 8.2, 12.8]) K.box(LEV, -LB + u - 0.3, -LB + u + 0.3, -0.06, 0, 11.6, 14.0, ZLUT);
  // ===== SV strana do parku a SZ konec (odhad): pravidelné osy
  for (const h of K.hrany(G, P)) {
    if (h.L < 3 || h.n[1] < 0.2 && h.n[0] > -0.4 || h.n[1] < -0.2) continue;
    const n = Math.max(1, Math.round(h.L / 2.4)); K.okna(G, h.A, h.B, { ...o, pocet: n, okraj: 0.7, sirka: 1.1, rady: [[-3.0, -1.2], [1.0, 3.0], ...ST] });
  }
}
