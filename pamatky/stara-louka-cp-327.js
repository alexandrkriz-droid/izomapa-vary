// Stará Louka 327, dům Savoyen: úzký novobarokní nájemní dům mezi Daliborem čp. 326 (jih) a hotelem Ostende čp. 328 (sever).
// Pudrově růžovobílá fasáda o 4 osách: parter s tmavými portály obchodů, 3 patra (v 1. patře okna se šambránami, ve 2. patře
// dva balkonky na krajních osách a nad okny segmentové a trojúhelníkový fronton, ve 3. patře okna s mušlemi), vlys a hlavní
// římsa ~16,9 m. Nad ní volutový štít s dvojicí obloukových oken, horním nástavcem s oculem a obloučkem (~21,8 m), po stranách
// dva vikýře s obloučkovým štítkem, za štítem tmavá mansardová střecha. Model podle fotek z Commons (01 čelně z nábřeží,
// 02 a 03 v řadě se sousedy), ortofota a srovnání výšek se sousedy na fotce (laser dům nezachytil).
// Rámec G: s podél ulice od jižního rohu (u 326) k severnímu (u 328), t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1227.63, 699.52), ANG = Math.atan2(707.28 - 699.52, 1232.37 - 1227.63);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(5), ul(8)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 9.09;

  const ZED = '#ecdcd4', STUK = '#f6eeea', SOKL = '#9e958c', SKLO = '#3b4552', SKLO2 = '#2c343e';
  const STRECHA = '#4f545b', PORTAL = '#3a302b', ZAB = '#2f3134', ZADNI = '#ddd0c8';
  const EP = 4.0, E = 16.9;

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.4);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: '#55565a' });
  K.rimsa(G, P, E - 0.55, 0.55, 0.45, STUK);
  K.mansarda(G, 0.35, L - 0.1, 0.4, 17.0, E, 2.6, 1.5, 0.9, STRECHA, { presah: 0.1 });

  const RADY = [[5.1, 7.1], [9.0, 10.9], [12.7, 14.6]];
  for (const e of K.hrany(G, P)) {                                 // zadní stěny do svahu (okna jen nad terénem za domem)
    if (e.L < 2.5 || e.n[1] < -0.9 || e.sv === 'SV' || e.sv === 'JZ' || e.sv === 'V' || e.sv === 'J') continue;
    const [mx, my] = G.xy((e.A[0] + e.B[0]) / 2 + e.n[0] * 1.5, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.5), tz = K.vyska(mx, my) - G.z;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.5, 3.2], ...RADY].filter(([h0]) => h0 > tz + 0.8), sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí
  const A = [0, 0], B = [L, 0], OSY = [1.57, 3.6, 5.6, 7.6];
  K.box(G, 0.05, L - 0.05, -0.12, 0, 0.4, EP - 0.4, PORTAL);
  K.okna(G, A, B, { pozice: [1.6, 3.6, 7.0], pocet: 3, sirka: 1.6, rady: [[0.4, 2.9]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.13 });
  K.dvere(G, A, B, 5.2, 1.0, 2.9, { barva: '#6b4a32', ram: PORTAL, ramS: 0.1, od: 0.13 });
  K.box(G, 0.05, L - 0.05, -0.25, 0, EP - 0.4, EP, '#d8ccc0');    // pás nad parterem
  K.box(G, 0.05, L - 0.05, -0.35, 0, EP, EP + 0.3, STUK);
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.0, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.15, parapet: true, pricle: STUK });
  K.pasy(G, A, B, EP + 0.3, 15.3, 0.55, K.sv(ZED, 0.94));          // jemná bosáž
  for (const h of [8.1, 11.9]) K.box(G, 0.1, L - 0.1, -0.12, 0, h, h + 0.25, STUK);   // kordony
  K.box(G, 0.1, L - 0.1, -0.15, 0, 15.2, E - 0.55, K.sv(ZED, 1.04));                // vlys s festony (jen pás)
  // nadokenní frontony 2. patra: krajní segmentové, uprostřed trojúhelníkový přes dvě osy
  for (const u of [OSY[0], OSY[3]]) K.profil(G, [u - 0.85, 0], [u + 0.85, 0], [[0, 11.1], [1.7, 11.1], [1.45, 11.45], [0.85, 11.62], [0.25, 11.45]], 0.2, STUK, { od: 0 });
  K.profil(G, [OSY[1] - 0.8, 0], [OSY[2] + 0.8, 0], [[0, 11.1], [OSY[2] - OSY[1] + 1.6, 11.1], [(OSY[2] - OSY[1] + 1.6) / 2, 11.75]], 0.2, STUK, { od: 0 });
  // balkonky ve 2. patře na krajních osách
  for (const u of [OSY[0], OSY[3]]) {
    K.box(G, u - 1.05, u + 1.05, -0.75, 0, 8.25, 8.45, STUK);
    K.box(G, u - 1.05, u + 1.05, -0.75, -0.7, 9.35, 9.42, ZAB);
    K.box(G, u - 1.05, u + 1.05, -0.73, -0.7, 8.45, 9.35, K.mix(ZAB, ZED, 0.55));
  }
  // ===== volutový štít s nástavcem a oculem
  const E0 = E - 0.1, stit = [[2.3, E0], [6.8, E0], [6.85, E + 0.6], [6.3, E + 1.3], [6.3, E + 2.8], [6.55, E + 3.0], [5.7, E + 3.1], [5.7, E + 4.2]];
  for (let i = 1; i < 8; i++) { const k = i / 8; stit.push([5.7 - 2.3 * k, E + 4.2 + Math.sin(Math.PI * k) * 0.75]); }
  stit.push([3.4, E + 4.2], [3.4, E + 3.1], [2.55, E + 3.0], [2.8, E + 2.8], [2.8, E + 1.3], [2.25, E + 0.6]);
  K.profil(G, A, B, stit, 0.7, STUK, { od: -0.45 });
  K.okna(G, A, B, { pozice: [3.95, 5.15], pocet: 2, sirka: 0.72, rady: [[E + 0.35, E + 2.0]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, od: 0.27 });
  K.okna(G, A, B, { pozice: [4.55], pocet: 1, sirka: 0.55, rady: [[E + 3.4, E + 3.85]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, od: 0.27 });   // oculus
  K.box(G, 2.2, 6.9, -0.35, 0.25, E + 2.75, E + 3.05, STUK);       // římsa štítu
  K.box(G, 4.45, 4.65, 0.0, 0.2, E + 4.95, E + 5.3, '#8a8f93');     // makovice
  // boční vikýře s obloučkovým štítkem
  for (const u of [1.25, 7.85]) {
    K.box(G, u - 0.7, u + 0.7, 0.05, 1.6, E, E + 2.0, STUK, { top: STRECHA });
    K.profil(G, [u - 0.7, 0.05], [u + 0.7, 0.05], [[0, E + 2.0], [1.4, E + 2.0], ...Array.from({ length: 7 }, (_, i) => { const k = (i + 1) / 8; return [1.4 * (1 - k), E + 2.0 + Math.sin(Math.PI * k) * 0.55]; })], 0.2, STUK, { od: -0.05 });
    K.okna(G, [u - 0.7, 0.05], [u + 0.7, 0.05], { pocet: 1, sirka: 0.7, rady: [[E + 0.3, E + 1.6]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, od: 0.03 });
  }
  K.box(G, 7.6, 8.2, 9.0, 9.6, E + 1.5, E + 4.6, ZADNI, { top: '#4e4a45' });   // komín
}
