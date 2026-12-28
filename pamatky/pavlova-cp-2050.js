// I. P. Pavlova 2050: nízká spojka mezi 441 a 473 s plochou tmavou střechou (~385,3 m n. m. podle laseru) a světlíkem podle orta.
// Bez fotky: hladká šedá omítka, vrata a okna jsou odhad podle sousedů.
export default function (M, K) {
  // rámec G: s podél strany, t dovnitř domu, h přímo v m n. m. (mapa = m n. m. − C; terén mapy je vyhlazený)
  const C = 384.5, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(880.29, 1802.9), E1 = w(884.41, 1796.55), G = K.ramec(O[0], O[1], -C, Math.atan2(E1[1] - O[1], E1[0] - O[0]));
  const q = (x, y) => G.st(...w(x, y)), DNO = K.dno + M.g + C;
  const L = 7.57, D = 11.3, E = 385.3, BILA = '#e6e2da', ZED = '#a09a92', z = K.vyskaF(G, L / 2, -1), u = K.vyskaF(G, L / 2, D + 1);
  const P = [[0, 0], [L, 0], [L, D], [0, D]];
  K.hranol(G, P, DNO, E, ZED, { vicko: '#4d4f52' });
  for (const [c, d] of [[0, 0.25], [D - 0.25, D]]) K.box(G, 0, L, c, d, E, E + 0.35, ZED, { top: '#8b8d8f' });   // atiky
  K.okna(G, [0, 0], [L, 0], { rady: [[382.7, 384.3]], pocet: 2, sirka: 1.6, okraj: 1.2, sklo: '#465462', ram: BILA, ramS: 0.1, pricle: BILA, parapet: false });
  K.dvere(G, [0, 0], [L, 0], L / 2, 2.6, Math.min(z + 2.4, 382.2), { h0: z, barva: '#5b5f63', ram: BILA, ramS: 0.12 });
  K.dvere(G, [L, D], [0, D], L / 2, 2.8, u + 2.6, { h0: u, barva: '#5b5f63', ram: BILA, ramS: 0.12 });
  K.box(G, 2.6, 4.6, 5.4, 7.4, E, E + 0.7, '#b9bcbc', { top: '#8fa3b0' });   // světlík
}
