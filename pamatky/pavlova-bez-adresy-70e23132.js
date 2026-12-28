// Nárožní dům na severním konci bloku (nábřeží J. Palacha 932 / I. P. Pavlova), tři díly jedné budovy kolem světlíku.
// Křídlo k nábřeží: 9 os, přízemí s bosáží, 1. patro s rustikou, 2. patro s balustrádami, 3. patro s cihlovými poli, uprostřed
// jednoosý rizalit se vchodem a balkonem. Jižní díl: vyšší rizalit o 3 osách s balkonem a vysokými obloukovými okny, nad římsou
// atika s balustrádou a obelisky. Podle Commons 059, 057, 053; strany k I. P. Pavlova a na sever odhad ve stejném stylu.
// Střechy a věž podle laseru DMP 1G (okap ~394,4, hřebeny ~397,4, věž 400,7–401,8, jižní díl 397–399,3 m n. m.) a orta.
export default function (M, K) {
  // rámec G: s podél nábřeží od severu k jihu, t dovnitř domu, h přímo v m n. m. (mapa = m n. m. − C)
  const C = 386.5, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const stena = (x0, y0, x1, y1) => { const A = w(x0, y0), B = w(x1, y1); return { F: K.ramec(A[0], A[1], -C, Math.atan2(B[1] - A[1], B[0] - A[0])), L: Math.hypot(B[0] - A[0], B[1] - A[1]) }; };
  const { F: G, L: L0 } = stena(815.41, 1849.77, 826.34, 1829.52), { F: V2, L: L2 } = stena(852.56, 1841.45, 830.75, 1861.46);
  const q = (x, y) => G.st(...w(x, y)), DNO = K.dno + M.g + C, L = L0 + 1.95;   // průčelí křídla až k jižnímu dílu (zub z dat u styku vyrovnán)
  const ZED = '#edd7a2', ZED2 = '#f0deb0', BILA = '#f3e5c2', STIN = '#c9b280', SPARA = '#cdb681', CIHLA = '#c98860', SOKL = '#9c9a93', SKLO = '#4a5a6a', RAM = '#f4f1e8';
  const STR1 = '#7d4540', STR2 = '#93453b', E = 394.4;
  const teren = (F, l) => Math.max(...[0.05, 0.5, 0.95].map((k) => K.vyskaF(F, l * k, -1)));

  // ===== zdi podle půdorysu z dat a střechy křídel
  M.budovy.forEach((b) => { const P = K.zjednodus(K.ccw(K.doRamu(G, b.p).map(([s, t]) => (t < 0.05 && s > L0 - 0.5 && s < L0 + 2.2 ? [s, 0.02] : [s, t]))), 0.2); K.hranol(G, P, DNO, 392.9, ZED, { vicko: '#6b5f5a' }); });
  K.box(G, 0, L, 0, 10.7, 392, E, ZED); K.box(V2, -2.6, L2, 0, 10.5, 392, E, ZED);
  K.hranol(G, [[818.28, 1853.45], [819.01, 1852.63], [824, 1849], [832, 1855], [827.05, 1858.83], [826.42, 1859.63], [824.95, 1858.52]].map((p) => q(...p)), 392, 394.3, ZED, { vicko: STR1, vickoBuf: 'R' });   // zákoutí pod věží
  K.sedlo(G, 0, L, 0, 10.8, E + 0.25, 2.85, STR1, { valba: [5.4, 0], presah: 0.6, stit: ZED });
  K.sedlo(V2, -2.6, L2, 0, 10.6, E + 0.25, 2.85, STR1, { valba: [0, 5.3], presah: 0.6, stit: ZED });

  // ===== stejné průčelí pro všechny ulice: n os, volitelně prostřední rizalit se vchodem a balkonem
  const okna = (F, l, pozice, rady, sirka, o = {}) => K.okna(F, [0, 0], [l, 0], { pozice, pocet: pozice.length, sirka, rady, sklo: SKLO, ram: BILA, ramS: 0.2, parapet: false, pricle: RAM, ...o });
  const konzolky = (F, l, h, krok, k) => { const n = Math.round(l / krok); for (let i = 0; i < n; i++) { const s = l * (i + 0.5) / n; K.box(F, s - 0.13, s + 0.13, -k, 0, h - 0.32, h, STIN, { dno: true }); } };
  const pruceli = (F, l, n, stred) => {
    const z = teren(F, l), osy = Array.from({ length: n }, (_, i) => l * (i + 0.5) / n), mez = Array.from({ length: n + 1 }, (_, i) => l * i / n), a = [0, 0], b = [l, 0];
    if (z < 377.5) { K.box(F, 0, l, -0.14, 0, DNO, z + 1.25, SOKL); K.pasy(F, a, b, z + 1.3, 379.7, 0.85, SPARA, { od: 0.02 }); }   // žulový sokl a bosáž přízemí
    K.pasy(F, a, b, Math.max(380.6, z), 384.5, 0.52, SPARA, { od: 0.02 });                                     // rustika 1. patra
    K.box(F, 0, l, -0.02, 0, 390.75, 393.5, CIHLA);                                                             // cihlová pole 3. patra
    for (const [h, v, k] of [[379.75, 0.3, 0.22], [384.75, 0.32, 0.25], [390.2, 0.3, 0.22], [393.45, 0.3, 0.1]]) if (h > z + 0.5) K.box(F, 0, l, -k, 0, h, h + v, BILA, { dno: true });
    if (z < 377.5) okna(F, l, osy.filter((_, i) => !(stred && i === (n - 1) / 2)), [[377.3, 379.1]], 1.15, { ramS: 0.08 });
    if (z < 380.8) okna(F, l, osy, [[381.3, 384.0]], 1.3);
    okna(F, l, osy, [[386.25, 388.9]], 1.3); okna(F, l, osy, [[391.1, 393.3]], 1.25, { ramS: 0.3 });
    for (const s of osy) {                                                                                      // 2. patro: balustráda, pilastry, štuková nadpraží
      K.balustrada(F, [s - 0.85, -0.12], [s + 0.85, -0.12], 385.15, 0.85, BILA, { krok: stred ? 0.3 : 0.55 });
      for (const k of [-1, 1]) K.box(F, s + k * 0.95 - 0.12, s + k * 0.95 + 0.12, -0.14, 0, 386.1, 389.1, BILA);
      K.box(F, s - 1.1, s + 1.1, -0.24, 0, 389.1, 389.32, BILA, { dno: true }); K.box(F, s - 0.4, s + 0.4, -0.18, 0, 389.32, 389.8, BILA);
    }
    // hlavní římsa s konzolkami, větší konzoly mezi osami
    K.box(F, 0, l, -0.3, 0, 393.7, 393.95, BILA, { dno: true }); K.box(F, 0, l, -0.72, 0, 394.0, 394.3, BILA, { dno: true }); konzolky(F, l, 394.0, stred ? 0.62 : 1.1, 0.55);
    for (const s of mez) { const u = Math.min(l - 0.16, Math.max(0.16, s)); K.box(F, u - 0.16, u + 0.16, -0.45, 0, 393.2, 394.0, BILA, { dno: true }); }
    if (stred) {
      const s = l / 2, hw = l / n / 2 + 0.1, S = F.sub(s - hw, -0.22), W = 2 * hw;
      K.box(S, 0, W, 0, 0.24, DNO, 393.7, ZED2); K.box(S, -0.02, W + 0.02, -0.12, 0.2, DNO, z + 1.25, SOKL);
      K.pasy(S, [0, 0], [W, 0], z + 1.3, 379.7, 0.85, SPARA, { od: 0.02 }); K.pasy(S, [0, 0], [W, 0], 380.5, 384.4, 0.52, SPARA, { od: 0.02 }); K.pasy(S, [0, 0], [W, 0], 386.2, 389.0, 0.52, SPARA, { od: 0.02 });
      for (const [h, v] of [[379.75, 0.3], [390.2, 0.3], [393.45, 0.3]]) K.box(S, -0.05, W + 0.05, -0.2, 0, h, h + v, BILA, { dno: true });
      K.dvere(S, [0, 0], [W, 0], hw, 1.25, 379.0, { h0: z + 0.15, barva: '#5a4632', ram: BILA, ramS: 0.15, od: 0.13 });
      okna(S, W, [hw], [[381.1, 384.0], [386.0, 388.9], [391.1, 393.3]], 1.3);
      K.box(S, 0.1, W - 0.1, -1.0, 0, 384.6, 384.95, BILA, { dno: true });                                       // balkon na konzolách
      for (const k of [0.45, W - 0.45]) { K.box(S, k - 0.16, k + 0.16, -0.75, 0, 384.1, 384.6, BILA, { dno: true }); K.box(S, k - 0.14, k + 0.14, -0.4, 0, 383.6, 384.1, BILA, { dno: true }); }
      K.balustrada(S, [0.2, -0.85], [W - 0.2, -0.85], 384.95, 0.95, BILA, { krok: 0.28 });
      for (const k of [0.2, W - 0.2]) K.box(S, k - 0.1, k + 0.1, -0.95, 0, 384.95, 385.9, BILA);
      K.box(S, hw - 1.05, hw + 1.05, -0.28, 0, 389.1, 389.35, BILA, { dno: true });
    }
  };
  pruceli(G, L, 9, true); pruceli(V2.sub(-2.7, -0.06), L2 + 2.7, 12, false);
  const s1 = stena(824.95, 1858.52, 818.28, 1853.45), s2 = stena(830.75, 1861.46, 827.05, 1858.83), s3 = stena(819.01, 1852.63, 815.41, 1849.77);              // krátké severní stěny
  pruceli(s1.F, s1.L, 3, false); pruceli(s2.F, s2.L, 2, false); pruceli(s3.F, s3.L, 2, false);

  // ===== jižní vyšší díl: k nábřeží rizalit o třech osách
  const J = [q(826.96, 1827.59), q(830.53, 1821.0), q(843.37, 1827.42), q(839.91, 1834.6)], { F: R, L: W } = stena(826.96, 1827.59, 830.53, 1821.0);
  K.hranol(G, J, DNO, 396.1, ZED2, { vicko: '#6b5f5a' });
  const H0 = q(833.2, 1826.8), H1 = q(837.6, 1829.2);
  J.forEach((a, i) => { const b = J[(i + 1) % 4], ra = i === 0 || i === 1 ? H0 : H1, rb = (i + 1) % 4 < 2 ? H0 : H1; K.tri('R', G, [...a, 396.15], [...b, 396.15], [...rb, 399.3], STR2); if (ra !== rb) K.tri('R', G, [...a, 396.15], [...rb, 399.3], [...ra, 399.3], STR2); });
  const zr = teren(R, W), a = [0, 0], b = [W, 0], OSY = [1.45, W / 2, W - 1.45], SL = [0.32, W / 2 - 1.15, W / 2 + 1.15, W - 0.32];
  K.box(R, 0, W, -0.14, 0, DNO, zr + 1.0, SOKL); K.pasy(R, a, b, zr + 1.05, 379.6, 0.7, SPARA, { od: 0.02 });
  okna(R, W, OSY, [[zr + 0.35, zr + 1.75]], 1.15, { oblouk: 'seg', ram: SPARA, ramS: 0.14, pricle: null, od: 0.16 });   // nízká oblouková okna přízemí
  // trojdílná okna 1. a 3. patra a trojice vysokých obloukových oken
  const deleni = (h0, h1) => { for (const s of OSY) { for (const k of [-0.25, 0.25]) K.box(R, s + k - 0.045, s + k + 0.045, -0.09, 0, h0, h1, RAM); K.box(R, s - 0.7, s + 0.7, -0.09, 0, h0 + (h1 - h0) * 0.64, h0 + (h1 - h0) * 0.64 + 0.1, RAM); } };
  okna(R, W, OSY, [[381.1, 383.8]], 1.45, { pricle: null }); deleni(381.1, 383.8);
  okna(R, W, OSY, [[385.4, 388.5]], 1.45, { oblouk: 'pul', pricle: null, ramS: 0.16 }); deleni(385.4, 388.5);
  okna(R, W, OSY, [[391.5, 394.0]], 1.45, { pricle: null }); deleni(391.5, 394.0);
  K.box(R, 0, W, -0.25, 0, 379.75, 380.05, BILA, { dno: true });
  // balkon přes celou šířku na konzolách
  K.box(R, 0, W, -1.05, 0, 384.45, 384.8, BILA, { dno: true });
  for (const s of SL) { K.box(R, s - 0.2, s + 0.2, -0.85, 0, 383.95, 384.45, BILA, { dno: true }); K.box(R, s - 0.17, s + 0.17, -0.45, 0, 383.35, 383.95, BILA, { dno: true }); K.box(R, s - 0.24, s + 0.24, -1.0, -0.55, 384.8, 385.85, BILA); }
  K.balustrada(R, [0.1, -0.82], [W - 0.1, -0.82], 384.8, 0.95, BILA, { krok: 0.28 });
  for (const s of [0.1, W - 0.1]) K.box(R, s - 0.1, s + 0.1, -0.9, 0, 384.8, 385.75, BILA);
  // pilastry mezi obloukovými okny nesou kordon s parapetní balustrádou 3. patra
  for (const s of SL) { K.box(R, s - 0.24, s + 0.24, -0.4, 0, 384.8, 389.9, ZED2); K.box(R, s - 0.3, s + 0.3, -0.48, 0, 389.5, 389.95, BILA, { dno: true }); }
  K.box(R, 0, W, -0.42, 0, 389.95, 390.25, BILA, { dno: true }); K.box(R, -0.05, W + 0.05, -0.62, 0, 390.25, 390.5, BILA, { dno: true });
  for (const s of OSY) K.balustrada(R, [s - 0.95, -0.2], [s + 0.95, -0.2], 390.5, 0.9, BILA, { krok: 0.3 });
  for (const s of SL) { K.box(R, s - 0.26, s + 0.26, -0.32, 0, 390.5, 391.4, BILA); K.box(R, s - 0.2, s + 0.2, -0.12, 0, 391.4, 394.4, BILA); K.box(R, s - 0.2, s + 0.2, -0.6, 0, 394.35, 395.2, BILA, { dno: true }); }
  for (const s of OSY) { K.box(R, s - 0.6, s + 0.6, -0.12, 0, 394.25, 394.85, BILA); K.box(R, s - 0.25, s + 0.25, -0.2, 0, 394.3, 395.0, STIN); }   // štukové kartuše
  // hlavní římsa, atika s balustrádou a obelisky na krajích
  konzolky(R, W, 395.2, 0.55, 0.65); K.box(R, -0.25, W + 0.25, -0.9, 0.2, 395.2, 395.6, BILA, { dno: true });
  K.box(R, -0.05, W + 0.05, -0.32, 0.12, 395.6, 395.85, BILA);
  for (const s of [0.4, ...SL.slice(1, 3), W - 0.4]) K.box(R, s - 0.38, s + 0.38, -0.36, 0.16, 395.85, 396.95, BILA);
  K.balustrada(R, [0.7, -0.1], [W - 0.7, -0.1], 395.85, 1.0, BILA, { krok: 0.28 }); K.box(R, 0, W, -0.32, 0.12, 396.8, 396.98, BILA);
  for (const s of [0.4, W - 0.4]) {
    const T = R.sub(s, -0.1); K.box(T, -0.42, 0.42, -0.42, 0.42, 396.95, 397.45, BILA); K.box(T, -0.32, 0.32, -0.32, 0.32, 397.45, 397.75, BILA);
    K.jehlan(T, 0, 0, 0.42, 0.24, 397.75, 399.3, 4, BILA, { buf: 'X', vicko: true }); K.jehlan(T, 0, 0, 0.24, 0, 399.3, 399.6, 4, BILA, { buf: 'X' });
  }

  // ===== věž nad SZ nárožím: světlý pás s okny, plochá stanová střecha
  const t = q(824.4, 1852.9), T = G.sub(t[0], t[1]), v = 3.6, Q = [[-v, -v], [v, -v], [v, v], [-v, v]];
  K.hranol(T, Q, 394.4, 400.6, ZED2, { vicko: false }); K.rimsa(T, Q, 397.0, 0.3, 0.2, STR2); K.rimsa(T, Q, 400.2, 0.4, 0.6, STR2);
  for (let i = 0; i < 4; i++) K.okna(T, Q[i], Q[(i + 1) % 4], { pocet: 4, sirka: 1.0, okraj: 0.7, rady: [[398.0, 399.6]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
  K.jehlan(T, 0, 0, 6.0, 0, 400.6, 401.9, 4, '#a8645a'); K.box(T, -0.4, 0.4, -0.4, 0.4, 401.4, 402.3, STR2);
  // komíny
  for (const [x, y] of [[833.6, 1829.8], [838.6, 1827.8], [842.5, 1842.6], [828.4, 1838.6]]) { const k = q(x, y); K.box(G, k[0] - 0.7, k[0] + 0.7, k[1] - 0.4, k[1] + 0.4, 395.5, 399.9, '#d8cfbc', { top: '#55514c' }); }
}
