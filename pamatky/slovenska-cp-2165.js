// Slovenská 2165 – novější penzion v údolí: podélný dům s obytným podkrovím, tmavá sedlová střecha se třemi štítovými vikýři na
// každé straně, bílý štít k parkovišti. Podle orta; stavba je mladší než laser, výška (~8,8 m) i fasáda jsou odhad.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  // půdorys z dat podle začátku oid v rámci G
  const ring = (G, o, tol = 0.3) => K.zjednodus(K.ccw(M.data.budovy.find((b) => b.oid.startsWith(o)).ring.map(([x, y]) => G.st(...w(x, y)))), tol);
  // rámec: s k severovýchodu, t k severozápadu; výšky od parkoviště
  const zd = K.vyskaF(K.F, -14, 0), F = K.F.sub(0, 0, 0, zd), DNO = Math.min(K.dno, K.dno - zd) - 0.8, P = ring(F, '79d9');
  const ZED = '#eeeae1', SOKL = '#8e8a84', STR = '#454a51', SKLO = '#39434f', BILA = '#f8f5ee', E = 4.4, V = 4.4;
  K.hranol(F, P, DNO, 0.4, SOKL, { vicko: false }); K.hranol(F, P, 0.4, E, ZED, { vicko: STR });
  K.sedlo(F, -12.15, 12.15, -5.4, 5.4, E, V, STR, { presah: 0.5, stit: ZED });
  const o = { sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA };
  for (const z of [-1, 1]) for (const s of [-7.6, 0, 7.6]) {                                                 // štítové vikýře
    const Q = F.sub(s, z * 5.0, z > 0 ? 0 : Math.PI);
    K.box(Q, -1.7, 1.7, -4, 0, E - 0.2, 6.2, ZED); K.sedlo(Q, -1.7, 1.7, -4.4, 0, 6.2, 1.5, STR, { osa: 't', presah: 0.35, stit: ZED });
    K.okna(Q, [1.7, 0], [-1.7, 0], { pocet: 1, sirka: 1.8, rady: [[4.7, 6.0]], ...o });
  }
  for (const [A, B] of [[[12.15, 5.4], [-12.15, 5.4]], [[-12.15, -5.4], [12.15, -5.4]]]) K.okna(F, A, B, { pocet: 7, okraj: 1.4, sirka: 1.4, rady: [[1.0, 2.6]], ...o });
  for (const [A, B] of [[[-12.15, 5.4], [-12.15, -5.4]], [[12.15, -5.4], [12.15, 5.4]]]) { K.okna(F, A, B, { pocet: 3, okraj: 1.6, sirka: 1.3, rady: [[1.0, 2.6]], ...o }); K.okna(F, A, B, { pozice: [4.1, 6.7], pocet: 2, sirka: 1.2, rady: [[4.6, 6.1]], ...o }); }
  K.box(F, 1.0, 1.6, 0.6, 1.2, E + 3, E + V + 0.9, '#8f8a84');
}
