// Sadová 793: krémový historizující dům v řadě mezi čp. 787 (SV) a čp. 794 (JZ). Šedorůžový bosovaný parter, portál s trojúhelným
// štítem a dvojramenné schodiště s bílou kuželkovou balustrádou, tři patra v sedmi osách, střední tři osy s pilastry a frontony
// a velký balkon na masivních konzolách ve 2. patře. K ulici tmavě šedá mansarda s vikýři, vzadu červenohnědý plech.
// Podle fotek z Commons (001 = průčelí šikmo), ortofota (střecha s jasně červeným polem a šedou nástavbou, dvorní přístavek)
// a laseru DMP 1G (hřeben ~405 m n. m., tj. ~23,8 m nad ulicí). Zadní strana do svahu je odhad.
// ---- společné pomůcky řady (stejné v modelech 787, 793, 794, 818, 817)
// Rámec řady: s podél ulice od nároží 800/787 k JZ (vzhůru ulicí), t dovnitř bloku (k JV), h nad chodníkem u dolního rohu domu.
function ulice(M, K, sz, dz) {
  const p = [1192.73 - (M.data.ram.x - M.ram.x), 1369.56 - (M.data.ram.y - M.ram.y)], A = -2.20289;
  const zs = K.vyska(...K.svet.sub(p[0], p[1], A).xy(sz, -1.5)) + dz - M.g;
  return { G: K.svet.sub(p[0], p[1], A, zs), DNO: Math.min(K.dno - zs, -1.5) };
}
// střecha řadového domu: strmá mansarda nad římsou, mírná tmavá plocha ke hřebeni a plochá zadní část; boky = štítové zdi
function strecha(K, G, s0, s1, D, o) {
  const { E, V, TR, HR, HB, predni, zadni, zed } = o, k = V ? 0.75 : 0, pr = 0.3, zl = [[0, E], [k, E + V], [TR, HR], [D, HB], [D, E]].filter((q, i) => V || i !== 1);
  if (V) K.quad('R', G, [s0, -pr, E], [s1, -pr, E], [s1, k, E + V], [s0, k, E + V], predni);
  K.quad('R', G, [s0, V ? k : -pr, V ? E + V : E - 0.12], [s1, V ? k : -pr, V ? E + V : E - 0.12], [s1, TR, HR], [s0, TR, HR], V ? K.sv(predni, 1.1) : predni);
  K.quad('R', G, [s0, TR, HR], [s1, TR, HR], [s1, D + 0.25, HB], [s0, D + 0.25, HB], zadni);
  K.box(G, s0, s1, D - 0.3, D, E - 0.1, HB - 0.05, zed);
  K.profil(G, [s1, 0], [s1, D], zl.map(([t, h]) => [t, h - 0.04]), 0.04, zed, { od: -0.05 });
  K.profil(G, [s0, D], [s0, 0], zl.map(([t, h]) => [D - t, h - 0.04]), 0.04, zed, { od: -0.05 });
}
function vikyre(K, G, osy, E, o = {}) {
  for (const s of osy) {
    K.box(G, s - 0.68, s + 0.68, 0.0, 2.6, E + 0.45, E + 2.45, o.ram || '#2f3135', { top: o.top || '#45484d' });
    K.okna(G, [s - 0.68, 0], [s + 0.68, 0], { pocet: 1, sirka: 0.95, rady: [[E + 0.7, E + 2.2]], sklo: '#4a5866', ram: o.lem || null, ramS: 0.1, parapet: false });
  }
}
function balkon(K, G, s0, s1, h, v, o = {}) {
  const Z = o.zab || '#2f3033', B = o.deska || '#f1e9da';
  K.box(G, s0, s1, -v, 0, h - 0.22, h, B, { dno: true });
  for (let i = 0, n = Math.max(2, Math.round((s1 - s0) / 1.7)); i < n; i++) { const s = s0 + 0.3 + (s1 - s0 - 0.6) * i / (n - 1); K.box(G, s - 0.14, s + 0.14, -v * 0.75, 0, h - 0.7, h - 0.22, B, { dno: true }); }
  K.box(G, s0, s1, -v, -v + 0.06, h + 0.92, h + 1.0, Z);
  for (const s of [s0, s1 - 0.06]) K.box(G, s, s + 0.06, -v, 0, h + 0.92, h + 1.0, Z);
  for (let s = s0; s <= s1 - 0.05; s += 0.28) K.box(G, s, s + 0.05, -v, -v + 0.05, h, h + 0.95, Z);
  for (let t = -v + 0.3; t < -0.1; t += 0.3) for (const s of [s0, s1 - 0.05]) K.box(G, s, s + 0.05, t, t + 0.05, h, h + 0.95, Z);
}
const fronton = (K, G, s, w, h, v, col) => K.profil(G, [s - w / 2, 0], [s + w / 2, 0], [[0, h], [w, h], [w / 2, h + v]], 0.18, col, { od: 0 });
const nadokenni = (K, G, s, w, h, col) => K.box(G, s - w / 2, s + w / 2, -0.2, 0, h, h + 0.18, col);
// zadní (dvorní) strana: hladká omítka s řadami obdélných oken, uprostřed schodišťový výstupek s jehlancovou stříškou (odhad podle orta)
function dvur(K, G, s0, s1, D, o) {
  const { DNO, zed, rady, HB, vyst, striska } = o;
  if (vyst) {
    const [a, b, D2] = vyst, m = (a + b) / 2;
    K.box(G, a, b, D - 0.1, D2, DNO, HB + 0.7, zed);
    K.sedlo(G, a, b, D - 1.6, D2, HB + 0.7, 1.2, striska, { valba: true, presah: 0.2, osa: 's' });
    K.okna(G, [b, D2], [a, D2], { pocet: 1, sirka: 1.0, rady: rady.map(([x, y]) => [x - 1.6, y - 1.8]), sklo: '#3b4552', ram: null, parapet: false });
    K.okna(G, [b, D], [b, D2], { pocet: 1, sirka: 0.6, rady, sklo: '#3b4552', ram: null, parapet: false });
    for (const [x, y] of [[s0, a], [b, s1]]) {
      const n = Math.max(1, Math.round((y - x) / 2.5));
      K.okna(G, [y, D], [x, D], { pozice: Array.from({ length: n }, (_, i) => (y - x) * (i + 0.5) / n), pocet: n, sirka: 1.05, rady, sklo: '#3b4552', ram: '#efe9dd', ramS: 0.08, parapet: false });
    }
    void m;
  }
}
export default function (M, K) {
  const { G, DNO } = ulice(M, K, 16.8, 0.3);
  const S0 = 15.45, S1 = 30.4, D = 13.0, E = 18.9, HB = 20.8;
  const ZED = '#eee0b9', STUK = '#f6efdc', PARTER = '#b3a199', SOKL = '#948c84', SKLO = '#3b4552', PRED = '#42464b', ZAD = '#724a42', DV = '#e8dfcb', KAMEN = '#e9e3d6';
  K.box(G, S0, S1, 0, D, DNO, 1.5, SOKL); K.box(G, S0, S1, 0, D, 1.5, E, ZED);
  K.box(G, S0, S1, D - 0.02, D + 0.03, DNO, HB - 0.1, DV);
  strecha(K, G, S0, S1, D, { E, V: 2.6, TR: 6.6, HR: 23.8, HB, predni: PRED, zadni: ZAD, zed: DV });
  const m = 22.92, OSY = [-6.3, -4.35, -2.1, 0, 2.1, 4.35, 6.3].map((x) => m + x), A = [S0, 0], B = [S1, 0], poz = OSY.map((s) => s - S0);
  const RADY = [[6.9, 9.3], [11.0, 13.3], [14.9, 16.8]];
  K.box(G, S0, S1, -0.1, 0, 1.5, 5.7, PARTER);
  K.pasy(G, [S0, -0.1], [S1, -0.1], 1.5, 5.7, 0.6, K.sv(PARTER, 0.84));
  K.okna(G, A, B, { pozice: poz, pocet: 7, sirka: 1.05, rady: [[2.4, 4.7]], sklo: SKLO, ram: STUK, ramS: 0.18, parapet: false, od: 0.14, vynech: [3] });
  K.box(G, S0, S1, -0.3, 0, 5.7, 6.05, STUK);
  K.okna(G, A, B, { pozice: poz, pocet: 7, sirka: 1.05, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.2, parapet: true, pricle: STUK });
  // portál se štítem ve střední ose
  K.box(G, m - 1.35, m + 1.35, -0.45, 0, 1.5, 5.3, STUK);
  K.dvere(G, [m - 1.35, -0.45], [m + 1.35, -0.45], 1.35, 1.3, 4.5, { h0: 1.6, barva: '#4f4a45', ram: ZED, ramS: 0.12 });
  K.profil(G, [m - 1.6, -0.45], [m + 1.6, -0.45], [[0, 5.3], [3.2, 5.3], [1.6, 6.3]], 0.25, STUK, { od: -0.4 });
  // rizalit: pilastry a frontony středních tří os, na krajních rovné nadokenní římsy
  K.pilastry(G, A, B, [m - 3.2, m - 1.05, m + 1.05, m + 3.2].map((s) => s - S0), 0.34, 0.2, 6.05, 10.1, STUK);
  K.pilastry(G, A, B, [m - 3.2, m + 3.2].map((s) => s - S0), 0.4, 0.16, 10.4, E - 1.2, STUK);
  K.pilastry(G, A, B, [0.2, S1 - S0 - 0.2], 0.4, 0.14, 6.05, E - 1.2, STUK);
  OSY.forEach((s, i) => {
    if (i > 1 && i < 5) { fronton(K, G, s, 1.8, 13.6, 0.55, STUK); nadokenni(K, G, s, 1.7, 9.6, STUK); }
    else { fronton(K, G, s, 1.75, 9.6, 0.5, STUK); nadokenni(K, G, s, 1.7, 13.65, STUK); }
    for (const [h0] of RADY) K.box(G, s - 0.62, s + 0.62, -0.07, 0, h0 - 0.75, h0 - 0.25, K.sv(ZED, 1.05));
  });
  K.box(G, S0, S1, -0.2, 0, 10.15, 10.4, STUK); K.box(G, S0, S1, -0.14, 0, 14.3, 14.5, STUK);
  balkon(K, G, m - 3.4, m + 3.4, 10.55, 1.35, { deska: STUK });
  for (const s of [m - 3.0, m - 1.0, m + 1.0, m + 3.0]) K.box(G, s - 0.22, s + 0.22, -1.15, 0, 9.75, 10.35, STUK, { dno: true });
  K.box(G, S0, S1, -0.1, 0, 17.2, 18.0, K.sv(ZED, 1.05)); K.box(G, S0, S1, -0.55, 0, E - 0.8, E, STUK, { dno: true });
  for (let s = S0 + 0.5; s < S1; s += 1.0) K.box(G, s - 0.12, s + 0.12, -0.42, 0, E - 1.2, E - 0.8, STUK, { dno: true });
  vikyre(K, G, [m - 6, m - 3, m, m + 3, m + 6], E, { ram: '#26282b' });
  // dvojramenné schodiště: kamenný podstavec, ramena podél domu, bílá balustráda
  K.box(G, m - 1.9, m + 1.9, -3.4, -0.1, -4, 1.6, '#97918a', { top: '#c9c3b8' });
  for (const z of [-1, 1]) {
    const H = G.sub(m + z * 1.9, -1.9, z > 0 ? 0 : Math.PI), t0 = z > 0 ? -1.4 : 0, t1 = z > 0 ? 0 : 1.4, ob = z > 0 ? -1.4 : 1.4;
    K.schody(H, 4.4, 0, t0, t1, -4, 1.45, 9, '#c4beb3');
    K.tram(H, [0, ob, 2.45], [4.4, ob, -0.3], 0.26, 0.16, KAMEN); K.tram(H, [0, ob, 1.75], [4.4, ob, -1.0], 0.22, 0.12, KAMEN);
    for (let u = 0.3; u < 4.3; u += 0.42) K.box(H, u - 0.07, u + 0.07, ob - 0.07, ob + 0.07, 1.55 - u * 0.625, 2.4 - u * 0.625, KAMEN);
    K.box(H, 4.3, 4.75, ob - 0.22, ob + 0.22, -4, 0.2, KAMEN);
  }
  K.balustrada(G, [m - 1.9, -3.3], [m + 1.9, -3.3], 1.6, 1.0, KAMEN);
  for (const s of [m - 1.9, m + 1.9]) { K.box(G, s - 0.24, s + 0.24, -3.5, -3.05, -4, 2.75, KAMEN); K.box(G, s - 0.05, s + 0.05, -3.33, -3.23, 2.75, 4.3, '#26282b'); K.jehlan(G, s, -3.28, 0.14, 0.24, 4.3, 4.8, 6, '#e8e0c4', { buf: 'X', vicko: '#26282b' }); }
  dvur(K, G, S0, S1, D, { DNO, zed: DV, HB, rady: [[3.2, 5.0], [7.0, 8.9], [11.0, 12.9], [14.8, 16.5], [18.1, 19.5]], vyst: [20.9, 24.9, 15.05], striska: '#69463f' });
  // jasně červené pole, šedá nástavba a komín na zadní ploše střechy (orto)
  K.quad('R', G, [17.4, 7.4, 23.52], [20.6, 7.4, 23.52], [20.6, 11.4, 21.65], [17.4, 11.4, 21.65], '#94483d');
  K.box(G, 15.9, 17.3, 8.6, 11.6, 21.4, 23.9, '#b5b1ab', { top: '#a9a6a2' });
  K.box(G, 29.2, 30.2, 7.2, 8.0, 22.6, 25.0, '#c9b8a2', { top: '#4e4a45' });
  // dvorní přístavky se šedými střechami (orto)
  K.box(G, 15.6, 21.0, 16.4, 21.5, DNO, 5.0, '#d5cdbf', { top: '#85898b' });
  K.box(G, 24.95, 33.6, 14.6, 21.8, DNO, 4.4, '#d0c9bc', { top: '#7f8385' });
  K.okna(G, [33.6, 14.6], [33.6, 21.8], { pocet: 2, sirka: 1.3, rady: [[2.8, 3.9]], sklo: SKLO, ram: null, parapet: false });
}
