// Dům Černý orel (Tržiště 27/5), barokní řadový dům z r. 1705, po požáru 1759 obnoven, klasicistní fasáda. Úzký čtyřosý dům
// mezi dvěma vysokými sousedy: přízemí s restaurací, 2 patra, břidlicová sedlová střecha s hřebenem podél ulice, uprostřed
// průčelí štítový vikýř se dvěma okny a letopočtem 1705, po stranách dva malé vikýře; zadní průčelí bílé nad řekou Teplou.
// Model podle fotek z Commons (02, 04, 05: průčelí do Tržiště, 09: zadní strana od řeky) a popisu z cs Wikipedie; laser na
// domě chybí (výšky z fotek: okap ~11 m, hřeben ~15.8 m, vrchol štítu ~16 m).
// Rámec K.F: +s = k Z (ulice Tržiště, průčelí), −s = k V (řeka), −t = k S (vysoký soused čp. 26), +t = k J (soused čp. 28).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e8d5a6', TRIM = '#f2ecdd', ZADNI = '#e1dbcd', SOKL = '#a99a7c', SKLO = '#46525f', SKLO2 = '#343c47';
  const BRID = '#454a51', DVERE = '#4a3326', MARKYZA = '#e9e1cf';
  const E = 11.0, HR = 15.8;

  const P = [[-7.44, 4.58], [-7.9, -4.58], [7.9, -3.06], [7.58, 4.58]];
  const ULICE = { A: P[2], B: P[3] }, REKA = { A: P[0], B: P[1] };
  const smer = (W) => { const L = Math.hypot(W.B[0] - W.A[0], W.B[1] - W.A[1]); return { L, d: [(W.B[0] - W.A[0]) / L, (W.B[1] - W.A[1]) / L] }; };
  const bod = (W, u, k = 0) => { const { d } = smer(W); return [W.A[0] + d[0] * u + d[1] * k, W.A[1] + d[1] * u - d[0] * k]; };

  // ===== zdi
  K.hranol(F, P, K.dno, 0.4, SOKL, { vicko: false });
  K.hranol(F, P, 0.4, E, ZED, { vicko: false });
  K.quad('X', F, [...bod(REKA, 0, 0.02), K.dno], [...bod(REKA, smer(REKA).L, 0.02), K.dno], [...bod(REKA, smer(REKA).L, 0.02), E], [...bod(REKA, 0, 0.02), E], ZADNI);

  // ===== průčelí do Tržiště (čtyřosé)
  const POZ = [1.35, 2.85, 4.4, 6.05];
  K.dvere(F, ULICE.A, ULICE.B, 1.4, 1.0, 3.0, { oblouk: 'seg', barva: DVERE, ram: TRIM, ramS: 0.12 });
  K.okna(F, ULICE.A, ULICE.B, { pozice: [4.8], pocet: 1, sirka: 3.3, rady: [[0.2, 3.2]], oblouk: 'seg', sklo: SKLO2, ram: DVERE, ramS: 0.12, parapet: false, sviti: 0.8 });
  K.okna(F, ULICE.A, ULICE.B, { pozice: POZ, pocet: 4, sirka: 1.0, rady: [[5.4, 7.0], [8.5, 10.1]], sklo: SKLO, ram: TRIM, ramS: 0.14, parapet: true, pricle: TRIM });
  const pas = (h, v, od) => K.quad('X', F, [...bod(ULICE, 0, od), h], [...bod(ULICE, smer(ULICE).L, od), h], [...bod(ULICE, smer(ULICE).L, od), h + v], [...bod(ULICE, 0, od), h + v], TRIM);
  pas(4.2, 0.25, 0.08); pas(5.15, 0.12, 0.05); pas(8.25, 0.12, 0.05);
  // hlavní římsa (dřevěná profilace) a markýza nad přízemím
  K.quad('X', F, [...bod(ULICE, 0, 0.35), E - 0.35], [...bod(ULICE, smer(ULICE).L, 0.35), E - 0.35], [...bod(ULICE, smer(ULICE).L, 0.35), E], [...bod(ULICE, 0, 0.35), E], TRIM);
  K.quad('X', F, [...bod(ULICE, 0.1, 0), 4.1], [...bod(ULICE, 7.5, 0), 4.1], [...bod(ULICE, 7.5, 1.3), 3.6], [...bod(ULICE, 0.1, 1.3), 3.6], MARKYZA);

  // ===== zadní průčelí k řece (foto 09): tři řady jednoduchých oken
  K.okna(F, REKA.A, REKA.B, { pozice: [1.45, 4.0, 7.2], pocet: 3, sirka: 0.95, rady: [[8.4, 9.8]], sklo: SKLO, ram: '#f0ede6', ramS: 0.12, parapet: false });
  K.okna(F, REKA.A, REKA.B, { pozice: [1.55, 3.9, 5.5, 7.65], pocet: 4, sirka: 0.95, rady: [[5.0, 6.6]], sklo: SKLO, ram: '#f0ede6', ramS: 0.12, parapet: false });
  K.okna(F, REKA.A, REKA.B, { pozice: [1.45, 5.5, 7.6], pocet: 3, sirka: 0.95, rady: [[1.3, 2.7]], sklo: SKLO, ram: '#f0ede6', ramS: 0.12, parapet: false });

  // ===== sedlová střecha z břidlice, hřeben podél ulice (po půdorysu, štíty k sousedům)
  const tS = -4.58 + 7.9 / 15.8 * 1.52, pr = 0.35, hE = E - 0.2;
  const R1 = [0, tS, HR], R2 = [0, 4.58, HR];
  const aw = [1, F.P(0, 0, HR)[1], F.P(0, 0, hE)[1], 0];
  K.quad('R', F, [P[2][0] + pr, P[2][1], hE], [P[3][0] + pr, P[3][1], hE], R2, R1, BRID, aw);
  K.quad('R', F, [P[0][0] - pr, P[0][1], hE], [P[1][0] - pr, P[1][1], hE], R1, R2, BRID, aw);
  K.tri('X', F, [P[1][0], P[1][1], E], [P[2][0], P[2][1], E], R1, K.sv(ZED, 0.85));
  K.tri('X', F, [P[3][0], P[3][1], E], [P[0][0], P[0][1], E], R2, K.sv(ZED, 0.85));

  // ===== štítový vikýř s letopočtem uprostřed průčelí (foto 02)
  {
    const { d } = smer(ULICE), c = bod(ULICE, 3.8), G = F.sub(c[0], c[1], Math.atan2(d[1], d[0]));   // s' podél zdi, +t' dovnitř
    const w = 1.95, hv = 13.9;
    K.box(G, -w, w, 0, 4.6, E - 0.4, hv, ZED);
    K.okna(G, [-w, 0], [w, 0], { pozice: [1.15, 2.75], pocet: 2, sirka: 0.95, rady: [[11.5, 13.2]], sklo: SKLO, ram: TRIM, ramS: 0.14, parapet: true, pricle: TRIM });
    K.quad('X', G, [-w - 0.1, -0.3, hv - 0.3], [w + 0.1, -0.3, hv - 0.3], [w + 0.1, -0.3, hv], [-w - 0.1, -0.3, hv], TRIM);
    K.sedlo(G, -w, w, 0, 4.6, hv, 2.1, BRID, { osa: 't', presah: 0.2, stit: ZED, tasky: false });
    K.quad('X', G, [-0.25, -0.02, hv + 0.9], [0.25, -0.02, hv + 0.9], [0.25, -0.02, hv + 1.35], [-0.25, -0.02, hv + 1.35], '#3a332c');   // kartuš
  }
  // malé vikýře po stranách štítu a tři vikýře do dvora
  for (const u of [0.95, 6.7]) { const [s, t] = bod(ULICE, u, -1.2); K.vikyr(F, s, t, -Math.PI / 2, 1.1, 1.5, E + 0.4, 1.4, '#3f3a36', BRID, { ram: null }); }
  for (const u of [1.6, 4.4, 7.4]) { const [s, t] = bod(REKA, u, -1.3); K.vikyr(F, s, t, Math.PI / 2, 1.0, 1.4, E + 0.3, 1.2, '#3a3d42', BRID, { ram: null }); }

  // komín
  K.box(F.sub(-1.5, 3.4), -0.35, 0.35, -0.45, 0.45, HR - 1.5, HR + 1.0, '#a39686', { top: '#4e4a45' });
}
