// Dům U Pomerančovníku (Zum Pomeranzenbaum, dnes hotel Promenáda), Tržiště 381/31; v ÚSKP jako lázeňský dům Tři jehňátka.
// Barokní dům (1756, po požáru 1759 obnoven), novobarokní fasáda 1908 (L. Steinl). Řadový dům naproti sousoší Nejsvětější
// Trojice: šestiosé růžové průčelí, přízemí s bosáží a třemi oblouky (okno, vchod, široký vchod), nad ním bílý pás;
// 1. a 2. patro členěné bílými pilastry s hlavicemi, mezi okny růžová zrcadla, nad okny 2. patra štukové oblouky a medailony.
// Vysoká střecha z červených tašek: dole tři vikýře s trojúhelnými štíty (střední dvouokenní s nikou se znamením
// pomerančovníku), výš řada menších vikýřů, na severní straně střechy další vikýře. Za předním domem nižší dvorní křídlo
// do svahu s břidlicovou střechou a vikýři, mezi nimi zasklený světlík (bývalý dvůr).
// Podle fotek z Commons (01–05 průčelí do Tržiště), ortofota a laseru DMP 1G (hřeben ~17 m nad ulicí, data top − base 17,8 m).
// Rámec K.F: −s = Tržiště (V), +s = svah (Z), +t = k J (vyšší dům č. 380), −t = k S (dům č. 382).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e6c1ab', BILA = '#f0ebe4', BOS = '#dcb29b', SOKL = '#8c877d', SKLO = '#3f4b57', TASKY = '#984a33', BRID = '#4c535c';
  const HS = -2.7;                                    // ulice před domem (nad M.g)
  const E = HS + 12.0, V1 = 3.4, KM = 1.9, V2 = 1.9;  // okap, mansarda: strmá část, odsazení, horní část

  // ===== přední dům (půdorys z dat bez zubu světlíku)
  const A = [-13.98, 6.49], B = [-14.92, -6.5], C = [1.43, -5.28], D = [1.43, 6.49];   // A -> B = průčelí do Tržiště (vnějšek −s)
  const P = [B, C, D, A];
  K.hranol(F, P, K.dno, E, ZED, { vicko: false });
  const dirOf = (X, Y) => { const L = Math.hypot(Y[0] - X[0], Y[1] - X[1]); return { L, d: [(Y[0] - X[0]) / L, (Y[1] - X[1]) / L], ang: Math.atan2(Y[1] - X[1], Y[0] - X[0]) }; };
  const subOn = (X, Y, u) => { const { d, ang } = dirOf(X, Y); return F.sub(X[0] + d[0] * u, X[1] + d[1] * u, ang); };   // s' podél zdi, −t' ven
  const { L } = dirOf(A, B), G0 = subOn(A, B, 0);
  const POZ = [1.6, 3.6, 5.6, 7.6, 9.6, 11.5];

  // přízemí: sokl, bosáž, tři oblouky
  K.box(G0, 0, L, -0.12, 0.02, K.dno, HS + 0.5, SOKL);
  K.box(G0, 0, L, -0.08, 0.02, HS + 0.5, HS + 4.7, BOS);
  K.pasy(F, A, B, HS + 0.5, HS + 4.7, 0.6, K.sv(BOS, 0.9), { od: 0.1 });
  K.okna(F, A, B, { pozice: [1.7], pocet: 1, sirka: 1.6, rady: [[HS + 1.0, HS + 3.0]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.35, parapet: false, sviti: 0.6, od: 0.12 });
  K.dvere(F, A, B, 4.4, 1.7, HS + 3.0, { h0: HS + 0.15, oblouk: 'pul', barva: '#3a2c24', ram: BILA, od: 0.12 });
  K.dvere(F, A, B, 8.8, 2.8, HS + 2.9, { h0: HS + 0.15, oblouk: 'pul', barva: '#3a2c24', ram: BILA, od: 0.12 });
  K.box(G0, 0, L, -0.3, 0.02, HS + 4.7, HS + 5.25, BILA);
  // patra: bílé pilastry s hlavicemi, růžová zrcadla, okna s bílými rámy
  const PIL = [0.35, 2.6, 4.6, 6.6, 8.6, 10.55, 12.6];
  K.pilastry(F, A, B, PIL, 0.75, 0.14, HS + 5.25, HS + 11.0, BILA);
  K.pilastry(F, A, B, PIL, 0.95, 0.26, HS + 10.6, HS + 11.2, K.sv(BILA, 0.95));
  K.okna(F, A, B, { pozice: POZ, pocet: 6, sirka: 1.05, rady: [[HS + 6.0, HS + 8.0], [HS + 9.0, HS + 10.6]], sklo: SKLO, ram: BILA, ramS: 0.16, parapet: true, pricle: BILA });
  for (const u of POZ) {
    const G = subOn(A, B, u);
    K.box(G, -0.75, 0.75, -0.06, 0.02, HS + 8.35, HS + 8.75, BILA);                 // zrcadlo mezi patry (lem)
    K.box(G, -0.5, 0.5, -0.12, 0.02, HS + 10.95, HS + 11.05, BILA);                 // štukový oblouk nad oknem (náznak)
    K.box(G, -0.2, 0.2, -0.12, 0.02, HS + 11.1, HS + 11.4, BILA);
  }
  // kladí a korunní římsa
  K.box(G0, 0, L, -0.3, 0.02, HS + 11.2, HS + 11.5, BILA);
  K.box(G0, 0, L, -0.6, 0.02, E - 0.3, E, K.sv(BILA, 0.97));
  // severní strana nad nižším sousedem a jižní štítová zeď: bez oken; zadní strana do světlíku jednoduše
  K.zed(F, C, D, HS + 3, E, ZED, 11);

  // ===== mansardová střecha z tašek
  const toward = (X, Y, k) => { const l = Math.hypot(Y[0] - X[0], Y[1] - X[1]); return [X[0] + (Y[0] - X[0]) * k / l, X[1] + (Y[1] - X[1]) * k / l]; };
  const O = K.odsad(P, 0.3), I = K.odsad(P, -KM);
  const aw = [1, F.P(0, 0, E + V1)[1], F.P(0, 0, E)[1], 0];
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', F, [...O[i], E - 0.2], [...O[j], E - 0.2], [...I[j], E + V1], [...I[i], E + V1], TASKY, aw); }
  // horní valba nad vnitřním obdélníkem
  {
    const cs = I.reduce((a, q) => a + q[0], 0) / 4, ct = I.reduce((a, q) => a + q[1], 0) / 4, h1 = E + V1, h2 = h1 + V2;
    const R0 = [cs - 3.5, ct], R1 = [cs + 3.5, ct], aw2 = [1, F.P(0, 0, h2)[1], F.P(0, 0, h1)[1], 0];
    // I = [B', C', D', A'] (proti směru hodin): B'->C' jih? (t < 0 = sever), D'->A' jih
    K.quad('R', F, [...I[0], h1], [...I[1], h1], [...R1, h2], [...R0, h2], TASKY, aw2);
    K.quad('R', F, [...I[2], h1], [...I[3], h1], [...R0, h2], [...R1, h2], TASKY, aw2);
    K.tri('R', F, [...I[1], h1], [...I[2], h1], [...R1, h2], TASKY, aw2);
    K.tri('R', F, [...I[3], h1], [...I[0], h1], [...R0, h2], TASKY, aw2);
    for (const [s, t] of [[-11.5, 2.5], [-6, -2], [-2.5, 3.5]]) K.box(F, s - 0.35, s + 0.35, t - 0.45, t + 0.45, h1, h2 + 0.9, '#d9d2c8', { top: '#3d3936' });
  }
  // vikýře: G na průčelí v místě u, čelo d0 za lícem, okna, štít
  const vikyr = (X, Y, u, w, h0, hz, d0, okna, stit) => {
    const G = subOn(X, Y, u), d1 = d0 + 3.0;
    K.box(G, -w / 2, w / 2, d0, d1, h0, hz, BILA);
    K.okna(G, [-w / 2, d0], [w / 2, d0], { pozice: okna.map((x) => x + w / 2), pocet: okna.length, sirka: 0.85, rady: [[h0 + 0.5, hz - 0.35]], sklo: SKLO, ram: ZED, ramS: 0.12, parapet: false, pricle: BILA });
    if (stit) {
      K.stit(G, [-w / 2, d0], [w / 2, d0], hz, stit, ZED, 'troj', { tl: 0.3, od: -0.05, lem: BILA });
      K.sedlo(G, -w / 2, w / 2, d0, d1, hz, stit, TASKY, { osa: 't', presah: 0.25, stit: false });
    } else K.sedlo(G, -w / 2, w / 2, d0, d1, hz, 0.5, TASKY, { osa: 't', presah: 0.2, stit: BILA });
    return G;
  };
  vikyr(A, B, 2.7, 1.9, E - 0.1, E + 2.5, 0.7, [0], 1.0);
  const Gs = vikyr(A, B, 6.6, 4.4, E - 0.1, E + 2.7, 0.7, [-1.2, 1.2], 1.3);
  K.box(Gs, -0.4, 0.4, 0.6, 0.75, E + 0.6, E + 2.3, BILA);                              // nika se znamením
  K.box(Gs, -0.25, 0.25, 0.55, 0.62, E + 1.0, E + 1.9, '#b9813f');
  vikyr(A, B, 10.4, 1.9, E - 0.1, E + 2.5, 0.7, [0], 1.0);
  for (const u of [3.4, 6.6, 9.8]) vikyr(A, B, u, 1.9, E + V1 - 0.9, E + V1 + 0.9, KM + 0.3, [-0.45, 0.45], 0);
  // vikýře na severní straně (nad nižším sousedem)
  for (const u of [4.5, 9.0]) vikyr(B, C, u, 1.6, E, E + 2.2, 0.5, [0], 0);

  // ===== dvorní křídlo do svahu (půdorys z dat), zasklený světlík
  const P2 = K.pudorys(1, F);
  const H2 = 10.0;
  K.hranol(F, P2, K.dno, H2, ZED, { st: 11, vicko: false });
  K.sedlo(F, 1.43, 14.5, -4.1, 6.45, H2, 4.0, BRID, { osa: 't', valba: [3.0, 0], presah: 0.3, stit: ZED });
  for (const t of [-1.5, 1.5, 4.5]) K.vikyr(F, 13.6, t, -Math.PI / 2, 1.4, 1.8, H2 + 0.5, 1.5, ZED, BRID);
}
