// Slovenská, šedá plechová hala u Gejzírparku hned severně od hotelu č. p. 2021: mírná sedlová střecha s hřebenem napříč údolím,
// světlý hřebenový větrák a tmavé větrací štěrbiny. Podle orta a laseru (okap ~7,4 m, hřeben ~11,3 m nad úrovní kurtu). Stěny, vrata
// a pásy oken jsou odhad bez fotky. Hotel na halu navazuje krčkem (v jeho modelu).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  // půdorys z dat podle začátku oid v rámci G
  const ring = (G, o, tol = 0.3) => K.zjednodus(K.ccw(M.data.budovy.find((b) => b.oid.startsWith(o)).ring.map(([x, y]) => G.st(...w(x, y)))), tol);
  // rámec: s k jihu (hotel), t k řece (východ)
  // terén mapy je tu vyhlazený a šikmý (na SZ o 9 m výš než u kurtu), hala proto stojí o 2 m výš než hotel, jinak by se utopila
  const zd = K.vyska(...w(1042.16, -32.65)) - M.g + 2.0, F = K.F.sub(0, 0, 0, zd), DNO = Math.min(K.dno, K.dno - zd) - 0.5, P = ring(F, '4cbd', 0.8);
  const STENA = '#c3c6c3', SOKL = '#99968f', STR = '#8a949c', SKLO = '#4b5a66', VRATA = '#6d7c88', BILA = '#e6e8e6', E = 7.4, V = 4.0, L = 18.75, W = 16.9;
  K.hranol(F, P, DNO, 1.0, SOKL, { vicko: false }); K.hranol(F, P, 1.0, E, STENA, { vicko: STR });
  K.sedlo(F, -L, L, -W, W, E, V, STR, { osa: 't', presah: 0.35, stit: STENA, tasky: false });
  const z = (s) => E + V * (1 - Math.abs(s) / L);
  for (let t = -W; t <= W; t += 1.3) for (const k of [-1, 1]) K.tram(F, [k * (L + 0.3), t, z(L + 0.3) + 0.04], [0, t, E + V + 0.04], 0.07, 0.07, K.sv(STR, 0.85));   // drážky plechu
  K.box(F, -0.35, 0.35, -W, W, E + V - 0.05, E + V + 0.22, BILA);                                             // hřebenový větrák
  for (const [s, a, b] of [[-9, -15, -11.5], [-9, 6, 10.5], [8.6, -13, W - 0.6]]) K.quad('X', F, [s, a, z(s) + 0.09], [s + 0.4, a, z(s + 0.4) + 0.09], [s + 0.4, b, z(s + 0.4) + 0.09], [s, b, z(s) + 0.09], '#4a5056');
  // štíty: svislé členění plechu, vrata k silnici, pásy oken
  const Z = [[-L, -W], [L, -W]], VY = [[L, W], [-L, W]], J = [[L, -W], [L, W]], S = [[-L, W], [-L, -W]];
  for (const [A, B] of [Z, VY]) K.pilastry(F, A, B, [0.2, 6.2, 12.5, 18.75, 25, 31.3, 37.3], 0.25, 0.1, 0.2, E, K.sv(STENA, 0.88));
  K.okna(F, ...Z, { pozice: [34], pocet: 1, sirka: 4.2, rady: [[0.3, 5.0]], sklo: VRATA, ram: BILA, ramS: 0.15, parapet: false, sviti: 0, od: 0.12 });
  K.okna(F, ...Z, { pozice: [15.6, 21.9, 28.1], pocet: 3, sirka: 5.2, rady: [[5.4, 6.6]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  K.okna(F, ...VY, { pozice: [3.2, 9.4, 15.6, 21.9, 28.1, 34.3], pocet: 6, sirka: 5.2, rady: [[5.2, 6.5]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  K.okna(F, ...S, { pocet: 5, okraj: 1.5, sirka: 4.6, rady: [[5.0, 6.3]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  K.okna(F, ...J, { pozice: [3.5, 9], pocet: 2, sirka: 4.0, rady: [[5.0, 6.3]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
}
