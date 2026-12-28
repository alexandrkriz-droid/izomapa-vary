// I. P. Pavlova 921: střední dům bílého štukového průčelí 922–921–920 proti Thermalu. Čtyři dvojokna, atikové patro s tmavou
// zvonovou kopulí, plošinkou a hrotem, po stranách zdobené vikýře, šedá sedlová střecha.
// Podle Commons 158, 125, 059 a laseru DMP 1G (římsa ~394,5, hřeben ~399,2, atika ~400,7, plošinka kopule ~404,7 m n. m.).
export default function (M, K) {
  // rámec G: s podél strany, t dovnitř domu, h přímo v m n. m. (mapa = m n. m. − C; terén mapy je vyhlazený)
  const C = 384.5, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(911.03, 1700.33), E1 = w(925.95, 1706.61), G = K.ramec(O[0], O[1], -C, Math.atan2(E1[1] - O[1], E1[0] - O[0]));
  const q = (x, y) => G.st(...w(x, y)), DNO = K.dno + M.g + C;
  const L = 16.19, D = 15.3;
  const ZED = '#e9ebd8', BILA = '#f7f5ec', STIN = '#d9dac9', SKLO = '#46525e', STRECHA = '#50555b', STR_V = '#5b6066', KOP = '#41464d';
  const RADY = [[382.9, 385.1], [386.8, 389.0], [390.6, 392.7]];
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
  const P = [[0, 0], [L, 0], [L, D], [0, D]], A = [0, 0], B = [L, 0];
  K.hranol(G, P, DNO, 394.5, ZED, { vicko: false });
  K.sedlo(G, 0, L, 0.2, D, 394.6, 4.6, STRECHA, { presah: 0, stit: '#dcdccd' });
  // parter: tmavý obklad, výkladce, světlé markýzy; terén mapy tu stoupá k východu
  K.box(G, 0, L, -0.08, 0, DNO, 381.3, '#7a5444');
  for (const s of [2.5, 8.1, 13.7]) {
    K.okna(G, A, B, { pozice: [s], pocet: 1, sirka: 3.8, rady: [[K.vyskaF(G, s, -1.5) + 0.4, 380.6]], sklo: '#2c343e', ram: '#4d352b', ramS: 0.14, parapet: false, sviti: 0.8, od: 0.12 });
    K.quad('X', G, [s - 2.1, -0.15, 381.2], [s + 2.1, -0.15, 381.2], [s + 2.1, -2.0, 380.2], [s - 2.1, -2.0, 380.2], '#ece5d6');
  }
  K.box(G, 0, L, -0.35, 0, 381.3, 381.75, BILA);
  pruceli(A, B, [2.5, 6.75, 9.45, 13.7], { dvoj: true });
  K.pilastry(G, A, B, [0.45, 4.6, 11.6, L - 0.45], 0.8, 0.3, 381.75, 389.7, BILA); K.pilastry(G, A, B, [0.45, 4.6, 11.6, L - 0.45], 0.6, 0.25, 390.2, 393.7, BILA);
  for (const [s0, s1, k] of [[0, L, 0], [4.1, 12.1, 0.18]]) {
    K.box(G, s0, s1, -0.35 - k, 0, 389.75, 390.1, BILA, { dno: true });
    K.box(G, s0, s1, -0.3 - k, 0, 393.7, 394.1, BILA); K.box(G, s0, s1, -0.7 - k, 0.3, 394.1, 394.5, BILA, { dno: true, top: '#8b8f92' });
  }
  for (let s = 0.4; s < L; s += 0.75) K.box(G, s - 0.12, s + 0.12, -0.6, 0, 393.75, 394.1, STIN);   // konzolky
  vikyr(A, B, 2.2, 2.6, 2); vikyr(A, B, L - 2.2, 2.6, 2);
  // atikové patro s kopulí
  const a0 = 4.2, a1 = 12.0, t1 = 7.8, Q = [[a0, 0.05], [a1, 0.05], [a1, t1], [a0, t1]];
  K.hranol(G, Q, 394.5, 400.4, ZED, { vicko: STRECHA }); K.rimsa(G, Q, 398.3, 0.25, 0.22, BILA); K.rimsa(G, Q, 400.1, 0.4, 0.4, BILA);
  K.okna(G, [a0, 0.05], [a1, 0.05], { pozice: [1.93, 3.17, 4.63, 5.87], pocet: 4, sirka: 0.9, rady: [[395.2, 397.2]], oblouk: 'seg', sklo: SKLO, ram: BILA, pricle: BILA, ramS: 0.15 });
  for (const s of [6.75, 9.45]) {
    K.profil(G, [s - 1.3, 0.05], [s + 1.3, 0.05], [[0, 397.6], [2.6, 397.6], [1.8, 398.1], [1.3, 398.25], [0.8, 398.1]], 0.25, BILA, { bok: STIN });
    K.okna(G, [s - 1, 0.05], [s + 1, 0.05], { pocet: 1, sirka: 0.85, rady: [[399.0, 399.45]], sklo: SKLO, ram: BILA, ramS: 0.13, parapet: false });   // oválná okénka
  }
  K.pilastry(G, [a0, 0.05], [a1, 0.05], [0.4, 3.9, 7.4], 0.5, 0.15, 394.6, 398.2, BILA);
  const S = G.sub((a0 + a1) / 2, (t1 + 0.05) / 2), kop = [[3.95, 400.5], [3.85, 401.4], [3.5, 402.4], [2.85, 403.3], [2.0, 404.0], [1.35, 404.35], [1.25, 404.9], [1.75, 405.3]];
  for (let i = 0; i + 1 < kop.length; i++) {
    K.jehlan(S, 0, 0, kop[i][0] * 1.414, kop[i + 1][0] * 1.414, kop[i][1], kop[i + 1][1], 4, i > 4 ? '#363a40' : KOP, { vicko: i === kop.length - 2 });
    for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) if (i < 4) K.tram(S, [x * kop[i][0], y * kop[i][0], kop[i][1]], [x * kop[i + 1][0], y * kop[i + 1][0], kop[i + 1][1]], 0.2, 0.2, '#5d636b');
  }
  K.rotace(S, 0, 0, 405.3, [[0.3, 0], [0.12, 0.5], [0.28, 0.8], [0.06, 1.1], [0.04, 2.8]], 6, '#363a40', { buf: 'X' });
  // dvorní strana a komíny
  okna([L, D], [0, D], [[391.6, 393.4], [387.8, 389.6], [384.0, 385.8], [380.2, 382.0]], { pocet: 5, sirka: 1.1, okraj: 1.6, sklo: SKLO });
  for (const s of [0.1, L - 1.0]) K.box(G, s, s + 0.9, 6.4, 8.6, 397.5, 401.0, '#e2dccb', { top: '#55514c' });
}
