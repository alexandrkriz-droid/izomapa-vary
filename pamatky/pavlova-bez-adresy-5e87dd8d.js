// Parkovací plošina hotelu Thermal (I. P. Pavlova) – NENÍ to dům. Rovná dlážděná plocha: pásy cihlově červené dlažby, šedá
// stání, světlé kamenné čtverce, nahodilá auta, betonové květináče s túje, prosklená pokladna. K řece (JZ) opěrná zeď
// a zábradelní zídka z vymývaného betonu s modrošedou hranou, na SZ schodiště dolů. Podle fotek Commons (Hotel Thermal 092–104,
// 025, 013), ortofota a laseru (povrch ~380,8 m n. m.). Jihovýchodní cíp je vynechaný kolem Velkého sálu Thermalu.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  // rámec: s podél SV okraje (silnice) od severního rohu k JV, d = −t směrem k řece; h = nad povrchem plošiny
  const G = K.ramec(977.57 - OX, 1695.59 - OY, 0.5, Math.atan2(1664.64 - 1695.59, 1027.58 - 977.57));
  const st = (x, y) => G.st(x - OX, y - OY);
  const N = [0, 0], Z = st(961.47, 1675.67), J = st(1009.9, 1639.64), V = st(1027.58, 1664.64), SAL = st(998.99, 1625.21), RS = 22.0;
  const CIHLA = '#a8685a', SEDA = '#a3a29c', KAMEN = '#c9c6bd', BETON = '#aaa498', BETON_SV = '#c6c1b5', HRANA = '#6b7886', DNO = -7.5;

  // půdorys s vykrojeným obloukem kolem Velkého sálu
  const kruh = (p) => Math.hypot(p[0] - SAL[0], p[1] - SAL[1]);
  const pruse = (a, b) => { let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2, p = [a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m]; if (kruh(p) > RS) lo = m; else hi = m; } return [a[0] + (b[0] - a[0]) * lo, a[1] + (b[1] - a[1]) * lo]; };
  const X1 = pruse(Z, J), X2 = pruse(V, J), a1 = Math.atan2(X1[1] - SAL[1], X1[0] - SAL[0]), a2 = Math.atan2(X2[1] - SAL[1], X2[0] - SAL[0]);
  const obl = []; for (let i = 1; i < 8; i++) { const a = a1 + (a2 - a1) * i / 8; obl.push([SAL[0] + Math.cos(a) * RS, SAL[1] + Math.sin(a) * RS]); }
  const P = [N, Z, X1, ...obl, X2, V];
  K.hranol(G, P, DNO, 0, BETON, { vicko: CIHLA });
  K.stromyPryc(G, 14, -12, 15); K.stromyPryc(G, 30, -14, 15); K.stromyPryc(G, 46, -10, 13);

  const uvnitr = (s, d) => K.vPolygonu(s, -d, P);
  const plocha = (s0, s1, d0, d1, c, h = 0.03) => K.quad('X', G, [s0, -d1, h], [s1, -d1, h], [s1, -d0, h], [s0, -d0, h], c);
  // stání (šedá dlažba) po modulech 2,5 m s červenými pásky mezi nimi
  const STANI = [[0.8, 13.4, 0.6, 5.6], [21, 49, 0.6, 5.6], [21, 49, 6.2, 11.2], [1.0, 45, 16.6, 21.6]];
  for (const [s0, s1, d0, d1] of STANI) {
    const n = Math.round((s1 - s0) / 2.5), w = (s1 - s0) / n;
    for (let i = 0; i < n; i++) plocha(s0 + i * w + 0.12, s0 + (i + 1) * w - 0.12, d0, d1, SEDA);
  }
  plocha(0.6, 46, 21.7, 22.1, BETON_SV, 0.05);                         // světlý obrubník mezi stáním a promenádou
  for (let s = 1.5; s < 46; s += 4.4) if (uvnitr(s + 1, 26)) plocha(s, s + 2, 23.2, 25.2, KAMEN, 0.05);
  for (let s = 52; s < 57; s += 2.4) for (let d = 2.5; d < 19; d += 3) if (uvnitr(s, d + 1)) plocha(s, s + 0.6, d, d + 0.6, KAMEN, 0.05);

  // zídky: k řece a kolem sálu vysoké betonové s modrošedou hranou, u silnice jen nízký obrubník
  const zidka = (a, b, h, w, o = {}) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), H = G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]));
    K.box(H, 0, L, 0, w, -0.1, h, BETON_SV);
    if (!o.nizka) {
      K.box(H, 0, L, -0.06, w + 0.06, h, h + 0.12, HRANA);
      K.box(H, 0, L, -0.12, 0, -0.75, -0.15, '#6a4640');                // hnědá hrana desky pod zídkou
      for (let u = 4; u < L; u += 4) K.box(H, u - 0.05, u + 0.05, -0.05, 0, -0.1, h, '#6a4640');
    }
  };
  zidka(Z, X1, 1.0, 0.25);
  const O = [X1, ...obl, X2]; for (let i = 0; i + 1 < O.length; i++) K.quad('X', G, [...O[i], 0], [...O[i + 1], 0], [...O[i + 1], 0.9], [...O[i], 0.9], BETON_SV);
  zidka(V, N, 0.3, 0.3, { nizka: true });
  const mez = (k) => [Z[0] * k, Z[1] * k];
  zidka(N, mez(0.52), 0.9, 0.25, {}); zidka(mez(0.86), Z, 0.9, 0.25, {});

  // schodiště na SZ straně dolů do parku (podle fotky 013), stupně sahají k terénu
  { const a = mez(0.53), H = G.sub(a[0], a[1], Math.atan2(Z[1], Z[0])), w = Math.hypot(...Z) * 0.32;
    const pad = Math.min(3.4, Math.max(0.6, -K.vyskaF(H, w / 2, -4.0))), n = Math.max(4, Math.round(pad / 0.3));
    for (let i = 0; i < n; i++) K.box(H, 0, w, -(i + 1) * 0.42, -i * 0.42, DNO, -pad * (i + 1) / (n + 1), i % 2 ? KAMEN : K.sv(KAMEN, 0.93)); }

  // auta: karoserie, prosklená kabina, střecha
  const auto = (s, d, c, a = 0) => {
    const H = G.sub(s, -d, a + Math.PI / 2, 0), SK = '#2f3944', S = [-1.95, 1.0], KB = [-1.45, 0.55];
    K.box(H, -2.1, 2.1, -0.88, 0.88, 0.3, 0.85, c); K.box(H, -2.0, 2.0, -0.8, 0.8, 0.08, 0.3, '#25272a');
    K.jehlan(H.sub(-0.35, 0), 0, 0, 1.0, 0.8, 0.85, 1.4, 4, SK, { buf: 'X' });
    K.box(H, KB[0], KB[1] + 0.2, -0.74, 0.74, 0.85, 1.32, SK); K.box(H, S[0] + 0.7, S[1] - 0.4, -0.7, 0.7, 1.32, 1.45, c);
  };
  const BAR = ['#e4e4e0', '#33363b', '#8f949a', '#9e3a34', '#e4e4e0', '#3f5470', '#5a5d61'];
  const AUTA = [[2.1, 3], [4.6, 3], [9.6, 3], [22.4, 3], [27.5, 3], [30.0, 3], [37.7, 3], [25.0, 8.7], [32.6, 8.7], [40.2, 8.7],
    [2.3, 19], [7.4, 19], [9.9, 19], [15.0, 19], [22.6, 19], [27.7, 19], [30.2, 19], [37.8, 19]];
  AUTA.forEach(([s, d], i) => uvnitr(s, d) && auto(s, d, BAR[(i * 3) % BAR.length], i % 2 ? Math.PI : 0));
  { const H = G.sub(46.2, -6.2, Math.PI / 2 - 0.12);                   // zájezdový autobus
    K.box(H, -5.6, 5.6, -1.2, 1.2, 0.35, 1.5, '#e6e6e2'); K.box(H, -5.5, 5.5, -1.16, 1.16, 1.5, 2.5, '#2f3944'); K.box(H, -5.6, 5.6, -1.2, 1.2, 2.5, 3.0, '#eeeeea'); K.box(H, -5.2, 5.2, -1.0, 1.0, 0.08, 0.35, '#25272a'); }

  // pokladna: nízká prosklená buňka u silnice
  K.box(G, 14.6, 19.4, -5.0, -1.8, 0, 0.9, '#6f7274'); K.box(G, 14.7, 19.3, -4.9, -1.9, 0.9, 2.6, '#4b4a3c', { aw: [0.3, 1, 0, 0] });
  K.box(G, 14.3, 20.2, -5.4, -1.4, 2.6, 2.8, '#9a9ea1');

  // květináče s túje a keři, kamenné sloupky
  [4, 12.5, 21, 29.5, 38].forEach((s, i) => {
    if (!uvnitr(s, 22.8)) return;
    K.jehlan(G, s, -22.7, 1.05, 1.15, 0, 0.8, 6, BETON_SV, { buf: 'X', vicko: '#5b4a38' });
    if (i % 2) K.kupole(G, s, -22.7, 1.0, 0.8, 0.9, '#5d7a3c', { n: 7, m: 2, buf: 'X' });
    else K.rotace(G, s, -22.7, 0.8, [[0.75, 0], [0.95, 0.8], [0.6, 2.0], [0.02, 3.0]], 7, '#3f6236', { buf: 'X' });
  });
  for (let s = 8; s < 44; s += 8.5) if (uvnitr(s, 22.4)) K.valec(G, s, -22.4, 0.18, 0, 0.9, 6, BETON);
}
