// Lázeňský dům Continental, Tržiště 378/27, 1888–89 (H. Schidlo), parter 1891 (K. Eckl); německá novorenesance.
// Řadový dům mezi Tržištěm 377 (JJZ) a 380 (SSV); šestiosé průčelí do Tržiště míří na VJV (od mapy odvrácené), mapa vidí hlavně
// střechu a vikýře z profilu. Průčelí z pískovcově hnědé omítky s bohatou štukovou a kamenickou výzdobou: světlé přízemí s obchodním
// portálem (tři velká oblouková okna mezi dvěma obloukovými vchody v krajních osách), silně vyložená římsa, mírně předstupující boční
// rizality se zdvojenými okny; 1. a 2. patro obdélná okna se střídavě trojúhelnými a segmentovými frontony, 3. patro obloukové
// okna, mohutné kladí a korunní římsa na konzolách (nápis vynechán). Střecha ze světlého plechu: nad rizality dvouetážové vikýře
// (dvojice obloukových okének, štítek s reliéfem, segmentový fronton, hroty), mezi nimi čtyři menší vikýře se zelenými boky.
// Za předním traktem nižší střecha z tašek a vzadu nízká část se světlíky (ortofoto). Podle fotek z Commons (01–04 průčelí),
// ortofota a laseru DMP 1G (hřeben předního traktu ~26,5 m nad ulicí). Strany do dvora bez fotek – zjednodušeně.
// Rámec K.F: −s = průčelí do Tržiště (VJV), +s = dvůr a svah (ZSZ), +t = k Tržišti 377 (JJZ), −t = k Tržišti 380.
export default function (M, K) {
  const F = K.F;
  const ZED = '#b39b76', ZED2 = '#a48c68', ORN = '#c8b48f', SVETLA = '#d9d3c6', SOKL = '#9a958c', SKLO = '#36414c', SKLO2 = '#2b333c';
  const PLECH = '#b3b7b6', VIK = '#7f9682', VIKC = '#bfc2c0', TASKY = '#9c4a30', HNEDA = '#6e5a4c', OKNO = '#8fa2ad', DVERE = '#4a3426';
  const Z0 = K.vyskaF(F, -17.2, 0);                // ulice Tržiště před domem (~5,9 m pod M.g)
  const z = (h) => Z0 + h;
  const E = z(22.0), RH = z(26.5), ZR = z(15.5);   // korunní římsa, hřeben předního traktu, vršek zadní části

  // ===== hmota: celý půdorys do výšky zadní části, přední a střední trakt do korunní římsy
  const P = K.pudorys(0, F);
  K.hranol(F, K.odsad(P, -0.06), K.dno, ZR, ZED2, { vicko: HNEDA, st: 11 });
  const FA = [-15.93, 8.82], FB = [-16.75, -8.82];
  const U = [FB, [5, -6.3], [5, 8.07], FA];
  K.hranol(F, U, z(0.6), E, ZED, { vicko: PLECH });
  K.hranol(F, U, K.dno, z(0.6), SOKL, { vicko: false });

  const dirOf = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return { L, d: [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ang: Math.atan2(B[1] - A[1], B[0] - A[0]) }; };
  const subOn = (A, B, u) => { const { d, ang } = dirOf(A, B); return F.sub(A[0] + d[0] * u, A[1] + d[1] * u, ang); };
  const { L } = dirOf(FA, FB), G0 = subOn(FA, FB, 0);
  const pas = (h, v, k, col = ORN, u0 = 0, u1 = L) => K.box(G0, u0, u1, -k, 0.02, h, h + v, col);

  // ===== průčelí (FA -> FB, vnějšek −s)
  const RIZ = [[0, 3.7], [L - 3.7, L]];
  for (const [u0, u1] of RIZ) K.box(G0, u0, u1, -0.25, 0.02, z(6.8), z(21.2), ZED);           // boční rizality
  const OSY = [1.85, 4.55, 7.45, 10.35, 13.25, L - 1.85];
  const DVOJ = [1.3, 2.4, L - 2.4, L - 1.3], VNITR = OSY.slice(1, 5);
  // přízemí: světlý obchodní parter, dva obloukové vchody a tři velká oblouková okna se sloupky
  K.box(G0, -0.02, L + 0.02, -0.3, 0.02, Z0 - 0.3, z(6.2), SVETLA);
  for (const u of [OSY[0], OSY[5]]) K.dvere(F, FA, FB, u, 2.3, z(3.6), { h0: Z0, oblouk: 'pul', barva: DVERE, ram: ORN, ramS: 0.3, od: 0.32 });
  K.okna(F, FA, FB, { pozice: [5.9, 8.85, 11.8], pocet: 3, sirka: 2.5, rady: [[z(0.7), z(3.9)]], oblouk: 'pul', sklo: SKLO2, ram: ORN, ramS: 0.22, parapet: false, sviti: 0.7, od: 0.32 });
  pas(z(4.9), 0.55, 0.4, SVETLA);                 // pás s nápisem (bez písmen)
  pas(z(6.2), 0.3, 0.55); pas(z(6.5), 0.3, 0.8);  // silně vyložená římsa
  // 1. a 2. patro: frontony střídavě (rizality segmentové / trojúhelné)
  const patro = (h0, h1, krajTvar, strTvar) => {
    K.okna(F, FA, FB, { pozice: [...DVOJ, ...VNITR], pocet: 8, sirka: 0.95, rady: [[h0, h1]], sklo: SKLO, ram: ORN, ramS: 0.14, parapet: true, pricle: '#e9e4d8', od: 0.27 });
    for (const u of VNITR) K.okna(F, FA, FB, { pozice: [u], pocet: 1, sirka: 1.05, rady: [[h0, h1]], sklo: SKLO, ram: ORN, ramS: 0.14, parapet: true, pricle: '#e9e4d8' });
    for (const u of [OSY[0], OSY[5]]) { const G = subOn(FA, FB, u); K.box(G, -1.6, 1.6, -0.6, 0.02, h1 + 0.2, h1 + 0.45, ORN); K.stit(G, [-1.6, -0.3], [1.6, -0.3], h1 + 0.45, 0.75, ORN, krajTvar, { tl: 0.22, od: 0, rimsa: false }); }
    for (const u of VNITR) { const G = subOn(FA, FB, u); K.box(G, -0.85, 0.85, -0.35, 0.02, h1 + 0.2, h1 + 0.4, ORN); K.stit(G, [-0.85, -0.1], [0.85, -0.1], h1 + 0.4, 0.55, ORN, strTvar, { tl: 0.2, od: 0, rimsa: false }); }
  };
  patro(z(7.8), z(10.4), 'pul', 'troj');
  pas(z(11.6), 0.3, 0.3);
  patro(z(12.2), z(14.7), 'troj', 'pul');
  pas(z(15.9), 0.3, 0.3);
  // 3. patro: oblouková okna, kladí, korunní římsa na konzolách
  K.okna(F, FA, FB, { pozice: [...DVOJ, ...VNITR], pocet: 8, sirka: 0.95, rady: [[z(16.4), z(18.3)]], oblouk: 'pul', sklo: SKLO, ram: ORN, ramS: 0.13, parapet: true, od: 0.27 });
  K.pilastry(F, FA, FB, [3.15, 6.0, 8.9, 11.8, L - 3.15], 0.35, 0.36, z(16.0), z(19.0), ORN);
  pas(z(19.2), 1.3, 0.35, ZED2);
  for (let u = 0.4; u < L; u += 0.95) K.box(G0, u - 0.12, u + 0.12, -0.75, 0.02, z(20.5), z(21.2), ORN);
  pas(z(21.2), 0.8, 0.95);

  // ===== boční štítové zdi nad sousedy a dvorní stěny – bez výzdoby (bez fotek)

  // ===== střecha předního traktu: světlý plech, hřeben rovnoběžně s ulicí (laser: hřeben ~ s = −9)
  const SR = -9.0, SZ = -1.6;
  const aw = [0, 0, 0, 0];
  K.quad('R', F, [FA[0] - 0.5, FA[1], E - 0.2], [FB[0] - 0.5, FB[1], E - 0.2], [SR, -8.3, RH], [SR, 8.5, RH], PLECH, aw);
  K.quad('R', F, [SR, -8.3, RH], [SR, 8.5, RH], [SZ, 8.2, E], [SZ, -7.0, E], PLECH, aw);
  K.tri('X', F, [...FA, E], [SZ, 8.2, E], [SR, 8.5, RH], K.sv(ZED2, 0.95));
  K.tri('X', F, [...FB, E], [SZ, -7.0, E], [SR, -8.3, RH], K.sv(ZED2, 0.9));
  // střední trakt: tašky, zadní část: nízká střecha se světlíky (ortofoto)
  K.sedlo(F, SZ, 5.0, -6.9, 8.1, E - 0.4, 3.0, TASKY, { osa: 's', stit: ZED2, presah: 0.1 });
  for (let s = 6.5; s < 14.5; s += 2.2) K.sedlo(F, s, s + 1.4, -4.5, 5.5, ZR, 0.6, OKNO, { osa: 's', stit: OKNO, presah: 0.05, tasky: false });
  for (const [s, t] of [[-6.5, -6.5], [-5.0, 6.8], [2.5, -5.5]]) K.box(F, s - 0.35, s + 0.35, t - 0.45, t + 0.45, E + 1.0, E + 4.8, '#8f7f70', { top: '#3d3936' });

  // ===== vikýře
  for (const u of VNITR) {                         // menší vikýře: obloukové okno, zelené boky, oblá stříška
    const G = subOn(FA, FB, u), w = 1.55, d = 2.6, hv = 2.3;
    K.box(G, -w / 2, w / 2, 0.45, d, E - 0.3, E + hv, VIK);
    K.box(G, -w / 2 - 0.12, w / 2 + 0.12, 0.35, 0.55, E - 0.3, E + hv + 0.1, VIKC);
    K.okna(G, [-w / 2, 0.35], [w / 2, 0.35], { pocet: 1, sirka: 0.8, rady: [[E + 0.3, E + 1.5]], oblouk: 'pul', sklo: SKLO, ram: VIKC, ramS: 0.1, parapet: false, pricle: '#e9e4d8' });
    K.stit(G, [-w / 2 - 0.12, 0.35], [w / 2 + 0.12, 0.35], E + hv + 0.1, 0.6, VIKC, 'pul', { tl: 0.2, od: 0, rimsa: false });
    K.sedlo(G, -w / 2, w / 2, 0.45, d, E + hv, 0.6, PLECH, { osa: 't', presah: 0.08, stit: false, tasky: false });
    K.jehlan(G, 0, 0.45, 0.08, 0, E + hv + 0.6, E + hv + 1.3, 4, VIKC);
  }
  for (const u of [1.85, L - 1.85]) {              // dvouetážové vikýře nad rizality
    const G = subOn(FA, FB, u), w = 3.2, d = 3.2, h1 = E + 2.6, h2 = h1 + 1.8;
    K.box(G, -w / 2, w / 2, -0.25, d, E - 0.3, h1, ZED);
    K.okna(G, [-w / 2, -0.25], [w / 2, -0.25], { pozice: [w / 2 - 0.6, w / 2 + 0.6], pocet: 2, sirka: 0.85, rady: [[E + 0.4, E + 1.8]], oblouk: 'pul', sklo: SKLO, ram: ORN, ramS: 0.12, parapet: false });
    K.box(G, -w / 2 - 0.1, w / 2 + 0.1, -0.4, d, h1 - 0.25, h1, ORN);
    K.box(G, -1.0, 1.0, -0.15, d - 0.6, h1, h2, ZED);                                       // štítek s reliéfem
    K.box(G, -0.6, 0.6, -0.25, 0.0, h1 + 0.3, h2 - 0.3, ORN);
    K.stit(G, [-1.15, -0.15], [1.15, -0.15], h2, 0.6, ORN, 'pul', { tl: 0.3, od: 0, rimsa: false });
    K.sedlo(G, -1.0, 1.0, -0.1, d - 0.6, h2, 0.6, PLECH, { osa: 't', presah: 0.1, stit: false, tasky: false });
    K.sedlo(G, -w / 2, w / 2, 0.0, d, h1, 0.5, PLECH, { osa: 't', presah: 0.05, stit: false, tasky: false });
    K.jehlan(G, 0, 0.1, 0.18, 0, h2 + 0.6, h2 + 1.9, 6, '#8e9aa0');                         // hrot
    for (const x of [-1.45, 1.45]) K.jehlan(G, x, -0.1, 0.14, 0, h1, h1 + 1.0, 6, '#8e9aa0');
  }
}
