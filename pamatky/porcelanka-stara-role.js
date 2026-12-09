// Porcelánka Stará Role (Závodu míru) – areál bývalé porcelánky mezi ulicí a Rolavou.
// Podle Alexovy fotky z ulice (historická třípodlažní tovární budova u ulice: světlá omítka, obdélná okna v přízemí a patře,
// v horním polopatře drobná obloučková okna, kordonové římsy, nízká sedlová střecha, na severu vyšší štítová hlava s komíny),
// ortofota ČÚZK (barvy a členění střech hal) a mřížky laseru DMP 1G (výšky okapů a hřebenů).
// Budovy v oids: c0b423f7 (historická budova u ulice), 05079901 (hlavní hala + dlouhé východní křídlo),
// 7358e66b (hala mezi křídlem a historickou budovou), fa36e4c5 (šedové haly u železnice).
// Rámce: G = osa hal (u ≈ VJV podél jižní fasády, w ≈ SSV), C = historická budova (s podél ulice k S, t na západ).
// Žádné nápisy, cedule ani reklamy.
export default function (M, K) {
  const dx = M.data.ram.x - M.ram.x, dy = M.data.ram.y - M.ram.y;           // světové -> místní souřadnice
  const G = K.ramec(-2432.59 - dx, 3531.72 - dy, M.g, -0.2465);
  const C = K.ramec(-2324.44 - dx, 3555.39 - dy, M.g, 1.48958);
  const D = K.dno;

  const HALA = '#bdb6a7', HALA2 = '#c9c3b5', SOKL = '#8f887c';
  const R_TMAVA = '#5c6065', R_SEDA = '#74787c', R_SVETLA = '#c2c1bb', R_BILA = '#d4d2cb', R_CIHLA = '#a4614b', R_TASKY = '#a65b43';
  const SKLO = '#6f8594', SKLO2 = '#4a5865';
  const ZED = '#d9cdb3', TRIM = '#e8dfca', SOKL2 = '#9a9080', STRECHA = '#adaca6', OKNO = '#46525e';

  // ---------- pomocné ----------
  const obd = (u0, u1, w0, w1) => [[u0, w0], [u1, w0], [u1, w1], [u0, w1]];
  const orez = (Q, f) => {                                   // část polygonu, kde f(q) >= 0
    const out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out;
  };
  const pas = (Q, w0, w1) => orez(orez(Q, (q) => q[1] - w0), (q) => w1 - q[1]);
  // hala: sokl + zdi s okny ze shaderu (styl 3 = hala) + volitelně plochá střecha
  const blok = (F, P, h, strecha, o = {}) => {
    K.hranol(F, P, D, 0.6, SOKL, { vicko: false });
    K.hranol(F, P, 0.6, h, o.zed || HALA, { vicko: false, st: o.st ?? 3 });
    K.rimsa(F, P, h - 0.3, 0.3, 0.12, o.atika || '#a7a398');
    if (strecha) K.deska(F, K.odsad(P, -0.1), h - 0.05, strecha, { buf: 'R' });
  };

  // =====================================================================
  // 1) HLAVNÍ HALA 05079901 – hlavní blok (u −120..0, w 0..74.6)
  // =====================================================================
  const PM = [[-109.4, 0.2], [0, 0], [0, 74.6], [-100, 74.55], [-120.2, 74.5], [-120.1, 55], [-120, 24.8], [-114.8, 24.8], [-114.9, 2.9], [-109.4, 2.8]];
  const HM = 7.0, HA = 4.8;
  for (const e of K.hrany(G, PM)) {
    const m = [(e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2], h = m[0] < -99.9 && m[1] > 54.9 ? HA : HM;
    K.zed(G, e.A, e.B, D, 0.6, SOKL, 5);
    K.zed(G, e.A, e.B, 0.6, h, HALA, 5);
    if (e.L > 8 && e.divak > -0.2) {                         // velká tovární okna na stranách k divákovi
      K.okna(G, e.A, e.B, { rady: [[1.4, h - 1.3]], rozestup: 5.0, sirka: 2.8, okraj: 2.5, sklo: SKLO2, ram: '#d4cfc3', ramS: 0.14, parapet: false, pricle: '#8d918f', sviti: 0.2 });
    } else K.zed(G, e.A, e.B, 0.6, h, HALA, 3);
    K.lem(G, e.A, e.B, [[0, h - 0.3], [e.L, h - 0.3]], '#a7a398', 0.3, 0.12, -0.02);
  }
  // přechody výšek uvnitř (přístavek na západě 4,8 m)
  K.zed(G, [-100, 55], [-100, 74.5], HA, HM, HALA, 3);
  K.zed(G, [-120.1, 55], [-100, 55], HA, HM, HALA, 3);
  K.deska(G, obd(-120.1, -100, 55, 74.5), HA, R_SEDA, { buf: 'R' });
  for (let u = -117; u < -101; u += 4) K.box(G, u - 0.8, u + 0.8, 57, 73, HA, HA + 0.35, SKLO, { top: '#9fb1bd' });

  // pás 1 a 2 (jih): dlouhé nízké sedlové střechy
  K.sedlo(G, -109.4, 0, 0.2, 15, HM, 1.0, R_SEDA, { presah: 0.25, stit: HALA, tasky: false });
  K.deska(G, obd(-114.9, -109.4, 2.9, 15), HM, R_SEDA, { buf: 'R' });
  K.sedlo(G, -114.9, 0, 15, 29, HM, 1.2, R_TMAVA, { presah: 0.25, stit: HALA, tasky: false });
  K.deska(G, obd(-120, -114.9, 24.8, 29), HM, R_TMAVA, { buf: 'R' });
  for (let u = -104; u < -2; u += 6) K.box(G, u - 1.2, u + 1.2, 2.6, 4.6, HM - 0.1, HM + 0.45, '#cfd3d4', { top: '#aab9c2' });   // světlíky

  // pás 3: vyšší pás se střešní nástavbou (laser 11 m)
  const H3 = 8.2;
  K.hranol(G, obd(-120, 0, 29, 41), HM, H3, HALA, { vicko: R_TMAVA, vickoBuf: 'R', st: 3 });
  K.box(G, -116, -3, 32.5, 37.5, H3, 10.6, SKLO, { top: R_SEDA });
  K.box(G, -116.3, -2.7, 32.2, 37.8, 10.6, 10.9, R_TMAVA);

  // pás 4: šedová střecha se zasklením (ortofoto: modrošedé tabule), zuby po 5 m, zasklení k západu
  const W4 = [41, 55];
  K.deska(G, obd(-120, -105, ...W4), HM, R_SEDA, { buf: 'R' });
  K.deska(G, obd(-20, 0, ...W4), HM + 0.2, R_TMAVA, { buf: 'R' });
  for (let u = -105; u < -20; u += 5) {
    const hz = HM + 1.5, u1 = Math.min(u + 5, -20);
    K.quad('X', G, [u, W4[0], HM], [u, W4[1], HM], [u, W4[1], hz], [u, W4[0], hz], SKLO, [0.15, 1, 0, 0]);
    K.quad('R', G, [u, W4[0], hz], [u, W4[1], hz], [u1, W4[1], HM], [u1, W4[0], HM], '#6d7479');
    K.tri('X', G, [u, W4[0], HM], [u, W4[0], hz], [u1, W4[0], HM], HALA);
  }

  // pás 5: stará výrobní budova s cihlovou valbovou střechou (laser okap 13,3, hřeben 19,6), štítový rizalit k jihu, věžička
  const HB = 13.3, BU0 = -100, BU1 = -18, BW0 = 55.5, BW1 = 74.5;
  const ZEDB = '#cfc2a4', TRIMB = '#e3d9c3';
  const PB = obd(BU0, BU1, BW0, BW1);
  K.hranol(G, PB, HM, HB, ZEDB, { vicko: false, st: 5 });
  K.zed(G, [BU0, BW0], [BU0, BW1], HA, HM, ZEDB, 5);
  K.rimsa(G, PB, HB - 0.45, 0.45, 0.4, TRIMB);
  const ob = { sirka: 1.5, sklo: OKNO, ram: TRIMB, ramS: 0.14, oblouk: 'seg', pricle: TRIMB };
  K.okna(G, [BU0, BW0], [BU1, BW0], { ...ob, rady: [[8.3, 10.0], [10.9, 12.4]], rozestup: 3.6, okraj: 2.2, vynech: [15, 16, 17] });   // jih (nad halou)
  K.okna(G, [BU0, BW1], [BU0, BW0], { ...ob, rady: [[5.6, 7.4], [8.3, 10.0], [10.9, 12.4]], pocet: 4, okraj: 2.5 });               // západní čelo
  K.okna(G, [BU1, BW1], [BU0, BW1], { ...ob, rady: [[10.9, 12.4]], rozestup: 3.6, okraj: 2.2, ram: null, parapet: false });       // sever nad šedovými halami
  K.zed(G, [BU1, BW0], [BU1, BW1], HM, HB, ZEDB, 5);
  K.sedlo(G, BU0, BU1, BW0, BW1, HB, 6.3, R_TASKY, { valba: true, presah: 0.5 });
  // štítový rizalit na jižní straně (ortofoto: trojúhelník střechy uprostřed jižní plochy)
  const RU0 = -46.5, RU1 = -38.5, RW0 = 52.6;
  K.hranol(G, obd(RU0, RU1, RW0, BW0 + 0.1), HM, HB, ZEDB, { vicko: false, st: 5 });
  K.okna(G, [RU0, RW0], [RU1, RW0], { ...ob, rady: [[8.3, 10.0], [10.9, 12.4], [14.0, 15.6]], pocet: 2, sirka: 1.3, okraj: 2.0, oblouk: 'pul' });
  K.sedlo(G, RU0, RU1, RW0, 63, HB, 4.4, R_TASKY, { osa: 't', presah: 0.4, stit: ZEDB });
  K.stit(G, [RU0, RW0], [RU1, RW0], HB, 4.4, ZEDB, 'troj', { tl: 0.3, od: -0.05, lem: TRIMB });
  // věžička na SV rohu (laser 22,3 m)
  const VU = -17, VW = 69.8;
  K.hranol(G, obd(VU - 4, VU + 4, VW - 4.6, BW1 + 0.05), HM, 20.6, ZEDB, { vicko: false, st: 5 });
  K.okna(G, [VU - 4, VW - 4.6], [VU + 4, VW - 4.6], { ...ob, rady: [[8.3, 10.0], [10.9, 12.4], [14.6, 16.6], [17.6, 19.3]], pocet: 2, sirka: 1.2, okraj: 2.2 });
  K.okna(G, [VU - 4, BW1], [VU - 4, VW - 4.6], { ...ob, rady: [[14.6, 16.6], [17.6, 19.3]], pocet: 2, sirka: 1.2, okraj: 2.2 });
  K.rimsa(G, obd(VU - 4, VU + 4, VW - 4.6, BW1), 20.2, 0.4, 0.35, TRIMB);
  K.sedlo(G, VU - 4, VU + 4, VW - 4.6, BW1, 20.6, 1.8, R_TASKY, { valba: true, presah: 0.4 });
  K.deska(G, obd(BU1, 0, BW0, 74.6), HM + 0.2, R_TMAVA, { buf: 'R' });
  K.box(G, -60, -59, 68, 69.2, HB + 3, HB + 7.8, '#8e6a5a');                              // komín na hřebeni

  // =====================================================================
  // 2) VÝCHODNÍ KŘÍDLO haly (u 0..42): dlouhá sedlová hala + nízká plochá hala se světlíky
  // =====================================================================
  const HS1 = 10.5;
  const PS1 = obd(0, 20, 7, 104);
  K.hranol(G, PS1, D, 0.6, SOKL, { vicko: false });
  K.hranol(G, PS1, 0.6, HS1, HALA2, { vicko: false, st: 3 });
  K.okna(G, [0, 7], [20, 7], { rady: [[1.4, 4.8], [6.0, 9.2]], pocet: 3, sirka: 2.6, okraj: 3.0, sklo: SKLO2, ram: '#d4cfc3', ramS: 0.14, parapet: false, pricle: '#8d918f', sviti: 0.2 });
  K.okna(G, [0, 104], [0, 74.6], { rady: [[7.4, 9.4]], rozestup: 5.0, sirka: 2.6, okraj: 2.0, sklo: SKLO2, ram: null, parapet: false, sviti: 0.2 });
  K.sedlo(G, 0, 20, 7, 104, HS1, 3.5, R_SVETLA, { osa: 't', presah: 0.35, stit: HALA2, tasky: false });
  K.stit(G, [0, 7], [20, 7], HS1, 3.5, HALA2, 'troj', { tl: 0.25, od: -0.02, rimsa: false });
  for (let w = 14; w < 100; w += 8) K.box(G, 12.6, 15.0, w - 1.2, w + 1.2, HS1 + 1.4, HS1 + 1.9, SKLO2, { top: '#56636e' });   // světlíky ve východní ploše
  const PS1N = obd(0, 20, 104, 124);                                                        // vyšší severní hlava (laser 15–17 m)
  K.hranol(G, PS1N, D, 0.6, SOKL, { vicko: false });
  K.hranol(G, PS1N, 0.6, 15.6, HALA2, { vicko: false, st: 3 });
  K.sedlo(G, 0, 20, 104, 124, 15.6, 1.5, R_SEDA, { presah: 0.3, stit: HALA2, tasky: false });
  const PS2 = [[20, 7], [38.4, 6.8], [39.4, 75.1], [42.4, 75.3], [42.5, 123.6], [20, 123.8]];
  blok(G, PS2, 6.0, R_TMAVA);
  for (const u of [25, 33]) for (let w = 11; w < 121; w += 6) K.box(G, u - 1.3, u + 1.3, w - 1.0, w + 1.0, 5.95, 6.6, SKLO2, { top: '#3f4a54' });

  // =====================================================================
  // 3) HALA 7358e66b (u 38..73) – pásy podle ortofota a laseru
  // =====================================================================
  const P7 = [[38.3, 3.4], [65.1, 3.2], [67.2, 122.5], [73.1, 122.8], [73.2, 142.1], [35.8, 142.3], [35.5, 123.6], [42.5, 123.6], [42.4, 75.3], [39.4, 75.1]];
  blok(G, pas(P7, 0, 20), 10.4, R_CIHLA, { zed: HALA2 });
  blok(G, pas(P7, 20, 58), 8.8, R_BILA);
  blok(G, pas(P7, 58, 68), 8.8, R_CIHLA);
  blok(G, pas(P7, 68, 122.6), 8.0, null);
  K.sedlo(G, 42.4, 66.6, 68, 122.6, 8.0, 2.0, R_TMAVA, { osa: 't', presah: 0.2, stit: HALA, tasky: false });
  blok(G, pas(P7, 122.6, 150), 8.5, R_SEDA);
  for (let w = 24; w < 56; w += 7) K.box(G, 49, 58, w, w + 1.4, 8.75, 9.1, '#bfc3c4', { top: '#a9b6bd' });

  // =====================================================================
  // 4) ŠEDOVÉ HALY fa36e4c5 u železnice (u −68.8..0, w 74.6..101.2)
  // =====================================================================
  const FW0 = 74.6, FW1 = 101.2, FU = -22;
  blok(G, obd(-68.8, FU, FW0, FW1), 8.2, null, { zed: HALA });
  for (let i = 0; i < 5; i++) {
    const u0 = -68.8 + i * (FU + 68.8) / 5, u1 = u0 + (FU + 68.8) / 5;
    K.sedlo(G, u0, u1, FW0, FW1, 8.2, 1.8, i % 2 ? R_TMAVA : '#666a6f', { osa: 't', presah: 0.15, stit: HALA, tasky: false });
  }
  blok(G, obd(FU, 0, FW0, FW1), 14.6, '#55595e', { zed: HALA });

  // =====================================================================
  // 5) HISTORICKÁ TOVÁRNÍ BUDOVA c0b423f7 u ulice (podle Alexovy fotky)
  // =====================================================================
  const okna3 = (F, A, B, rady, o = {}) => K.okna(F, A, B, { rady, rozestup: o.sp ?? 3.4, okraj: o.okraj ?? 1.6, sirka: o.sirka ?? 1.25, sklo: OKNO, ram: TRIM, ramS: 0.13, pricle: o.pricle ?? TRIM, vynech: o.vynech, sviti: 0.3, oblouk: o.oblouk, parapet: o.parapet });
  const fasada = (F, A, B, typ, o = {}) => {
    if (typ === 'stred') {                                   // hlavní část: přízemí, patro, polopatro s obloučkovými okénky
      okna3(F, A, B, [[0.9, 2.9]], o);
      okna3(F, A, B, [[4.2, 6.2]], o);
      K.okna(F, A, B, { rady: [[7.35, 8.05]], rozestup: 1.7, okraj: (o.okraj ?? 1.6) - 0.5, sirka: 0.62, oblouk: 'pul', sklo: OKNO, ram: TRIM, ramS: 0.1, parapet: false, sviti: 0.2 });
    } else {                                                 // jižní nižší část: tři řady obdélných oken
      okna3(F, A, B, [[0.9, 2.8]], o);
      okna3(F, A, B, [[3.9, 5.8]], o);
      okna3(F, A, B, [[6.6, 7.8]], { ...o, pricle: false });
    }
  };
  const stena = (F, P, h) => { K.hranol(F, P, D, 0.7, SOKL2, { vicko: false }); K.hranol(F, P, 0.7, h, ZED, { vicko: false }); };
  // jižní nižší část (laser okap 8,6 m, hřeben 10,1 m)
  const HJ = 8.6, PJ = obd(-13.9, 26, 0, 22.9);
  stena(C, PJ, HJ);
  K.box(C, -15.6, -13.9, 14.5, 19.9, D, 3.2, ZED, { top: '#8c8a85' });                     // přístavek schodiště
  K.rimsa(C, PJ, 3.35, 0.22, 0.1, TRIM); K.rimsa(C, PJ, 6.2, 0.22, 0.1, TRIM); K.rimsa(C, PJ, HJ - 0.35, 0.35, 0.35, TRIM);
  fasada(C, [-13.9, 0], [26, 0], 'jih');                    // k ulici
  fasada(C, [26, 22.9], [-13.9, 22.9], 'jih');              // do dvora (západ)
  fasada(C, [-13.9, 22.9], [-13.9, 0], 'jih', { okraj: 1.8 });   // jižní čelo
  K.okna(C, [26, 13.8], [26, 22.9], { rady: [[0.9, 2.8], [3.9, 5.8]], pocet: 2, sirka: 1.2, okraj: 1.8, sklo: OKNO, ram: TRIM, ramS: 0.13 });
  K.dvere(C, [-13.9, 0], [26, 0], 21.5, 1.5, 2.5, { barva: '#ddd9cf', ram: TRIM, ramS: 0.15 });
  K.sedlo(C, -13.9, 26, 0, 22.9, HJ, 1.5, R_BILA, { presah: 0.45, stit: ZED, tasky: false });
  // hlavní třípodlažní část (laser okap 9,2 m, hřeben 12,9 m)
  const HH = 9.2, PH = obd(26, 75, 0, 13.8);
  stena(C, PH, HH);
  K.rimsa(C, PH, 3.45, 0.22, 0.1, TRIM); K.rimsa(C, PH, 6.75, 0.25, 0.12, TRIM); K.rimsa(C, PH, HH - 0.4, 0.4, 0.45, TRIM);
  fasada(C, [26, 0], [73, 0], 'stred', { okraj: 1.9 });
  fasada(C, [73, 13.8], [26, 13.8], 'stred', { okraj: 1.9 });
  K.dvere(C, [26, 0], [73, 0], 21.7, 1.6, 2.6, { barva: '#ddd9cf', ram: TRIM, ramS: 0.15 });
  K.dvere(C, [26, 0], [73, 0], 28.5, 1.6, 2.6, { barva: '#ddd9cf', ram: TRIM, ramS: 0.15 });
  K.sedlo(C, 26, 75, 0, 13.8, HH, 3.7, STRECHA, { presah: 0.45, stit: ZED, tasky: false });
  K.okna(C, [26, 0], [26, 13.8], { rady: [[HH + 0.5, HH + 1.5]], pocet: 2, sirka: 0.6, okraj: 5.2, oblouk: 'pul', sklo: OKNO, ram: TRIM, ramS: 0.1, parapet: false });
  for (const s of [38, 62]) K.box(C, s - 0.5, s + 0.5, 6.4, 7.4, HH + 2.6, HH + 5.0, '#a28e7e');
  // severní štítová hlava (laser okap 10,6 m, hřeben 14,3 m), natočená jako haly
  const HN = 10.6, PN = obd(73.1, 87.4, 122.8, 142.7);
  stena(G, PN, HN);
  K.rimsa(G, PN, 3.45, 0.22, 0.1, TRIM); K.rimsa(G, PN, 6.75, 0.25, 0.12, TRIM); K.rimsa(G, PN, HN - 0.4, 0.4, 0.45, TRIM);
  const rN = [[0.9, 2.9], [4.2, 6.2], [7.6, 9.4]];
  okna3(G, [87.4, 122.8], [87.4, 142.7], rN, { okraj: 1.8 });       // k ulici
  okna3(G, [73.1, 142.7], [73.1, 122.8], rN, { okraj: 1.8 });       // do dvora
  okna3(G, [87.4, 142.7], [73.1, 142.7], rN, { okraj: 2.0 });       // sever k mostu
  okna3(G, [73.1, 122.8], [87.4, 122.8], [[7.6, 9.4]], { okraj: 2.4, vynech: [1, 2] });
  K.sedlo(G, 73.1, 87.4, 122.8, 142.7, HN, 3.7, STRECHA, { osa: 't', presah: 0.45, stit: ZED, tasky: false });
  K.okna(G, [87.4, 142.7], [73.1, 142.7], { rady: [[HN + 0.6, HN + 1.8]], pocet: 1, sirka: 0.8, oblouk: 'pul', sklo: OKNO, ram: TRIM, ramS: 0.1, parapet: false });   // okénko ve štítu
  for (const w of [126.5, 139]) K.box(G, 79.7, 80.7, w - 0.5, w + 0.5, HN + 2.8, HN + 5.4, '#a28e7e');
}
