// Slovenská 2136 – nízký dům u silnice: jedno podlaží se světle šedou valbovou střechou, směrem do údolí (jihovýchod) podnož
// a úzký balkon. Podle orta; stavba je mladší než laser, výška (~5,3 m) i fasáda jsou odhad (čerpací stanice na fotce 017 je č. p. 2027).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  // půdorys z dat podle začátku oid v rámci G
  const ring = (G, o, tol = 0.3) => K.zjednodus(K.ccw(M.data.budovy.find((b) => b.oid.startsWith(o)).ring.map(([x, y]) => G.st(...w(x, y)))), tol);
  // rámec: s k jihozápadu, t k jihovýchodu (do údolí); výšky od silnice
  const zd = Math.max(K.vyskaF(K.F, 0, -4.5), 0), F = K.F.sub(0, 0, 0, zd), DNO = Math.min(K.dno, K.dno - zd) - 1, P = ring(F, '2d47');
  const ZED = '#e7e1d3', SOKL = '#a19a8e', STR = '#929aa1', SKLO = '#39434f', BILA = '#f4f1ea', E = 3.3;
  K.hranol(F, P, DNO, 0.1, SOKL, { vicko: false }); K.hranol(F, P, 0.1, E, ZED, { vicko: STR });
  K.valba(F, -8.05, 8.05, -4.2, 4.2, E, 2.0, STR, { presah: 0.6 });
  const o = { sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA };
  for (const q of K.hrany(F, P)) K.okna(F, q.A, q.B, { pocet: q.L > 10 ? 5 : 2, okraj: 1.3, sirka: 1.4, rady: [[0.9, 2.5]], ...o });
  K.box(F, -8, 8, 4.2, 5.3, -0.2, 0.05, '#c4beb2'); K.box(F, -8, 8, 5.2, 5.3, 0.85, 0.95, BILA); for (let s = -7.95; s < 8; s += 0.53) K.box(F, s - 0.04, s + 0.04, 5.2, 5.28, 0, 0.9, BILA);
  K.box(F, -1.5, -0.9, 0.5, 1.1, E + 1, E + 2.7, '#c9c3b8');
}
