// Lázeňská 693, dům Galex: nárožní dům na jižním konci řady (vedle Raphaela č. p. 23), za uličkou k mostku stojí Kávovník č. p. 24.
// Meruňková omítka, 4 osy do Lázeňské v bílých svislých rámech přes 2. a 3. patro, nad nimi balkon s mříží a široká nástavba
// s terasou v mansardě z červených tašek (okap ~17 m, zlom ~20,4 m, vrchol ~22,8 m), uprostřed zaoblený štít. Parter s bronzovou
// markýzou zaoblenou kolem nároží, v 1. patře dvě velká okna mezi štukovými reliéfy (reklamní panely vynechány). Do uličky
// okna, vikýře a štítek se třemi oblouky, k řece dvě dlouhé balkonové desky a obloukovitá okénka.
// Podle fotek z Commons (01, 02, 06, 10 ulice, 03–05 řeka, 08 ulička), ortofota a laseru (medián 21,6, max 23,0 m).
// Rámec G: s podél Lázeňské od SZ (č. p. 23) k nároží, t dovnitř (k řece), h nad chodníkem.
export default function (M, K) {
  const ROHY = [[1530.54, 1105.24], [1535.34, 1096.44]];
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
  const ZED = '#ecba93', STUK = '#f4efe6', SOKL = '#8f958c', SKLO = '#3f4853', SKLO2 = '#262b33', PRICLE = '#f1ede2';
  const TASKY = '#a4523a', PLECH = '#6b7478', ZAB = '#33363a', BRONZ = '#55423a', RELIEF = '#d9a57e';
  const E = 17.0, H1 = 20.4, HV = 22.7;
  const [A, B, B2, C, D] = K.doRamu(G, [[1530.54, 1105.24], [1535.34, 1096.44], [1537.39, 1095.74], [1553.99, 1103.87], [1546.12, 1114.29]].map(w));
  const P = [A, B, B2, C, D];                                               // SZ, nároží (zkosené), JV (řeka), SV (řeka)
  K.hranol(G, P, DNO, 0.6, SOKL, { vicko: false });
  K.hranol(G, P, 0.6, E, ZED, { vicko: false });
  const U = stena(A, B), N = stena(B, B2), J = stena(B2, C), R = stena(C, D), L = U.L;
  const RADY = [[9.9, 11.8], [13.9, 15.8]];
  K.rimsa(G, P, E - 0.35, 0.35, 0.45, STUK);

  // ===== průčelí do Lázeňské
  const OSY = [1.55, 3.85, 6.2, 8.45];
  for (const u of OSY) {                                                    // bílé svislé rámy přes dvě patra
    K.box(U, u - 0.85, u + 0.85, -0.1, 0, 9.6, 16.3, STUK); K.box(U, u - 0.55, u + 0.55, -0.12, 0, 9.7, 15.95, ZED);
  }
  okna(U, OSY, 1.05, RADY, { ram: null, parapet: true, od: 0.14 });
  K.box(U, 0.05, L, -0.35, 0, 8.2, 9.35, ZED); pas(U, 9.35, 9.55, 0.45); pas(U, 8.05, 8.25, 0.42);      // plná parapetní deska nad 1. patrem
  K.box(U, 0.1, L - 0.05, -0.08, 0, 4.6, 8.05, STUK); K.box(U, 0.45, L - 0.35, -0.1, 0, 4.8, 7.8, ZED);
  for (const u of [0.85, 4.95, 9.15]) K.box(U, u - 0.35, u + 0.35, -0.16, 0, 4.9, 7.7, RELIEF);
  okna(U, [2.9, 7.05], 2.7, [[5.0, 7.5]], { sklo: SKLO2, ramS: 0.22, od: 0.12, sviti: 0.6 });
  // parter s výlohami a markýza kolem nároží
  for (const W of [U, N]) K.box(W, 0, W.L, -0.05, 0.02, 0.4, 4.4, '#d9cbb8');
  okna(U, [1.8, 4.8, 7.8], 2.3, [[0.6, 3.2]], { sklo: '#55636f', ram: BRONZ, ramS: 0.12, parapet: false, pricle: null, sviti: 0.85, od: 0.08 });
  okna(N, [N.L / 2], 1.4, [[0.6, 3.2]], { sklo: '#55636f', ram: BRONZ, ramS: 0.12, parapet: false, pricle: null, sviti: 1, od: 0.08 });
  const jd = [(C[0] - B2[0]) / J.L, (C[1] - B2[1]) / J.L], jn = [jd[1], -jd[0]], q = (u, k) => [B2[0] + jd[0] * u + jn[0] * k, B2[1] + jd[1] * u + jn[1] * k];
  const MV = [[0.1, 0], [L - 0.3, 0], ...[q(0, 0)], q(3.4, 0)], ME = [[0.1, -1.7], [L - 0.2, -1.7], [L + 1.15, -1.25], [q(0.2, 1.3)[0], q(0.2, 1.3)[1]], q(3.4, 0.9)];
  K.deska(G, [...ME, ...MV.slice().reverse()], 3.75, BRONZ);
  for (let i = 0; i + 1 < ME.length; i++) K.quad('X', G, [...ME[i], 3.35], [...ME[i + 1], 3.35], [...ME[i + 1], 3.8], [...ME[i], 3.8], BRONZ);
  const VN = [[0.1, 0], [L - 0.2, 0], [L, 0], q(0.1, 0), q(3.4, 0)];
  for (let i = 0; i + 1 < ME.length; i++) K.quad('X', G, [...ME[i], 3.8], [...ME[i + 1], 3.8], [...VN[i + 1], 4.45], [...VN[i], 4.45], '#5d6469');   // skleněná stříška
  for (let u = 1.2; u < L; u += 1.25) K.tram(G, [u, -1.68, 3.84], [u, 0, 4.48], 0.09, 0.06, BRONZ);

  // ===== do uličky (JJV) a nároží
  const OJ = Array.from({ length: 5 }, (_, i) => 2.2 + i * (J.L - 4.4) / 4);
  okna(J, OJ, 1.05, [[5.6, 7.5], ...RADY], { ramS: 0.2 });
  okna(J, [6.0, 9.8, 13.6], 1.8, [[0.9, 3.2]], { sklo: SKLO2, ram: BRONZ, ramS: 0.12, parapet: false, pricle: null, sviti: 0.8 });
  K.box(J, 0, 0.35, -0.1, 0, 4.5, 9.4, STUK); K.box(U, L - 0.3, L, -0.12, 0, 4.5, 9.4, STUK);

  // ===== k řece: 5 os, dvě dlouhé balkonové desky, obloukovitá okénka v přízemí
  const cr = R.L / 2, OR = [-4.4, -2.2, 0, 2.2, 4.4].map((x) => cr + x);
  for (const u of OR) { K.box(R, u - 0.8, u + 0.8, -0.1, 0, 9.6, 16.3, STUK); K.box(R, u - 0.52, u + 0.52, -0.12, 0, 9.7, 15.95, ZED); }
  okna(R, OR, 1.0, RADY, { ram: null, od: 0.14 }); okna(R, OR, 1.0, [[6.3, 8.0]], { ramS: 0.14 });
  okna(R, [cr - 4.4, cr, cr + 4.4], 0.85, [[1.7, 3.6]], { oblouk: 'pul', ramS: 0.14, parapet: false });
  K.box(R, 0.3, R.L - 0.5, -1.1, 0, 5.1, 5.9, ZED); K.box(R, 0.2, R.L - 0.4, -1.2, 0, 4.85, 5.1, STUK);
  K.box(R, cr - 3.3, cr + 3.3, -1.1, 0, 8.8, 9.6, ZED); K.box(R, cr - 3.4, cr + 3.4, -1.2, 0, 8.55, 8.8, STUK);

  // ===== mansarda z červených tašek po půdorysu, k č. p. 23 svislá štítová zeď
  const k = 1.5, Pk = K.odsad(P, 0.35), Pi0 = K.odsad(P, -k), Pi = Pi0.map((p) => p.slice()), aw = [1, G.P(0, 0, H1)[1], G.P(0, 0, E)[1], 0];
  const adn = [(D[0] - A[0]), (D[1] - A[1])], l = Math.hypot(...adn), e = [adn[0] / l, adn[1] / l];
  Pi[0] = [A[0] + e[0] * k, A[1] + e[1] * k]; Pi[4] = [D[0] - e[0] * k, D[1] - e[1] * k];                 // u souseda bez ústupu
  const Pe = Pk.map((p) => p.slice()); Pe[0] = [A[0] - e[0] * 0.35, A[1] - e[1] * 0.35]; Pe[4] = [D[0] + e[0] * 0.35, D[1] + e[1] * 0.35];
  for (let i = 0; i < 4; i++) K.quad('R', G, [...Pe[i], E], [...Pe[i + 1], E], [...Pi[i + 1], H1], [...Pi[i], H1], TASKY, aw);
  const X0 = [(Pi[0][0] + Pi[1][0]) / 2 - 1.2, 5.6], X1 = [(Pi[3][0] + Pi[4][0]) / 2 - 1.2, (Pi[3][1] + Pi[4][1]) / 2 - 4.2];
  const aw2 = [1, G.P(0, 0, HV)[1], G.P(0, 0, H1)[1], 0], HOR = '#a2583e';
  K.quad('R', G, [...Pi[2], H1], [...Pi[3], H1], [...X1, HV], [...X0, HV], HOR, aw2); K.quad('R', G, [...Pi[4], H1], [...Pi[0], H1], [...X0, HV], [...X1, HV], HOR, aw2);
  K.tri('R', G, [...Pi[0], H1], [...Pi[1], H1], [...X0, HV], HOR, aw2); K.tri('R', G, [...Pi[1], H1], [...Pi[2], H1], [...X0, HV], HOR, aw2); K.tri('R', G, [...Pi[3], H1], [...Pi[4], H1], [...X1, HV], HOR, aw2);
  K.quad('X', G, [...D, E - 1], [...A, E - 1], [...Pi[0], H1 + 0.05], [...Pi[4], H1 + 0.05], '#cfc0ae');        // štítová zeď nad č. p. 23
  K.rimsa(G, Pi, H1 - 0.12, 0.2, 0.12, PLECH);

  // ===== nástavba s balkonem a zaobleným štítem (ulice i řeka)
  const nastavba = (W, c, a) => {
    K.box(W, c - a, c + a, 0.35, 4.5, E, H1 + 0.1, ZED);
    K.okna(W, [0, 0.35], [W.L, 0.35], { pozice: [c - a + 1.55, c + a - 1.55], pocet: 2, sirka: 2.0, rady: [[E + 0.35, E + 2.5]], sklo: SKLO, ram: STUK, ramS: 0.2, parapet: false });
    for (const u of [c - a + 1.55, c + a - 1.55]) for (const z of [-0.5, 0, 0.5]) K.box(W, u + z - 0.05, u + z + 0.05, 0.25, 0.32, E + 0.35, E + 2.5, PRICLE);
    for (const u of [c - a + 1.55, c + a - 1.55]) K.box(W, u - 1, u + 1, 0.25, 0.32, E + 1.8, E + 1.9, PRICLE);
    K.box(W, c - 0.95, c + 0.95, 0.28, 0.4, E + 0.7, E + 2.4, STUK); K.box(W, c - 0.75, c + 0.75, 0.24, 0.4, E + 0.9, E + 2.2, ZED);
    K.box(W, c - a - 0.2, c + a + 0.2, 0.05, 4.6, H1 + 0.1, H1 + 0.32, STUK);
    // štít: odstupňovaný, uprostřed okno a půlkruh
    const T = H1 + 0.32;
    K.box(W, c - 2.6, c + 2.6, 0.45, 1.2, T, T + 0.5, ZED); K.box(W, c - 1.7, c + 1.7, 0.4, 4.2, T, T + 1.75, ZED); K.box(W, c - 1.8, c + 1.8, 0.3, 1.0, T + 1.7, T + 1.85, STUK);
    K.okna(W, [0, 0.4], [W.L, 0.4], { pozice: [c], pocet: 1, sirka: 1.35, rady: [[T + 0.4, T + 1.35]], sklo: '#8d9aa5', ram: STUK, ramS: 0.2, parapet: false });
    const pul = (r) => Array.from({ length: 11 }, (_, i) => [Math.cos(i * Math.PI / 10) * r, T + 1.85 + Math.sin(i * Math.PI / 10) * r]);
    K.profil(W, [c, 0.4], [c + 1, 0.4], pul(1.2), 0.5, STUK, { od: -0.45 }); K.profil(W, [c, 0.4], [c + 1, 0.4], pul(0.95), 0.06, ZED, { od: 0.05 });
    for (const z of [-1, 1]) K.koule(W, c + z * 2.0, 0.6, T + 0.45, 0.35, ZED);
    K.sedlo(W, c - 1.7, c + 1.7, 1.0, 4.2, T + 1.75, 0.5, PLECH, { osa: 't', presah: 0, stit: false, tasky: false });
    // balkon s mříží
    K.box(W, c - a - 0.6, c + a + 0.6, -0.95, 0.4, E - 0.12, E + 0.08, STUK); zabradli(W, c - a - 0.6, c + a + 0.6, 0.95, E + 0.08, ZAB);
    for (const u of [c - a - 0.6, c + a + 0.6]) K.box(W, u - 0.03, u + 0.03, -0.95, 0.3, E + 0.98, E + 1.08, ZAB);
  };
  nastavba(U, L / 2, 3.6);
  nastavba(R, cr, 4.2);

  // ===== vikýře do uličky a štítek se třemi oblouky
  for (const u of [3.6, 7.2]) { K.box(J, u - 0.75, u + 0.75, 0.25, 2.2, E + 0.4, E + 2.7, ZED, { top: PLECH }); K.okna(J, [0, 0.25], [J.L, 0.25], { pozice: [u], pocet: 1, sirka: 0.95, rady: [[E + 0.7, E + 2.35]], sklo: SKLO, ram: STUK, ramS: 0.18, parapet: false, pricle: PRICLE }); }
  const c3 = 12.6;
  K.box(J, c3 - 2.6, c3 + 2.6, 0.3, 3.4, E + 0.2, H1 + 0.5, ZED, { top: PLECH });
  K.okna(J, [0, 0.3], [J.L, 0.3], { pozice: [c3 - 1.7, c3, c3 + 1.7], pocet: 3, sirka: 0.95, rady: [[E + 0.8, E + 2.6]], sklo: SKLO, ram: STUK, ramS: 0.18, parapet: false, pricle: PRICLE });
  for (const u of [c3 - 1.7, c3, c3 + 1.7]) {
    const o = (r) => Array.from({ length: 9 }, (_, i) => [Math.cos(i * Math.PI / 8) * r, H1 + 0.5 + Math.sin(i * Math.PI / 8) * r * 1.25]);
    K.profil(J, [u, 0.3], [u + 1, 0.3], o(0.87), 0.4, STUK, { od: -0.35 }); K.profil(J, [u, 0.3], [u + 1, 0.3], o(0.5), 0.05, SKLO, { od: 0.05 });
  }
  // komíny
  for (const [s, t] of [[1.3, 8.2], [2.0, 13.4], [7.4, 9.6]]) K.box(G, s - 0.4, s + 0.4, t - 0.6, t + 0.6, H1, HV + 0.9, '#d8cfc2', { top: '#4e4a45' });
}
