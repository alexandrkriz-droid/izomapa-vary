// Dům Sophie (Mariánskolázeňská 307/27), z památkového souboru domů Mariánskolázeňské ulice. Modelář: modelar-v.
// Šestipatrový nájemní dům z 1. pol. 20. století, khaki omítka, průčelí do ulice a k Teplé (západ, k divákovi mapy).
// Podle fotek z Commons (01 šikmo z ulice, 02 čelně z lávky, 05–06 detail balkonů, 07–08 čelně přes řeku), ortofota
// a laseru DMP 1G (ulice ~383 m n. m., plochý vršek střechy ~413,5 m = ~30 m nad ulicí; z fotky 08 okap ~25,5 m).
// Přízemí s výkladci a vyloženou deskou, 5 pater po 6 osách, balkony s plnými poprsnicemi ve 2.–4. patře ve dvou
// dvouosých sloupcích po krajích, v 5. patře dlouhý balkon přes celou šířku, okapová římsa, strmá mansarda z červených
// tašek s pěti trojúhelníkovými vikýři. Boční zdi u sousedů bez oken, zadní strana do svahu bez fotek: jednoduchá okna.
// Nápisy, reklamní plachty a satelity vynechány. Rámec: K.svet, světové souřadnice přes posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const S = K.svet, D = K.dno;
  const ZED = '#a39360', ZED2 = '#978858', BALK = '#9d8d5b', BILA = '#ece8de', SKLO = '#3f4953', KAMEN = '#cbc4b4', STRECHA = '#8e4034', SOKL = '#8b857a';
  const NE = w(1457.13, 539.17), NW = w(1444.19, 536.33), SW = w(1448.63, 513.09), SE = w(1461.17, 517.9);
  const P = [NE, NW, SW, SE];
  const hS = K.vyskaF(S, ...w(1444.9, 524.7)), z = (h) => hS + h;          // výšky od ulice před průčelím
  const OKAP = z(25.5), M1 = z(29.4), TOP = z(30.4), PATRO = (i) => z(7.2 + i * 3.65);
  const un = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return [(B[0] - A[0]) / L, (B[1] - A[1]) / L]; };
  const seg = (A, B) => ({ L: Math.hypot(B[0] - A[0], B[1] - A[1]), G: S.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0])) });
  const plna = (A, B, h0, h1, c) => K.quad('X', S, [...A, h0], [...B, h0], [...B, h1], [...A, h1], c);

  // ---------- hmota ----------
  K.hranol(S, P, D, z(0.4), SOKL, { vicko: false });
  plna(NW, SW, z(0.4), OKAP, ZED);                                          // průčelí
  plna(NE, NW, z(0.4), OKAP, ZED2);                                         // k Quisisaně
  plna(SW, SE, z(0.4), OKAP, ZED2);                                         // k Horníku
  plna(SE, NE, D, OKAP, ZED2);                                              // dvůr / svah
  K.rimsa(S, P, OKAP - 0.45, 0.45, 0.45, '#b3a571', { top: '#7f7556' });

  // ---------- střecha: strmá mansarda, nahoře skoro plochá ----------
  {
    const I = K.odsad(P, -2.2), A = K.ccw(P), aw = [1, S.P(0, 0, M1)[1], S.P(0, 0, OKAP)[1], 0];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', S, [...A[i], OKAP], [...A[j], OKAP], [...I[j], M1], [...I[i], M1], STRECHA, aw); }
    const C = I.reduce((a, q) => [a[0] + q[0] / 4, a[1] + q[1] / 4], [0, 0]);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.tri('R', S, [...I[i], M1], [...I[j], M1], [...C, TOP], K.sv(STRECHA, 0.92)); }
    // trojúhelníkové vikýře v dolní části střechy nad průčelím
    const d = un(NW, SW), n = [d[1], -d[0]], { L } = seg(NW, SW);
    for (const f of [0.22, 0.36, 0.49, 0.62, 0.76]) {
      const u = f * L, c = [NW[0] + d[0] * u - n[0] * 0.75, NW[1] + d[1] * u - n[1] * 0.75];
      const A0 = [c[0] - d[0] * 0.75, c[1] - d[1] * 0.75], B0 = [c[0] + d[0] * 0.75, c[1] + d[1] * 0.75];
      K.profil(S, A0, B0, [[0, OKAP + 1.05], [0.75, OKAP + 2.25], [1.5, OKAP + 1.05]], 0.12, BILA, { od: 0 });
      K.profil(S, [A0[0] + d[0] * 0.2, A0[1] + d[1] * 0.2], [B0[0] - d[0] * 0.2, B0[1] - d[1] * 0.2], [[0, OKAP + 1.15], [0.55, OKAP + 2.0], [1.1, OKAP + 1.15]], 0.04, SKLO, { od: 0.12 });
      K.sedlo(S.sub(c[0], c[1], Math.atan2(d[1], d[0])), -0.78, 0.78, 0.0, 1.4, OKAP + 1.05, 1.2, STRECHA, { osa: 't', presah: 0.06, stit: false });
    }
  }

  // ---------- průčelí (NW -> SW, od severu k jihu, vnějšek na západ) ----------
  {
    const { L, G } = seg(NW, SW), osy = [0.16, 0.30, 0.43, 0.56, 0.70, 0.84].map((f) => f * L);
    // přízemí: kamenné pilíře, výkladce, vyložená deska nad nimi
    K.box(G, 0, L, -0.08, 0.02, z(0.4), z(6.6), KAMEN);
    K.okna(S, NW, SW, { pocet: 5, okraj: 1.2, sirka: 3.4, rady: [[z(0.5), z(5.0)]], sklo: '#35404b', ram: '#5d564c', ramS: 0.12, parapet: false, sviti: 0.6, od: 0.1 });
    K.box(G, -0.1, L + 0.1, -1.0, 0.02, z(6.6), z(7.2), BALK, { top: K.sv(BALK, 1.05) });
    K.box(G, -0.1, L + 0.1, -1.05, -0.95, z(6.5), z(6.6), '#5f5544');
    // lizénový rámec průčelí
    for (const [a, b] of [[0.2, 0.75], [L - 0.75, L - 0.2]]) K.box(G, a, b, -0.1, 0.02, z(7.2), OKAP - 0.45, K.sv(ZED, 1.05));
    // okna 5 pater
    for (let i = 0; i < 5; i++) {
      const b = PATRO(i);
      K.okna(S, NW, SW, { pozice: osy, pocet: 6, sirka: 1.45, rady: [[b + 0.9, b + 2.6]], sklo: SKLO, ram: BILA, ramS: 0.1, pricle: BILA, parapet: true, sviti: 0.3, od: 0.05 });
    }
    // balkony: dva dvouosé sloupce ve 2.–4. patře, dlouhý balkon v 5. patře
    const balkon = (u0, u1, b) => {
      K.box(G, u0, u1, -1.15, 0.02, b - 0.3, b, BALK, { top: K.sv(BALK, 1.04) });
      K.box(G, u0 + 0.1, u1 - 0.1, -1.0, 0.02, b - 0.55, b - 0.3, K.sv(BALK, 0.85));
      K.box(G, u0, u1, -1.15, -0.95, b, b + 1.05, BALK, { top: K.sv(BALK, 1.08) });
      for (const u of [u0, u1 - 0.2]) K.box(G, u, u + 0.2, -1.15, 0.02, b, b + 1.05, BALK, { top: K.sv(BALK, 1.08) });
    };
    for (let i = 1; i <= 3; i++) { const b = PATRO(i); balkon(0.10 * L, 0.36 * L, b); balkon(0.64 * L, 0.91 * L, b); }
    balkon(0.105 * L, 0.905 * L, PATRO(4));
  }

  // ---------- zadní strana do dvora (SE -> NE) ----------
  {
    const tz = K.vyskaF(S, ...w(1461.0, 528.5)), rady = [];
    for (let i = 0; i < 5; i++) { const b = PATRO(i); if (b + 0.9 > tz + 0.6) rady.push([b + 0.9, b + 2.5]); }
    K.okna(S, SE, NE, { pocet: 6, okraj: 1.6, sirka: 1.2, rady, sklo: SKLO, ram: K.sv(ZED2, 1.12), ramS: 0.1, pricle: BILA, sviti: 0.3 });
  }
}
