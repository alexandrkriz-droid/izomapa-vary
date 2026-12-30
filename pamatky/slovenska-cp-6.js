// Slovenská 6 – růžový přízemní dům s podkrovím u silnice naproti mostu: vlevo (západ) průčelí s lomeným štítem a trojicí
// spojených oken, vpravo přízemí se čtyřmi okny pod tmavou břidlicovou mansardou, kamenný sokl. Podle fotky 013 a orta.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  // půdorys z dat podle začátku oid v rámci G
  const ring = (G, o, tol = 0.3) => K.zjednodus(K.ccw(M.data.budovy.find((b) => b.oid.startsWith(o)).ring.map(([x, y]) => G.st(...w(x, y)))), tol);
  // rámec: s k západu, t k silnici (jih), h od silnice před průčelím
  const zd = K.vyska(...w(1701, 443.8)) - M.g, F = K.F.sub(0, 0, 0, zd), DNO = K.dno - zd - 0.5, P = ring(F, '744f');
  const RUZ = '#e9c6c0', LEM = '#f0d6d0', KAMEN = '#a08f76', BRID = '#4a5058', PLECH = '#8b9791', SKLO = '#39434f', BILA = '#f2efe8';
  const E = 6.1;
  K.hranol(F, P, DNO, 1.3, KAMEN, { vicko: false }); K.hranol(F, P, 1.3, E, RUZ, { vicko: '#868982' });
  // ===== pravá (východní) část: mansarda s plochým vrškem
  const Q = [[2.2, 4.5], [2.2, -1.6], [-7.2, -1.7], [-9.2, 0.6], [-9.75, 0.6], [-9.8, 4.5]], D = K.ccw(Q), N = K.odsad(D, -0.75), V = K.odsad(D, 0.25);
  for (let i = 0; i < D.length; i++) { const j = (i + 1) % D.length; K.quad('R', F, [...V[i], E], [...V[j], E], [...N[j], 8.7], [...N[i], 8.7], BRID, [1, F.P(0, 0, 8.7)[1], F.P(0, 0, E)[1], 0]); }
  K.deska(F, N, 8.7, '#868982'); K.rimsa(F, N, 8.62, 0.14, 0.15, BRID); K.rimsa(F, D, E - 0.35, 0.35, 0.3, LEM);
  const A = [2.2, 4.5], B = [-9.8, 4.5], OSY = [2.0, 4.7, 7.4, 10.1];
  K.okna(F, A, B, { pozice: OSY, pocet: 4, sirka: 1.2, rady: [[2.3, 4.7]], sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA });
  for (const u of OSY) {
    const s = 2.2 - u;
    K.box(F, s - 0.75, s + 0.75, 3.0, 4.42, 6.95, 8.3, BRID);
    K.okna(F, [s + 0.75, 4.42], [s - 0.75, 4.42], { pocet: 1, sirka: 0.95, rady: [[7.1, 8.15]], sklo: SKLO, ram: BILA, ramS: 0.12, pricle: BILA });
    K.box(F, s - 0.8, s + 0.8, 4.5, 4.62, 5.0, 5.2, LEM);
  }
  // ===== levá (západní) část: lomený štít přes celou hloubku domu
  const m = 6.0, hw = 3.8, k = 2.1, H1 = 9.2, H2 = 10.4, T0 = -4.5, T1 = 4.5, aw = [1, F.P(0, 0, H2)[1], F.P(0, 0, E)[1], 0];
  for (const [a, b] of [[[9.8, T1], [2.2, T1]], [[2.2, T0 + 0.1], [9.7, T0]]]) K.profil(F, a, b, [[0, E], [7.6, E], [hw + k, H1], [hw - k, H1]], 0.12, RUZ, { od: 0 });
  for (const z of [-1, 1]) {
    K.quad('R', F, [m + z * (hw + 0.2), T1 + 0.4, E - 0.1], [m + z * (hw + 0.2), T0 - 0.3, E - 0.1], [m + z * k, T0 - 0.3, H1 + 0.05], [m + z * k, T1 + 0.4, H1 + 0.05], PLECH, aw);
    K.quad('R', F, [m + z * k, T1 + 0.4, H1 + 0.05], [m + z * k, T0 - 0.3, H1 + 0.05], [m, T0 + 1.6, H2], [m, T1 - 1.6, H2], PLECH, aw);
    K.tram(F, [m + z * (hw + 0.1), T1 + 0.35, E], [m + z * k, T1 + 0.35, H1], 0.18, 0.22, LEM);
  }
  K.tri('R', F, [m - k - 0.1, T1 + 0.5, H1], [m + k + 0.1, T1 + 0.5, H1], [m, T1 - 1.6, H2], PLECH); K.tri('R', F, [m - k, T0 - 0.35, H1], [m + k, T0 - 0.35, H1], [m, T0 + 1.6, H2], PLECH);
  K.box(F, m - k, m + k, T1, T1 + 0.4, H1 - 0.15, H1, LEM);
  const G0 = [9.8, 4.5], G1 = [2.2, 4.5];
  K.okna(F, G0, G1, { pozice: [2.15, 3.75, 5.35], pocet: 3, sirka: 1.15, rady: [[2.3, 4.7]], sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA });
  K.okna(F, G0, G1, { pozice: [3.75], pocet: 1, sirka: 1.0, rady: [[6.9, 8.4]], sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA, od: 0.16 });
  K.pilastry(F, G0, G1, [0.35, 7.3], 0.6, 0.1, 1.3, 5.9, LEM); K.box(F, 3.0, 9.0, 4.5, 4.62, 5.15, 5.35, LEM);
  K.okna(F, [9.6, -4.5], [9.8, 4.5], { pozice: [2.4, 6.4], pocet: 2, sirka: 1.0, rady: [[2.6, 4.6]], sklo: SKLO, ram: BILA });
  K.box(F, 9.8, 11.2, 0.4, 3.6, DNO, 1.35, KAMEN);                                                         // schůdky k bočnímu vchodu
  K.box(F, 4.6, 5.3, -2.4, -1.8, H1, H2 + 0.9, '#b98f7f');                                                  // komín
}
