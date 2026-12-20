// Dům Sachs (Vřídelní 133/49), široký novorenesanční nájemní dům mezi domem Püchner čp. 132 (SZ) a domem čp. 134 (JV).
// Světle krémová, mírně narůžovělá omítka se štukovým dekorem, okrový parter s obloukovými otvory obchodů. Průčelí k řece má
// 7 oken v 5 osách (krajní osy po dvou oknech), 3 patra: v 1. patře balkonky s kuželkovým zábradlím, ve 2. patře okna
// s trojúhelníkovými frontony a balkonky, ve 3. patře hladká okna, hlavní římsa s konzolami, atika a nad ní 5 kamenných
// štítových vikýřů s okny. Střecha skoro plochá, šedá (ortofoto, laser 20,1 / 20,3 m).
// K domu patří i úzký pás 0bb98350 (1,7 m) u souseda čp. 134: mírně ustoupená stěna ve stejné barvě (foto 06).
// Model podle fotek z Commons (01–05 čelně z lávky, 06 a 07 šikmo od jihu), ortofota a laseru DMP 1G. Zadní strana je odhad.
// Rámec G: s podél ulice od SZ rohu (Püchner) k JV, t od uliční čáry dovnitř bloku (k V), h nad M.g.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const A0 = [1576.47, 1121.1], B0 = [1585.34, 1104.24];
  const O = w(...A0), G = K.svet.sub(O[0], O[1], Math.atan2(B0[1] - A0[1], B0[0] - A0[0]));
  const L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
  // spojený půdorys 4467cfae + úzký pás 0bb98350
  const RING = [[1593.28, 1116.75], [1595.1, 1117.58], [1595.26, 1118.43], [1593.79, 1121.19], [1593.0, 1121.6], [1591.24, 1120.65],
    [1589.51, 1124.24], [1587.75, 1123.39], [1585.88, 1126.77], [1576.47, 1121.1], [1585.34, 1104.24], [1585.99, 1102.72],
    [1598.0, 1107.95], [1597.09, 1109.46]];
  const P = K.ccw(RING.map(([x, y]) => G.st(...w(x, y))));

  const ZED = '#eadfd2', STUK = '#f4ede2', OKR = '#d4b77f', SOKL = '#9a8f80', SKLO = '#3e4854', DREVO = '#5c3d2b';
  const STRECHA = '#686c72', KAMEN = '#e3d8c8';
  const E = 19.0, HA = 20.2;

  // ===== hmota
  K.hranol(G, P, K.dno, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, HA, ZED, { vicko: STRECHA, vickoBuf: 'R' });
  K.box(G, 0, L, -0.05, 0, 0.4, 5.4, OKR);                          // okrový parter
  K.rimsa(G, P, E - 0.55, 0.55, 0.45, STUK);
  K.rimsa(G, P, HA - 0.15, 0.15, 0.12, STUK);
  K.box(G, 0, L, -0.25, 0, 5.4, 5.85, STUK);                       // kordon nad parterem

  // zadní a boční volné stěny (odhad): okna bez šambrán
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || (Math.abs(e.A[1]) < 0.4 && Math.abs(e.B[1]) < 0.4)) continue;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.6, 3.4], [6.9, 9.0], [11.4, 13.5], [15.6, 17.5]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí (vnějšek vpravo = −t)
  const F0 = [0, 0], F1 = [L, 0];
  const POZ = [1.9, 3.3, 6.4, 9.5, 12.6, 15.7, 17.1];
  const OSY = [[1.9, 3.3], [6.4], [9.5], [12.6], [15.7, 17.1]];
  // parter: obloukové otvory obchodů s hnědými dřevěnými výklady, vstup uprostřed
  K.okna(G, F0, F1, { pozice: [1.9, 3.3, 6.4, 12.6, 15.7, 17.1], pocet: 6, sirka: 1.15, rady: [[0.5, 3.1]], oblouk: 'pul', sklo: DREVO, ram: STUK, ramS: 0.12, parapet: false, sviti: 0.6, od: 0.09 });
  K.dvere(G, F0, F1, 9.5, 1.5, 3.2, { oblouk: 'pul', barva: DREVO, ram: STUK, ramS: 0.18, od: 0.09 });
  // okna pater se šambránami
  const okna = (rady, o = {}) => K.okna(G, F0, F1, { pozice: POZ, pocet: 7, sirka: 0.95, rady, sklo: SKLO, ram: STUK, ramS: 0.13, parapet: true, pricle: STUK, ...o });
  okna([[6.9, 9.0]]); okna([[11.4, 13.5]]); okna([[15.6, 17.5]]);
  // balkonky s kuželkovým zábradlím (1. a 2. patro) a frontony ve 2. patře
  for (const osa of OSY) {
    const a = osa[0] - 0.75, b = osa[osa.length - 1] + 0.75;
    for (const h of [6.0, 10.5]) {
      K.box(G, a, b, -0.6, 0, h - 0.2, h, STUK);
      K.balustrada(G, [a + 0.1, -0.5], [b - 0.1, -0.5], h, 0.75, STUK, { krok: 0.3, sokl: false });
    }
    const W = b - a, u0 = a;
    K.profil(G, [u0, 0], [u0 + W, 0], [[0, 13.8], [W, 13.8], [W / 2, 14.6]], 0.25, STUK, { od: -0.05 });
  }
  K.box(G, 0, L, -0.12, 0, 14.95, 15.15, STUK);                    // kordon pod 3. patrem
  // konzoly pod hlavní římsou
  for (let s = 0.6; s < L - 0.3; s += 0.9) K.box(G, s - 0.1, s + 0.1, -0.35, 0, E - 0.9, E - 0.55, STUK);
  // atika: kuželky nad osami
  for (const osa of OSY) K.balustrada(G, [osa[0] - 0.6, -0.25], [osa[osa.length - 1] + 0.6, -0.25], E, 0.85, STUK, { krok: 0.35 });

  // ===== 5 kamenných štítových vikýřů nad osami, za nimi krátká sedlová stříška
  for (const osa of OSY) {
    const sc = (osa[0] + osa[osa.length - 1]) / 2, W = osa.length > 1 ? 2.8 : 1.9, a = sc - W / 2;
    K.box(G, a + 0.1, a + W - 0.1, 0.0, 2.2, HA - 0.2, 21.6, ZED);
    K.profil(G, [a, -0.05], [a + W, -0.05], [[0, HA - 0.2], [W, HA - 0.2], [W, 21.6], [W / 2, 22.5], [0, 21.6]], 0.25, KAMEN, { od: -0.2 });
    K.okna(G, [a, -0.3], [a + W, -0.3], { pozice: osa.length > 1 ? [W / 2 - 0.55, W / 2 + 0.55] : [W / 2], pocet: osa.length, sirka: 0.7, rady: [[20.4, 21.4]], sklo: SKLO, ram: STUK, ramS: 0.08, parapet: false });
    K.sedlo(G, a + 0.1, a + W - 0.1, 0.0, 2.4, 21.6, 0.8, STRECHA, { osa: 't', presah: 0.1, stit: false });
  }
  // komíny
  K.box(G, 4.5, 5.1, 8.0, 8.6, HA, HA + 1.4, '#c9c0b4', { top: '#4e4a45' });
  K.box(G, 13.5, 14.1, 9.0, 9.6, HA, HA + 1.4, '#c9c0b4', { top: '#4e4a45' });
}
