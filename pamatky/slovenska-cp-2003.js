// Slovenská 2003 – letní kino: betonové jeviště otevřené k západu, za ním nízké zázemí s plochou střechou a vysoké bílé plátno
// v tmavém rámu (horní hrana 15 m podle laseru), před jevištěm oblouk orchestřiště a vějíř barevných lavic na terénu.
// Podle fotek 023 a 024, orta (barvy sektorů, tvar oblouku) a laseru (jeviště 1,4 m, zázemí 6,5 m, boky 3,8 m).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  // půdorys z dat podle začátku oid v rámci G
  const ring = (G, o, tol = 0.3) => K.zjednodus(K.ccw(M.data.budovy.find((b) => b.oid.startsWith(o)).ring.map(([x, y]) => G.st(...w(x, y)))), tol);
  // rámec: s k severu, t k hledišti (západ); výšky od plochy před jevištěm
  const zd = K.vyskaF(K.F, 0, 15), F = K.F.sub(0, 0, 0, zd), DNO = Math.min(K.dno, K.dno - zd) - 0.5, P = ring(F, '9cce');
  const BETON = '#a8a198', DESKA = '#a59c93', TMAVA = '#3a3d40', ZED = '#cfc9bc', SKLO = '#39434f';
  K.hranol(F, P, DNO, 1.4, BETON, { vicko: DESKA });
  // zázemí za jevištěm a nižší boční křídla
  K.box(F, -13.0, 12.8, -7.6, -4.9, 1.2, 6.5, ZED, { top: '#b4b0a8' }); K.box(F, -13.2, 13.0, -7.9, -4.7, 6.3, 6.65, BETON);
  K.box(F, 13.0, 17.8, -6.0, -0.4, 1.2, 3.8, ZED, { top: '#b4b0a8' }); K.box(F, -18.4, -13.2, -5.6, -0.4, 1.2, 3.8, ZED, { top: '#b4b0a8' });
  for (const [a, b] of [[12.9, 17.9], [-18.5, -13.1]]) K.box(F, a, b, -6.1, -0.3, 3.6, 3.95, BETON);
  K.okna(F, [12.8, -4.9], [-13, -4.9], { pocet: 7, okraj: 1.6, sirka: 1.6, rady: [[1.5, 3.7]], sklo: '#5a4a3e', ram: null, parapet: false, sviti: 0 });
  K.okna(F, [-13, -7.6], [12.8, -7.6], { pocet: 8, okraj: 1.6, sirka: 1.3, rady: [[2.4, 3.6]], sklo: SKLO, ram: null });
  // plátno obrácené k hledišti
  K.box(F, -12.0, 11.6, -5.3, -4.6, 5.6, 15.2, TMAVA);
  K.quad('X', F, [11.0, -4.56, 6.4], [-11.4, -4.56, 6.4], [-11.4, -4.56, 14.5], [11.0, -4.56, 14.5], '#f3f2ee', [0.15, 1, 0, 0]);
  for (const s of [-10, -3.4, 3.2, 9.8]) { K.tram(F, [s, -7.3, 6.6], [s, -5.3, 13.6], 0.25, 0.25, TMAVA); K.box(F, s - 0.15, s + 0.15, -5.5, -5.2, 6.6, 15, TMAVA); }
  K.box(F, -12.2, 11.8, -5.4, -4.3, 15.1, 15.3, TMAVA);
  // body z orta (střed snímku 398, 395 px; 0,1389 m/px) do rámce s výškou podle terénu
  const px = (u, v) => F.st(...w(1949.7 + (u - 398) * 0.1389, 1.3 - (v - 395) * 0.1389)), ter = (q) => K.vyskaF(F, q[0], q[1]);
  // oblouk orchestřiště s nízkou zídkou
  const O = [[331, 306], [308, 335], [294, 370], [290, 405], [296, 440], [316, 474], [350, 502]].map(([u, v]) => px(u, v));
  const h0 = Math.max(...O.map(ter)) + 0.12;
  K.hranol(F, [...O, [-17.0, 7.75], [16.0, 7.75]], DNO, h0, '#94877d', { vicko: '#9a8d84' });
  for (let i = 0; i + 1 < O.length; i++) K.tram(F, [...O[i], h0 + 0.3], [...O[i + 1], h0 + 0.3], 0.45, 0.8, BETON);
  // lavice: sektory [vnější roh horní, vnitřní horní, vnitřní dolní, vnější dolní], řady napříč, každá ze dvou dílů
  const SEKT = [['#d8ab5c', 14, [168, 272], [288, 325], [276, 374], [145, 364]], ['#a8574a', 14, [143, 375], [274, 378], [277, 464], [150, 477]], ['#cdb867', 14, [158, 486], [284, 448], [305, 492], [204, 571]],
    ['#5f9a78', 10, [60, 225], [157, 268], [140, 316], [40, 288]], ['#7fa3bd', 10, [38, 302], [136, 324], [133, 380], [32, 378]], ['#9a7f98', 10, [29, 388], [122, 390], [125, 476], [36, 484]],
    ['#6fa39c', 10, [46, 497], [138, 474], [158, 520], [66, 570]], ['#5b7f9e', 10, [75, 578], [160, 532], [190, 578], [105, 660]]];
  const mz = (A, B, k) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
  for (const [barva, n, a, b, c, d] of SEKT) for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n, A = px(...mz(a, b, k)), C = px(...mz(d, c, k)), l = Math.hypot(C[0] - A[0], C[1] - A[1]), S = mz(A, C, 0.5);
    S[1] += l * 0.045 * (1 - k * 0.3);                                                                       // mírné prohnutí řady od jeviště
    for (const [p, q] of [[A, S], [S, C]]) K.tram(F, [...p, ter(p) + 0.3], [...q, ter(q) + 0.3], 0.62, 0.45, barva);
  }
}
