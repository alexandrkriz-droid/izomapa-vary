// Dům Felix Zawojski, Tržiště 29/9, 1899–1901, K. Haybäck, secese. Úzký řadový dům mezi nižším domem Tržiště 28 (S, oid eccc054f,
// pod ním je Černý orel 27) a vyšším domem Tržiště 30 (J, oid 35e9b5cb). Průčelí do Tržiště míří na ZSZ (od mapy šikmo vidět),
// zadní strana k Teplé. Krémová omítka se zlatými secesními ornamenty a zelenými kovanými zábradlími a konzolami: vysoké přízemí
// s výlohami ve zlatých rámech a tmavým žulovým soklem, nad ním dlouhý balkon přes celou šířku, ve 2. a 3. patře balkonky
// v krajních dvojicích os, uprostřed arkýř na konzolách, který nad římsou pokračuje věžičkou s obloukovým oknem a tmavou kupolí
// se zlatou korunou. Tmavá mansarda se dvěma vikýři se zaoblenými štíty. Nápisy (jméno domu, hotel, výlohy) vynechány.
// Podle fotek z Commons (03, 07, 10 průčelí, 06, 09 podkroví a věžička, 04, 08 detail zábradlí), ortofota a laseru (max 27,9 m – koruna).
// Napárování: oid 4d2ab0b1 (Tržiště 29); původní 0a5fbe0b = Tržiště 27 = Černý orel (hotový model modelar-p).
// Rámec K.F: +t = ZSZ (ulice), +s = SSV (soused 28), −s = JJZ (soused 30). Terén rovný (M.g = chodník).
export default function (M, K) {
  const F = K.F;
  const KREM = '#ece5d0', KREM2 = '#dfd6bd', ZLATO = '#cfae58', ZELEN = '#4d8573', ZULA = '#2b2c2e', SKLO = '#3e4a57', SKLO2 = '#2b3239';
  const MANS = '#3a3d42', KUPOLE = '#46413d', KOMIN = '#9a7060';
  const E = 19.5, MT = E + 3.0;                         // korunní římsa, horní hrana mansardy

  // půdorys z dat (oid 4d2ab0b1), proti směru hodin; průčelí = hrana UA (S konec) -> UB (J konec)
  const P = [[-5.21, 7.13], [-7.59, -5.7], [-3.78, -6.74], [7.6, -7.14], [7.4, 7.13]];
  const UA = [7.4, 7.13], UB = [-5.21, 7.13];
  K.hranol(F, P, K.dno, E, KREM, { vicko: false });
  const dirOf = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return { L, d: [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ang: Math.atan2(B[1] - A[1], B[0] - A[0]) }; };
  const subOn = (A, B, u) => { const { d, ang } = dirOf(A, B); return F.sub(A[0] + d[0] * u, A[1] + d[1] * u, ang); };   // s' podél zdi, −t' ven
  const G0 = subOn(UA, UB, 0), L = dirOf(UA, UB).L;
  const pas = (h, v, k, u0 = 0, u1 = L, col = KREM2) => K.box(G0, u0, u1, -k, 0.02, h, h + v, col);
  const OSY = [1.9, 3.9, 8.8, 10.7], AR = [5.2, 7.9], AC = (AR[0] + AR[1]) / 2;
  const zabradli = (u0, u1, k, h, v = 1.0) => {
    K.box(G0, u0, u1, -k, 0.02, h - 0.25, h, KREM);
    K.box(G0, u0, u1, -k, -k + 0.07, h + v - 0.07, h + v, ZELEN);
    for (let u = u0 + 0.1; u < u1; u += 0.26) K.box(G0, u - 0.025, u + 0.025, -k, -k + 0.05, h, h + v, ZELEN);
  };

  // ===== přízemí: žulový sokl, výlohy ve zlatých rámech, mezipatro
  K.box(G0, 0, L, -0.12, 0.02, K.dno, 2.8, ZULA);
  K.okna(F, UA, UB, { pozice: [1.3, 3.9, 6.5, 8.9, 11.0], pocet: 5, sirka: 1.8, rady: [[0.4, 2.7]], sklo: SKLO2, ram: ZLATO, ramS: 0.1, parapet: false, sviti: 0.8, od: 0.13 });
  K.okna(F, UA, UB, { pozice: [1.3, 3.9, 6.5, 8.9, 11.0], pocet: 5, sirka: 1.6, rady: [[3.1, 5.8]], sklo: SKLO2, ram: ZLATO, ramS: 0.1, parapet: false, sviti: 0.6 });
  pas(6.4, 0.5, 0.3, 0, L, KREM);

  // ===== 1. patro: dlouhý balkon přes celou šířku, okna se zlatými římsami
  zabradli(0.3, L - 0.3, 1.0, 7.4, 1.1);
  for (const u of [AR[0], AR[1]]) K.box(subOn(UA, UB, u), -0.25, 0.25, -0.9, 0.02, 6.4, 7.15, KREM);
  K.okna(F, UA, UB, { pozice: [...OSY.slice(0, 2), AC, ...OSY.slice(2)], pocet: 5, sirka: 1.15, rady: [[8.5, 10.3]], sklo: SKLO, ram: KREM2, ramS: 0.15, pricle: '#f2efe6' });
  for (const u of [...OSY.slice(0, 2), ...OSY.slice(2)]) K.box(subOn(UA, UB, u), -0.75, 0.75, -0.2, 0.02, 10.55, 10.8, ZLATO);
  for (const du of [-1.15, 1.15]) K.koule(subOn(UA, UB, AC + du), 0, -0.35, 9.2, 0.3, ZLATO);           // zlaté koule pod arkýřem

  // ===== arkýř uprostřed (od 2. patra), nad římsou věžička s kopulí
  const AK = 0.75;
  K.box(G0, AR[0], AR[1], -AK, 0.02, 10.9, E, KREM);
  K.box(G0, AR[0] + 0.2, AR[1] - 0.2, -AK - 0.05, -AK + 0.05, 10.9, 11.4, ZLATO);
  for (const u of [AR[0] + 0.35, AR[1] - 0.35]) K.box(G0, u - 0.25, u + 0.25, -AK + 0.05, 0.02, 9.9, 10.9, KREM);   // konzoly
  K.okna(G0, [AR[0], -AK], [AR[1], -AK], { pozice: [1.35], pocet: 1, sirka: 1.6, rady: [[12.0, 13.8]], oblouk: 'pul', sklo: SKLO, ram: ZLATO, ramS: 0.12, pricle: '#f2efe6' });
  K.box(G0, AR[0] + 0.4, AR[1] - 0.4, -AK - 0.04, -AK + 0.02, 14.9, 15.4, '#7f97a4');                     // keramický štítek nad oknem
  K.okna(G0, [AR[0], -AK], [AR[1], -AK], { pozice: [1.35], pocet: 1, sirka: 1.9, rady: [[15.9, 17.7]], sklo: SKLO, ram: KREM2, ramS: 0.12, pricle: '#f2efe6' });
  const GT = subOn(UA, UB, AC);
  K.box(GT, -1.3, 1.3, -AK, 2.0, E - 0.2, E + 3.6, KREM);
  K.okna(GT, [-1.3, -AK], [1.3, -AK], { pozice: [1.3], pocet: 1, sirka: 1.2, rady: [[E + 0.5, E + 2.1]], oblouk: 'pul', sklo: SKLO, ram: ZLATO, ramS: 0.2, parapet: false });
  K.stit(GT, [-1.3, -AK], [1.3, -AK], E + 3.0, 0.7, KREM, 'pul', { tl: 0.3, od: -0.05, lem: ZLATO });
  for (const x of [-1.25, 1.25]) K.box(GT, x - 0.25, x + 0.25, -AK - 0.25, -AK + 0.25, E + 2.6, E + 3.3, ZELEN);   // zelené maskarony
  K.kupole(GT, 0, 0.6, 1.25, E + 3.6, 2.3, KUPOLE, { n: 12 });
  K.box(GT, -0.12, 0.12, 0.48, 0.72, E + 5.8, E + 6.6, KUPOLE);
  K.jehlan(GT, 0, 0.6, 0.42, 0.25, E + 6.6, E + 7.3, 8, ZLATO, { buf: 'X' });                             // koruna
  K.jehlan(GT, 0, 0.6, 0.1, 0.02, E + 7.3, E + 8.0, 6, ZLATO, { buf: 'X' });

  // ===== 2. a 3. patro: okna, balkonky v krajních dvojicích os, zlaté vlysy, zelené konzoly
  K.okna(F, UA, UB, { pozice: OSY, pocet: 4, sirka: 1.15, rady: [[11.8, 13.6], [15.6, 17.4]], sklo: SKLO, ram: KREM2, ramS: 0.15, pricle: '#f2efe6' });
  zabradli(OSY[1] - 0.9, AR[0] - 0.05, 0.9, 11.6); zabradli(AR[1] + 0.05, OSY[2] + 0.9, 0.9, 11.6);
  zabradli(OSY[0] - 0.9, OSY[1] + 0.9, 0.95, 15.4); zabradli(OSY[2] - 0.9, OSY[3] + 0.9, 0.95, 15.4);
  for (const [u0, u1] of [[0.3, AR[0]], [AR[1], L - 0.3]]) {
    K.box(G0, u0, u1, -0.05, 0.02, 14.2, 14.9, ZLATO);
    K.box(G0, u0, u1, -0.05, 0.02, 17.9, 18.9, ZLATO);                                                    // zlatý vlys pod římsou
    for (let u = u0 + 0.4; u < u1; u += 1.0) K.box(G0, u - 0.06, u + 0.06, -0.55, -0.05, 17.6, 19.2, ZELEN);
  }
  pas(E - 0.3, 0.4, 0.7);

  // ===== mansarda (tmavá), vikýře se zaoblenými štíty, komíny
  const D0 = K.odsad(P, 0.05), D1 = K.odsad(P, -2.0);
  const aw = [1, F.P(0, 0, MT)[1], F.P(0, 0, E)[1], 0];
  for (let i = 0; i < P.length; i++) {
    const j = (i + 1) % P.length;
    K.quad('R', F, [...D0[i], E + 0.1], [...D0[j], E + 0.1], [...D1[j], MT], [...D1[i], MT], MANS, aw);
  }
  K.deska(F, D1, MT, K.sv(MANS, 1.1), { buf: 'R' });
  for (const u of [2.9, 9.75]) {
    const G = subOn(UA, UB, u);
    K.box(G, -0.85, 0.85, 0.35, 2.2, E, E + 2.1, MANS);
    K.okna(G, [-0.85, 0.35], [0.85, 0.35], { pocet: 1, sirka: 0.9, rady: [[E + 0.4, E + 1.7]], oblouk: 'pul', sklo: SKLO, ram: KREM, ramS: 0.1, parapet: false });
    K.stit(G, [-0.95, 0.3], [0.95, 0.3], E + 2.1, 0.6, MANS, 'pul', { tl: 0.3, od: 0, rimsa: false });
    K.box(G, -0.95, 0.95, 0.35, 2.2, E + 2.1, E + 2.25, MANS);
  }
  for (const [s, t] of [[6.2, -2.0], [-4.5, -3.5]]) K.box(F, s - 0.4, s + 0.4, t - 0.4, t + 0.4, MT - 1.0, MT + 1.4, KOMIN, { top: '#3d3936' });

  // ===== zadní strana k Teplé: řady oken
  for (const [A, B] of [[P[1], P[2]], [P[2], P[3]]]) K.okna(F, A, B, { rady: [[1.2, 3.4], [8.5, 10.3], [11.8, 13.6], [15.6, 17.4]], rozestup: 2.6, sirka: 1.1, sklo: SKLO, ram: KREM2, ramS: 0.12, parapet: false });
}
