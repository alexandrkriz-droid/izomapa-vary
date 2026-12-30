// Zadní trakt hotelu Sadová 2026 (budova bez adresy) ve svahu pod Zámeckým vrchem: tři rovnoběžné podélné díly kolmo na ulici.
// Severní díl s tmavě hnědou plochou střechou a dlouhým světlým světlíkem, střední úzký hřeben se šedým plechem a zelenými konci,
// jižní díl s hnědočervenou pultovou střechou a druhým světlíkem; z JV krytá chodba k zahradě.
// Podle ortofota (členění a barvy střech) a laseru DMP 1G (střechy ~407–408,5 m n. m., jižní díl klesá k ~406). Fotka není,
// stěny a okna jsou odhad. Rámec i nula jsou stejné jako u modelu sadova-cp-2026 (h nad chodníkem před hotelem), aby střechy navázaly.
export default function (M, K) {
  const p = [1192.73 - (M.data.ram.x - M.ram.x), 1369.56 - (M.data.ram.y - M.ram.y)], AN = -2.20289;
  const zs = K.vyska(...K.svet.sub(p[0], p[1], AN).xy(64.2, -1.5)) + 1.3 - M.g, G = K.svet.sub(p[0], p[1], AN, zs), DNO = Math.min(K.dno - zs, -1);
  const STEN = '#cfcabf', SOKL = '#9d988e', SKLO = '#36424e', HNEDA = '#5b4d48', CERV = '#7a4f47', SEDA = '#666a70', ZEL = '#7da696', SVET = '#b9c0c4';
  // zdi podle půdorysu (bez chodby)
  const P = [[67.4, 19.3], [70.5, 19.3], [70.5, 24.0], [86.1, 24.0], [86.1, 19.4], [90.0, 19.4], [89.6, 41.4], [67.6, 41.4]];
  const zdi = (a, b, h) => K.hranol(G, [[a, 24.05], [b, 24.05], [b, 41.4], [a, 41.4]], 20, h, STEN, { vicko: false });
  K.hranol(G, P, DNO, 4.6, SOKL, { vicko: false }); K.hranol(G, P, 4.6, 22.4, STEN, { vicko: '#6a5a54' });
  zdi(67.5, 75.4, 23.8); zdi(75.4, 79.9, 24.4);
  // severní díl: plochá střecha s atikou a světlíkem
  K.box(G, 67.4, 75.4, 19.3, 41.5, 23.3, 23.9, '#8a817a', { top: HNEDA, dno: true });
  K.box(G, 68.2, 71.0, 22.8, 37.6, 23.9, 24.5, '#9aa1a6', { top: SVET });
  for (let t = 24.2; t < 37; t += 1.5) K.box(G, 68.2, 71.0, t - 0.05, t + 0.05, 24.5, 24.56, '#8d959b');
  // střední hřeben: šedý plech, zelené konce
  const sed = (t0, t1, c) => K.sedlo(G, 75.4, 79.9, t0, t1, 24.4, 1.1, c, { osa: 't', presah: 0, stit: STEN });
  sed(18.4, 22.2, ZEL); sed(22.2, 37.2, SEDA); sed(37.2, 41.6, ZEL);
  K.box(G, 75.4, 79.9, 18.4, 41.6, 23.2, 24.4, '#8f9294');
  // jižní díl: pultová střecha ke dvoru se světlíkem
  const hj = (s) => 24.4 - (s - 79.9) * 0.2;
  K.quad('R', G, [79.9, 19.2, hj(79.9)], [90.3, 19.2, hj(90.3)], [90.0, 41.6, hj(90.3)], [79.9, 41.6, hj(79.9)], CERV);
  for (const [a, b] of [[[90.0, 19.4], [89.6, 41.4]]]) K.profil(G, a, b, [[0, 21], [22, 21], [22, hj(90)], [0, hj(90)]], 0.04, STEN);
  K.profil(G, [79.9, 19.35], [90.0, 19.35], [[0, 21], [10.1, 21], [10.1, hj(90)], [0, hj(79.9)]], 0.04, STEN);
  K.profil(G, [89.7, 41.4], [79.9, 41.4], [[0, 21], [9.8, 21], [9.8, hj(79.9)], [0, hj(89.7)]], 0.04, STEN);
  for (let t = 20.6; t < 41; t += 1.6) K.quad('R', G, [79.9, t, hj(79.9) + 0.05], [90.1, t, hj(90.1) + 0.05], [90.1, t + 0.12, hj(90.1) + 0.05], [79.9, t + 0.12, hj(79.9) + 0.05], K.sv(CERV, 0.88));
  K.quad('R', G, [85.0, 22.9, hj(85) + 0.3], [89.0, 22.9, hj(89) + 0.3], [89.0, 37.4, hj(89) + 0.3], [85.0, 37.4, hj(85) + 0.3], SVET);
  for (const [a, b] of [[[85, 22.9], [89, 22.9]], [[89, 37.4], [85, 37.4]]]) K.profil(G, a, b, a[0] < b[0] ? [[0, hj(85) - 0.1], [4, hj(89) - 0.1], [4, hj(89) + 0.3], [0, hj(85) + 0.3]] : [[0, hj(89) - 0.1], [4, hj(85) - 0.1], [4, hj(85) + 0.3], [0, hj(89) + 0.3]], 0.03, '#9aa1a6');
  K.box(G, 88.97, 89.03, 22.9, 37.4, hj(89) - 0.1, hj(89) + 0.3, '#9aa1a6');
  for (let t = 24.4; t < 37; t += 1.5) K.quad('R', G, [85, t, hj(85) + 0.34], [89, t, hj(89) + 0.34], [89, t + 0.12, hj(89) + 0.34], [85, t + 0.12, hj(85) + 0.34], '#8d959b');
  // okna: JZ strana do dvora (z mapy vidět) v pásech mezi pilíři, ostatní strany jednoduše
  const RZ = [[5.6, 7.6], [9.2, 11.2], [12.8, 14.8], [16.4, 18.4], [19.6, 21.4]], A = [90.0, 19.4], B = [89.6, 41.4];
  K.okna(G, A, B, { pocet: 6, sirka: 2.5, okraj: 0.8, rady: RZ, sklo: SKLO, ram: '#a8a399', ramS: 0.1, parapet: false, pricle: '#a8a399' });
  K.pilastry(G, A, B, [0.25, 4.0, 7.65, 11.3, 14.95, 18.6, 21.75].map((u) => Math.min(21.7, u - (u > 1 && u < 21 ? 0.3 : 0))), 0.45, 0.22, DNO, 21.9, '#dbd6cb');
  for (const h of [8.2, 11.8, 15.4, 18.8]) K.box(G.sub(90.0, 19.4, Math.atan2(22, -0.4)), 0, 22, -0.1, 0, h, h + 0.3, '#dbd6cb');
  K.okna(G, [67.5, 41.4], [67.4, 19.3], { pocet: 6, sirka: 1.8, rady: RZ, sklo: SKLO, ram: null, parapet: false });
  K.okna(G, [89.6, 41.4], [80.6, 41.4], { pocet: 3, sirka: 1.8, rady: RZ.slice(2), sklo: SKLO, ram: null, parapet: false });
  // krytá chodba na JV konci: ve skutečnosti ústí do svahu v úrovni střechy, v mapě (nižší terén) jen nízký přístavek
  const zt = Math.max(K.vyskaF(G, 78.4, 42), K.vyskaF(G, 78.4, 50.5));
  K.box(G, 76.6, 80.3, 41.3, 50.8, DNO, zt + 2.9, STEN);
  K.sedlo(G, 76.6, 80.3, 41.3, 50.8, zt + 2.9, 0.7, ZEL, { osa: 't', presah: 0.15, stit: STEN });
  K.okna(G, [80.3, 41.3], [80.3, 50.8], { pocet: 3, sirka: 1.8, rady: [[zt + 1.2, zt + 2.3]], sklo: SKLO, ram: null, parapet: false });
}
