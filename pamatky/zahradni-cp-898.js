// Zahradní 898, sborový dům Českobratrské církve evangelické: světle modrošedé průčelí se 6 osami (2+2+2), plochým frontonem nad
// 2. patrem a balkonem nad vchodem, přízemí s bosáží, 3 patra. Červená plechová střecha s nízkým sklonem: k ulici široký pultový vikýř
// se 4 okny a tmavou přesahující deskou, dozadu dlouhá světlejší rovina se zvýšenou částí u č. p. 839, světlý komín. Zadní stěna
// hladká bílošedá (okna odhad). Podle fotek 049, 105, 107, 114, ortofota a laseru DMP 1G (hřeben 20,2 m, zadní okap ~18 m nad ulicí).
// Rámec G: s podél ulice od JV rohu (č. p. 870) k SZ (č. p. 839), t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(963.91, 1526.76), Q = w(951.89, 1535.99), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(ul(1), ul(14.2)) - M.g, G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.8);
  const L = 15.15, D = 14.3, A = [0, 0], B = [L, 0], ZA = [L, D], ZB = [0, D];
  // střecha z příčného řezu [[t, h], …] protažená podél s0..s1, boky (štítové zdi) od výšky e
  const rez = (s0, s1, prof, barvy, e, zed) => {
    for (let i = 0; i + 1 < prof.length; i++) {
      const [t0, h0] = prof[i], [t1, h1] = prof[i + 1];
      K.quad('R', G, [s0, t0, h0], [s1, t0, h0], [s1, t1, h1], [s0, t1, h1], barvy[i]);
      for (const s of [s0, s1]) K.quad('X', G, [s, t0, e], [s, t1, e], [s, t1, h1], [s, t0, h0], zed);
    }
  };
  const komin = (s, t, a, b, h0, h1, col) => { K.box(G, s - a / 2, s + a / 2, t - b / 2, t + b / 2, h0, h1, col); K.box(G, s - a / 2 - 0.08, s + a / 2 + 0.08, t - b / 2 - 0.08, t + b / 2 + 0.08, h1 - 0.25, h1, K.sv(col, 0.85), { top: '#4a4744' }); };
  const balkon = (u0, u1, h, k, deska, zab) => { K.box(G, u0, u1, -k, 0, h - 0.25, h, deska); for (const u of [u0 + 0.25, u1 - 0.25]) K.box(G, u - 0.12, u + 0.12, -k * 0.7, 0, h - 0.8, h - 0.25, deska); K.box(G, u0, u1, -k, -k + 0.06, h, h + 0.95, zab); for (const u of [u0, u1 - 0.06]) K.box(G, u, u + 0.06, -k, 0, h, h + 0.95, zab); };
  const ZED = '#cdd3d4', SVET = '#e2e5e2', ZAD = '#e3e2dc', SOKL = '#9c9b97', CERV = '#a35b50', CERV2 = '#b8685b', TMA = '#5a3b33', SKLO = '#3b4552', BILA = '#f1efe9', ZAB = '#6d7274', DVERE = '#3a3432';
  const E = 16.3, H = 20.3, EZ = 17.9, P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.35), PO = [A, B, [L, D], [0, D]];
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: CERV });
  K.box(G, 0.02, L - 0.02, D - 0.06, D + 0.04, 0.5, EZ, ZAD);
  K.quad('X', G, [0, D, E], [L, D, E], [L, D, EZ], [0, D, EZ], ZAD);
  // střecha: přední rovina, hřeben, zadní dlouhá rovina
  rez(0, L, [[-0.45, E], [7.2, H], [11.2, EZ + 0.25], [D + 0.35, EZ - 0.05]], [CERV, CERV2, CERV2], E, ZAD);
  for (let s = 1.5; s < L; s += 1.5) K.tram(G, [s, 7.3, H + 0.02], [s, 11.2, EZ + 0.28], 0.07, 0.08, K.sv(CERV2, 0.88));      // stojaté drážky
  K.tram(G, [0, 7.2, H + 0.05], [L, 7.2, H + 0.05], 0.3, 0.12, K.sv(CERV, 0.85));
  K.box(G, 11.3, L, 7.0, 10.6, E, H + 0.35, ZAD, { top: CERV });                       // zvýšená část u č. p. 839
  K.box(G, 11.2, L, 6.9, 10.75, H + 0.35, H + 0.47, CERV);
  K.box(G, 6.6, 7.8, 9.4, 10.3, EZ + 0.5, H - 0.6, '#c7bcb2', { top: CERV });
  komin(12.6, 6.7, 0.9, 0.7, H - 1.2, H + 1.7, '#d3cbbd'); komin(3.4, 10.4, 0.6, 0.6, EZ, H + 0.1, '#b9a79a');
  K.box(G, 5.4, 5.9, 12.6, 13.1, EZ, EZ + 0.6, '#8b8d8f'); K.box(G, 9.6, 10.6, 11.9, 12.7, EZ + 0.1, EZ + 0.35, '#8b979f');
  K.box(G, 0, L, D + 0.2, D + 0.38, EZ - 0.2, EZ, '#8d5349');                          // žlab
  // pultový vikýř k ulici
  K.box(G, 2.0, 12.9, 0.35, 5.0, E, 17.95, SVET);
  K.quad('R', G, [1.6, -0.35, 17.95], [13.3, -0.35, 17.95], [13.0, 6.2, H - 0.3], [1.9, 6.2, H - 0.3], CERV);
  K.box(G, 1.6, 13.3, -0.35, 0.4, 17.75, 17.95, TMA);
  for (const s of [2.0, 12.9]) K.quad('X', G, [s, 0.35, 17.9], [s, 5.0, 17.9], [s, 6.2, H - 0.3], [s, 0.35, 17.95], SVET);
  K.okna(G, [0, 0.35], [L, 0.35], { pozice: [3.6, 6.3, 8.9, 11.5], pocet: 4, sirka: 1.2, rady: [[16.55, 17.5]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  // zadní stěna: 6 os, schodišťová okna uprostřed posunutá o půl patra
  K.okna(G, ZA, ZB, { pozice: [1.5, 3.9, 6.2, 11.2, 13.6], pocet: 5, sirka: 1.05, rady: [[4.8, 6.6], [8.6, 10.4], [12.4, 14.1], [15.8, 17.0]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: true, od: 0.08 });
  K.okna(G, ZA, ZB, { pozice: [8.7], pocet: 1, sirka: 1.0, rady: [[3.0, 4.6], [6.8, 8.4], [10.6, 12.2], [14.2, 15.6]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, od: 0.08 });
  // průčelí
  const OSY = [1.6, 3.9, 6.8, 8.75, 11.6, 13.7];
  K.box(G, 4.9, 10.6, -0.15, 0, 0.5, E - 0.6, ZED);
  const okno = (pz, rady, od) => K.okna(G, A, B, { pozice: pz, pocet: pz.length, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.15, pricle: BILA, parapet: false, od });
  okno([1.6, 3.9, 11.6, 13.7], [[1.0, 2.9], [4.6, 6.7], [8.5, 10.5], [12.3, 14.2]], 0.04); okno([6.8, 8.75], [[4.3, 6.7], [8.5, 10.5], [12.3, 14.2]], 0.19); okno([8.75], [[1.0, 2.9]], 0.19);
  K.dvere(G, A, B, 6.8, 1.2, 3.0, { barva: DVERE, ram: SVET, ramS: 0.2, od: 0.19 });
  for (const h of [3.7, 7.7, 11.1]) K.box(G, 0, L, -0.24, 0, h, h + 0.28, SVET);
  K.pasy(G, A, B, 0.6, 3.6, 0.5, K.sv(ZED, 0.92));
  K.profil(G, [4.7, -0.15], [10.8, -0.15], [[0, 11.35], [6.1, 11.35], [3.05, 12.15]], 0.2, SVET);
  for (const u of [0.25, 5.1, 10.4, L - 0.25]) K.box(G, u - 0.22, u + 0.22, -0.24, 0, 3.9, 11.1, SVET);
  K.rimsa(G, PO, E - 0.9, 0.3, 0.12, SVET); K.box(G, 0, L, -0.55, 0, E - 0.35, E, SVET);
  balkon(5.7, 9.9, 4.0, 1.1, SVET, ZAB);
}
