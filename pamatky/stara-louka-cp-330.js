// Stará Louka 330, dům Zlatý gryf: úzký nájemní dům mezi vyšším hotelem Ostende čp. 328 (jih) a domem čp. 331 (sever).
// Bledě mátově zelená fasáda o 4 osách: parter obložený světlým kamenem se dvěma vstupy po stranách, výlohou uprostřed
// a tmavě modrou markýzou; 1. patro vysoká okna v bílých šambránách s rovnými římsami, 2. patro okna se segmentovými
// římsami a štukovými palmetami, nad kordonem nízké 3. patro, nad ním vlys se štukovými poli, konzolová hlavní římsa
// ~17,6 m a tmavá sedlová střecha s hřebenem podél ulice. Model podle fotky z Commons 01 (čelně), 02/03 a souhrnných fotek
// řady (výška vůči Daliborovi a Ostende), ortofota; laser dům nezachytil (4 body).
// Rámec G: s podél ulice od jižního rohu (u 328) k severnímu (u 331), t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1241.79, 717.95), ANG = Math.atan2(723.99 - 717.95, 1248.86 - 1241.79);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(5), ul(8)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 9.3;

  const ZED = '#d4dfbf', BILA = '#f1efe6', KAMEN = '#d9cfc0', SOKL = '#9a958a', SKLO = '#3b4552', SKLO2 = '#2c343e';
  const STRECHA = '#4f545b', MARKYZA = '#2c3a5c';
  const EP = 4.2, E = 17.6;

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.4);
  K.hranol(G, P, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: '#55565a' });
  K.rimsa(G, P, E - 0.6, 0.6, 0.5, BILA);
  K.sedlo(G, -0.05, L + 0.05, 0.0, 12.7, E, 4.2, STRECHA, { presah: 0.3, stit: ZED });

  const RADY = [[4.4, 6.6], [8.9, 10.7], [13.2, 14.8]];
  for (const e of K.hrany(G, P)) {                                 // zadní stěny do svahu (okna jen nad terénem za domem)
    if (e.L < 2.5 || e.n[1] < -0.9 || e.sv === 'SV' || e.sv === 'JZ' || e.sv === 'V' || e.sv === 'J') continue;
    const [mx, my] = G.xy((e.A[0] + e.B[0]) / 2 + e.n[0] * 1.5, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.5), tz = K.vyska(mx, my) - G.z;
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.5, 3.2], ...RADY].filter(([h0]) => h0 > tz + 0.8), sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí
  const A = [0, 0], B = [L, 0], OSY = [1.6, 3.65, 5.7, 7.75];
  K.box(G, 0.0, L, -0.12, 0, 0.3, EP, KAMEN);
  K.okna(G, A, B, { pozice: [4.65], pocet: 1, sirka: 3.0, rady: [[0.4, 3.0]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.14 });
  for (const u of [1.6, 7.8]) K.dvere(G, A, B, u, 0.95, 2.6, { barva: SKLO2, ram: KAMEN, ramS: 0.05, od: 0.14 });
  K.box(G, 2.4, 6.9, -1.3, 0, 3.1, 3.4, MARKYZA);                   // markýza
  K.box(G, 0.0, L, -0.2, 0, EP - 0.05, EP + 0.12, BILA);
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.0, rady: [RADY[0]], sklo: SKLO, ram: BILA, ramS: 0.3, parapet: true, pricle: BILA });
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.0, rady: [RADY[1]], sklo: SKLO, ram: BILA, ramS: 0.2, parapet: true, pricle: BILA });
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.0, rady: [RADY[2]], sklo: SKLO, ram: BILA, ramS: 0.16, parapet: false, pricle: BILA });
  for (const u of OSY) {
    K.box(G, u - 0.95, u + 0.95, -0.15, 0, 7.0, 7.25, BILA);                         // rovné římsy 1. patra
    K.profil(G, [u - 0.85, 0], [u + 0.85, 0], [[0, 11.0], [1.7, 11.0], [1.4, 11.3], [0.85, 11.4], [0.3, 11.3]], 0.18, BILA, { od: 0 });   // segmentové římsy
    K.box(G, u - 0.2, u + 0.2, -0.1, 0, 11.4, 11.8, BILA);                           // palmeta
  }
  for (const h of [8.3, 12.8, 15.1, 15.9]) K.box(G, 0.05, L - 0.05, -0.14, 0, h, h + 0.2, BILA);   // kordony a vlys
  for (const u of OSY) K.box(G, u - 0.7, u + 0.7, -0.08, 0, 15.35, 15.85, K.sv(BILA, 0.95));   // štuková pole ve vlysu
  K.box(G, 4.0, 4.6, 6.5, 7.1, E + 2.0, E + 4.5, '#cfc6b8', { top: '#4e4a45' });    // komín
}
