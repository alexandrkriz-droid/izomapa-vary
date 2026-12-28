// Nárožní dům na severním konci bloku (nábřeží J. Palacha 932 / I. P. Pavlova), tři díly jedné budovy kolem světlíku: dvě křídla
// s vínovými valbami, nad SZ nárožím nízká hranolová věž, na jihu o patro vyšší díl v řadě nábřeží.
// Tvar a výšky podle laseru DMP 1G (okap ~394,4, hřebeny ~397,4, věž 400,7–401,8, jižní díl 397–399,3 m n. m.), orta a Commons 158; fasády odhad.
export default function (M, K) {
  // rámec G: s podél strany, t dovnitř domu, h přímo v m n. m. (mapa = m n. m. − C; terén mapy je vyhlazený)
  const C = 386.5, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(815.41, 1849.77), E1 = w(826.34, 1829.52), G = K.ramec(O[0], O[1], -C, Math.atan2(E1[1] - O[1], E1[0] - O[0]));
  const q = (x, y) => G.st(...w(x, y)), DNO = K.dno + M.g + C;
  const L = 23.0, ZED = '#dccba4', ZED2 = '#e2d9c4', BILA = '#f0e8d6', SKLO = '#46525e', STR1 = '#7d4540', STR2 = '#93453b', E = 394.4;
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
  M.budovy.forEach((b) => { const P = K.zjednodus(K.ccw(K.doRamu(G, b.p)), 0.2); K.hranol(G, P, DNO, 392.9, ZED, { vicko: '#6b5f5a' }); });
  const O2 = w(852.56, 1841.45), V2 = K.ramec(O2[0], O2[1], -C, Math.atan2(1861.46 - 1841.45, 830.75 - 852.56)), L2 = 29.6;
  // křídlo k nábřeží (G) a křídlo k ulici (V2): zdi a valby, na SZ se prolínají pod věží
  K.box(G, 0, L, 0, 10.7, 392, E, ZED); K.box(V2, -2.6, L2, 0, 10.5, 392, E, ZED);
  K.sedlo(G, 0, L, 0, 10.8, E, 3.0, STR1, { valba: [5.4, 0], presah: 0.5, stit: ZED });
  K.sedlo(V2, -2.6, L2, 0, 10.6, E, 3.0, STR1, { valba: [0, 5.3], presah: 0.5, stit: ZED });
  K.box(G, 0, L, -0.45, 0, E - 0.65, E - 0.2, BILA, { dno: true }); K.box(V2, -2.6, L2, -0.45, 0, E - 0.65, E - 0.2, BILA, { dno: true }); K.box(G, -0.45, 0, 0, 6, E - 0.65, E - 0.2, BILA, { dno: true });
  // jižní vyšší díl v řadě nábřeží
  const J = [q(826.96, 1827.59), q(830.53, 1821.0), q(843.37, 1827.42), q(839.91, 1834.6)];
  K.hranol(G, J, DNO, 397.0, ZED2, { vicko: false }); K.rimsa(G, J, 396.4, 0.5, 0.4, BILA); strecha(K.odsad(J, 0.4), 397.0, q(832.8, 1826.6), q(837.6, 1829.2), 399.3, STR2);
  // věž nad SZ nárožím: světlý pás s okny, plochá stanová střecha
  const t = q(824.4, 1852.9), T = G.sub(t[0], t[1]), a = 3.6, Q = [[-a, -a], [a, -a], [a, a], [-a, a]];
  K.hranol(T, Q, 392, 400.6, ZED2, { vicko: false }); K.rimsa(T, Q, 397.0, 0.3, 0.2, STR2); K.rimsa(T, Q, 400.2, 0.4, 0.6, STR2);
  for (let i = 0; i < 4; i++) K.okna(T, Q[i], Q[(i + 1) % 4], { pocet: 4, sirka: 1.0, okraj: 0.7, rady: [[398.0, 399.6]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
  K.jehlan(T, 0, 0, 6.0, 0, 400.6, 401.9, 4, '#a8645a'); K.box(T, -0.4, 0.4, -0.4, 0.4, 401.4, 402.3, STR2);
  // fasády (odhad podle nábřeží J. Palacha): přízemí a čtyři patra
  const RADY = [0, 1, 2, 3].map((i) => [391.0 - i * 3.45, 393.1 - i * 3.45]);
  const bok = (F, l, n) => {
    const m = [[0, 0], [l, 0]].map((p) => G.st(...F.xy(...p))); okna(m[0], m[1], RADY, { pocet: n, sirka: 1.15, okraj: 1.1, sklo: SKLO, ramS: 0.17, parapet: true, pricle: BILA });
    for (const h of [379.9, 390.2]) K.box(F, 0, l, -0.2, 0, h, h + 0.28, BILA, { dno: true });
    for (let i = 0; i < n; i++) { const u = 1.675 + i * (l - 3.35) / (n - 1); for (const h of [386.45, 383.0]) if (h > K.vyskaF(F, u, -1) + 2) K.box(F, u - 0.85, u + 0.85, -0.22, 0, h, h + 0.25, BILA); }
  };
  bok(G, L, 8); bok(V2, L2, 10);
  K.okna(G, [0, 0], [L, 0], { pocet: 7, sirka: 1.7, okraj: 1.2, rady: [[376.6, 379.2]], sklo: '#2c343e', ram: BILA, ramS: 0.15, parapet: false });
  // krátké severní stěny
  okna(q(824.95, 1858.52), q(818.28, 1853.45), RADY, { pocet: 3, sirka: 1.1, sklo: SKLO, pricle: BILA }); okna(q(830.75, 1861.46), q(827.05, 1858.83), RADY, { pocet: 1, sirka: 1.1, sklo: SKLO });
  // průčelí jižního dílu k nábřeží
  okna(J[0], J[1], [[393.6, 395.6], [390.1, 392.2], [386.6, 388.7], [383.1, 385.2]], { pocet: 3, sirka: 1.15, okraj: 0.8, sklo: SKLO, ramS: 0.17, parapet: true, pricle: BILA });
  K.okna(G, J[0], J[1], { pocet: 2, sirka: 2.2, okraj: 0.7, rady: [[376.6, 379.4]], sklo: '#2c343e', ram: BILA, ramS: 0.15, parapet: false });
  for (const [x, y] of [[833.6, 1829.8], [838.6, 1827.8], [842.5, 1842.6], [828.4, 1838.6]]) { const k = q(x, y); K.box(G, k[0] - 0.7, k[0] + 0.7, k[1] - 0.4, k[1] + 0.4, 395.5, 399.9, '#d8cfbc', { top: '#55514c' }); }
}
