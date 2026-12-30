// Sadová 787: secesní broskvový dům v řadě mezi sanatoriem Kriváň (800, SV) a čp. 793 (JZ). Parter s bosáží a obloukovými okny,
// tři patra v pěti osách, uprostřed zaoblený balkon v 1. patře, nad ním arkýř mezi sloupky na bílých konzolách, světlý štuk
// s vějířovými ozdobami nad okny. K ulici tmavě šedá mansarda s vikýři, za hřebenem červenohnědý plech, vzadu schodišťový výstupek.
// Podle fotek z Commons (039 balkony, 065 šikmo z ulice), ortofota (tvar a barvy střechy, dvorní přístavek) a laseru DMP 1G
// (hřeben ~405 m n. m. = 24,3 m nad ulicí, zadní okap ~401,8). Zadní strana do svahu je odhad.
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
  const { G, DNO } = ulice(M, K, 1.5, 0.4);
  const S0 = 0.1, S1 = 15.42, D = 13.05, E = 19.1, HB = 21.2;
  const ZED = '#e8bb95', STUK = '#f4e8d6', PARTER = '#dba982', SOKL = '#a39788', SKLO = '#3b4552', PRED = '#4b4f54', ZAD = '#704a43', DV = '#e9ddc9';
  K.box(G, S0, S1, 0, D, DNO, 1.3, SOKL); K.box(G, S0, S1, 0, D, 1.3, E, ZED);
  K.box(G, S0, S1, D - 0.02, D + 0.03, DNO, HB - 0.1, DV);
  strecha(K, G, S0, S1, D, { E, V: 2.6, TR: 6.6, HR: 24.3, HB, predni: PRED, zadni: ZAD, zed: DV });
  const OSY = [1.9, 4.75, 7.75, 10.75, 13.6], A = [S0, 0], B = [S1, 0], poz = OSY.map((s) => s - S0), RADY = [[6.8, 9.1], [10.8, 13.1], [14.8, 16.8]];
  // parter: bosáž, obloukové otvory
  K.box(G, S0, S1, -0.1, 0, 1.3, 5.6, PARTER);
  K.pasy(G, [S0, -0.1], [S1, -0.1], 1.3, 5.6, 0.62, K.sv(PARTER, 0.85));
  K.okna(G, A, B, { pozice: poz, pocet: 5, sirka: 1.35, rady: [[2.1, 4.0]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.15, parapet: false, od: 0.15, vynech: [2] });
  K.dvere(G, A, B, 7.75 - S0, 1.5, 3.9, { h0: 0.9, oblouk: 'pul', barva: '#5a3d2a', ram: STUK, ramS: 0.2, od: 0.15 });
  K.schody(G.sub(7.75, 0, Math.PI / 2), -2.2, -0.05, -1.1, 1.1, -0.6, 0.95, 5, '#b9b2a6');
  K.box(G, S0, S1, -0.28, 0, 5.6, 5.95, STUK);
  K.okna(G, A, B, { pozice: poz, pocet: 5, sirka: 1.15, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.2, parapet: true, pricle: STUK, vynech: [2] });
  // vějířové štukové ozdoby nad okny a parapetní pole
  for (const s of OSY) for (const [h0, h1] of RADY.slice(0, 2)) {
    if (s === 7.75) continue;
    K.profil(G, [s - 0.95, 0], [s + 0.95, 0], [[0, h1 + 0.2], [1.9, h1 + 0.2], [1.6, h1 + 0.65], [0.95, h1 + 0.95], [0.3, h1 + 0.65]], 0.14, STUK, { od: 0 });
    K.box(G, s - 0.7, s + 0.7, -0.07, 0, h0 - 0.75, h0 - 0.25, STUK);
  }
  // střední osa: arkýř mezi sloupky ve 2. patře, zaoblený balkon v 1. patře, balkon ve 3. patře
  K.box(G, 6.35, 9.15, -1.0, 0, 10.2, 13.9, ZED, { top: STUK, dno: true });
  K.okna(G, [6.35, -1.0], [9.15, -1.0], { pocet: 2, sirka: 0.95, okraj: 0.3, rady: [[10.9, 13.2]], sklo: SKLO, ram: STUK, ramS: 0.14, parapet: false, pricle: STUK });
  for (const s of [6.35, 7.75, 9.15]) K.box(G, s - 0.13, s + 0.13, -1.15, -0.95, 10.3, 13.6, STUK);
  for (const s of [6.6, 8.9]) K.box(G, s - 0.2, s + 0.2, -0.9, 0, 9.4, 10.2, STUK, { dno: true });
  K.box(G, 6.2, 9.3, -1.2, 0, 13.6, 13.9, STUK, { dno: true });
  balkon(K, G, 6.3, 9.2, 14.1, 1.15, { deska: STUK });
  K.okna(G, A, B, { pozice: [7.75 - S0], pocet: 1, sirka: 1.6, rady: [[6.2, 9.1], [14.3, 16.8]], sklo: SKLO, ram: STUK, ramS: 0.2, parapet: false, pricle: STUK });
  {                                                                  // široký zaoblený balkon s vypouklým zábradlím
    const n = 10, a = 4.2, P = [[7.75 - a, 0]];
    for (let i = 0; i <= n; i++) { const f = Math.PI * (1 - i / n); P.push([7.75 + Math.cos(f) * a, -0.5 - Math.sin(f) * 1.0]); }
    P.push([7.75 + a, 0]);
    K.hranol(G, P, 5.85, 6.1, STUK);
    for (let i = 0; i + 1 < P.length; i++) { K.tram(G, [...P[i], 7.05], [...P[i + 1], 7.05], 0.07, 0.07, '#2f3033'); const L = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); for (let u = 0.15; u < L; u += 0.32) { const k = u / L, s = P[i][0] + (P[i + 1][0] - P[i][0]) * k, t = P[i][1] + (P[i + 1][1] - P[i][1]) * k; K.box(G, s - 0.03, s + 0.03, t - 0.03, t + 0.03, 6.1, 7.05, '#2f3033'); } }
  }
  K.box(G, S0, S1, -0.14, 0, 9.95, 10.15, STUK); K.box(G, S0, S1, -0.14, 0, 13.95, 14.15, STUK);
  K.pilastry(G, A, B, [0.2, S1 - S0 - 0.2], 0.4, 0.12, 5.95, E - 1.2, STUK);
  K.box(G, S0, S1, -0.1, 0, 17.4, 18.2, K.sv(ZED, 1.08)); K.box(G, S0, S1, -0.55, 0, E - 0.8, E, STUK, { dno: true });
  for (let s = S0 + 0.5; s < S1; s += 1.02) K.box(G, s - 0.12, s + 0.12, -0.42, 0, E - 1.25, E - 0.8, STUK, { dno: true });
  vikyre(K, G, [1.9, 4.75, 7.75, 10.75, 13.6], E, { ram: '#4a4c50' });
  dvur(K, G, S0, S1, D, { DNO, zed: DV, HB, rady: [[3.0, 4.8], [6.9, 8.8], [10.9, 12.8], [14.9, 16.6], [18.4, 19.8]], vyst: [5.85, 9.8, 15.0], striska: '#69463f' });
  // komíny a nízký dvorní přístavek se šedou střechou (orto)
  K.box(G, 1.0, 2.2, 7.4, 8.1, 23, 25.6, '#c9b8a2', { top: '#4e4a45' });
  K.box(G, 1.2, 15.2, 15.6, 20.6, DNO, 5.2, '#d5cdbf', { top: '#85898b' });
  K.okna(G, [15.2, 15.6], [15.2, 20.6], { pocet: 1, sirka: 1.4, rady: [[3.4, 4.6]], sklo: SKLO, ram: null, parapet: false });
}
