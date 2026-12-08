// Vila Koretz (Petra Velikého 862), historizující vila. Modelář: modelar-x.
// Světle šedobílá omítka s bílými šambránami, pilastry a medailony, šedé plechové parapety a římsy, hlavní římsa s konzolami.
// Zvýšené přízemí s okny v půlkruhovém záklenku, dvě patra, břidlicová mansarda s bohatými vikýři s trojúhelníkovými
// a segmentovými štítky. Čtyři nárožní rizality, uprostřed J průčelí válcová věž o kus vyšší s kuželovou zvonovou
// střechou (fotka 02), kovové balkony. Fotky z Commons 01–06 (Zorka Sojka), ortofoto, laser (medián 15,8, max 17,5 m).
// Rámec K.F: +s = V, −s = Z (k divákovi), +t = S, −t = J (věž, k divákovi).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e6e9e1', DET = '#f7f7f3', SOKL = '#b9bcb6', PLECH = '#8a939a', BRID = '#4e5661', SKLO = '#3c4955', RAM = '#f8f8f5', KOV = '#2b2d31';
  const E = 12.8;                                                  // hlavní římsa
  const R1 = [1.9, 4.3], R2 = [5.5, 7.9], R3 = [9.0, 11.2];
  const lic = (str, x, c0, c1) => (str === '-s' ? [[x, c1], [x, c0]] : str === '+s' ? [[x, c0], [x, c1]] : str === '-t' ? [[c0, x], [c1, x]] : [[c1, x], [c0, x]]);
  const okna = (AB, us, r, o = {}) => K.okna(F, AB[0], AB[1], { pozice: us, pocet: us.length, sirka: o.w ?? 1.15, rady: [r], oblouk: o.oblouk, sklo: SKLO, ram: DET, ramS: 0.16, pricle: RAM, od: 0.05, parapet: true });
  const patra = (AB, us, o = {}) => { okna(AB, us, R1, { oblouk: 'pul', ...o }); okna(AB, us, R2, o); okna(AB, us, R3, { ...o, w: (o.w ?? 1.15) * 0.95 }); };
  const balkon = (AB, u, w, h, hl = 0.9) => {
    const [A, B] = AB, ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const H = F.sub(A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L, ang);
    K.box(H, -w / 2, w / 2, -hl, 0, h - 0.28, h, PLECH);
    for (const k of [-w / 2 + 0.3, w / 2 - 0.3]) K.box(H, k - 0.12, k + 0.12, -hl + 0.2, 0, h - 0.9, h - 0.28, DET);
    K.balustrada(H, [-w / 2 + 0.05, -hl + 0.06], [w / 2 - 0.05, -hl + 0.06], h, 1.0, KOV, { krok: 0.2, sokl: false });
  };
  const hmota = (P, h1) => {
    K.hranol(F, P, K.dno, 0.9, SOKL, { vicko: false });
    K.hranol(F, P, 0.9, h1, ZED, { vicko: DET });
    K.rimsa(F, P, 0.9, 0.22, 0.12, PLECH);
    K.rimsa(F, P, 4.75, 0.35, 0.16, DET);                         // kordon nad přízemím
    K.rimsa(F, P, 5.1, 0.08, 0.2, PLECH);
    K.rimsa(F, P, 8.3, 0.25, 0.12, DET);
    K.rimsa(F, P, h1 - 1.0, 0.45, 0.18, DET);                     // vlys s konzolami (pás)
    K.rimsa(F, P, h1 - 0.5, 0.5, 0.55, DET);
  };

  // ===== 1) hmota: jádro + nárožní rizality + vstupní rizalit na S =====
  const S0 = -7.9, S1 = 7.9, T0 = -5.0, T1 = 6.3;
  hmota([[S0, T0], [S1, T0], [S1, T1], [S0, T1]], E);
  const ROHY = [[-8.4, -5.7, -5.5, -2.8], [5.6, 8.4, -5.6, -2.9], [5.6, 8.3, 4.0, 6.8], [-8.4, -5.7, 4.2, 6.9]];
  for (const [a, b, c, d] of ROHY) hmota([[a, c], [b, c], [b, d], [a, d]], E);
  hmota([[-2.7, T1 - 0.2], [2.8, T1 - 0.2], [2.8, 7.15], [-2.7, 7.15]], E);

  // ===== 2) okna a balkony =====
  // nárožní rizality: jedna osa na každé vnější straně
  for (const [a, b, c, d] of ROHY) {
    const fs = a < 0 ? lic('-s', a, c, d) : lic('+s', b, c, d), ft = c < 0 ? lic('-t', c, a, b) : lic('+t', d, a, b);
    for (const AB of [fs, ft]) {
      const L = Math.hypot(AB[1][0] - AB[0][0], AB[1][1] - AB[0][1]);
      patra(AB, [L / 2], { w: 1.2 });
      K.pilastry(F, AB[0], AB[1], [0.25, L - 0.25], 0.35, 0.08, 0.9, E - 1.0, DET);
    }
  }
  // Z průčelí (k divákovi, fotka 06): dvě osy, přes ně balkon ve 2. patře
  {
    const AB = lic('-s', S0, -2.8, 4.2);
    patra(AB, [1.9, 5.1]);
    balkon(AB, 3.5, 4.6, R3[0] - 0.05, 0.95);
  }
  // J průčelí s věží (fotka 02): po stranách věže osa, balkon vpravo
  {
    const AB = lic('-t', T0, -5.7, 5.6);
    patra(AB, [1.6, 9.7]);
    balkon(AB, 9.7, 2.6, R3[0] - 0.05, 0.9);
  }
  // V a S strana (odvrácené)
  patra(lic('+s', S1, -2.9, 4.0), [1.9, 5.0]);
  { const AB = lic('+t', T1, -5.7, 5.6); patra(AB, [1.5, 9.8]); }
  { const AB = lic('+t', 7.15, -2.7, 2.8); patra(AB, [1.5, 4.0]); K.dvere(F, AB[0], AB[1], 2.75, 1.4, R1[1], { h0: 0.9, oblouk: 'pul', barva: '#3d3a36', ram: DET }); }

  // ===== 3) válcová věž na J =====
  const VS = 0.1, VT = -4.9, VR = 2.35, VE = E + 1.3;
  K.valec(F, VS, VT, VR, K.dno, 0.9, 16, SOKL);
  K.valec(F, VS, VT, VR, 0.9, VE, 16, ZED);
  for (const [h, v, p, c] of [[0.9, 0.22, 0.12, PLECH], [4.75, 0.35, 0.16, DET], [5.1, 0.08, 0.2, PLECH], [8.3, 0.25, 0.12, DET], [E - 1.0, 0.45, 0.18, DET], [VE - 0.9, 0.4, 0.15, DET], [VE - 0.5, 0.5, 0.5, DET]])
    K.rotace(F, VS, VT, h, [[VR + p, 0], [VR + p, v]], 16, c, { buf: 'X' });
  {
    const a0 = Math.atan2(F.kDivakovi[1], F.kDivakovi[0]);
    for (const da of [-1.0, 0, 1.0]) {
      const a = a0 + da + 0.35, H = F.sub(VS + Math.cos(a) * VR, VT + Math.sin(a) * VR, a - Math.PI / 2);
      for (const [r, ob] of [[R1, 'pul'], [R2, 0], [R3, 0], [[VE - 2.4, VE - 1.2], 0]]) K.okna(H, [0.6, 0], [-0.6, 0], { pocet: 1, sirka: 1.0, rady: [r], oblouk: ob, sklo: SKLO, ram: DET, ramS: 0.14, pricle: RAM, parapet: true, od: 0.03 });
    }
  }
  K.rotace(F, VS, VT, VE, [[VR + 0.6, 0], [VR + 0.2, 0.5], [VR * 0.7, 1.6], [VR * 0.35, 2.7], [0.2, 3.4], [0.04, 3.7]], 16, BRID);
  K.koule(F, VS, VT, VE + 3.6, 0.15, PLECH);
  K.box(F.sub(VS, VT), -0.04, 0.04, -0.04, 0.04, VE + 3.9, VE + 4.6, PLECH);

  // ===== 4) mansarda s vikýři =====
  K.mansarda(F, -8.4, 8.4, -5.6, 7.15, E, 3.4, 1.1, 1.2, BRID, { presah: 0.35 });
  const vik = (s, t, a, w = 1.3, stit = 'troj') => {
    const H = F.sub(s, t, a);
    K.box(H, -w / 2 - 0.25, w / 2 + 0.25, -1.5, 0, E, E + 2.5, DET);
    K.okna(H, [w / 2, 0], [-w / 2, 0], { pocet: 1, sirka: w * 0.75, rady: [[E + 0.4, E + 2.0]], sklo: SKLO, ram: RAM, ramS: 0.08, pricle: RAM, parapet: false });
    K.stit(H, [w / 2 + 0.3, 0], [-w / 2 - 0.3, 0], E + 2.5, stit === 'troj' ? 0.8 : 0.6, DET, stit, { tl: 0.3, od: -0.3, lem: DET });
    K.sedlo(H, -w / 2 - 0.25, w / 2 + 0.25, -1.5, -0.25, E + 2.5, 0.7, PLECH, { osa: 't', presah: 0.1, stit: false });
  };
  // Z: tři vikýře, J: dva vedle věže, V: dva, S: tři
  for (const [t, st] of [[-4.2, 'troj'], [0.7, 'pul'], [5.5, 'troj']]) vik(-8.4 + 0.25, t, Math.PI / 2, 1.3, st);
  for (const s of [-4.5, 4.6]) vik(s, -5.6 + 0.25, Math.PI, 1.3, 'pul');
  for (const t of [-1.5, 3.0]) vik(8.4 - 0.25, t, -Math.PI / 2);
  for (const s of [-4.5, 0.0, 4.5]) vik(s, 7.15 - 0.25, 0, 1.3, s === 0 ? 'pul' : 'troj');
  // komíny
  for (const [s, t] of [[-2.5, 1.5], [3.0, 2.5]]) K.box(F.sub(s, t), -0.4, 0.4, -0.35, 0.35, E + 3.6, E + 5.4, '#dcdcd6', { top: '#55575a' });
}
