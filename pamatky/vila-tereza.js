// Vila Tereza (Zámecký vrch 916): novorenesanční vila s nárožní věží, červené mansardové střechy z šablon, ploché patinové vršky.
// Model podle fotek z Commons (vila Tereza 01, 02, 03, 06, 11: západní fasáda od trávníku a pohled od údolí), ortofota (věž v SZ rohu,
// červené okraje mansard, světlé ploché vršky) a laseru (medián 21.5 / p90 23.0 / max 24.9 m – max nad věží).
// Rámec K.F: +s = J (parkoviště), −s = S, +t = V (svah do údolí), −t = Z (trávník). Z fasáda: věžový rizalit v SZ rohu, střední
// rizalit s trojúhelníkovým štítem, JZ nárožní pavilon s vyšší mansardou a vikýřem. Terén mapy je u stavby skoro rovný, kdežto ve
// skutečnosti je stavba na hraně svahu (od údolí o ~1,5 podlaží vyšší): spodní dvě úrovně jsou proto bosované podnoží.
export default function (M, K) {
  const F = K.F;
  const ZED = '#e9dcd2', DEK = '#f3ebe1', SOKL = '#dccdbf', SOKL2 = '#c9b9aa', RED = '#9f4b3c', PLECH = '#86a094', CAP = '#3f4a4a';
  const SKLO = '#4a5563', KOV = '#2b2b2d';
  const E = 16.5;                                           // korunní římsa nad M.g
  const R1 = [1.0, 2.6], R2 = [3.8, 5.6], RG = [7.2, 9.6], RP = [11.4, 13.8];
  const P = K.pudorys(0, F, 0.6), hr = K.hrany(F, P);
  const bod = (e, u) => [e.A[0] + (e.B[0] - e.A[0]) * u / e.L, e.A[1] + (e.B[1] - e.A[1]) * u / e.L];

  // ===== 1) hmota: podnoží, omítka, římsy =====
  K.hranol(F, P, K.dno, 6.3, SOKL, { vicko: false });
  K.hranol(F, P, 6.3, E, ZED, { vicko: false });
  K.rimsa(F, P, 6.1, 0.45, 0.25, DEK);
  K.rimsa(F, P, 10.5, 0.35, 0.15, DEK);
  K.rimsa(F, P, E - 1.0, 1.0, 0.75, DEK, { top: SOKL });

  // ===== 2) fasády: osy po hranách, nárožní bosované lizény =====
  const okr = { sklo: SKLO, ram: DEK, ramS: 0.15, pricle: DEK, sviti: 0.3 };
  for (const e of hr) {
    if (e.L < 1.8) continue;
    const vid = e.divak > 0;
    const n = Math.max(1, Math.round(e.L / 3.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    const ter = K.vyskaF(F, ...bod(e, e.L / 2).map((q, i) => q + e.n[i] * 1.2));
    K.pasy(F, e.A, e.B, Math.max(ter, -2), 6.1, 0.55, SOKL2);
    const o = { ...okr, pozice: poz, pocet: n, sirka: 1.25 };
    for (const r of [R1, R2]) if (r[0] > ter + 0.3) K.okna(F, e.A, e.B, { ...o, rady: [r], sirka: 1.1, ram: null, pricle: false });
    K.okna(F, e.A, e.B, { ...o, rady: [RG] });
    K.okna(F, e.A, e.B, { ...o, rady: [RP] });
    if (vid) {
      // nadokenní římsy v přízemí, balustrádové parapety
      K.okna(F, e.A, e.B, { ...o, sirka: 1.8, rady: [[RG[1] + 0.3, RG[1] + 0.5]], sklo: DEK, ram: null, parapet: false, pricle: false, sviti: 0, od: 0.12 });
      K.okna(F, e.A, e.B, { ...o, sirka: 1.5, rady: [[RG[0] - 0.9, RG[0] - 0.2]], sklo: SOKL, ram: null, parapet: false, pricle: false, sviti: 0, od: 0.06 });
    }
    if (e.L > 3) K.pilastry(F, e.A, e.B, [0.45, e.L - 0.45], 0.9, 0.12, 6.3, E - 1.0, DEK);
    if (e.L > 3) for (const u of [0.45, e.L - 0.45]) K.pasy(F, bod(e, u - 0.45), bod(e, u + 0.45), 6.3, E - 1.0, 0.6, SOKL, { od: 0.14 });
    // balkonky s kovovým zábradlím v 1. patře (na delších viditelných hranách)
    if (vid && e.L > 5) for (const u of [poz[0], poz[poz.length - 1]]) {
      const ang = Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]), G = F.sub(...bod(e, u), ang);
      K.box(G, -0.9, 0.9, -0.55, 0, RP[0] - 0.25, RP[0], DEK);
      K.balustrada(G, [-0.85, -0.5], [0.85, -0.5], RP[0], 0.8, KOV, { krok: 0.18, sokl: false });
    }
  }
  // střední rizalit Z fasády: trojúhelníkový štít s kartuší
  const stred = hr.find((e) => e.n[1] < -0.9 && Math.abs((e.A[0] + e.B[0]) / 2) < 4 && e.L > 3);
  if (stred) {
    K.box(F.sub(...bod(stred, stred.L / 2), Math.atan2(stred.B[1] - stred.A[1], stred.B[0] - stred.A[0])), -stred.L / 2, stred.L / 2, -0.05, 2.0, E - 0.2, E + 0.9, ZED);
    K.stit(F, stred.A, stred.B, E + 0.9, 2.0, ZED, 'troj', { tl: 2.0, od: -1.95, lem: DEK });
    K.okna(F, stred.A, stred.B, { pocet: 1, sirka: 0.7, rady: [[E + 1.2, E + 1.9]], sklo: DEK, ram: null, parapet: false, sviti: 0, od: 0.1 });
  }

  // ===== 3) mansardové střechy: červené šablony, ploché patinové vršky =====
  const PR = K.pudorys(0, F, 1.0), Po = K.odsad(PR, 0.2), Pi = K.odsad(PR, -2.0), A0 = K.ccw(PR), nr = A0.length, HM = E + 4.3;
  const awM = [1, F.P(0, 0, HM)[1], F.P(0, 0, E)[1], 0];
  for (let i = 0; i < nr; i++) {
    const j = (i + 1) % nr;
    K.quad('R', F, [...Po[i], E], [...Po[j], E], [...Pi[j], HM], [...Pi[i], HM], RED, awM);
    K.quad('X', F, [...Pi[i], HM], [...Pi[j], HM], [...Pi[j], HM + 0.25], [...Pi[i], HM + 0.25], PLECH);
  }
  K.deska(F, Pi, HM + 0.25, PLECH, { buf: 'R' });
  // JZ nárožní pavilon s vyšší mansardou
  K.mansarda(F, 5.7, 11.6, -9.3, -3.6, E, 5.4, 1.2, 0.8, RED, { horni: PLECH, presah: 0.2 });
  // vikýře (Z, J a V strana), oválná okénka mezi nimi
  for (const e of K.hrany(F, PR)) {
    if (e.L < 4) continue;
    const a = Math.atan2(-e.n[0], e.n[1]), m = Math.max(1, Math.round(e.L / 5.5));
    for (let k = 0; k < m; k++) {
      const [s, t] = bod(e, e.L * (k + 0.5) / m);
      if (s < -6.8 && t < -3.5) continue;                    // pod věží ne
      K.vikyr(F, s - e.n[0] * 0.6, t - e.n[1] * 0.6, a, 1.4, 1.8, E + 0.4, 2.0, DEK, RED, { ram: DEK });
    }
  }

  // ===== 4) nárožní věž v SZ rohu =====
  {
    const s0 = -12.6, s1 = -7.4, t0 = -9.35, t1 = -4.15, sc = (s0 + s1) / 2, tc = (t0 + t1) / 2, w = s1 - s0, HV = E + 5.0;
    const G = F.sub(sc, tc), Q = [[-w / 2, -w / 2], [w / 2, -w / 2], [w / 2, w / 2], [-w / 2, w / 2]];
    K.hranol(G, Q, E - 1.0, HV, ZED, { vicko: false });
    for (let i = 0; i < 4; i++) K.okna(G, Q[i], Q[(i + 1) % 4], { ...okr, pocet: 1, sirka: 1.3, rady: [[E + 0.9, E + 3.2]], oblouk: 'seg' });
    for (const [x, y] of Q) K.box(G, x - 0.45, x + 0.45, y - 0.45, y + 0.45, E - 1.0, HV - 0.6, DEK);   // nárožní lizény
    K.rimsa(G, Q, HV - 0.7, 0.7, 0.55, DEK, { top: SOKL });           // konzolová římsa
    K.box(G, -w / 2 - 0.4, w / 2 + 0.4, -w / 2 - 0.4, w / 2 + 0.4, HV, HV + 0.12, DEK);
    for (let i = 0; i < 4; i++) {
      const a = Q[i].map((q) => q * (w / 2 + 0.25) / (w / 2)), b = Q[(i + 1) % 4].map((q) => q * (w / 2 + 0.25) / (w / 2));
      K.balustrada(G, a, b, HV + 0.12, 0.85, DEK, { krok: 0.35 });
    }
    // vysoká komolá jehlanová střecha z červených šablon, tmavá plochá hlavice, hrot
    const r0 = (w - 0.9) / 2 * Math.SQRT2, r1 = 1.35 * Math.SQRT2;
    K.jehlan(G, 0, 0, r0, r1, HV + 0.1, HV + 5.6, 4, RED, { aw: [1, G.P(0, 0, HV + 5.6)[1], G.P(0, 0, HV)[1], 0] });
    K.jehlan(G, 0, 0, r1 + 0.2, r1 + 0.2, HV + 5.6, HV + 5.9, 4, CAP, { buf: 'X', vicko: CAP });
    K.box(G, -0.05, 0.05, -0.05, 0.05, HV + 5.9, HV + 7.2, KOV);
  }
  // komíny
  for (const [s, t] of [[-3.5, 3.5], [3.0, -1.5], [8.5, 4.5], [-9.5, 4.0]]) K.box(F.sub(s, t), -0.35, 0.35, -0.45, 0.45, HM - 0.5, HM + 1.4, '#d6c6b8', { top: '#4e4a45' });
}
