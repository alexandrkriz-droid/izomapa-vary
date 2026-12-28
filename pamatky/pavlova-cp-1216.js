// I. P. Pavlova 1216: vysoký činžovní dům z 20.–30. let v ohybu ulice, šedobéžová omítka, hnědooranžová tašková střecha s červenou
// lucernou, dvorní trakt s plochou střechou a polygonální schodišťovou věží s červenou zvonovou stříškou.
// Podle Commons 158 (dvorní strana) a laseru (okap ~402,8, hřeben ~406, dvorní trakt ~401,7 m n. m.); uliční průčelí je odhad.
export default function (M, K) {
  // rámec G: s podél strany, t dovnitř domu, h přímo v m n. m. (mapa = m n. m. − C; terén mapy je vyhlazený)
  const C = 385.5, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(880.85, 1825.06), E1 = w(854.63, 1839.46), G = K.ramec(O[0], O[1], -C, Math.atan2(E1[1] - O[1], E1[0] - O[0]));
  const q = (x, y) => G.st(...w(x, y)), DNO = K.dno + M.g + C;
  const ZED = '#b3aa98', SVETLA = '#c6bda8', STIT = '#ddd8cc', BILA = '#e6e0d3', SKLO = '#45505b', TASKY = '#a9592f', CERV = '#97362f', E = 402.7;
  // okna jen v patrech, která jsou nad terénem mapy
  const okna = (A, B, rady, o) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    const z = Math.max(...[0.1, 0.5, 0.9].map((k) => K.vyskaF(G, A[0] + (B[0] - A[0]) * k + n[0], A[1] + (B[1] - A[1]) * k + n[1])));
    const r = rady.filter(([h0]) => h0 > z + 0.4); if (r.length) K.okna(G, A, B, { ram: BILA, ramS: 0.1, parapet: false, ...o, rady: r });
  };
  // střecha nad mnohoúhelníkem k hřebeni R0–R1 (každý roh k bližšímu konci hřebene)
  const strecha = (P, h, R0, R1, v, barva) => P.forEach((a, i) => {
    const b = P[(i + 1) % P.length], k = (c) => (Math.hypot(c[0] - R0[0], c[1] - R0[1]) < Math.hypot(c[0] - R1[0], c[1] - R1[1]) ? R0 : R1), ra = k(a), rb = k(b);
    K.tri('R', G, [...a, h], [...b, h], [...rb, v], barva); if (ra !== rb) K.tri('R', G, [...a, h], [...rb, v], [...ra, v], barva);
  });
  // H = půdorys pod taškovou střechou, X = nižší dvorní trakt
  const J0 = q(870.67, 1818.4), J1 = q(880.85, 1825.06), H = [J1, q(854.63, 1839.46), q(846.0, 1829.6), q(849.4, 1830.27), q(855.1, 1827.18), J0];
  const X = [q(855.1, 1827.18), q(854.06, 1825.28), q(855.39, 1822.81), q(858.44, 1821.2), q(862.78, 1818.23), J0];
  K.hranol(G, [q(846.2, 1829.9), q(844.99, 1828.53), q(846.34, 1827.24), q(849.4, 1830.27)], DNO, 392.9, ZED, { vicko: '#6d6a66' });   // nízká terasa na západě
  K.hranol(G, H, DNO, E, ZED, { vicko: false }); K.rimsa(G, H, E - 0.4, 0.4, 0.35, BILA);
  K.hranol(G, X, DNO, 401.5, ZED, { vicko: '#5f6368' }); K.rimsa(G, X, 401.2, 0.35, 0.2, '#8c4a40');
  // střecha: valba na západě, na východě holý světlý štít nad 441
  const R1 = q(875.85, 1821.75);
  strecha(K.odsad(H, 0.35), E, q(858.3, 1831.8), R1, 406.1, TASKY);
  K.profil(G, J0, J1, [[0, E - 6], [12.16, E - 6], [12.16, E], [6.1, 406.3], [0, E]], 0.12, STIT, { od: 0.3 });
  // červená lucerna na hřebeni
  const l = q(866.6, 1827.2), N = G.sub(l[0], l[1]);
  K.box(N, -1.9, 1.9, -1.5, 1.5, 404.5, 406.9, CERV); K.box(N, -2.2, 2.2, -1.8, 1.8, 406.9, 407.15, K.sv(CERV, 0.85));
  K.jehlan(N, 0, 0, 2.2, 1.0, 407.15, 407.8, 4, CERV); K.box(N, -0.65, 0.65, -0.65, 0.65, 407.6, 409.9, CERV);
  K.okna(N, [0.65, 0.65], [-0.65, 0.65], { pocet: 1, sirka: 0.6, rady: [[408.3, 409.5]], sklo: '#4a2320', ram: null, parapet: false });
  K.jehlan(N, 0, 0, 1.25, 0.5, 409.9, 410.5, 4, CERV); K.jehlan(N, 0, 0, 0.5, 0, 410.5, 411.8, 4, CERV);
  // trojúhelníkové vikýřky na dvorní straně střechy
  for (const [x, y] of [[858.0, 1827.8], [869.4, 1821.7]]) {
    const [s, t] = q(x, y); K.tri('X', G, [s - 0.9, t + 0.4, 403.9], [s + 0.9, t + 0.4, 403.9], [s, t + 0.4, 405.0], '#2e2b2a');
    for (const k of [-1, 1]) K.tri('R', G, [s + k, t + 0.5, 403.9], [s, t + 0.5, 405.15], [s, t - 1.6, 405.2], TASKY);
  }
  // dvorní okna po patrech 3,3 m
  const RADY = [0, 1, 2, 3, 4, 5, 6].map((i) => [398.9 - i * 3.3, 400.7 - i * 3.3]);
  okna(H[3], H[4], RADY, { pocet: 2, sirka: 1.2, okraj: 0.8, sklo: SKLO, pricle: BILA });
  okna(X[1], X[2], RADY, { pocet: 1, sirka: 1.1, sklo: SKLO }); okna(X[2], X[3], RADY, { pocet: 1, sirka: 0.7, sklo: SKLO }); okna(X[3], X[4], RADY, { pocet: 2, sirka: 1.1, okraj: 0.7, sklo: SKLO, pricle: BILA });
  // schodišťová věž
  const v = q(865.3, 1818.0), S = G.sub(v[0], v[1]), n8 = [], r = 2.75;
  for (let i = 0; i < 8; i++) n8.push([Math.cos(Math.PI / 8 + i * Math.PI / 4) * r, Math.sin(Math.PI / 8 + i * Math.PI / 4) * r]);
  K.hranol(S, n8, DNO, 402.3, SVETLA, { vicko: false }); K.rimsa(S, n8, 402.0, 0.35, 0.25, CERV);
  K.rotace(S, 0, 0, 402.3, [[3.05, 0], [2.7, 0.7], [2.45, 1.7], [1.9, 2.7], [0.9, 3.5], [0.12, 4.1], [0.05, 5.0]], 8, CERV, { rot: Math.PI / 8 });
  n8.forEach((a, i) => { if (i % 2) return; const e = [a, n8[(i + 1) % 8]].map((p) => [p[0] + v[0], p[1] + v[1]]); okna(e[0], e[1], RADY.map(([a0, a1]) => [a0 + 0.2, a1 + 0.4]), { pocet: 1, sirka: 0.95, sklo: SKLO, oblouk: 'seg' }); });
  // uliční průčelí (odhad): 10 os, půlkruhové vikýře nad okapem podle orta
  okna(H[0], H[1], RADY.map(([a, b]) => [a + 1, b + 1]), { pocet: 10, sirka: 1.25, okraj: 1.4, sklo: SKLO, pricle: BILA });
  for (const s of [5, 15, 25]) {
    const W = s === 15 ? 4.4 : 3, p = [[0, E], [W, E]]; for (let i = 1; i < 10; i++) p.push([W / 2 + Math.cos(Math.PI * i / 10) * W / 2, E + 0.8 + Math.sin(Math.PI * i / 10) * 1.6]);
    K.profil(G, [s - W / 2, 0.05], [s + W / 2, 0.05], p, 0.3, SVETLA); K.box(G, s - W / 2 + 0.3, s + W / 2 - 0.3, 0.05, 3.2, E, E + 1.8, SVETLA, { top: TASKY });
    K.okna(G, [s - W / 2, -0.25], [s + W / 2, -0.25], { pocet: 1, sirka: 1.4, rady: [[E + 0.4, E + 1.6]], sklo: SKLO, ram: BILA, parapet: false });
  }
  for (const [x, y] of [[873.6, 1821.2], [876.4, 1823.2]]) { const k = q(x, y); K.box(G, k[0], k[0] + 0.8, k[1] - 0.4, k[1] + 0.4, 404.0, 407.2, STIT, { top: '#55514c' }); }
}
