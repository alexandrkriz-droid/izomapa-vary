// Dům Bílý zajíc, Stará louka 370/20 (Goethe zde bydlel 1785). Řadový dům o pěti osách mezi vyšším domem Mozart (371, SV)
// a nízkou budovou s červenou střechou (JZ). Průčelí do Staré louky (JV): přízemí s tmavým žulovým obkladem a výlohami
// lékárny, mezanin v tmavém dřevěném rámu s bílými okny, nad ním žlutá omítka se dvěma patry oken, lizénovými rámy a
// zapuštěnými poli, balkon přes tři střední osy na konzolách, dva bílé reliéfy zajíce po stranách balkonu, korunní římsa se
// zubořezem. Nad ní podkrovní patro se třemi trojúhelnými štíty (krajní dvouosé, střední jednoosý, v každém rozeta),
// za nimi břidlicová sedlová střecha. Reklamní nápisy lékárny záměrně vynechány (jen tmavé pásy mezi okny mezaninu).
// Podle fotek z Commons 01–08 (01 a 07 čelně, 06 s domem Mozart), ortofota a laseru DMP 1G (max 15,9 m nad mediánem
// terénu = asi 18,8 m nad chodníkem, data top − base 18,5 m; dva vrcholy = přední a zadní střecha).
// Rámec K.F: −s = JV (ulice), +s = SZ (svah), +t = JZ (nízký soused), −t = SV (dům Mozart).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e8d6a6', BILA = '#f2ead2', LIZ = '#efe0b6', TMAVA = '#2b2d2f', ZULA = '#34363a', SKLO = '#3f4b57', SKLO2 = '#2e353d';
  const BRID = '#50565e', PLECH = '#6c737a', KOV = '#2d2f33', KOMIN = '#c9c6bc';
  const HS = K.vyskaF(F, -9.6, 0.6);                // chodník Staré louky před domem (vůči M.g)
  const z = (h) => HS + h;
  const E = z(14.4);                                // korunní římsa

  // půdorys z dat (oid f26f9d2a) v rámci K.F
  const P = [[3.71, -5.11], [8.41, -4.04], [8, 4.81], [4.46, 5.73], [-7.93, 5.73], [-8.41, -4.45], [-5.63, -4.76], [-5.76, -5.34],
    [-0.81, -5.03], [-0.91, -5.7], [1.72, -5.73], [1.7, -4.96]];
  K.hranol(F, P, K.dno, E, ZED, { vicko: false });

  const dirOf = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return { L, d: [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ang: Math.atan2(B[1] - A[1], B[0] - A[0]) }; };
  const subOn = (A, B, u) => { const { d, ang } = dirOf(A, B); return F.sub(A[0] + d[0] * u, A[1] + d[1] * u, ang); };   // s' podél zdi, −t' ven
  const UA = [-7.93, 5.73], UB = [-8.41, -4.45];   // uliční čára: JZ roh (vlevo z ulice) -> SV roh (k domu Mozart)
  const G0 = subOn(UA, UB, 0), L = dirOf(UA, UB).L;
  const GU = (u) => subOn(UA, UB, u);
  const pas = (h, v, k, col = BILA, u0 = 0, u1 = L) => K.box(G0, u0, u1, -k, 0.02, h, h + v, col);
  const OSY = [1.3, 2.95, 4.85, 6.75, 8.6].map((u) => u * L / 10.2);
  const okna = (poz, rady, o = {}) => K.okna(F, UA, UB, { pozice: poz, pocet: poz.length, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.1, pricle: '#f4f2ea', parapet: false, ...o });

  // ===== přízemí: tmavá žula a výlohy lékárny, vchod u SV kraje; mezanin v tmavém rámu s bílými okny
  K.box(G0, -0.05, L + 0.05, -0.22, 0.02, K.dno, z(3.9), ZULA);
  K.okna(F, UA, UB, { pozice: [2.6, 6.3], pocet: 2, sirka: 3.3, rady: [[z(0.3), z(3.4)]], sklo: SKLO2, ram: '#d8d4c8', ramS: 0.08, parapet: false, sviti: 0.9, od: 0.24 });
  K.dvere(F, UA, UB, 9.0, 1.1, z(2.6), { h0: z(0.1), barva: '#4a3426', ram: ZULA, ramS: 0.1, od: 0.24 });
  K.box(G0, -0.05, L + 0.05, -0.5, 0.02, z(3.75), z(3.95), '#24282a');                 // markýza / římsa nad výlohami (bez nápisů)
  K.box(G0, 0.1, L - 0.1, -0.16, 0.02, z(3.95), z(6.6), TMAVA);
  okna(OSY, [[z(4.35), z(6.3)]], { sirka: 1.0, ram: '#eeeeea', ramS: 0.08, od: 0.18 });
  K.box(G0, 0.1, L - 0.1, -0.24, 0.02, z(6.6), z(6.8), '#3b3d40');

  // ===== patra: lizénové rámy, zapuštěná pole pod okny, okna se šambránami a parapetními římsami
  K.pilastry(F, UA, UB, [0.15, L - 0.15], 0.45, 0.14, z(6.8), E - 0.3, LIZ);
  K.pilastry(F, UA, UB, [2.1, 3.9, 5.8, 7.7].map((u) => u * L / 10.2), 0.18, 0.06, z(6.8), E - 0.6, LIZ);
  okna(OSY, [[z(8.0), z(9.85)], [z(11.4), z(13.1)]]);
  for (const h of [7.85, 11.25]) for (const u of OSY) K.box(GU(u), -0.68, 0.68, -0.14, 0.02, z(h - 0.2), z(h), BILA);   // parapetní římsy
  for (const u of OSY) {
    K.box(GU(u), -0.62, 0.62, -0.12, 0.02, z(10.05), z(10.25), BILA);                // nadokenní římsy 1. patra
    K.box(GU(u), -0.45, 0.45, -0.06, 0.02, z(10.5), z(11.0), LIZ);                   // zapuštěná pole pod okny 2. patra
  }
  pas(z(10.4), 0.12, 0.06, LIZ);
  // balkon přes tři střední osy na konzolách, kované zábradlí; reliéfy zajíce po stranách
  {
    const u0 = OSY[1] - 1.0, u1 = OSY[3] + 1.0, k = 1.2, h = z(7.35);
    K.box(G0, u0, u1, -k, 0.02, h - 0.3, h, '#e9dcb8');
    for (let u = u0 + 0.3; u < u1; u += 0.85) K.box(G0, u - 0.12, u + 0.12, -0.9, 0.02, h - 0.85, h - 0.3, '#e9dcb8');
    K.box(G0, u0, u1, -k, -k + 0.06, h + 0.94, h + 1.0, KOV);
    for (let u = u0 + 0.12; u < u1; u += 0.22) K.box(G0, u - 0.022, u + 0.022, -k, -k + 0.05, h, h + 1.0, KOV);
    for (const u of [u0, u1]) K.box(G0, u - 0.03, u + 0.03, -k + 0.02, 0.02, h, h + 1.0, KOV);
    for (const u of [OSY[0], OSY[4]]) K.box(GU(u), -0.32, 0.32, -0.08, 0.02, z(6.95), z(7.6), '#f6f4ee');
  }
  // korunní římsa se zubořezem
  pas(E - 0.75, 0.15, 0.12);
  for (let u = 0.3; u < L; u += 0.35) K.box(GU(u), -0.07, 0.07, -0.2, 0.02, E - 0.6, E - 0.45, BILA);
  pas(E - 0.45, 0.25, 0.3); pas(E - 0.2, 0.25, 0.55, '#ece2c4');
  K.box(G0, -0.1, L + 0.1, -0.6, 0.02, E + 0.05, E + 0.16, PLECH);                     // oplechování římsy

  // ===== zadní strana a štítové zdi: jednoduše
  const ZR = [[z(8.0), z(9.8)], [z(11.4), z(13.0)]];
  K.okna(F, [8.41, -4.04], [8, 4.81], { pocet: 3, sirka: 1.0, rady: ZR, sklo: SKLO, ram: null, parapet: false });
  K.rimsa(F, [[3.71, -5.11], [8.41, -4.04], [8, 4.81], [4.46, 5.73]].reverse(), E - 0.35, 0.35, 0.2, BILA);

  // ===== střecha: přední sedlo (hřeben souběžně s ulicí), zadní nižší sedlo nad dvorním traktem
  K.sedlo(F, -8.5, 1.6, -5.1, 5.7, E, 4.3, BRID, { osa: 't', presah: 0.3, stit: ZED, tasky: false });
  K.sedlo(F, 1.6, 8.3, -4.3, 5.3, E, 3.5, BRID, { osa: 't', presah: 0.25, stit: ZED, tasky: false });
  for (const [s, t] of [[-3.2, 5.0], [1.6, -4.4], [5.0, 3.0]]) K.box(F, s - 0.3, s + 0.3, t - 0.35, t + 0.35, E + 2.0, E + 4.8, KOMIN, { top: '#3d3936' });

  // ===== podkrovní patro se třemi trojúhelnými štíty (zwerchhaus) na líci průčelí
  const STITY = [[0.75, 3.6, 2], [3.85, 5.85, 1], [6.15, 9.35, 2]].map(([a, b, n]) => [a * L / 10.2, b * L / 10.2, n]);
  const hS = E + 2.6;                                // pata štítů
  for (const [a, b, n] of STITY) {
    const w = b - a, G = GU((a + b) / 2), d0 = 0.35, d1 = 4.0;
    K.box(G, -w / 2, w / 2, d0, d1, E, hS, ZED);
    const poz = n === 2 ? [w * 0.29, w * 0.71] : [w / 2];
    K.okna(G, [-w / 2, d0], [w / 2, d0], { pozice: poz, pocet: n, sirka: 0.95, rady: [[E + 0.5, E + 2.15]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: '#f4f2ea' });
    K.box(G, -w / 2 - 0.08, w / 2 + 0.08, d0 - 0.15, d0 + 0.02, hS - 0.18, hS, BILA);
    const v = w > 2.5 ? 1.45 : 1.1;
    K.stit(G, [-w / 2, d0], [w / 2, d0], hS, v, ZED, 'troj', { tl: 0.3, od: 0.0, lem: BILA });
    K.box(G, -0.2, 0.2, d0 - 0.12, d0, hS + v * 0.35, hS + v * 0.35 + 0.4, BILA);   // rozeta
    K.sedlo(G, -w / 2, w / 2, d0, d1, hS, v, BRID, { osa: 't', presah: 0.12, stit: false, tasky: false });
  }
  for (const u of [3.73, 6.0].map((x) => x * L / 10.2)) K.box(GU(u), -0.07, 0.07, 0.2, 0.34, E, hS + 0.3, PLECH);   // svody mezi štíty
}
