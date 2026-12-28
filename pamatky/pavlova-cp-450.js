// I. P. Pavlova 450 (čajovna): neorenesanční dům s okrovou fasádou, plochá šedá plechová střecha ~396,7 m n. m. s řadou komínů v ose.
// Uliční průčelí podle Commons 123 (přízemí a 1. patro), dvorní strana a počet pater odhad podle laseru; střecha podle orta.
export default function (M, K) {
  // rámec G: s podél strany, t dovnitř domu, h přímo v m n. m. (mapa = m n. m. − C; terén mapy je vyhlazený)
  const C = 384.5, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(915.32, 1744.55), E1 = w(923.88, 1731.27), G = K.ramec(O[0], O[1], -C, Math.atan2(E1[1] - O[1], E1[0] - O[0]));
  const q = (x, y) => G.st(...w(x, y)), DNO = K.dno + M.g + C;
  const L = 15.8, D = 15.05, E = 396.4, BILA = '#eadfc6', ZED = '#c39a62', DVUR = '#ddd2b8', SKLO = '#414c57', PLECH = '#777c80', STUK = '#d9c49a';
  // okna jen v patrech, která jsou nad terénem mapy
  const okna = (A, B, rady, o) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    const z = Math.max(...[0.1, 0.5, 0.9].map((k) => K.vyskaF(G, A[0] + (B[0] - A[0]) * k + n[0], A[1] + (B[1] - A[1]) * k + n[1])));
    const r = rady.filter(([h0]) => h0 > z + 0.4); if (r.length) K.okna(G, A, B, { ram: BILA, ramS: 0.1, parapet: false, ...o, rady: r });
  };
  const P = [[0, 0], [L, 0], [L, D], [0, D]];
  K.hranol(G, P, DNO, E, DVUR, { vicko: PLECH });
  // mírné plechové plochy k ulici a do dvora, uprostřed nižší hnědý pás s komíny
  K.quad('R', G, [0, -0.35, E], [L, -0.35, E], [L, 5.6, E + 0.5], [0, 5.6, E + 0.5], '#63686d'); K.quad('R', G, [L, D + 0.4, E], [0, D + 0.4, E], [0, 9.6, E + 0.5], [L, 9.6, E + 0.5], PLECH);
  K.box(G, 0, L, 5.6, 9.6, E, E + 0.25, '#6b5a50'); K.box(G, 0, L, 5.45, 5.6, E, E + 0.5, '#8b8d8f'); K.box(G, 0, L, 9.6, 9.75, E, E + 0.5, '#8b8d8f');
  for (const [s, t, a, b, v] of [[1.6, 6.2, 1.8, 0.8, 1.9], [5.2, 7.2, 0.8, 1.6, 2.2], [8.4, 6.4, 1.8, 0.8, 1.8], [11.4, 7.6, 1.6, 0.8, 2.1], [14.0, 6.2, 0.8, 1.6, 1.9]]) K.box(G, s, s + a, t, t + b, E, E + v, '#d8d2c6', { top: '#55514c' });
  // dvorní strana
  okna([0, 0], [L, 0], [[393.2, 395.1], [389.7, 391.6], [386.2, 388.1], [382.7, 384.6], [379.3, 381.1]], { pocet: 5, sirka: 1.1, okraj: 1.4, sklo: SKLO, pricle: BILA });
  K.box(G, 0, L, -0.3, 0, E - 0.35, E, '#cfc4aa');
  // uliční průčelí: přízemí s výkladci a modrou markýzou, čtyři patra s nadokenními římsami (výška přízemí podle terénu mapy)
  const U = K.vyskaF(G, L / 2, D + 1.5), f = (E - 0.7 - U - 3.6) / 4, A = [L, D], B = [0, D], osy = [1.6, 4.1, 6.6, 9.2, 11.7, 14.2];
  K.box(G, 0, L, D - 0.1, D + 0.05, U + 3.6, E, ZED); K.box(G, 0, L, D - 0.1, D + 0.05, DNO, U + 3.6, '#dcb27a');
  const R = [0, 1, 2, 3].map((i) => [U + 4.3 + i * f, U + 4.3 + i * f + f * 0.62]);
  K.okna(G, A, B, { pozice: osy, pocet: 6, sirka: 1.05, rady: R, sklo: SKLO, ram: STUK, ramS: 0.16, pricle: BILA, od: 0.1 });
  for (const u of osy) for (const [, h] of R.slice(0, 2)) K.box(G, L - u - 0.8, L - u + 0.8, D, D + 0.25, h + 0.22, h + 0.42, STUK);
  K.okna(G, A, B, { pozice: [2.8, 7.9, 13.0], pocet: 3, sirka: 3.4, rady: [[U + 0.5, U + 2.5]], sklo: '#2c343e', ram: '#6b4a32', ramS: 0.12, parapet: false, od: 0.1 });
  K.quad('X', G, [0.5, D + 0.1, U + 3.3], [L - 0.5, D + 0.1, U + 3.3], [L - 0.5, D + 2.0, U + 2.6], [0.5, D + 2.0, U + 2.6], '#2f3f78');
  for (const h of [U + 3.6, U + 3.6 + f]) K.box(G, 0, L, D, D + 0.2, h, h + 0.22, STUK);
  K.box(G, 0, L, D, D + 0.55, E - 0.55, E, STUK);
}
