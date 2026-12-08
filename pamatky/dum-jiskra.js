// Dům Jiskra (Stadt Mailand, dnes hotel Alisa), Mariánskolázeňská 301/1, 1893–95 (E. Grimm, A. Bayer), pozdní historismus / neobaroko.
// Řadový dům na úzké hluboké parcele mezi penzionem Astra (SZ, nižší) a Quisisana Palace (JV, vyšší). Průčelí do Mariánskolázeňské
// a k Teplé míří na JZ – k divákovi mapy. Čtyřosé, krémové, bohatý štuk: přízemí s pásovou bosáží, segmentovým portálem uprostřed
// a dvěma okny, kamenný sokl; v 1. patře balkon před středními osami, ve 2. patře balkon přes celou šíři na pěti konzolách, okna
// 2. patra se segmentovými frontony, 3. patro pod pásem štukových festonů a maskaronů, korunní římsa. Nad ní mansarda: uprostřed
// vikýř se dvěma okny, volutovým štítem a zelenou (patina) bání s lucernou a hrotem, po stranách samostatné vikýře s hrotitými
// stříškami. Podle fotek z Commons (01, 05, 07 průčelí; 06, 08 šikmo), ortofota a laseru DMP 1G (medián 22,4, max 25,3 m).
// Rámec K.F: +s = k SV (dvůr, muzeum), −s = průčelí do ulice, +t = k SZ (Astra), −t = k JV (Quisisana).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e2d3ae', STUK = '#efe6cf', STUK2 = '#d6c49c', SOKL = '#a29e96', SKLO = '#3d4853', ZELEZO = '#3c3d40';
  const MANS = '#5d6a6a', PATINA = '#6f9686', HROT = '#a8613f', DVERE = '#4a2f24', ZED2 = '#d4c4a0', PLECH = '#6c7474';
  const E = 19.3;                                  // korunní římsa (vršek) nad ulicí
  const MT = E + 3.5, RH = E + 5.3;                // vršek mansardy, hřeben horní plochy (laser max 25,3)

  // ===== hmota: půdorys z dat (lichoběžník, průčelí šikmo podle ulice)
  const P = K.pudorys(0, F);
  K.hranol(F, P, K.dno, 1.25, SOKL, { vicko: false });
  K.hranol(F, P, 1.25, E, ZED, { vicko: MANS });

  const dirOf = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return { L, d: [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ang: Math.atan2(B[1] - A[1], B[0] - A[0]) }; };
  const subOn = (A, B, u) => { const { d, ang } = dirOf(A, B); return F.sub(A[0] + d[0] * u, A[1] + d[1] * u, ang); };   // s' podél zdi, −t' ven
  const pas = (A, B, h, v, k, col = STUK, u0 = 0, u1 = null) => { const { L } = dirOf(A, B); K.box(subOn(A, B, 0), u0, u1 ?? L, -k, 0.02, h, h + v, col); };
  const zabradli = (G, u0, u1, k, h) => {          // kované zábradlí: tmavá deska s madlem
    K.box(G, u0, u1, -k, -k + 0.04, h + 0.1, h + 0.85, ZELEZO);
    K.box(G, u0, u1, -k - 0.02, -k + 0.08, h + 0.85, h + 0.92, ZELEZO);
    for (const u of [u0, u1]) K.box(G, u - 0.03, u + 0.03, -k, 0.0, h, h + 0.9, ZELEZO);
  };

  // ===== průčelí (FA = SZ roh u Astry -> FB = JV roh u Quisisany), vnějšek −s
  const FA = [-6.71, 5.02], FB = [-9.59, -4.55];
  const { L } = dirOf(FA, FB);                      // ~10 m
  const OSY = [1.45, 3.85, 6.25, 8.65].map((u) => u * L / 10.1);
  const G0 = subOn(FA, FB, 0);
  // sokl z žuly s mřížemi suterénu, přízemí s pásovou bosáží
  K.box(G0, 0, L, -0.12, 0.02, K.dno, 1.25, SOKL);
  for (const u of [OSY[0] + 0.4, OSY[3] - 0.4]) K.box(subOn(FA, FB, u), -0.6, 0.6, -0.14, 0.0, 0.25, 1.05, ZELEZO);
  K.pasy(F, FA, FB, 1.25, 5.4, 0.42, STUK2);
  K.okna(F, FA, FB, { pozice: [OSY[0] + 0.4, OSY[3] - 0.4], pocet: 2, sirka: 1.25, rady: [[2.0, 4.3]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.14, parapet: true, pricle: '#f2efe6' });
  K.dvere(F, FA, FB, L / 2, 1.45, 3.6, { h0: 0.1, oblouk: 'pul', barva: DVERE, ram: STUK, ramS: 0.3 });
  K.box(subOn(FA, FB, L / 2), -1.1, 1.1, -0.16, 0.02, 4.4, 5.3, STUK);                     // kartuš nad portálem
  pas(FA, FB, 5.4, 0.35, 0.25);
  // 1. patro: okna s nadokenními římsami, balkon před středními osami na konzolách
  K.okna(F, FA, FB, { pozice: OSY, pocet: 4, sirka: 1.15, rady: [[6.5, 8.9]], sklo: SKLO, ram: STUK, ramS: 0.15, parapet: true, pricle: '#f2efe6' });
  for (const u of OSY) K.box(subOn(FA, FB, u), -0.85, 0.85, -0.22, 0.02, 9.1, 9.4, STUK);
  {
    const u0 = OSY[1] - 0.95, u1 = OSY[2] + 0.95;
    K.box(G0, u0, u1, -0.85, 0.02, 6.0, 6.25, STUK);
    for (const u of [u0 + 0.3, (u0 + u1) / 2, u1 - 0.3]) K.box(G0, u - 0.14, u + 0.14, -0.75, 0.02, 5.2, 6.0, STUK);
    zabradli(G0, u0 + 0.05, u1 - 0.05, 0.8, 6.25);
  }
  // 2. patro: balkon přes celou šíři na pěti konzolách, okna se segmentovými frontony
  K.box(G0, 0.15, L - 0.15, -0.95, 0.02, 9.8, 10.1, STUK);
  for (let i = 0; i < 5; i++) { const u = 0.4 + i * (L - 0.8) / 4; K.box(G0, u - 0.15, u + 0.15, -0.85, 0.02, 9.0, 9.8, STUK); }
  for (const u of OSY) zabradli(G0, u - 0.95, u + 0.95, 0.9, 10.1);
  K.okna(F, FA, FB, { pozice: OSY, pocet: 4, sirka: 1.15, rady: [[10.4, 12.7]], oblouk: 'seg', sklo: SKLO, ram: STUK, ramS: 0.15, parapet: false, pricle: '#f2efe6' });
  for (const u of OSY) { const G = subOn(FA, FB, u); K.box(G, -0.9, 0.9, -0.25, 0.02, 13.0, 13.25, STUK); K.box(G, -0.4, 0.4, -0.18, 0.02, 13.25, 13.65, STUK2); }
  // lizény mezi osami přes 2. a 3. patro
  K.pilastry(F, FA, FB, [0.25, (OSY[0] + OSY[1]) / 2, (OSY[1] + OSY[2]) / 2, (OSY[2] + OSY[3]) / 2, L - 0.25], 0.38, 0.1, 10.1, 17.0, STUK2);
  // 3. patro, pás štuku (festony, maskarony), korunní římsa
  K.okna(F, FA, FB, { pozice: OSY, pocet: 4, sirka: 1.15, rady: [[14.2, 16.3]], sklo: SKLO, ram: STUK, ramS: 0.15, parapet: true, pricle: '#f2efe6' });
  K.box(G0, 0, L, -0.08, 0.02, 16.6, 18.2, STUK);
  for (let u = 0.6; u < L - 0.3; u += 1.2) K.box(G0, u - 0.22, u + 0.22, -0.2, 0.02, 16.9, 17.9, STUK2);
  pas(FA, FB, 18.2, 0.35, 0.3); pas(FA, FB, 18.55, 0.75, 0.6);

  // ===== boky a dvůr (střídmě)
  for (const e of K.hrany(F, P)) {
    if (e.L < 3 || e.n[0] < -0.8) continue;        // průčelí už je
    if (e.n[0] > 0.8) {                           // zadní zeď do dvora (SV, odvrácená)
      K.okna(F, e.A, e.B, { rady: [[2.2, 4.2], [6.6, 8.8], [10.5, 12.6], [14.2, 16.2]], rozestup: 2.6, sirka: 1.05, sklo: SKLO, ram: STUK, ramS: 0.12, parapet: false });
      pas(e.A, e.B, E - 0.5, 0.5, 0.35);
    }
    // boční zdi: k Astře (nižší, SZ) nad její střechou holá štítová zeď, ke Quisisaně schovaná
  }

  // ===== mansarda: strmá plocha do ulice a do dvora, k sousedům požární zdi, nahoře nízká plocha
  const RA = [9.16, -5.42], RB = [9.59, 5.58];
  const toward = (X, Y, k) => { const l = Math.hypot(Y[0] - X[0], Y[1] - X[1]); return [X[0] + (Y[0] - X[0]) * k / l, X[1] + (Y[1] - X[1]) * k / l]; };
  const KM = 1.9;
  const FA2 = toward(FA, RB, KM), FB2 = toward(FB, RA, KM), RA2 = toward(RA, FB, KM), RB2 = toward(RB, FA, KM);
  const aw = [1, F.P(0, 0, MT)[1], F.P(0, 0, E)[1], 0];
  K.quad('R', F, [FA[0] - 0.25, FA[1], E], [FB[0] - 0.25, FB[1], E], [...FB2, MT], [...FA2, MT], MANS, aw);
  K.quad('R', F, [...RA, E], [...RB, E], [...RB2, MT], [...RA2, MT], MANS, aw);
  K.quad('X', F, [...RB, E], [...FA, E], [...FA2, MT], [...RB2, MT], K.sv(ZED2, 0.95));       // požární zeď k Astře
  K.quad('X', F, [...FB, E], [...RA, E], [...RA2, MT], [...FB2, MT], K.sv(ZED2, 0.9));
  const T = [FA2, FB2, RA2, RB2], cs = T.reduce((a, q) => a + q[0], 0) / 4, ct = T.reduce((a, q) => a + q[1], 0) / 4;
  const R0 = [cs - 4.5, ct], R1 = [cs + 4.5, ct];
  const aw2 = [1, F.P(0, 0, RH)[1], F.P(0, 0, MT)[1], 0];
  K.quad('R', F, [...FB2, MT], [...RA2, MT], [...R1, RH], [...R0, RH], PLECH, aw2);
  K.quad('R', F, [...RB2, MT], [...FA2, MT], [...R0, RH], [...R1, RH], PLECH, aw2);
  K.tri('R', F, [...FA2, MT], [...FB2, MT], [...R0, RH], PLECH, aw2);
  K.tri('R', F, [...RA2, MT], [...RB2, MT], [...R1, RH], PLECH, aw2);
  for (const [s, t] of [[1.5, -3.6], [5.5, 3.4]]) K.box(F, s - 0.3, s + 0.3, t - 0.4, t + 0.4, MT, RH + 0.4, '#9a6a55', { top: '#3d3936' });

  // ===== vikýře
  const C = L / 2;
  // střední: dvě půlkruhová okna, volutový štít s kartuší, za ním zelená báň s lucernou a hrotem
  {
    const G = subOn(FA, FB, C), w = 3.4, hv = 2.7;
    K.box(G, -w / 2, w / 2, 0.15, 2.2, E - 0.2, E + hv, STUK);
    K.okna(G, [-w / 2, 0.15], [w / 2, 0.15], { pozice: [w / 2 - 0.7, w / 2 + 0.7], pocet: 2, sirka: 0.9, rady: [[E + 0.4, E + 1.9]], oblouk: 'pul', sklo: SKLO, ram: STUK2, ramS: 0.12, parapet: false, pricle: '#f2efe6' });
    K.stit(G, [-w / 2, 0.15], [w / 2, 0.15], E + hv, 1.2, STUK, 'vlna', { tl: 0.3, od: -0.05, lem: STUK2 });
    K.box(G, -0.55, 0.55, -0.05, 0.15, E + hv + 0.1, E + hv + 0.9, STUK2);
    const Gd = subOn(FA, FB, C).sub(0, 1.6);
    K.rotace(Gd, 0, 0, E + hv - 0.3, [[1.85, 0], [1.9, 0.35], [1.7, 0.95], [1.25, 1.4], [0.55, 1.75], [0.35, 1.8]], 10, PATINA);
    K.valec(Gd, 0, 0, 0.42, E + hv + 1.5, E + hv + 2.25, 8, HROT);
    K.jehlan(Gd, 0, 0, 0.32, 0, E + hv + 2.25, E + hv + 4.0, 6, HROT);
  }
  // krajní: okno s volutovým štítkem a hrotitou stříškou
  for (const u of [OSY[0], OSY[3]]) {
    const G = subOn(FA, FB, u), w = 1.65, hv = 2.2;
    K.box(G, -w / 2, w / 2, 0.35, 2.1, E - 0.2, E + hv, STUK);
    K.okna(G, [-w / 2, 0.35], [w / 2, 0.35], { pocet: 1, sirka: 0.85, rady: [[E + 0.4, E + 1.85]], sklo: SKLO, ram: STUK2, ramS: 0.1, parapet: false, pricle: '#f2efe6' });
    K.stit(G, [-w / 2, 0.35], [w / 2, 0.35], E + hv, 0.6, STUK, 'vlna', { tl: 0.25, od: -0.05, lem: STUK2 });
    K.sedlo(G, -w / 2, w / 2, 0.4, 2.1, E + hv, 0.6, MANS, { osa: 't', presah: 0.1, stit: false, tasky: false });
    K.jehlan(G, 0, 0.75, 0.42, 0, E + hv + 0.4, E + hv + 1.7, 6, HROT);
  }
}
