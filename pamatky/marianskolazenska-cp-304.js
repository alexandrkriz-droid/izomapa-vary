// Lázeňský dům Alser (Mariánskolázeňská 304/11): krémově růžový secesní dům, přízemí + 3 patra + podkroví, 7 os (2 + 3 + 2).
// Střední trojice jako mělký rizalit, nad ní zděný nástavec se 3 okny a segmentovým štítem, po stranách vikýře s trojúhelníkovým
// štítkem v červené mansardě; tři balkony v 1. i 2. patře. Vzadu světlá plochá střecha.
// Podle fotek z Commons (051 a 050 šikmo, 089 levá polovina čelně, 170 pravé osy), ortofota a laseru DMP 1G.
// Rámec G: s podél průčelí od domu 2086 k domu 448, t dovnitř bloku, h nad ulicí před domem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, Z = 2.3 - M.g;
  const a = [1305.83 - OX, 608.09 - OY], b = [1322.59 - OX, 602.52 - OY], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const G = K.svet.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]), Z), DNO = K.dno - Z;
  const ZED = '#e2cbb0', SPOD = '#dcc3a6', STUK = '#ecdcc6', TM = '#c4a98a', SKLO = '#414b55', RAM = '#f3f0e8', ZAB = '#35373a', CERV = '#94433a', SVETLA = '#c9c7c0', SOKL = '#bdb3a4';
  const E = 16.3, M1 = 19.2, HL = 3.0, A = [0, 0], B = [L, 0];
  const R0 = 5.05, R1 = L - 5.05, RK = 0.22;                                            // rizalit
  const OSY = [1.55, 3.85, 6.55, L / 2, L - 6.55, L - 3.85, L - 1.55];

  const P = K.pudorys(0, G);
  K.hranol(G, P, DNO, 0.6, SOKL, { vicko: false });
  K.hranol(G, P, 0.6, E, ZED, { vicko: SVETLA, vickoBuf: 'R' });
  const P2 = P.map(([s, t]) => [s, t < 1 ? HL : t]);
  K.hranol(G, P2, E, M1, '#d5cdbf', { vicko: SVETLA, vickoBuf: 'R' });
  // mansarda do ulice, nad ní nízký hřebínek
  const aw = [1, G.P(0, 0, M1)[1], G.P(0, 0, E)[1], 0];
  K.quad('R', G, [0, -0.35, E], [L, -0.35, E], [L, 1.7, M1], [0, 1.7, M1], CERV, aw);
  K.quad('R', G, [0, 1.7, M1], [L, 1.7, M1], [L, 4.6, M1 + 0.75], [0, 4.6, M1 + 0.75], K.sv(CERV, 1.06), aw);
  K.quad('R', G, [L, 5.6, M1], [0, 5.6, M1], [0, 4.6, M1 + 0.75], [L, 4.6, M1 + 0.75], SVETLA);
  for (const s of [0, L]) { K.quad('X', G, [s, 0, E], [s, HL, E], [s, HL, M1], [s, 1.7, M1], ZED); K.tri('X', G, [s, 1.7, M1], [s, 5.6, M1], [s, 4.6, M1 + 0.75], ZED); }
  K.box(G, 3.6, 5.0, 6.8, 10.4, M1, M1 + 0.5, '#8a8f92', { top: '#9fb0b9' });
  K.box(G, 9.8, 11.6, 6.4, 9.6, M1, M1 + 0.8, SVETLA, { top: '#aeb1ae' });
  K.box(G, 7.2, 8.0, 6.0, 6.7, M1, M1 + 1.6, '#b98f6c');

  // parter a 1. patro se spárovou bosáží
  K.quad('X', G, [0, -0.03, 0.5], [L, -0.03, 0.5], [L, -0.03, 7.9], [0, -0.03, 7.9], SPOD);
  K.box(G, R0, R1, -RK, 0, DNO, 7.9, SPOD); K.box(G, R0, R1, -RK, 0, 7.9, E - 0.3, ZED);
  for (const [u0, u1, k] of [[0, R0, 0.05], [R0, R1, RK + 0.02], [R1, L, 0.05]]) K.pasy(G.sub(0, -k), [u0, 0], [u1, 0], 0.8, 7.8, 0.55, K.sv(SPOD, 0.9), { od: 0 });
  K.box(G, 0, L, -0.3, 0, DNO, 0.75, SOKL);
  const okna = (rady, o = {}) => OSY.forEach((u) => { const r = u > R0 && u < R1; K.okna(G, [0, r ? -RK : 0], [L, r ? -RK : 0], { pozice: [u], pocet: 1, sirka: 1.1, rady, sklo: SKLO, ram: STUK, ramS: 0.14, pricle: RAM, parapet: true, sviti: 0.3, od: 0.06, ...o }); });
  okna([[0.9, 3.0]], { oblouk: 'seg', sirka: 1.45, parapet: false, pricle: null, sviti: 0.6 });
  okna([[5.1, 7.3]], { parapet: false }); okna([[9.0, 11.1]], { parapet: false }); okna([[12.8, 14.6]]);
  for (const u of OSY) {                                                                 // terče pod okny 3. patra, nadokenní pole
    const k = u > R0 && u < R1 ? RK : 0;
    K.box(G, u - 0.6, u + 0.6, -k - 0.08, 0, 11.6, 12.45, STUK);
    K.valec(G.sub(u, -k - 0.08, 0), 0, 0, 0.3, 11.75, 12.3, 6, TM);
    K.box(G, u - 0.75, u + 0.75, -k - 0.2, 0, 11.35, 11.5, STUK);
    K.box(G, u - 0.5, u + 0.5, -k - 0.07, 0, 15.0, 15.7, TM);
  }
  for (const u of [0.35, R0 + 0.3, R1 - 0.3, L - 0.35]) K.box(G, u - 0.22, u + 0.22, -(u > 1 && u < L - 1 ? RK : 0) - 0.1, 0, 8.0, E - 0.4, STUK);
  K.box(G, 0, L, -0.28, 0, 7.7, 7.95, STUK);
  K.box(G, 0, L, -0.6, 0, E - 0.3, E, STUK, { top: '#9a7a68' }); K.box(G, R0 - 0.1, R1 + 0.1, -0.8, 0, E - 0.3, E + 0.02, STUK, { top: '#9a7a68' });
  K.box(G, 0, L, -0.32, 0, E - 0.55, E - 0.3, TM);

  // balkony
  const mriz = (u0, u1, t, h, v = 0.95) => {
    K.box(G, u0, u1, t, t + 0.07, h + v - 0.08, h + v, ZAB); K.box(G, u0, u1, t, t + 0.06, h + 0.08, h + 0.14, ZAB);
    for (let u = u0 + 0.1; u < u1; u += 0.22) K.box(G, u - 0.03, u + 0.03, t, t + 0.05, h, h + v, ZAB);
  };
  const balkon = (u0, u1, h, hl, plne) => {
    K.box(G, u0, u1, -hl, 0, h - 0.25, h, STUK, { top: TM });
    for (const u of [u0 + 0.45, (u0 + u1) / 2, u1 - 0.45]) { K.box(G, u - 0.16, u + 0.16, -hl * 0.8, 0, h - 0.6, h - 0.25, STUK); if (plne) K.box(G, u - 0.16, u + 0.16, -hl * 0.45, 0, h - 1.05, h - 0.6, STUK); }
    mriz(u0, u1, -hl, h);
    for (const u of [u0, u1 - 0.07]) for (let t = -hl; t < -0.05; t += 0.25) K.box(G, u, u + 0.06, t, t + 0.05, h, h + 0.95, ZAB);
    if (plne) for (const [x, y] of [[u0, u0 + 0.75], [u1 - 0.75, u1]]) K.box(G, x, y, -hl - 0.05, -hl + 0.15, h, h + 1.0, ZED, { top: STUK });
    else K.box(G, (u0 + u1) / 2 - 0.5, (u0 + u1) / 2 + 0.5, -hl - 0.05, -hl + 0.12, h, h + 1.0, STUK);
  };
  balkon(0.5, 4.8, 8.35, 1.05, true); balkon(R0 + 0.1, R1 - 0.1, 8.35, 1.3, false); balkon(L - 4.8, L - 0.5, 8.35, 1.05, true);
  balkon(0.7, 4.6, 4.6, 0.85, false); balkon(R0 + 0.2, R1 - 0.2, 4.6, 1.1, false); balkon(L - 4.6, L - 0.7, 4.6, 0.85, false);

  // střední nástavec se segmentovým štítem
  {
    const W = R1 - R0, h1 = E + 2.5, seg = [], n = 12;
    K.box(G, R0, R1, -0.1, 3.0, E, h1, ZED, { top: CERV });
    for (let i = 0; i <= n; i++) { const x = -1 + 2 * i / n; seg.push([W * i / n, h1 + 2.0 * Math.sqrt(Math.max(0, 1 - x * x * 0.97)) - 0.15]); }
    K.profil(G, [R0, -0.1], [R1, -0.1], [[0, E], ...seg, [W, E]], 0.25, ZED, { od: -0.1 });
    K.lem(G, [R0, -0.1], [R1, -0.1], seg, STUK, 0.28, 0.6, -0.1);
    for (let i = 0; i < n; i++) K.quad('R', G, [R0 + seg[i][0], -0.1, seg[i][1] + 0.2], [R0 + seg[i + 1][0], -0.1, seg[i + 1][1] + 0.2], [R0 + seg[i + 1][0], 3.6, seg[i + 1][1] + 0.1], [R0 + seg[i][0], 3.6, seg[i][1] + 0.1], CERV);
    K.profil(G, [R0, 3.6], [R1, 3.6], [[0, E], ...seg, [W, E]], 0.05, '#cfc4b4');
    K.okna(G, [R0, -0.25], [R1, -0.25], { pozice: [1.5, W / 2, W - 1.5], pocet: 3, sirka: 1.0, rady: [[E + 0.65, E + 2.15]], sklo: SKLO, ram: STUK, ramS: 0.14, pricle: RAM, parapet: true, od: 0.05 });
    K.valec(G.sub(L / 2, -0.32, 0), 0, 0, 0.5, h1 + 0.15, h1 + 1.15, 8, TM);
    for (const u of [R0 + 0.3, R1 - 0.3]) K.box(G, u - 0.3, u + 0.3, -0.45, 0, E, h1 + 0.1, STUK);
    K.box(G, L / 2 - 0.35, L / 2 + 0.35, -0.35, 0.3, h1 + 2.0, h1 + 2.55, TM);           // váza na vrcholu
  }
  for (const u of [2.6, L - 2.6]) {                                                       // zděné vikýře
    K.box(G, u - 0.95, u + 0.95, 0, 2.4, E, E + 2.1, CERV);
    K.box(G, u - 0.95, u + 0.95, -0.08, 0.05, E, E + 2.1, ZED);
    K.okna(G, [u - 0.95, -0.08], [u + 0.95, -0.08], { pocet: 1, sirka: 1.15, rady: [[E + 0.45, E + 1.8]], sklo: SKLO, ram: STUK, ramS: 0.14, pricle: RAM, parapet: false });
    K.sedlo(G, u - 1.0, u + 1.0, -0.05, 3.0, E + 2.1, 0.75, CERV, { osa: 't', presah: 0.15, stit: STUK });
  }

  for (const e of K.hrany(G, P)) if (e.n[1] > 0.5 && e.L > 3) K.okna(G, e.A, e.B, { rozestup: 2.7, sirka: 1.05, rady: [[5.2, 7.0], [9.0, 10.8], [12.8, 14.5]], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false });   // dvůr (odhad)
}
