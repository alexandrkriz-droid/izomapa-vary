// Dům Petr Veliký (Roter Adler), Stará louka 338/42, 1893–94 (J. Waldert, A. Bayer?), pozdní historismus s keramickými obklady.
// Řadový dům mezi růžovým domem Stará louka 337 (JZ, nižší) a Hotelem Palacký 339 se zelenou plechovou střechou a věžičkou (SV).
// Průčelí do Staré louky (JV) čtyřosé: přízemí s dřevěným obložením obchodu, 1. patro s trojúhelnými frontony nad krajními okny
// a balkonky, 2. patro se středním balkonem s kovaným zábradlím a keramickými medailony, ve 3. patře v krajních osách prosklené
// arkýře na konzolách, mezi nimi segmentová okna a keramický vlys (modrý), vyložená korunní římsa. V podkroví velký střední vikýř
// se dvěma obloukovými okny a volutovým štítem, za ním vyšší mansardová nástavba s mřížkou, po stranách menší vikýře s trojúhelnými
// frontony a balkony na střechách arkýřů. Podle fotek z Commons (02, 06–08 průčelí, 04–05 řada z druhého břehu), ortofota a laseru.
// Napárování: oid 836bbf90 (Stará louka 338); Wikidata ukazovala na 9f25221d = sousední Palacký.
// Rámec K.F: −s = JV (ulice), +s = SZ (svah), +t = JZ (soused 337), −t = SV (Palacký). Výšky od chodníku (HS pod M.g).
export default function (M, K) {
  const F = K.F;
  const ZED = '#d3d9cf', BILA = '#eceee8', BILA2 = '#dfe2dc', KER = '#66759a', SKLO = '#3f4b57', SKLO2 = '#2e353d';
  const DREVO = '#6b4632', SOKL = '#8f8b82', BRID = '#585e66', PLECH = '#9aa1a6', KOV = '#2d2f33', KOMIN = '#c9ccc6';
  const HS = -5.6;                          // chodník Staré louky před domem (vůči M.g)
  const z = (h) => HS + h;
  const E = z(16.4);                        // korunní římsa (foto 04: ~16,5 m nad chodníkem)

  // půdorys z dat (oid 836bbf90), proti směru hodin
  const UA = [-9.65, 5.22], UB = [-9.65, -5.17];          // uliční čára (JZ konec -> SV konec)
  const P = [[9.66, 2.4], [7.85, 2.36], [7.86, 5.22], UA, UB, [7.85, -5.17], [7.86, -1.05], [9.7, -1.07]];
  const HL = [UA, UB, [7.85, -5.17], [7.85, 5.22]];       // hlavní hmota (bez zadního přístavku)
  K.hranol(F, HL, K.dno, E, ZED, { vicko: false });
  K.hranol(F, [[9.66, 2.4], [7.6, 2.36], [7.6, -1.05], [9.7, -1.07]], K.dno, E - 2.6, ZED, { vicko: BRID2() });
  function BRID2() { return K.sv(BRID, 1.1); }

  const dirOf = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return { L, d: [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ang: Math.atan2(B[1] - A[1], B[0] - A[0]) }; };
  const subOn = (A, B, u) => { const { d, ang } = dirOf(A, B); return F.sub(A[0] + d[0] * u, A[1] + d[1] * u, ang); };   // s' podél zdi, −t' ven
  const G0 = subOn(UA, UB, 0), L = dirOf(UA, UB).L;
  const pas = (h, v, k, col = BILA, u0 = 0, u1 = L) => K.box(G0, u0, u1, -k, 0.02, h, h + v, col);
  const OSY = [1.45, 3.95, 6.45, 8.95];
  const okna = (poz, rady, o = {}) => K.okna(F, UA, UB, { pozice: poz, pocet: poz.length, sirka: 1.15, rady, sklo: SKLO, ram: BILA, ramS: 0.14, pricle: '#f2f2ee', ...o });
  const zabradli = (G, u0, u1, k, h, v = 0.95) => {          // kované zábradlí (tmavé) na desce
    K.box(G, u0, u1, -k, 0.02, h - 0.22, h, BILA);
    K.box(G, u0, u1, -k, -k + 0.06, h + v - 0.06, h + v, KOV);
    for (let u = u0 + 0.12; u < u1; u += 0.24) K.box(G, u - 0.025, u + 0.025, -k, -k + 0.05, h, h + v, KOV);
  };

  // ===== přízemí: dřevěné obložení obchodu, vstup v ose, pás s kuželkami
  pas(K.dno, -K.dno + z(0.4), 0.06, SOKL);
  K.box(G0, 0.2, L - 0.2, -0.22, 0.02, z(0.4), z(4.0), DREVO);
  K.okna(F, UA, UB, { pozice: [1.6, 3.7, 6.7, 8.8], pocet: 4, sirka: 1.7, rady: [[z(1.0), z(3.3)]], sklo: SKLO2, ram: K.sv(DREVO, 0.8), ramS: 0.1, parapet: false, sviti: 0.7, od: 0.24 });
  K.dvere(F, UA, UB, 5.2, 1.3, z(3.3), { h0: z(0.1), barva: '#3a2a20', ram: K.sv(DREVO, 1.2), ramS: 0.15, od: 0.24 });
  pas(z(4.0), 0.5, 0.35, BILA);
  for (const [u0, u1] of [[3.1, 4.6], [5.9, 7.4]]) for (let u = u0 + 0.15; u < u1; u += 0.3) K.box(G0, u - 0.06, u + 0.06, -0.3, -0.2, z(4.5), z(5.0), BILA2);
  K.box(G0, 4.75, 5.65, -0.35, 0.02, z(4.3), z(5.3), '#6a3c2c');                      // pamětní deska (bez textu)

  // ===== 1. patro: 4 okna, krajní s trojúhelnými frontony a balkonky
  okna(OSY, [[z(5.5), z(7.8)]], { parapet: true });
  K.pasy(F, UA, UB, z(5.0), z(8.6), 0.45, BILA2);
  for (const u of [OSY[0], OSY[3]]) {
    const G = subOn(UA, UB, u);
    K.stit(G, [-0.85, -0.04], [0.85, -0.04], z(8.05), 0.6, BILA, 'troj', { tl: 0.25, od: 0.0, rimsa: false });
    K.box(G, -0.9, 0.9, -0.3, 0.02, z(7.9), z(8.05), BILA);
    zabradli(G, -1.15, 1.15, 0.75, z(5.0), 0.9);
  }
  for (const u of [OSY[1], OSY[2]]) K.box(subOn(UA, UB, u), -0.8, 0.8, -0.18, 0.02, z(8.0), z(8.4), KER);      // keramické vlysy nad okny
  pas(z(8.7), 0.35, 0.3);

  // ===== 2. patro: okna, medailony, střední balkon přes dvě osy
  okna(OSY, [[z(9.7), z(11.8)]], { parapet: true });
  zabradli(G0, OSY[1] - 1.1, OSY[2] + 1.1, 0.95, z(9.15), 0.95);
  for (const u of [OSY[1] - 0.9, OSY[2] + 0.9]) K.box(subOn(UA, UB, u), -0.15, 0.15, -0.85, 0.02, z(8.6), z(9.0), BILA);   // konzoly balkonu
  for (const u of OSY) K.box(subOn(UA, UB, u), -0.32, 0.32, -0.1, 0.02, z(12.15), z(12.75), KER);                       // medailony
  K.pilastry(F, UA, UB, [0.15, 2.7, 5.2, 7.7, L - 0.15], 0.3, 0.1, z(5.0), z(12.4), BILA2);
  for (const u of [2.7, 5.2, 7.7]) K.box(subOn(UA, UB, u), -0.07, 0.07, -0.13, 0.02, z(9.6), z(11.9), KER);             // keramické pásky v pilastrech
  pas(z(12.85), 0.3, 0.32);

  // ===== 3. patro: krajní prosklené arkýře na konzolách, střední segmentová okna, keramický vlys
  okna([OSY[1], OSY[2]], [[z(13.5), z(15.0)]], { oblouk: 'seg', sirka: 1.05 });
  K.box(G0, 3.1, 7.3, -0.08, 0.02, z(15.35), z(15.8), KER);
  const ARK = [[0.2, 2.95], [L - 2.95, L - 0.2]], AK = 0.95, a0 = z(12.9), a1 = z(15.55);
  for (const [u0, u1] of ARK) {
    K.box(G0, u0, u1, -AK, 0.02, a0, a0 + 0.95, BILA);                                 // parapet arkýře s keramikou
    K.box(G0, u0 + 0.25, u1 - 0.25, -AK - 0.03, -AK + 0.1, a0 + 0.3, a0 + 0.7, KER);
    K.box(G0, u0, u1, -AK + 0.05, 0.02, a0 + 0.95, a1, BILA);                          // prosklená lodžie
    K.okna(G0, [u0 + 0.1, -AK + 0.05], [u1 - 0.1, -AK + 0.05], { pocet: 3, sirka: 0.72, okraj: 0.45, rady: [[a0 + 1.05, a1 - 0.2]], sklo: SKLO, ram: null, parapet: false, pricle: '#f2f2ee', od: 0.01 });
    K.okna(G0, [u0, 0], [u0, -AK + 0.05], { pocet: 1, sirka: 0.5, rady: [[a0 + 1.05, a1 - 0.2]], sklo: SKLO, ram: null, parapet: false, od: 0.01 });
    K.okna(G0, [u1, -AK + 0.05], [u1, 0], { pocet: 1, sirka: 0.5, rady: [[a0 + 1.05, a1 - 0.2]], sklo: SKLO, ram: null, parapet: false, od: 0.01 });
    K.box(G0, u0 - 0.08, u1 + 0.08, -AK - 0.12, 0.02, a1, a1 + 0.25, BILA);             // deska arkýře = podlaha balkonu
    for (const u of [u0 + 0.35, u1 - 0.35]) K.box(G0, u - 0.17, u + 0.17, -AK + 0.1, 0.02, a0 - 0.8, a0, BILA);   // konzoly
  }

  // ===== korunní římsa na konzolách
  pas(E - 0.55, 0.25, 0.35); pas(E - 0.3, 0.3, 0.7, BILA2);
  for (let u = 0.3; u < L; u += 0.55) K.box(G0, u - 0.07, u + 0.07, -0.6, 0.02, E - 0.55, E - 0.3, BILA);

  // ===== střecha: přední mansardový trakt (strmá plocha do ulice), za ním sedlo podél hloubky a jehlan nad zadním traktem
  const T0 = -5.17, T1 = 5.22, MS = -7.9, M1 = E + 3.0, ZS = -1.4;
  const aw = [1, F.P(0, 0, M1)[1], F.P(0, 0, E)[1], 0];
  K.quad('R', F, [-10.35, T1, E - 0.05], [-10.35, T0, E - 0.05], [MS, T0, M1], [MS, T1, M1], BRID, aw);
  K.quad('R', F, [MS, T1, M1], [MS, T0, M1], [ZS, T0, M1 + 0.3], [ZS, T1, M1 + 0.3], K.sv(BRID, 1.12));
  for (const t of [T0, T1]) K.quad('X', F, [-9.65, t, E], [ZS, t, E], [ZS, t, M1 + 0.3], [MS, t, M1], K.sv(ZED, 0.93));
  K.sedlo(F, ZS, 4.2, T0, T1, E, 3.3, PLECH, { osa: 's', presah: 0.05, stit: K.sv(ZED, 0.93), tasky: false });
  K.sedlo(F, 4.2, 7.85, T0, T1, E, 2.4, PLECH, { osa: 't', valba: [2.2, 2.2], presah: 0.1, tasky: false });
  K.box(F, 4.0, 4.6, -1.2, 1.2, E - 0.5, E + 2.4, K.sv(ZED, 0.9));                     // světlík mezi trakty (stín na ortofotu)
  for (const [s, t] of [[-3.0, 4.6], [2.0, -4.6], [6.9, 4.4]]) K.box(F, s - 0.35, s + 0.35, t - 0.4, t + 0.4, E + 1.5, E + 3.6, KOMIN, { top: '#3d3936' });

  // ===== podkroví: střední vikýř se dvěma obloukovými okny a volutovým štítem, za ním mansardová nástavba
  const GU = (u) => subOn(UA, UB, u);
  {
    const G = GU(5.2), w = 4.6, h1 = E + 2.65;
    K.box(G, -w / 2, w / 2, -0.05, 2.4, E - 0.2, h1, BILA2);
    K.okna(G, [-w / 2, -0.05], [w / 2, -0.05], { pozice: [1.55, 3.05], pocet: 2, sirka: 0.95, rady: [[E + 0.5, E + 1.9]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.13, parapet: true, pricle: '#f2f2ee' });
    for (const u of [-1.9, 1.9]) K.box(G, u - 0.4, u + 0.4, -0.12, 0.02, E + 0.9, E + 1.4, KER);
    K.pilastry(G, [-w / 2, -0.05], [w / 2, -0.05], [0.2, w / 2, w - 0.2], 0.3, 0.12, E, h1, BILA);
    K.box(G, -w / 2 - 0.15, w / 2 + 0.15, -0.35, 2.4, h1 - 0.3, h1, BILA);
    K.stit(G, [-w / 2 + 0.2, -0.1], [w / 2 - 0.2, -0.1], h1, 1.7, BILA, 'vlna', { tl: 0.35, od: -0.05, lem: BILA });
    K.mansarda(G, -2.2, 2.2, 0.6, 4.4, E + 2.6, 1.3, 0.45, 0.35, BRID, { presah: 0.1 });
    K.box(G, -1.8, 1.8, 1.0, 1.06, E + 4.25, E + 4.5, KOV); K.box(G, -1.8, 1.8, 4.0, 4.06, E + 4.25, E + 4.5, KOV);   // mřížka na hřebeni
  }
  // boční vikýře nad arkýři: obloukové okno, trojúhelný fronton, kuželka, balkon na arkýři
  for (const u of [1.55, L - 1.55]) {
    const G = GU(u), w = 2.0, h1 = E + 2.2;
    K.box(G, -w / 2, w / 2, 0.15, 2.4, E - 0.2, h1, BILA2);
    K.okna(G, [-w / 2, 0.15], [w / 2, 0.15], { pozice: [w / 2], pocet: 1, sirka: 0.85, rady: [[E + 0.25, E + 1.55]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: '#f2f2ee' });
    K.stit(G, [-w / 2 - 0.1, 0.1], [w / 2 + 0.1, 0.1], h1, 0.95, BILA, 'troj', { tl: 0.3, od: -0.05, lem: BILA });
    K.sedlo(G, -w / 2, w / 2, 0.15, 2.4, h1, 0.95, BRID, { osa: 't', presah: 0.1, stit: false, tasky: false });
    K.koule(G, 0, 0.0, h1 + 0.95, 0.15, BILA);
    const [u0, u1] = u < 5 ? ARK[0] : ARK[1];
    const G2 = GU(0);
    K.box(G2, u0, u1, -AK - 0.05, 0.02, E - 0.85, E - 0.85 + 0.01, BILA);
    K.box(G2, u0, u1, -AK - 0.05, -AK + 0.01, E - 0.0, E + 0.06, KOV);
    for (let x = u0 + 0.12; x < u1; x += 0.24) K.box(G2, x - 0.025, x + 0.025, -AK - 0.05, -AK, E - 0.85, E, KOV);
    for (const x of [u0, u1]) K.box(G2, x - 0.025, x + 0.025, -AK - 0.05, 0.02, E - 0.85, E, KOV);
  }

  // ===== zadní (dvorní) strany do svahu: jednoduše okna po patrech
  const ZR = [[z(9.7), z(11.6)], [z(13.3), z(15.1)]];
  K.okna(F, [7.85, -5.17], [7.85, -1.05], { pocet: 2, sirka: 1.0, rady: ZR, sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  K.okna(F, [7.86, 2.36], [7.86, 5.22], { pocet: 1, sirka: 1.0, rady: ZR, sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  K.okna(F, [9.7, -1.07], [9.66, 2.4], { pocet: 2, sirka: 0.9, rady: [[z(9.7), z(11.4)]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
}
