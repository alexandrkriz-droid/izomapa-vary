// Sadová 794: světle krémový dům v řadě mezi čp. 793 (SV) a vyšším čp. 818 (JZ). Béžový bosovaný parter s půlkruhovými okny,
// tři patra v šesti osách s plochými šambránami, balkon na konzolách nad parterem, v 1. patře ozdobnější nadokenní římsy.
// K ulici tmavě hnědočervená mansarda s bílými vikýři, za hřebenem červenohnědá plochá střecha, vzadu schodišťový výstupek.
// Podle fotek z Commons (001 a výřez téže fotky), ortofota (barva a tvar střechy, dvorní přístavek) a laseru DMP 1G
// (hřeben ~405 m n. m., tj. ~23,3 m nad ulicí). Zadní strana do svahu je odhad.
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
  const { G, DNO } = ulice(M, K, 31.5, 0.2);
  const S0 = 30.45, S1 = 43.6, D = 12.65, E = 18.5, HB = 20.3;
  const ZED = '#f1e9d3', STUK = '#f8f3e6', PARTER = '#d6c5a4', SOKL = '#a0978a', SKLO = '#3b4552', PRED = '#573a35', ZAD = '#6e4740', DV = '#e9e2d1';
  K.box(G, S0, S1, 0, D, DNO, 1.3, SOKL); K.box(G, S0, S1, 0, D, 1.3, E, ZED);
  K.box(G, S0, S1, D - 0.02, D + 0.03, DNO, HB - 0.1, DV);
  strecha(K, G, S0, S1, D, { E, V: 2.6, TR: 6.6, HR: 23.3, HB, predni: PRED, zadni: ZAD, zed: DV });
  const OSY = Array.from({ length: 6 }, (_, i) => S0 + 1.45 + i * 2.05), A = [S0, 0], B = [S1, 0], poz = OSY.map((s) => s - S0);
  const RADY = [[6.6, 8.9], [10.6, 12.9], [14.5, 16.4]];
  K.box(G, S0, S1, -0.1, 0, 1.3, 5.4, PARTER);
  K.pasy(G, [S0, -0.1], [S1, -0.1], 1.3, 5.4, 0.58, K.sv(PARTER, 0.87));
  K.okna(G, A, B, { pozice: poz, pocet: 6, sirka: 1.15, rady: [[2.1, 3.9]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.15, parapet: false, od: 0.14, vynech: [2] });
  K.dvere(G, A, B, poz[2], 1.3, 3.7, { h0: 0.9, oblouk: 'pul', barva: '#5a4433', ram: STUK, ramS: 0.18, od: 0.14 });
  K.schody(G.sub(OSY[2], 0, Math.PI / 2), -2.0, -0.05, -1.0, 1.0, -0.6, 0.95, 5, '#b9b2a6');
  K.box(G, S0, S1, -0.28, 0, 5.4, 5.75, STUK);
  K.okna(G, A, B, { pozice: poz, pocet: 6, sirka: 1.05, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.18, parapet: true, pricle: STUK });
  for (const s of OSY) { nadokenni(K, G, s, 1.75, 9.25, STUK); K.box(G, s - 0.55, s + 0.55, -0.1, 0, 9.0, 9.3, STUK); nadokenni(K, G, s, 1.6, 13.2, STUK); }
  balkon(K, G, OSY[2] - 1.1, OSY[3] + 1.1, 5.95, 1.2, { deska: STUK });
  K.box(G, S0, S1, -0.12, 0, 9.9, 10.08, STUK); K.box(G, S0, S1, -0.12, 0, 13.85, 14.0, STUK);
  K.box(G, S0, S1, -0.5, 0, E - 0.75, E, STUK, { dno: true });
  for (let s = S0 + 0.5; s < S1; s += 1.02) K.box(G, s - 0.11, s + 0.11, -0.38, 0, E - 1.15, E - 0.75, STUK, { dno: true });
  vikyre(K, G, OSY, E, { ram: '#ece6da', top: '#573a35', lem: '#f8f3e6' });
  dvur(K, G, S0, S1, D, { DNO, zed: DV, HB, rady: [[3.0, 4.8], [6.7, 8.6], [10.6, 12.5], [14.4, 16.1], [17.7, 19.1]], vyst: [34.9, 39.2, 14.8], striska: '#69463f' });
  K.box(G, 42.2, 43.2, 7.0, 7.8, 22.0, 24.6, '#d2c6b4', { top: '#4e4a45' });
  // dvorní přístavek se šedou střechou ve svahu (orto)
  K.box(G, 34.8, 42.0, 18.8, 23.6, DNO, 5.0, '#d0c9bc', { top: '#7f8588' });
  K.okna(G, [42.0, 18.8], [42.0, 23.6], { pocet: 1, sirka: 1.4, rady: [[3.4, 4.5]], sklo: SKLO, ram: null, parapet: false });
}
