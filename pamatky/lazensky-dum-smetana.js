// Lázeňský dům Smetana (vila Smetana, Krále Jiřího 1096/7), kolem 1900, eklektismus se secesí. Modelář: modelar-u.
// Broskvově růžová omítka s bílými šambránami, kamenný sokl, hnědočervené taškové střechy; na jižním nároží průčelí
// válcová věžička na krakorci s otevřenou dřevěnou červenou galerií a zelenou kuželovou (glazované tašky) špicí,
// velký štít uprostřed průčelí s segmentovým nástavcem, arkýř se zelenou listovou secesní výzdobou, dlouhý červený dřevěný
// balkon, lodžie; na jižním čele štít, na zadní straně hrázděný štít. Před jižním čelem nízké křídlo s terasou (trávník).
// Podle fotek z Commons (07 a 01 průčelí, 03/08 věžička, 09 jižní čelo s hrázděným štítem, 10 se sousední vilou Vyšehrad),
// ortofota a laseru (medián 19,3 m, p90 23,2 m, max 25,2 m; nízké křídlo ~3,5 m). Rámec K.F: +s = SSV, −s = JJZ (k divákovi),
// −t = VJV (průčelí k ulici), +t = ZSZ (zadní strana, k divákovi).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e6bea3', ZED2 = '#dcae92', BILA = '#ece5d6', KAMEN = '#9b8b74', TASKY = '#8e4a36', TASKY2 = '#7f4231';
  const ZELENA = '#5e8a68', LIST = '#6e9a6a', DREVO = '#8a3b2e', HRAZ = '#5a3328', SKLO = '#46525f', SKLO2 = '#323b46';
  const E = 14.5, HR = 23.0, SOK = 2.4;                             // okap, hřeben, kamenný sokl (suterén)
  const R = [[3.4, 5.6], [6.6, 8.6], [9.8, 11.8], [13.1, 14.6]];   // okna po patrech
  const VT = [-4.7, -7.75], VR = 1.9;                               // věžička: střed, poloměr

  // hlavní dům a nízké jižní křídlo (půdorys z dat rozdělený u jižního čela, rámec K.F)
  const PD = K.ccw([[-6.2, -7.9], [7.67, -7.94], [7.68, -6.36], [12.41, -6.38], [12.36, 6.14], [6.23, 6.12], [6.21, 6.89], [-0.55, 7.03],
    [-0.56, 6.42], [-2.77, 6.43], [-2.79, 8.59], [-6.37, 8.71], [-6.45, 1.5]]);
  const PK = K.ccw([[-12.41, 8.94], [-12.41, -7.27], [-11.5, -7.7], [-6.2, -7.95], [-6.45, 1.5], [-8.44, 1.47], [-8.33, 8.89]]);

  // okno s bílou šambránou (zeď A -> B, vnějšek vpravo, u od A)
  const okno = (A, B, u, r, o = {}) => K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: o.w ?? (o.dvoj ? 1.7 : 1.05), rady: [r], sklo: SKLO, ram: BILA, ramS: 0.16, pricle: BILA, parapet: true, od: 0.05, oblouk: o.oblouk });
  // dřevěný červený balkon na zdi A -> B od u0 do u1, podlaha h
  const balkon = (A, B, u0, u1, h, hl = 1.0) => {
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), G = F.sub(A[0], A[1], ang);
    K.box(G, u0, u1, -hl, 0, h - 0.22, h, DREVO);
    for (let u = u0 + 0.5; u < u1 - 0.2; u += 1.6) K.tram(G, [u, -hl + 0.15, h - 0.2], [u, 0, h - 1.1], 0.14, 0.14, DREVO);
    K.box(G, u0, u1, -hl, -hl + 0.08, h, h + 0.95, DREVO);
    K.box(G, u0, u0 + 0.08, -hl, 0, h, h + 0.95, DREVO); K.box(G, u1 - 0.08, u1, -hl, 0, h, h + 0.95, DREVO);
    K.box(G, u0, u1, -hl - 0.03, -hl + 0.12, h + 0.95, h + 1.05, '#6e2f25');
  };
  const listy = (A, B, u, w, h0, h1, od = 0.07) => K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [[h0, h1]], sklo: LIST, ram: null, parapet: false, sviti: 0, od });

  // ===== 1) nízké jižní křídlo s terasou =====
  K.hranol(F, PK, K.dno, 3.2, ZED, { vicko: false, zed: ZED2 });
  K.rimsa(F, PK, 2.9, 0.3, 0.15, BILA);
  K.deska(F, K.odsad(PK, -0.15), 3.2, '#6f8c4e');
  K.box(F, -10.6, -9.0, -1.0, 2.6, 3.2, 3.75, '#c9d2d4', { top: '#7d93a3' });   // prosklený světlík
  for (const e of K.hrany(F, PK)) {
    if (e.L < 1.5) continue;
    K.balustrada(F, e.A, e.B, 3.2, 0.9, '#8f9396', { krok: 1.2, sokl: false });
    if (e.divak > -0.5 || e.n[1] < -0.8) K.okna(F, e.A, e.B, { rozestup: 2.4, sirka: 1.4, okraj: 0.8, rady: [[0.7, 2.3]], oblouk: 'seg', sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false });
  }

  // ===== 2) hlavní dům: sokl, zdi, římsy =====
  K.hranol(F, PD, K.dno, SOK, KAMEN, { vicko: false });
  K.hranol(F, PD, SOK, E, ZED, { vicko: false });
  K.rimsa(F, PD, SOK - 0.1, 0.22, 0.1, BILA);
  K.rimsa(F, PD, E - 0.4, 0.4, 0.5, BILA);

  // průčelí VJV (−t)
  const FA = [-6.2, -7.9], FB = [7.67, -7.94], uF = (s) => s + 6.2;
  {
    for (const s of [-2.3, 4.9]) { okno(FA, FB, uF(s), R[0], { dvoj: true, oblouk: 'seg' }); okno(FA, FB, uF(s), R[1], { dvoj: true }); okno(FA, FB, uF(s), R[2], { dvoj: true }); }
    K.okna(F, FA, FB, { pozice: [uF(-2.3), uF(-1.3), uF(0.6), uF(1.5)].map((u) => u - 0.4), pocet: 4, sirka: 0.7, rady: [[13.1, 14.3]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
    K.okna(F, FA, FB, { pozice: [uF(3.0), uF(4.0)], pocet: 2, sirka: 0.7, rady: [[13.1, 14.3]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
    K.okna(F, FA, FB, { pozice: [uF(1.2), uF(2.2)], pocet: 2, sirka: 0.75, rady: [[17.0, 18.6]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.3 });
    // suterén s obloukovými okny a vchod
    K.okna(F, FA, FB, { pozice: [uF(-2.3), uF(4.9)], pocet: 2, sirka: 1.5, rady: [[0.5, 1.9]], oblouk: 'seg', sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false });
    // arkýř uprostřed s listovou výzdobou a nápisem
    const G = F.sub(1.3, -7.9, 0);
    K.box(G, -1.7, 1.7, -0.85, 0, R[0][1] + 0.3, R[2][1] + 0.3, ZED, { top: BILA });
    K.box(G, -1.8, 1.8, -0.95, 0, R[2][1] + 0.3, R[2][1] + 0.55, BILA);
    K.jehlan(G, 0, -0.1, 0.6, 1.75, R[0][1] - 0.8, R[0][1] + 0.3, 6, LIST, { buf: 'X', rot: 0 });
    for (const r of [R[1], R[2]]) K.okna(G, [-1.7, -0.85], [1.7, -0.85], { pozice: [1.7], pocet: 1, sirka: 1.9, rady: [r], sklo: SKLO, ram: BILA, ramS: 0.16, pricle: BILA, parapet: false });
    K.okna(F, FA, FB, { pozice: [uF(1.3)], pocet: 1, sirka: 2.0, rady: [[3.0, 5.0]], oblouk: 'seg', sklo: SKLO, ram: BILA, ramS: 0.2, pricle: BILA, parapet: false });
    listy(FA, FB, uF(1.3), 3.6, 4.9, 5.4, 0.08);
    // dlouhý červený balkon od věžičky přes štít
    balkon(FA, FB, uF(-3.2), uF(5.9), 12.5, 1.1);
    // pravý ustupující díl (t −6.36): lodžie a balkony
    const PA = [7.68, -6.36], PB = [12.41, -6.38];
    for (const [i, r] of R.entries()) {
      if (i === 1 || i === 2) K.okna(F, PA, PB, { pozice: [2.4], pocet: 1, sirka: 2.6, rady: [[r[0] - 0.6, r[1] + 0.1]], oblouk: 'seg', sklo: ZED2, ram: BILA, ramS: 0.2, parapet: false, sviti: 0, od: 0.03 });
      okno(PA, PB, 2.4, r, { w: 1.0 });
    }
    balkon(PA, PB, 0.6, 4.2, R[0][0] - 0.1, 1.2);
    K.balustrada(F, [8.2, -6.7], [12.0, -6.7], R[2][0] - 0.1, 0.9, '#2b2c2f', { krok: 0.25, sokl: false });
    K.box(F, 7.9, 12.3, -7.4, -6.36, R[2][0] - 0.35, R[2][0] - 0.1, BILA);
  }

  // ostatní strany: jižní čelo (k divákovi), zadní ZSZ, severní
  for (const e of K.hrany(F, PD)) {
    if (e.L < 1.4) continue;
    if (e.n[1] < -0.8) continue;
    const vid = e.divak > -0.3;
    if (e.n[0] < -0.8 && e.L > 6) {                                  // jižní čelo: 3 osy pod štítem, zadní díl s lodžií
      const uj = (t) => Math.abs(t - e.A[1]);
      for (const t of [-5.6, -3.4, -1.2]) { okno(e.A, e.B, uj(t), R[0], { oblouk: 'seg' }); okno(e.A, e.B, uj(t), R[1]); okno(e.A, e.B, uj(t), R[2]); }
      okno(e.A, e.B, uj(-3.4), [15.4, 17.6], { dvoj: true, oblouk: 'pul' });
      okno(e.A, e.B, uj(-3.4), R[3]);
      for (const t of [2.6, 6.2]) for (const r of R.slice(0, 3)) okno(e.A, e.B, uj(t), r);
      balkon(e.A, e.B, uj(0.4), uj(3.0), R[2][0] - 0.3, 1.0);
      continue;
    }
    const z = { rozestup: 2.8, sirka: 1.05, okraj: 0.9, sklo: SKLO, ram: BILA, ramS: 0.14, pricle: vid ? BILA : false, parapet: vid };
    if (e.L < 3.4) { delete z.rozestup; z.pocet = 1; z.okraj = 0.3; z.sirka = Math.min(1.0, e.L * 0.45); }
    K.okna(F, e.A, e.B, { ...z, rady: R.slice(0, 3) });
    K.okna(F, e.A, e.B, { ...z, rady: [[0.6, 1.8]], oblouk: 'seg', sklo: SKLO2, pricle: false, parapet: false });
  }

  // ===== 3) střechy =====
  K.sedlo(F, -6.2, 12.4, -7.9, 6.1, E, HR - E, TASKY, { valba: [3.0, 4.5], presah: 0.55 });
  // jižní štít (příčná střecha nad jižní částí čela)
  {
    K.sedlo(F, -6.2, -0.5, -7.9, 0.2, E, 7.6, TASKY, { osa: 's', presah: 0.6, valba: [0, 0], stit: false });
    K.stit(F, [-6.2, 0.2], [-6.2, -7.9], E - 0.3, 7.6, ZED, 'troj', { tl: 0.4, od: -0.2, lem: BILA });
  }
  // velký štít průčelí s segmentovým nástavcem
  {
    const a = -2.6, b = 5.9, c = (a + b) / 2;
    K.sedlo(F, a, b, -7.9, -0.5, E, 8.3, TASKY, { osa: 't', presah: 0.6, valba: [0, 0], stit: false });
    K.stit(F, [a, -7.9], [b, -7.9], E - 0.3, 8.0, ZED, 'troj', { tl: 0.4, od: -0.2, lem: BILA });
    const G = F.sub(c, -7.9, 0);
    K.box(G, -1.1, 1.1, -0.35, 0.6, E + 6.6, E + 8.6, ZED);
    K.stit(G, [-1.2, -0.35], [1.2, -0.35], E + 8.6, 0.9, BILA, 'pul', { tl: 0.9, od: 0, rimsa: false });
    K.koule(G, 0, 0.1, E + 9.4, 0.25, BILA);
    for (const x of [-4.0, 4.0]) K.koule(G, x, -0.1, E + 0.2, 0.25, BILA);
  }
  // hrázděný štít na zadní straně (ZSZ) u jižního nároží
  {
    const a = -6.4, b = -0.6, he = 13.0, v = 8.6;
    K.sedlo(F, a, b, 1.0, 8.7, he, v, TASKY2, { osa: 't', presah: 0.3, valba: [0, 0], stit: false });
    const A = [b, 8.7], B = [a, 8.7], L = b - a;
    K.stit(F, A, B, he - 0.3, v, '#efe8d8', 'troj', { tl: 0.4, od: -0.2, rimsa: false });
    const T = (u, h) => [b - u, 8.7 + 0.24, h];
    const tr = (u0, h0, u1, h1) => K.tram(F, T(u0, h0), T(u1, h1), 0.18, 0.05, HRAZ);
    const hv = (u) => he + v * (1 - Math.abs(u - L / 2) / (L / 2)) - 0.3;
    for (const h of [he, he + 2.8, he + 5.6]) { const w = (L / 2) * (1 - (h - he) / v); tr(L / 2 - w + 0.15, h, L / 2 + w - 0.15, h); }
    for (const u of [0.8, L / 2, L - 0.8]) tr(u, he, u, hv(u));
    tr(0.8, he, L / 2, he + 2.8); tr(L - 0.8, he, L / 2, he + 2.8);
    K.okna(F, A, B, { pozice: [L / 2 - 0.7, L / 2 + 0.7], pocet: 2, sirka: 0.9, rady: [[he + 0.6, he + 2.4]], sklo: SKLO, ram: '#efe8d8', ramS: 0.08, parapet: false, od: 0.27 });
    K.okna(F, A, B, { pozice: [L / 2], pocet: 1, sirka: 0.7, rady: [[he + 3.4, he + 4.8]], sklo: SKLO, ram: '#efe8d8', ramS: 0.08, parapet: false, od: 0.27 });
  }
  // vikýře a komíny
  K.vikyr(F, 9.5, -6.38 + 1.2, Math.PI, 1.6, 1.4, E - 0.1, 1.6, ZED, TASKY2, { ram: BILA });
  K.vikyr(F, 4.5, 6.1 - 1.2, 0, 1.6, 1.4, E - 0.1, 1.6, ZED, TASKY2, { ram: BILA });
  for (const [s, t, h] of [[-3.5, -1.5, HR + 1.2], [5.5, 1.5, HR + 1.4], [10.0, 2.5, HR - 0.5]]) K.box(F.sub(s, t), -0.45, 0.45, -0.4, 0.4, HR - 3.5, h, ZED2, { top: '#3d3a36' });

  // ===== 4) věžička na jižním nároží průčelí =====
  {
    const [s, t] = VT, n = 12;
    const O = (r) => Array.from({ length: n }, (_, i) => [s + Math.cos(i / n * Math.PI * 2) * r, t + Math.sin(i / n * Math.PI * 2) * r]);
    const h0 = R[0][0] - 0.4, hG = 12.5, hS = 15.6;
    K.valec(F, s, t, 0.45, SOK, h0 - 0.8, 10, BILA);                              // sloupek pod krakorcem
    K.box(F.sub(s, t), -0.9, 0.9, -0.9, 0.9, K.dno, SOK, KAMEN);
    K.rotace(F, s, t, h0 - 1.2, [[0.5, 0], [1.3, 0.5], [VR + 0.15, 1.1], [VR + 0.15, 1.3]], n, LIST, { buf: 'X' });   // krakorec s listy
    K.hranol(F, O(VR), h0, hG, ZED, { vicko: false });
    K.rimsa(F, O(VR), hG - 0.3, 0.3, 0.35, BILA);
    K.hrany(F, O(VR)).forEach((e, i) => {
      if (e.n[1] > 0.5 && e.n[0] > 0) return;                         // do domu
      if (i % 2 === 0) for (const r of R.slice(0, 3)) K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.7, okraj: 0.1, rady: [r], sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false });
    });
    // otevřená dřevěná galerie
    K.hranol(F, O(VR + 0.25), hG, hG + 0.2, DREVO, { vicko: DREVO });
    for (let i = 0; i < n; i += 2) { const a = i / n * Math.PI * 2; K.box(F.sub(s + Math.cos(a) * (VR + 0.1), t + Math.sin(a) * (VR + 0.1), a), -0.1, 0.1, -0.1, 0.1, hG, hS, DREVO); }
    const OG = O(VR + 0.15);
    for (let i = 0; i < n; i++) K.balustrada(F, OG[i], OG[(i + 1) % n], hG + 0.2, 0.9, DREVO, { krok: 0.3, sokl: false });
    K.hranol(F, O(VR - 0.6), hG + 0.2, hS, '#a77a62', { vicko: false });
    K.hranol(F, O(VR + 0.25), hS - 0.35, hS, DREVO, { vicko: false });
    // zelená kuželová špice (osmiboká)
    K.jehlan(F, s, t, VR + 0.55, 0.01, hS, hS + 7.6, 8, ZELENA, { rot: Math.PI / 8 });
    K.koule(F, s, t, hS + 7.5, 0.22, '#3a3d3a');
    K.box(F.sub(s, t), -0.03, 0.03, -0.03, 0.03, hS + 7.8, hS + 9.0, '#3a3d3a');
  }
}
