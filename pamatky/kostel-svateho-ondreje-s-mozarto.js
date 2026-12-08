// Kostel (kaple) sv. Ondřeje, Ondřejská 2, Karlovy Vary (původně gotický z doby kolem 1500, empírově přestavěn 1841,
// dnes pravoslavný). Modelář: modelar-v. Podle fotek z Commons (01, 02 průčelí, 05 od severozápadu z Mozartových sadů),
// ortofota ČÚZK a laseru (hřeben ~9,5–10 m nad terénem průčelí).
// Jednolodní kaple s okrovou omítkou: průčelí k ulici (JV) s bosáží v přízemí, kordonovou římsou, velkou půlkruhovou
// lunetou nad bronzovými dveřmi a trojúhelníkovým štítem s plechovou římsou; na SZ polygonální závěr s valbou, po celé
// JZ straně nízká sakristie pod pultovou střechou. Na hřebeni černý osmiboký sanktusník s otevřenou arkádou, měděná
// (zelená) cibule, zlatá makovice a dvojitý kříž. Mozartovy sady (bývalý hřbitov) nejsou modelovány – jsou to stromy a trávník mapy.
// Rámec K.F: +s = JV (průčelí), +t = SV; −t = JZ (sakristie).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const ZED = '#d8b968', ZED2 = '#cfae5c', LEM = '#e4cb86', SOKL = '#b39a62', TASKY = '#a85a3c', TASKY2 = '#9c5236';
  const PLECH = '#7c8288', CERNA = '#2e3134', MED = '#6f9e8a', ZLATO = '#d0aa4a', SKLO = '#3a3a38';
  const h0 = Math.min(K.vyskaF(F, 8.5, 2.4), 0);                   // terén před průčelím (vztažná výška)
  const E = h0 + 6.2, TOP = h0 + 9.6;                               // okap, hřeben
  const S0 = -5.3, S1 = 8.55, T0 = -2.25, T1 = 7.0, TC = (T0 + T1) / 2, HW = (T1 - T0) / 2;
  const AP = [[S0, T1], [-8.6, 4.45], [-8.6, 0.3], [S0, T0]];       // polygonální závěr (3 strany)

  // ---------- loď a závěr ----------
  const PP = [[S0, T0], [S1, T0], [S1, T1], [S0, T1], AP[1], AP[2]];
  K.hranol(F, K.ccw(PP), D, h0 + 0.45, SOKL, { vicko: false });
  K.hranol(F, K.ccw(PP), h0 + 0.45, E, ZED, { vicko: false });
  K.rimsa(F, K.ccw(PP), E - 0.35, 0.35, 0.25, LEM);
  // okna: severovýchodní bok (vysoká půlkruhová) a závěr (malá kulatá), podle fotky 05
  const okno = (A, B, o) => K.okna(F, A, B, { sirka: 0.7, sklo: SKLO, ram: LEM, ramS: 0.12, parapet: false, sviti: 0.15, ...o });
  okno([S1, T1], [S0, T1], { pocet: 3, rady: [[2.2, 4.4]], oblouk: 'pul', okraj: 2.0 });
  okno(AP[0], AP[1], { pocet: 1, sirka: 0.5, rady: [[2.4, 3.9]], oblouk: 'pul' });
  okno(AP[2], AP[3], { pocet: 1, sirka: 0.5, rady: [[2.4, 3.9]], oblouk: 'pul' });

  // ---------- průčelí ----------
  const A = [S1, T0], B = [S1, T1], L = T1 - T0, HC = h0 + 3.6;
  K.pasy(F, A, B, h0 + 0.45, HC, 0.45, K.sv(ZED, 0.86));
  K.rimsa(F, [[S1 - 0.2, T0], [S1, T0], [S1, T1], [S1 - 0.2, T1]], HC, 0.2, 0.08, LEM);
  K.pilastry(F, A, B, [L / 2 - 1.3, L / 2 + 1.3], 0.5, 0.06, h0 + 0.45, HC, LEM);
  K.dvere(F, A, B, L / 2, 1.45, h0 + 2.9, { barva: '#5c4630', ram: K.sv(ZED, 0.9), ramS: 0.08, h0: h0 });
  // luneta: půlkruhové okno s vějířovým rámem a hlubokým obloukovým ostěním
  {
    const d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const Q = (u, z, k) => [A[0] + d[0] * u + n[0] * k, A[1] + d[1] * u + n[1] * k, z];
    const r = 1.3, N = 12, zc = HC + 0.1, u = L / 2;
    for (let i = 0; i < N; i++) {
      const a0 = Math.PI * i / N, a1 = Math.PI * (i + 1) / N, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      K.tri('X', F, Q(u, zc, 0.04), Q(u + c0 * r, zc + s0 * r, 0.04), Q(u + c1 * r, zc + s1 * r, 0.04), '#4a3a30', [0.3, 1, 0, 0]);
      K.quad('X', F, Q(u + c0 * r, zc + s0 * r, 0.06), Q(u + c1 * r, zc + s1 * r, 0.06), Q(u + c1 * (r + 0.35), zc + s1 * (r + 0.35), 0.06), Q(u + c0 * (r + 0.35), zc + s0 * (r + 0.35), 0.06), LEM);
      if (i % 3 === 0) K.quad('X', F, Q(u + c0 * 0.15, zc + s0 * 0.15, 0.05), Q(u + c0 * r, zc + s0 * r, 0.05), Q(u + c0 * r - s0 * 0.05, zc + s0 * r + c0 * 0.05, 0.05), Q(u + c0 * 0.15 - s0 * 0.05, zc + s0 * 0.15 + c0 * 0.05, 0.05), LEM);
    }
  }
  // trojúhelníkový štít s plechovou římsou
  K.stit(F, [S1 + 0.05, T0 - 0.05], [S1 + 0.05, T1 + 0.05], E, TOP - E - 0.1, ZED, 'troj', { tl: 0.3, od: -0.3, lem: LEM });
  K.lem(F, [S1 + 0.05, T0 - 0.05], [S1 + 0.05, T1 + 0.05], [[-0.35, E - 0.05], [L / 2 + 0.05, TOP + 0.12], [L + 0.45, E - 0.05]], PLECH, 0.12, 0.55, -0.15);

  // ---------- střecha lodi (sedlo) a valba nad závěrem ----------
  const p = 0.4, hE = E - p * (TOP - E) / HW, RS = -8.6 + HW;                    // hřeben končí nad závěrem
  const aw = [1, F.P(0, 0, TOP)[1], F.P(0, 0, hE)[1], 0];
  K.quad('R', F, [S0 - 0.3, T0 - p, hE], [S1 + 0.25, T0 - p, hE], [S1 + 0.25, TC, TOP], [RS, TC, TOP], TASKY, aw);
  K.quad('R', F, [S1 + 0.25, T1 + p, hE], [S0 - 0.3, T1 + p, hE], [RS, TC, TOP], [S1 + 0.25, TC, TOP], TASKY, aw);
  const AO = K.odsad(K.ccw([[S0, T1], AP[1], AP[2], [S0, T0], [S0 + 2, T0], [S0 + 2, T1]]), p);   // přesah závěru
  const ao = (q) => AO.reduce((b, x) => (Math.hypot(x[0] - q[0], x[1] - q[1]) < Math.hypot(b[0] - q[0], b[1] - q[1]) ? x : b));
  const Z = [[S0 - 0.3, T1 + p], ao(AP[1]), ao(AP[2]), [S0 - 0.3, T0 - p]];
  for (let i = 0; i < 3; i++) K.tri('R', F, [...Z[i], hE], [...Z[i + 1], hE], [RS, TC, TOP], TASKY2, aw);

  // ---------- sakristie po JZ straně (pultová střecha) ----------
  const ST0 = -7.0, SS0 = -4.8, SS1 = 9.0, hs = Math.min(K.vyskaF(F, 2, ST0), h0), ES = hs + 3.4, EI = E - 0.9;   // terén pod sakristií je níž
  K.hranol(F, [[SS0, ST0], [SS1, ST0], [SS1, T0], [SS0, T0]], D, hs + 0.3, SOKL, { vicko: false });
  for (const [a, b] of [[[SS0, ST0], [SS1, ST0]], [[SS1, ST0], [SS1, T0]], [[SS0, T0], [SS0, ST0]]]) K.quad('X', F, [...a, hs + 0.3], [...b, hs + 0.3], [...b, ES], [...a, ES], ZED2);
  for (const s of [SS0, SS1]) K.tri('X', F, [s, ST0, ES], [s, T0, ES], [s, T0, EI], ZED2);
  K.okna(F, [SS0, ST0], [SS1, ST0], { pocet: 3, sirka: 0.8, rady: [[hs + 1.3, hs + 2.5]], sklo: SKLO, ram: LEM, ramS: 0.1, okraj: 2.5, sviti: 0.15 });
  K.dvere(F, [SS0, T0], [SS0, ST0], 2.4, 0.95, hs + 2.2, { oblouk: 'pul', barva: '#2f2a26', ram: null, h0: hs + 0.3 });
  K.rimsa(F, [[SS0, ST0], [SS1, ST0], [SS1, T0 - 0.05], [SS0, T0 - 0.05]], ES - 0.2, 0.2, 0.15, LEM);
  const ps = 0.35, kz = (EI - ES) / (T0 - ST0);
  const awS = [1, F.P(0, 0, EI)[1], F.P(0, 0, ES - ps * kz)[1], 0];
  K.quad('R', F, [SS0 - ps, ST0 - ps, ES - ps * kz], [SS1 + ps, ST0 - ps, ES - ps * kz], [SS1 + ps, T0, EI], [SS0 - ps, T0, EI], TASKY2, awS);

  // ---------- sanktusník ----------
  {
    const s = 4.2, t = TC, rot = Math.PI / 8;
    K.box(F.sub(s, t), -0.75, 0.75, -0.75, 0.75, TOP - 1.2, TOP + 0.9, CERNA);               // sokl nad hřebenem
    K.jehlan(F, s, t, 0.95, 0.95, TOP + 0.9, TOP + 1.05, 8, CERNA, { buf: 'X', rot, vicko: true });
    for (let i = 0; i < 8; i++) {                                                            // otevřená arkáda: sloupky
      const a = rot + i / 8 * Math.PI * 2;
      K.box(F.sub(s + Math.cos(a) * 0.72, t + Math.sin(a) * 0.72, a), -0.09, 0.09, -0.09, 0.09, TOP + 1.05, TOP + 2.55, MED);
    }
    K.valec(F, s, t, 0.35, TOP + 1.05, TOP + 2.4, 8, '#3a3e40');                             // zvon / stín uvnitř
    K.jehlan(F, s, t, 0.98, 1.08, TOP + 2.55, TOP + 2.95, 8, CERNA, { buf: 'X', rot, vicko: true });   // římsa
    K.cibule(F, s, t, 0.85, TOP + 2.95, 2.3, MED, { rot });
    K.koule(F, s, t, TOP + 5.2, 0.16, ZLATO);
    const G = F.sub(s, t, Math.PI / 4), z = TOP + 5.5;                                       // dvojitý kříž
    K.box(G, -0.05, 0.05, -0.05, 0.05, z, z + 1.25, ZLATO);
    K.box(G, -0.05, 0.05, -0.38, 0.38, z + 0.72, z + 0.82, ZLATO);
    K.box(G, -0.05, 0.05, -0.24, 0.24, z + 0.98, z + 1.06, ZLATO);
  }
}
