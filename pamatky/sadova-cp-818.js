// Sadová 818: úzký vysoký bílý dům v řadě mezi čp. 794 (SV, o 4 m nižší) a čp. 817 (JZ). Parter a pět pater ve čtyřech osách,
// nejvyšší patro hladké bez mansardy, balkony nad parterem a ve 4. patře, nadokenní římsy v 1.–3. patře, šedorůžová štítová zeď
// nad sousedem. Tmavě šedá mírná sedlová střecha s hřebenem podél ulice a úzkými vikýřky na obou stranách.
// Podle fotek z Commons (001, 066 šikmo z ulice), ortofota (střecha, zadní výstupek) a laseru DMP 1G (hřeben ~409 m n. m.,
// tj. ~26,3 m nad ulicí). Zadní strana je odhad.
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
  const { G, DNO } = ulice(M, K, 44.6, 0.1);
  const S0 = 43.6, S1 = 53.1, D = 13.2, E = 23.2, HB = 23.6, HR = 26.3, TR = 7.0;
  const ZED = '#eceae6', STUK = '#f8f6f1', PARTER = '#dcd8d1', SOKL = '#98938c', SKLO = '#3b4552', STR = '#3d4147', STIT = '#cdbcb4', DV = '#e4dfd6';
  K.box(G, S0, S1, 0, D, DNO, 1.1, SOKL); K.box(G, S0, S1, 0, D, 1.1, E, ZED);
  K.box(G, S0 - 0.03, S0 + 0.05, 0.02, D, 1.1, E, STIT); K.box(G, S0, S1, D - 0.02, D + 0.03, DNO, HB - 0.1, DV);
  strecha(K, G, S0, S1, D, { E, V: 0, TR, HR, HB, predni: STR, zadni: K.sv(STR, 0.95), zed: STIT });
  const OSY = [1.35, 3.6, 5.9, 8.15].map((x) => S0 + x), A = [S0, 0], B = [S1, 0], poz = OSY.map((s) => s - S0);
  const RADY = [[5.6, 7.7], [9.2, 11.3], [12.8, 14.9], [16.4, 18.4], [19.8, 21.6]];
  K.box(G, S0, S1, -0.08, 0, 1.1, 4.4, PARTER); K.pasy(G, [S0, -0.08], [S1, -0.08], 1.1, 4.4, 0.55, K.sv(PARTER, 0.9));
  K.okna(G, A, B, { pozice: poz, pocet: 4, sirka: 1.15, rady: [[1.7, 3.7]], sklo: SKLO, ram: STUK, ramS: 0.14, parapet: false, od: 0.12, vynech: [1] });
  K.dvere(G, A, B, poz[1], 1.3, 3.5, { h0: 0.4, barva: '#4f4a45', ram: STUK, ramS: 0.16, od: 0.12 });
  K.box(G, S0, S1, -0.25, 0, 4.4, 4.7, STUK);
  K.okna(G, A, B, { pozice: poz, pocet: 4, sirka: 1.1, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.16, parapet: true, pricle: STUK });
  for (const s of OSY) for (const [, h1] of RADY.slice(0, 3)) nadokenni(K, G, s, 1.65, h1 + 0.32, STUK);
  for (const h of [8.4, 15.6, 19.0]) K.box(G, S0, S1, -0.16, 0, h, h + 0.22, STUK);
  balkon(K, G, OSY[1] - 0.95, OSY[2] + 0.95, 4.95, 1.2, { deska: STUK }); balkon(K, G, OSY[1] - 0.95, OSY[2] + 0.95, 15.9, 1.2, { deska: STUK });
  K.box(G, S0, S1, -0.35, 0, E - 0.35, E, STUK, { dno: true });
  // úzké vikýřky na uliční i dvorní polovině
  const hp = (t) => E + (HR - E) * t / TR, hz = (t) => HR + (HB - HR) * (t - TR) / (D - TR);
  for (const s of [1.6, 3.7, 5.8, 7.9].map((x) => S0 + x)) {
    K.box(G, s - 0.45, s + 0.45, 1.8, 4.4, hp(1.8) - 0.3, hp(4.4) + 0.05, '#55595f', { top: '#4b4f55' });
    K.okna(G, [s - 0.45, 1.8], [s + 0.45, 1.8], { pocet: 1, sirka: 0.65, rady: [[hp(1.8) + 0.12, hp(1.8) + 1.0]], sklo: '#7b8b9a', ram: null, parapet: false });
    K.box(G, s - 0.4, s + 0.4, 9.0, 10.3, hz(10.3) - 0.2, hz(9.0) + 0.08, '#6d747b', { top: '#7f8c98' });
  }
  // zadní strana: výstupek na celou výšku, okna
  K.box(G, 48.7, 52.95, D - 0.1, 14.4, DNO, 21.5, DV, { top: '#8b8f92' });
  const RZ = [[2.6, 4.2], [6.0, 7.7], [9.6, 11.3], [13.2, 14.9], [16.8, 18.4], [20.0, 21.4]];
  K.okna(G, [48.7, D], [S0, D], { pocet: 2, okraj: 0.8, sirka: 1.05, rady: RZ, sklo: SKLO, ram: STUK, ramS: 0.08, parapet: false });
  K.box(G, 44.2, 45.2, 7.3, 8.0, 25, 27.6, '#cfc3b8', { top: '#4e4a45' }); K.box(G, 51.8, 52.8, 7.3, 8.0, 25, 27.4, '#cfc3b8', { top: '#4e4a45' });
}
