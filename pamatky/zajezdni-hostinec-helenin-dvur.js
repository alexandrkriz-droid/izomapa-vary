// Zájezdní hostinec Helenin dvůr, Libušina 438 (pozdní baroko, podoba z r. 1834). Modelář: modelar-w.
// Bílý dvoupodlažní dům na svahu se světle krémovými lizénami a kordonovou římsou. Lomená (mansardová) střecha
// s hřebenem sever–jih: na západ a východ strmé spodní plochy s tmavými oplechovanými vikýři, k severu a jihu
// široké štíty s lomeným obrysem, třemi okny v podkroví a malou polovalbou nahoře. Severní štít (k městu) má
// v patře balkon s bílým zábradlím na kamenných krakorcích, v západním průčelí v přízemí tři velká obloukově
// zaklenutá okna (zbytek arkád). Podle fotek z Commons 01, 03, 06, 07 (2021–2023), ortofota ČÚZK (dvojice vikýřů
// na západní ploše, trojice na východní) a laseru (medián 8,0 m, max 10,5 m). Pohlednice 08–10 ukazují zaniklou
// kavárnu Helenenhof, ne tento dům. Rámec K.F: +s ≈ východ, +t ≈ sever.
export default function (M, K) {
  const F = K.F;
  const ZED = '#ebe7dc', DET = '#e4d9b2', SOKL = '#d9cc9e', BRID = '#464a50', BRID2 = '#3b3f45', PLECH = '#3a3e44';
  const SKLO = '#3e4854', RAM = '#f4f1e8', DVERE = '#e9e6dc', KAMEN = '#a8a294';
  const G0 = -0.9;                                    // terén u severního štítu (svah stoupá k JV)
  const E = G0 + 7.6, V1 = 1.9, KM = 1.0;             // okap, výška a hloubka strmé spodní části mansardy
  const HB = E + V1, HR = 10.3, HC = HB + 1.0;        // zlom, hřeben, spodek polovalby
  const R0 = [G0 + 1.0, G0 + 2.6], R1 = [G0 + 4.4, G0 + 6.3];

  const NE = [7.74, 6.41], NW = [-7.83, 6.4], SW = [-7.8, -6.38], SE = [7.83, -6.4];
  const P = [NE, NW, SW, SE];
  const s0 = -7.8, s1 = 7.8, t0 = -6.39, t1 = 6.4, hw = s1 - KM;   // vnitřní půlšířka horní střechy

  for (let s = -8; s <= 8; s += 2) for (let t = -7; t <= 7; t += 2) K.stromyPryc(F, s, t, 1.6);

  // okna s kontrolou terénu (na svahu se okna pod terénem nekreslí)
  const okno = (A, B, poz, rady, o = {}) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    for (const u of poz) {
      const g = K.vyskaF(F, A[0] + d[0] * u + d[1] * 0.5, A[1] + d[1] * u - d[0] * 0.5);
      const r = rady.filter(([h0]) => h0 > g + 0.3);
      if (r.length) K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: 1.05, rady: r, sklo: SKLO, ram: DET, ramS: 0.15, pricle: RAM, ...o });
    }
  };
  const osy = (A, B, n, okr) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return Array.from({ length: n }, (_, i) => okr + (L - 2 * okr) * i / (n - 1)); };

  // ===== hmota =====
  K.hranol(F, P, K.dno, G0 + 0.5, SOKL, { vicko: false });
  K.hranol(F, P, G0 + 0.5, E, ZED, { vicko: false });
  K.rimsa(F, P, G0 + 3.45, 0.22, 0.06, DET);           // kordon mezi přízemím a patrem
  K.rimsa(F, P, E - 0.3, 0.3, 0.14, DET);              // podokapní římsa
  // nárožní lizény
  for (let i = 0; i < 4; i++) {
    const A = P[i], B = P[(i + 1) % 4], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    K.pilastry(F, A, B, [0.35, L - 0.35], 0.7, 0.06, G0 + 0.5, E - 0.3, DET);
  }

  // ===== severní štít (k městu): 5 os, balkon uprostřed patra =====
  {
    const A = NE, B = NW, L = Math.hypot(B[0] - A[0], B[1] - A[1]), u = osy(A, B, 5, 1.7);
    okno(A, B, [u[0], u[1], u[3], u[4]], [R1]);
    K.dvere(F, A, B, u[2], 1.1, R1[1], { h0: G0 + 3.9, barva: SKLO, ram: DET, ramS: 0.15 });
    // přízemí: dvoje dveře na schůdcích, okénko s obloučkem, dveře
    for (const q of [u[1], u[2] + 0.6]) K.dvere(F, A, B, q, 0.95, G0 + 2.5, { h0: G0 + 0.2, barva: DVERE, ram: DET, ramS: 0.14 });
    K.dvere(F, A, B, u[4] - 0.4, 0.95, G0 + 2.5, { h0: G0 + 0.2, barva: DVERE, ram: DET, ramS: 0.14 });
    okno(A, B, [u[2] + 0.6], [[G0 + 2.75, G0 + 3.05]], { sirka: 0.7, oblouk: 'pul', pricle: false, parapet: false });
    okno(A, B, [u[3] + 0.2], [R0], { sirka: 0.8 });
    // balkon: deska na krakorcích, bílé kovové zábradlí
    const G = F.sub(A[0] - u[2], A[1], Math.PI);       // u = 0 nad dveřmi, −t ven (sever)
    const hb = G0 + 3.75;
    K.box(G, -2.1, 2.1, -1.1, 0, hb - 0.25, hb, '#d6d0c2');
    for (const x of [-1.8, -0.6, 0.6, 1.8]) K.box(G, x - 0.14, x + 0.14, -0.9, 0, hb - 0.75, hb - 0.25, '#cfc8b8');
    K.balustrada(G, [-2.05, -1.02], [2.05, -1.02], hb, 1.0, RAM, { krok: 0.2, sokl: false });
    K.balustrada(G, [-2.05, -0.05], [-2.05, -1.02], hb, 1.0, RAM, { krok: 0.2, sokl: false });
    K.balustrada(G, [2.05, -1.02], [2.05, -0.05], hb, 1.0, RAM, { krok: 0.2, sokl: false });
    // schůdky před dveřmi
    for (const q of [u[1], u[2] + 0.6]) { const S = F.sub(A[0] - q, A[1], Math.PI); K.box(S, -0.6, 0.6, -0.9, 0, K.dno, G0 + 0.2, KAMEN); }
  }
  // ===== jižní štít: 5 os (u přístavku přízemí bez oken) =====
  {
    const A = SW, B = SE, u = osy(A, B, 5, 1.7);
    okno(A, B, u, [R1], { sirka: 0.95 });
    okno(A, B, [u[2], u[3], u[4]], [R0], { sirka: 0.95 });
  }
  // ===== západní průčelí (k divákovi): 3 osy, v přízemí tři velká zaklenutá okna =====
  {
    const A = NW, B = SW, u = osy(A, B, 3, 2.6);
    okno(A, B, u, [R1], { sirka: 1.1 });
    okno(A, B, u, [[G0 + 0.75, G0 + 2.0]], { sirka: 2.2, oblouk: 'pul', ramS: 0.12, pricle: RAM, parapet: false });
  }
  // ===== východní strana: 3 osy, přízemí menší okna a dveře =====
  {
    const A = SE, B = NE, u = osy(A, B, 3, 2.4);
    okno(A, B, u, [R1], { sirka: 1.05 });
    okno(A, B, [u[1], u[2]], [[G0 + 1.4, G0 + 2.6]], { sirka: 0.75 });
    K.dvere(F, A, B, u[0] - 1.2, 0.95, G0 + 2.5, { h0: K.vyskaF(F, 8.2, -4.5) + 0.05, barva: DVERE, ram: DET, ramS: 0.14 });
  }

  // ===== střecha: lomená, hřeben sever–jih, nahoře polovalby =====
  const aw = [1, F.P(0, 0, HR)[1], F.P(0, 0, E)[1], 0], p = 0.35, pg = 0.2;
  // strmé spodní plochy na západě a východě
  K.quad('R', F, [s0 - p, t1 + pg, E - 0.15], [s0 - p, t0 - pg, E - 0.15], [s0 + KM, t0 - pg, HB], [s0 + KM, t1 + pg, HB], BRID, aw);
  K.quad('R', F, [s1 + p, t0 - pg, E - 0.15], [s1 + p, t1 + pg, E - 0.15], [s1 - KM, t1 + pg, HB], [s1 - KM, t0 - pg, HB], BRID, aw);
  // horní plochy s polovalbami
  const sc = hw * (1 - (HC - HB) / (HR - HB)), dh = 1.3, T0 = t0 - pg, T1 = t1 + pg;
  for (const sg of [-1, 1]) {
    const pts = [[sg * hw, T0, HB], [sg * hw, T1, HB], [sg * sc, T1, HC], [0, T1 - dh, HR], [0, T0 + dh, HR], [sg * sc, T0, HC]];
    const ord = sg < 0 ? pts : pts.slice().reverse();
    for (let i = 1; i + 1 < ord.length; i++) K.tri('R', F, ord[0], ord[i], ord[i + 1], BRID2, aw);
  }
  K.tri('R', F, [-sc, T1, HC], [sc, T1, HC], [0, T1 - dh, HR], BRID2, aw);
  K.tri('R', F, [sc, T0, HC], [-sc, T0, HC], [0, T0 + dh, HR], BRID2, aw);
  K.box(F, -0.12, 0.12, T0 + dh, T1 - dh, HR - 0.05, HR + 0.08, PLECH);
  // podhled okapu
  K.deska(F, [[s0 - p, t0 - pg], [s1 + p, t0 - pg], [s1 + p, t1 + pg], [s0 - p, t1 + pg]], E - 0.16, '#7c7a74');
  // štítové zdi s lomeným obrysem, římsa na úrovni okapu, tři okna v podkroví
  const stit = (A, B) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), m = (L - 2 * sc) / 2;
    K.profil(F, A, B, [[0, E - 0.05], [KM, HB], [m, HC], [L - m, HC], [L - KM, HB], [L, E - 0.05]], 0.3, ZED, { od: -0.3 });
    K.lem(F, A, B, [[-0.1, E + 0.05], [KM, HB + 0.1], [m, HC + 0.05], [L - m, HC + 0.05], [L - KM, HB + 0.1], [L + 0.1, E + 0.05]], BRID2, 0.12, 0.35, -0.12);
    K.okna(F, A, B, { pocet: 3, okraj: L / 2 - 3.2, sirka: 0.85, rady: [[E + 0.45, E + 1.7]], sklo: SKLO, ram: DET, ramS: 0.13, pricle: RAM });
  };
  stit(NE, NW); stit(SW, SE);
  // vikýře (tmavě oplechované): 2 na západě, 3 na východě
  const vik = (s, t, a) => K.vikyr(F, s, t, a, 1.4, 1.6, E + 0.05, 1.75, BRID2, PLECH, { ram: RAM });
  vik(s0 + 0.35, 3.4, Math.PI / 2); vik(s0 + 0.35, 0.2, Math.PI / 2);
  vik(s1 - 0.35, 3.5, -Math.PI / 2); vik(s1 - 0.35, 0.4, -Math.PI / 2); vik(s1 - 0.35, -2.8, -Math.PI / 2);
  // komíny (bílé omítnuté)
  K.box(F.sub(4.6, 2.4), -0.45, 0.45, -0.55, 0.55, HB - 0.5, HR + 2.0, ZED, { top: '#55524e' });
  K.box(F.sub(-1.2, -4.2), -0.35, 0.35, -0.45, 0.45, HB, HR + 1.1, ZED, { top: '#55524e' });
}
