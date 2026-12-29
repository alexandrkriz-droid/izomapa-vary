// Zahradní 653: růžový dům s krémovými články, SZ konec trojice 437–654–653. Tmavě červená mansarda se dvěma krémovými vikýři
// s oblým štítem a vyšším štítovým polem u SZ kraje, růžový plech, dozadu světlejší. Průčelí podle fotky z terasy Thermalu (2017),
// střecha podle orta a laseru (hřeben 408,4 m n. m.), zadní strana (žlutokrémová omítka, rizalit) podle orta, okna odhad.
// Rámec G: s podél ulice od JV (654) k SZ (2169), t dozadu do svahu.
export default function (M, K) {
  const ZED = '#dba39a', KREM = '#ecdcae', DVUR = '#ead9a8', BILA = '#f2ece0', SKLO = '#3b4552', SOKL = '#a59a8c';
  const MANS = '#6b2f31', RUZ = '#a9666a', SVETLA = '#c78f8c', CERV = '#b0524a';
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  // h = m n. m. − 380 (přímo podle laseru); posun VZ srovná rámec s úrovní ulice v mapě (mapa má terén vyhlazený)
  const VZ = -8.7, O = [1115.57 - OX, 1432.83 - OY], G = K.ramec(O[0], O[1], VZ, Math.atan2(7.69, -10.82));
  const DNO = K.dno + M.g - VZ - 1;
  const okn = (A, B, rady, o = {}) => {                               // okna rovnoměrně po zdi
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), n = o.n || Math.max(1, Math.round(l / (o.roz || 2.6)));
    K.okna(G, A, B, { pozice: o.poz || Array.from({ length: n }, (_, i) => l * (i + 0.5) / n), pocet: o.poz ? o.poz.length : n, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, ...o.k });
  };
  // hmota protažená podél s: řez [[t, h]…], barvy střešních ploch po úsecích, boky (štíty) barvou zdi
  const rez = (s0, s1, r, barvy, bok, od) => {
    for (let i = 0; i + 1 < r.length; i++) K.quad('R', G, [s0, ...r[i]], [s1, ...r[i]], [s1, ...r[i + 1]], [s0, ...r[i + 1]], barvy[i]);
    const t0 = r[0][0], t1 = r[r.length - 1][0], p = [[0, od], ...r.map(([t, h]) => [t - t0, h]), [t1 - t0, od]];
    for (const s of [s0, s1]) K.profil(G, [s, t0], [s, t1], p, 0.04, bok);
  };
  const L = 13.28, D = 14.35;
  K.box(G, 0, L, 0, D, DNO, 7.0, SOKL); K.box(G, 0.01, L - 0.01, 0.01, D, 7.0, 21.4, ZED);
  K.box(G, 0.02, L - 0.02, D - 0.4, D + 0.02, 7.0, 26.0, DVUR);                                    // zadní stěna až pod střechu
  rez(0, L, [[0.1, 21.4], [1.1, 25.5], [6.4, 28.3], [D + 0.25, 26.0]], [MANS, RUZ, SVETLA], '#a8604f', 21.3);
  K.box(G, 0, L, 1.05, 1.35, 25.45, 25.65, MANS);
  // zadní rizalit s pultovou stříškou
  K.box(G, 2.5, 8.35, D, 16.2, DNO, 25.0, DVUR);
  K.quad('R', G, [2.3, 16.45, 25.0], [8.55, 16.45, 25.0], [8.55, D - 0.3, 26.05], [2.3, D - 0.3, 26.05], CERV);
  for (const s of [2.5, 8.35]) K.tri('X', G, [s, 16.2, 25.0], [s, D, 25.0], [s, D, 25.95], DVUR);
  const R = [[11.9, 13.6], [15.6, 17.3], [19.1, 20.8], [22.7, 24.1]];
  okn([8.35, 16.2], [2.5, 16.2], R, { n: 2 }); okn([L, D + 0.02], [8.35, D + 0.02], R, { n: 2 }); okn([2.5, D + 0.02], [0, D + 0.02], R, { n: 1 });
  K.box(G, 0, L, D, D + 0.12, 21.4, 21.65, BILA); K.box(G, 2.45, 8.4, 16.2, 16.32, 21.4, 21.65, BILA);
  // střecha: vyvýšená plocha, komínky, výlez (orto)
  K.quad('R', G, [4.2, 6.8, 28.3], [7.8, 6.8, 28.3], [7.8, 10.6, 27.3], [4.2, 10.6, 27.3], '#a8686a');
  K.box(G, 2.0, 2.6, 9.6, 10.2, 26.8, 28.3, '#c9bfb0', { top: '#4e4a45' }); K.box(G, 10.2, 10.8, 7.4, 8.0, 27.4, 29.0, '#c9bfb0', { top: '#4e4a45' });
  K.box(G, 0.05, 0.75, 11.6, 12.4, 26.2, 28.0, '#b9694f', { top: '#4e4a45' });
  // ===== průčelí k řece
  const A = [0, 0], B = [L, 0], OSY = [1.15, 3.35, 5.4, 7.5, 9.6, 11.9], FR = [[8.2, 9.9], [11.9, 13.7], [15.6, 17.4], [19.1, 20.8]];
  okn(A, B, FR, { poz: OSY, k: { ram: KREM, ramS: 0.22 } });
  K.box(G, 0, L, -0.45, 0, 20.95, 21.4, KREM); for (const h of [10.7, 14.4, 18.0]) K.box(G, 0, L, -0.12, 0, h, h + 0.3, KREM);
  K.pilastry(G, A, B, [0.2, L * 0.7, L - 0.2], 0.35, 0.12, 7, 20.95, KREM);
  for (const h of [11.6, 15.3, 18.8]) { K.box(G, 2.2, 6.6, -1.0, 0, h - 0.2, h, KREM); K.balustrada(G, [2.2, -0.95], [6.6, -0.95], h, 0.95, '#7b4a40', { krok: 0.5, sokl: false }); }
  // vikýře s oblým štítem a balkonkem, SZ štítové pole
  for (const [a, b] of [[0.7, 3.6], [4.9, 7.8]]) {
    K.box(G, a, b, 0.05, 2.2, 21.4, 24.9, KREM, { top: MANS }); K.stit(G, [a, 0.05], [b, 0.05], 24.6, 0.95, KREM, 'pul', { tl: 0.35 });
    okn([a, -0.13], [b, -0.13], [[22.3, 24.2]], { n: 2, k: { sirka: 0.8 } });
    K.box(G, a - 0.1, b + 0.1, -0.9, 0, 21.4, 21.6, KREM); K.balustrada(G, [a, -0.85], [b, -0.85], 21.6, 0.85, '#8a5a48', { krok: 0.5, sokl: false });
  }
  K.box(G, 9.0, 12.8, 0.02, 2.8, 21.4, 25.4, KREM, { top: MANS }); K.stit(G, [9.0, 0.05], [12.8, 0.05], 25.2, 2.9, KREM, 'vlna', { tl: 0.35 });
  okn([9.0, -0.13], [12.8, -0.13], [[22.3, 23.9]], { n: 2, k: { oblouk: 'pul', sirka: 0.95 } });
  K.valec(G, 10.9, -0.05, 0.02, 26.2, 26.3, 6, SKLO); okn([10.4, -0.12], [11.4, -0.12], [[26.0, 26.7]], { n: 1, k: { sirka: 0.6 } });
  K.box(G, 8.9, 12.9, -0.9, 0, 21.4, 21.6, KREM); K.balustrada(G, [9.0, -0.85], [12.8, -0.85], 21.6, 0.85, '#8a5a48', { krok: 0.5, sokl: false });
}
