// Sadová 817: bílý historizující dům stlačený mezi čp. 818 (SV) a betonovým hotelem čp. 2026 (JZ). Parter a čtyři patra ve čtyřech
// osách, ozdobné nadokenní štuky a atika s kartušemi. Uliční část má za atikou plochou tmavě hnědou střechu se šedobílými díly,
// za ní do svahu stojí široký krémový kvádr s bílou plochou střechou a řadami balkonů na JZ straně (novější ubytovací křídlo).
// Podle fotek z Commons (066 šikmo z ulice), ortofota (tvar a barvy střech, balkony) a laseru DMP 1G (střecha ~405,3 m n. m.,
// tj. ~22 m nad ulicí, vepředu 106–107). Počet os, parter a okna zadního křídla jsou odhad.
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
  const { G, DNO } = ulice(M, K, 54.2, 0.2);
  const S0 = 53.12, S1 = 63.2, D = 13.35, H = 21.9;
  const ZED = '#f0eee9', STUK = '#fbf9f4', PARTER = '#e3dfd7', SOKL = '#9a958e', SKLO = '#3b4552', HNEDA = '#584840', BILA = '#dedad4', KREM = '#ece2cd', ZAB = '#8d9296';
  K.box(G, S0, S1, 0, D, DNO, 1.0, SOKL); K.box(G, S0, S1, 0, D, 1.0, H, ZED, { top: '#cfccc7' });
  // plochá střecha: vepředu hnědá, vzadu šedobílá, světlík
  K.quad('R', G, [S0, 0.4, H + 1.0], [S1, 0.4, H + 1.0], [S1, 4.2, H + 0.25], [S0, 4.2, H + 0.25], HNEDA);
  K.box(G, S0 + 0.1, S0 + 2.8, 4.2, 9.5, H, H + 0.35, HNEDA); K.box(G, S0 + 0.6, S0 + 2.6, 5.0, 8.4, H + 0.3, H + 0.8, '#b7bcc0', { top: '#c4cbd0' });
  // průčelí
  const OSY = [1.5, 3.85, 6.2, 8.55].map((x) => S0 + x), A = [S0, 0], B = [S1, 0], poz = OSY.map((s) => s - S0);
  const RADY = [[5.6, 7.9], [9.5, 11.7], [13.2, 15.3], [16.8, 18.6]];
  K.box(G, S0, S1, -0.08, 0, 1.0, 4.4, PARTER); K.pasy(G, [S0, -0.08], [S1, -0.08], 1.0, 4.4, 0.56, K.sv(PARTER, 0.9));
  K.okna(G, A, B, { pozice: poz, pocet: 4, sirka: 1.3, rady: [[1.5, 3.4]], oblouk: 'seg', sklo: SKLO, ram: STUK, ramS: 0.14, parapet: false, od: 0.12, vynech: [0] });
  K.dvere(G, A, B, poz[0], 1.3, 3.4, { h0: 0.3, oblouk: 'seg', barva: '#5a4433', ram: STUK, ramS: 0.16, od: 0.12 });
  K.box(G, S0, S1, -0.28, 0, 4.4, 4.75, STUK);
  K.okna(G, A, B, { pozice: poz, pocet: 4, sirka: 1.1, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.18, parapet: true, pricle: STUK });
  for (const s of OSY) {
    fronton(K, G, s, 1.8, 8.25, 0.6, STUK); K.box(G, s - 0.4, s + 0.4, -0.16, 0, 11.9, 12.5, STUK); nadokenni(K, G, s, 1.75, 12.3, STUK); nadokenni(K, G, s, 1.65, 15.65, STUK);
  }
  balkon(K, G, OSY[1] - 0.95, OSY[2] + 0.95, 5.0, 1.15, { deska: STUK });
  K.pilastry(G, A, B, [0.2, S1 - S0 - 0.2], 0.4, 0.14, 4.75, 19.0, STUK);
  K.box(G, S0, S1, -0.55, 0, 19.3, 20.0, STUK, { dno: true });
  for (let s = S0 + 0.45; s < S1; s += 0.92) K.box(G, s - 0.11, s + 0.11, -0.42, 0, 18.9, 19.3, STUK, { dno: true });
  // atika s kartušemi a volutovými nástavci
  K.box(G, S0, S1, -0.05, 0.4, 20.0, 22.9, ZED, { top: STUK });
  K.box(G, S0, S1, -0.2, 0.45, 22.7, 22.95, STUK);
  for (const s of [S0 + 1.5, S0 + 5.02, S0 + 8.55]) {
    K.profil(G, [s - 0.95, 0], [s + 0.95, 0], [[0, 22.9], [1.9, 22.9], [1.75, 23.6], [1.3, 24.1], [0.95, 24.25], [0.6, 24.1], [0.15, 23.6]], 0.4, STUK, { od: -0.3 });
    K.box(G, s - 0.4, s + 0.4, -0.14, 0, 20.7, 22.0, STUK);
  }
  // JZ boční zeď nad dvorem hotelu
  K.box(G, S1 - 0.02, S1 + 0.02, 0.4, D, DNO, H, KREM);
  // ===== zadní křídlo ve svahu: krémový kvádr s bílou plochou střechou
  const Z = [[46.5, 13.2], [59.85, 13.2], [59.85, 22.8], [46.5, 22.8]];
  K.hranol(G, Z, DNO, 21.7, KREM, { vicko: '#e6e3de' });
  K.rimsa(G, Z, 21.5, 0.35, 0.35, '#f1ede5', { top: '#e6e3de' });
  const RZ = [[4.2, 6.3], [7.7, 9.8], [11.2, 13.3], [14.7, 16.8], [18.2, 20.3]];
  K.okna(G, [59.85, 13.2], [59.85, 22.8], { pozice: [1.6, 4.0, 6.4, 8.6], pocet: 4, sirka: 1.35, rady: RZ, sklo: SKLO, ram: '#f6f1e6', ramS: 0.1, parapet: false });
  for (const [h0] of RZ) for (const t of [1.6, 4.0, 6.4, 8.6]) {           // balkony na JZ straně
    const c0 = 13.2 + t - 0.95, c1 = 13.2 + t + 0.95;
    K.box(G, 59.85, 61.0, c0, c1, h0 - 0.35, h0 - 0.15, '#f1ede5', { dno: true });
    K.box(G, 60.93, 61.0, c0, c1, h0 - 0.15, h0 + 0.85, ZAB); K.box(G, 59.85, 61.0, c1 - 0.06, c1, h0 - 0.15, h0 + 0.85, ZAB); K.box(G, 59.85, 61.0, c0, c0 + 0.06, h0 - 0.15, h0 + 0.85, ZAB);
  }
  K.okna(G, [59.85, 22.8], [46.5, 22.8], { pocet: 5, sirka: 1.3, rady: RZ, sklo: SKLO, ram: '#f6f1e6', ramS: 0.1, parapet: false });
  K.okna(G, [46.5, 22.8], [46.5, 13.2], { pocet: 3, sirka: 1.3, rady: RZ, sklo: SKLO, ram: '#f6f1e6', ramS: 0.1, parapet: false });
  K.box(G, 50.0, 51.4, 15.0, 16.2, 21.7, 22.9, '#c8c6c1', { top: '#a5a5a3' });
}
