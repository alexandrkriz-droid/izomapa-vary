// Hotel Thermal, Karlovy Vary (1967–1976, brutalismus). Modelář: modelar-x (přemodelování podle referencí Alexe, 8. 12. 2026).
// Pódium s pásovým proskleným přízemím a 1. patrem (hnědá čela desek, betonová atika), tři betonové válce: Velký sál na SZ
// (vznášející se buben se zrcadlovým pásem a „rozevřenou“ šikmou spodní hranou nad vjezdem, prosklená podnož), jižní válec
// na sloupech nad vstupem do festivalového sálu (prosklený pás, schodiště k náměstí), severní válec u silnice; hotelová věž
// 16 podlaží s lodžiemi (hnědé hrany desek, tmavá zábradlí, žebra), světlá čela, technické patro, modré logo (bez textu).
// Rámec F = K.F: +s = JV (az 126°), +t = SV (k silnici), −t = JZ (k řece a k divákovi mapy). Výšky h nad M.g;
// laser DMP 1G: h = výška nad 376 m n. m. − 0,28 (pódium 13,05, křídlo 13,6, Velký sál 16,8–18,1 nakloněná střecha,
// jižní válec 17,6, severní 16,15, věž 62,0 / technické patro 65,0, nižší část u silnice 8,7, náměstí −0,9).
export default function (M, K) {
  const F = K.F, D = K.dno, PI = Math.PI, rad = (d) => d * PI / 180;
  const BETON = '#9d988f', BETON_SV = '#b2aea6', BETON_TM = '#7d7872', HNEDA = '#5d3e39', SKLO = '#2e353c', SKLO2 = '#3b4650';
  const ZRCADLO = '#77848e', STRECHA = '#cbc8c0', STR_POD = '#a1998d', STR_KRIDLO = '#c4c0b7', STR_DECK = '#6f6d69';
  const TYRKYS = '#79aaa3', DLAZBA = '#b7b0a4', DLAZBA_TM = '#a29b8f', SLOUP = '#c2beb6';
  const VEZ_PANEL = '#b5b0a7', VEZ_TM = '#2d3136', VEZ_DESKA = '#5c3f3b', VEZ_ZABR = '#5f6267', VEZ_ZEBRO = '#a29d95', LOGO = '#3f6a9c';
  const AWS = [0.4, 1, 0, 0];                                   // sklo: v noci svítí

  // ---------- pomocné funkce ----------
  const bod = (c, r, f) => [c[0] + r * Math.cos(rad(f)), c[1] + r * Math.sin(rad(f))];
  const fn = (h) => (typeof h === 'function' ? h : () => h);
  // stěna po oblouku (úhly ve stupních proti směru hodin = vnějšek vpravo), výšky čísla nebo funkce (úhel, bod)
  const oblouk = (c, r, f0, f1, h0, h1, col, o = {}) => {
    const n = Math.max(1, Math.ceil(Math.abs(f1 - f0) / (o.krok || 5))), H0 = fn(h0), H1 = fn(h1);
    for (let i = 0; i < n; i++) {
      const a = f0 + (f1 - f0) * i / n, b = f0 + (f1 - f0) * (i + 1) / n, A = bod(c, r, a), B = bod(c, r, b);
      const a0 = H0(a, A), a1 = H1(a, A), b0 = H0(b, B), b1 = H1(b, B);
      if (a1 - a0 < 0.01 && b1 - b0 < 0.01) continue;
      K.quad('X', F, [...A, a0], [...B, b0], [...B, b1], [...A, a1], col, o.aw);
    }
  };
  // vodorovné mezikruží (římsa, podlaha) mezi poloměry r0 < r1 ve výšce h (číslo nebo funkce bodu)
  const mezikruzi = (c, r0, r1, f0, f1, h, col, o = {}) => {
    const n = Math.max(1, Math.ceil(Math.abs(f1 - f0) / (o.krok || 5))), H = fn(h);
    for (let i = 0; i < n; i++) {
      const a = f0 + (f1 - f0) * i / n, b = f0 + (f1 - f0) * (i + 1) / n;
      const A = bod(c, r1, a), B = bod(c, r1, b), Bi = bod(c, r0, b), Ai = bod(c, r0, a);
      K.quad(o.buf || 'X', F, [...A, H(a, A)], [...B, H(b, B)], [...Bi, H(b, Bi)], [...Ai, H(a, Ai)], col);
    }
  };
  // střecha válce: vějíř ze středu (h může být funkce bodu = nakloněná rovina)
  const disk = (c, r, h, col, n = 48) => {
    const H = fn(h);
    for (let i = 0; i < n; i++) {
      const A = bod(c, r, 360 * i / n), B = bod(c, r, 360 * (i + 1) / n);
      K.tri('R', F, [...c, H(0, c)], [...A, H(0, A)], [...B, H(0, B)], col);
    }
  };
  // pás fasády: stěny polygonu Q (proti směru hodin) odsazené o inset dovnitř, jen hrany s indexem v „hrany“
  const pas = (Q, hrany, h0, h1, inset, col, aw) => {
    if (h1 - h0 < 0.01) return;
    const O = inset ? K.odsad(Q, -inset) : Q;
    for (const i of hrany) { const j = (i + 1) % Q.length; K.quad('X', F, [...O[i], h0], [...O[j], h0], [...O[j], h1], [...O[i], h1], col, aw); }
  };
  const rimsa = (Q, hrany, h, in0, in1, col) => {                // vodorovný pruh mezi odsazeními in0 (venku) a in1 (uvnitř)
    const A = K.odsad(Q, -in0), B = K.odsad(Q, -in1);
    for (const i of hrany) { const j = (i + 1) % Q.length; K.quad('X', F, [...A[i], h], [...A[j], h], [...B[j], h], [...B[i], h], col); }
  };
  const sloupy = (Q, hrany, h0, h1, inset, krok, w, col) => {
    for (const i of hrany) {
      const A = Q[i], B = Q[(i + 1) % Q.length], L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
      const n = Math.round(L / krok);
      for (let k = 1; k < n; k++) {
        const u = L * k / n, s = A[0] + d[0] * u - d[1] * inset, t = A[1] + d[1] * u + d[0] * inset;
        K.box(F.sub(s, t, Math.atan2(d[1], d[0])), -w / 2, w / 2, -w / 2, w / 2, h0, h1, col);
      }
    }
  };
  const orez = (Q, f) => {                                        // část polygonu, kde f(q) >= 0
    const out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out;
  };
  // fasáda pódia (podle fotky od řeky): prosklené přízemí ustoupené pod hnědou hranou a betonovým parapetem,
  // prosklené 1. patro se sloupky, hnědé čelo stropní desky, betonová atika
  const fasada = (Q, hrany, top) => {
    pas(Q, hrany, D, 3.9, 2.0, SKLO, AWS);
    sloupy(Q, hrany, D, 3.9, 1.0, 7.2, 0.55, BETON_SV);
    pas(Q, hrany, 3.9, 4.4, -0.05, HNEDA);
    pas(Q, hrany, 4.4, Math.min(5.3, top), -0.05, BETON_SV);
    if (top <= 5.3) return;
    rimsa(Q, hrany, 5.3, -0.05, 1.0, BETON_SV);
    pas(Q, hrany, 5.3, Math.min(7.5, top), 1.0, SKLO2, AWS);
    sloupy(Q, hrany, 5.3, Math.min(7.5, top), 0.6, 7.2, 0.4, BETON_SV);
    pas(Q, hrany, 7.5, Math.min(8.4, top), -0.15, HNEDA);
    pas(Q, hrany, 8.4, top, 0, BETON);
  };
  // terasovitá patra pod věží: tři hnědá čela nad sebou, horní vyložené nejvíc, mezi nimi prosklení
  const terasy = (Q, hrany, top) => {
    pas(Q, hrany, D, 4.4, 3.0, SKLO, AWS);
    sloupy(Q, hrany, D, 4.4, 2.2, 7.2, 0.5, BETON_SV);
    pas(Q, hrany, 4.4, 5.2, 1.0, HNEDA);
    rimsa(Q, hrany, 5.2, 1.0, 2.0, BETON_SV);
    pas(Q, hrany, 5.2, 8.6, 2.0, SKLO2, AWS);
    pas(Q, hrany, 8.6, 9.4, 0.4, HNEDA);
    rimsa(Q, hrany, 9.4, 0.4, 1.4, BETON_SV);
    pas(Q, hrany, 9.4, 12.1, 1.4, SKLO2, AWS);
    sloupy(Q, hrany, 9.4, 12.1, 0.9, 6.0, 0.35, BETON_SV);
    pas(Q, hrany, 12.1, top, -0.25, HNEDA);
    rimsa(Q, hrany, top, -0.25, 0.2, BETON_SV);
  };

  // ---------- pódium (souřadnice z dat a laseru; oblouky válců nahrazené tětivami přes středy válců) ----------
  const VB = { c: [-49.0, -15.5], r: 21.2 }, VJ = { c: [13.0, -20.2], r: 13.2 }, VS = { c: [-14.5, 23.5], r: 13.3 };
  const P1 = [[-49.2, 32], [-49.2, 4.6], VB.c, [-34.3, -31], [5.4, -31], VJ.c, [17.4, -7.2], [17.4, 30], [-3, 30], VS.c, [-27, 32]];
  const P2 = [[17.4, -7.2], [67.1, -9.3], [68.7, 27.5], [31, 27.5], [31, 38], [26, 38], [26, 30], [17.4, 30]];
  const P3 = [[31, 27.5], [68.7, 27.5], [68.9, 31.2], [70.7, 31.1], [71.1, 37.7], [68.6, 38.1], [59.6, 34.4], [31, 35.5]];
  const HP = 13.05, HK = 13.6, HN = 8.7;
  fasada(P1, [0, 3, 7, 10], HP);
  pas(P1, [4], D, 3.9, 0, SKLO, AWS);                              // čelo křídla pod jižním válcem (vstupní hala)
  K.deska(F, P1, HP, STR_POD, { buf: 'R' });
  const W2 = orez(orez(P1, (q) => -2 - q[0]), (q) => -3 - q[1]);   // vyšší střecha křídla festivalového sálu (laser 13,9)
  K.hranol(F, W2, HP - 0.1, HK, BETON, { vicko: STR_KRIDLO, vickoBuf: 'R' });
  terasy(P2, [0, 1], HP);
  fasada(P2, [2, 3, 4, 5, 6], HP);
  K.deska(F, P2, HP, STR_DECK, { buf: 'R' });
  K.box(F, 18.5, 66, -4.2, -2.4, HP - 0.1, HP + 0.25, SKLO2, { top: '#4d5a66' });   // prosklený světlík podél paty věže
  fasada(P3, [1, 2, 3, 4, 5, 6, 7], HN);
  K.deska(F, P3, HN, STR_POD, { buf: 'R' });
  // světlíky na střeše pódia (podle orta skupiny bílých kopulek)
  for (const [s, t] of [[-33, 0], [-29, 0], [-33, 5], [-29, 5], [-11, 1], [-7, 1], [-11, 5], [-7, 5]]) {
    K.box(F, s - 1.1, s + 1.1, t - 1.1, t + 1.1, HP, HP + 0.35, BETON_SV);
    K.kupole(F, s, t, 0.85, HP + 0.35, 0.55, '#dfe2df', { n: 8, m: 2, buf: 'X' });
  }
  // nízký šikmý prosklený světlík před křídlem (tyrkysový pás podél fasády u Velkého sálu)
  K.quad('X', F, [-40, -36, -0.8], [-12, -36, -0.8], [-12, -31.1, 1.2], [-40, -31.1, 1.2], TYRKYS, [0.25, 1, 0, 0]);
  K.tri('X', F, [-40, -36, -0.8], [-40, -31.1, 1.2], [-40, -31.1, -0.8], BETON_TM);
  K.tri('X', F, [-12, -36, -0.8], [-12, -31.1, -0.8], [-12, -31.1, 1.2], BETON_TM);
  K.box(F, -40.3, -11.7, -36.4, -36, D, -0.55, BETON_SV);

  // ---------- vstup do festivalového sálu: podesta pod jižním válcem a široké schodiště k náměstí ----------
  const HV = 0.1;
  K.box(F, -6, 32, -36.5, -31, D, HV, DLAZBA);
  K.box(F, 3, 30, -31, -11, D, HV, DLAZBA);
  let g0 = HV;
  for (let s = -6; s <= 32; s += 2) g0 = Math.min(g0, K.vyskaF(F, s, -39.2));
  K.schody(F.sub(0, 0, PI / 2), -39.2, -36.5, -32, 6, g0 - 0.15, HV, 7, DLAZBA_TM);   // stupně stoupají k +t (od náměstí k fasádě)

  // ---------- Velký sál (SZ válec) ----------
  {
    const { c, r } = VB;
    const top = (f, P) => 15.69 - 0.029 * P[0] - 0.015 * P[1];       // nakloněná střecha z laseru (Z výš o ~1,3 m)
    const hL = (f) => (f <= 155 ? 4.0 : 4.0 + (f - 155) / (296 - 155) * (0.4 - 4.0));   // šikmá spodní hrana dolního prstence
    oblouk(c, r, 90, 296, 6.9, top, BETON);                          // vznášející se buben
    oblouk(c, r, 296, 316, D, top, BETON);                           // u křídla buben sahá až na zem
    oblouk(c, r, 316, 450, 11.5, top, BETON);                        // strana zapuštěná do pódia
    oblouk(c, r - 0.25, 90, 296, 6.05, 6.9, ZRCADLO, { aw: [0.2, 1, 0, 0] });   // zrcadlový pás pod bubnem
    mezikruzi(c, r - 1.0, r - 0.25, 90, 296, 6.05, BETON_TM);
    oblouk(c, r - 1.0, 90, 296, hL, 6.05, BETON);                    // dolní prstenec se šikmou spodní hranou
    oblouk(c, r - 4.5, 90, 296, D, 6.05, '#262b30', { aw: AWS });         // ustoupená prosklená podnož (vjezd pod převisem)
    for (const f of [90, 296]) {                                     // čela převisu
      const A = bod(c, r - 4.5, f), B = bod(c, r, f);
      K.quad('X', F, [...A, D], [...B, D], [...B, 6.9], [...A, 6.9], BETON_TM);
    }
    // střecha: lem a nakloněná plocha
    oblouk(c, r + 0.12, 0, 360, (f, P) => top(f, P) - 0.5, (f, P) => top(f, P) + 0.2, BETON_SV);
    oblouk(c, r - 0.5, 360, 0, top, (f, P) => top(f, P) + 0.2, BETON_SV);
    mezikruzi(c, r - 0.5, r + 0.12, 0, 360, (f, P) => top(f, P) + 0.2, BETON_SV);
    disk(c, r - 0.5, top, STRECHA, 64);
    // přístavek u paty válce (druhá budova z dat)
    if (M.budovy[1]) K.hranol(F, K.pudorys(1, F), D, 3.8, BETON, { vicko: BETON_SV });
  }

  // ---------- jižní válec na sloupech nad vstupem ----------
  {
    const { c, r } = VJ, T = 17.6, f0 = 230, f1 = 436;
    oblouk(c, r, 0, 360, 8.4, T - 0.45, BETON);
    oblouk(c, r + 0.12, 0, 360, T - 0.45, T + 0.2, BETON_SV);
    oblouk(c, r - 0.45, 360, 0, T, T + 0.2, BETON_SV);
    mezikruzi(c, r - 0.45, r + 0.12, 0, 360, T + 0.2, BETON_SV);
    disk(c, r - 0.45, T, STRECHA, 40);
    oblouk(c, r + 0.1, f0, f1, 7.5, 8.4, HNEDA);
    mezikruzi(c, r - 0.6, r, f0, f1, 5.3, BETON_SV);
    oblouk(c, r - 0.6, f0, f1, 5.3, 7.5, SKLO2, { aw: AWS });
    for (let f = f0 + 6; f < f1; f += 9) { const [s, t] = bod(c, r - 0.5, f); K.box(F.sub(s, t, rad(f)), -0.1, 0.1, -0.08, 0.08, 5.3, 7.5, BETON_SV); }
    oblouk(c, r, f0, f1, 4.4, 5.3, BETON_SV);
    oblouk(c, r, f0, f1, 3.9, 4.4, HNEDA);
    for (let f = f0 + 12; f < f1 - 5; f += 24) { const [s, t] = bod(c, r - 1.3, f); K.valec(F, s, t, 0.32, HV, 3.9, 8, SLOUP); }
    oblouk(c, r - 6, f0, f1, D, 3.9, SKLO, { aw: AWS });             // prosklená vstupní hala pod válcem
  }

  // ---------- severní válec u silnice ----------
  {
    const { c, r } = VS, T = 16.15;
    oblouk(c, r, 0, 360, D, HP, BETON);
    oblouk(c, r - 0.4, 0, 360, HP, HP + 1.0, SKLO2, { aw: AWS });
    mezikruzi(c, r - 0.4, r, 0, 360, HP, BETON_SV, { krok: 8 });
    oblouk(c, r, 0, 360, HP + 1.0, T - 0.4, BETON);
    oblouk(c, r + 0.12, 0, 360, T - 0.4, T + 0.2, BETON_SV);
    mezikruzi(c, r - 0.45, r + 0.12, 0, 360, T + 0.2, BETON_SV, { krok: 8 });
    disk(c, r - 0.45, T, STRECHA, 40);
  }

  // ---------- hotelová věž (poloha, rozměr a natočení proložené laserovými body nad 60 m) ----------
  {
    const G = F.sub(35.7, 13.2, rad(-3.25)), hl = 20.3, yS = -9.75, yG = -6.5, yN = 9.75, H0 = HP, HT = 62.0, N = 16, p = (HT - H0) / N;
    K.box(G, -hl + 0.4, hl - 0.4, yG, yN, H0, HT, VEZ_TM, { top: '#8f8c87' });
    // světlá čela (štítové stěny přes celou hloubku věže) s hnědými linkami podlaží a svislým pásem oken u SV nároží
    for (const sg of [-1, 1]) {
      const x0 = sg < 0 ? -hl : hl - 0.5, x1 = sg < 0 ? -hl + 0.5 : hl;
      K.box(G, x0, x1, yS + 0.2, yN, H0, HT, VEZ_PANEL, { top: '#8f8c87' });
      const xo = sg < 0 ? -hl : hl, A = sg < 0 ? [xo, yN] : [xo, yS + 0.2], B = sg < 0 ? [xo, yS + 0.2] : [xo, yN];
      const poz = sg < 0 ? [2.2, 3.8] : [yN - yS - 0.2 - 3.8, yN - yS - 0.2 - 2.2];
      for (let i = 0; i < N; i++) {
        const z = H0 + p * i;
        K.okna(G, A, B, { pozice: poz, pocet: 2, sirka: 1.1, rady: [[z + 0.9, z + 2.5]], sklo: '#4f3d33', ram: null, parapet: false, sviti: 0.25 });
        K.box(G, sg < 0 ? x0 - 0.08 : x1 - 0.02, sg < 0 ? x0 + 0.02 : x1 + 0.08, yS + 0.2, yN, z + p - 0.25, z + p + 0.05, VEZ_DESKA);
      }
    }
    // JZ fasáda: lodžie – okna v ustoupené stěně, desky s hnědou hranou, tmavá zábradlí, svislá žebra
    K.okna(G, [-hl + 0.5, yG], [hl - 0.5, yG], { rady: Array.from({ length: N }, (_, i) => [H0 + p * i + 0.35, H0 + p * (i + 1) - 0.35]),
      pocet: 11, sirka: 2.9, okraj: 1.6, sklo: '#262a2f', ram: null, parapet: false, sviti: 0.3, od: 0.03 });
    for (let i = 1; i <= N; i++) {
      const z = H0 + p * i;
      K.box(G, -hl + 0.5, hl - 0.5, yS, yG, z - 0.28, z, VEZ_DESKA, { top: '#7a6a63' });
      if (i < N) K.box(G, -hl + 0.5, hl - 0.5, yS, yS + 0.12, z, z + 1.05, VEZ_ZABR);
    }
    K.box(G, -hl + 0.5, hl - 0.5, yS, yS + 0.12, H0, H0 + 1.05, VEZ_ZABR);
    for (let x = -hl + 0.5 + 3.55; x < hl - 1; x += 3.55) K.box(G, x - 0.11, x + 0.11, yS + 0.05, yG, H0, HT, VEZ_ZEBRO);
    // SV fasáda: okna po pokojích (bez lodžií)
    K.zed(G, [hl - 0.4, yN + 0.04], [-hl + 0.4, yN + 0.04], H0, HT, '#8d8a85', 1);
    // technické patro (laser 65 m nad terénem): dva světlé bloky, mezi nimi atika; nahoře fotovoltaika a stroje
    K.box(G, -hl, 0.1, yG, yN, HT, 65.0, VEZ_PANEL, { top: STRECHA });
    K.box(G, 10.1, 17.1, yG, yN, HT, 65.0, VEZ_PANEL, { top: STRECHA });
    K.box(G, 0.1, 10.1, yG, yG + 0.3, HT, 64.6, VEZ_PANEL);
    K.box(G, 0.1, 10.1, yN - 0.3, yN, HT, 64.6, VEZ_PANEL);
    K.box(G, 17.1, hl, yS + 0.2, yN, HT, HT + 1.0, VEZ_PANEL, { top: STRECHA });
    K.box(G, -hl + 0.5, 17.1, yS, yG, HT, HT + 1.0, VEZ_PANEL, { top: STRECHA });
    K.box(G, -17.5, -3, -4.5, 7.5, 65.0, 65.45, '#2f3d4f');
    K.box(G, 11.5, 15.5, -3, 5, 65.0, 66.3, '#8c939a');
    // logo hotelu: modrá plocha bez textu nahoře na SZ čele u JZ nároží
    K.box(G, -hl - 0.25, -hl, -6.2, -3.8, 56.4, 64.6, LOGO);
  }
}
