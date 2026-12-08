// Dům Heluan (Heluán, původně Russische Krone), Tržiště 387/41, italská novorenesance 1893–1895 (ateliér Příhoda & Němeček,
// Vídeň). Řadový dům na Tržišti naproti Vřídelní kolonádě mezi cihlovým domem čp. 388 (k S) a nižším Chebským dvorem /
// Perun (čp. 386, k J). Světle žlutá omítka s bílým štukem: bílé bosované přízemí s portálem, 1. patro obloukových oken
// s trojúhelníkovými frontony a balustrádami, 2. patro s rovnými nadokenními římsami, 3. patro sdružených obloukových oken,
// konzolová hlavní římsa, tmavá plechová mansarda se třemi ozdobnými vikýři a nad severní (pravou) osou rizalit s karyatidami,
// arkýřovým balkonem a vysokou samostatnou mansardovou střechou s vikýřem.
// Model podle fotek z Commons (01–04: průčelí z kolonády, 04: řada s Chebským dvorem), ortofota a laseru DMP 1G (medián
// střechy ~h 18.7, p90 ~h 21.4). Zadní (západní) fasádu ani bok nad Chebským dvorem fotky neukazují: jednoduchá okna.
// Rámec K.F: +s = k J (Chebský dvůr), −s = k S (čp. 388), +t = k V (ulice Tržiště, průčelí), −t = k Z (dvůr a svah).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e4dcae', TRIM = '#f1eee3', BOS = '#e9e6dc', ZADNI = '#e0d9bd', SKLO = '#45525f', SKLO2 = '#2f3843';
  const MANS = '#3d4248', MANS2 = '#33383d', DVERE = '#4a3326', SOKL = '#bdb7a6';
  const ST = -1.4, E = 15.0, HM = 19.6;                       // ulice, hlavní římsa, temeno mansardy (nad M.g)

  const P = [[-8.76, 8.4], [-8.76, -8.39], [2.91, -8.32], [8.75, -7.6], [8.49, -3.2], [5.0, 1.5], [4.22, 8.3]];
  const ULICE = { A: P[6], B: P[0] }, ZAD = { A: P[1], B: P[2] };
  const smer = (W) => { const L = Math.hypot(W.B[0] - W.A[0], W.B[1] - W.A[1]); return { L, d: [(W.B[0] - W.A[0]) / L, (W.B[1] - W.A[1]) / L] }; };
  const bod = (W, u, k = 0) => { const { d } = smer(W); return [W.A[0] + d[0] * u + d[1] * k, W.A[1] + d[1] * u - d[0] * k]; };  // k > 0 ven
  const ramG = (W, u) => { const { d } = smer(W); return F.sub(...bod(W, u), Math.atan2(d[1], d[0])); };   // s' podél zdi, −t' ven
  const pas = (W, u0, u1, h, v, od, col) => K.quad('X', F, [...bod(W, u0, od), h], [...bod(W, u1, od), h], [...bod(W, u1, od), h + v], [...bod(W, u0, od), h + v], col);
  const LU = smer(ULICE).L;

  // ===== hmota
  K.hranol(F, P, K.dno, ST + 0.3, SOKL, { vicko: false });
  K.hranol(F, P, ST + 0.3, E, ZADNI, { vicko: false });

  // ===== průčelí do Tržiště: 3 osy (k J) + široký rizalit (k S)
  const OSY = [1.45, 3.85, 6.35], RZ = [7.75, 12.9], RS = (RZ[0] + RZ[1]) / 2;
  K.quad('X', F, [...bod(ULICE, 0, 0.03), ST + 0.3], [...bod(ULICE, LU, 0.03), ST + 0.3], [...bod(ULICE, LU, 0.03), E], [...bod(ULICE, 0, 0.03), E], ZED);
  // bílé bosované přízemí
  pas(ULICE, 0, LU, ST + 0.3, 4.3, 0.08, BOS);
  K.pasy(F, ULICE.A, ULICE.B, ST + 0.3, ST + 4.6, 0.55, '#d3cfc3', { od: 0.1 });
  K.okna(F, ULICE.A, ULICE.B, { pozice: [2.3], pocet: 1, sirka: 2.8, rady: [[ST + 1.2, ST + 3.4]], sklo: SKLO2, ram: TRIM, ramS: 0.15, parapet: false, pricle: TRIM, sviti: 0.7, od: 0.12 });
  K.dvere(F, ULICE.A, ULICE.B, 5.0, 1.6, ST + 2.9, { h0: ST + 0.6, oblouk: 'pul', barva: DVERE, ram: TRIM, ramS: 0.3, od: 0.12 });
  K.okna(F, ULICE.A, ULICE.B, { pozice: [RS], pocet: 1, sirka: 2.7, rady: [[ST + 0.8, ST + 3.4]], oblouk: 'seg', sklo: '#dad6cc', ram: TRIM, ramS: 0.2, parapet: false, sviti: 0.3, od: 0.12 });
  pas(ULICE, 0, LU, ST + 4.4, 0.35, 0.25, TRIM);
  { const G = ramG(ULICE, 4.9); K.box(G, -1.3, 1.3, -1.5, 0, ST + 0.6, ST + 3.0, '#f2efe6'); K.box(G, -1.5, 1.5, -1.7, 0, ST + 3.0, ST + 3.3, '#7a3a2a'); }   // vstupní stříška hotelu
  // 1. patro: obloukové okna s frontony a balustrádami
  K.okna(F, ULICE.A, ULICE.B, { pozice: OSY, pocet: 3, sirka: 1.15, rady: [[ST + 5.3, ST + 7.2]], oblouk: 'pul', sklo: SKLO, ram: TRIM, ramS: 0.18, parapet: false, pricle: TRIM, od: 0.05 });
  for (const u of OSY) {
    const G = ramG(ULICE, u);
    K.box(G, -0.85, 0.85, -0.3, 0, ST + 4.75, ST + 5.3, TRIM);                                   // balustráda
    const A2 = bod(ULICE, u - 0.95, 0.12), B2 = bod(ULICE, u + 0.95, 0.12);
    K.profil(F, A2, B2, [[0, ST + 8.05], [0.95, ST + 8.65], [1.9, ST + 8.05]], 0.25, TRIM, { od: -0.05 });   // fronton
  }
  // 2. patro: rovné nadokenní římsy; 3. patro: sdružená oblouková okna
  K.okna(F, ULICE.A, ULICE.B, { pozice: OSY, pocet: 3, sirka: 1.1, rady: [[ST + 9.0, ST + 11.1]], sklo: SKLO, ram: TRIM, ramS: 0.18, parapet: true, pricle: TRIM, od: 0.05 });
  for (const u of OSY) { const G = ramG(ULICE, u); K.box(G, -0.85, 0.85, -0.3, 0, ST + 11.3, ST + 11.6, TRIM); }
  pas(ULICE, 0, LU, ST + 11.9, 0.3, 0.2, TRIM);
  K.okna(F, ULICE.A, ULICE.B, { pozice: OSY.flatMap((u) => [u - 0.33, u + 0.33]), pocet: 6, sirka: 0.52, rady: [[ST + 12.6, ST + 14.1]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, od: 0.15 });
  for (const u of OSY) { const G = ramG(ULICE, u); K.box(G, -0.75, 0.75, -0.1, 0, ST + 12.4, ST + 14.75, TRIM); }
  // rizalit: lizény, arkýřový balkon s karyatidami ve 2. patře, okna
  K.pilastry(F, ULICE.A, ULICE.B, [RZ[0] + 0.3, RZ[1] - 0.3], 0.6, 0.25, ST + 4.4, E - 0.6, TRIM);
  K.okna(F, ULICE.A, ULICE.B, { pozice: [RS - 0.55, RS + 0.55], pocet: 2, sirka: 0.75, rady: [[ST + 5.3, ST + 7.2]], oblouk: 'pul', sklo: SKLO, ram: TRIM, ramS: 0.14, parapet: false, od: 0.05 });
  { const G = ramG(ULICE, RS);
    K.box(G, -1.6, 1.6, -0.6, 0, ST + 7.6, ST + 8.0, TRIM); K.box(G, -1.6, 1.6, -0.6, -0.45, ST + 8.0, ST + 8.9, TRIM);     // balkon
    for (const s of [-1.25, 1.25]) K.socha(G.sub(s, -0.25), 0, 0, ST + 8.9, 1.9, TRIM);                                  // karyatidy
    K.profil(G, [-1.5, -0.2], [1.5, -0.2], [[0, ST + 11.6], [0.3, ST + 12.3], [1.5, ST + 12.8], [2.7, ST + 12.3], [3.0, ST + 11.6]].map(([u, h]) => [u, h]), 0.3, TRIM, { od: 0 }); }
  K.okna(F, ULICE.A, ULICE.B, { pozice: [RS - 0.55, RS + 0.55], pocet: 2, sirka: 0.8, rady: [[ST + 9.0, ST + 11.1]], sklo: SKLO, ram: TRIM, ramS: 0.12, parapet: false, od: 0.3 });
  K.okna(F, ULICE.A, ULICE.B, { pozice: [RS - 0.75, RS, RS + 0.75], pocet: 3, sirka: 0.55, rady: [[ST + 12.6, ST + 14.1]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, od: 0.15 });
  { const G = ramG(ULICE, RS); K.box(G, -1.4, 1.4, -0.1, 0, ST + 12.4, ST + 14.75, TRIM); }
  // hlavní římsa s konzolami
  pas(ULICE, 0, LU, E - 0.7, 0.7, 0.5, TRIM);
  for (let u = 0.5; u < LU; u += 1.1) { const G = ramG(ULICE, u); K.box(G, -0.12, 0.12, -0.45, 0, E - 1.5, E - 0.7, TRIM); }

  // ===== zadní fasáda (k Z) a horní část boku nad Chebským dvorem (k J): jednoduchá okna
  K.okna(F, ZAD.A, ZAD.B, { pocet: 4, okraj: 1.4, sirka: 1.05, rady: [[2.4, 4.3], [5.6, 7.5], [8.8, 10.7], [11.9, 13.6]], sklo: SKLO, ram: TRIM, ramS: 0.12, parapet: false });
  K.okna(F, P[2], P[3], { pocet: 2, okraj: 1.2, sirka: 1.0, rady: [[8.8, 10.7], [11.9, 13.6]], sklo: SKLO, ram: TRIM, ramS: 0.12, parapet: false });
  K.okna(F, P[3], P[4], { pocet: 1, sirka: 1.0, rady: [[11.9, 13.6]], sklo: SKLO, ram: TRIM, ramS: 0.12, parapet: false });
  K.okna(F, P[5], P[6], { pocet: 2, okraj: 1.4, sirka: 1.0, rady: [[11.9, 13.6]], sklo: SKLO, ram: TRIM, ramS: 0.12, parapet: false });
  K.rimsa(F, P, E - 0.45, 0.45, 0.3, TRIM);

  // ===== mansarda: strmé plochy na všech volných stranách (k S jen svislá štítová zeď u stejně vysokého čp. 388)
  const n = P.length, hl = [0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0];    // odsazení temene od hrany i (P[i] -> P[i+1]); 0 = štítová zeď
  const nrm = (i) => { const A = P[i], B = P[(i + 1) % n], L = Math.hypot(B[0] - A[0], B[1] - A[1]); return [(B[1] - A[1]) / L, -(B[0] - A[0]) / L]; };
  const Q = P.map((_, i) => {                                 // vrchol i = průsečík odsazených hran i−1 a i
    const j = (i + n - 1) % n, nj = nrm(j), ni = nrm(i), A = P[j], B = P[i], C = P[(i + 1) % n];
    const a1 = [A[0] - nj[0] * hl[j], A[1] - nj[1] * hl[j]], d1 = [B[0] - A[0], B[1] - A[1]];
    const a2 = [B[0] - ni[0] * hl[i], B[1] - ni[1] * hl[i]], d2 = [C[0] - B[0], C[1] - B[1]];
    const den = d1[0] * d2[1] - d1[1] * d2[0];
    if (Math.abs(den) < 1e-6) return a2;
    const k = ((a2[0] - a1[0]) * d2[1] - (a2[1] - a1[1]) * d2[0]) / den;
    return [a1[0] + d1[0] * k, a1[1] + d1[1] * k];
  });
  const aw = [1, F.P(0, 0, HM)[1], F.P(0, 0, E)[1], 0], pr = 0.3;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, ni = nrm(i);
    if (hl[i] > 0) K.quad('R', F, [P[i][0] + ni[0] * pr, P[i][1] + ni[1] * pr, E - 0.1], [P[j][0] + ni[0] * pr, P[j][1] + ni[1] * pr, E - 0.1], [...Q[j], HM], [...Q[i], HM], MANS, aw);
    else { K.quad('X', F, [...P[i], E], [...P[j], E], [...Q[j], HM], [...Q[i], HM], K.sv(ZADNI, 0.85));   // štítová zeď k čp. 388
      K.tri('X', F, [...P[i], E], [...Q[i], HM], [...Q[i], E], K.sv(ZADNI, 0.85)); K.tri('X', F, [...P[j], E], [...Q[j], E], [...Q[j], HM], K.sv(ZADNI, 0.85)); }
  }
  K.deska(F, Q, HM, MANS2, { buf: 'R' });
  K.rimsa(F, Q, HM - 0.12, 0.15, 0.1, '#2b2f33');

  // vikýře: ozdobné bílé se segmentovým frontonem
  const vikyr = (W, u, a, w = 1.2, v = 2.3) => {
    const [s, t] = bod(W, u, -0.2), G = F.sub(s, t, a);      // čelo k +t' (po natočení a)
    K.box(G, -w / 2, w / 2, -1.6, 0, E - 0.1, E + v, TRIM);
    K.okna(G, [w / 2, 0], [-w / 2, 0], { pocet: 1, sirka: w * 0.55, rady: [[E + 0.35, E + v - 0.35]], sklo: SKLO, ram: null, parapet: false, pricle: TRIM });
    K.stit(G, [w / 2, 0.02], [-w / 2, 0.02], E + v, 0.6, TRIM, 'pul', { tl: 0.25, od: -0.25, rimsa: false });
    K.sedlo(G, -w / 2, w / 2, -1.6, 0.0, E + v, 0.55, MANS, { osa: 't', presah: 0.08, stit: TRIM, tasky: false });
    for (const q of [-w / 2 - 0.15, w / 2 + 0.15]) K.box(G, q - 0.12, q + 0.12, -0.3, 0, E - 0.1, E + 1.1, TRIM);   // voluty
  };
  for (const u of OSY) vikyr(ULICE, u, 0);
  for (const u of [1.5, 4.3, 7.1, 9.9]) vikyr(ZAD, u, Math.PI, 1.0, 2.0);

  // rizalit: vlastní vysoká mansardová střecha (šupinová břidlice) s obloukovým vikýřem a hřebenovou mříží
  const s0 = -8.72, s1 = bod(ULICE, RZ[0])[0], t1 = 8.35, t0 = 2.8, HR = 21.4;
  K.mansarda(F, s0 + 0.05, s1, t0, t1, E - 0.1, HR - E, 1.0, 0.5, MANS2, { presah: 0.0, hornio: { presah: 0 } });
  { const [s, t] = bod(ULICE, RS, -0.6), G = F.sub(s, t, 0);
    K.box(G, -0.9, 0.9, -1.8, 0, E - 0.1, E + 3.4, TRIM);
    K.okna(G, [0.9, 0], [-0.9, 0], { pocet: 1, sirka: 0.95, rady: [[E + 0.5, E + 2.4]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, pricle: TRIM });
    K.stit(G, [0.9, 0.02], [-0.9, 0.02], E + 3.4, 0.8, TRIM, 'pul', { tl: 0.25, od: -0.25, rimsa: false }); }
  { const G = F.sub((s0 + s1) / 2, (t0 + t1) / 2, 0), hw = (s1 - s0) / 2 - 1.0, hd = (t1 - t0) / 2 - 1.0;
    for (const [A, B] of [[[-hw, -hd], [hw, -hd]], [[hw, -hd], [hw, hd]], [[hw, hd], [-hw, hd]], [[-hw, hd], [-hw, -hd]]]) K.balustrada(G, A, B, HR + 0.5, 0.45, '#24272a', { krok: 0.3, sokl: false }); }
  // komíny
  for (const [s, t] of [[-8.2, -4.5], [-8.2, 1.0], [3.2, -2.0], [6.5, -5.0]]) K.box(F.sub(s, t), -0.35, 0.35, -0.45, 0.45, HM - 0.4, HM + 1.1, '#b5aa94', { top: '#4e4a45' });
}
