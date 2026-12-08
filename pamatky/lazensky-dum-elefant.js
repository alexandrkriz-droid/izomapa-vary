// Lázeňský dům Elefant, Stará louka 343/30 (secesní úprava 1913–14, H. J. Vieth; parter 1920 L. Stainl).
// Řadový dům o devíti osách: přízemí v tmavé leštěné žule s výlohami, balkon přes celou šíři nad přízemím, ve 2. a 3. patře
// balkony nad osami 1–2, 4–6 a 8–9 (ve 3. patře segmentové, uprostřed tři segmenty), zlatý slon na středním balkonu 2. patra.
// Nad korunní římsou mansarda s balkonem přes celou šíři a tři vikýře se secesními vlnovými štíty (střední tříosý
// s kupolovitou střechou, lucernou a špicí, krajní dvouosé). Podle fotek z Commons (01, 04–09 průčelí do Staré louky,
// 06 čelně z lávky), ortofota a laseru DMP 1G (rovná střecha mansardy ~21 m nad ulicí, data top − base 21,2 m).
// Rámec K.F: +s = k SV (dům Halada č. 345), −s = k JZ (dům č. 342), −t = Stará louka (JV), +t = svah (SZ).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e3e5dd', RAM = '#d0d6cc', PAS = '#eceee7', ZULA = '#3a3d42', SKLO = '#3f4b57', SKLO2 = '#2e353d';
  const BRID = '#4c535c', PLECH = '#7d8389', ZABR = '#c9cdc6', ZLATO = '#d8b24c';
  const HS = -2.9;                                  // ulice před domem (nad M.g)
  const E = HS + 17.4, TOP = HS + 21.2;             // korunní římsa, rovná střecha mansardy

  // půdorys z dat: ulice W -> S (vnějšek −t), zadní strana E_ -> N (vnějšek +t)
  const W = [-8.28, -6.83], S = [8.66, -6.9], E_ = [7.48, 6.9], N = [-8.66, 6.9];
  const P = [W, S, E_, N];
  K.hranol(F, P, K.dno, E, ZED, { vicko: false });

  const dirOf = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return { L, d: [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ang: Math.atan2(B[1] - A[1], B[0] - A[0]) }; };
  const subOn = (A, B, u) => { const { d, ang } = dirOf(A, B); return F.sub(A[0] + d[0] * u, A[1] + d[1] * u, ang); };   // s' podél zdi, −t' ven
  const { L } = dirOf(W, S), G0 = subOn(W, S, 0);
  const POZ = [1.4, 3.15, 5.05, 6.85, 8.47, 10.1, 11.9, 13.8, 15.55];

  // zábradlí: lomená čára [[s', t']…] v rámci G ve výšce h (horní madlo + výplň)
  const zabradli = (G, pts, h, v = 1.0) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [a, b] = [pts[i], pts[i + 1]];
      K.tram(G, [a[0], a[1], h + v - 0.04], [b[0], b[1], h + v - 0.04], 0.07, 0.08, ZABR);
      K.tram(G, [a[0], a[1], h + v * 0.5], [b[0], b[1], h + v * 0.5], 0.03, v * 0.8, K.sv(ZABR, 0.88));
    }
  };
  // balkon: osy u0..u1 na průčelí, deska nahoře ve výšce h, hloubka d; seg = segmentový půdorys
  const balkon = (u0, u1, h, d, seg) => {
    let pts;
    if (seg) { pts = []; for (let i = 0; i <= 8; i++) { const k = i / 8; pts.push([u0 + (u1 - u0) * k, -0.05 - d * (0.35 + 0.65 * Math.sin(Math.PI * k))]); } }
    else pts = [[u0, -0.05], [u0, -d], [u1, -d], [u1, -0.05]];
    const pl = [[u0, 0], ...pts, [u1, 0]];
    K.hranol(G0, pl, h - 0.32, h, PAS, { vicko: PAS });
    for (const u of [u0 + 0.25, u1 - 0.25]) K.box(G0, u - 0.12, u + 0.12, -0.55, 0, h - 0.8, h - 0.32, RAM);   // konzoly
    zabradli(G0, pts, h);
  };

  // ===== průčelí do Staré louky
  // parter: leštěná žula, výlohy, vchod v ose a na pravém kraji
  K.box(G0, 0, L, -0.2, 0.02, HS, HS + 5.3, ZULA);
  K.okna(F, W, S, { pozice: [2.6, 6.2, 11.0, 14.3], pocet: 4, sirka: 2.9, rady: [[HS + 0.6, HS + 3.9]], sklo: SKLO2, ram: '#2a2c30', ramS: 0.12, parapet: false, sviti: 0.8, od: 0.22 });
  K.dvere(F, W, S, 8.47, 1.4, HS + 3.0, { h0: HS, barva: '#3a2c24', ram: '#2a2c30', ramS: 0.15, od: 0.22 });
  K.dvere(F, W, S, 16.3, 1.0, HS + 2.8, { h0: HS, barva: '#3a2c24', ram: '#2a2c30', ramS: 0.12, od: 0.22 });
  // patra
  const OKNA = { pozice: POZ, pocet: 9, sirka: 1.0, sklo: SKLO, ram: RAM, ramS: 0.12, parapet: true, pricle: '#eef1ea' };
  K.okna(F, W, S, { ...OKNA, rady: [[HS + 6.6, HS + 8.6]] });
  K.okna(F, W, S, { ...OKNA, rady: [[HS + 10.2, HS + 12.3], [HS + 13.9, HS + 15.9]] });
  // mělké lizény mezi skupinami os a ornamentální pole pod římsou
  K.pilastry(F, W, S, [0.25, 4.1, 12.85, 16.7], 0.5, 0.12, HS + 5.9, E - 0.4, PAS);
  for (const u of [0.25, 4.1, 12.85, 16.7]) K.box(subOn(W, S, u), -0.3, 0.3, -0.2, 0.02, E - 1.6, E - 0.6, RAM);
  // balkony
  balkon(0, L, HS + 5.9, 1.25, false);
  balkon(0.35, 4.0, HS + 9.9, 1.2, false); balkon(5.9, 11.05, HS + 9.9, 1.2, false); balkon(12.95, 16.6, HS + 9.9, 1.2, false);
  balkon(0.35, 4.0, HS + 13.6, 1.25, true); balkon(12.95, 16.6, HS + 13.6, 1.25, true);
  for (const [a, b] of [[5.95, 7.75], [7.6, 9.35], [9.2, 11.0]]) balkon(a, b, HS + 13.6, 1.1, true);
  // zlatý slon na pultíku středního balkonu 2. patra
  { const G = subOn(W, S, 8.0); K.box(G, -0.25, 0.25, -1.1, -0.7, HS + 9.9, HS + 10.6, PAS); K.box(G, -0.35, 0.35, -1.05, -0.75, HS + 10.6, HS + 11.1, ZLATO); K.box(G, 0.3, 0.5, -1.0, -0.8, HS + 10.7, HS + 11.0, ZLATO); }
  // korunní římsa s balkonem mansardy přes celou šíři
  K.box(G0, 0, L, -0.45, 0.02, E - 0.5, E - 0.2, PAS);
  K.box(G0, 0, L, -0.9, 0.02, E - 0.2, E, K.sv(PAS, 1.03));
  zabradli(G0, [[0.05, -0.85], [L - 0.05, -0.85]], E, 0.95);

  // ===== zadní strana do svahu (SZ) a štítové zdi k sousedům (bez oken)
  K.zed(F, E_, N, 0, E, ZED, 11);
  K.rimsa(F, [E_, N, [N[0], N[1] - 0.3], [E_[0], E_[1] - 0.3]], E - 0.4, 0.4, 0.3, PAS);

  // ===== mansarda: strmé plochy do ulice a do svahu, nahoře rovná plechová střecha
  const KM = 2.4, toward = (X, Y, k) => { const l = Math.hypot(Y[0] - X[0], Y[1] - X[1]); return [X[0] + (Y[0] - X[0]) * k / l, X[1] + (Y[1] - X[1]) * k / l]; };
  const W2 = toward(W, N, KM), N2 = toward(N, W, KM), S2 = toward(S, E_, KM), E2 = toward(E_, S, KM);
  const aw = [1, F.P(0, 0, TOP)[1], F.P(0, 0, E)[1], 0];
  K.quad('R', F, [...W, E], [...S, E], [...S2, TOP], [...W2, TOP], BRID, aw);
  K.quad('R', F, [...E_, E], [...N, E], [...N2, TOP], [...E2, TOP], BRID, aw);
  K.quad('X', F, [...N, E], [...W, E], [...W2, TOP], [...N2, TOP], K.sv(ZED, 0.94));
  K.quad('X', F, [...S, E], [...E_, E], [...E2, TOP], [...S2, TOP], K.sv(ZED, 0.94));
  K.deska(F, [W2, S2, E2, N2], TOP, PLECH, { buf: 'R' });
  for (const [s, t] of [[-6.2, 1.5], [0.5, 2.6], [6.0, 1.2]]) K.box(F, s - 0.35, s + 0.35, t - 0.45, t + 0.45, TOP, TOP + 1.1, '#9a8f84', { top: '#3d3936' });
  // vikýře do svahu (jednoduché)
  for (const u of [3.5, 8.1, 12.7]) {
    const G = subOn(E_, N, u);
    K.box(G, -0.8, 0.8, 0.9, 2.4, E + 0.6, E + 2.6, ZED);
    K.okna(G, [-0.8, 0.9], [0.8, 0.9], { pocet: 1, sirka: 0.9, rady: [[E + 0.9, E + 2.3]], sklo: SKLO, ram: null, parapet: false });
    K.sedlo(G, -0.8, 0.8, 0.9, 2.4, E + 2.6, 0.6, BRID, { osa: 't', presah: 0.1, stit: ZED });
  }

  // ===== vikýře do ulice se secesními vlnovými štíty
  // secesní zvonový štít: volutky u paty, prohnuté boky, zaoblený vrchol (u 0..1, h 0..1)
  const ZB = [[0, 0], [0.03, 0.1], [0.09, 0.14], [0.12, 0.24], [0.16, 0.42], [0.22, 0.6], [0.3, 0.76], [0.39, 0.88], [0.5, 0.92]];
  const ZVON = [...ZB, ...ZB.slice(0, -1).reverse().map(([a, b]) => [1 - a, b])];
  const vikyr = (u, w, hz, vv, okna, sirka) => {
    const G = subOn(W, S, u), d0 = 0.35, d1 = 3.2;
    K.box(G, -w / 2, w / 2, d0, d1, E - 0.1, hz, ZED);
    K.okna(G, [-w / 2, d0], [w / 2, d0], { pozice: okna.map((x) => x + w / 2), pocet: okna.length, sirka, rady: [[E + 0.9, E + 2.7]], sklo: SKLO, ram: RAM, ramS: 0.12, parapet: false, pricle: '#eef1ea' });
    K.box(G, -w / 2 - 0.12, w / 2 + 0.12, d0 - 0.25, d1, hz - 0.3, hz, PAS);
    const prof = ZVON.map(([a, b]) => [a * w, hz + b * vv]);
    K.profil(G, [-w / 2, d0], [w / 2, d0], prof, 0.4, ZED, { od: -0.05 });
    K.lem(G, [-w / 2, d0], [w / 2, d0], prof, PAS, 0.16, 0.6, -0.15);
    // oválné okénko ve štítu
    K.okna(G, [-w / 2, d0], [w / 2, d0], { pocet: 1, sirka: w > 5 ? 1.3 : 0.8, rady: [[hz + vv * 0.2, hz + vv * 0.34]], oblouk: 'pul', sklo: SKLO, ram: PAS, ramS: 0.1, parapet: false, od: 0.4 });
    K.sedlo(G, -w / 2, w / 2, d0, d1, hz, vv * 0.8, BRID, { osa: 't', presah: 0.1, stit: false });
    return G;
  };
  vikyr(2.2, 4.1, HS + 21.0, 2.9, [-0.85, 0.85], 1.0);
  vikyr(14.75, 4.1, HS + 21.0, 2.9, [-0.85, 0.85], 1.0);
  const Gm = vikyr(8.47, 6.2, HS + 21.3, 2.2, [-1.62, 0, 1.62], 1.0);
  // kupolovitá břidlicová střecha nad středním vikýřem, lucerna a špice
  K.jehlan(Gm, 0, 2.2, 3.3, 1.0, HS + 21.3, HS + 24.6, 4, BRID, { vicko: PLECH });
  K.box(Gm, -0.55, 0.55, 1.65, 2.75, HS + 24.6, HS + 25.3, PLECH);
  K.jehlan(Gm, 0, 2.2, 0.85, 0.05, HS + 25.3, HS + 25.9, 4, PLECH);
  K.box(Gm, -0.04, 0.04, 2.16, 2.24, HS + 25.9, HS + 27.2, '#5a5f66');
}
