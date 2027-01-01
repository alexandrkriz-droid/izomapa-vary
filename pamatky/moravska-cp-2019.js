// Moravská 2019, dům Tosca (70. léta): obloukové nároží k náměstí u kostela. Mezi betonovými sloupy pět svislých bronzově hnědých
// prosklených arkýřů se zkosenými boky přes pět pater (nahoře přesahují nad atiku), zapuštěný parter s kavárnou, betonový pás nad ním.
// Plochá bílá střecha s šedým pruhem u atiky a čtyřmi tmavými světlíky, hladké světlé boční a zadní zdi. Podle fotek Commons
// 01–04, 194–198 (celé průčelí), 184 shora, ortofota a laseru (střecha ~410 m n. m.). Rámec: osy světa, h nad nejnižším chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];   // světové (json) -> místní
  const Z = [[1563.9, 920.05], [1564.33, 921.03], [1570.9, 924.6], [1574.3, 925.75], [1578.45, 926.85], [1583.57, 927.4]].map((p) => w(...p));
  const z0 = Math.min(...Z.map(([x, y]) => K.vyska(x - 0.6, y + 1.4))), G = K.ramec(0, 0, z0, 0), DNO = M.b - z0 - 0.3;
  const BRONZ = '#4f443b', BRONZ2 = '#3e3631', SKLO = '#b09a86', SKLO2 = '#6b5d55', BETON = '#aba79e', STENA = '#d6d1c6', STRECHA = '#dcdcd8', SEDA = '#8d8f90', VYKL = '#3d3833';
  const E = 26.3, EP = 5.4;
  const P0 = K.zjednodus(K.ccw(M.budovy[0].p), 0.3);
  const ven = K.odsad(P0, -0.9);                                      // parter zapuštěný za sloupy
  K.hranol(G, ven, DNO, EP, VYKL, { vicko: false });
  // body oblouku průčelí: pět stejných dílů po délce lomené čáry (od JZ k SV)
  const cara = Z.slice(1), dl = cara.slice(1).map((q, i) => Math.hypot(q[0] - cara[i][0], q[1] - cara[i][1])), LC = dl.reduce((a, b) => a + b, 0);
  const bod = (u) => { let i = 0; while (i < dl.length - 1 && u > dl[i]) { u -= dl[i]; i++; } const k = u / dl[i]; return [cara[i][0] + (cara[i + 1][0] - cara[i][0]) * k, cara[i][1] + (cara[i + 1][1] - cara[i][1]) * k]; };
  const N = 5, Q = Array.from({ length: N + 1 }, (_, i) => bod(LC * i / N));
  // hmota: stěny bez průčelí od země, průčelí od betonového pásu
  for (const e of K.hrany(G, P0)) K.quad('X', G, [...e.A, e.n[1] > 0.55 && e.n[0] < 0.5 ? EP - 1.3 : DNO], [...e.B, e.n[1] > 0.55 && e.n[0] < 0.5 ? EP - 1.3 : DNO], [...e.B, E], [...e.A, E], e.n[1] > 0.55 && e.n[0] < 0.5 ? BETON : STENA);
  K.deska(G, P0, EP - 1.3, '#6f6b64'); K.deska(G, P0, E, STRECHA, { buf: 'R' });
  K.rimsa(G, P0, E - 0.15, 0.55, 0.05, '#c9c7c0');
  for (let i = 0; i < N; i++) {
    const a = Q[i], b = Q[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), R = G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]));   // vnějšek = +t (SZ)
    // parter: výklad, pás, schod
    K.okna(R, [L - 0.3, -0.75], [0.3, -0.75], { pocet: 2, sirka: L * 0.38, okraj: 0.15, rady: [[0.5, 3.6]], sklo: '#8a7458', ram: BRONZ, ramS: 0.1, parapet: false, sviti: 1 });
    const poly = (v, k) => [[L - k, 0], [L * 0.72, v], [L * 0.28, v], [k, 0]];
    K.hranol(R, K.ccw(poly(0.75, 0.4)), EP - 1.2, EP + 0.2, BETON, { vicko: false });
    const AR = poly(1.25, 0.42);
    K.hranol(R, K.ccw(AR), EP + 0.1, E + 0.5, BRONZ, { vicko: false });
    const ho = [[L - 0.6, 0.4], [L * 0.68, 0.7], [L * 0.32, 0.7], [0.6, 0.4]], dz = [[L - 0.6, -0.9], [0.6, -0.9]];
    for (let k = 0; k < 3; k++) K.quad('X', R, [...AR[k], E + 0.5], [...AR[k + 1], E + 0.5], [...ho[k + 1], E + 1.3], [...ho[k], E + 1.3], BRONZ2);   // zkosený vršek arkýře
    K.hranol(R, K.ccw([...ho, dz[1], dz[0]]), E, E + 1.3, BRONZ2, { vicko: SEDA });
    K.quad('X', R, [...AR[0], EP + 0.1], [...AR[1], EP + 0.1], [...AR[2], EP + 0.1], [...AR[3], EP + 0.1], BRONZ2);
    const fl = 4.18;
    for (let f = 0; f < 5; f++) {
      const h = EP + 0.15 + f * fl;
      for (let k = 0; k < 3; k++) {
        const A = AR[k], B = AR[k + 1], l = Math.hypot(B[0] - A[0], B[1] - A[1]);
        K.okna(R, A, B, { pocet: k === 1 ? 2 : 1, okraj: 0.1, sirka: k === 1 ? l * 0.44 : l * 0.78, rady: [[h + 1.55, h + fl - 0.25]], sklo: (f + i + k) % 3 ? SKLO : SKLO2, ram: null, parapet: false, sviti: 0.35 });
        K.pasy(R, A, B, h + 1.2, h + 1.5, 0.15, BRONZ2);
      }
    }
  }
  for (const q of Q) {                                                // betonové sloupy
    const S = G.sub(q[0], q[1], -0.6 + 0.9);
    K.box(S, -0.33, 0.33, -0.7, 0.55, DNO, E + 0.55, BETON);
  }
  // střecha: šedý pruh za atikou, čtyři světlíky, drobná technika
  const vnitr = Q.map(([x, y]) => [x + 1.0, y - 3.2]);
  for (let i = 0; i < N; i++) K.quad('R', G, [...Q[i], E + 0.05], [...Q[i + 1], E + 0.05], [...vnitr[i + 1], E + 0.5], [...vnitr[i], E + 0.5], SEDA);
  const sv = w(1577.3, 910.9), R = G.sub(sv[0], sv[1], 0.35);
  for (let i = 0; i < 4; i++) { const s = -4.2 + i * 2.8; K.box(R, s - 0.85, s + 0.85, -3.6, 3.6, E, E + 0.5, '#c9c9c5'); K.sedlo(R, s - 0.8, s + 0.8, -3.5, 3.5, E + 0.5, 0.5, '#3d444c', { osa: 't', valba: [0.3, 0.3], presah: 0, tasky: false }); }
  const t = w(1579, 901.5); K.box(G.sub(t[0], t[1], 0.43), -1.6, 1.6, -1.2, 1.2, E, E + 1.8, STENA, { top: SEDA });
  for (const e of K.hrany(G, P0)) if (e.L > 5 && e.n[1] < -0.5) K.okna(G, e.A, e.B, { rozestup: 2.8, sirka: 1.6, rady: [[7, 8.6], [11.2, 12.8], [15.4, 17], [19.6, 21.2], [23.4, 25]], sklo: '#4b5560', ram: BRONZ, ramS: 0.1, parapet: false });
}
