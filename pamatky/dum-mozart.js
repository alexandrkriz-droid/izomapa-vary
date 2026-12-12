// Dům Mozart (dříve U Tří rudých růží), Stará louka 371/18, přestavba asi 1868 (romantický historismus, snad J. Voigt).
// Řadový dům o čtyřech osách mezi nižším domem Bílý zajíc (370, JZ) a vyšším růžovým domem Stará louka 372 (SV, zelená báň).
// Průčelí do Staré louky (JV) světle mátové s krémovými šambránami a zlatými detaily: přízemí krémové se dvěma výlohami
// a dvěma obloukovými portály, nad ním balkon přes dvě střední osy (kované zábradlí); naznačený dvouosý střední rizalit
// s pilastry se zlatými hlavicemi, ve 2. patře ukončený nízkým trojúhelným frontonem s obloučkovým vlysem; krajní okna
// s frontonky a balustrádovými parapety; ve 3. patře osm sdružených půlkruhových oken pod arkaturou, uprostřed medailon
// s Mozartem; vlys se zlatými terči a zlacené konzoly pod korunní římsou. Břidlicová mansarda se dvěma velkými mátovými
// vikýři (po dvou obloukových oknech, trojúhelné štíty) a třemi malými vikýři výš.
// Podle fotek z Commons (01, 02, 08 průčelí, 03–07 řada z nábřeží), ortofota a laseru DMP 1G (max 20,5 m nad terénem,
// data top 22,8 m nad chodníkem). Rámec K.F: −s = JV (ulice), +s = SZ (svah), +t = JZ (Bílý zajíc), −t = SV (č. 372).
export default function (M, K) {
  const F = K.F;
  const ZED = '#d3e3c9', BILA = '#ede8d6', BILA2 = '#e2dcc8', PARTER = '#e6e0cf', ZLATO = '#cfa94a', SKLO = '#3f4b57', SKLO2 = '#2e353d';
  const BRID = '#50565e', BRID2 = '#5d636b', KOV = '#2d2f33', DREVO = '#b08a55', PLECH = '#7d8389', KOMIN = '#c9c6bc';
  const HS = -2.5;                                  // chodník Staré louky před domem (vůči M.g)
  const z = (h) => HS + h;
  const E = z(17.4), M1 = z(20.8), TOP = z(22.6);   // korunní římsa, zlom mansardy, vrchol

  // půdorys z dat (oid 74d01db0) v rámci K.F
  const P = [[3.57, -2.68], [8.56, -2.8], [8.48, 5.43], [3.75, 4.48], [1.75, 4.68], [1.75, 3.91], [-0.88, 4], [-0.76, 4.67],
    [-5.72, 4.48], [-5.57, 5.06], [-8.35, 5.43], [-8.57, -5.43], [2.74, -4.9]];
  K.hranol(F, P, K.dno, E, ZED, { vicko: false });

  const dirOf = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return { L, d: [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ang: Math.atan2(B[1] - A[1], B[0] - A[0]) }; };
  const subOn = (A, B, u) => { const { d, ang } = dirOf(A, B); return F.sub(A[0] + d[0] * u, A[1] + d[1] * u, ang); };   // s' podél zdi, −t' ven
  const UA = [-8.35, 5.43], UB = [-8.57, -5.43];   // uliční čára: JZ roh (vlevo při pohledu z ulice) -> SV roh
  const G0 = subOn(UA, UB, 0), L = dirOf(UA, UB).L;
  const GU = (u) => subOn(UA, UB, u);
  const pas = (h, v, k, col = BILA, u0 = 0, u1 = L) => K.box(G0, u0, u1, -k, 0.02, h, h + v, col);
  const OSY = [1.55, 4.15, 6.7, 9.3], RIZ = [2.85, 8.0];
  const okna = (poz, rady, o = {}) => K.okna(F, UA, UB, { pozice: poz, pocet: poz.length, sirka: 1.15, rady, sklo: SKLO, ram: BILA, ramS: 0.14, pricle: '#f2f0e8', ...o });
  const balustr = (u0, u1, h, v = 0.75) => {                // balustrádový parapet: deska, kuželky, madlo
    K.box(G0, u0, u1, -0.3, 0.02, h - 0.12, h, BILA);
    for (let u = u0 + 0.14; u < u1 - 0.05; u += 0.26) K.box(G0, u - 0.06, u + 0.06, -0.24, -0.12, h, h + v - 0.12, BILA2);
    K.box(G0, u0, u1, -0.3, 0.02, h + v - 0.12, h + v, BILA);
  };

  // ===== přízemí: krémový parter, dvě výlohy a dva obloukové portály (dřevěné dveře)
  pas(K.dno, -K.dno + z(0.5), 0.06, '#9d988c');
  K.box(G0, 0, L, -0.15, 0.02, z(0.5), z(4.4), PARTER);
  K.okna(F, UA, UB, { pozice: [1.45, 6.75], pocet: 2, sirka: 2.0, rady: [[z(0.7), z(3.3)]], oblouk: 'seg', sklo: SKLO2, ram: DREVO, ramS: 0.1, parapet: false, sviti: 0.8, od: 0.17 });
  for (const u of [4.0, 9.45]) K.dvere(F, UA, UB, u, 1.35, z(2.8), { h0: z(0.15), oblouk: 'pul', barva: DREVO, ram: BILA2, ramS: 0.2, od: 0.17 });
  pas(z(4.4), 0.35, 0.3, BILA2);
  // balkon nad dvěma středními osami: deska na konzolách, kované zábradlí se zlatým medailonem
  {
    const u0 = RIZ[0] + 0.2, u1 = RIZ[1] - 0.2, k = 1.0, h = z(4.8);
    K.box(G0, u0, u1, -k, 0.02, h - 0.25, h, '#cfcabb');
    for (const u of [u0 + 0.35, (u0 + u1) / 2, u1 - 0.35]) K.box(G0, u - 0.15, u + 0.15, -0.8, 0.02, h - 0.85, h - 0.25, '#cfcabb');
    K.box(G0, u0, u1, -k, -k + 0.06, h + 0.94, h + 1.0, KOV);
    for (let u = u0 + 0.12; u < u1; u += 0.22) K.box(G0, u - 0.022, u + 0.022, -k, -k + 0.05, h, h + 1.0, KOV);
    for (const u of [u0, u1]) K.box(G0, u - 0.03, u + 0.03, -k, 0.02, h, h + 1.0, KOV);
    K.box(G0, (u0 + u1) / 2 - 0.25, (u0 + u1) / 2 + 0.25, -k - 0.04, -k, h + 0.3, h + 0.85, ZLATO);
  }

  // ===== 1. patro: střední okna v rizalitu (vyšší, se záklenkem), krajní se segmentovými frontonky; pilastry se zlatými hlavicemi
  okna([OSY[1], OSY[2]], [[z(5.4), z(7.9)]], { oblouk: 'seg', sirka: 1.25, parapet: false });
  okna([OSY[0], OSY[3]], [[z(5.6), z(7.8)]], { parapet: true });
  balustr(0.3, 2.75, z(4.8), 0.7); balustr(8.1, L - 0.3, z(4.8), 0.7);
  for (const u of [OSY[0], OSY[3]]) {
    const G = GU(u);
    K.box(G, -0.85, 0.85, -0.3, 0.02, z(8.25), z(8.45), BILA);
    K.stit(G, [-0.85, -0.1], [0.85, -0.1], z(8.45), 0.45, BILA, 'pul', { tl: 0.22, od: 0.0, rimsa: false });
    for (const x of [-0.8, 0.8]) K.box(G, x - 0.08, x + 0.08, -0.26, 0.02, z(7.85), z(8.25), ZLATO);
  }
  K.pilastry(F, UA, UB, [RIZ[0], (RIZ[0] + RIZ[1]) / 2, RIZ[1]], 0.42, 0.14, z(4.75), z(8.3), BILA);
  for (const u of [RIZ[0], (RIZ[0] + RIZ[1]) / 2, RIZ[1]]) K.box(GU(u), -0.3, 0.3, -0.22, 0.02, z(7.85), z(8.35), ZLATO);
  K.box(G0, RIZ[0] - 0.1, RIZ[1] + 0.1, -0.28, 0.02, z(8.35), z(8.75), BILA);          // kladí rizalitu (deska s nápisem bez textu)

  // ===== 2. patro: balustrádové parapety, okna se šambránami, krajní s trojúhelnými frontonky, rizalit s nízkým frontonem
  balustr(0.6, 2.5, z(8.9), 0.65); balustr(8.35, L - 0.6, z(8.9), 0.65); balustr(RIZ[0] + 0.15, RIZ[1] - 0.15, z(8.9), 0.65);
  okna(OSY, [[z(9.65), z(11.7)]], { parapet: false });
  K.pilastry(F, UA, UB, [RIZ[0], (RIZ[0] + RIZ[1]) / 2, RIZ[1]], 0.4, 0.12, z(9.55), z(12.2), BILA);
  for (const u of [OSY[0], OSY[3]]) {
    const G = GU(u);
    K.box(G, -0.85, 0.85, -0.28, 0.02, z(12.0), z(12.2), BILA);
    K.stit(G, [-0.85, -0.08], [0.85, -0.08], z(12.2), 0.5, BILA, 'troj', { tl: 0.2, od: 0.0, rimsa: false });
    for (const x of [-0.75, 0.75]) K.box(G, x - 0.07, x + 0.07, -0.24, 0.02, z(11.7), z(12.0), ZLATO);
  }
  {
    const G = GU((RIZ[0] + RIZ[1]) / 2), w = RIZ[1] - RIZ[0] + 0.3;
    K.box(G, -w / 2, w / 2, -0.32, 0.02, z(12.2), z(12.55), BILA);
    for (let x = -w / 2 + 0.25; x < w / 2 - 0.1; x += 0.36) K.box(G, x - 0.12, x + 0.12, -0.2, 0.02, z(12.05), z(12.2), BILA2);   // obloučkový vlys
    K.stit(G, [-w / 2, -0.12], [w / 2, -0.12], z(12.55), 0.85, BILA, 'troj', { tl: 0.25, od: 0.0, rimsa: false });
    K.box(G, -0.1, 0.1, -0.4, -0.35, z(12.85), z(13.05), ZLATO);
  }
  pas(z(13.15), 0.22, 0.25);

  // ===== 3. patro: sdružená půlkruhová okna pod arkaturou, medailon s Mozartem
  const PARY = [1.25, 3.6, 7.25, 9.6];
  const pary = PARY.flatMap((u) => [u - 0.47, u + 0.47]);
  okna(pary, [[z(13.75), z(14.85)]], { sirka: 0.72, oblouk: 'pul', ram: null, parapet: false, pricle: false });
  for (const u of PARY) {                                      // arkatura: oblouk nad dvojicí
    const r = 1.05, prof = [];
    for (let i = 0; i <= 10; i++) { const a = Math.PI * (1 - i / 10); prof.push([u + Math.cos(a) * r, z(14.9) + Math.sin(a) * r * 0.62]); }
    K.lem(F, UA, UB, prof, BILA, 0.13, 0.12, -0.02);
    K.box(GU(u), -0.06, 0.06, -0.12, 0.02, z(13.7), z(14.95), BILA);
  }
  K.box(G0, 0.15, L - 0.15, -0.16, 0.02, z(13.55), z(13.72), BILA);
  { const G = GU(L / 2); K.box(G, -0.38, 0.38, -0.14, 0.02, z(14.0), z(14.8), BILA); K.box(G, -0.2, 0.2, -0.2, -0.1, z(14.15), z(14.6), ZLATO); }
  // vlys se zlatými terči a konzolová korunní římsa
  pas(z(15.55), 0.12, 0.12);
  for (const u of [1.8, 4.1, 6.75, 9.05]) K.box(GU(u), -0.18, 0.18, -0.1, 0.02, z(15.9), z(16.25), ZLATO);
  pas(z(16.5), 0.2, 0.22);
  for (let u = 0.35; u < L; u += 0.72) K.box(GU(u), -0.1, 0.1, -0.5, 0.02, z(16.7), z(17.05), ZLATO);
  pas(z(17.05), 0.35, 0.62, BILA2);

  // ===== zadní strana do svahu (SZ) a dvůr: jednoduše okna po patrech
  const ZR = [[z(5.6), z(7.6)], [z(9.4), z(11.3)], [z(13.0), z(14.8)]];
  K.okna(F, [8.56, -2.8], [8.48, 5.43], { pocet: 3, sirka: 1.0, rady: ZR, sklo: SKLO, ram: null, parapet: false });
  K.okna(F, [2.74, -4.9], [3.57, -2.68], { pocet: 1, sirka: 0.9, rady: ZR.slice(1), sklo: SKLO, ram: null, parapet: false, okraj: 0.6 });
  K.rimsa(F, [[3.4, -2.75], [8.56, -2.8], [8.48, 5.0], [3.4, 4.6]], E - 0.35, 0.35, 0.25, BILA);

  // ===== střecha: břidlicová mansarda nad předním traktem (strmé plochy do ulice i k sousedům), nízká valba nad zadním
  const S0 = -8.45, S1 = 3.3, T0 = -5.2, T1 = 4.9, k = 1.15, k2 = 2.6;
  const A0 = [[S0 - 0.35, T0], [S1, T0], [S1, T1], [S0 - 0.35, T1]];
  const I1 = [[S0 + k, T0 + 0.6], [S1 - k, T0 + 0.6], [S1 - k, T1 - 0.6], [S0 + k, T1 - 0.6]];
  const I2 = [[S0 + k2, T0 + 1.9], [S1 - k2, T0 + 1.9], [S1 - k2, T1 - 1.9], [S0 + k2, T1 - 1.9]];
  const awR = [1, F.P(0, 0, M1)[1], F.P(0, 0, E)[1], 0];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    K.quad('R', F, [...A0[i], E + 0.05], [...A0[j], E + 0.05], [...I1[j], M1], [...I1[i], M1], BRID, awR);
    K.quad('R', F, [...I1[i], M1], [...I1[j], M1], [...I2[j], TOP], [...I2[i], TOP], BRID2);
  }
  K.deska(F, I2, TOP, '#666c73', { buf: 'R' });
  K.valba(F, S1 - 0.4, 8.56, -2.8, 5.2, E, 2.6, BRID, { presah: 0.25, valba: [0, 2.5] });
  for (const [s, t] of [[-1.2, 4.1], [0.8, -4.3], [5.6, 4.3], [-2.5, -4.4]]) K.box(F, s - 0.32, s + 0.32, t - 0.4, t + 0.4, E + 1.5, TOP + 0.35, KOMIN, { top: '#3d3936' });

  // velké vikýře nad krajními páry os: mátové čelo s pilastry, dvě oblouková okna, trojúhelný štít
  for (const u of [3.0, 7.86]) {
    const G = GU(u), w = 3.6, d0 = 0.05, d1 = 2.4, h1 = E + 2.2;
    K.box(G, -w / 2, w / 2, d0, d1, E - 0.1, h1, ZED);
    K.okna(G, [-w / 2, d0], [w / 2, d0], { pozice: [w / 2 - 0.75, w / 2 + 0.75], pocet: 2, sirka: 0.9, rady: [[E + 0.35, E + 1.5]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: '#f2f0e8' });
    K.pilastry(G, [-w / 2, d0], [w / 2, d0], [0.15, w / 2, w - 0.15], 0.3, 0.1, E, h1, BILA);
    K.box(G, -w / 2 - 0.12, w / 2 + 0.12, d0 - 0.22, d1, h1 - 0.25, h1, BILA);
    K.stit(G, [-w / 2 - 0.1, d0 - 0.1], [w / 2 + 0.1, d0 - 0.1], h1, 0.95, BILA, 'troj', { tl: 0.3, od: 0.0, rimsa: false });
    K.sedlo(G, -w / 2, w / 2, d0, d1 + 0.4, h1, 0.95, BRID, { osa: 't', presah: 0.1, stit: false, tasky: false });
    K.box(G, -0.12, 0.12, d0 - 0.15, d0, h1 + 0.25, h1 + 0.5, ZLATO);
  }
  // malé vikýře v horní části mansardy
  for (const u of [2.5, L / 2, 8.35]) {
    const G = GU(u), w = 1.35, d0 = 1.3, d1 = 3.2, h0 = M1 - 0.25, h1 = M1 + 1.05;
    K.box(G, -w / 2, w / 2, d0, d1, h0, h1, BILA2);
    K.okna(G, [-w / 2, d0], [w / 2, d0], { pocet: 1, sirka: 0.8, rady: [[h0 + 0.3, h1 - 0.15]], sklo: SKLO, ram: null, parapet: false, pricle: '#f2f0e8' });
    K.sedlo(G, -w / 2, w / 2, d0 - 0.1, d1, h1, 0.75, BRID, { osa: 't', presah: 0.12, stit: BRID, tasky: false });
  }
}
