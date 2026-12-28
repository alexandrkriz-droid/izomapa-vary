// Dům Mariánskolázeňská 448/13: bílý hladký dům, přízemí s restaurací a 5 pater, francouzské balkony na krajních osách.
// Do ulice obloukově vypnutá střecha z oranžové tašky se 4 trojúhelníkovými vikýři, po stranách velké holé štítové zdi
// s obloukovou horní hranou (vyčnívají nad 304 i 467), vzadu vpravo oddělený blok zadního křídla.
// Podle fotek z Commons (171 a 133 štít od východu, 170 a 050 průčelí v ostrém úhlu), ortofota a laseru DMP 1G (vršek 25 m).
// Rámec G: s podél průčelí od domu 304 k domu 467, t dovnitř bloku, h nad ulicí před domem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, Z = 3.0 - M.g;
  const a = [1322.59 - OX, 602.52 - OY], b = [1338.57 - OX, 598.92 - OY], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const G = K.svet.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]), Z), DNO = K.dno - Z;
  const ZED = '#e6e4dd', STIT = '#d9d6cd', RAMEC = '#cdcac2', SKLO = '#414b56', RAM = '#f5f3ee', TASKA = '#ab6444', HNEDA = '#7d5a4a', SEDA = '#8a8d8f', ZAB = '#4a4d50', LEM = '#55585b';
  const E = 19.8, D1 = 11.2, A = [0, 0], B = [L, 0], x0 = (t) => 0.106 * t, x1 = (t) => L;      // boční zdi půdorysu
  const OBL = [[0, E], [0.9, E + 1.05], [1.9, E + 2.1], [3.1, E + 3.1], [4.5, E + 4.0], [6.0, E + 4.7], [7.6, E + 5.0], [9.4, E + 4.95], [D1, E + 4.55]];   // [t, h]

  const P = K.pudorys(0, G).filter(([s, t]) => t > -0.1);               // průčelí narovnané (v datech lom 0,3 m)
  K.hranol(G, P, DNO, E, STIT, { vicko: SEDA, vickoBuf: 'R' });
  // střecha a štíty hlavního traktu
  for (let i = 0; i + 1 < OBL.length; i++) {
    const [t0, h0] = OBL[i], [t1, h1] = OBL[i + 1], c = i < 5 ? TASKA : i < 7 ? HNEDA : SEDA;
    K.quad('R', G, [x0(t0) - 0.1, t0, h0], [x1(t0) + 0.1, t0, h0], [x1(t1) + 0.1, t1, h1], [x0(t1) - 0.1, t1, h1], c, i < 5 ? [1, G.P(0, 0, E + 5)[1], G.P(0, 0, E)[1], 0] : undefined);
    for (const [x, k] of [[x0, -1], [x1, 1]]) {
      K.quad('X', G, [x(t0), t0, E], [x(t1), t1, E], [x(t1), t1, h1], [x(t0), t0, h0], STIT);
      K.quad('X', G, [x(t0) + k * 0.12, t0, h0 - 0.3], [x(t1) + k * 0.12, t1, h1 - 0.3], [x(t1) + k * 0.12, t1, h1 + 0.1], [x(t0) + k * 0.12, t0, h0 + 0.1], LEM);   // plechový lem oblouku
    }
  }
  K.quad('X', G, [L, D1, E], [x0(D1), D1, E], [x0(D1), D1, OBL[8][1]], [L, D1, OBL[8][1]], STIT);
  K.quad('R', G, [-0.1, -0.45, E - 0.35], [L + 0.1, -0.45, E - 0.35], [L + 0.1, 0, E + 0.02], [-0.1, 0, E + 0.02], TASKA);
  // zadní křídlo vpravo, oddělené zářezem
  K.box(G, 9.8, L - 0.1, 12.6, 16.6, E, E + 4.6, STIT, { top: SEDA });
  K.box(G, 9.75, L + 0.02, 12.5, 16.7, E + 4.5, E + 4.75, LEM, { top: SEDA });
  K.box(G, 9.8, L - 1.6, D1, 12.6, E, E + 3.6, K.sv(STIT, 0.92), { top: SEDA });
  // světlíky a komín
  for (const [s, t] of [[3.2, 7.2], [3.2, 9.2]]) K.box(G, s, s + 1.3, t, t + 1.1, E + 4.7, E + 5.25, '#c9cccb', { top: '#a7bac4' });
  K.box(G, 6.6, 7.5, 8.2, 8.9, E + 4.8, E + 6.1, STIT);
  // 4 trojúhelníkové vikýře
  for (const k of [0.14, 0.38, 0.62, 0.86]) {
    const s = k * L, h = E + 1.35;
    K.profil(G, [s - 0.85, 1.0], [s + 0.85, 1.0], [[0, h], [1.7, h], [0.85, h + 1.1]], 0.1, '#6a4a3a');
    K.profil(G, [s - 0.5, 0.9], [s + 0.5, 0.9], [[0, h + 0.12], [1.0, h + 0.12], [0.5, h + 0.8]], 0.03, SKLO);
    K.sedlo(G, s - 0.9, s + 0.9, 0.95, 3.6, h, 1.15, TASKA, { osa: 't', presah: 0.08, stit: false });
  }

  // průčelí
  K.quad('X', G, [0, -0.03, 0.4], [L, -0.03, 0.4], [L, -0.03, E], [0, -0.03, E], ZED);
  K.box(G, 0, L, -0.1, 0, DNO, 0.7, '#a9a398');
  K.box(G, 0, L, -0.16, 0, 4.0, 4.25, RAMEC); K.box(G, 0, L, -0.45, 0, E - 0.4, E - 0.05, ZED, { top: LEM });
  const OSY = [1.5, 4.2, 6.85, 9.5, 12.15, 14.85], RADY = [0, 1, 2, 3, 4].map((i) => 4.75 + i * 3.02);
  K.okna(G, A, B, { pozice: [2.0, 5.2, 11.2, 14.4], pocet: 4, sirka: 2.4, rady: [[1.05, 3.4]], sklo: '#323b44', ram: '#6b4a38', ramS: 0.14, parapet: false, sviti: 0.8, od: 0.06 });
  K.dvere(G, A, B, 8.2, 1.4, 3.3, { h0: 0.7, barva: '#4a3a30', ram: RAMEC, ramS: 0.16, od: 0.06 });
  K.okna(G, A, B, { pozice: OSY.slice(1, 5), pocet: 4, sirka: 1.15, rady: RADY.map((h) => [h + 0.35, h + 2.1]), sklo: SKLO, ram: RAMEC, ramS: 0.14, pricle: RAM, parapet: true, sviti: 0.3, od: 0.05 });
  K.okna(G, A, B, { pozice: [OSY[0], OSY[5]], pocet: 2, sirka: 1.15, rady: RADY.map((h) => [h - 0.1, h + 2.1]), sklo: SKLO, ram: RAMEC, ramS: 0.14, pricle: RAM, parapet: false, sviti: 0.3, od: 0.05 });
  for (const h of RADY) for (const u of [OSY[0], OSY[5]]) {                              // francouzské balkony
    K.box(G, u - 0.85, u + 0.85, -0.5, 0, h - 0.25, h - 0.1, RAMEC);
    K.box(G, u - 0.85, u + 0.85, -0.52, -0.46, h + 0.72, h + 0.8, ZAB);
    for (let x = u - 0.8; x <= u + 0.81; x += 0.2) K.box(G, x - 0.025, x + 0.025, -0.52, -0.47, h - 0.1, h + 0.75, ZAB);
    for (const x of [u - 0.85, u + 0.8]) K.box(G, x, x + 0.05, -0.5, 0, h + 0.7, h + 0.8, ZAB);
  }
  K.box(G, L - 0.16, L - 0.02, -0.2, 0, 0.8, E - 0.3, LEM);                              // svod

  for (const e of K.hrany(G, P)) if (e.n[1] > 0.5 && e.L > 3) K.okna(G, e.A, e.B, { rozestup: 2.8, sirka: 1.1, rady: RADY.slice(1).map((h) => [h + 0.35, h + 2.0]), sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false });   // dvůr (odhad)
}
