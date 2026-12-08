// Dům Zlatý jelen (Goldener Hirsch), Luční vrch 358/4: jeden z posledních hrázděných domů v centru, jádro z přelomu 18./19. st.,
// úprava 1883, rekonstrukce 2015–2020 obnovila strmou sedlovou střechu se štíty (předtím pultová střecha s atikou).
// Malý dům ve svahu nad Starou loukou: zděné přízemí a 1. patro (okna v červených šambránách), hrázděné 2. patro a štíty
// s červenými trámy, střecha ze šedého šindele s hřebenem napříč (štíty na delších stranách: hlavní čtyřosý do údolí k JV,
// druhý do uličky k SZ). Kratší strana k JJZ (k divákovi mapy) hladká s jedním oknem na patro, nahoře kus hrázdění.
// Podle fotek z Commons (01, 03, 04 hlavní štít, 02 strana k JJZ a štít do uličky, 05–06 z uličky), ortofota (hřeben napříč
// rámu) a dat (laser DMP je z doby pultové střechy, ~8 m – okap odhadnut z fotek, hřeben podle sklonu štítu).
// Rámec K.F: +s = k JJZ, −s = k SSV, +t = k JV (údolí, Stará louka), −t = k SZ (ulička Luční vrch).
export default function (M, K) {
  const F = K.F;
  const ZED = '#f1eee7', TRAM = '#a4483a', SINDEL = '#6f6b65', SKLO = '#3f4b57', SOKL = '#9a948a';
  const S0 = -3.93, S1 = 5.0, T0 = -2.85, T1 = 3.25;     // zjednodušený obdélník půdorysu (SZ stěna v datech mírně šikmá)
  const E = 7.3, V = 4.9;                                 // okap a výška střechy nad M.g (terén u JV štítu −1,6, u SZ +0,8)
  const P = [[S0, T0], [S1, T0], [S1, T1], [S0, T1]];
  K.hranol(F, P, K.dno, -1.3, SOKL, { vicko: false });
  K.hranol(F, P, -1.3, E, ZED, { vicko: false });
  // přístavek se vstupem u SSV konce (z dat)
  K.box(F, -5.05, S0, -2.5, -0.72, K.dno, 2.6, ZED, { top: SINDEL });

  const dirOf = (X, Y) => { const L = Math.hypot(Y[0] - X[0], Y[1] - X[1]); return { L, ang: Math.atan2(Y[1] - X[1], Y[0] - X[0]) }; };
  const subOn = (X, Y) => { const { ang } = dirOf(X, Y); return F.sub(X[0], X[1], ang); };   // s' podél zdi od X, −t' ven
  const tr = (G, u0, h0, u1, h1, w = 0.2) => K.tram(G, [u0, -0.05, h0], [u1, -0.05, h1], 0.08, w, TRAM);
  // hrázděné pole: vodorovné trámy (prah, okap), sloupky, krajní vzpěry
  const hrazdi = (G, L, h0, h1, sloupky, vzpery = true) => {
    tr(G, 0, h0, L, h0, 0.26); tr(G, 0, h1, L, h1, 0.26);
    tr(G, 0, 4.85, L, 4.85, 0.14); tr(G, 0, 6.55, L, 6.55, 0.14);
    for (const u of sloupky) tr(G, u, h0, u, h1, 0.2);
    if (vzpery) { tr(G, 0.15, h0 + 0.1, 1.3, h1 - 0.1, 0.18); tr(G, L - 0.15, h0 + 0.1, L - 1.3, h1 - 0.1, 0.18); }
  };
  // štít nad okapem: trámy po obvodu, hambalek, sloupky, okna ve dvou řadách a jedno nahoře
  const stit = (G, L) => {
    const lin = (u) => E + V * (1 - Math.abs(u - L / 2) / (L / 2));
    tr(G, 0.1, E + 0.1, L / 2, E + V - 0.15, 0.22); tr(G, L - 0.1, E + 0.1, L / 2, E + V - 0.15, 0.22);
    const hb = E + V * 0.45, hb2 = E + V * 0.75, u1 = L / 2 - (L / 2) * (1 - 0.45), u2 = L / 2 - (L / 2) * (1 - 0.75);
    tr(G, u1, hb, L - u1, hb, 0.18); tr(G, u2, hb2, L - u2, hb2, 0.16);
    for (const u of [L * 0.32, L * 0.44, L * 0.56, L * 0.68]) tr(G, u, E, u, Math.min(hb, lin(u)), 0.16);
    tr(G, L * 0.25, E + 0.1, L * 0.42, hb - 0.1, 0.15); tr(G, L * 0.75, E + 0.1, L * 0.58, hb - 0.1, 0.15);
    K.okna(G, [0, 0], [L, 0], { pozice: [L * 0.38, L * 0.62], pocet: 2, sirka: 0.75, rady: [[E + 0.45, E + 1.5]], sklo: SKLO, ram: '#ffffff', ramS: 0.08, parapet: false, pricle: '#ffffff', od: 0.06 });
    K.okna(G, [0, 0], [L, 0], { pozice: [L * 0.3, L * 0.7], pocet: 2, sirka: 0.5, rady: [[hb + 0.35, hb + 0.95]], sklo: SKLO, ram: '#ffffff', ramS: 0.08, parapet: false, od: 0.06 });
    K.okna(G, [0, 0], [L, 0], { pozice: [L / 2], pocet: 1, sirka: 0.45, rady: [[hb2 + 0.15, hb2 + 0.65]], sklo: SKLO, ram: '#ffffff', ramS: 0.08, parapet: false, od: 0.06 });
  };
  const OKNO = { sklo: SKLO, ram: '#ffffff', ramS: 0.08, parapet: true, pricle: '#ffffff', od: 0.06 };
  const SAMB = { sklo: SKLO, ram: TRAM, ramS: 0.18, parapet: true, pricle: '#ffffff', od: 0.06 };

  // ===== hlavní štít do údolí (JV, t = T1): přízemí a 1. patro zděné s červenými šambránami, 2. patro hrázděné, štít
  {
    const A = [S1, T1], B = [S0, T1], G = subOn(A, B), L = S1 - S0, POZ = [1.6, 3.6, 5.5, 7.4];
    K.okna(G, [0, 0], [L, 0], { ...SAMB, pozice: POZ, pocet: 4, sirka: 1.0, rady: [[-0.3, 1.0], [2.4, 3.9]] });
    hrazdi(G, L, 4.4, E, [0.15, 2.6, 4.5, 6.4, L - 0.15]);
    K.okna(G, [0, 0], [L, 0], { ...OKNO, pozice: POZ, pocet: 4, sirka: 0.95, rady: [[5.0, 6.4]] });
    stit(G, L);
  }
  // ===== štít do uličky (SZ, t = T0), stejná skladba, nižší terén
  {
    const A = [S0, T0], B = [S1, T0], G = subOn(A, B), L = S1 - S0, POZ = [1.6, 3.6, 5.5, 7.4];
    K.okna(G, [0, 0], [L, 0], { ...OKNO, pozice: [2.4, 6.6], pocet: 2, sirka: 0.9, rady: [[2.3, 3.7]] });
    hrazdi(G, L, 4.4, E, [0.15, 2.6, 4.5, 6.4, L - 0.15]);
    K.okna(G, [0, 0], [L, 0], { ...OKNO, pozice: POZ, pocet: 4, sirka: 0.85, rady: [[5.0, 6.3]] });
    stit(G, L);
  }
  // ===== kratší strana k JJZ (s = S1): hladká omítka, okno v přízemí a v 1. patře, nahoře vpravo pole hrázdění
  {
    const A = [S1, T0], B = [S1, T1], G = subOn(A, B), L = T1 - T0;
    K.okna(G, [0, 0], [L, 0], { ...OKNO, pozice: [2.2], pocet: 1, sirka: 0.9, rady: [[0.6, 1.9], [3.3, 4.6]] });
    tr(G, 0, E - 0.12, L, E - 0.12, 0.26);
    tr(G, 3.2, 4.6, L, 4.6, 0.24); tr(G, 3.2, 4.6, 3.2, E, 0.2); tr(G, 4.7, 4.6, 4.7, E, 0.18); tr(G, L - 0.1, 4.6, L - 0.1, E, 0.2);
    tr(G, 3.3, 5.7, L - 0.1, 5.7, 0.14); tr(G, 4.8, 4.7, L - 0.2, E - 0.2, 0.16);
  }
  // ===== kratší strana k SSV (s = S0): hladká, okna ze shaderu
  K.zed(F, [S0, T1], [S0, T0], 0.0, E, ZED, 0);

  // ===== střecha ze šindele, hřeben napříč rámu (štíty na stranách t = T0 a T1), červené čelní prkno
  K.sedlo(F, S0, S1, T0, T1, E, V, SINDEL, { osa: 't', presah: 0.35, stit: ZED });
  K.box(F, 0.6, 1.3, -0.4, 0.4, E + V - 1.4, E + V + 0.9, '#efece6', { top: '#4a4642' });   // komín
  K.box(F, 2.2, 2.9, -2.0, -1.4, E + 1.9, E + 2.25, '#5d6b78');                           // střešní okno
  for (const t of [T0 - 0.32, T1 + 0.32]) {
    const G = F.sub(0, t, 0), m = (S0 + S1) / 2;
    K.tram(G, [S0 - 0.38, 0, E - 0.3], [m, 0, E + V + 0.05], 0.07, 0.3, TRAM);
    K.tram(G, [S1 + 0.38, 0, E - 0.3], [m, 0, E + V + 0.05], 0.07, 0.3, TRAM);
  }
}
