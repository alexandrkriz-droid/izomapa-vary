// Spa Resort Sanssouci – Blue House, Karlovy Vary (Jarní 428). Modelář: modelar-o.
// Lázeňský dům ze 70. let: bílý deskový blok (7 pater lodžií nad dvoupodlažní podnoží, 9 polí po ~7 m mezi svislými žebry,
// na SZ konci schodišťové jádro, na střeše strojovna) a před ním k JZ nízké křídlo (kolonáda v přízemí, pásová okna).
// Rámec K.F: +s = SZ (az 304°), −s = JV, +t = JZ (k parkovišti a k divákovi mapy), −t = SV (do svahu).
// Poloha a výšky z laseru DMP 1G (ortofoto je nakloněné): deska s −44,8..26,5, t −18,3..−0,2, střecha z 65,6;
// strojovna a schodišťová věž s 8..21, z 69,0; křídlo s 10,4..47,4, t −18,8..24,2, z 47,1; parkoviště z ~38, terén křídla na JZ ~34,5.
// Výšky píšu jako z laseru (m n. m. − href) a převádím Z(z) = z + 12,2 − M.g (posun na terén mapy, ověřeno v 7 bodech). Fasády podle fotky z Commons (panoramio 75, 2011).
export default function (M, K) {
  const F = K.F, Z = (z) => z + 12.2 - M.g, D = K.dno;    // terén mapy je tu o ~12 m výš než zem laseru (10,3–13,6; parkoviště 12,2)
  const BILA = '#e6e4dc', ZEBRO = '#efede6', ZABR = '#eae8e1', STIN = '#b9b6ad', SKLO = '#3d4753', SKLO2 = '#2c333c';
  const STRECHA = '#c8c6bf', STRECHA2 = '#bdbbb4', TECH = '#a9aaa6', SLOUP = '#d8d5cc';

  // úsečka na fasádě: A -> B, vnějšek vpravo; svislé příčky (sloupky oken) po kroku
  const sloupky = (A, B, h0, h1, krok, col, od = 0.05) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const P = (u, h) => [A[0] + d[0] * u + n[0] * od, A[1] + d[1] * u + n[1] * od, h];
    for (let u = krok; u < L - 0.3; u += krok) K.quad('X', F, P(u - 0.07, h0), P(u + 0.07, h0), P(u + 0.07, h1), P(u - 0.07, h1), col);
  };
  const pas = (A, B, h0, h1, krok, o = {}) => {             // pásové okno přes celou zeď (s okrajem)
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), okr = o.okraj ?? 0.4;
    K.okna(F, A, B, { pozice: [L / 2], pocet: 1, sirka: L - 2 * okr, rady: [[h0, h1]], sklo: o.sklo || SKLO, ram: null, parapet: false, sviti: o.sviti ?? 0.3 });
    const d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    sloupky([A[0] + d[0] * okr, A[1] + d[1] * okr], [B[0] - d[0] * okr, B[1] - d[1] * okr], h0, h1, krok, o.sloupek || ZEBRO, 0.07);
  };

  // ================= deska =================
  const S0 = -44.8, S1 = 26.5, T0 = -18.3, TW = -1.5, TL = -0.2;      // TW = líc zdi za lodžiemi, TL = líc zábradlí
  const ZR = Z(65.3), ZA = Z(65.95), ZP = Z(45.8), N = 7, KR = (65.3 - 45.8) / N;
  const SZB = 18.5, POLE = (SZB - S0) / 9;                              // 9 polí lodžií, SZ od nich schodišťové jádro
  K.box(F, S0, S1, T0, TW, D, ZR, BILA, { top: STRECHA });
  // atika
  K.box(F, S0 - 0.15, S1 + 0.15, T0 - 0.15, TL, ZR, ZA, ZEBRO, { top: '#d9d7d0' });
  K.box(F, S0 + 0.3, S1 - 0.3, T0 + 0.3, TW - 0.3, ZR, ZR + 0.05, STRECHA2);
  // JZ fasáda: lodžie po patrech (deska + plné bílé zábradlí), okna a dveře za nimi, svislá žebra
  for (let i = 0; i < N; i++) {
    const z = ZP + i * KR;
    K.box(F, S0, SZB, TW, TL, z - 0.2, z, STIN, { top: '#d3d0c8' });
    K.box(F, S0, SZB, TL - 0.14, TL, z, z + 1.0, ZABR);
    K.okna(F, [SZB, TW], [S0, TW], { pozice: Array.from({ length: 18 }, (_, k) => (Math.floor(k / 2) + (k % 2 ? 0.72 : 0.28)) * POLE), pocet: 18,
      sirka: 2.3, rady: [[z + 0.05, z + 2.35]], sklo: SKLO, ram: '#f2f0ea', ramS: 0.1, parapet: false, sviti: 0.3 });
  }
  for (let k = 0; k <= 9; k++) { const s = SZB - k * POLE; K.box(F, s - 0.2, s + 0.2, TW, TL + 0.05, ZP - 0.25, ZA, ZEBRO); }
  // schodišťové jádro na SZ konci: hladká stěna, úzký pás oken
  K.box(F, SZB, S1, TW, TL + 0.05, Z(47.1), ZR, BILA);
  for (let i = 0; i < N; i++) {
    const z = ZP + i * KR;
    K.okna(F, [S1, TL + 0.05], [SZB, TL + 0.05], { pozice: [5.6], pocet: 1, sirka: 0.9, rady: [[z + 0.9, z + 2.1]], sklo: SKLO, ram: null, parapet: false, sviti: 0.2 });
    // SZ čelo: vodorovná okna schodiště
    K.okna(F, [S1, T0], [S1, TL + 0.05], { pozice: [3.2, 10.5], pocet: 2, sirka: 3.4, rady: [[z + 1.0, z + 2.0]], sklo: SKLO, ram: null, parapet: false, sviti: 0.25 });
  }
  // podnož pod lodžiemi (JZ, s < 10,4): dvě podlaží, dole prosklené přízemí (terén mapy je u paty rozmazaný, proto plná hmota od K.dno)
  {
    const s0 = S0, s1 = 10.4;
    K.box(F, s0, s1, TW, TL, D, ZP - 0.2, BILA, { top: STIN });
    pas([s1, TL], [s0, TL], Z(42.4), Z(45.0), 1.5);
    pas([s1, TL], [s0, TL], Z(38.3), Z(41.4), 2.35, { sklo: SKLO2, sviti: 0.45, okraj: 0.3 });
  }
  // SV fasáda do svahu (je zezadu): pokoje bez lodžií, řady oken
  K.zed(F, [S0, T0], [S1, T0], D, ZR, BILA, 5);
  K.okna(F, [S0, T0], [S1, T0], { rady: Array.from({ length: N }, (_, i) => [ZP + i * KR + 0.9, ZP + i * KR + 2.3]), rozestup: 3.5, sirka: 1.5, okraj: 2.0,
    sklo: SKLO, ram: null, parapet: false, sviti: 0.3 });
  // JV čelo nad nízkou přístavbou: plné, dvě řady malých oken u kraje
  K.zed(F, [S0, TW], [S0, T0], D, ZR, BILA, 5);
  for (let i = 0; i < N; i++) {
    const z = ZP + i * KR;
    K.okna(F, [S0, TW], [S0, T0], { pozice: [2.2, 15.0], pocet: 2, sirka: 1.0, rady: [[z + 0.9, z + 2.2]], sklo: SKLO, ram: null, parapet: false, sviti: 0.2 });
  }
  // nízká přístavba na JV konci (z 45,9)
  K.box(F, -47.4, S0, -16.6, -0.4, D, Z(45.9), BILA, { top: STRECHA });
  pas([S0, -0.4], [-47.4, -0.4], Z(42.4), Z(45.0), 1.3, { okraj: 0.2 });
  pas([-47.4, -0.4], [-47.4, -16.6], Z(42.4), Z(45.0), 1.5);
  // schodišťová / výtahová věž do svahu a strojovna na střeše (z 69,0)
  K.box(F, 11.4, 17.4, -24.3, T0, D, Z(69.0), BILA, { top: STRECHA });
  K.box(F, 8.0, 21.0, T0, -10.6, ZR, Z(68.6), '#dddbd3', { top: STRECHA });
  K.box(F, 7.85, 21.15, -24.45, -10.45, Z(68.6), Z(69.0), ZEBRO, { top: STRECHA2 });
  K.okna(F, [11.4, -24.3], [17.4, -24.3], { pozice: [3.0], pocet: 1, sirka: 1.0, rady: Array.from({ length: N }, (_, i) => [ZP + i * KR + 1.0, ZP + i * KR + 2.0]), sklo: SKLO, ram: null, parapet: false, sviti: 0.3 });
  // drobná technika na střeše (větrací hlavice)
  for (let s = -41; s < 6; s += 4.2) for (const t of [-14.5, -5.5]) K.box(F, s - 0.45, s + 0.45, t - 0.45, t + 0.45, ZR, ZR + 0.8, TECH, { top: '#cfd0cc' });
  K.box(F, -20, -13, -12.5, -8, ZR, ZR + 1.3, TECH, { top: '#c2c3bf' });

  // ================= nízké křídlo k JZ (z 47,1): kolonáda v přízemí, dvě patra pásových oken =================
  const KR0 = 10.4, KR1 = 47.4, KT0 = -18.8, KT1 = 24.2, ZK = Z(46.7), ZKA = Z(47.25), ZK1 = Z(38.6);
  const kridlo = [[KR0, TL], [KR0, KT1], [KR1, KT1], [KR1, KT0], [S1, KT0], [S1, TL]];
  // přízemí ustoupené (sklo), nad ním plná hmota
  K.hranol(F, [[KR0 + 1.3, TL], [KR0 + 1.3, KT1 - 1.3], [KR1 - 1.3, KT1 - 1.3], [KR1 - 1.3, KT0], [S1, KT0], [S1, TL]], D, ZK1, SKLO2, { vicko: false });
  K.hranol(F, kridlo, ZK1, ZK, BILA, { vicko: STRECHA, vickoBuf: 'R' });
  K.hranol(F, K.odsad(kridlo, 0.25), ZK, ZKA, ZEBRO, { vicko: false });
  K.hranol(F, K.odsad(kridlo, 0.25), ZK1 - 0.05, ZK1 + 0.45, ZEBRO, { vicko: false });
  // sloupy kolonády po JZ, SZ a JV straně
  for (let s = KR0 + 0.6; s <= KR1 - 0.5; s += 6.1) K.box(F, s - 0.25, s + 0.25, KT1 - 0.5, KT1, D, ZK1, SLOUP);
  for (let t = KT1 - 0.6; t >= KT0 + 0.5; t -= 6.0) K.box(F, KR1 - 0.5, KR1, t - 0.25, t + 0.25, D, ZK1, SLOUP);
  for (let t = KT1 - 0.6; t > TL + 1; t -= 6.0) K.box(F, KR0, KR0 + 0.5, t - 0.25, t + 0.25, D, ZK1, SLOUP);
  // pásová okna ve dvou patrech na viditelných stranách
  for (const [A, B] of [[[KR1, KT1], [KR0, KT1]], [[KR1, KT0], [KR1, KT1]], [[KR0, KT1], [KR0, TL]]]) {
    pas(A, B, Z(39.3), Z(41.9), 1.6);
    pas(A, B, Z(42.7), Z(45.4), 1.6);
  }
  // střecha křídla: vzduchotechnika
  for (const [s, t, a, b] of [[16, 8, 3.5, 2.2], [24, 15, 2.2, 2.2], [30, 6, 4.0, 2.5], [38, 16, 2.4, 2.4], [42, 3, 2.0, 3.2], [33, -10, 3.0, 2.0]])
    K.box(F, s - a / 2, s + a / 2, t - b / 2, t + b / 2, ZK, ZK + 1.1, TECH, { top: '#cdcec9' });

  // vstupní stříška u spoje křídla a desky (laser z 42,2)
  K.deska(F, [[1.2, TL], [9.6, TL], [9.6, 12.5], [4.0, 12.5]], Z(42.2), ZEBRO, { buf: 'R' });
  K.hranol(F, [[1.2, TL], [9.6, TL], [9.6, 12.5], [4.0, 12.5]], Z(41.7), Z(42.2), ZEBRO, { vicko: false });
  for (const [s, t] of [[8.9, 11.8], [5.0, 11.8], [3.2, 5.5]]) K.box(F, s - 0.2, s + 0.2, t - 0.2, t + 0.2, D, Z(41.7), SLOUP);
}
