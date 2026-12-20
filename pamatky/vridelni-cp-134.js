// Dům Vřídelní 134, novorenesanční řadový dům mezi domem Sachs čp. 133 (S, mezi nimi úzký ustoupený pás) a žlutým domem
// čp. 135 (J). Béžová omítka se štukovým dekorem, hnědá okna. Parter s restaurací pod tmavou markýzou, 3 patra po 4 osách
// sdružených oken: ve 2. patře okna s nadokenními frontony a v krajních osách kované balkony, ve 3. patře okna s římsami,
// hlavní římsa s konzolami, břidlicová střecha se 4 vikýři s trojúhelníkovými štítky a sdruženými okny.
// Model podle fotek z Commons (02 čelně z lávky vedle Sachse: osy a výšky odměřeny vůči němu; 01 a 03 šikmo), ortofota
// (tmavá střecha s řadou vikýřů při ulici) a laseru DMP 1G (medián 20,4, p90 22,1 m). Zadní strana je odhad.
// Rámec G: s podél ulice od S rohu (Sachs) k J (čp. 135), t od uliční čáry dovnitř bloku (k V), h nad M.g.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const A0 = [1585.99, 1102.72], B0 = [1592.18, 1088.71];
  const O = w(...A0), G = K.svet.sub(O[0], O[1], Math.atan2(B0[1] - A0[1], B0[0] - A0[0]));
  const L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));

  const ZED = '#d8c6a6', STUK = '#ebdfc6', SOKL = '#8f877a', SKLO = '#3c4450', RAM = '#6b4630', ZAB = '#2b2d30';
  const BRID = '#4c535c', MARKYZA = '#3f3936';
  const E = 19.0, D = 13.0;

  // ===== hmota
  K.hranol(G, P, K.dno, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: BRID });
  K.rimsa(G, P, E - 0.5, 0.5, 0.45, STUK);
  K.rimsa(G, P, 5.4, 0.35, 0.15, STUK);
  K.sedlo(G, 0, L, 0, D, E, 3.9, BRID, { presah: 0.3, stit: ZED });

  // zadní volné stěny (odhad)
  const RADY = [[6.1, 8.3], [10.7, 12.9], [15.2, 17.3]];
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || (Math.abs(e.A[1]) < 0.3 && Math.abs(e.B[1]) < 0.3)) continue;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.6, 3.6], ...RADY], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí (vnějšek vpravo = −t)
  const F0 = [0, 0], F1 = [L, 0], OSY = [1.9, 5.8, 9.7, 13.6];
  const POZ = OSY.flatMap((s) => [s - 0.55, s + 0.55]);
  // parter: restaurace s výlohami, tmavá markýza přes celou šíři
  K.okna(G, F0, F1, { pozice: [1.9, 5.8, 9.7, 13.6], pocet: 4, sirka: 2.8, rady: [[0.4, 4.0]], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false, sviti: 0.8 });
  K.quad('X', G, [0.2, -0.05, 4.6], [L - 0.2, -0.05, 4.6], [L - 0.2, -2.6, 3.7], [0.2, -2.6, 3.7], MARKYZA);
  K.quad('X', G, [0.2, -2.6, 3.7], [L - 0.2, -2.6, 3.7], [L - 0.2, -2.6, 3.35], [0.2, -2.6, 3.35], K.sv(MARKYZA, 0.8));
  // patra: sdružená okna s hnědými rámy a světlými šambránami
  K.okna(G, F0, F1, { pozice: POZ, pocet: POZ.length, sirka: 0.85, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.12, parapet: true, pricle: RAM });
  for (const s of OSY) {
    K.box(G, s - 1.25, s + 1.25, -0.22, 0, 8.55, 8.8, STUK);                                     // římsa nad 1. patrem
    K.profil(G, [s - 1.3, 0], [s + 1.3, 0], [[0, 13.15], [2.6, 13.15], [1.3, 13.75]], 0.25, STUK, { od: -0.05 });   // fronton
    K.box(G, s - 1.25, s + 1.25, -0.2, 0, 17.5, 17.75, STUK);
  }
  K.box(G, 0, L, -0.12, 0, 14.5, 14.7, STUK);
  for (let s = 0.5; s < L - 0.2; s += 0.9) K.box(G, s - 0.09, s + 0.09, -0.35, 0, E - 1.0, E - 0.5, STUK);
  // kované balkony v krajních osách (2. patro)
  for (const s of [OSY[0], OSY[3]]) {
    const a = s - 1.3, b = s + 1.3, h = 10.55;
    K.box(G, a, b, -0.75, 0, h - 0.25, h, STUK);
    K.box(G, a, b, -0.77, -0.72, h + 0.9, h + 0.97, ZAB);
    for (let u = a + 0.05; u < b; u += 0.2) K.box(G, u - 0.015, u + 0.015, -0.76, -0.73, h, h + 0.92, ZAB);
    for (const [p, q] of [[a, a + 0.05], [b - 0.05, b]]) K.box(G, p, q, -0.77, 0, h, h + 0.97, ZAB);
  }
  // ===== vikýře se štítky a sdruženými okny
  for (const s of OSY) {
    const W = 2.2, Gv = G.sub(s, 0.35, Math.PI);
    K.box(Gv, -W / 2, W / 2, -1.6, 0, E + 0.3, E + 2.4, STUK);
    K.okna(Gv, [W / 2, 0], [-W / 2, 0], { pozice: [W / 2 - 0.5, W / 2 + 0.5], pocet: 2, sirka: 0.7, rady: [[E + 0.8, E + 2.15]], sklo: SKLO, ram: RAM, ramS: 0.08, parapet: false });
    K.profil(Gv, [W / 2 + 0.1, 0], [-W / 2 - 0.1, 0], [[0, E + 2.4], [W + 0.2, E + 2.4], [W / 2 + 0.1, E + 3.3]], 0.25, STUK, { od: -0.2 });
    K.sedlo(Gv, -W / 2, W / 2, -2.2, 0.05, E + 2.4, 0.85, BRID, { osa: 't', presah: 0.12, stit: false });
  }
  // komíny
  K.box(G, 4.0, 4.6, 7.0, 7.6, E + 2.5, E + 5.0, '#c9bfae', { top: '#4e4a45' });
  K.box(G, 11.0, 11.6, 7.0, 7.6, E + 2.5, E + 5.0, '#c9bfae', { top: '#4e4a45' });
}
