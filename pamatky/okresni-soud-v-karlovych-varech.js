// Okresní soud (Moskevská 1163), 1907, neorenesance v duchu saské renesance (arch. Förster). Model podle fotek z Commons (01–07),
// ortofota a laseru DMP 1G. Oba ringy z dat (stejný oid) = jedna čtyřkřídlá budova s nádvořím.
// Rámec K.F: +s = k J (od Moskevské do svahu), +t = k V. Hlavní průčelí do Moskevské (−s) se středním rizalitem, volutovým štítem
// a dvěma věžičkami s bání (foto 04, 06, 07), na SZ nároží vysoká věž s bání a lucernou (foto 01, 05). Terén stoupá k jihu o ~7 m.
// Výšky: laser medián 20,3 m, max 23 m nad terénem → okap ~17,5 m nad M.g (u ulice ~20 m), hřebeny 23 m, věž ~34 m (odhad z fotek).
export default function (M, K) {
  const F = K.F;
  const ZED = '#ebe5d6', ORN = '#d8c8a6', SOKL = '#a59d8d', FRESKA = '#b98063', STRECHA = '#5c666b', STRECHA2 = '#4b5459';
  const SKLO = '#4b5868', SKLO2 = '#2f3a47', DVERE = '#5a3e2a';
  const EH = 17.5, RIDGE = 23.0;

  const pas = (G, A, B, h, v, od, col) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    const Q = (P, k, z) => [P[0] + n[0] * k, P[1] + n[1] * k, z];
    K.quad('X', G, Q(A, od, h), Q(B, od, h), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', G, Q(A, 0, h + v), Q(B, 0, h + v), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', G, Q(A, 0, h), Q(B, 0, h), Q(B, od, h), Q(A, od, h), K.sv(col, 0.8));
  };
  const zedAB = (G, A, B, h0, h1, col) => K.quad('X', G, [...A, h0], [...B, h0], [...B, h1], [...A, h1], col);
  const RADY = [[-1.6, -0.5], [1.3, 3.9], [5.9, 8.6], [10.1, 12.8], [14.2, 16.4]];   // suterén, přízemí, 3 patra (nad M.g)

  // ===== 1) obvodové zdi s okny (oba ringy z dat sloučené) =====
  const OUT = [[-20.6, -20.3], [13.1, -20.2], [13.1, -16.2], [20.3, -16.1], [20.3, -7.6], [21.4, -7.6], [21.4, 7.8], [20.3, 7.8], [20.3, 16.4], [13.2, 16.4], [13.2, 20.4],
    [-20.6, 20.4], [-20.6, 8.8], [-21.6, 8.8], [-21.6, -1.8], [-20.6, -1.8]];
  const DVUR = [[-5.7, -9.6], [8.6, -9.7], [12.1, -6.7], [12.2, 7.0], [8.6, 9.9], [-5.6, 10.1]];
  for (const e of K.hrany(F, OUT)) {
    const hl = K.vyskaF(F, (e.A[0] + e.B[0]) / 2 + e.n[0] * 2, (e.A[1] + e.B[1]) / 2 + e.n[1] * 2);
    zedAB(F, e.A, e.B, K.dno, Math.max(hl + 0.6, -1.9), SOKL);
    zedAB(F, e.A, e.B, Math.max(hl + 0.6, -1.9), EH, ZED);
    pas(F, e.A, e.B, EH - 0.8, 0.8, 0.55, ORN);                    // hlavní římsa
    pas(F, e.A, e.B, 4.9, 0.35, 0.18, ORN);                        // kordon nad přízemím
    if (e.L < 2) continue;
    const vid = e.divak > 0.05;
    if (vid) K.pasy(F, e.A, e.B, Math.max(hl + 0.6, -1.9), 4.9, 0.6, K.sv(ZED, 0.9));
    const rady = RADY.filter(([h0]) => h0 > hl + 0.3);
    K.okna(F, e.A, e.B, { rady, rozestup: 3.1, sirka: 1.3, okraj: 1.3, sklo: SKLO, ram: vid ? ORN : null, ramS: 0.15, parapet: false, pricle: vid });
  }
  // nádvoří: zdi dovnitř
  { const A = K.ccw(DVUR).reverse(); for (let i = 0; i < A.length; i++) { const a = A[i], b = A[(i + 1) % A.length]; K.zed(F, a, b, K.dno, EH, ZED, 11); pas(F, a, b, EH - 0.6, 0.6, 0.4, ORN); } }
  K.deska(F, DVUR, K.vyskaF(F, 3, 0) + 0.1, '#8d8a7f');

  // ===== 2) valbové střechy křídel (břidlice) =====
  const V = RIDGE - EH;
  K.valba(F, -20.6, -5.65, -20.4, 20.4, EH, V, STRECHA, { presah: 0.5 });        // severní křídlo (osa podél t)
  K.valba(F, 10.5, 20.3, -16.1, 16.4, EH, V, STRECHA, { presah: 0.5 });          // jižní křídlo
  K.valba(F, -19, 19, -20.3, -9.6, EH, V, STRECHA, { presah: 0.5 });             // západní křídlo
  K.valba(F, -19, 19, 9.9, 20.4, EH, V, STRECHA, { presah: 0.5 });               // východní křídlo
  K.valba(F, 13.1, 20.3, -20.3, -15.0, EH - 1.0, 3.0, STRECHA, { presah: 0.4 });  // nižší kout JZ (zalomení půdorysu)
  // vikýře ve střechách viditelných stran
  for (let s = -14; s <= 14; s += 4.5) {
    K.vikyr(F, s, -18.2, -Math.PI / 2, 1.3, 1.3, EH + 0.5, 1.6, ZED, STRECHA2, { ram: ORN });
    K.vikyr(F, s, 18.3, Math.PI / 2, 1.3, 1.3, EH + 0.5, 1.6, ZED, STRECHA2, { ram: ORN });
  }
  for (let t = -11; t <= 11; t += 4.4) K.vikyr(F, 18.3, t, 0, 1.3, 1.3, EH + 0.5, 1.6, ZED, STRECHA2, { ram: ORN });
  // komíny
  for (const [s, t] of [[-13, -12], [-13, 4], [-13, 14], [0, -15], [0, 15], [15, -8], [15, 9]]) K.box(F, s - 0.5, s + 0.5, t - 0.6, t + 0.6, RIDGE - 2.2, RIDGE + 0.9, '#9c9488', { top: '#3a3633' });

  // ===== 3) volutový štít (saská renesance) s čučkami: čelo A -> B na rovině střechy =====
  const stitV = (A, B, h, v, o = {}) => {
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const G = F.sub(A[0], A[1], ang);                               // v G: s od 0 do L, ven = −t
    K.box(G, 0.2, L - 0.2, 0.0, 3.0, EH - 0.6, h + 0.9, ZED);
    K.stit(G, [0, -0.1], [L, -0.1], h + 0.9, v - 0.9, ZED, 'vlna', { tl: 0.5, lem: ORN });
    K.sedlo(G, 0.4, L - 0.4, 0.5, o.hloubka ?? 6, h + 0.6, v - 0.9, STRECHA, { osa: 't', presah: 0.2, stit: false });
    if (o.freska) K.quad('X', G, [0.6, -0.15, h - 2.6], [L - 0.6, -0.15, h - 2.6], [L - 0.6, -0.15, h - 0.4], [0.6, -0.15, h - 0.4], FRESKA);
    K.okna(G, [0, -0.62], [L, -0.62], { rady: [[h + 1.3, h + 2.9]], pocet: o.okna ?? 3, sirka: 0.9, okraj: L * 0.25, oblouk: 'pul', sklo: SKLO, ram: ORN, ramS: 0.12, parapet: false });
    K.okna(G, [0, -0.62], [L, -0.62], { rady: [[h + 3.6, h + 4.8]], pocet: 1, sirka: 0.8, oblouk: 'pul', sklo: SKLO, ram: ORN, ramS: 0.12, parapet: false });
    for (const u of [0.35, L - 0.35]) K.jehlan(G, u, -0.3, 0.22, 0.03, h + 0.9, h + 2.4, 4, ORN, { buf: 'X' });   // čučky
    K.jehlan(G, L / 2, -0.35, 0.25, 0.03, h + v, h + v + 1.6, 4, ORN, { buf: 'X' });
    return G;
  };
  // hlavní rizalit do Moskevské (foto 04, 06, 07): štít, freska s 5 okny, dvě osmiboké věžičky s bání
  {
    const A = [-21.6, 8.8], B = [-21.6, -1.8];
    stitV(A, B, EH, 7.0, { freska: true, okna: 3, hloubka: 6 });
    K.okna(F, A, B, { rady: [[EH - 2.4, EH - 0.7]], pocet: 5, sirka: 0.95, okraj: 1.8, oblouk: 'pul', sklo: SKLO, ram: ORN, parapet: false, od: 0.2 });
    for (const t of [8.3, -1.3]) {
      const G = F.sub(-21.1, t), r = 0.95, okt = Array.from({ length: 8 }, (_, i) => [Math.cos((i + 0.5) / 8 * Math.PI * 2) * r, Math.sin((i + 0.5) / 8 * Math.PI * 2) * r]);
      K.hranol(G, okt, 10, EH + 2.6, ZED, { vicko: false });
      K.rimsa(G, okt, EH + 2.3, 0.3, 0.2, ORN);
      K.rotace(G, 0, 0, EH + 2.6, [[r * 1.1, 0], [r * 1.0, 0.7], [r * 0.6, 1.3], [0.12, 1.6]], 8, STRECHA2, { rot: Math.PI / 8 });
      K.jehlan(G, 0, 0, 0.12, 0.02, EH + 4.2, EH + 5.3, 4, STRECHA2);
    }
    // portál se sdruženými sloupy (foto 03)
    const hl = K.vyskaF(F, -23, 3.5);
    K.dvere(F, A, B, 5.3, 2.0, hl + 3.6, { oblouk: 'pul', barva: DVERE, ram: ORN, ramS: 0.3, h0: hl + 0.3 });
    K.sloupy(F, [-22.0, 1.4], [-22.0, 2.3], 2, hl + 0.6, hl + 5.0, 0.22, ORN);
    K.sloupy(F, [-22.0, 4.9], [-22.0, 5.8], 2, hl + 0.6, hl + 5.0, 0.22, ORN);
    K.box(F, -22.4, -21.6, 0.9, 6.3, hl + 5.0, hl + 5.6, ORN);
    K.schody(F, -24.6, -21.6, 1.0, 6.2, hl - 0.2, hl + 0.6, 4, SOKL);
  }
  // jižní rizalit (foto 02): štít
  stitV([21.4, -6.2], [21.4, 6.4], EH, 7.0, { okna: 3, hloubka: 5.5 });
  // boční štíty na západním a východním průčelí
  stitV([-8.2, -20.3], [1.2, -20.3], EH, 6.6, { okna: 3, hloubka: 5 });
  stitV([1.2, 20.4], [-8.2, 20.4], EH, 6.6, { okna: 3, hloubka: 5 });

  // ===== 4) nárožní věž na SZ s bání a lucernou (foto 01, 05) =====
  {
    const vs = -18.0, vt = -17.6, w = 5.6, G = F.sub(vs, vt);
    const Q = [[-w / 2, -w / 2], [w / 2, -w / 2], [w / 2, w / 2], [-w / 2, w / 2]];
    const HT = EH + 6.6;
    K.hranol(G, Q, EH - 1, HT, ZED, { vicko: false });
    for (const e of K.hrany(G, Q)) {
      K.okna(G, e.A, e.B, { rady: [[EH + 2.6, EH + 5.2]], pocet: 2, sirka: 0.9, okraj: 1.4, oblouk: 'pul', sklo: SKLO2, ram: ORN, ramS: 0.12, parapet: false });
      pas(G, e.A, e.B, HT - 0.6, 0.6, 0.35, ORN);
      pas(G, e.A, e.B, EH - 0.8, 0.8, 0.55, ORN);
    }
    K.hodiny(G, Q[0], Q[1], w / 2, EH + 1.2, 0.75, { ram: ORN });
    K.hodiny(G, Q[3], Q[0], w / 2, EH + 1.2, 0.75, { ram: ORN });
    // čtyřboká zvonová báň, lucerna, cibulka, špice (foto 01, 05)
    K.rotace(G, 0, 0, HT, [[w * 0.74, 0], [w * 0.73, 0.9], [w * 0.6, 2.6], [w * 0.36, 4.0], [w * 0.18, 4.6]], 4, STRECHA2, { rot: Math.PI / 4 });
    K.valec(G, 0, 0, 1.0, HT + 4.5, HT + 7.0, 8, ZED);
    for (const a of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) K.okna(G.sub(0, 0, a), [-0.6, -0.98], [0.6, -0.98], { rady: [[HT + 5.0, HT + 6.5]], pocet: 1, sirka: 0.55, oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false });
    K.rotace(G, 0, 0, HT + 7.0, [[1.3, 0], [1.2, 0.5], [0.6, 1.4], [0.25, 1.8], [0.45, 2.3], [0.2, 2.8], [0.05, 3.4]], 8, STRECHA2, { rot: Math.PI / 8 });
    K.box(G, -0.04, 0.04, -0.04, 0.04, HT + 10.4, HT + 11.8, '#b9a35e');
  }
}
