// Kolmá, pavilon bez adresy pod č. p. 166: nízká stavba s plochou červenohnědou střechou v zatáčce ulice. K západu prosklená
// stěna mezi světlými sloupky, světlý betonový rám a lávka podél skla. Podle fotek 019 a 018, ortofota a mračna DMP 1G
// (střecha 405,6 na západě až 406,3 m n. m. na východě, ulice 400–402 m). Severní a jižní strana jsou odhad.
// Rámec G: s od SV rohu k SZ, t k jihu, h nad ulicí u SZ rohu.
export default function (M, K) {
  const O = [1661.07, 972.56], Q = [1648.4, 971.0], Z = 15.4, TOL = 0.3;
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]), L = Math.hypot(Q[0] - O[0], Q[1] - O[1]);
  const G = K.svet.sub(O[0] - OX, O[1] - OY, ANG, Z - M.g), DNO = K.dno - (Z - M.g) - 0.8;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), TOL), SKLO = '#3b4552', BILA = '#ece6d8';
  const S1 = 11.9, T0 = 0.5, T1 = 9.2, HV = 6.2, HZ = 5.6, H0 = 2.2, RAM = '#cfcbc2', TM = '#6e6a66', STR = '#8a4843';
  const q = [[0.15, 0.1], [S1, T0 + 0.5], [S1 + 0.3, T1 - 0.4], [0.45, T1 + 0.4]], hs = (s) => HV + (HZ - HV) * s / S1;
  K.hranol(G, P, DNO, H0, '#a9a296', { vicko: '#bdb9b0' });                                // podnož s lávkou podle půdorysu
  for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4]; K.quad('X', G, [...a, DNO], [...b, DNO], [...b, hs(b[0])], [...a, hs(a[0])], i === 1 || i === 2 ? '#b7b1a5' : TM); }
  const r = K.odsad(q, 0.3);
  const C = K.ccw(r); for (let i = 0; i < 4; i++) { const a = C[i], b = C[(i + 1) % 4]; K.quad('X', G, [...a, hs(a[0]) - 0.45], [...b, hs(b[0]) - 0.45], [...b, hs(b[0]) + 0.1], [...a, hs(a[0]) + 0.1], RAM); }
  const v = C.map((p) => [...p, hs(p[0]) + 0.1]); K.quad('R', G, v[0], v[1], v[2], v[3], STR, [0, 0, 0, 0]);
  const s = K.odsad(q, 0.05).map((p) => [...p, hs(p[0]) - 0.45]); K.quad('X', G, s[0], s[1], s[2], s[3], RAM);
  // prosklené strany (Z a zčásti S a J)
  const sklo = (a, b, n, h1) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); K.okna(G, a, b, { pozice: Array.from({ length: n }, (_, i) => l * (i + 0.5) / n), pocet: n, sirka: l / n - 0.35, rady: [[H0 + 0.25, h1]], sklo: '#37424d', ram: null, parapet: false, sviti: 0.5 }); };
  const c = K.ccw(q), e = (i) => [c[i], c[(i + 1) % 4]];
  for (let i = 0; i < 4; i++) { const [a, b] = e(i); if (a[0] < 1 && b[0] < 1) continue; sklo(a, b, a[0] > 10 && b[0] > 10 ? 4 : 5, 4.9); }
  K.box(G, 12.2, 12.3, 1.2, 8.6, H0, H0 + 1.0, '#8a8780');                                  // zábradlí lávky
}
