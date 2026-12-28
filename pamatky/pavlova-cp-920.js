// I. P. Pavlova 920: nárožní dům společného bílého průčelí s 921, k Thermalu tři osy a nárožní arkýř s věžičkou, červená mansarda
// s řadou zdobených vikýřů. Podle Commons 158, 125, 059 a laseru (římsa ~394,5, zlom mansardy ~396,8, hřeben ~399,5 m n. m.).
export default function (M, K) {
  // rámec G: s podél strany, t dovnitř domu, h přímo v m n. m. (mapa = m n. m. − C; terén mapy je vyhlazený)
  const C = 384.5, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(925.28, 1708.21), E1 = w(934.97, 1711.9), G = K.ramec(O[0], O[1], -C, Math.atan2(E1[1] - O[1], E1[0] - O[0]));
  const q = (x, y) => G.st(...w(x, y)), DNO = K.dno + M.g + C;
  const ZED = '#ebecd6', BILA = '#f7f5ec', STIN = '#d9dac9', SKLO = '#46525e', CERV = '#9c3f36', TMAVA = '#4a4546', STR_V = CERV;
  const RADY = [[382.9, 385.1], [386.8, 389.0], [390.6, 392.7]], KORDONY = [381.4, 389.75];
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
  // střecha nad mnohoúhelníkem k hřebeni R0–R1 (každý roh k bližšímu konci hřebene)
  const strecha = (P, h, R0, R1, v, barva) => P.forEach((a, i) => {
    const b = P[(i + 1) % P.length], k = (c) => (Math.hypot(c[0] - R0[0], c[1] - R0[1]) < Math.hypot(c[0] - R1[0], c[1] - R1[1]) ? R0 : R1), ra = k(a), rb = k(b);
    K.tri('R', G, [...a, h], [...b, h], [...rb, v], barva); if (ra !== rb) K.tri('R', G, [...a, h], [...rb, v], [...ra, v], barva);
  });
  // odsazení stran dovnitř, každá strana o jinou hodnotu
  const dovnitr = (P, d) => P.map((b, i) => {
    const n = P.length, j = (i + n - 1) % n, a = P[j], c = P[(i + 1) % n];
    const l = (p, r, o) => { const L = Math.hypot(r[0] - p[0], r[1] - p[1]), x = (r[1] - p[1]) / L, y = -(r[0] - p[0]) / L; return [x, y, x * p[0] + y * p[1] - o]; };
    const [a1, b1, c1] = l(a, b, d[j]), [a2, b2, c2] = l(b, c, d[i]), D = a1 * b2 - a2 * b1;
    return Math.abs(D) < 0.05 ? [b[0] - a2 * d[i], b[1] - b2 * d[i]] : [(c1 * b2 - c2 * b1) / D, (a1 * c2 - a2 * c1) / D];
  });
  const A = [0, 0], R = q(934.97, 1711.9), B = q(938.13, 1720.64), P = [A, R, B, q(926.2, 1724.7), q(919.18, 1721.78)], NAR = Math.atan2(B[1] - R[1], B[0] - R[0]) / 2;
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
  // mansarda jen k ulicím, nad zlomem mírná střecha k hřebeni
  const I = dovnitr(P, [0.9, 0.9, 0, 0.3, 0]);
  P.forEach((a, i) => { const j = (i + 1) % 5; K.quad(i < 2 || i === 3 ? 'R' : 'X', G, [...a, 394.5], [...P[j], 394.5], [...I[j], 396.8], [...I[i], 396.8], i < 2 ? CERV : '#dcdccd'); });
  strecha(I, 396.8, q(923.6, 1716.2), q(930.2, 1720.2), 399.5, '#a5493d');
  // parter s výkladci a markýzou
  const z = K.vyskaF(G, 3.4, -1.5), LB = Math.hypot(B[0] - R[0], B[1] - R[1]);
  K.okna(G, A, R, { pozice: [2.0, 5.2], pocet: 2, sirka: 2.6, rady: [[z + 0.5, 380.7]], sklo: '#2c343e', ram: BILA, ramS: 0.14, parapet: false, sviti: 0.8 });
  K.quad('X', G, [0.4, -0.1, 381.3], [6.8, -0.1, 381.3], [6.8, -1.9, 380.4], [0.4, -1.9, 380.4], '#ece5d6');
  pruceli(A, R, [1.5, 3.65, 5.8]); pruceli(R, B, [3.7, 6.6]);
  K.pilastry(G, A, R, [0.3, 7.2], 0.55, 0.25, 381.9, 389.7, BILA); K.pilastry(G, A, R, [0.3, 7.2], 0.45, 0.2, 390.2, 393.7, BILA); K.pilastry(G, R, B, [2.4, LB - 0.3], 0.5, 0.2, 381.9, 393.7, BILA);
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
  for (const u of [1.3, 3.4, 5.5]) vikyr(A, R, u, 1.5, 1); for (const u of [4.0, 6.6]) vikyr(R, B, u, 1.5, 1);
  // dvorní strana, komíny
  okna(P[3], P[4], [[391.4, 393.2], [387.6, 389.4], [383.8, 385.6], [380.0, 381.8]], { pocet: 3, sirka: 1.1, sklo: SKLO });
  for (const [x, y] of [[922.6, 1718.0], [928.6, 1721.6]]) { const k = q(x, y); K.box(G, k[0] - 0.45, k[0] + 0.45, k[1] - 0.9, k[1] + 0.9, 397.5, 401.0, '#e2dccb', { top: '#55514c' }); }
}
