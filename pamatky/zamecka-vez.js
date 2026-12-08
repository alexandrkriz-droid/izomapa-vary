// Zámecká věž, Karlovy Vary, Zámecký vrch 431 (městská hláska z r. 1608 na donjonu hradu Karla IV., barokní obnova 1766,
// podoba z 18.–19. st., rekonstrukce 2001; dnes restaurace). Modelář: modelar-a.
// Hranolová věž na kamenném (šedém, kvádrovém) soklovém podlaží, dvě krémová patra po třech osách s lososově okrovými
// nárožními lizénami, šambránami a kordonovými římsami, nahoře lodžiové patro se třemi oblouky na každé straně,
// nízká jehlanová břidlicová střecha s velkým přesahem, komín a malé vikýře, osmiboká otevřená lucerna s cibulovou bání,
// druhou malou makovicí a korouhví. Podle fotek z Commons (01, 05, 07, 08), ortofota a půdorysu z dat; laser stavbu nemá
// (DMP vrátil 0 bodů), výšky z fotek: okap ~13,6 m, báň ~24 m, korouhev ~25,5 m nad terénem u věže.
// Skála pod věží k Tržní kolonádě v terénu mapy není (terén je tu vyhlazený), proto se nemodeluje.
// Rámec F: s podél delší strany (k SV), t napříč (k SZ); stěna s = S0 je jihozápadní líc k divákovi mapy.
export default function (M, K) {
  const F = K.F;
  const KREM = '#ebe0c2', LOSOS = '#d9b088', LOSOS2 = '#c99f78', KAMEN = '#9b958b', KAMEN2 = '#8a847a';
  const BRID = '#4c535c', BRID2 = '#41474f', SKLO = '#45505c', STIN = '#5e564a', ZLATO = '#c9a54a';
  const D = K.dno;
  const S0 = -5.1, S1 = 4.8, T0 = -4.7, T1 = 4.7, sc = (S0 + S1) / 2;
  const HK = 3.3, HR1 = 6.95, HL = 10.5, HE = 13.6;      // sokl, kordon mezi patry, podlaha lodžie, okap
  const R = [[S0, T0], [S1, T0], [S1, T1], [S0, T1]];    // proti směru hodin
  const strany = [0, 1, 2, 3].map((i) => [R[i], R[(i + 1) % 4]]);

  // stromy mapy ve zdech věže pryč
  for (let s = S0; s <= S1; s += 2) for (let t = T0; t <= T1; t += 2) K.stromyPryc(F, s, t, 1.2);

  // ---------- kamenné soklové podlaží a krémová patra ----------
  K.hranol(F, R, D, HK, KAMEN, { vicko: false });
  K.hranol(F, R, HK, HL, KREM, { vicko: false });
  for (const [A, B] of strany) K.pasy(F, A, B, 0, HK - 0.3, 0.55, KAMEN2);
  K.rimsa(F, R, HK - 0.05, 0.3, 0.12, LOSOS);                 // kordon nad soklem
  K.rimsa(F, R, HR1, 0.22, 0.1, LOSOS);                       // kordon mezi patry
  K.rimsa(F, R, HL - 0.15, 0.45, 0.28, LOSOS);                // římsa pod lodžií
  // nárožní lizény
  for (const [s, t] of R) {
    const ds = s < sc ? 1 : -1, dt = t < 0 ? 1 : -1;
    K.box(F, Math.min(s, s + ds * 0.75), Math.max(s, s + ds * 0.75), Math.min(t, t - dt * 0.08), Math.max(t, t - dt * 0.08), HK, HL - 0.15, LOSOS);
    K.box(F, Math.min(s, s - ds * 0.08), Math.max(s, s - ds * 0.08), Math.min(t, t + dt * 0.75), Math.max(t, t + dt * 0.75), HK, HL - 0.15, LOSOS);
  }
  // okna: dvě patra po třech osách (šambrány a nadokenní římsy lososové), v soklu jedno malé okénko
  strany.forEach(([A, B], i) => {
    K.okna(F, A, B, { pocet: 3, sirka: 1.0, okraj: 2.2, rady: [[4.25, 5.95], [7.75, 9.45]], sklo: SKLO, ram: LOSOS, ramS: 0.14, pricle: '#f2ede0' });
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    for (const u of [2.2 + 0.5, L / 2, L - 2.7]) for (const h of [6.1, 9.6]) {           // nadokenní římsičky
      const m = [A[0] + d[0] * u, A[1] + d[1] * u], G = F.sub(m[0], m[1], Math.atan2(d[1], d[0]));
      K.box(G, -0.75, 0.75, -0.2, 0.02, h, h + 0.18, LOSOS);
    }
    if (i === 0 || i === 3) K.okna(F, A, B, { pocet: 1, sirka: 0.6, rady: [[1.5, 2.3]], sklo: SKLO, ram: null, parapet: false });
  });

  // ---------- lodžiové patro: tři oblouky na stranu, za nimi ustoupená zeď s okny ----------
  K.hranol(F, R, HL + 0.3, HE, KREM, { vicko: false });
  strany.forEach(([A, B]) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), bw = (L - 1.2) / 3;
    const poz = [0.6 + bw / 2, L / 2, L - 0.6 - bw / 2];
    K.okna(F, A, B, { pozice: poz, pocet: 3, sirka: bw - 0.7, rady: [[HL + 0.3, HE - 0.95 - (bw - 0.7) / 2]], oblouk: 'pul', sklo: STIN, ram: null, parapet: false, sviti: 0 });
    K.okna(F, A, B, { pozice: poz, pocet: 3, sirka: 0.7, rady: [[HL + 0.9, HL + 2.1]], sklo: SKLO, ram: null, parapet: false, od: 0.06 });
    K.okna(F, A, B, { pozice: poz, pocet: 3, sirka: bw - 0.7, rady: [[HL + 0.95, HL + 1.05]], sklo: '#3a3b3e', ram: null, parapet: false, sviti: 0, od: 0.09 });   // zábradlí
  });
  K.rimsa(F, R, HE - 0.75, 0.4, 0.2, LOSOS);                 // korunní římsa

  // ---------- jehlanová břidlicová střecha s velkým přesahem, vikýře, komín ----------
  const HV = 4.0, hw = (T1 - T0) / 2;
  K.valba(F, S0, S1, T0, T1, HE, HV, BRID, { presah: 0.75 });
  // podhled přesahu (tmavší deska, aby střecha nebyla zespodu průhledná)
  K.deska(F, [[S0 - 0.75, T0 - 0.75], [S0 - 0.75, T1 + 0.75], [S1 + 0.75, T1 + 0.75], [S1 + 0.75, T0 - 0.75]], HE - 0.75 * HV / hw - 0.02, '#6d6658');
  const sl = HV / hw;                                          // sklon střechy (m/m)
  K.vikyr(F, S0 + 1.6, 0, Math.PI / 2, 0.9, 1.0, HE + 1.6 * sl - 0.35, 0.8, KREM, BRID2);
  K.vikyr(F, sc, T0 + 1.6, Math.PI, 0.9, 1.0, HE + 1.6 * sl - 0.35, 0.8, KREM, BRID2);
  K.vikyr(F, sc, T1 - 1.6, 0, 0.9, 1.0, HE + 1.6 * sl - 0.35, 0.8, KREM, BRID2);
  K.box(F, -3.3, -2.5, 2.3, 3.1, HE + 1.0, HE + HV - 0.2, KREM);          // komín
  K.box(F, -3.4, -2.4, 2.2, 3.2, HE + HV - 0.2, HE + HV + 0.0, LOSOS2);

  // ---------- osmiboká lucerna s cibulovou bání ----------
  const ht = HE + HV - 0.5, rot = Math.PI / 8;
  K.jehlan(F, sc, 0, 1.2, 1.1, ht, ht + 0.9, 8, BRID2, { rot, buf: 'X' });                  // sokl lucerny
  K.jehlan(F, sc, 0, 0.8, 0.8, ht + 0.9, ht + 3.0, 8, '#2c2f33', { rot, buf: 'X' });          // tmavý vnitřek
  for (let i = 0; i < 8; i++) {                                                               // sloupky mezi oblouky
    const a = rot + i / 8 * Math.PI * 2;
    K.box(F.sub(sc + Math.cos(a) * 1.0, Math.sin(a) * 1.0, a), -0.12, 0.12, -0.12, 0.12, ht + 0.9, ht + 3.0, BRID);
  }
  K.jehlan(F, sc, 0, 1.2, 1.2, ht + 2.9, ht + 3.2, 8, BRID2, { rot, buf: 'X', vicko: true });     // římsa lucerny
  K.cibule(F, sc, 0, 1.1, ht + 3.2, 4.0, BRID, { n: 8 });
  K.koule(F, sc, 0, ht + 7.15, 0.14, ZLATO);
  K.box(F.sub(sc, 0), -0.04, 0.04, -0.04, 0.04, ht + 7.4, ht + 8.4, '#3a3b3e');               // korouhev
  K.box(F.sub(sc, 0), -0.04, 0.04, -0.45, 0.04, ht + 7.95, ht + 8.3, '#3a3b3e');
  K.kriz(F, sc, 0, ht + 8.2, 0.6, '#3a3b3e');
}
