// Dům Kaiserbad (Mariánskolázeňská 307/27), z památkového souboru domů Mariánskolázeňské ulice. Modelář: modelar-T.
// Předchozí verze omylem ukazovala dům Sofie (č. p. 302), viz model.md.
// Podle fotek z Commons (048 a 119 průčelí šikmo od severu, 166 jižní konec u Horníku), ortofota a laseru DMP 1G
// (ulice 383,1 m n. m., vršek střechy 412,5–413,5 m = ~30 m nad ulicí). Krémové desetiosé průčelí na západ (k Teplé):
// přízemí s oblouky, 1. patro s okry lemovanými záklenky, balkony na krajích v 1.–5. patře a dlouhé střední ve 3.–5. patře,
// nad 5. patrem terasa s balustrádou a trojúhelníkovým rámem, ustoupené patro se sloupky, tmavě šedá mansarda mezi dvěma
// štítovými zdmi, osm malých vikýřů a velký uprostřed. Nápis vynechán. Rámec: K.svet, posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const S = K.svet, D = K.dno;
  const ZED = '#f0e4c0', ZED2 = '#d2cab0', SVETLA = '#f2ecda', OKR = '#d2ad62', BALK = '#f0eadb', VYPLN = '#b4c2b8', SKLO = '#46505a',
    BILA = '#f0ede4', STRECHA = '#474b52', LEM = '#3a3d42', PLOCHA = '#6c7075';
  const NE = w(1457.13, 539.17), NW = w(1444.19, 536.33), SW = w(1448.63, 513.09), SE = w(1461.17, 517.9);
  const hS = K.vyskaF(S, ...w(1444.9, 524.7)), z = (h) => hS + h;          // výšky od ulice před průčelím
  const PATRO = (i) => z(4.5 + (i - 1) * 3.72);                           // podlaha i-tého patra (1–5)
  const TER = z(23.1), OKAP = z(26.1), M1 = z(29.5), TOP = z(30.1);
  const L = Math.hypot(SW[0] - NW[0], SW[1] - NW[1]), G = S.sub(NW[0], NW[1], Math.atan2(SW[1] - NW[1], SW[0] - NW[0]));   // s = podél od severu k jihu, −t = ven
  const lerp = (A, B, f) => [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f];
  const HL = 12.9, sev = (v) => lerp(NW, NE, v / HL), jih = (v) => lerp(SW, SE, v / HL);   // body bočních zdí v hloubce v
  const plna = (A, B, h0, h1, c) => K.quad('X', S, [...A, h0], [...B, h0], [...B, h1], [...A, h1], c);
  const okna = (pozice, sirka, h0, h1, o = {}) => K.okna(S, NW, SW, { pozice, pocet: pozice.length, sirka, rady: [[h0, h1]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, sviti: 0.3, od: 0.05, ...o });
  const OSY = [1.4, 3.8, 6.1, 8.4, 10.8, 13.2, 15.5, 17.8, 20.0, 22.2];

  // ---------- hmota po terasu ----------
  K.hranol(S, [NE, NW, SW, SE], D, TER, ZED, { vicko: '#a9a59a' });
  plna(sev(0.02), NE, z(0), TER, ZED2);
  K.box(G, 0, L, -0.06, 0.02, D, z(0.5), '#b9b19c');
  K.box(G, 0, L, -0.05, 0.02, PATRO(5), TER, SVETLA);                      // světlejší nejvyšší patro
  for (const [h, k] of [[PATRO(1) - 0.25, 0.14], [PATRO(2) - 0.25, 0.1], [PATRO(5) - 0.15, 0.12]]) K.box(G, 0, L, -k, 0.02, h, h + 0.22, K.sv(ZED, 1.06));
  K.box(G, -0.05, L + 0.05, -0.4, 0.02, TER - 0.3, TER + 0.05, BALK);       // římsa pod balustrádou

  // ---------- přízemí ----------
  for (const [a, b] of [[2.7, 7.0], [7.5, 11.6], [14.4, 18.4], [19.0, 23.0]]) K.box(G, a, b, -0.05, 0.02, z(0.5), z(3.5), OKR);
  for (const [a, b] of [[2.9, 6.8], [7.7, 11.4], [14.6, 18.2], [19.2, 22.8]]) K.box(G, a, b, -0.07, 0.02, z(0.5), z(3.3), SVETLA);
  okna([3.9, 5.9, 8.6, 10.5, 15.5, 17.3, 20.1, 21.9], 1.35, z(0.55), z(2.3), { oblouk: 'pul', ram: null, sklo: '#343c45', sviti: 0.6, od: 0.09 });
  K.dvere(S, NW, SW, 1.4, 1.4, z(2.5), { h0: z(0.1), oblouk: 'pul', barva: '#8a6a34', ram: OKR, ramS: 0.2 });
  K.dvere(S, NW, SW, 13.0, 1.6, z(2.9), { h0: z(0.1), barva: '#5b4a30', ram: OKR, ramS: 0.2 });
  K.quad('X', G, [11.9, -1.5, z(3.05)], [14.1, -1.5, z(3.05)], [14.1, 0, z(3.7)], [11.9, 0, z(3.7)], '#4a4f4c');   // markýza vchodu
  for (const u of [7.25, 18.7]) K.box(G, u - 0.2, u + 0.2, -0.12, 0.02, z(0.3), z(3.6), OKR);                      // bosované pilíře

  // ---------- okna pater ----------
  okna(OSY, 1.25, PATRO(1) + 0.75, PATRO(1) + 2.45, { oblouk: 'pul', sklo: SVETLA, ram: OKR, ramS: 0.16, sviti: 0, od: 0.03 });
  okna(OSY, 1.05, PATRO(1) + 0.75, PATRO(1) + 2.45, { pricle: BILA, od: 0.07 });
  for (let i = 2; i <= 5; i++) {
    const b = PATRO(i), dv = i >= 3, od = i === 5 ? 0.1 : 0.05;                                        // za balkony okna až k podlaze
    okna(OSY.filter((_, k) => k !== 2 && k !== 7), 1.15, b + (dv ? 0.15 : 0.7), b + 2.55, { od, pricle: BILA, ram: i < 5 ? K.mix(OKR, ZED, 0.45) : BILA });
    okna([OSY[2], OSY[7]], 1.05, b + 0.75, b + 2.5, { od, pricle: BILA, parapet: true, ram: i < 5 ? K.mix(OKR, ZED, 0.45) : BILA });
    if (i < 5) for (const u of [OSY[2], OSY[7]]) K.box(G, u - 0.5, u + 0.5, -0.07, 0.02, b + 2.8, b + 3.45, K.mix(OKR, ZED, 0.35));       // štukové pole nad oknem
  }

  // ---------- balkony ----------
  const balkon = (u0, u1, b, kamen) => {
    const d = 1.15, c = kamen ? VYPLN : K.mix(VYPLN, ZED, 0.25), n = Math.round((u1 - u0) / 1.15);
    K.box(G, u0, u1, -d, 0.02, b - 0.22, b, BALK, { dno: true });
    K.box(G, u0 - 0.05, u1 + 0.05, -d - 0.05, 0.02, b - 0.28, b - 0.16, LEM);
    K.box(G, u0 + 0.3, u1 - 0.3, -d + 0.3, 0.02, b - 0.5, b - 0.28, K.sv(ZED, 0.92));
    K.box(G, u0 + 0.05, u1 - 0.05, -d + 0.02, -d + 0.08, b, b + 0.85, c);
    for (const u of [u0, u1 - 0.06]) K.box(G, u, u + 0.06, -d + 0.05, 0, b, b + 0.85, c);
    if (kamen) for (let i = 0; i <= n; i++) { const u = u0 + 0.13 + (u1 - u0 - 0.26) * i / n; K.box(G, u - 0.13, u + 0.13, -d - 0.03, -d + 0.2, b, b + 0.92, BALK); }
    K.box(G, u0 - 0.02, u1 + 0.02, -d - 0.05, -d + 0.15, b + 0.85, b + 0.95, kamen ? BALK : c);
  };
  for (let i = 1; i <= 5; i++) {
    balkon(0.35, 4.95, PATRO(i), i >= 3); balkon(18.85, 23.3, PATRO(i), i >= 3);
    if (i >= 3) balkon(7.3, 16.7, PATRO(i), true);
  }
  for (const u of [7.05, 16.95]) K.box(G, u - 0.07, u + 0.07, -0.16, 0, z(3.7), TER - 0.3, LEM);                  // svody

  // ---------- terasa: balustráda, plné střední pole (bez nápisu), trojúhelníkový rám ----------
  K.balustrada(G, [0, -0.1], [7.6, -0.1], TER, 0.95, BALK, { krok: 0.38 });
  K.balustrada(G, [16.6, -0.1], [L, -0.1], TER, 0.95, BALK, { krok: 0.38 });
  K.box(G, 7.6, 16.6, -0.22, 0.02, TER, TER + 1.0, BILA, { top: BALK });
  for (const u of [0.2, 2.6, 5.0, 7.5, 16.7, 19.0, 21.3, L - 0.2]) K.box(G, u - 0.2, u + 0.2, -0.28, 0.08, TER, TER + 1.05, BALK);
  for (const u of [8.0, 16.2]) K.tram(G, [u, -0.05, TER + 0.95], [12.1, -0.05, TER + 2.6], 0.24, 0.3, BILA);

  // ---------- ustoupené patro: po stranách zasklené, uprostřed otevřená lodžie ----------
  {
    const G1 = G.sub(0, 0.9), zz = (a, b, t) => { K.box(G, a, b, t, t + 0.2, TER, OKAP, ZED); };
    zz(0.05, 7.4, 1.0); zz(16.8, L - 0.1, 1.0); zz(7.4, 16.8, 3.0);
    for (const u of [7.4, 16.8]) K.box(G, u - 0.1, u + 0.1, 1.0, 3.2, TER, OKAP, ZED);
    K.okna(G1, [0, 0], [L, 0], { pozice: [1.5, 3.7, 5.9, 18.3, 20.4, 22.3], pocet: 6, sirka: 1.75, rady: [[TER + 0.5, TER + 2.45]], sklo: SKLO, ram: null, parapet: false, sviti: 0.5, od: -0.04 });
    K.okna(G.sub(0, 3), [0, 0], [L, 0], { pozice: [8.9, 11.0, 13.2, 15.3], pocet: 4, sirka: 1.6, rady: [[TER + 0.2, TER + 2.3]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, sviti: 0.5 });
    for (const u of [0.2, 2.6, 4.8, 7.3, 9.7, 14.5, 16.9, 19.3, 21.4, L - 0.25]) K.box(G, u - 0.14, u + 0.14, 0.6, 0.95, TER, OKAP - 0.35, BALK);
    K.box(G, 0, L - 0.02, 0.55, 1.05, OKAP - 0.4, OKAP, BALK);
  }

  // ---------- štítové zdi a mansarda ----------
  const PROFIL = [[0.45, OKAP], [3.9, M1], [6.7, TOP], [10.7, M1], [HL, OKAP]];
  for (const [f, c] of [[sev, ZED2], [jih, ZED2]]) {
    K.quad('X', S, [...f(0.95), TER], [...f(HL), TER], [...f(HL), OKAP], [...f(0.95), OKAP], c);
    for (let i = 1; i < 4; i++) K.tri('X', S, [...f(PROFIL[0][0]), OKAP], [...f(PROFIL[i][0]), PROFIL[i][1]], [...f(PROFIL[i + 1][0]), PROFIL[i + 1][1]], c);
  }
  plna(SE, NE, TER, OKAP, ZED2);
  for (let i = 0; i < 4; i++) {
    const [v0, h0] = PROFIL[i], [v1, h1] = PROFIL[i + 1], strma = i === 0 || i === 3;
    K.quad('R', S, [...sev(v0), h0 + 0.04], [...jih(v0), h0 + 0.04], [...jih(v1), h1 + 0.04], [...sev(v1), h1 + 0.04], strma ? STRECHA : PLOCHA, strma ? [1, S.P(0, 0, M1)[1], S.P(0, 0, OKAP)[1], 0] : undefined);
  }
  K.box(G, 0, L, 0.3, 0.5, OKAP - 0.12, OKAP + 0.1, LEM);                    // žlab

  // ---------- vikýře ----------
  const vikyr = (u, wd, t0, h0, h1, v, t1, sk) => {
    K.box(G, u - wd / 2, u + wd / 2, t0, t1, h0, h1, STRECHA);
    K.box(G, u - wd / 2, u + wd / 2, t0 - 0.06, t0 + 0.12, h0, h1, ZED);
    K.stit(G, [u - wd / 2, t0], [u + wd / 2, t0], h1, v, ZED, 'troj', { tl: 0.18, od: -0.12, rimsa: false });
    K.sedlo(G, u - wd / 2, u + wd / 2, t0 + 0.05, t1 + 0.4, h1, v, STRECHA, { osa: 't', presah: 0.08, stit: false, tasky: false });
    K.okna(G, [u - wd / 2, t0], [u + wd / 2, t0], { pocet: 1, sirka: sk, rady: [[h0 + 0.35, h1 - 0.12]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.09, sviti: 0.3 });
  };
  for (const u of [2.0, 4.3, 6.6, 8.9, 15.3, 17.5, 19.7, 21.8]) vikyr(u, 1.35, 1.45, z(27.0), z(28.75), 0.6, 3.4, 0.75);
  vikyr(12.1, 2.9, 0.85, z(26.4), z(29.55), 0.75, 5.2, 1.9);
  K.box(G, 11.0, 13.2, 0.45, 0.52, z(26.4), z(27.2), VYPLN);

  // ---------- vršek střechy (ortofoto): světlíky, jednotka, komín a větrací trouby ----------
  for (const [u, t] of [[9.5, 7.6], [19.2, 8.6]]) { K.box(G, u - 0.8, u + 0.8, t - 0.8, t + 0.8, M1, TOP + 0.35, BILA, { top: '#aebdc6' }); }
  K.box(G, 12.8, 14.8, 9.6, 10.3, M1 - 0.2, TOP + 0.6, '#d5d3cc');
  K.box(G, 16.2, 17.0, 9.4, 10.1, M1 - 0.2, TOP + 0.9, '#b9ad9c', { top: '#3d3936' });
  for (const u of [1.6, 2.5]) K.valec(G, u, 9.6, 0.2, M1 - 0.2, TOP + 1.1, 6, '#8d9296');

  // ---------- zadní strana do dvora (odhad) ----------
  K.okna(S, SE, NE, { pocet: 7, okraj: 1.5, sirka: 1.1, rady: [1, 2, 3, 4, 5].map((i) => [PATRO(i) + 0.8, PATRO(i) + 2.4]), sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, sviti: 0.3 });
}
