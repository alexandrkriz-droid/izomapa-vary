// Stará Louka 332, dům U Melounu (Sv. Tadeáš): klasicistní nájemní dům mezi vyšším oranžovým čp. 331 (jih) a čp. 333 (sever).
// Bledě růžová hladká fasáda o 4 osách: bílý parter s velkou výlohou, dveřmi a obloukovým vstupem vpravo, nad ním bílý pás
// (nápis vynechán), 1. a 2. patro okna v šedobílých šambránách s rovnými nadokenními římsami, nad 1. patrem obdélné pole,
// 3. patro okna v rámech, hlavní římsa ~16,3 m, tmavá mansarda se čtyřmi světle růžovými vikýři s trojúhelníkovými štítky.
// Model podle fotky z Commons 01 (čelně), souhrnných fotek řady, ortofota a laseru DMP 1G (medián 17,1, p90 18,3 m).
// Rámec G: s podél ulice od jižního rohu (u 331) k severnímu (u 333), t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1255.84, 730.34), ANG = Math.atan2(736.73 - 730.34, 1262.76 - 1255.84);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(5), ul(8)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 9.42;

  const ZED = '#ecdcd8', RAM = '#e6e9e4', BILA = '#f2efea', SOKL = '#6e4c46', SKLO = '#3b4552', SKLO2 = '#2c343e';
  const STRECHA = '#4f545b', DVERE = '#4a2e26', MARKYZA = '#4a3a34';
  const EP = 4.6, E = 16.3;

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.4);
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: false });
  K.rimsa(G, P, E - 0.8, 0.8, 0.5, K.sv(ZED, 1.02));
  K.mansarda(G, 0.0, L, 0.0, 12.6, E, 2.2, 1.2, 0.5, STRECHA, { presah: 0.15 });

  const RADY = [[5.3, 7.6], [9.4, 11.5], [13.2, 15.2]];
  for (const e of K.hrany(G, P)) {                                 // zadní stěna
    if (e.L < 2.5 || e.n[1] < -0.9 || e.sv === 'SV' || e.sv === 'JZ' || e.sv === 'V' || e.sv === 'J') continue;
    const [mx, my] = G.xy((e.A[0] + e.B[0]) / 2 + e.n[0] * 1.5, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.5), tz = K.vyska(mx, my) - G.z;
    const n = Math.max(1, Math.round(e.L / 2.4)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.5, 3.2], ...RADY].filter(([h0]) => h0 > tz + 0.8), sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí
  const A = [0, 0], B = [L, 0], OSY = [1.5, 3.6, 5.65, 7.8];
  K.box(G, 0.0, L, -0.12, 0, 0.5, EP, BILA);
  K.okna(G, A, B, { pozice: [2.6], pocet: 1, sirka: 3.6, rady: [[0.7, 2.9]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.13 });
  K.dvere(G, A, B, 5.25, 0.95, 2.9, { barva: DVERE, ram: BILA, ramS: 0.05, od: 0.13 });
  K.okna(G, A, B, { pozice: [6.55], pocet: 1, sirka: 1.1, rady: [[0.9, 2.5]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.6, od: 0.13 });
  K.dvere(G, A, B, 7.9, 0.95, 2.7, { barva: DVERE, ram: BILA, ramS: 0.1, oblouk: 'pul', od: 0.13 });
  K.box(G, 0.5, 6.4, -1.4, 0, 2.95, 3.2, MARKYZA);                   // markýza
  K.box(G, 0.0, L, -0.15, 0, 3.6, 4.6, BILA);                        // pás s nápisem (bez textu)
  K.box(G, 0.0, L, -0.2, 0, EP, EP + 0.18, BILA);
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.0, rady: RADY, sklo: SKLO, ram: RAM, ramS: 0.2, parapet: true, pricle: RAM });
  for (const [, h1] of RADY.slice(0, 2)) for (const u of OSY) K.box(G, u - 0.85, u + 0.85, -0.15, 0, h1 + 0.4, h1 + 0.6, RAM);   // nadokenní římsy
  K.box(G, 0.6, L - 0.6, -0.05, 0, 8.6, 9.0, K.sv(ZED, 1.03));       // obdélné pole nad 1. patrem
  for (const h of [8.4, 12.4]) K.box(G, 0.05, L - 0.05, -0.1, 0, h, h + 0.15, K.sv(ZED, 0.93));   // kordony
  // čtyři vikýře s trojúhelníkovými štítky
  for (const u of OSY) {
    K.box(G, u - 0.75, u + 0.75, 0.35, 1.8, E, E + 2.0, ZED, { top: STRECHA });
    K.okna(G, [u - 0.75, 0.35], [u + 0.75, 0.35], { pocet: 1, sirka: 0.8, rady: [[E + 0.3, E + 1.7]], sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false });
    K.stit(G, [u - 0.9, 0.35], [u + 0.9, 0.35], E + 2.0, 0.75, K.sv(ZED, 1.02), 'troj', { tl: 0.2, od: -0.05, lem: '#a8645a' });
    K.sedlo(G.sub(u, 1.1, Math.PI / 2), -0.85, 0.85, -0.9, 0.9, E + 2.0, 0.75, '#8a5a4e', { presah: 0.1, stit: false });
  }
  K.box(G, 2.5, 3.1, 8.0, 8.6, E + 1.5, E + 3.8, '#cfc6b8', { top: '#4e4a45' });     // komín
}
