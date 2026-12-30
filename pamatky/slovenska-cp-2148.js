// Slovenská 2148 – novější samostatný dům v údolí: dvě podlaží, tmavá valbová střecha s proskleným světlíkem u hřebene, malý
// severní přístavek a dlážděná terasa na jihu. Podle orta; stavba je mladší než laser, výška (~9,5 m) i fasáda jsou odhad.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  // půdorys z dat podle začátku oid v rámci G
  const ring = (G, o, tol = 0.3) => K.zjednodus(K.ccw(M.data.budovy.find((b) => b.oid.startsWith(o)).ring.map(([x, y]) => G.st(...w(x, y)))), tol);
  // rámec: s k západu, t k jihu; výšky od terasy
  const zd = Math.max(...[-6, 0, 7].map((s) => K.vyskaF(K.F, s, 8.5))) - 0.6, F = K.F.sub(0, 0, 0, zd), DNO = Math.min(K.dno, K.dno - zd) - 0.5, P = ring(F, '2557');
  const ZED = '#ece7db', SOKL = '#8e8a84', STR = '#454a51', SKLO = '#39434f', BILA = '#f6f3ec', DREVO = '#7a5a42', E = 6.1;
  K.hranol(F, P, DNO, 0.4, SOKL, { vicko: false }); K.hranol(F, P, 0.4, E - 0.9, ZED, { vicko: STR });
  K.box(F, -9, 8.95, -3.85, 7.6, E - 1.2, E, ZED);
  K.valba(F, -9, 8.95, -3.85, 7.6, E, 3.4, STR, { presah: 0.7 });
  K.sedlo(F, -2.6, 1.4, -7.5, -2.5, E - 0.9, 1.5, STR, { osa: 't', presah: 0.35, stit: ZED });
  K.box(F, -2.6, 1.6, 1.5, 2.6, E + 2.7, E + 3.7, '#dfe6ea', { top: '#b9d2df' });                          // světlík
  const o = { sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA }, J = [[8.95, 7.6], [-9, 7.6]];
  K.okna(F, ...J, { pozice: [2.2, 6.6, 11.2, 15.8], pocet: 4, sirka: 2.1, rady: [[0.3, 2.4]], ...o });
  K.okna(F, ...J, { pozice: [2.2, 6.6, 11.2, 15.8], pocet: 4, sirka: 1.4, rady: [[3.6, 5.1]], ...o });
  for (const [A, B] of [[[9, -3.8], [8.95, 7.6]], [[-9, 7.6], [-9, -3.9]]]) K.okna(F, A, B, { pocet: 3, okraj: 1.4, sirka: 1.3, rady: A[0] > 0 ? [[3.6, 5.1]] : [[0.9, 2.4], [3.6, 5.1]], ...o });
  K.okna(F, [-9, -3.9], [-2.6, -3.9], { pocet: 2, okraj: 1.0, sirka: 1.2, rady: [[0.9, 2.4], [3.6, 5.1]], ...o }); K.okna(F, [1.4, -3.9], [9, -3.8], { pocet: 2, okraj: 1.2, sirka: 1.2, rady: [[0.9, 2.4], [3.6, 5.1]], ...o });
  K.box(F, -9, 8.4, 7.6, 12.4, DNO, 0.1, '#c2bbb0');                                                         // terasa
  K.box(F, -9, 0, 12.2, 12.4, 0.1, 1.0, '#cfe0e4');
}
