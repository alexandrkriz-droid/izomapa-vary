// Palace Bristol (Zámecký vrch 918), 1891, novorenesance. Model podle fotek z Commons (průčelí do údolí s věžemi, JZ strana se vstupem
// a arkýřem, nároží), ortofota a laseru DMP 1G.
// Rámec K.F: +s = k VSV, −s = k ZJZ (strana k divákovi mapy), +t = k SSZ (do údolí, průčelí se dvěma věžemi), −t = k JJV (do svahu).
// Terén klesá k SSZ (−3.5 m) a stoupá k JJV (+2.7 m) → zdi od K.dno, okap ~21 m nad M.g, plochá střecha za mansardou ~25 m (laser p90
// 26.4, max 27.7 m), věže s kopulemi a lucernami na nárožích k údolí (laser je míjí, výška podle fotek ~36 m).
export default function (M, K) {
  const F = K.F;
  const ZED = '#eed4c2', LIS = '#f1ebe0', PRIZ = '#dfbba6', BRIDL = '#4d5157', BRIDL2 = '#5a5e64', CERV = '#a65c47';
  const SKLO = '#4d5867', SKLO2 = '#323c48', KOV = '#3a3c40', PLOCHA = '#727578', ZLATO = '#cdb26a';
  const E = 21.0, HM = 25.6;                                   // okap, horní hrana mansardy (plochá střecha)
  const kd = F.kDivakovi;

  const P = K.pudorys(0, F, 0.3);
  const RADY = [[3.0, 5.3], [6.9, 9.1], [10.5, 12.7], [14.1, 16.2], [17.6, 19.5]];

  // ===== 1) zdi a fasády po hranách půdorysu =====
  K.hranol(F, P, K.dno, 6.2, PRIZ, { vicko: false });
  K.hranol(F, P, 6.2, E, ZED, { vicko: false });
  for (const e of K.hrany(F, P)) {
    const vid = e.divak > -0.15;
    if (e.L < 1.2) continue;
    const ram = vid ? LIS : null;
    const zp = { sirka: 1.25, okraj: 0.9, sklo: SKLO, parapet: false, ramS: 0.13 };
    if (e.L < 3.2) zp.pocet = 1; else zp.rozestup = 3.0;
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[0]], oblouk: vid ? 'pul' : 0, sklo: SKLO2, ram });
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[1], RADY[2]], ram });
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[3]], ram, oblouk: vid ? 'seg' : 0 });
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[4]], ram, oblouk: vid ? 'pul' : 0 });
    if (vid) {
      K.pasy(F, e.A, e.B, K.dno, 6.2, 0.6, K.sv(PRIZ, 0.88));
      // nárožní bosované lizény (bílé)
      if (e.L > 4) K.pilastry(F, e.A, e.B, [0.55, e.L - 0.55], 1.1, 0.15, 6.2, E - 0.9, LIS);
      // trojúhelníkové frontonky nad okny 1. patra
      if (e.L > 3.2) K.okna(F, e.A, e.B, { ...zp, sirka: 1.6, rady: [[9.45, 9.55]], oblouk: 'lom', sklo: LIS, ram: null, od: 0.1, sviti: 0 });
    }
  }
  K.rimsa(F, P, 6.0, 0.45, 0.25, LIS);
  K.rimsa(F, P, 9.9, 0.2, 0.12, LIS);
  K.rimsa(F, P, 13.4, 0.25, 0.15, LIS);
  K.rimsa(F, P, E - 0.9, 0.9, 0.6, LIS);

  // ===== 2) mansardová střecha s plochým vrškem (břidlice, nahoře plech a světlíky – ortofoto), kovový hřebínek =====
  const Pr = K.pudorys(0, F, 1.2);
  const Pi = K.odsad(Pr, -2.0);
  {
    const A = K.ccw(Pr), I = Pi, n = A.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      K.quad('R', F, [...A[i], E], [...A[j], E], [...I[j], HM], [...I[i], HM], BRIDL, [1, F.P(0, 0, HM)[1], F.P(0, 0, E)[1], 0]);
    }
    K.deska(F, I, HM, PLOCHA, { buf: 'R' });
    // světlíky ve středu (ortofoto: skleněné střechy)
    K.box(F, -6.5, 1.5, -2.0, 4.5, HM, HM + 0.5, '#9fb4bf', { top: '#a9bfca' });
    K.box(F, 2.5, 9.0, -6.0, -1.0, HM, HM + 0.4, '#b8bcbc');
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, L = Math.hypot(I[j][0] - I[i][0], I[j][1] - I[i][1]);
      if (L > 1.5) K.balustrada(F, I[i], I[j], HM, 0.8, KOV, { krok: 0.45, sokl: false });
    }
  }
  // vikýře s červenými jehlancovými stříškami (foto 01, 08)
  for (const e of K.hrany(F, Pr)) {
    if (e.L < 5) continue;
    const m = Math.max(1, Math.round(e.L / 6.5)), a = Math.atan2(-e.n[0], e.n[1]);
    for (let k = 0; k < m; k++) {
      const u = e.L * (k + 0.5) / m, d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L];
      const s = e.A[0] + d[0] * u - e.n[0] * 0.1, t = e.A[1] + d[1] * u - e.n[1] * 0.1;
      const G = F.sub(s, t, a);
      K.box(G, -0.8, 0.8, -1.6, 0, E - 0.3, E + 2.6, LIS);
      K.okna(G, [0.75, 0], [-0.75, 0], { pocet: 1, sirka: 0.9, rady: [[E + 0.6, E + 2.0]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false });
      K.jehlan(G, 0, -0.75, 1.3, 0.02, E + 2.6, E + 4.4, 4, CERV, { rot: Math.PI / 4 });
      K.box(G, -0.04, 0.04, -0.79, -0.71, E + 4.3, E + 5.1, KOV);
    }
  }

  // ===== 3) štíty: renesanční stupňovitý štít uprostřed průčelí do údolí, volutové štíty nad arkýřem a nad JJV rizalitem =====
  const stitNa = (A, B, v, tvar, o = {}) => {
    K.stit(F, A, B, E - 0.2, v, ZED, tvar, { tl: 0.6, od: -0.3, lem: LIS, n: 3, ...o });
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const c = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], G = F.sub(c[0], c[1], Math.atan2(n[1], n[0]));
    K.okna(G, [0.35, L * 0.3], [0.35, -L * 0.3], { pocet: o.okna ?? 3, sirka: 1.0, rady: [[E + 0.6, E + 2.4]], oblouk: 'pul', sklo: SKLO, ram: LIS, ramS: 0.12, parapet: false, od: 0.02 });
    K.sedlo(G, -5.5, 0, -L / 2 + 0.3, L / 2 - 0.3, E - 0.2, v * 0.8, BRIDL2, { osa: 's', presah: 0.2, stit: false, tasky: false });
  };
  stitNa([3.2, 19.5], [-4.6, 19.5], 6.2, 'stupne');                  // SSZ, mezi věžemi (foto 01)
  stitNa([-20.6, 2.6], [-20.6, -3.0], 4.2, 'vlna', { okna: 1 });      // ZJZ arkýř (foto 09)
  stitNa([-4.3, -19.5], [4.9, -19.5], 4.2, 'vlna', { okna: 2 });      // JJV vstupní rizalit
  // nárožní štítové nástavce s jehlanovou stříškou (foto 08, 09: na nárožích JJV strany)
  for (const [s, t] of [[-14.2, -10.6], [14.6, -10.6], [-18.9, 9.5], [19.3, 9.6]]) {
    K.box(F.sub(s, t), -1.4, 1.4, -1.4, 1.4, E - 0.5, E + 2.4, ZED);
    K.rimsa(F.sub(s, t), [[-1.4, -1.4], [1.4, -1.4], [1.4, 1.4], [-1.4, 1.4]], E + 2.1, 0.35, 0.2, LIS);
    for (const [a, b] of [[[1.4, -1.4], [1.4, 1.4]], [[-1.4, 1.4], [-1.4, -1.4]], [[1.4, 1.4], [-1.4, 1.4]], [[-1.4, -1.4], [1.4, -1.4]]]) K.okna(F.sub(s, t), a, b, { pocet: 1, sirka: 0.8, rady: [[E + 0.2, E + 1.6]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false });
    K.jehlan(F, s, t, 2.2, 0.02, E + 2.45, E + 4.6, 4, BRIDL, { rot: Math.PI / 4 });
    K.box(F.sub(s, t), -0.05, 0.05, -0.05, 0.05, E + 4.5, E + 5.6, KOV);
  }

  // ===== 4) arkýř ZJZ: balkony s kuželkovým zábradlím (foto 09) =====
  for (const h of [6.4, 10.0, 13.6]) K.balustrada(F, [-20.8, -2.6], [-20.8, 2.4], h, 0.9, LIS, { krok: 0.35 });
  for (const h of [10.0, 13.6]) K.balustrada(F, [-20.5, 12.7], [-20.5, 6.2], h, 0.9, LIS, { krok: 0.35 });
  K.sloupy(F, [-20.6, 11.9], [-20.6, 7.0], 3, 6.4, 9.8, 0.25, LIS);

  // ===== 5) věže s kopulí, lucernou a špicí na nárožích do údolí (foto 01, 08, 09) =====
  for (const [s, t] of [[-15.7, 12.6], [15.8, 12.6]]) {
    const G = F.sub(s, t), n = 8, r = 2.75;
    const Pk = Array.from({ length: n }, (_, i) => [Math.cos((i + 0.5) / n * Math.PI * 2) * r, Math.sin((i + 0.5) / n * Math.PI * 2) * r]);
    K.hranol(G, Pk, E - 1.0, E + 3.4, ZED, { vicko: false });
    for (const e of K.hrany(G, Pk)) {
      const v = e.n[0] * kd[0] + e.n[1] * kd[1] > -0.3;
      K.okna(G, e.A, e.B, { pocet: 1, sirka: 0.85, rady: [[E + 0.4, E + 2.1]], oblouk: 'pul', sklo: SKLO, ram: v ? LIS : null, ramS: 0.1, parapet: false });
    }
    K.rimsa(G, Pk, E + 2.9, 0.5, 0.35, LIS);
    K.rimsa(G, Pk, E - 0.9, 0.6, 0.45, LIS);
    // kopule (zvon) s volskými oky, lucerna, malá báň, špice
    const h0 = E + 3.4;
    K.rotace(F, s, t, h0, [[3.05, 0], [3.1, 0.6], [2.8, 1.6], [2.1, 2.6], [1.1, 3.3], [0.75, 3.5]], 8, BRIDL, { buf: 'R', rot: Math.PI / 8 });
    for (let i = 0; i < 4; i++) {
      const a = (i + 0.5) / 4 * Math.PI * 2 + Math.PI / 8;
      K.box(F.sub(s + Math.cos(a) * 2.75, t + Math.sin(a) * 2.75, a), -0.25, 0.25, -0.45, 0.45, h0 + 1.0, h0 + 1.8, LIS);
    }
    K.valec(F, s, t, 0.85, h0 + 3.5, h0 + 5.6, 8, LIS);
    K.okna(G, [0.8, 0.35], [0.8, -0.35], { pocet: 1, sirka: 0.45, rady: [[h0 + 3.9, h0 + 5.1]], sklo: SKLO2, ram: null, parapet: false });
    K.rotace(F, s, t, h0 + 5.6, [[1.05, 0], [0.9, 0.5], [0.45, 1.1], [0.2, 1.4]], 8, BRIDL, { buf: 'R' });
    K.jehlan(F, s, t, 0.2, 0.02, h0 + 7.0, h0 + 10.2, 6, KOV, { buf: 'X' });
    K.koule(F, s, t, h0 + 8.0, 0.2, ZLATO);
  }

  // komíny
  for (const [s, t] of [[-8, -12], [8, -12], [-12, 10], [11, 10]]) K.box(F.sub(s, t), -0.45, 0.45, -0.45, 0.45, HM - 1.0, HM + 1.4, '#e0d1c6', { top: '#5a554e' });
}
