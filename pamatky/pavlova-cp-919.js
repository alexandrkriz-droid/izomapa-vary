// I. P. Pavlova 919: okrově žlutý dům v ohybu ulice se stejným bílým štukem jako 920, polygonální arkýř na konzole a druhá věžička.
// Šedá plechová střecha s malými vikýři, u 920 červená. Podle Commons 158, 015, 121 a laseru (římsa ~394,5, střecha ~396,7–397,2 m n. m.).
export default function (M, K) {
  // rámec G: s podél strany, t dovnitř domu, h přímo v m n. m. (mapa = m n. m. − C; terén mapy je vyhlazený)
  const C = 384.5, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(938.13, 1720.64), E1 = w(940.5, 1726.85), G = K.ramec(O[0], O[1], -C, Math.atan2(E1[1] - O[1], E1[0] - O[0]));
  const q = (x, y) => G.st(...w(x, y)), DNO = K.dno + M.g + C;
  const ZED = '#e9c588', BILA = '#f3ead4', STIN = '#dcc9a0', SKLO = '#46525e', CERV = '#8f3d35', TMAVA = '#4a4546', STR_V = '#767c81', PLECH = '#878d91';
  // okna jen v patrech, která jsou nad terénem mapy
  const okna = (A, B, rady, o) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    const z = Math.max(...[0.1, 0.5, 0.9].map((k) => K.vyskaF(G, A[0] + (B[0] - A[0]) * k + n[0], A[1] + (B[1] - A[1]) * k + n[1])));
    const r = rady.filter(([h0]) => h0 > z + 0.4); if (r.length) K.okna(G, A, B, { ram: BILA, ramS: 0.1, parapet: false, ...o, rady: r });
  };
  // štukové průčelí: tři patra oken s nadokenními římsami a parapetní balustráda
  const pruceli = (A, B, osy, o = {}) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), Z = G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0])), a = [0, 0], b = [L, 0], pul = o.dvoj ? 1.15 : 0.58;
    const poz = o.dvoj ? osy.flatMap((u) => [u - 0.62, u + 0.62]) : osy, [r1, r2, r3] = RADY, m = pul + 0.3;
    K.okna(Z, a, b, { pozice: poz, pocet: poz.length, sirka: o.dvoj ? 0.95 : 1.15, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.17, parapet: true, pricle: BILA });
    for (const u of osy) {
      K.profil(Z, [u - m, 0], [u + m, 0], [[0, r1[1] + 0.3], [2 * m, r1[1] + 0.3], [2 * m - 0.1, r1[1] + 0.6], [m + 0.3, r1[1] + 0.95], [m - 0.3, r1[1] + 0.95], [0.1, r1[1] + 0.6]], 0.24, BILA, { bok: STIN });
      K.box(Z, u - m, u + m, -0.22, 0, r2[1] + 0.3, r2[1] + 0.52, BILA); K.box(Z, u - 0.35, u + 0.35, -0.18, 0, r2[1] + 0.52, r2[1] + 0.75, BILA);
      K.profil(Z, [u - m, 0], [u + m, 0], [[0.1, r3[1] + 0.2], [2 * m - 0.1, r3[1] + 0.2], [m, r3[1] + 0.6]], 0.16, BILA, { bok: STIN });
      K.balustrada(Z, [u - m, -0.3], [u + m, -0.3], r1[0] - 0.95, 0.8, BILA, { krok: 0.35 });
    }
  };
  // zdobený bílý vikýř s obloukovým štítkem nad hlavní římsou (u = místo na zdi A -> B, W = šířka)
  const vikyr = (A, B, u, W, pocet) => {
    const Z = G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0])), p = [[0, 394.5], [W, 394.5], [W, 396.9]];
    for (let i = 1; i < 8; i++) p.push([W * (1 - i / 8), 396.9 + Math.sin(Math.PI * i / 8) * 0.6]); p.push([0, 396.9]);
    K.box(Z, u - W / 2, u + W / 2, 0.25, 2.2, 394.5, 397.0, ZED, { top: STR_V }); K.profil(Z, [u - W / 2, 0.25], [u + W / 2, 0.25], p, 0.12, BILA);
    K.lem(Z, [u - W / 2, 0.25], [u + W / 2, 0.25], p.slice(2), BILA, 0.14, 0.4, -0.05);
    K.okna(Z, [u - W / 2, 0.1], [u + W / 2, 0.1], { pocet, pozice: pocet > 1 ? [W / 2 - 0.5, W / 2 + 0.5] : [W / 2], sirka: 0.75, rady: [[395.1, 396.6]], oblouk: 'seg', sklo: SKLO, ram: null, parapet: false });
  };
  // odsazení stran dovnitř, každá strana o jinou hodnotu
  const dovnitr = (P, d) => P.map((b, i) => {
    const n = P.length, j = (i + n - 1) % n, a = P[j], c = P[(i + 1) % n];
    const l = (p, r, o) => { const L = Math.hypot(r[0] - p[0], r[1] - p[1]), x = (r[1] - p[1]) / L, y = -(r[0] - p[0]) / L; return [x, y, x * p[0] + y * p[1] - o]; };
    const [a1, b1, c1] = l(a, b, d[j]), [a2, b2, c2] = l(b, c, d[i]), D = a1 * b2 - a2 * b1;
    return Math.abs(D) < 0.05 ? [b[0] - a2 * d[i], b[1] - b2 * d[i]] : [(c1 * b2 - c2 * b1) / D, (a1 * c2 - a2 * c1) / D];
  });
  const A = [0, 0], R = q(940.5, 1726.85), B = q(936.45, 1739.61), P = [A, R, B, q(923.88, 1731.27), q(926.2, 1724.7)], NAR = Math.atan2(B[1] - R[1], B[0] - R[0]) / 2;
  // ulice je v mapě výš než ve skutečnosti: přízemí podle terénu mapy, tři patra rozdělená do výšky hlavní římsy
  const U = K.vyskaF(G, R[0] + 1.5, R[1] + 1), KOR = U + 3.3, f = (394.0 - KOR) / 3, RADY = [0, 1, 2].map((i) => [KOR + 1.0 + i * f, KOR + 1.0 + i * f + f * 0.5]), KORDONY = [KOR, KOR + 2 * f];
  // nárožní věžička: sokl, prohnutá tmavá stříška s červenými hranami, plošinka a mřížka
  const vezicka = (c, r, zed) => {
    const V = G.sub(c[0], c[1], NAR), pr = [[1.0, 396.0], [0.74, 397.3], [0.55, 398.6], [0.47, 399.8]];
    K.jehlan(V, 0, 0, r * 1.1, r * 1.1, 394.5, 395.8, 4, zed, { buf: 'X' }); K.jehlan(V, 0, 0, r * 1.22, r * 1.22, 395.7, 396.0, 4, BILA, { buf: 'X', vicko: true });
    for (let i = 0; i < 3; i++) {
      K.jehlan(V, 0, 0, pr[i][0] * r, pr[i + 1][0] * r, pr[i][1], pr[i + 1][1], 4, TMAVA);
      for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + k * Math.PI / 2, b = (m) => [Math.cos(a) * pr[m][0] * r, Math.sin(a) * pr[m][0] * r, pr[m][1]]; K.tram(V, b(i), b(i + 1), 0.24, 0.24, CERV); }
    }
    K.jehlan(V, 0, 0, r * 0.47, r * 0.72, 399.8, 400.2, 4, CERV, { vicko: true });
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) K.box(V, a * r * 0.4 - 0.04, a * r * 0.4 + 0.04, b * r * 0.4 - 0.04, b * r * 0.4 + 0.04, 400.2, 401.0, '#5a3a36');
  };
  K.hranol(G, P, DNO, 394.5, ZED, { vicko: false });
  const I = dovnitr(P, [0.9, 0.9, 0, 0.3, 0]);
  P.forEach((a, i) => { const j = (i + 1) % 5; K.quad(i < 2 || i === 3 ? 'R' : 'X', G, [...a, 394.5], [...P[j], 394.5], [...I[j], 396.7], [...I[i], 396.7], i < 2 ? PLECH : '#d9c9a4'); });
  // plochá střecha: šedý plech, u 920 červený kus, uprostřed hnědý pás s komíny
  K.deska(G, I, 396.7, PLECH, { buf: 'R' });
  K.deska(G, K.ccw([q(937.2, 1721.1), q(938.2, 1724.4), q(931.8, 1726.2), q(930.3, 1723.4)]), 396.85, '#a5493d', { buf: 'R' });
  K.hranol(G, [q(935.0, 1738.2), q(927.2, 1733.0), q(929.0, 1726.9), q(934.4, 1726.2), q(936.0, 1728.6)], 396.7, 397.1, '#8b8d8f', { vicko: '#6b5a50', vickoBuf: 'R' });
  for (const [x, y, a, b, v] of [[933.6, 1735.2, 1.6, 0.8, 1.7], [929.6, 1733.0, 0.8, 1.6, 1.9], [930.6, 1728.6, 1.6, 0.8, 1.6], [934.0, 1727.6, 0.8, 1.4, 1.8]]) { const k = q(x, y); K.box(G, k[0], k[0] + a, k[1], k[1] + b, 397.0, 397.0 + v, '#d8d2c6', { top: '#55514c' }); }
  const LB = Math.hypot(B[0] - R[0], B[1] - R[1]);
  pruceli(A, R, [2.4]); pruceli(R, B, [3.9, 6.6, 9.3, 12.0]);
  K.pilastry(G, R, B, [2.5, LB - 0.3], 0.5, 0.2, KOR + 0.4, 393.7, BILA); K.pilastry(G, A, R, [0.35], 0.5, 0.2, KOR + 0.4, 393.7, BILA);
  // hlavní římsa s konzolkami a kordony kolem obou uličních stran
  for (const [X, Y] of [[A, R], [R, B]]) {
    const l = Math.hypot(Y[0] - X[0], Y[1] - X[1]), Z = G.sub(X[0], X[1], Math.atan2(Y[1] - X[1], Y[0] - X[0]));
    for (const h of KORDONY) K.box(Z, 0, l, -0.35, 0, h, h + 0.35, BILA, { dno: true });
    K.box(Z, 0, l, -0.3, 0, 393.7, 394.1, BILA); K.box(Z, 0, l, -0.7, 0.3, 394.1, 394.5, BILA, { dno: true, top: '#8b8f92' });
    for (let s = 0.4; s < l; s += 0.75) K.box(Z, s - 0.12, s + 0.12, -0.6, 0, 393.75, 394.1, STIN);
  }
  // nárožní polygonální arkýř od 1. patra na konzole a věžička
  const c = [R[0] - 0.9, R[1] + 0.9], V = G.sub(c[0], c[1], NAR), n8 = [];
  for (let i = 0; i < 8; i++) n8.push([Math.cos(Math.PI / 8 + i * Math.PI / 4) * 2.0, Math.sin(Math.PI / 8 + i * Math.PI / 4) * 2.0]);
  K.jehlan(V, 0, 0, 1.0, 2.0, KORDONY[0] - 0.9, KORDONY[0], 8, BILA, { buf: 'X', rot: Math.PI / 8 }); K.hranol(V, n8, KORDONY[0], 394.5, ZED, { vicko: false });
  for (const [h, v, p] of [[KORDONY[0], 0.35, 0.2], [KORDONY[1], 0.35, 0.25], [394.05, 0.45, 0.45]]) K.rimsa(V, n8, h, v, p, BILA);
  for (const i of [5, 6, 7]) K.okna(V, n8[i], n8[(i + 1) % 8], { pocet: 1, sirka: 0.8, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA });
  vezicka(c, 2.3, ZED);
  vikyr(A, R, 2.2, 1.5, 1); for (const u of [4.2, 7.0, 9.8]) vikyr(R, B, u, 1.5, 1);
  // restaurace v přízemí se zelenou markýzou
  K.okna(G, R, B, { pozice: [4.6, 8.0, 11.4], pocet: 3, sirka: 2.2, rady: [[U + 0.4, U + 2.3]], sklo: '#2c343e', ram: '#7a3a30', ramS: 0.12, parapet: false, sviti: 0.8 });
  const Z = G.sub(R[0], R[1], Math.atan2(B[1] - R[1], B[0] - R[0]));
  K.quad('X', Z, [2.6, -0.1, KOR - 0.2], [LB - 0.4, -0.1, KOR - 0.2], [LB - 0.4, -2.0, KOR - 1.0], [2.6, -2.0, KOR - 1.0], '#2f6b52');
  // dvorní strana
  okna(P[3], P[4], [[391.4, 393.2], [387.6, 389.4], [383.8, 385.6], [380.0, 381.8]], { pocet: 2, sirka: 1.1, sklo: SKLO });
}
