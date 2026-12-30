// Slovenská 6, zadní část domu ve svahu: jednoduché křídlo s plechovou sedlovou střechou, která podle orta pokračuje nad plochou
// střechu předního domu. Bez fotky – růžová fasáda a okna jsou odhad podle průčelí (fotka 013).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  // půdorys z dat podle začátku oid v rámci G
  const ring = (G, o, tol = 0.3) => K.zjednodus(K.ccw(M.data.budovy.find((b) => b.oid.startsWith(o)).ring.map(([x, y]) => G.st(...w(x, y)))), tol);
  // výšky od silnice jako u č. p. 6, na které křídlo navazuje; s po svahu k jihovýchodu, t do svahu
  const zd = K.vyska(...w(1701, 443.8)) - M.g, F = K.F.sub(0, 0, 0, zd), DNO = Math.min(K.dno, K.dno - zd) - 0.5, P = ring(F, '23d3');
  const RUZ = '#e4c1ba', PLECH = '#8b9791', SKLO = '#39434f', BILA = '#f2efe8', E = 8.9;
  K.hranol(F, P, DNO, E, RUZ, { vicko: PLECH });
  K.sedlo(F, -6.7, 6.9, -3.35, 3.4, E, 2.0, PLECH, { valba: [2.6, 2.6], presah: 0.35, stit: RUZ, tasky: false });
  for (const q of K.hrany(F, P)) if (q.L > 5 && (q.n[0] < -0.8 || q.n[1] < -0.8)) K.okna(F, q.A, q.B, { pocet: 2, okraj: 1.2, sirka: 1.0, rady: [[6.6, 8.1]], sklo: SKLO, ram: BILA });
  K.box(F, -1.4, 0.6, -2.4, -1.5, E + 0.5, E + 1.7, PLECH);                                                 // střešní okno a komín
  K.box(F, 2.6, 3.2, 0.6, 1.2, E + 1, E + 3.0, '#a98a7d');
}
