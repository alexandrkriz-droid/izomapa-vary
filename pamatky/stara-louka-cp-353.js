// Stará louka 353, ve svahu za domem 373 a vedle velkého hrázděného domu 352 (přiřazení fotek rešeršérem nízké).
// SZ díl: malý hrázděný domek – bílá omítka, zděné přízemí, patro s červenými trámy a červenými rámy oken, strmá šedá
// šindelová střecha se zkrácenou valbou na SZ štítu a bílým komínem (podle fotek 01–02). JV díl: nižší úzké křídlo s mírnou šedou sedlovou
// střechou (odhad podle ortofota a laseru, fotka chybí). Laser DMP 1G: medián 7,7, p90 8,1, max 8,4 m nad mediánem terénu.
// Výšky nad mediánem terénu pod domem (M.g), zdi jdou do svahu. Rámec G: s podél JZ stěny (u domu 352) od SZ k JV,
// t dovnitř (SV).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1412.93, 907.45), ANG = Math.atan2(893.18 - 907.45, 1426.15 - 1412.93);
  const G = K.svet.sub(O[0], O[1], ANG, 0), DNO = K.dno - 0.5;

  const BILA = '#f1eee6', TRAM = '#a8443a', SKLO = '#3b4552', SINDEL = '#62666b', SOKL = '#9a948a', ZED2 = '#e4ded2';

  // ===== SZ díl: hrázděný domek (s 0..8.75, t 0..8.75)
  const S1 = 8.75, T1 = 8.7, E = 4.9, TOP = 8.9, H1 = 2.4;
  const Q = [[0.05, 0.05], [S1, 0.05], [S1, T1], [0.05, T1]];
  K.hranol(G, Q, DNO, H1, BILA, { vicko: false });
  K.hranol(G, Q, H1, E, BILA, { vicko: false });
  K.sedlo(G, 0.05, S1, 0.05, T1, E, TOP - E, SINDEL, { osa: 's', presah: 0.35, valba: [1.6, 0], stit: BILA });   // zkrácená valba na SZ štítu
  const hraz = (A, B, h0, h1) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), F2 = G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));
    for (const h of [h0, h1 - 0.16]) K.box(F2, 0, L, -0.08, 0, h, h + 0.16, TRAM);
    const m = Math.max(2, Math.round(L / 1.5));
    for (let i = 0; i <= m; i++) { const u = Math.min(L - 0.08, Math.max(0.08, L * i / m)); K.box(F2, u - 0.08, u + 0.08, -0.08, 0, h0, h1, TRAM); }
  };
  const okna = (A, B, rady, n) => K.okna(G, A, B, { pocet: n, sirka: 0.8, rady, sklo: SKLO, ram: TRAM, ramS: 0.09, parapet: false, pricle: BILA, okraj: 1.0, od: 0.1 });
  for (const [A, B, n] of [[[0.05, T1], [0.05, 0.05], 3], [[S1, T1], [0.05, T1], 3]]) {      // SZ štít a SV strana (k uličce)
    hraz(A, B, H1, E); okna(A, B, [[H1 + 0.5, E - 0.5]], n); okna(A, B, [[0.7, 1.9]], n - 1);
  }
  K.okna(G, [0.05, T1], [0.05, 0.05], { pozice: [T1 / 2], pocet: 1, sirka: 0.6, rady: [[5.6, 6.6]], sklo: SKLO, ram: TRAM, ramS: 0.08, parapet: false, od: 0.1 });
  K.box(G, 4.0, 4.6, 5.6, 6.2, TOP - 1.6, TOP + 1.2, '#f4f2ec', { top: '#4e4a45' });     // bílý komín

  // ===== JV díl: nižší křídlo (odhad), zbytek půdorysu
  const P0 = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), P = [];
  for (let i = 0; i < P0.length; i++) {
    const a = P0[i], b = P0[(i + 1) % P0.length], ina = a[0] >= S1 - 0.05, inb = b[0] >= S1 - 0.05;
    if (ina) P.push(a);
    if (ina !== inb) { const k = (S1 - 0.05 - a[0]) / (b[0] - a[0]); P.push([S1 - 0.05, a[1] + (b[1] - a[1]) * k]); }
  }
  K.hranol(G, P, DNO, 6.2, ZED2, { vicko: false });
  const s0 = Math.min(...P.map((q) => q[0])), s1 = Math.max(...P.map((q) => q[0])), t1 = Math.min(...P.filter((q) => q[0] > s0 + 1).map((q) => q[1]).filter((v) => v > 1));
  K.sedlo(G, s0, s1, 0.05, t1, 6.2, 1.8, SINDEL, { osa: 's', presah: 0.25, stit: ZED2 });
  for (const e of K.hrany(G, P)) if (e.L > 3 && e.n[1] > 0.9) K.okna(G, e.A, e.B, { sirka: 0.9, rady: [[1.2, 2.5], [3.6, 5.0]], rozestup: 2.6, sklo: SKLO, ram: null, parapet: false });
}
