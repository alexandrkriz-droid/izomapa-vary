// Zahradní 654: sytě růžový dům uprostřed trojice 437–654–653. Podkroví je svislý pás tmavě červeného plechu se 6 okny, nad ním
// nízká růžovočervená střecha. Průčelí podle fotky z terasy Thermalu (2017), střecha podle orta (fleky, světlíky, komíny u 437)
// a laseru (405,3–406,6 m n. m.); zadní krémová stěna s výstupkem podle orta, okna odhad.
// Rámec G: s podél ulice od JV (437) k SZ (653), t dozadu do svahu.
export default function (M, K) {
  const ZED = '#dd9fa3', STIT = '#c26a74', DVUR = '#ecdcb0', BILA = '#f4eee6', SKLO = '#3b4552', SOKL = '#a59a8c';
  const PAS = '#7c2a2c', RUZ = '#a8595a', CERV = '#b5514a', FLEK = '#c98279';
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  // h = m n. m. − 380 (přímo podle laseru); posun VZ srovná rámec s úrovní ulice v mapě (mapa má terén vyhlazený)
  const VZ = -8.7, O = [1126.96 - OX, 1425.69 - OY], G = K.ramec(O[0], O[1], VZ, Math.atan2(7.14, -11.39));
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
  const L = 13.44, D = 14.6;
  K.box(G, 0, L, 0, D, DNO, 7.0, SOKL); K.box(G, 0.01, L - 0.01, 0.01, D, 7.0, 21.9, ZED);
  K.box(G, 0.02, L - 0.02, D - 0.4, D + 0.02, 7.0, 25.15, DVUR);
  rez(0, L, [[0.15, 21.9], [0.25, 24.2], [4.4, 26.4], [D + 0.25, 25.15]], [PAS, RUZ, CERV], '#a8604f', 21.8);
  // zadní výstupek se šedou plochou střechou (orto)
  K.box(G, 5.45, 10.5, D, 16.4, DNO, 24.6, '#b5685c', { top: '#a7a49f' }); K.box(G, 5.3, 10.65, D, 16.55, 24.6, 24.8, '#8d8a86');
  const R = [[12.1, 13.7], [15.6, 17.2], [18.9, 20.5], [22.3, 23.8]];
  okn([10.5, 16.4], [5.45, 16.4], R, { n: 2 }); okn([5.45, D + 0.02], [0, D + 0.02], R, { n: 2 }); okn([L, D + 0.02], [10.5, D + 0.02], R, { n: 1 });
  K.box(G, 0, L, D, D + 0.12, 21.6, 21.85, BILA);
  // fleky, světlíky, komíny (na rovině h = 26,4 − 0,12·(t − 4,4))
  const hr = (t) => 26.43 - 0.1226 * (t - 4.4);
  for (const [a, b, c, d, bar] of [[4.6, 7.4, 6.0, 9.2, FLEK], [8.4, 10.6, 5.2, 7.4, FLEK], [2.0, 4.0, 9.8, 12.0, FLEK], [7.6, 10.2, 10.4, 12.6, FLEK], [11.0, 12.0, 8.0, 13.0, '#8a5550']])
    K.quad('R', G, [a, c, hr(c)], [b, c, hr(c)], [b, d, hr(d)], [a, d, hr(d)], bar);
  for (const [s, t] of [[7.9, 9.0], [4.3, 5.2], [10.6, 5.4]]) K.box(G, s - 0.55, s + 0.55, t - 0.45, t + 0.45, 25.4, hr(t) + 0.35, '#6a3a36', { top: '#3d4650' });
  for (const [s, t] of [[0.6, 6.2], [0.6, 7.6], [0.6, 9.2], [12.9, 10.2]]) K.box(G, s - 0.35, s + 0.35, t - 0.45, t + 0.45, 25.4, 27.7, '#cfc4b4', { top: '#4e4a45' });
  // ===== průčelí k řece (6 os 4 + 2)
  const A = [0, 0], B = [L, 0], OSY = [1.6, 3.4, 6.5, 8.45, 10.4, 12.3];
  okn(A, B, [[8.5, 10.1], [12.1, 13.7], [15.3, 16.9], [18.6, 20.2]], { poz: OSY, k: { parapet: true } });
  okn([0, 0.2], [L, 0.2], [[22.3, 23.6]], { poz: OSY, k: { sirka: 0.95 } });
  for (const u of OSY) K.profil(G, [u - 0.85, 0], [u + 0.85, 0], [[0, 17.35], [1.7, 17.35], [0.85, 17.85]], 0.18, STIT, { od: 0 });
  K.box(G, 0, L, -0.55, 0.1, 21.6, 21.95, PAS); for (let s = 0.6; s < L; s += 1.2) K.box(G, s - 0.12, s + 0.12, -0.35, 0, 21.1, 21.6, STIT);
  for (const h of [10.9, 14.5, 17.9]) K.box(G, 0, L, -0.1, 0, h, h + 0.22, BILA);
  K.box(G, 5.4, 11.4, -1.0, 0, 11.4, 11.6, BILA); K.balustrada(G, [5.4, -0.95], [11.4, -0.95], 11.6, 0.95, '#6b4a44', { krok: 0.5, sokl: false });
  K.dvere(G, A, B, 5.0, 1.4, 9.3, { h0: 6.2, ram: BILA, ramS: 0.2 });
}
