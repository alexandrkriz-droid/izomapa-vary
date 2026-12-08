// Lázeňský dům Horník (dříve Coburg), Mariánskolázeňská 547 (č. o. 28 na portálu), arch. Josef Waldert, novobarokní dům.
// Pětiosé průčelí do Mariánskolázeňské (JZ, k divákovi mapy): sokl se sklepními okénky, přízemí s obloukovými sdruženými okny
// a portálem v ose, nad ním ve středním rizalitu arkýř přes 1.–3. patro s balkonem nahoře, kamenné balkony v 1. patře na
// krajích, litinový balkon přes celou šíři ve 2. patře, ve 3. patře sdružená obloučková okna se štukovými nadokenními
// ozdobami, 4. patro nízké, korunní římsa a mansarda z břidlice s pěti segmentově zaklenutými vikýři (vidět i na ortofotu).
// Podle fotky z Commons (01, průčelí), ortofota a laseru DMP 1G (střecha ~411 m n. m., ulice ~390 m: hřeben ~21 m nad ulicí;
// medián 8,3 m v podkladu je vztažen k terénu svahu za domem). Rámec K.F: −t = ulice (JZ), +s = k JV, +t = k SV (svah).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e6cbae', ORN = '#efe6d6', SOKL = '#c3bbae', SKLO = '#3f4b57', BRID = '#4c535c', PLECH = '#7d8389', LITINA = '#3b3d40';
  const HS = -1.25;                                   // ulice před domem (nad M.g)
  const E = HS + 18.3, TOP = HS + 21.3;               // korunní římsa, rovná část mansardy

  const P = K.pudorys(0, F);
  K.hranol(F, P, K.dno, E, ZED, { vicko: false });
  // zadní strany do svahu a do dvora: okna ze shaderu
  for (const e of K.hrany(F, P)) if (e.divak < 0.2 && e.soused < 0.5 && e.L > 3 && e.n[1] > -0.5) K.zed(F, e.A, e.B, 0, E - 0.4, ZED, 11);

  const dirOf = (X, Y) => { const L = Math.hypot(Y[0] - X[0], Y[1] - X[1]); return { L, d: [(Y[0] - X[0]) / L, (Y[1] - X[1]) / L], ang: Math.atan2(Y[1] - X[1], Y[0] - X[0]) }; };
  const subOn = (X, Y, u) => { const { d, ang } = dirOf(X, Y); return F.sub(X[0] + d[0] * u, X[1] + d[1] * u, ang); };   // s' podél zdi, −t' ven
  // průčelí: krajní části (A..B) a střední rizalit (A2..B2) předsazený o 0,5 m
  const A = [-11.73, -9.37], B = [11.73, -9.96], A2 = [-7.02, -10.03], B2 = [6.97, -10.35];
  const G0 = subOn(A, B, 0), GR = subOn(A2, B2, 0), { L } = dirOf(A, B), LR = dirOf(A2, B2).L, OF = 4.71;
  const OS = [3.0, 7.5, 11.75, 16.0, 20.5];
  const naOse = (u) => (u > OF && u < OF + LR ? [A2, B2, u - OF, 0.06] : [A, B, u, 0.06]);
  const okno = (u, h0, h1, o = {}) => { const [X, Y, uu, od] = naOse(u); K.okna(F, X, Y, { pozice: [uu], pocet: 1, sirka: 1.0, rady: [[h0, h1]], sklo: SKLO, ram: ORN, ramS: 0.14, parapet: true, pricle: '#f2eee6', od, ...o }); };
  const pas = (G, l, h, v, k) => K.box(G, 0, l, -k, 0.02, h, h + v, ORN);

  // sokl a vodorovné pásy
  K.box(G0, 0, L, -0.1, 0.02, K.dno, HS + 1.6, SOKL); K.box(GR, 0, LR, -0.1, 0.02, K.dno, HS + 1.6, SOKL);
  for (const [h, v, k] of [[HS + 5.3, 0.35, 0.18], [HS + 9.2, 0.25, 0.14], [HS + 12.5, 0.25, 0.14], [HS + 15.6, 0.3, 0.16]]) { pas(G0, L, h, v, k); pas(GR, LR, h, v, k); }
  // korunní římsa
  K.box(G0, 0, L, -0.6, 0.02, E - 0.45, E, ORN); K.box(GR, 0, LR, -0.6, 0.02, E - 0.45, E, ORN);
  // okna: sdružená (2 křídla) na osách 1, 2, 4, 5; v ose portál, nad ním arkýř
  for (const u of [OS[0], OS[1], OS[3], OS[4]]) {
    for (const du of [-0.62, 0.62]) {
      okno(u + du, HS + 2.3, HS + 4.3, { oblouk: 'pul', sirka: 0.95 });                 // přízemí
      okno(u + du, HS + 6.2, HS + 8.4, { sirka: 1.0 });                                 // 1. patro
      okno(u + du, HS + 9.8, HS + 11.9, { sirka: 1.0 });                                // 2. patro
      okno(u + du, HS + 13.0, HS + 14.7, { oblouk: 'pul', sirka: 0.95 });               // 3. patro
      okno(u + du, HS + 16.2, HS + 17.4, { sirka: 1.0, parapet: false });               // 4. patro
    }
    const [X, Y, uu] = naOse(u), G = subOn(X, Y, uu);
    K.box(G, -1.55, 1.55, -0.25, 0.02, HS + 8.7, HS + 9.0, ORN);                        // nadokenní římsy
    K.box(G, -1.55, 1.55, -0.25, 0.02, HS + 15.5, HS + 15.6, ORN);
    K.box(G, -0.9, 0.9, -0.2, 0.02, HS + 15.6, HS + 16.0, ORN);                          // štuková kartuš nad 3. patrem
  }
  K.dvere(F, A2, B2, OS[2] - OF, 1.7, HS + 3.9, { h0: HS + 0.4, oblouk: 'pul', barva: '#3d2a20', ram: ORN, ramS: 0.3, od: 0.06 });
  okno(OS[2], HS + 16.2, HS + 17.4, { sirka: 1.0, parapet: false });

  // arkýř v ose (1.–3. patro) s balkonem na střeše
  {
    const G = subOn(A2, B2, OS[2] - OF), w = 3.8, d = 1.0, h0 = HS + 5.4, h1 = HS + 15.2;
    K.box(G, -w / 2, w / 2, -d, 0, h0, h1, ZED);
    K.box(G, -w / 2 - 0.15, w / 2 + 0.15, -d - 0.15, 0, h0 - 0.5, h0, ORN);
    for (const x of [-1.2, 0, 1.2]) K.box(G, x - 0.2, x + 0.2, -d + 0.1, 0, h0 - 1.3, h0 - 0.5, ORN);    // konzoly
    for (const [z0, z1] of [[HS + 6.2, HS + 8.4], [HS + 9.8, HS + 11.9], [HS + 13.0, HS + 14.7]]) {
      K.okna(G, [-w / 2, -d], [w / 2, -d], { pozice: [w / 2], pocet: 1, sirka: 1.1, rady: [[z0, z1]], sklo: SKLO, ram: ORN, ramS: 0.14, parapet: true, pricle: '#f2eee6' });
      K.okna(G, [-w / 2, 0], [-w / 2, -d], { pocet: 1, sirka: 0.5, rady: [[z0, z1]], sklo: SKLO, ram: ORN, ramS: 0.08, parapet: false });
      K.okna(G, [w / 2, -d], [w / 2, 0], { pocet: 1, sirka: 0.5, rady: [[z0, z1]], sklo: SKLO, ram: ORN, ramS: 0.08, parapet: false });
    }
    K.box(G, -w / 2 - 0.1, w / 2 + 0.1, -d - 0.12, 0, h1, h1 + 0.25, ORN);
    K.balustrada(G, [-w / 2, -d], [w / 2, -d], h1 + 0.25, 0.9, ORN, { krok: 0.35 });
  }
  // kamenné balkony v 1. patře na krajích a litinový balkon přes celou šíři ve 2. patře
  for (const u of [OS[0], OS[4]]) {
    const G = subOn(A, B, u);
    K.box(G, -1.9, 1.9, -1.0, 0, HS + 5.6, HS + 5.9, ORN);
    for (const x of [-1.5, 1.5]) K.box(G, x - 0.18, x + 0.18, -0.8, 0, HS + 4.9, HS + 5.6, ORN);
    K.balustrada(G, [-1.9, -1.0], [1.9, -1.0], HS + 5.9, 0.85, ORN, { krok: 0.35 });
  }
  {
    const lit = (G, a, b, d) => {
      K.box(G, a, b, -d, 0, HS + 9.25, HS + 9.45, ORN);
      K.tram(G, [a, -d, HS + 10.35], [b, -d, HS + 10.35], 0.06, 0.08, LITINA);
      K.tram(G, [a, -d, HS + 9.9], [b, -d, HS + 9.9], 0.02, 0.75, K.mix(LITINA, ZED, 0.45));
      for (const x of [a, b]) K.tram(G, [x, -d, HS + 9.9], [x, -0.05, HS + 9.9], 0.02, 0.75, K.mix(LITINA, ZED, 0.45));
    };
    lit(G0, 0.3, OF + 0.1, 1.2); lit(GR, -0.1, OS[2] - OF - 2.0, 0.7); lit(GR, OS[2] - OF + 2.0, LR + 0.1, 0.7); lit(G0, OF + LR - 0.1, L - 0.3, 1.2);
  }

  // ===== mansarda: strmá část k ulici i do svahu, nahoře rovná plechová střecha; dvorní křídlo s rovnou střechou
  const Q = K.ccw([[-11.73, -9.37], [11.73, -9.96], [10.78, 3.73], [-5.84, 5.56]]);
  const O = K.odsad(Q, 0.35), I = K.odsad(Q, -2.4), aw = [1, F.P(0, 0, TOP)[1], F.P(0, 0, E)[1], 0];
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', F, [...O[i], E - 0.15], [...O[j], E - 0.15], [...I[j], TOP], [...I[i], TOP], BRID, aw); }
  K.deska(F, I, TOP, PLECH, { buf: 'R' });
  K.deska(F, [[3.86, 5.17], [9.38, 3.75], [9.4, 10.36], [4.0, 10.36]], E, PLECH, { buf: 'R' });
  for (const [s, t] of [[-6, -2], [1, 0], [7, -3], [6.5, 7]]) K.box(F, s - 0.35, s + 0.35, t - 0.45, t + 0.45, s > 6 && t > 5 ? E : TOP, (s > 6 && t > 5 ? E : TOP) + 1.1, '#b9ad9c', { top: '#3d3936' });
  // pět vikýřů se segmentovým záklenkem v osách
  for (const u of OS) {
    const [X, Y, uu] = naOse(u), G = subOn(X, Y, uu), w = 2.6, d0 = 0.9, d1 = 3.2, hz = E + 2.1;
    K.box(G, -w / 2, w / 2, d0, d1, E - 0.2, hz, ORN);
    K.okna(G, [-w / 2, d0], [w / 2, d0], { pozice: [w / 2 - 0.5, w / 2 + 0.5], pocet: 2, sirka: 0.75, rady: [[E + 0.4, E + 1.8]], sklo: SKLO, ram: ZED, ramS: 0.1, parapet: false });
    K.stit(G, [-w / 2, d0], [w / 2, d0], hz, 0.9, ORN, 'pul', { tl: 0.35, od: -0.05, lem: ZED });
    K.sedlo(G, -w / 2, w / 2, d0, d1, hz, 0.8, PLECH, { osa: 't', presah: 0.1, stit: false, tasky: false });
  }
}
