// Dům U tří mouřenínů (Goethův dům, Tržiště 377/25), vídeňská secese 1909–1910. Řadový dům mezi domem Bursa / LD Kladno
// (Stará Louka 375, k JJZ) a vyšším domem Continental (Tržiště 378, k SSV). Krémová omítka, světle modré rámy oken,
// přízemí s výlohami, nad ním pás oken v tmavém rámu (arkýřová řada), ve 2. patře průběžný balkon se zlacenými štukovými
// stromky mezi okny, ve 3. a 4. patře střídavé balkonky, břidlicová mansarda se dvěma vysokými štítovými vikýři.
// Model podle fotek z Commons (01, 05, 06, 07, 09: průčelí do Tržiště), ortofota a laseru DMP 1G (vrch ~h 17, tj. ~22 m nad ulicí).
// Rámec K.F: +s = k VJV (ulice Tržiště, průčelí), −s = k ZSZ (svah, zadní fasáda), +t = k SSV (čp. 378), −t = k JJZ (Bursa).
// Terén: ulice h ≈ −5.1, dvůr vzadu h ≈ +2.2 (dům stojí ve svahu).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e9dcc0', ZED2 = '#ddd0b3', TRIM = '#f3eee2', RAM = '#9fb2c4', SKLO = '#4a5866', SKLO2 = '#2f3843';
  const BRID = '#4a5058', BRID2 = '#40464d', SOKL = '#b9ab90', TMAVA = '#2d2a27', ZLATO = '#cfae5a', KOVANI = '#2b2d30';
  const ST = -5.1, E = 12.2, HM = 17.0;                       // ulice, okap, vrch mansardy (nad M.g)

  const P = [[-15.52, 2.93], [-14.09, 1.48], [-13.95, -6.14], [15.52, -6.28], [14.64, 6.27], [-6.68, 4.74], [-8.13, 6.27], [-14.73, 5.62], [-14.68, 4.16]];
  const ULICE = { A: [15.52, -6.28], B: [14.64, 6.27] }, ZADNI = { A: [-14.09, 1.48], B: [-13.95, -6.14] };
  const smer = (W) => { const L = Math.hypot(W.B[0] - W.A[0], W.B[1] - W.A[1]); return { L, d: [(W.B[0] - W.A[0]) / L, (W.B[1] - W.A[1]) / L] }; };
  const bod = (W, u, k = 0) => { const { d } = smer(W); return [W.A[0] + d[0] * u + d[1] * k, W.A[1] + d[1] * u - d[0] * k]; };  // k > 0 ven
  const pas = (W, u0, u1, h, v, od, col) => K.quad('X', F, [...bod(W, u0, od), h], [...bod(W, u1, od), h], [...bod(W, u1, od), h + v], [...bod(W, u0, od), h + v], col);
  const ramG = (W, u) => { const { d } = smer(W); return F.sub(...bod(W, u), Math.atan2(d[1], d[0])); };   // s' podél zdi, −t' ven

  // ===== hmota
  K.hranol(F, P, K.dno, ST + 0.5, SOKL, { vicko: false });
  K.hranol(F, P, ST + 0.5, E, ZED, { vicko: false });
  const LU = smer(ULICE).L;

  // ===== průčelí do Tržiště (5 os, levá osa k JJZ s balkonky nad sebou)
  const OSY = [1.55, 4.05, 6.35, 8.65, 10.95];
  // přízemí: výlohy v tmavém dřevěném rámu, vpravo vchod
  K.okna(F, ULICE.A, ULICE.B, { pozice: [2.2, 6.0], pocet: 2, sirka: 3.2, rady: [[ST + 0.4, ST + 3.4]], sklo: SKLO2, ram: '#4b3424', ramS: 0.16, parapet: false, sviti: 0.8 });
  K.dvere(F, ULICE.A, ULICE.B, 10.0, 1.2, ST + 3.0, { h0: ST, oblouk: 'pul', barva: '#4a3326', ram: TRIM, ramS: 0.25 });
  pas(ULICE, 0, 8.4, ST + 3.5, 0.45, 0.15, '#3a2c22');                       // tmavý nápisový pás nad výlohami
  // 1. patro: pás oken v tmavém rámu (arkýřová řada se segmentovými záklenky)
  K.okna(F, ULICE.A, ULICE.B, { pozice: [1.4, 3.1, 4.8, 6.5, 8.2], pocet: 5, sirka: 1.5, rady: [[ST + 4.3, ST + 6.4]], oblouk: 'seg', sklo: SKLO, ram: TMAVA, ramS: 0.1, parapet: false, od: 0.35 });
  K.box(ramG(ULICE, 4.8), -4.4, 4.4, -0.45, 0, ST + 4.0, ST + 4.3, TMAVA);
  K.box(ramG(ULICE, 4.8), -4.4, 4.4, -0.45, 0, ST + 6.9, ST + 7.2, '#c9b98a');
  K.okna(F, ULICE.A, ULICE.B, { pozice: [11.0], pocet: 1, sirka: 0.8, rady: [[ST + 4.5, ST + 6.3]], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false });
  // 2.–4. patro
  const RADY = [[ST + 7.7, ST + 9.8], [ST + 10.7, ST + 12.8], [ST + 13.7, ST + 15.6]];
  K.okna(F, ULICE.A, ULICE.B, { pozice: OSY, pocet: 5, sirka: 1.15, rady: RADY, sklo: SKLO, ram: RAM, ramS: 0.13, parapet: false, pricle: '#dfe5ea' });
  // průběžný balkon 2. patra a zlacené štukové stromky mezi okny
  { const G = ramG(ULICE, LU / 2); K.box(G, -LU / 2 + 0.3, LU / 2 - 0.3, -0.75, 0, ST + 7.35, ST + 7.6, TRIM);
    K.balustrada(G, [-LU / 2 + 0.3, -0.68], [LU / 2 - 0.3, -0.68], ST + 7.6, 1.0, KOVANI, { krok: 0.25, sokl: false }); }
  for (const u of [2.8, 5.2, 7.5, 9.8]) { const G = ramG(ULICE, u); K.box(G, -0.14, 0.14, -0.08, 0, ST + 8.0, ST + 9.7, ZLATO); K.box(G, -0.3, 0.3, -0.08, 0, ST + 9.0, ST + 9.5, ZLATO); }
  // balkonky: levá osa nad sebou, ostatní střídavě
  const balkonek = (u, h, w = 1.4) => { const G = ramG(ULICE, u); K.box(G, -w / 2, w / 2, -0.7, 0, h - 0.25, h, TRIM); K.balustrada(G, [-w / 2, -0.64], [w / 2, -0.64], h, 0.95, KOVANI, { krok: 0.22, sokl: false });
    for (const s of [-w / 2 + 0.04, w / 2 - 0.04]) K.balustrada(G, [s, -0.64], [s, -0.05], h, 0.95, KOVANI, { krok: 0.22, sokl: false }); };
  balkonek(OSY[0], ST + 10.65, 1.6); balkonek(OSY[0], ST + 13.65, 1.6);
  balkonek(OSY[2], ST + 13.65); balkonek(OSY[4], ST + 10.65); balkonek(OSY[2], ST + 10.65, 1.0); balkonek(OSY[4], ST + 13.65, 1.0);
  // hlavní římsa s konzolkami
  pas(ULICE, 0, LU, E - 0.45, 0.45, 0.35, TRIM);
  for (let u = 0.6; u < LU; u += 1.05) { const G = ramG(ULICE, u); K.box(G, -0.08, 0.08, -0.35, 0, E - 0.75, E - 0.45, TRIM); }

  // ===== zadní fasáda do svahu (bez fotek: jednoduchá okna ve 3 podlažích nad dvorem)
  K.okna(F, ZADNI.A, ZADNI.B, { pocet: 3, okraj: 1.0, sirka: 1.05, rady: [[3.3, 5.0], [6.3, 8.0], [9.3, 11.0]], sklo: SKLO, ram: TRIM, ramS: 0.1, parapet: false });
  K.okna(F, [-15.52, 2.93], ZADNI.A, { pocet: 1, sirka: 0.7, rady: [[6.3, 8.0], [9.3, 11.0]], sklo: SKLO, ram: TRIM, ramS: 0.1, parapet: false });
  pas(ZADNI, 0, smer(ZADNI).L, E - 0.4, 0.4, 0.25, TRIM);

  // ===== mansarda: strmé plochy k ulici a do svahu, ploché temeno; u sousedů (štítové zdi) jen svislé dozdívky
  const hrany = K.hrany(F, P).filter((e) => e.soused < 0.5 && e.L > 0.8);
  const hl = 2.1;
  let Q = K.ccw(P);
  const orez = (Q, e) => {                                   // ponech body ve vzdálenosti ≥ hl dovnitř od hrany e
    const f = (p) => -((p[0] - e.A[0]) * e.n[0] + (p[1] - e.A[1]) * e.n[1]) - hl, out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out;
  };
  for (const e of hrany) Q = orez(Q, e);
  K.hranol(F, Q, E - 0.1, HM, K.sv(ZED, 0.9), { vicko: false });     // štítové zdi nad okapem (u sousedů stejně vysokých)
  K.deska(F, Q, HM, BRID2, { buf: 'R' });
  K.sedlo(F, -11.5, 11.0, -4.6, 4.0, HM, 1.4, BRID, { valba: [2.5, 2.5], presah: 0.1 });   // nízký hřeben na temeni (orto: šedé sedlové díly)
  const aw = [1, F.P(0, 0, HM)[1], F.P(0, 0, E)[1], 0];
  for (const e of hrany) {
    // body temene na odsazené přímce hrany: krajní podél hrany
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L];
    const na = Q.filter((p) => Math.abs(-((p[0] - e.A[0]) * e.n[0] + (p[1] - e.A[1]) * e.n[1]) - hl) < 0.05);
    if (na.length < 2) continue;
    na.sort((p, q) => (p[0] - e.A[0]) * d[0] + (p[1] - e.A[1]) * d[1] - ((q[0] - e.A[0]) * d[0] + (q[1] - e.A[1]) * d[1]));
    const a2 = na[0], b2 = na[na.length - 1], pr = 0.3;
    const A0 = [e.A[0] + e.n[0] * pr, e.A[1] + e.n[1] * pr], B0 = [e.B[0] + e.n[0] * pr, e.B[1] + e.n[1] * pr];
    K.quad('R', F, [...A0, E - 0.1], [...B0, E - 0.1], [...b2, HM], [...a2, HM], BRID, aw);
    const np = K.ccw(P).length, ri = new Set(hrany.map((q) => q.i));       // dozdívky jen u štítových zdí
    if (!ri.has((e.i + np - 1) % np)) K.tri('X', F, [...e.A, E], [...a2, HM], [...a2, E], K.sv(ZED, 0.85));
    if (!ri.has((e.i + 1) % np)) K.tri('X', F, [...e.B, E], [...b2, E], [...b2, HM], K.sv(ZED, 0.85));
  }
  K.rimsa(F, Q, HM - 0.12, 0.15, 0.08, '#3a3f45');

  // vikýře do ulice: dva vysoké štítové (bílé) a dva malé mezi nimi
  for (const u of [OSY[0], OSY[3]]) {
    const { d } = smer(ULICE), [s, t] = bod(ULICE, u, -0.9), G = F.sub(s, t, Math.atan2(d[1], d[0]));   // s' podél zdi, −t' ven
    K.box(G, -0.95, 0.95, -0.1, 1.9, E - 0.2, E + 2.6, TRIM);
    K.okna(G, [-0.95, -0.1], [0.95, -0.1], { pocet: 1, sirka: 1.0, rady: [[E + 0.3, E + 2.2]], sklo: SKLO, ram: RAM, ramS: 0.08, parapet: false, pricle: '#dfe5ea' });
    K.stit(G, [-0.95, -0.1], [0.95, -0.1], E + 2.6, 1.6, TRIM, 'troj', { tl: 0.3, od: -0.05, rimsa: false });
    K.sedlo(G, -0.95, 0.95, -0.1, 2.6, E + 2.6, 1.55, BRID, { osa: 't', presah: 0.15, stit: TRIM });
  }
  for (const u of [OSY[1], OSY[2]]) { const [s, t] = bod(ULICE, u, -1.0); K.vikyr(F, s, t, -Math.PI / 2, 1.0, 1.2, E + 0.4, 1.3, TRIM, BRID, { ram: RAM }); }
  // vikýře do svahu
  for (const u of [1.6, 4.0, 6.3]) { const [s, t] = bod(ZADNI, u, -1.0); K.vikyr(F, s, t, Math.PI / 2, 1.0, 1.2, E + 0.4, 1.3, ZED2, BRID, { ram: null }); }
  // zlacené figury mouřenínů na nároží římsy (štuk) – jen náznak
  for (const u of [0.25, LU - 0.25]) { const [s, t] = bod(ULICE, u, 0.1); K.socha(F, s, t, E - 0.1, 0.9, ZLATO); }

  // komíny a světlík na temeni
  for (const [s, t] of [[-9, -3.5], [2, 3.2], [9, -4.2]]) K.box(F.sub(s, t), -0.35, 0.35, -0.45, 0.45, HM - 0.3, HM + 1.0, '#a39686', { top: '#4e4a45' });
  K.box(F.sub(-2, -1), -1.5, 1.5, -1.0, 1.0, HM, HM + 0.45, '#8f9aa3', { top: '#7f8c96' });
}
