// Zámecký vrch 513, dům Telegraf: malý volně stojící dům pod ulicí mezi vilou Livia (1161) a čp. 2140.
// Vybledlá žlutookrová fasáda s popínavými šlahouny, přízemí + patro, tmavší pás s kordony mezi patry (bez nápisu), strmá sedlová
// střecha z malinově červených šablon s pásovým vikýřem a dvěma malými, holý štít k JZ, cihlový komín.
// Podle fotek z Commons (01 průčelí čelně, 08/03 štít a nároží, 07 nároží k čp. 2140), ortofota a laseru DMP 1G (hřeben ~13,3 m
// nad dvorkem). Zadní (SZ) a SV strana jsou odhad. Rámec G: s podél průčelí od J nároží k V, t dovnitř (k SZ), h nad dvorkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const O = [1339.8 - OX, 1188.1 - OY], ANG = Math.atan2(1196.1 - 1188.1, 1348.4 - 1339.8);
  const Z0 = 20.1, G = K.ramec(O[0], O[1], Z0, ANG), DNO = Math.min(M.b - Z0, -4), L = 11.75, D = 10.25;
  const ZED = '#dcc298', STIT = '#d2bca0', PAS = '#c3a684', SOKL = '#b3a48e', SKLO = '#495866', RAM = '#e4e0d6', STR = '#a04448', STR2 = '#8c3a3e', DREVO = '#7a3b30', KOM = '#a8705a', VRBA = '#927a60';
  const E = 7.9, V = 5.5;
  const P = [[0, 0], [L, 0], [L, D], [0, D]];
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: false });
  K.quad('X', G, [-0.02, 0, 0.5], [-0.02, D, 0.5], [-0.02, D, E], [-0.02, 0, E], STIT);
  K.sedlo(G, 0, L, 0, D, E, V, STR, { presah: 0.3, stit: STIT });
  K.box(G, 0.02, L - 0.02, -0.04, 0, 4.25, 5.05, PAS);
  for (const h of [4.05, 5.05]) K.rimsa(G, P, h, 0.18, 0.14, RAM);
  K.box(G, -0.2, L + 0.2, -0.45, -0.28, E - 0.45, E - 0.28, '#5b5a58');             // žlab
  const o = { sklo: SKLO, ram: RAM, ramS: 0.08, pricle: RAM, parapet: false };
  // průčelí: 5 os, dveře uprostřed
  const OSY = [1.65, 3.9, 6.05, 8.2, 10.25];
  K.okna(G, P[0], P[1], { ...o, pozice: OSY, pocet: 5, sirka: 1.15, rady: [[5.35, 7.15]] });
  K.okna(G, P[0], P[1], { ...o, pozice: OSY, pocet: 5, sirka: 1.15, rady: [[1.55, 3.55]], vynech: [2] });
  K.dvere(G, P[0], P[1], 6.05, 1.15, 3.4, { h0: 0.4, barva: DREVO, ram: '#8c5a48', ramS: 0.12 });
  K.box(G, 5.3, 6.8, -0.9, 0, -0.3, 0.4, SOKL);
  // popínavé šlahouny (náznak)
  for (let i = 0; i < 26; i++) {
    const u = 0.4 + K.hash(i, 1) * (L - 0.8), h0 = 0.5 + K.hash(i, 2) * 4.5, h1 = Math.min(E - 0.4, h0 + 1.2 + K.hash(i, 3) * 2.4), du = (K.hash(i, 4) - 0.5) * 1.2;
    K.quad('X', G, [u, -0.05, h0], [u + 0.09, -0.05, h0], [u + 0.09 + du, -0.05, h1], [u + du, -0.05, h1], VRBA);
  }
  // JZ štít: tři osy v patře (prostřední zazděná), okno a okénko v podkroví, dole dvě okna
  const A = P[3], B = P[0];
  K.okna(G, A, B, { ...o, pozice: [1.7, 7.4], pocet: 2, sirka: 1.05, rady: [[5.3, 7.2], [1.6, 3.2]] });
  K.box(G, -0.05, -0.02, D - 5.1, D - 4.1, 5.3, 7.2, '#c4a581');
  K.okna(G, A, B, { ...o, pocet: 1, sirka: 0.95, rady: [[8.8, 10.3]] });
  K.okna(G, A, B, { ...o, pocet: 1, sirka: 0.5, rady: [[11.4, 12.2]], ram: null });
  // SV štít a zadní strana (odhad)
  K.okna(G, P[1], P[2], { ...o, pozice: [2.8, 7.4], pocet: 2, sirka: 1.0, rady: [[1.6, 3.3], [5.35, 7.1]] });
  K.okna(G, P[1], P[2], { ...o, pocet: 1, sirka: 0.9, rady: [[8.8, 10.2]] });
  K.okna(G, P[2], P[3], { ...o, pocet: 4, okraj: 1.2, sirka: 1.05, rady: [[1.6, 3.4], [5.35, 7.1]] });
  // vikýře k průčelí: pásový s nízkou pultovou stříškou a dva malé
  const sk = V / (D / 2), vik = (u, w, h0, v, n) => {
    const t0 = h0 / sk, t1 = (h0 + v + 0.55) / sk;
    K.box(G, u - w / 2, u + w / 2, t0, t1, E + h0 - 0.1, E + h0 + v, STR2);
    K.quad('R', G, [u - w / 2 - 0.25, t0 - 0.35, E + h0 + v], [u + w / 2 + 0.25, t0 - 0.35, E + h0 + v], [u + w / 2 + 0.15, t1 + 0.1, E + h0 + v + 0.62], [u - w / 2 - 0.15, t1 + 0.1, E + h0 + v + 0.62], STR);
    for (const s of [-1, 1]) K.tri('X', G, [u + s * w / 2, t0, E + h0 + v], [u + s * w / 2, t1, E + h0 + v], [u + s * w / 2, t1, E + h0 + v + 0.6], STR2);
    K.okna(G, [u - w / 2, t0], [u + w / 2, t0], { pocet: n, okraj: 0.12, sirka: (w - 0.3) / n - 0.1, rady: [[E + h0 + 0.2, E + h0 + v - 0.12]], sklo: '#6f7f8a', ram: null, pricle: n > 1 ? STR2 : RAM, parapet: false });
  };
  vik(6.05, 3.5, 0.7, 1.35, 3); vik(2.75, 0.75, 1.3, 0.85, 1); vik(9.0, 0.75, 1.3, 0.85, 1);
  K.box(G, 5.0, 5.6, 5.4, 6.0, E + 4.0, E + 6.6, KOM, { top: '#5b4a42' });
  K.quad('X', G, [6.2, 3.85, E + 3.85 * sk + 0.12], [6.9, 3.85, E + 3.85 * sk + 0.12], [6.9, 4.4, E + 4.4 * sk + 0.12], [6.2, 4.4, E + 4.4 * sk + 0.12], '#a9bcc4');   // světlík
}
