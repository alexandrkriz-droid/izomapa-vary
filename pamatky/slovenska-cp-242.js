// Slovenská 242 – samostatný dům ve svahu nad silnicí: světlý štít k jihu, strmá tmavá sedlová střecha a nižší přístavek
// s pultovou střechou podél východní strany. Podle orta a laseru (hřeben 12,3 m); rozvržení oken je odhad bez fotky.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  // půdorys z dat podle začátku oid v rámci G
  const ring = (G, o, tol = 0.3) => K.zjednodus(K.ccw(M.data.budovy.find((b) => b.oid.startsWith(o)).ring.map(([x, y]) => G.st(...w(x, y)))), tol);
  // rámec: s k jihojihozápadu (štít), t k východu; výšky od terénu před jižním štítem
  const zd = K.vyskaF(K.F, 7.2, 0), F = K.F.sub(0, 0, 0, zd), DNO = Math.min(K.dno, K.dno - zd) - 0.5, P = ring(F, '74cf');
  const ZED = '#e6e1d6', SOKL = '#9a9288', STR = '#444a52', SKLO = '#39434f', BILA = '#f4f1ea', E = 8.7, V = 3.6;
  K.hranol(F, P, DNO, 0.9, SOKL, { vicko: false }); K.hranol(F, P, 0.9, E, ZED, { vicko: STR });
  K.sedlo(F, -6.1, 6.1, -5.3, 5.25, E, V, STR, { presah: 0.6, stit: ZED });
  K.box(F, -4.6, 5.6, 5.2, 8.4, DNO, 3.6, ZED);                                                             // východní přístavek
  K.quad('R', F, [-4.9, 5.1, 5.7], [5.9, 5.1, 5.7], [5.9, 8.8, 3.5], [-4.9, 8.8, 3.5], STR);
  for (const s of [-4.6, 5.6]) K.tri('X', F, [s, 5.2, 3.6], [s, 8.4, 3.6], [s, 5.2, 5.6], ZED);
  const J = [[6.0, -5.2], [6.1, 5.2]], Z = [[-6.1, -5.3], [6.0, -5.2]], R3 = [[1.4, 2.7], [3.9, 5.3], [6.6, 8.0]], o = { sklo: SKLO, ram: BILA, ramS: 0.14, pricle: BILA };
  K.okna(F, ...J, { pozice: [1.8, 5.2, 8.6], pocet: 3, sirka: 1.15, rady: R3, ...o });
  K.okna(F, ...J, { pozice: [4.3, 6.1], pocet: 2, sirka: 0.95, rady: [[9.2, 10.5]], od: 0.16, ...o });
  K.okna(F, ...Z, { pozice: [2.2, 6.0, 9.8], pocet: 3, sirka: 1.1, rady: R3, ...o });
  K.okna(F, [6.1, 5.3], [-6.1, 5.3], { pozice: [2.6, 6.1, 9.6], pocet: 3, sirka: 1.0, rady: [R3[2]], ...o });
  K.okna(F, [-6.1, 5.3], [-6.1, -5.3], { pozice: [2.6, 8.0], pocet: 2, sirka: 1.0, rady: [R3[2]], ...o });
  K.dvere(F, [5.6, 5.2], [5.6, 8.4], 1.7, 1.0, 2.2, { barva: '#5a4030', ram: BILA, ramS: 0.12 });
  K.box(F, -3.4, -2.7, -0.5, 0.2, E + 2.6, E + 4.8, '#b8aca0', { top: '#6b635c' });
}
