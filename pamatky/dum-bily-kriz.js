// Dům Bílý kříž (býv. Militär-Kurhaus, Stiftung zum weißen Kreuz), Krále Jiřího 1017. Modelář: modelar-o.
// Historizující lázeňský dům na svahu: světle béžová (do růžova) fasáda s vodorovnou bosáží po celé výšce, tři podlaží od ulice
// (od údolí víc), mírně předstupující nárožní a střední rizality, mansardová střecha (tmavý plášť, nahoře zelená měď) se zdobnými
// vikýři, uprostřed uliční a jižní fasády štítový vikýř s volutami a okulem, na nárožích lucerničky s bání. Podle fotek z Commons
// (07 uliční průčelí, 03 a 04 nároží od jihu, 09 pohlednice 1899 od údolí), ortofota a dat (laser p90 28,5 m nad terénem údolní
// strany; okap podle fotek). Rámec K.F: +t = ZSZ (ulice Krále Jiřího, terén výš), −t = VJV (do údolí), −s = JJZ (k divákovi,
// přistavěná nová budova 558d42a0), +s = SSV.
export default function (M, K) {
  const F = K.F;
  const ZED = '#ddc9b1', ZED2 = '#d2bca3', BILA = '#ece3d2', SOKL = '#a79c8a', PLAST = '#3e4a49', MED = '#7fa594', MED2 = '#6f9785';
  const SKLO = '#45515e', SKLO2 = '#323c48';
  const E = 18.6, MZ = E + 4.6, MV = MZ + 1.6;                       // okap, zlom mansardy, plochý vršek
  const RADY = [[4.3, 6.7], [9.0, 11.5], [13.6, 16.1]];
  const S0 = -12.78, S1 = 10.75, T0 = -10.86, T1 = 10.86;

  const P = K.pudorys(0, F, 0.25);

  // ===== 1) zdi s bosáží, římsy =====
  K.hranol(F, P, K.dno, 2.6, SOKL, { vicko: false });
  K.hranol(F, P, 2.6, E, ZED, { vicko: false });
  for (const e of K.hrany(F, P)) if (e.divak > -0.4 && e.L > 3) { K.pasy(F, e.A, e.B, 2.6, 7.8, 0.45, K.sv(ZED, 0.88)); K.pasy(F, e.A, e.B, 8.2, E - 0.8, 0.55, K.sv(ZED, 0.9)); }
  K.rimsa(F, P, 2.5, 0.2, 0.12, BILA);
  K.rimsa(F, P, 7.8, 0.4, 0.22, BILA);
  K.rimsa(F, P, 12.5, 0.3, 0.15, BILA);
  K.rimsa(F, P, E - 0.6, 0.6, 0.55, BILA);

  // rizality: nárožní (předstupují 0.25 m) a střední, světlé nárožní pásy (armování)
  const rizalit = (A, B, u0, u1, k = 0.25) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ang = Math.atan2(B[1] - A[1], B[0] - A[0]), G = F.sub(A[0], A[1], ang);
    K.box(G, u0, u1, -k, 0, 2.6, E - 0.6, ZED2);
    K.pilastry(G, [u0, -k], [u1, -k], [0.3, u1 - u0 - 0.3], 0.6, 0.08, 2.6, E - 0.6, BILA);
    return { A: [A[0] + (B[0] - A[0]) * u0 / L + Math.sin(ang) * k, A[1] + (B[1] - A[1]) * u0 / L - Math.cos(ang) * k] };
  };
  const okna = (A, B, poz, rady = RADY, o = {}) => {
    K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: 1.15, rady: [rady[0]].filter(Boolean), sklo: SKLO, ram: BILA, ramS: 0.16, pricle: BILA, ...o });
    K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: 1.15, rady: rady.slice(1), sklo: SKLO, ram: BILA, ramS: 0.16, pricle: BILA, ...o });
  };

  // uliční průčelí (+t, ZSZ): 7 os, nárožní rizality, střední rizalit s portálem
  {
    const A = [S1, T1], B = [S0, T1], L = S1 - S0;            // vnějšek +t (vpravo od A -> B)
    rizalit(A, B, 0, 3.6); rizalit(A, B, L - 3.6, L); rizalit(A, B, L / 2 - 1.9, L / 2 + 1.9, 0.35);
    const poz = [1.8, 5.4, 8.6, L / 2, L - 8.6, L - 5.4, L - 1.8];
    K.okna(F, A, B, { pozice: poz, pocet: 7, sirka: 1.15, rady: RADY.slice(1), sklo: SKLO, ram: BILA, ramS: 0.18, pricle: BILA, od: 0.4 });
    K.okna(F, A, B, { pozice: poz, pocet: 7, sirka: 1.15, rady: [RADY[0]], sklo: SKLO, ram: BILA, ramS: 0.16, pricle: BILA, od: 0.4, vynech: [3] });
    K.dvere(F, A, B, L / 2, 1.7, 6.6, { h0: 2.8, oblouk: 'pul', barva: '#3d342c', ram: BILA, ramS: 0.25, od: 0.4 });
    K.box(F, S1 - L / 2 - 2.6, S1 - L / 2 + 2.6, T1, T1 + 1.2, K.dno, 2.75, SOKL);   // podesta před vchodem
  }
  // jižní fasáda (−s, JJZ, k divákovi): 5 os, štítový vikýř, balkon ve 2. patře; dole přistavěná budova (okna jen nahoře a na kraji)
  {
    const A = [S0, T1], B = [S0, T0], L = T1 - T0;
    rizalit(A, B, 0, 3.6); rizalit(A, B, L / 2 - 2.0, L / 2 + 2.0, 0.3);
    const poz = [1.8, 6.4, L / 2, L - 6.4, L - 1.8];
    K.okna(F, A, B, { pozice: poz, pocet: 5, sirka: 1.15, rady: RADY.slice(1), sklo: SKLO, ram: BILA, ramS: 0.18, pricle: BILA, od: 0.35 });
    K.okna(F, A, B, { pozice: [1.8], pocet: 1, sirka: 1.15, rady: [RADY[0]], sklo: SKLO, ram: BILA, ramS: 0.16, pricle: BILA, od: 0.35 });
    const G = F.sub(S0, 0, Math.PI / 2);                     // balkon: lokální +t = −s rámce (ven)
    K.box(G, -1.4, 1.4, 0, 1.3, 12.9, 13.15, BILA);
    K.balustrada(G, [-1.35, 1.2], [1.35, 1.2], 13.15, 0.95, '#3c4a45', { krok: 0.22, sokl: false });
  }
  // zadní a severní strana: jednoduchá okna, od údolí i suterén
  for (const e of K.hrany(F, P)) {
    if (e.L < 1.5 || e.n[1] > 0.7 || e.n[0] < -0.7) continue;
    const z = { rozestup: 3.3, sirka: 1.1, okraj: 1.2, sklo: SKLO, ram: e.divak > -0.4 ? BILA : null, ramS: 0.14, parapet: false };
    if (e.L < 3.5) { delete z.rozestup; z.pocet = 1; z.okraj = 0.3; }
    K.okna(F, e.A, e.B, { ...z, rady: e.n[1] < -0.7 ? [[0.0, 1.9], ...RADY] : RADY });
  }

  // ===== 2) mansardová střecha: tmavý strmý plášť, nahoře zelená měď =====
  K.mansarda(F, S0, S1, T0, T1, E, MZ - E, 1.1, MV - MZ, PLAST, { presah: 0.15, horni: MED, hornio: { tasky: false } });
  K.mansarda(F, S1 - 0.3, 12.79, -8.6, -3.5, E, MZ - E, 0.6, 0.3, PLAST, { presah: 0.2, horni: MED });   // malý výstupek SSV

  // zdobný vikýř s půlkruhovým oknem a obloučkovou stříškou (měď)
  const vikyr = (s, t, a) => {
    const G = F.sub(s, t, a);
    K.box(G, -0.85, 0.85, -1.6, 0.3, E - 0.1, E + 2.6, BILA);
    K.okna(G, [0.85, 0.3], [-0.85, 0.3], { pocet: 1, sirka: 0.9, rady: [[E + 0.4, E + 1.8]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false });
    K.stit(G, [0.95, 0.3], [-0.95, 0.3], E + 2.5, 0.75, BILA, 'pul', { tl: 0.25, od: -0.1, rimsa: false });
    K.sedlo(G, -0.85, 0.85, -1.6, 0.3, E + 2.5, 0.6, MED2, { osa: 't', presah: 0.08, stit: false, tasky: false });
  };
  // štítový vikýř s volutami, dvěma okny a okulem
  const stitovy = (s, t, a) => {
    const G = F.sub(s, t, a), w = 2.3;
    K.box(G, -w, w, -1.6, 0.35, E - 0.2, E + 3.0, BILA);
    K.okna(G, [w, 0.35], [-w, 0.35], { pocet: 2, sirka: 0.85, okraj: 1.25, rady: [[E + 0.4, E + 2.4]], sklo: SKLO, ram: ZED2, ramS: 0.12, parapet: false, pricle: BILA });
    K.profil(G, [w, 0.35], [-w, 0.35], [[0, E + 3.0], [0.3, E + 3.4], [0.9, E + 3.5], [1.4, E + 4.2], [1.6, E + 5.2], [2.0, E + 5.6], [2.3, E + 5.9], [2.6, E + 5.6], [3.0, E + 5.2], [3.2, E + 4.2], [3.7, E + 3.5], [4.3, E + 3.4], [4.6, E + 3.0]], 0.35, BILA, { od: -0.3 });
    K.okna(G, [0.55, 0.4], [-0.55, 0.4], { pocet: 1, sirka: 0.6, rady: [[E + 4.1, E + 4.7]], oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false, od: 0.06 });
    K.sedlo(G, -w, w, -3.0, 0.2, E + 3.0, 2.0, MED2, { osa: 't', presah: 0.1, stit: false, tasky: false });
    K.koule(G, 0, 0.2, E + 5.9, 0.2, BILA);
    K.box(G, -0.03, 0.03, 0.15, 0.25, E + 6.2, E + 7.4, '#3a3a38');
  };
  const L = S1 - S0, sm = (S0 + S1) / 2, tm = 0;
  stitovy(sm, T1, 0);                                        // ulice
  stitovy(S0, tm, Math.PI / 2);                              // jih
  for (const u of [1.8, 5.4, 8.6]) { vikyr(S1 - u, T1 - 0.15, 0); vikyr(S0 + u, T1 - 0.15, 0); }
  for (const u of [1.8, 6.4]) { vikyr(S0 + 0.15, T1 - u, Math.PI / 2); vikyr(S0 + 0.15, T0 + u, Math.PI / 2); }
  for (const s of [-8.5, -3.5, 1.5, 6.5]) vikyr(s, T0 + 0.15, Math.PI);
  for (const t of [-6.0, 0.0, 6.0]) vikyr(S1 - 0.15, t, -Math.PI / 2);
  void L;

  // lucerničky s bání na nárožích k ulici a k jihu
  for (const [s, t] of [[S0 + 1.6, T1 - 1.6], [S1 - 1.6, T1 - 1.6], [S0 + 1.6, T0 + 1.6]]) {
    K.valec(F, s, t, 0.75, MZ - 0.6, MV + 1.0, 8, BILA);
    K.okna(F.sub(s, t, Math.atan2(F.kDivakovi[1], F.kDivakovi[0]) - Math.PI / 2), [0.4, 0.75], [-0.4, 0.75], { pocet: 1, sirka: 0.4, rady: [[MV - 0.4, MV + 0.7]], oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false, od: 0.02 });
    K.kupole(F, s, t, 0.85, MV + 1.0, 1.0, MED, { n: 8, m: 4 });
    K.box(F.sub(s, t), -0.04, 0.04, -0.04, 0.04, MV + 2.0, MV + 3.0, '#3a3a38');
  }
  // komíny
  for (const [s, t] of [[-6.0, 4.0], [4.0, 4.0], [-6.0, -4.5], [4.0, -4.5], [-1.0, -7.0]]) K.box(F.sub(s, t), -0.45, 0.45, -0.6, 0.6, MV - 0.5, MV + 1.3, ZED2, { top: '#3d3a36' });
}
