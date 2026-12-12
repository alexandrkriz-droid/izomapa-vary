// Dům Madrid (dříve Zelený kříž / Grüner Papagei), Stará louka 341/34, přestavba 1870–71 spolu se sousedním domem
// Dobrý pastýř (342, SV, zelený). Úzký pětipodlažní řadový dům se čtyřosým růžovým průčelím do Staré louky (JV):
// přízemí s tmavým dřevěným obchodním portálem, nad ním krémová páska; v 1. patře okna se zaoblenými šambránami
// a ornamentálními poparapetními poli, ve 2. patře totéž pod průběžnou římsou, ve 3. patře okna na konzolkových
// parapetech, ve 4. patře zubořezový pás pod okny, vlys s terči a konzolová korunní římsa. Nízká sedlová střecha
// z pálených tašek s hřebenem souběžně s ulicí, cihlový komín. Nápisy (MADRID, reklamy obchodu) záměrně vynechány.
// Podle fotek z Commons (01 čelně, 04–05 s domem Dobrý pastýř, 06 detail oken, 02–03 historické), ortofota a laseru
// DMP 1G (vrchol uprostřed hloubky domu; data top 20,6 m nad chodníkem).
// Rámec K.F: −s = JV (ulice), +s = SZ (svah), +t = JZ (dům č. 340), −t = SV (Dobrý pastýř č. 342).
export default function (M, K) {
  const F = K.F;
  const ZED = '#dcb0a4', BILA = '#efe6d2', BILA2 = '#e6dac2', ORN = '#c4897c', SKLO = '#3f4b57', SKLO2 = '#2e353d';
  const DREVO = '#4a2e22', TASKY = '#8e4c3a', KOMIN = '#9a4a3a';
  const HS = K.vyskaF(F, -7.8, 0);                 // chodník Staré louky před domem (vůči M.g)
  const z = (h) => HS + h;
  const E = z(19.3);                               // korunní římsa

  // půdorys z dat (oid 763f1f54) v rámci K.F
  const UA = [-6.8, 3.74], UB = [-6.8, -3.75];      // uliční čára: JZ roh (vlevo z ulice) -> SV roh
  const P = [UB, [6.78, -2.57], [6.79, 3.27], UA];
  K.hranol(F, P, K.dno, E, ZED, { vicko: false });

  const dirOf = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return { L, d: [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ang: Math.atan2(B[1] - A[1], B[0] - A[0]) }; };
  const subOn = (A, B, u) => { const { d, ang } = dirOf(A, B); return F.sub(A[0] + d[0] * u, A[1] + d[1] * u, ang); };   // s' podél zdi, −t' ven
  const G0 = subOn(UA, UB, 0), L = dirOf(UA, UB).L;
  const GU = (u) => subOn(UA, UB, u);
  const pas = (h, v, k, col = BILA, u0 = 0, u1 = L) => K.box(G0, u0, u1, -k, 0.02, h, h + v, col);
  const OSY = [1.58, 3.18, 4.78, 6.38].map((u) => u * L / 7.5);
  // okno se zaoblenou šambránou: sklo s příčlemi, krémový rám se segmentovým záklenkem
  const okna = (h0, h1, o = {}) => K.okna(F, UA, UB, { pozice: OSY, pocet: 4, sirka: 0.9, rady: [[z(h0), z(h1)]], oblouk: 'seg', sklo: SKLO, ram: BILA, ramS: 0.22, parapet: false, pricle: '#f4f2ea', ...o });

  // ===== přízemí: tmavý dřevěný obchodní portál, krémová páska
  K.box(G0, 0, L, -0.2, 0.02, K.dno, z(3.4), DREVO);
  K.okna(F, UA, UB, { pozice: [1.5, 3.75, 6.0], pocet: 3, sirka: 1.8, rady: [[z(0.4), z(2.9)]], sklo: SKLO2, ram: '#3a241a', ramS: 0.08, parapet: false, sviti: 0.9, od: 0.22 });
  K.box(G0, -0.02, L + 0.02, -0.55, 0.02, z(3.15), z(3.4), '#2a2b2e');                 // markýza (bez nápisů)
  pas(z(3.4), 0.45, 0.12, BILA);

  // ===== 1. patro: poparapetní ornamentální pole, okna, kordonová římsa a vlys (místo nápisu hladké pole)
  for (const u of OSY) K.box(GU(u), -0.55, 0.55, -0.08, 0.02, z(4.2), z(4.7), ORN);
  okna(5.0, 6.65);
  K.pilastry(F, UA, UB, [0.18, L - 0.18], 0.3, 0.08, z(3.85), z(7.25), BILA2);
  pas(z(7.25), 0.25, 0.22); pas(z(7.5), 0.3, 0.06, BILA2); pas(z(7.8), 0.15, 0.18);

  // ===== 2. patro: drobný vlys nad okny, okna, průběžná římsa
  okna(8.65, 10.25);
  for (const u of OSY) K.box(GU(u), -0.6, 0.6, -0.06, 0.02, z(10.85), z(11.0), ORN);
  pas(z(11.05), 0.22, 0.25);

  // ===== 3. patro: okna na konzolkových parapetech, nadokenní římsy
  pas(z(11.85), 0.15, 0.06, BILA2);
  for (const u of OSY) {
    const G = GU(u);
    K.box(G, -0.72, 0.72, -0.25, 0.02, z(12.15), z(12.3), BILA);
    for (const x of [-0.55, 0.55]) K.box(G, x - 0.07, x + 0.07, -0.2, 0.02, z(11.9), z(12.15), BILA);
  }
  okna(12.3, 13.95);
  K.box(G0, 0.5, L - 0.5, -0.2, 0.02, z(14.5), z(14.7), BILA);

  // ===== 4. patro: zubořezový pás, okna, vlys s terči, konzolová korunní římsa
  K.box(G0, 0.4, L - 0.4, -0.12, 0.02, z(15.05), z(15.45), BILA2);
  for (let u = 0.55; u < L - 0.4; u += 0.22) K.box(GU(u), -0.05, 0.05, -0.18, 0.02, z(15.1), z(15.35), BILA);
  okna(15.65, 17.3);
  pas(z(17.75), 0.6, 0.05, BILA2, 0.2, L - 0.2);
  for (const u of OSY) K.box(GU(u), -0.15, 0.15, -0.1, 0.02, z(17.9), z(18.2), ORN);
  pas(z(18.35), 0.12, 0.15);
  for (let u = 0.25; u < L; u += 0.45) K.box(GU(u), -0.08, 0.08, -0.45, 0.02, z(18.45), z(18.95), ORN);
  pas(z(18.95), 0.35, 0.55, BILA);

  // ===== zadní strana do svahu (SZ): jednoduše okna po patrech
  const ZR = [[z(5.0), z(6.6)], [z(8.6), z(10.2)], [z(12.3), z(13.9)], [z(15.6), z(17.2)]];
  K.okna(F, [6.78, -2.57], [6.79, 3.27], { pocet: 3, sirka: 0.9, rady: ZR, sklo: SKLO, ram: null, parapet: false, okraj: 0.8 });

  // ===== střecha: nízké sedlo z pálených tašek, hřeben souběžně s ulicí uprostřed hloubky, střešní okna, komín
  K.sedlo(F, -6.85, 6.8, -3.75, 3.74, E + 0.1, 1.6, TASKY, { osa: 't', presah: 0.15, stit: ZED });
  for (const t of [-2.2, 0.0, 2.2]) {
    const s = -3.5, h = E + 0.1 + 1.6 * (s + 6.95) / 6.95;
    K.box(F, s - 0.4, s + 0.4, t - 0.35, t + 0.35, h - 0.15, h + 0.12, '#3a4048');
  }
  K.box(F, -0.8, -0.2, 0.6, 1.4, E + 0.8, E + 2.6, KOMIN, { top: '#3d3936' });
}
