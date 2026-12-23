// Lázeňská 24, dům Kávovník: volně stojící novorenesanční nárožní dům mezi Galexem č. p. 693 (S, ulička k mostku) a domem
// Tržiště 25 (J). Šedobílá omítka s bílým štukem, do Lázeňské 5 polí (dvojokno – 1 – dvojokno – 1 – dvojokno), hladší bosovaný
// parter s výlohami a obloukovým vchodem, v 1. patře oblouková okna, ve 2. trojúhelné frontony, hlavní římsa ~16,8 m.
// Tmavá mansarda ze šupinové břidlice se dvěma zaoblenými nárožními kupolkami, vikýři a štítovým vikýřem uprostřed (~21,3 m),
// nahoře světlá plechová plošina se skleněným stanem. K řece balkony, lodžie a kamenný sokl.
// Podle fotek z Commons (01, 02, 08 čelně, 07 nároží, 09 podhled, 03–05 řeka) a ortofota. Laser nemá body: výšky z poměru
// k šířce průčelí 20,9 m na čelní fotce 02. Rámec G: s podél Lázeňské od SZ nároží k JZ, t dovnitř (k řece), h nad chodníkem.
export default function (M, K) {
  const ROHY = [[1538.05, 1091.21], [1547.1, 1072.42]];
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
  const ZED = '#dcd9d1', STUK = '#f1f0ea', PARTER = '#e6e2d6', SPARA = '#c9c4b6', SOKL = '#a39a8c', SKLO = '#3f4b58', SKLO2 = '#262b33', PRICLE = '#f3f2ec';
  const BRID = '#464a50', PLECH = '#9aa3a8', PLECH2 = '#5a646c', DREVO = '#6b3b2a', ZAB = '#3a3d40', RIEKA = '#ddd5bd';
  const E = 16.8, H1 = 20.0, EP = 4.8;
  const [A, B, C, D] = K.doRamu(G, [[1538.05, 1091.21], [1547.1, 1072.42], [1565.7, 1081.89], [1556.3, 1100.24]].map(w));   // SZ, JZ, JV, SV
  const P = [A, B, C, D], U = stena(A, B), J = stena(B, C), R = stena(C, D), N = stena(D, A);
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, EP, PARTER, { vicko: false });
  K.hranol(G, P, EP, E, ZED, { vicko: false });
  K.box(R, 0, R.L, -0.03, 0.02, EP, E, RIEKA);                              // k řece teplejší krémová
  const RADY = [[5.7, 7.2], [9.75, 11.65], [13.4, 15.2]];
  for (const [h, v, k] of [[EP - 0.15, 0.3, 0.28], [8.5, 0.3, 0.3], [9.25, 0.15, 0.12], [12.6, 0.25, 0.15], [15.75, 0.2, 0.15], [16.3, 0.5, 0.6]]) K.rimsa(G, P, h, v, k, STUK);
  for (const W of [U, J, N, R]) {
    K.pasy(W, [0, 0], [W.L, 0], 0.5, EP - 0.2, 0.55, SPARA);
    for (let u = 0.3; u < W.L; u += 0.8) K.box(W, u - 0.09, u + 0.09, -0.38, 0.02, 16.02, 16.3, STUK);
  }
  // bosované lizény po patrech
  const lizeny = (W, us) => { for (const u of us) for (let h = 5.1; h < 15.5; h += 0.85) if (!(h > 8.2 && h < 9.4) && !(h > 12.4 && h < 12.8)) K.box(W, u - 0.35, u + 0.35, -0.12, 0.02, h, h + 0.7, STUK); };
  // okna jednoho pole: u = střed, dva = dvojokno
  const poleOken = (W, u, dva) => {
    const os = dva ? [u - 0.65, u + 0.65] : [u], s = dva ? 2.9 : 1.75;
    okna(W, os, 0.92, [RADY[0]], { oblouk: 'pul', ramS: 0.14 }); okna(W, os, 0.92, RADY.slice(1), { ramS: 0.14 });
    fronton(W, u, s, 7.95, 0.45, 'seg'); fronton(W, u, s + 0.1, 11.95, dva ? 0.7 : 0.5, 'troj');
    pas(W, 11.8, 11.95, 0.22, STUK, u - s / 2, u + s / 2); pas(W, 15.4, 15.6, 0.25, STUK, u - s / 2, u + s / 2); pas(W, 13.05, 13.2, 0.16, STUK, u - s / 2, u + s / 2);
    pas(W, 5.05, 5.6, 0.2, STUK, u - s / 2, u + s / 2);
  };

  // ===== průčelí do Lázeňské
  const L = U.L, c = L / 2, POLE = [[2.6, 1], [6.5, 0], [c, 1], [L - 6.5, 0], [L - 2.6, 1]];
  for (const [u, d] of POLE) poleOken(U, u, d);
  lizeny(U, [0.42, 4.85, 8.15, L - 8.15, L - 4.85, L - 0.42]);
  okna(U, [2.7, 6.6, L - 6.6, L - 2.7], 2.45, [[0.7, 3.8]], { sklo: '#55636f', ram: DREVO, ramS: 0.13, parapet: false, pricle: null, sviti: 0.85, od: 0.08 });
  K.box(U, c - 1.6, c + 1.6, -0.22, 0, DNO, EP - 0.1, PARTER);
  K.dvere(U, [0, 0], [L, 0], c, 1.7, 2.7, { oblouk: 'pul', barva: DREVO, ram: STUK, ramS: 0.2, od: 0.25 });
  K.box(U, c - 1.7, c + 1.7, -0.95, 0, 8.6, 8.85, STUK); zabradli(U, c - 1.7, c + 1.7, 0.95, 8.85, ZAB);        // balkon
  for (const u of [2.6, L - 2.6]) for (const z of [-0.65, 0.65]) K.box(U, u + z - 0.55, u + z + 0.55, -0.42, -0.36, 5.1, 5.95, ZAB);   // vypouklé mříže

  // ===== boky do uliček: 5 polí po jednom okně (severní bok podle foto 07, jižní odhad)
  for (const W of [N, J]) {
    const os = [2.2, 6.3, W.L / 2, W.L - 6.3, W.L - 2.2];
    for (const u of os) poleOken(W, u, 0);
    lizeny(W, [0.42, W.L - 0.42]);
    okna(W, W === N ? [W.L - 2.6, W.L - 6.5] : [2.6, 6.5], 2.0, [[0.8, 3.6]], { sklo: '#55636f', ram: DREVO, ramS: 0.12, parapet: false, pricle: null, sviti: 0.8, od: 0.08 });
  }

  // ===== strana k řece
  {
    const l = R.L, m = l / 2;
    for (const [u, d] of [[2.6, 1], [6.5, 0], [m, 1], [l - 6.5, 0], [l - 2.6, 1]]) { poleOken(R, u, d); okna(R, d ? [u - 0.8, u + 0.8] : [u], 1.0, [[1.7, 3.7]], { ramS: 0.14 }); }
    lizeny(R, [0.42, l - 0.42]); K.box(R, 0, l, -0.12, 0, DNO, 0.9, SOKL);
    for (const u of [2.6, l - 2.6]) {                                       // balkony se sloupky
      K.box(R, u - 1.9, u + 1.9, -1.1, 0, 4.7, 5.0, STUK); K.balustrada(R, [u - 1.9, -1.0], [u + 1.9, -1.0], 5.0, 0.9, STUK, { krok: 0.5 });
      for (const z of [-1.75, 1.75]) K.valec(R, u + z, -0.95, 0.15, 5.9, 8.5, 6, STUK);
    }
    K.box(R, 0.4, l - 0.4, -1.15, 0, 8.5, 8.75, STUK); zabradli(R, 0.4, l - 0.4, 1.15, 8.75, ZAB);
    K.box(R, m - 1.9, m + 1.9, -1.0, 0, 5.0, 8.5, RIEKA); okna(stena(C, D, -1.02), [m - 0.7, m + 0.7], 0.95, [RADY[0]], { oblouk: 'pul' });
    for (const z of [-1.75, 0, 1.75]) K.valec(R, m + z, -0.95, 0.18, 8.75, 12.4, 6, STUK);
    K.box(R, m - 2.0, m + 2.0, -1.2, 0, 12.4, 12.75, STUK); zabradli(R, m - 1.9, m + 1.9, 1.15, 12.75, ZAB);
  }

  // ===== mansarda: vypouklá břidlice po obvodu, nahoře plochá plechová plošina
  const Q = K.odsad(P, 0.2), aw = [1, G.P(0, 0, H1)[1], G.P(0, 0, E)[1], 0];
  const V = [[0, 0], [0.35, 1.2], [0.9, 2.3], [1.75, H1 - E]].map(([k, h]) => [K.odsad(Q, -k), E + h]);
  for (let j = 0; j + 1 < V.length; j++) for (let i = 0; i < 4; i++) { const n = (i + 1) % 4; K.quad('R', G, [...V[j][0][i], V[j][1]], [...V[j][0][n], V[j][1]], [...V[j + 1][0][n], V[j + 1][1]], [...V[j + 1][0][i], V[j + 1][1]], BRID, aw); }
  const T = V[3][0]; K.rimsa(G, T, H1 - 0.15, 0.3, 0.2, PLECH2);
  const X = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], T2 = T.map((p) => [X[0] + (p[0] - X[0]) * 0.42, X[1] + (p[1] - X[1]) * 0.42]);
  for (let i = 0; i < 4; i++) { const n = (i + 1) % 4; K.quad('R', G, [...T[i], H1 + 0.1], [...T[n], H1 + 0.1], [...T2[n], H1 + 0.9], [...T2[i], H1 + 0.9], PLECH); K.tri('X', G, [...T2[i], H1 + 0.9], [...T2[n], H1 + 0.9], [...X, H1 + 2.4], i % 2 ? '#b9c6cc' : '#a8b6be', [0.2, 1, 1, 0]); }
  // nárožní kupolky: čtyřboké vypouklé báně nad krajními dvojokny průčelí
  for (const [W, u] of [[U, 2.6], [U, L - 2.6], [R, 2.6], [R, R.L - 2.6]]) {
    const pr = [[2.6, 0], [2.6, 1.4], [2.3, 2.8], [1.65, 3.9], [0.95, 4.5]];
    for (let j = 0; j + 1 < pr.length; j++) K.jehlan(W, u, 2.8, pr[j][0] * Math.SQRT2, pr[j + 1][0] * Math.SQRT2, E + pr[j][1], E + pr[j + 1][1], 4, K.sv(BRID, 1.12), { aw });
    K.box(W, u - 0.95, u + 0.95, 1.5, 3.4, E + 4.45, E + 4.65, PLECH2); K.jehlan(W, u, 2.8, 1.4, 0.05, E + 4.65, E + 5.4, 4, PLECH2);
    for (const z of [-2.75, 2.75]) { K.box(W, u + z - 0.2, u + z + 0.2, -0.15, 0.25, E, E + 0.7, '#8d9ba3'); K.jehlan(W, u + z, 0.05, 0.28, 0.02, E + 0.7, E + 1.8, 4, '#8d9ba3', { buf: 'X' }); }   // plechové jehlance
  }
  // vikýře a střední štítový vikýř
  const vik = (W, us) => { for (const u of us) K.vikyr(W, u, -0.05, Math.PI, 1.3, 2.4, E, 1.75, STUK, PLECH2, { ram: STUK }); };
  vik(U, [2.6, 6.5, L - 6.5, L - 2.6]); vik(R, [2.6, 6.5, R.L - 6.5, R.L - 2.6]);
  for (const W of [N, J]) vik(W, [6.3, W.L / 2, W.L - 6.3]);
  for (const W of [U, R]) {
    const m = W.L / 2, F2 = [[m, 0], [m + 1, 0]];
    K.box(W, m - 1.4, m + 1.4, -0.1, 2.6, E, E + 2.4, STUK);
    okna(stena(W === U ? A : C, W === U ? B : D, -0.1), [m], 0.85, [[E + 0.35, E + 1.9]], { ramS: 0.2 });
    for (const z of [-1, 1]) K.profil(W, ...F2, [[z * 1.4, E], [z * 2.4, E], [z * 2.3, E + 0.6], [z * 1.8, E + 0.7], [z * 1.4, E + 1.5]], 0.3, STUK, { od: -0.2 });   // voluty
    K.box(W, m - 1.65, m + 1.65, -0.3, 2.7, E + 2.4, E + 2.65, STUK);
    K.box(W, m - 0.8, m + 0.8, -0.05, 1.8, E + 2.65, E + 3.8, STUK); K.koule(W, m, 0.0, E + 2.95, 0.3, '#c2c4c2');
    K.box(W, m - 1.0, m + 1.0, -0.2, 1.9, E + 3.8, E + 3.95, STUK); K.profil(W, ...F2, [[-1.0, E + 3.95], [1.0, E + 3.95], [0, E + 4.6]], 2.0, STUK, { od: -1.8 });
  }
  // komíny
  for (const [s, t] of [[5.6, 7.0], [L - 5.6, 6.6], [5.2, 14.5], [L - 5.4, 14.6]]) K.box(G, s - 0.75, s + 0.75, t - 0.4, t + 0.4, H1, H1 + 2.2, '#cfcdc6', { top: '#5a5650' });
}
