// Malé Versailles (Klein Versailles), Křižíkova 420/2, Karlovy Vary – bývalý výletní hostinec z cihelny (18.–19. st.), dnes hotel,
// přestavba 2015–16. Protáhlý dvoupodlažní objekt v údolí nad rybníčkem, průčelí na JJV do dvora.
// Západní část (široká): přízemí omítané s kamenným soklem, patro hrázděné (tmavé trámy), nízká břidlicová střecha s valbou, uprostřed
// jižního průčelí předstupující štukový štítový rizalit s velkými obloukovými vraty, dvěma obloukovými okny a kulatým okénkem ve štítu.
// Východní část (užší, výš na dvoře níž): dvě podlaží + břidlicová mansarda s vikýři, nárožní bosáž (lizény), přízemí s půlkruhovými
// okny v šambránách, patro s okny na konzolách a nadokenními římsami, cihlový portál vchodu hotelu a předložené schodiště.
// Podle fotek z Commons (01 jižní průčelí od západu, 04 vchod a východní část, 05 a 09 východní část, 02/03 historické), ortofota
// a laseru DMP 1G (východní část nejvyšší ~2 m nad západní). Rámec K.F: +s = ZJZ (západní čelo), +t = JJV (dvůr).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e2dac3', RAM = '#a9a58f', LIZ = '#b4af98', SOKL = '#6c6052', BRID = '#4e555d', TRAM = '#6b4630', SKLO = '#3c4652';
  const OKNO = '#5a3a2a', CIHLA = '#a5583d', BILA = '#ece6d6';
  const ZW = 0.3, ZE = -0.9;                                         // dvůr před západní a východní částí (terén klesá k východu)
  const EW = ZW + 7.6, EE = ZE + 9.0;                                // okap západní části, korunní římsa východní

  // ===== půdorys z dat rozdělený na západní a východní část (s = −2,3)
  const WP = [[-2.3, -7.36], [20.21, -6.45], [19.51, 7.36], [-2.3, 6.37]];
  const EP = [[-2.3, 6.37], [-12.01, 5.93], [-14.16, 5.8], [-18.11, 5.6], [-17.75, -0.56], [-20.21, -0.85], [-20, -2.93], [-19.09, -3.67],
    [-17.54, -4.04], [-17.43, -5.79], [-2.34, -4.97]];
  K.hranol(F, WP, K.dno, ZW + 0.8, SOKL, { vicko: false });
  K.hranol(F, WP, ZW + 0.8, EW, ZED, { vicko: false });
  K.hranol(F, EP, K.dno, ZE + 1.0, SOKL, { vicko: false });
  K.hranol(F, EP, ZE + 1.0, EE, ZED, { vicko: false });

  // jižní průčelí jako jedna přímka od západního nároží k východnímu (u = vzdálenost od západu)
  const SW = [19.51, 7.36], SE = [-18.11, 5.6], LS = Math.hypot(SW[0] - SE[0], SW[1] - SE[1]);
  const at = (u) => [SW[0] + (SE[0] - SW[0]) * u / LS, SW[1] + (SE[1] - SW[1]) * u / LS];
  const aS = Math.atan2(SE[1] - SW[1], SE[0] - SW[0]);
  const GS = F.sub(SW[0], SW[1], aS);                                 // s' = u podél průčelí, −t' ven (na jih)
  const UJ = 21.9;                                                    // styk západní a východní části
  const pas = (G, u0, u1, h0, h1, k, col) => K.box(G, u0, u1, -k, 0.02, h0, h1, col);
  const hraz = (G, u0, u1, h0, h1, krok, vynech = []) => {            // hrázdění: prahy, sloupky, vzpěry
    pas(G, u0, u1, h0, h0 + 0.22, 0.08, TRAM); pas(G, u0, u1, h1 - 0.22, h1, 0.08, TRAM); pas(G, u0, u1, (h0 + h1) / 2 + 0.25, (h0 + h1) / 2 + 0.4, 0.06, TRAM);
    const n = Math.max(1, Math.round((u1 - u0) / krok));
    for (let i = 0; i <= n; i++) {
      const u = u0 + (u1 - u0) * i / n;
      pas(G, u - 0.1, u + 0.1, h0, h1, 0.08, TRAM);
      if (i < n && i % 2 === 0 && !vynech.includes(i)) { const u2 = u0 + (u1 - u0) * (i + 1) / n; K.tram(G, [u + 0.1, -0.06, h0 + 0.2], [u2 - 0.1, -0.06, (h0 + h1) / 2 + 0.3], 0.16, 0.08, TRAM); }
    }
  };

  // ===== západní část: přízemí s okny, hrázděné patro, valbová střecha
  {
    const A = SW, B = at(UJ);
    K.okna(F, A, B, { pozice: [1.6, 4.2, 13.8, 16.4, 19.6], pocet: 5, sirka: 1.15, rady: [[ZW + 1.3, ZW + 3.4]], oblouk: 'seg', sklo: SKLO, ram: RAM, ramS: 0.2, parapet: false, pricle: OKNO });
    pas(GS, 0, UJ, ZW + 4.2, ZW + 4.55, 0.18, RAM);                   // kordonová římsa nad přízemím
    K.okna(F, A, B, { pozice: [1.6, 4.2, 14.2, 17.0, 19.8], pocet: 5, sirka: 0.95, rady: [[ZW + 5.3, ZW + 6.8]], sklo: SKLO, ram: null, parapet: false, pricle: OKNO });
    hraz(GS, 0.1, 7.2, ZW + 4.55, EW - 0.05, 1.35);
    hraz(GS, 11.9, UJ - 0.1, ZW + 4.55, EW - 0.05, 1.35);
    // západní čelo (k divákovi mapy): dvě podlaží, hrázděné patro
    const W0 = [20.21, -6.45], W1 = [19.51, 7.36], LW = Math.hypot(W1[0] - W0[0], W1[1] - W0[1]);
    const GW = F.sub(W0[0], W0[1], Math.atan2(W1[1] - W0[1], W1[0] - W0[0]));
    K.okna(F, W0, W1, { pozice: [3.4, 7.0, 10.6], pocet: 3, sirka: 1.1, rady: [[ZW + 1.6, ZW + 3.5]], oblouk: 'seg', sklo: SKLO, ram: RAM, ramS: 0.2, parapet: false, pricle: OKNO });
    K.okna(F, W0, W1, { pozice: [3.4, 7.0, 10.6], pocet: 3, sirka: 0.9, rady: [[ZW + 5.3, ZW + 6.8]], sklo: SKLO, ram: null, parapet: false, pricle: OKNO });
    pas(GW, 0, LW, ZW + 4.2, ZW + 4.55, 0.18, RAM);
    hraz(GW, 0.1, LW - 0.1, ZW + 4.55, EW - 0.05, 1.4);
    // střecha: nízká břidlicová, valba na západě, na východě dosedá k mansardě
    K.sedlo(F, -2.4, 19.9, -7.0, 6.95, EW, 2.6, BRID, { valba: [0, 4.5], presah: 0.45, stit: false });
    // tři malé štíty na severní straně střechy (ortofoto)
    for (const s of [7.0, 10.2, 13.4]) {
      K.box(F, s - 1.1, s + 1.1, -7.0, -4.5, EW - 0.2, EW + 1.0, ZED);
      K.sedlo(F, s - 1.1, s + 1.1, -7.3, -3.8, EW + 1.0, 1.1, BRID, { osa: 't', presah: 0.15, stit: ZED });
    }
  }
  // štukový štítový rizalit na jižním průčelí (u 7,3..11,8): vrata, oblouková okna, kulaté okénko ve štítu
  {
    const u0 = 7.3, u1 = 11.8, k = 0.35, hT = EW + 0.6;
    K.box(GS, u0, u1, -k, 0.5, ZW - 1.0, hT, ZED);
    for (const u of [u0, u1 - 0.45]) K.box(GS, u, u + 0.45, -k - 0.08, 0.5, ZW + 0.8, hT, LIZ);
    K.box(GS, u0, u1, -k - 0.05, 0.5, K.dno, ZW + 0.8, SOKL);
    const A = [u0, -k], B = [u1, -k];
    K.dvere(GS, [u1, -k], [u0, -k], 2.25, 2.0, ZW + 3.0, { h0: ZW, oblouk: 'pul', barva: OKNO, ram: RAM, ramS: 0.2 });
    K.okna(GS, B, A, { pozice: [1.45, 3.05], pocet: 2, sirka: 0.95, rady: [[ZW + 5.0, ZW + 6.6]], oblouk: 'pul', sklo: OKNO, ram: RAM, ramS: 0.15, parapet: true });
    K.box(GS, u0 + 0.6, u1 - 0.6, -k - 0.25, 0.02, ZW + 4.7, ZW + 4.95, RAM);
    K.stit(GS, B, A, hT, 3.0, ZED, 'troj', { tl: 0.4, od: -0.05, lem: RAM });
    K.okna(GS, [u1, -k - 0.08], [u0, -k - 0.08], { pozice: [2.25], pocet: 1, sirka: 0.8, rady: [[hT + 0.8, hT + 1.2]], oblouk: 'pul', sklo: SKLO, ram: RAM, ramS: 0.12, parapet: false });
    K.sedlo(GS, u0, u1, -k, 5.5, hT, 3.0, BRID, { osa: 't', presah: 0.25, stit: false });
  }

  // ===== východní část: bosáž na nárožích, okna, římsy, mansarda s vikýři
  {
    const A = at(UJ), B = SE, L = LS - UJ, GE = GS.sub(UJ, 0, 0);
    for (const u of [0.35, L - 0.35]) for (let h = ZE + 1.0; h < EE - 0.8; h += 0.55) K.box(GE, u - 0.4 + (Math.round(h / 0.55) % 2) * 0.1, u + 0.4, -0.12, 0.02, h, h + 0.45, LIZ);
    const POZ = [2.6, 5.0, 7.4, 9.8, 12.6, 14.6];
    K.okna(F, A, B, { pozice: POZ, pocet: POZ.length, sirka: 1.1, rady: [[ZE + 1.7, ZE + 3.5]], oblouk: 'pul', sklo: SKLO, ram: RAM, ramS: 0.22, parapet: true, pricle: OKNO });
    pas(GE, 0, L, ZE + 4.7, ZE + 5.0, 0.15, RAM); pas(GE, 0, L, ZE + 5.0, ZE + 5.1, 0.06, LIZ);
    K.okna(F, A, B, { pozice: POZ, pocet: POZ.length, sirka: 0.95, rady: [[ZE + 5.7, ZE + 7.5]], sklo: SKLO, ram: RAM, ramS: 0.16, parapet: true, pricle: OKNO });
    for (const u of POZ) K.box(GE, u - 0.75, u + 0.75, -0.25, 0.02, ZE + 7.65, ZE + 7.85, RAM);
    pas(GE, 0, L, EE - 0.6, EE, 0.5, RAM);
    // cihlový portál vchodu hotelu u styku obou částí, předložené kamenné schodiště
    K.box(GS, UJ - 1.6, UJ + 0.2, -0.3, 0.02, ZW - 1.0, ZE + 4.6, CIHLA);
    K.dvere(GS, [UJ + 0.2, -0.3], [UJ - 1.6, -0.3], 0.9, 1.0, ZE + 3.3, { h0: ZE + 0.3, oblouk: 'seg', barva: OKNO, ram: CIHLA, ramS: 0.12 });
    K.schody(F.sub(-13.1, 6.4, 0), -1.1, 1.1, 0, 1.0, ZE - 0.3, ZE + 1.0, 4, '#9c968a');
    // mansarda a vikýře
    K.mansarda(F, -17.7, -2.3, -5.45, 5.85, EE, 2.8, 1.3, 0.6, BRID, { presah: 0.25 });
    for (const s of [-15.5, -12.0, -8.5, -5.0]) K.vikyr(F, s, 4.75, 0, 1.3, 1.6, EE + 0.4, 1.6, ZED, BRID, { ram: RAM });
    for (const s of [-14.0, -7.0]) K.vikyr(F, s, -4.4, Math.PI, 1.3, 1.6, EE + 0.4, 1.6, ZED, BRID, { ram: RAM });
    // nízký přístavek na východním konci (podle půdorysu)
    K.box(F, -20.2, -17.7, -3.0, -0.8, ZE + 3.6, ZE + 3.9, BRID);
    for (const [s, t] of [[-10.5, 0.5], [-4.2, -1.0]]) K.box(F, s - 0.3, s + 0.3, t - 0.4, t + 0.4, EE + 2.2, EE + 4.0, '#9b6a55', { top: '#3d3936' });
  }
}
