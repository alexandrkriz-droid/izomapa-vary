// Lützowova vila, Stezka Jeana De Carro 542 (1853–54, romantizující empírová vila ve svahu nad Teplou). Modelář: modelar-x.
// Podle fotek z Commons (01, 03, 07 od příjezdové cesty, 04 a 06 jihovýchodní fasáda z louky), ortofota ČÚZK (křížový půdorys,
// světlá terasa přístavku na VSV, vyšší střední hmota se stínem), laseru (medián 7,4 m, max 9,9 m) a textu Wikipedie
// (z horní strany jednopatrová, ze spodní dvoupatrová; nárožní rizality, ustupující převýšení, ploché střechy s atikou
// a náznakem cimbuří, kordonové římsy a pilastry, ve střední ose původně otevřená lodžie nesoucí terasu, předsazené zahradní
// schodiště, převýšený salon osvětlený kruhovými okénky).
// Hmoty: dvoupatrový hlavní blok s nárožními rizality na zahradní (ZJZ) straně a lodžií s terasou mezi nimi, trojboké arkýře
// na SSZ a JJV, vyšší střední hmota s kruhovými okénky, přízemní přístavek s terasou na VSV (do svahu). Krémová omítka,
// bílé lizény a římsy, šestidílná okna, kamenný sokl tam, kde terén klesá k zahradě.
// Rámec K.F: +s ≈ VSV (do svahu), +t ≈ SSZ. Mapa vidí zahradní (−s) a jihovýchodní (−t) stranu.
export default function (M, K) {
  const F = K.F, DNO = K.dno;
  const ZED = '#e6dcad', ZED2 = '#e0d5a4', LEM = '#efe9d6', SOKL = '#a19887', STR = '#84898e', SKLO = '#3e4a58', BAL = '#e9e3cf';
  const B0 = -0.8;                                                     // podlaha přízemí (terén u jihovýchodní fasády)
  const h = (v) => B0 + v;
  const P1 = [[0.9, 3.0]].map(([a, b]) => [h(a), h(b)]), P2 = [[5.1, 7.15]].map(([a, b]) => [h(a), h(b)]);
  const EB = h(8.0), AT = h(8.5);                                      // hlavní římsa, vršek atiky
  const zed = (A, B, h0, h1, col) => K.quad('X', F, [...A, h0], [...B, h0], [...B, h1], [...A, h1], col);

  // ===== hlavní blok (půdorys z dat bez přístavku) =====
  const PH = [[4.12, 3.44], [4.24, 7.60], [-0.07, 7.64], [-1.69, 9.67], [-4.36, 9.66], [-5.83, 7.62], [-9.87, 7.72], [-9.90, 3.02],
    [-8.53, 3.02], [-8.51, -3.26], [-9.89, -3.26], [-9.90, -7.85], [-5.76, -7.84], [-4.20, -9.66], [-1.69, -9.63], [-0.16, -7.86], [4.01, -7.84], [4.03, -3.71]];
  K.hranol(F, PH, DNO, h(0.45), SOKL, { vicko: false });
  K.hranol(F, PH, h(0.45), AT, ZED, { vicko: STR, vickoBuf: 'R' });
  K.rimsa(F, PH, h(0.35), 0.15, 0.08, LEM);
  K.rimsa(F, PH, h(3.8), 0.75, 0.12, LEM, { top: BAL });                // kordon (pás s výplněmi pod okny patra)
  K.rimsa(F, PH, h(4.5), 0.12, 0.2, LEM);
  K.rimsa(F, PH, EB - 0.4, 0.4, 0.35, LEM);                            // hlavní římsa
  K.rimsa(F, PH, AT - 0.12, 0.12, 0.1, LEM);
  // náznak cimbuří na atice
  const PHc = K.ccw(PH);
  for (let i = 0; i < PHc.length; i++) {
    const A = PHc[i], B = PHc[(i + 1) % PHc.length], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const n = Math.max(1, Math.round(L / 1.6)), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], a = Math.atan2(d[1], d[0]);
    for (let k = 0; k < n; k++) { const u = (k + 0.5) * L / n; K.box(F.sub(A[0] + d[0] * u, A[1] + d[1] * u, a), -0.3, 0.3, -0.05, 0.3, AT, AT + 0.3, LEM); }
  }
  // okna a lizény po hranách
  for (const e of K.hrany(F, PH)) {
    if (e.L < 1.3) continue;
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L];
    if (Math.abs(e.n[0]) > 0.9 && e.A[0] > -9 && e.A[0] < -8 && e.L > 5) continue;   // lodžie řeší zvlášť
    const n = e.L < 3.2 ? 1 : Math.max(1, Math.round(e.L / 2.9));
    for (const r of [P1, P2]) K.okna(F, e.A, e.B, { rady: r, pocet: n, sirka: 1.15, okraj: e.L < 3.2 ? e.L / 2 - 0.6 : 1.2, sklo: SKLO, ram: LEM, ramS: 0.14, pricle: LEM, parapet: true });
    // nadokenní římsičky v patře
    const nn = n, sp = nn > 1 ? (e.L - 2.4 - 1.15) / (nn - 1) : 0, u0 = nn > 1 ? 1.2 + 0.575 : e.L / 2;
    for (let k = 0; k < nn; k++) { const u = u0 + k * sp; K.box(F.sub(e.A[0] + d[0] * u, e.A[1] + d[1] * u, Math.atan2(d[1], d[0])), -0.8, 0.8, -0.22, 0.02, P2[0][1] + 0.22, P2[0][1] + 0.38, LEM); }
    if (e.L > 3) K.pilastry(F, e.A, e.B, [0.25, e.L - 0.25], 0.5, 0.07, h(0.45), EB - 0.4, LEM);
  }

  // ===== lodžie mezi rizality na zahradní straně: pilíře, terasa s balustrádou, zahradní schodiště =====
  {
    const s0 = -8.52, t0 = -3.26, t1 = 3.02;
    K.okna(F, [s0, t1], [s0, t0], { rady: [[h(0.6), h(3.2)]], pocet: 3, sirka: 1.4, okraj: 1.2, sklo: '#34404d', ram: LEM, ramS: 0.12, pricle: LEM, parapet: false });
    K.okna(F, [s0, t1], [s0, t0], { rady: [[h(4.9), h(7.2)]], pozice: [3.14], pocet: 1, sirka: 2.2, sklo: SKLO, ram: LEM, ramS: 0.16, pricle: LEM, parapet: false });   // široké okno salonu na terasu
    K.box(F, -9.9, s0, t0, t1, h(3.85), h(4.45), LEM, { top: '#cfc8b5' });             // deska terasy
    for (const t of [t0 + 0.35, -0.1, t1 - 0.35]) K.box(F, -9.75, -9.15, t - 0.3, t + 0.3, DNO, h(3.85), LEM);
    K.balustrada(F, [-9.75, t1 - 0.1], [-9.75, t0 + 0.1], h(4.45), 0.9, BAL, { krok: 0.3 });
    const ht = K.vyskaF(F, -13.0, 0);
    K.schody(F.sub(-13.0, 0, 0), 0, 3.1, -1.6, 1.6, Math.min(ht, h(0)), h(0), 8, '#b3ab99');
    K.box(F, -13.0, -9.9, -1.95, -1.6, DNO, h(0.5), SOKL);
    K.box(F, -13.0, -9.9, 1.6, 1.95, DNO, h(0.5), SOKL);
  }

  // ===== vyšší střední hmota (převýšený salon) s kruhovými okénky =====
  {
    const s0 = -6.0, s1 = 1.0, t0 = -4.0, t1 = 4.0, H1 = h(10.5), PC = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
    K.hranol(F, PC, AT - 0.3, H1, ZED2, { vicko: STR, vickoBuf: 'R' });
    K.rimsa(F, PC, H1 - 0.75, 0.4, 0.3, LEM);
    K.rimsa(F, PC, H1 - 0.12, 0.12, 0.08, LEM);
    for (let i = 0; i < 4; i++) {
      const A = PC[i], B = PC[(i + 1) % 4], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
      oculi(A, B, L, AT + 0.9, L > 7.5 ? 4 : 3);
      K.pilastry(F, A, B, [0.2, L - 0.2], 0.4, 0.06, AT - 0.3, H1 - 0.75, LEM);
    }
    for (let i = 0; i < 4; i++) { const A = PC[i], B = PC[(i + 1) % 4]; K.balustrada(F, [A[0] + (B[0] - A[0]) * 0.02, A[1] + (B[1] - A[1]) * 0.02], [A[0] + (B[0] - A[0]) * 0.98, A[1] + (B[1] - A[1]) * 0.98], H1, 0.55, BAL, { krok: 0.35, sokl: false }); }
  }
  function oculi(A, B, L, hc, n) {
    const d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], nr = [d[1], -d[0]], r = 0.3;
    for (let k = 0; k < n; k++) {
      const u = L * (k + 1) / (n + 1);
      const P = (x, z, q) => [A[0] + d[0] * (u + x) + nr[0] * q, A[1] + d[1] * (u + x) + nr[1] * q, hc + z];
      for (let i = 0; i < 10; i++) {
        const a0 = i / 10 * Math.PI * 2, a1 = (i + 1) / 10 * Math.PI * 2;
        K.tri('X', F, P(0, 0, 0.05), P(Math.cos(a0) * r, Math.sin(a0) * r, 0.05), P(Math.cos(a1) * r, Math.sin(a1) * r, 0.05), SKLO, [0.3, 1, 0, 0]);
        K.quad('X', F, P(Math.cos(a0) * r, Math.sin(a0) * r, 0.07), P(Math.cos(a1) * r, Math.sin(a1) * r, 0.07), P(Math.cos(a1) * r * 1.35, Math.sin(a1) * r * 1.35, 0.07), P(Math.cos(a0) * r * 1.35, Math.sin(a0) * r * 1.35, 0.07), LEM);
      }
    }
  }

  // ===== přízemní přístavek s terasou na VSV (do svahu) =====
  {
    const PA = [[4.03, -3.68], [9.9, -3.64], [9.83, 3.56], [4.12, 3.47]], HA = h(4.45);
    K.hranol(F, PA, DNO, h(0.45), SOKL, { vicko: false });
    K.hranol(F, PA, h(0.45), HA, ZED, { vicko: '#cfc8b5' });
    K.rimsa(F, PA, HA - 0.35, 0.35, 0.2, LEM);
    K.okna(F, PA[0], PA[1], { rady: [P1[0]], pocet: 1, sirka: 1.15, sklo: SKLO, ram: LEM, ramS: 0.14, pricle: LEM });
    K.okna(F, PA[1], PA[2], { rady: [P1[0]], pocet: 2, sirka: 1.15, okraj: 1.6, sklo: SKLO, ram: LEM, ramS: 0.14, pricle: LEM });
    for (let i = 0; i < 3; i++) K.balustrada(F, PA[i], PA[i + 1], HA, 0.85, BAL, { krok: 0.32 });
    K.dvere(F, [4.06, -3.71], [4.15, 3.44], 3.57, 1.4, h(7.3), { h0: h(4.45), barva: SKLO, ram: LEM, ramS: 0.15 });   // dveře z patra na terasu
  }
}
