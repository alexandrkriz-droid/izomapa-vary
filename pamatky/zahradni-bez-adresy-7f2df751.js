// Terasa ve svahu za domy Zahradní 164 a 60 (bez adresy): betonová plošina s opěrnou zdí k domům, zábradlím, malým přístřeškem
// v severozápadním rohu a krátkou světlou lávkou k č. p. 164. Bez fotky: tvar a barvy podle orta, výšky přístřešku podle laseru
// (plošina 390,2, přístřešek 392,9 m n. m.). Plošina sedí na terénu mapy (svah je v mapě hladší než ve skutečnosti).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(888.82, 1570.69), Z = w(882.23, 1580.38), ANG = Math.atan2(Z[1] - O[1], Z[0] - O[0]);
  const G0 = K.svet.sub(O[0], O[1], ANG), L = Math.hypot(Z[0] - O[0], Z[1] - O[1]), S = 5.84;   // s podél domů k SZ, t do svahu
  const nahore = Math.max(...[0, L / 2, L].map((s) => K.vyskaF(G0, s, S))), G = K.svet.sub(O[0], O[1], ANG, nahore + 0.15), DNO = K.dno - nahore - 1.5;
  const BET = '#a8a49a', DESKA = '#7d7b78', ZAB = '#5b605f';
  const P = [[0, 0], [L, 0], [L, S], [0, S]];
  K.hranol(G, P, DNO, 0, '#8f8a7f', { vicko: DESKA });
  K.rimsa(G, P, 0, 0.22, 0.1, BET);
  for (let s = 1.6; s < L; s += 2.6) K.box(G, s - 0.25, s + 0.25, -0.25, 0, DNO, -0.1, '#857f74');               // pilíře opěrné zdi
  const zab = (a, b) => { const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.4)); K.tram(G, [...a, 1.2], [...b, 1.2], 0.08, 0.08, ZAB); K.tram(G, [...a, 0.75], [...b, 0.75], 0.05, 0.05, ZAB); for (let i = 0; i <= n; i++) { const s = a[0] + (b[0] - a[0]) * i / n, t = a[1] + (b[1] - a[1]) * i / n; K.box(G, s - 0.05, s + 0.05, t - 0.05, t + 0.05, 0.2, 1.2, ZAB); } };
  zab([0.1, 0.1], [L - 1.9, 0.1]); zab([0.1, 0.1], [0.1, S - 0.1]); zab([0.1, S - 0.1], [L - 2.9, S - 0.1]);
  // přístřešek v SZ rohu
  K.box(G, L - 2.7, L - 0.1, 1.7, S - 0.1, 0, 2.3, '#9b8f80'); K.quad('R', G, [L - 3.0, 1.3, 2.35], [L + 0.1, 1.3, 2.35], [L + 0.1, S + 0.1, 2.8], [L - 3.0, S + 0.1, 2.8], '#4b545c');
  K.box(G, L - 2.7, L - 0.1, 1.72, S - 0.1, 2.3, 2.4, '#4b545c');
  K.okna(G, [L - 2.7, 1.7], [L - 0.1, 1.7], { pocet: 1, sirka: 1.0, rady: [[0.05, 2.0]], sklo: '#4a3f36', ram: null, parapet: false, sviti: 0 });
  K.okna(G, [L - 2.7, S - 0.1], [L - 2.7, 1.7], { pocet: 1, sirka: 1.6, rady: [[0.9, 1.9]], sklo: '#4d5a64', ram: '#d6d1c6', ramS: 0.1, parapet: false });
  // lávka k zadní stěně č. p. 164
  const C = G.st(...w(886.3, 1582.2)), a = [L - 1.0, 0], d = Math.hypot(C[0] - a[0], C[1] - a[1]) || 1;
  K.tram(G, [a[0], a[1], -0.1], [C[0], C[1], -0.1], 1.5, 0.25, '#cbc4b4');
  for (const k of [-0.7, 0.7]) { const n = [-(C[1] - a[1]) / d * k, (C[0] - a[0]) / d * k]; K.tram(G, [a[0] + n[0], a[1] + n[1], 0.45], [C[0] + n[0], C[1] + n[1], 0.45], 0.15, 0.95, '#d8d1c0'); }
}
