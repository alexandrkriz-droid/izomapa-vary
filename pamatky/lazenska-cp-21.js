// Lázeňská 21, dům U Zlatého klíče (hotel Golden Key): nároží na severním konci souvislé řady, na jihu Paderewski č. p. 480.
// Lososově béžová fasáda s bílými šambránami, 9 os do Lázeňské (2 – 5 – 2, oddělené bosovanými lizénami), frontony nad okny
// 1. a 2. patra (trojúhelník / segment prohozené mezi středem a kraji), tmavý parter s výlohami a bílým portálkem se zlatým
// klíčem. Hlavní římsa ~16,6 m, nad pěti středními osami ustoupené hladké 4. patro, šedozelená plechová stanová střecha (~21,3 m).
// Podle fotek z Commons (01, 02, 07 průčelí, 06 řada shora, 10 řeka), ortofota a laseru (medián 18,9, max 21,4 m).
// Rámec G: s podél Lázeňské od SZ nároží k jihu (k č. p. 480), t dovnitř (k řece), h nad chodníkem.
export default function (M, K) {
  const ROHY = [[1497.7, 1141.48], [1513.24, 1125.18]];
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = ([x, y]) => [x - OX, y - OY];
  const O = w(ROHY[0]), O1 = w(ROHY[1]), ANG = Math.atan2(O1[1] - O[1], O1[0] - O[0]), LU = Math.hypot(O1[0] - O[0], O1[1] - O[1]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(LU / 2), ul(LU - 1)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  // rámec stěny A -> B: s podél stěny, −t ven, +t dovnitř; .L = délka
  const stena = (A, B, od = 0) => { const a = Math.atan2(B[1] - A[1], B[0] - A[0]), W = G.sub(A[0] - Math.sin(a) * od, A[1] + Math.cos(a) * od, a); W.L = Math.hypot(B[0] - A[0], B[1] - A[1]); return W; };
  const okna = (W, pozice, sirka, rady, o = {}) => K.okna(W, [0, 0], [W.L, 0], { pozice, pocet: pozice.length, sirka, rady, sklo: SKLO, ram: STUK, ramS: 0.14, parapet: true, pricle: PRICLE, ...o });
  const pas = (W, h0, h1, k, col = STUK, a = 0, b = W.L) => K.box(W, a, b, -k, 0.02, h0, h1, col);
  // nadokenní fronton: 'troj' | 'seg'
  const fronton = (W, u, s, h, v, typ, col = STUK) => K.profil(W, [u - s / 2, 0], [u + s / 2, 0], typ === 'troj' ? [[0, h], [s, h], [s / 2, h + v]] : [[0, h], [s, h], [s * 0.82, h + v * 0.7], [s / 2, h + v], [s * 0.18, h + v * 0.7]], 0.24, col, { od: 0 });
  const zabradli = (W, a, b, k, h, col) => { K.box(W, a, b, -k, -k + 0.06, h + 0.9, h + 1.0, col); for (let u = a; u <= b + 0.01; u += (b - a) / Math.round((b - a) / 0.35)) K.box(W, u - 0.03, u + 0.03, -k, -k + 0.05, h, h + 0.9, col); };
  const ZED = '#e6c3ae', STUK = '#f5eee4', SPARA = '#d6b09b', SOKL = '#9c948a', SKLO = '#3f4853', SKLO2 = '#262b33', PRICLE = '#f5f2ea';
  const PLECH = '#7b918c', PLECH2 = '#6e837f', TMAVA = '#33363a', ZLATO = '#c9a24e';
  const E = 16.6, EP = 4.7, H4 = 19.2, HV = 21.3;
  const P = K.ccw(K.doRamu(G, M.budovy[0].p));
  const [A, B, C, D] = K.doRamu(G, [[1497.7, 1141.48], [1513.24, 1125.18], [1525.86, 1138.57], [1509.55, 1152.03]].map(w));   // SZ, J, V, S roh
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: false });
  const U = stena(A, B), R = stena(C, D), N = stena(D, A);
  const RADY = [[6.6, 8.6], [10.2, 12.1], [13.7, 15.4]];
  for (const W of [U, R, N]) {
    K.pasy(W, [0, 0], [W.L, 0], 6.0, E - 1, 0.6, SPARA);
    pas(W, EP, EP + 0.3, 0.3); pas(W, 5.95, 6.2, 0.18); pas(W, 9.55, 9.8, 0.2); pas(W, 13.05, 13.3, 0.2);
    pas(W, E - 0.85, E - 0.4, 0.2); pas(W, E - 0.4, E, 0.6);
    for (let u = 0.4; u < W.L - 0.2; u += 0.75) K.box(W, u - 0.1, u + 0.1, -0.42, 0.02, E - 0.65, E - 0.4, STUK);
  }
  const lizeny = (W, us) => K.pilastry(W, [0, 0], [W.L, 0], us, 0.5, 0.12, 6.2, E - 0.85, STUK);

  // ===== průčelí do Lázeňské
  const OSY = [1.55, 3.85, 6.45, 8.85, 11.25, 13.65, 16.05, 18.65, 20.95], KRAJ = [0, 1, 7, 8];
  okna(U, OSY, 1.1, RADY, { ramS: 0.2 });
  OSY.forEach((u, i) => { const k = KRAJ.includes(i); fronton(U, u, 1.95, 8.95, 0.5, k ? 'troj' : 'seg'); fronton(U, u, 1.95, 12.4, 0.5, k ? 'seg' : 'troj'); pas(U, 15.6, 15.72, 0.2, STUK, u - 0.8, u + 0.8); });
  lizeny(U, [0.3, 2.7, 5.1, 17.35, 19.8, 22.2]);
  K.box(U, 5.2, 17.3, -0.45, 0, 5.0, 5.95, ZED); K.box(U, 5.1, 17.4, -0.5, 0, 5.95, 6.12, STUK);          // parapet mělkého balkonu
  for (const u of [5.25, 7.65, 10.05, 12.45, 14.85, 17.25]) K.box(U, u - 0.18, u + 0.18, -0.52, 0, 5.0, 6.0, STUK);
  // parter: tmavý portál s výlohami, uprostřed bílý portálek se zlatým klíčem
  K.box(U, 0.0, U.L - 0.05, -0.18, 0, 0.35, EP, TMAVA);
  const vyl = [1.6, 4.1, 6.6, 9.0, 13.6, 16.0, 18.5, 20.9];
  K.okna(U, [0, 0], [U.L, 0], { pozice: vyl, pocet: 8, sirka: 2.05, rady: [[0.6, 3.5]], sklo: '#4a5866', ram: null, parapet: false, sviti: 0.85, od: 0.2 });
  K.box(U, 10.2, 12.3, -0.3, 0, DNO, 4.6, STUK);
  K.dvere(U, [0, 0], [U.L, 0], 11.25, 1.3, 3.1, { barva: SKLO2, ram: STUK, ramS: 0.15, od: 0.32 });
  K.box(U, 9.95, 12.55, -0.55, 0, 3.9, 4.25, STUK);
  K.profil(U, [9.95, 0], [12.55, 0], [[0, 4.25], [2.6, 4.25], [1.3, 5.15]], 0.5, STUK, { od: 0 });
  K.box(U, 10.8, 11.7, -0.56, -0.5, 4.45, 4.58, ZLATO); K.box(U, 10.7, 10.95, -0.56, -0.5, 4.38, 4.65, ZLATO);

  // ===== severní bok (volné nároží, vzadu spojka k č. p. 19) a řeka
  okna(N, [N.L - 2.0], 1.1, RADY, { ramS: 0.2 });
  fronton(N, N.L - 2.0, 1.95, 8.95, 0.5, 'troj'); fronton(N, N.L - 2.0, 1.95, 12.4, 0.5, 'seg'); lizeny(N, [N.L - 0.3, N.L - 3.4]);
  K.box(N, N.L - 3.6, N.L, -0.18, 0, 0.35, EP, TMAVA);
  K.okna(N, [0, 0], [N.L, 0], { pozice: [N.L - 1.8], pocet: 1, sirka: 2.6, rady: [[0.6, 3.5]], sklo: '#4a5866', ram: null, parapet: false, sviti: 1, od: 0.2 });
  const OR = Array.from({ length: 7 }, (_, i) => R.L * (i + 0.5) / 7);
  okna(R, OR, 1.15, [[1.7, 3.7], ...RADY], { ramS: 0.2 });
  for (const u of OR) { fronton(R, u, 1.95, 8.95, 0.4, 'troj'); fronton(R, u, 1.95, 12.4, 0.4, 'troj'); }
  lizeny(R, [0.3, R.L - 0.3]);

  // ===== stanová plechová střecha s vrcholem uprostřed
  const X = [(A[0] + B[0] + C[0] + D[0]) / 4, (A[1] + B[1] + C[1] + D[1]) / 4], aw = [0, 0, 0, 0], Q = [A, B, C, D], Po = K.odsad(Q, 0.5);
  Q.forEach((_, i) => { const j = (i + 1) % 4; K.tri('R', G, [...Po[i], E], [...Po[j], E], [...X, HV], i % 2 ? PLECH2 : PLECH, aw); });
  // stojaté drážky plechu
  Q.forEach((_, i) => { const p = Po[i], q = Po[(i + 1) % 4]; for (let k = 1; k < 10; k++) { const f = k / 10, m = 1 - Math.abs(2 * f - 1), b = [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f], c = [b[0] + (X[0] - b[0]) * m * 0.9, b[1] + (X[1] - b[1]) * m * 0.9]; K.tram(G, [...b, E + 0.06], [...c, E + (HV - E) * m * 0.9 + 0.06], 0.07, 0.07, K.sv(PLECH, 0.86)); } });
  K.valec(G, X[0], X[1], 0.35, HV - 0.4, HV + 0.7, 8, '#aeb4b4');
  // ustoupené 4. patro do ulice (5 oken)
  const patro = (W, a, b, os) => {
    K.box(W, a, b, 0.7, 1.2, E - 0.1, H4, ZED);
    K.okna(W, [0, 0.7], [W.L, 0.7], { pozice: os, pocet: os.length, sirka: 1.15, rady: [[E + 0.55, E + 2.0]], sklo: SKLO, ram: STUK, ramS: 0.22, parapet: true, pricle: PRICLE });
    const [xs, xt] = W.st(...G.xy(X[0], X[1]));                          // střecha patra se zužuje k vrcholu stanu
    K.quad('R', W, [a - 0.35, 0.3, H4], [b + 0.35, 0.3, H4], [xs + 1.2, xt, HV + 0.1], [xs - 1.2, xt, HV + 0.1], PLECH, aw);
    K.box(W, a - 0.35, b + 0.35, 0.28, 0.45, H4 - 0.28, H4 + 0.03, TMAVA);
    for (const [u, x] of [[a, xs - 1.2], [b, xs + 1.2]]) {               // boky pod pultem
      K.quad('X', W, [u, 0.7, E], [x, xt, E], [x, xt, HV + 0.05], [u, 0.7, H4 + 0.03], ZED);
      const u2 = u === a ? a - 0.35 : b + 0.35; K.tram(W, [u2, 0.3, H4 - 0.1], [x, xt, HV], 0.14, 0.24, TMAVA);
    }
  };
  patro(U, 5.3, 17.2, OSY.slice(2, 7));
  for (const [u, t] of [[19.2, 3.2], [3.4, 3.4]]) K.box(U, u - 0.45, u + 0.45, t - 0.35, t + 0.35, E + 1.6, E + 1.95, '#c8d2d2');   // střešní okna
}
