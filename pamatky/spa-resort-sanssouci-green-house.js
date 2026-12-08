// Spa Resort Sanssouci – Green House, Karlovy Vary (U Imperiálu). Modelář: modelar-o.
// Nízká dvoupodlažní hala zapuštěná do svahu (střecha s měděnou patinou je na úrovni ulice U Imperiálu), uprostřed atrium
// s prosklenou jehlancovou střechou, nad halou k JZ růžová hotelová věž (4 patra lodžií + ustoupené horní podlaží pod
// převislou deskou), před halou k trávníku velká vstupní stříška na sloupech.
// Rámec K.F: +s = SSZ (az 322°, k domu U Imperiálu 125), −s = JJV (k č. 617), +t = ZJZ (trávník, divák mapy), −t = VSV (ulice).
// Poloha a výšky z laseru DMP 1G: hala s −23,3..23,3, t −21,2..22,4, z 28,0; věž s −15..9, t 3..18,6, z 40,1, horní podlaží
// s −13..7 z 43,5; atrium s −10,5..5,3, t −5,9..3, vrchol skla z 26,3; stříška t 22,4..30,5, z 23,1; trávník z 19, ulice z 29–30.
// Výšky píšu jako z laseru (m n. m. − href) a převádím Z(z) = z + 12,0 − M.g: terén mapy je tu rozmazaná rampa o 9–13 m výš
// než zem laseru (trávník +10,5, ulice +9). Fasády podle fotky z Commons „Spa Resort Sanssouci.jpg“ (2019, od JZ)
// a panoramio 75 (2011, zdálky od J).
export default function (M, K) {
  const F = K.F, Z = (z) => z + 12.0 - M.g, D = K.dno;
  const KREM = '#e8e2cf', KREM2 = '#f0ebdc', ROZ = '#e0aca2', ROZ2 = '#d9a399', BILA = '#efede6', SKLO = '#3c4652', SKLO2 = '#2b323b';
  const ZAVES = '#bfc6c4', MED = '#7d9c91', MED2 = '#6f8f85', ATR = '#8fa9b5', SLOUP = '#e2ddd0';

  const sloupky = (A, B, h0, h1, krok, col, od = 0.07) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const P = (u, h) => [A[0] + d[0] * u + n[0] * od, A[1] + d[1] * u + n[1] * od, h];
    for (let u = krok; u < L - 0.3; u += krok) K.quad('X', F, P(u - 0.07, h0), P(u + 0.07, h0), P(u + 0.07, h1), P(u - 0.07, h1), col);
  };
  const pas = (A, B, h0, h1, krok, o = {}) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), okr = o.okraj ?? 0.4;
    if (L < 2 * okr + 0.8) return;
    K.okna(F, A, B, { pozice: [L / 2], pocet: 1, sirka: L - 2 * okr, rady: [[h0, h1]], sklo: o.sklo || SKLO, ram: null, parapet: false, sviti: o.sviti ?? 0.35 });
    const d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    sloupky([A[0] + d[0] * okr, A[1] + d[1] * okr], [B[0] - d[0] * okr, B[1] - d[1] * okr], h0, h1, krok, o.sloupek || BILA);
  };
  const orez = (Q, f) => {                                   // část polygonu, kde f(q) >= 0
    const out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out;
  };

  // ================= hala =================
  const P = K.pudorys(0, F, 0.3);
  const ZH = Z(28.0), ZH1 = Z(23.3), ZH0 = Z(19.0);
  K.hranol(F, P, D, ZH - 1.0, KREM, { vicko: false });
  K.hranol(F, K.odsad(P, 0.2), ZH - 1.0, ZH + 0.25, KREM2, { vicko: false });
  // střecha haly (měď s patinou) kolem atria
  const A0 = -10.5, A1 = 5.3, B0 = -5.9, B1 = 3.0;
  const kusy = [orez(P, (q) => B0 - q[1]), orez(P, (q) => q[1] - B1), orez(orez(orez(P, (q) => q[1] - B0), (q) => B1 - q[1]), (q) => A0 - q[0]),
    orez(orez(orez(P, (q) => q[1] - B0), (q) => B1 - q[1]), (q) => q[0] - A1)];
  for (const Q of kusy) if (Q.length > 2) K.deska(F, Q, ZH + 0.05, MED, { buf: 'R' });
  // atrium: tmavé vnitřní stěny a prosklená jehlancová střecha (vrchol pod úrovní střechy haly)
  K.hranol(F, [[A0, B0], [A1, B0], [A1, B1], [A0, B1]], Z(23.5), ZH + 0.05, SKLO2, { vicko: false });
  K.valba(F, A0 + 0.3, A1 - 0.3, B0 + 0.3, B1 - 0.3, Z(24.0), 2.3, ATR, { presah: 0, tasky: false });
  for (let s = A0 + 2.2; s < A1 - 1; s += 2.2) K.box(F, s - 0.05, s + 0.05, B0 + 0.3, B1 - 0.3, Z(24.0), Z(24.15), '#d5dde0');
  // světlík a technika na střeše haly
  K.box(F, 11, 15.5, -14, -9.5, ZH, ZH + 1.0, '#a9b0a8', { top: '#8a9a8f' });
  K.box(F, -19, -15, -16, -12, ZH, ZH + 0.8, '#a9aca6', { top: '#c4c6c0' });
  // fasády haly: na volných hranách dvě patra pásových oken (přízemí tmavé za sloupy, patro světlé se závěsy); k ulici jen zeď
  for (const e of K.hrany(F, P)) {
    if (e.L < 3 || e.soused > 0.5 || e.n[1] < -0.7) continue;
    const jz = e.n[1] > 0.7;
    pas(e.A, e.B, ZH0 + 0.2, ZH1 - 0.5, 2.0, { sklo: SKLO2, sviti: 0.45 });
    pas(e.A, e.B, ZH1 + 0.2, ZH - 1.15, jz ? 1.25 : 1.6, { sklo: jz ? ZAVES : SKLO, sviti: 0.5 });
    // kordon mezi podlažími
    const L = e.L, d = [(e.B[0] - e.A[0]) / L, (e.B[1] - e.A[1]) / L], G = F.sub(e.A[0], e.A[1], Math.atan2(d[1], d[0]));
    K.box(G, 0, L, -0.35, 0.02, ZH1 - 0.45, ZH1 + 0.05, KREM2);
    if (jz) for (let u = 1.2; u < L - 0.5; u += 4.0) K.box(G, u - 0.25, u + 0.25, -0.5, 0.02, D, ZH1 - 0.45, SLOUP);
  }
  // velká vstupní stříška před halou (z 23,1) na čtyřech sloupech
  {
    const s0 = -13.0, s1 = 12.8, t0 = 22.4, t1 = 30.5;
    K.box(F, s0, s1, t0, t1, Z(22.5), Z(23.2), BILA, { top: '#d8d6cf' });
    for (const s of [-11.8, -3.8, 4.0, 11.6]) K.valec(F, s, t1 - 0.8, 0.22, D, Z(22.5), 8, SLOUP);
  }

  // ================= věž =================
  const V0 = -15.0, V1 = 9.0, VT0 = 3.0, VW = 17.3, VL = 18.6;         // VW = líc zdi za lodžiemi, VL = líc zábradlí
  const ZV0 = ZH, ZV = Z(40.1), N = 4, KR = (ZV - ZV0) / N;
  K.box(F, V0, V1, VT0, VW, D, ZV, ROZ, { top: '#d6d4cc' });
  // lodžie po patrech: deska, plné růžové zábradlí s bílou hranou, svislá bílá žebra (6 polí po 4 m)
  for (let i = 0; i < N; i++) {
    const z = ZV0 + 0.25 + i * KR;
    K.box(F, V0, V1, VW, VL, z - 0.2, z, '#c9c4b8');
    K.box(F, V0, V1, VL - 0.14, VL, z, z + 0.95, ROZ2, { top: BILA });
    K.box(F, V0, V1, VL - 0.2, VL + 0.06, z + 0.95, z + 1.05, BILA);
    K.okna(F, [V1, VW], [V0, VW], { pozice: Array.from({ length: 12 }, (_, k) => (Math.floor(k / 2) + (k % 2 ? 0.72 : 0.28)) * 4), pocet: 12,
      sirka: 1.5, rady: [[z + 0.1, z + 2.3]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, sviti: 0.3 });
  }
  for (let k = 0; k <= 6; k++) { const s = V1 - k * 4; K.box(F, s - 0.18, s + 0.18, VW, VL + 0.05, ZV0, ZV, BILA); }
  // boční a zadní stěny věže: řady oken
  const rady = Array.from({ length: N }, (_, i) => [ZV0 + 0.25 + i * KR + 0.9, ZV0 + 0.25 + i * KR + 2.3]);
  K.okna(F, [V1, VT0], [V1, VW], { rady, rozestup: 3.2, sirka: 1.2, okraj: 1.5, sklo: SKLO, ram: null, parapet: false });
  K.okna(F, [V0, VW], [V0, VT0], { rady, rozestup: 3.2, sirka: 1.2, okraj: 1.5, sklo: SKLO, ram: null, parapet: false });
  K.okna(F, [V0, VT0], [V1, VT0], { rady, rozestup: 3.0, sirka: 1.3, okraj: 1.2, sklo: SKLO, ram: null, parapet: false });
  K.box(F, V0 - 0.1, V1 + 0.1, VT0 - 0.1, VL + 0.06, ZV - 0.05, ZV + 0.85, ROZ, { top: BILA });      // atika / zábradlí terasy
  // ustoupené horní podlaží: prosklené s bílými rámy, převislá bílá deska střechy
  const H0 = -13.0, H1 = 7.0, HT0 = 4.4, HT1 = 16.2, ZT = Z(43.1);
  K.box(F, H0, H1, HT0, HT1, ZV, ZT, KREM2);
  K.okna(F, [H1, HT1], [H0, HT1], { pocet: 7, sirka: 2.2, okraj: 1.2, rady: [[ZV + 0.3, ZT - 0.4]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.35 });
  K.okna(F, [H1, HT0], [H1, HT1], { pocet: 3, sirka: 2.2, okraj: 1.2, rady: [[ZV + 0.3, ZT - 0.4]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
  K.okna(F, [H0, HT1], [H0, HT0], { pocet: 3, sirka: 2.2, okraj: 1.2, rady: [[ZV + 0.3, ZT - 0.4]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
  K.box(F, H0 - 0.5, H1 + 0.5, VT0 + 0.4, VL - 0.2, ZT, Z(43.5), BILA, { top: '#d9d8d2' });
  K.box(F, -6, -1, 7, 11, Z(43.5), Z(44.2), '#b9bab5', { top: '#cfd0cb' });                       // strojovna výtahu
}
