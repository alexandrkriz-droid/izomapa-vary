// Lázeňská 19, Městský dům Menuet: volně stojící novorenesanční dům v čele řady mezi Lázeňskou (Z) a Teplou (V), severní průčelí
// do náměstíčka u Vřídla. Krémový pískovec s bosáží, přízemí s oblouky, 3 patra, hlavní římsa ~17,4 m, tmavá břidlicová střecha.
// Obě dlouhé strany mají rytmus trojice – 3 – trojice – 3 – trojice, nad trojicemi zdobné štíty s edikulou (střední ~23,6 m),
// mezi nimi vikýře. Sever 1 – 3 – 1 s rizalitem, balkony, štítem s hodinami a kupolkou s lucernou za ním.
// Podle fotek z Commons (01 řeka čelně, 02 Lázeňská, 03, 04, 05, 08 sever), ortofota a laseru (medián 21,0, max 23,1 m).
// Rámec G: s podél Lázeňské od SZ nároží k jihu, t dovnitř (k řece), h nad chodníkem.
export default function (M, K) {
  const ROHY = [[1480.45, 1168.7], [1498.6, 1145.46]];
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = ([x, y]) => [x - OX, y - OY];
  const O = w(ROHY[0]), O1 = w(ROHY[1]), ANG = Math.atan2(O1[1] - O[1], O1[0] - O[0]), LU = Math.hypot(O1[0] - O[0], O1[1] - O[1]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(LU / 2), ul(LU - 1)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  // rámec stěny A -> B: s podél stěny, −t ven, +t dovnitř; .L = délka
  const stena = (A, B, od = 0) => { const a = Math.atan2(B[1] - A[1], B[0] - A[0]), W = G.sub(A[0] - Math.sin(a) * od, A[1] + Math.cos(a) * od, a); W.L = Math.hypot(B[0] - A[0], B[1] - A[1]); return W; };
  const okna = (W, pozice, sirka, rady, o = {}) => K.okna(W, [0, 0], [W.L, 0], { pozice, pocet: pozice.length, sirka, rady, sklo: SKLO, ram: STUK, ramS: 0.14, parapet: true, pricle: PRICLE, ...o });
  const pas = (W, h0, h1, k, col = STUK, a = 0, b = W.L) => K.box(W, a, b, -k, 0.02, h0, h1, col);
  // nadokenní fronton: 'troj' | 'seg'
  const fronton = (W, u, s, h, v, typ, col = STUK) => K.profil(W, [u - s / 2, 0], [u + s / 2, 0], typ === 'troj' ? [[0, h], [s, h], [s / 2, h + v]] : [[0, h], [s, h], [s * 0.82, h + v * 0.7], [s / 2, h + v], [s * 0.18, h + v * 0.7]], 0.24, col, { od: 0 });
  const zabradli = (W, a, b, k, h, col) => { K.box(W, a, b, -k, -k + 0.06, h + 0.9, h + 1.0, col); for (let u = a; u <= b + 0.01; u += (b - a) / Math.round((b - a) / 0.35)) K.box(W, u - 0.03, u + 0.03, -k, -k + 0.05, h, h + 0.9, col); };
  const ZED = '#eadcb6', STUK = '#efe5c9', SPARA = '#cfbf99', SOKL = '#a8a08e', SKLO = '#3f4650', SKLO2 = '#2e3138', PRICLE = '#6d5844';
  const BRID = '#4b525a', PLECH = '#6f827e', KOV = '#3d4247', DREVO = '#5d3a2a';
  const E = 17.4, EP = 4.4;
  // půdorys: SZ nároží zaoblené, severní rizalit zvlášť, jižní štít k č. p. 21
  const P = [[1.1, 0], [29.3, 0], [29.9, 1.1], [29.2, 14.35], [0.3, 11.35], [-0.5, 10.5], [-0.75, 1.5], [-0.25, 0.45]];
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: false });
  const Rz = [[1, 3.1], [1, 8.3], [-1.3, 8.3], [-1.35, 3.1]];                  // rizalit severního průčelí
  K.hranol(G, Rz, DNO, E, ZED, { vicko: STUK });
  for (const [h, v, k] of [[EP - 0.35, 0.35, 0.22], [8.75, 0.3, 0.22], [12.6, 0.2, 0.12], [E - 0.95, 0.25, 0.2], [E - 0.45, 0.45, 0.6]]) { K.rimsa(G, P, h, v, k, STUK); K.rimsa(G, Rz, h, v, k, STUK); }

  const Z = stena(P[0], P[1]), V = stena(P[3], P[4]), S = stena(P[5], P[6]), SR = stena([-1.3, 8.3], [-1.35, 3.1]), J = stena(P[2], P[3]);
  const RADY = [[5.3, 7.4], [9.8, 11.8], [13.7, 15.5]];
  // zubořez pod hlavní římsou
  for (const W of [Z, V, S]) for (let u = 0.5; u < W.L - 0.2; u += 0.9) K.box(W, u - 0.13, u + 0.13, -0.42, 0.02, E - 0.72, E - 0.45, STUK);
  for (const W of [Z, V, S]) K.pasy(W, [0, 0], [W.L, 0], 0.5, E - 1, 0.62, SPARA);
  K.pasy(SR, [0, 0], [SR.L, 0], 0.5, EP - 0.4, 0.62, SPARA);

  // ===== dlouhé strany
  for (const [W, c0] of [[Z, 13.75], [V, 14.4]]) {
    const ulice = W === Z, TR = [c0 - 11.6, c0, c0 + 11.6], JE = [-7.8, -5.8, -3.8, 3.8, 5.8, 7.8].map((q) => c0 + q);
    for (const c of TR) {
      const d = c === c0 ? 1.1 : 0.95;
      okna(W, [c - d, c, c + d], 0.72, [RADY[1], RADY[2]], { ramS: 0.1, pricle: null });
      okna(W, c === c0 ? [c - d, c, c + d] : [c - 0.8, c + 0.8], c === c0 ? 0.72 : 1.0, [RADY[0]], { ramS: 0.12, pricle: null });
      pas(W, 12.15, 12.35, 0.3, STUK, c - 1.7, c + 1.7);
      if (c !== c0) K.pilastry(W, [0, 0], [W.L, 0], [c - 1.75, c + 1.75], 0.4, 0.14, 8.9, E - 0.9, STUK);
      else K.pilastry(W, [0, 0], [W.L, 0], [c - 2.6, c + 2.6], 0.6, 0.16, EP, E - 0.9, STUK);
    }
    okna(W, JE, 1.0, RADY, { ramS: 0.13 });
    for (const u of JE) { fronton(W, u, 1.6, 7.6, 0.45, 'troj'); pas(W, 12.0, 12.2, 0.22, STUK, u - 0.75, u + 0.75); }
    // přízemí: oblouky (do ulice výlohy a dvě velké arkády, k řece okna)
    if (ulice) {
      okna(W, JE, 1.35, [[0.5, 2.9]], { oblouk: 'pul', sklo: SKLO2, ram: DREVO, ramS: 0.1, parapet: false, pricle: DREVO, sviti: 0.7 });
      okna(W, [TR[0] + 0.1, TR[2]], 2.9, [[0.4, 2.6]], { oblouk: 'seg', sklo: SKLO2, ram: DREVO, ramS: 0.14, parapet: false, pricle: DREVO, sviti: 0.8 });
      for (const c of [TR[0], TR[2]]) {                                     // balkony 2. patra
        K.box(W, c - 1.9, c + 1.9, -1.0, 0, 8.75, 9.05, STUK); K.box(W, c - 1.9, c + 1.9, -1.0, -0.82, 9.05, 9.85, STUK);
        for (const k of [-1.85, 1.67]) K.box(W, c + k, c + k + 0.18, -1.0, 0, 9.05, 9.85, STUK);
        for (const k of [-1.4, 1.4]) K.box(W, c + k - 0.2, c + k + 0.2, -0.7, 0, 8.1, 8.75, STUK);
      }
      // portikus vchodu se sloupy a balkonem
      K.dvere(W, [0, 0], [W.L, 0], c0, 1.6, 2.8, { oblouk: 'pul', barva: DREVO, ram: STUK });
      for (const k of [-1.35, 1.35]) { K.box(W, c0 + k - 0.32, c0 + k + 0.32, -0.95, -0.3, DNO, 1.0, SOKL); K.valec(W, c0 + k, -0.62, 0.26, 1.0, 3.9, 8, '#c9c3b2'); }
      K.box(W, c0 - 1.75, c0 + 1.75, -1.0, 0, 3.9, 4.5, STUK); K.box(W, c0 - 1.75, c0 + 1.75, -1.0, -0.84, 4.5, 5.3, STUK);
      for (const k of [-1.75, 1.6]) K.box(W, c0 + k, c0 + k + 0.15, -1.0, 0, 4.5, 5.3, STUK);
    } else okna(W, [TR[0] - 0.8, TR[0] + 0.8, ...JE.slice(0, 3), c0 - 1.1, c0, c0 + 1.1, ...JE.slice(3), TR[2] - 0.8, TR[2] + 0.8], 0.85, [[0.9, 2.7]], { oblouk: 'pul', ramS: 0.12, pricle: null });
    // ===== štíty nad trojicemi a vikýře mezi nimi
    for (const c of TR) {
      const m = c === c0, a = m ? 2.5 : 1.65, H1 = E + 2.0, H2 = H1 + (m ? 2.1 : 1.6), n = m ? 0.95 : 0.6, H3 = H2 + (m ? 1.4 : 1.1);
      K.box(W, c - a, c + a, 0.1, 4.2, E - 0.1, H1, ZED);
      for (const z of [-1, 1]) K.profil(W, [c, 0.05], [c + 1, 0.05], [[z * a, E], [z * (a + 0.95), E], [z * (a + 0.8), E + 0.65], [z * (a + 0.45), E + 1.1], [z * a, E + 1.3]], 0.3, STUK, { od: -0.15 });   // boční oblouky
      K.okna(W, [0, 0.1], [W.L, 0.1], { pozice: m ? [c - 0.95, c, c + 0.95] : [c - 0.45, c + 0.45], pocet: m ? 3 : 2, sirka: 0.65, rady: [[E + 0.35, E + 1.65]], sklo: SKLO, ram: STUK, ramS: 0.12, parapet: false });
      K.box(W, c - a - 0.2, c + a + 0.2, -0.15, 0.6, H1, H1 + 0.22, STUK);
      K.profil(W, [c, 0.1], [c + 1, 0.1], [[-a, H1 + 0.2], [a, H1 + 0.2], [a * 0.72, H1 + (H2 - H1) * 0.55], [n, H2], [-n, H2], [-a * 0.72, H1 + (H2 - H1) * 0.55]], 0.4, STUK, { od: -0.3 });
      K.sedlo(W, c - a, c + a, 0.4, 5.2, H1, H2 - H1 - 0.2, PLECH, { osa: 't', presah: 0, stit: false });
      if (m) K.koule(W, c, 0.0, H1 + 0.55, 0.32, SKLO2);
      K.box(W, c - n - 0.12, c + n + 0.12, -0.1, 0.65, H2, H2 + 0.16, STUK);
      K.box(W, c - n * 0.75, c + n * 0.75, 0.0, 0.55, H2 + 0.16, H3 - 0.3, STUK); K.box(W, c - n, c + n, -0.12, 0.65, H3 - 0.3, H3 - 0.12, STUK);
      K.profil(W, [c, 0.0], [c + 1, 0.0], [[-n, H3 - 0.12], [n, H3 - 0.12], [0, H3 + n * 0.6]], 0.6, STUK, { od: -0.6 });
    }
    for (const u of JE) K.vikyr(W, u, 0.15, Math.PI, 1.25, 2.2, E, 1.65, STUK, KOV, { ram: STUK });
  }

  // ===== severní průčelí 1 – 3 – 1
  const tS = (t) => 10.5 - t;                                               // poloha na stěně S podle t
  okna(S, [tS(9.7), tS(1.95)], 1.0, RADY, { ramS: 0.14 });
  for (const t of [9.7, 1.95]) { fronton(S, tS(t), 1.6, 7.6, 0.45, 'troj'); pas(S, 12.0, 12.2, 0.22, STUK, tS(t) - 0.75, tS(t) + 0.75); }
  okna(S, [tS(9.7), tS(1.95)], 1.4, [[0.4, 2.8]], { oblouk: 'pul', sklo: SKLO2, ram: DREVO, ramS: 0.1, parapet: false, sviti: 0.8 });
  const cR = SR.L / 2;
  okna(SR, [cR], 3.2, [[0.4, 2.7]], { oblouk: 'seg', sklo: SKLO2, ram: DREVO, ramS: 0.12, parapet: false, pricle: DREVO, sviti: 0.8 });
  okna(SR, [cR - 0.95, cR + 0.95], 1.15, [RADY[0]], {});
  okna(SR, [cR - 1.0, cR, cR + 1.0], 0.78, RADY.slice(1), { ramS: 0.1, pricle: null });
  K.pilastry(SR, [0, 0], [SR.L, 0], [0.45, SR.L - 0.45], 0.55, 0.22, 8.9, E - 0.9, STUK);
  for (const [h, k] of [[EP, 0.8], [8.8, 1.2]]) {
    K.box(SR, 0.1, SR.L - 0.1, -k, 0, h - 0.1, h + 0.2, STUK); K.box(SR, 0.1, SR.L - 0.1, -k, -k + 0.18, h + 0.2, h + 1.0, STUK);
    for (const u of [0.1, SR.L - 0.28]) K.box(SR, u, u + 0.18, -k, 0, h + 0.2, h + 1.0, STUK);
  }
  // štít s hodinami, boční oblouky, vikýře
  K.box(SR, cR - 1.7, cR + 1.7, 0.1, 3.0, E - 0.1, E + 2.1, ZED);
  K.okna(SR, [0, 0.1], [SR.L, 0.1], { pozice: [cR - 0.95, cR, cR + 0.95], pocet: 3, sirka: 0.68, rady: [[E + 0.4, E + 1.75]], sklo: SKLO, ram: STUK, ramS: 0.12, parapet: false });
  for (const z of [-1, 1]) K.profil(SR, [cR, 0.05], [cR + 1, 0.05], [[z * 1.7, E], [z * 2.75, E], [z * 2.6, E + 0.65], [z * 2.2, E + 1.1], [z * 1.7, E + 1.3]], 0.35, STUK, { od: -0.15 });
  K.box(SR, cR - 1.9, cR + 1.9, -0.15, 0.7, E + 2.1, E + 2.3, STUK);
  K.box(SR, cR - 0.95, cR + 0.95, 0.0, 1.2, E + 2.3, E + 3.9, STUK);
  K.profil(SR, [cR, 0.0], [cR + 1, 0.0], [[-1.2, E + 3.9], [1.2, E + 3.9], [0, E + 4.9]], 0.9, STUK, { od: -0.75 });
  K.hodiny(SR, [0, 0], [SR.L, 0], cR, E + 3.1, 0.6, { ram: KOV });
  for (const t of [9.7, 1.95]) K.vikyr(S, tS(t), 0.15, Math.PI, 1.3, 2.2, E, 1.7, STUK, KOV, { ram: STUK });

  // ===== střecha: strmá břidlice, nad ní plechová plochá část s nízkým hřebenem
  const P2 = K.ccw(P), k1 = 2.0, Pi = K.odsad(P2, -k1), H1 = E + 3.4, H2 = 22.7, aw = [1, G.P(0, 0, H1)[1], G.P(0, 0, E)[1], 0];
  const r = (p) => [Math.min(23.5, Math.max(5.5, p[0])), 6.2 + (p[0] - 5) * 0.045];
  for (let i = 0; i < P2.length; i++) {
    const j = (i + 1) % P2.length;
    K.quad('R', G, [...P2[i], E], [...P2[j], E], [...Pi[j], H1], [...Pi[i], H1], BRID, aw);
    K.quad('R', G, [...Pi[i], H1], [...Pi[j], H1], [...r(Pi[j]), H2], [...r(Pi[i]), H2], PLECH, aw);
  }
  for (const [s, t] of [[9, 9], [20.5, 10], [20, 3.4]]) K.box(G, s - 0.6, s + 0.6, t - 0.35, t + 0.35, H1, 23.6, '#b9ab8f', { top: '#4e4a45' });
  // kupolka s lucernou za štítem s hodinami
  const [ks, kt] = [1.9, 5.7];
  K.valec(G, ks, kt, 1.75, E + 1, E + 3.0, 12, KOV);
  K.kupole(G, ks, kt, 1.95, E + 3.0, 1.9, BRID);
  K.valec(G, ks, kt, 0.8, E + 4.6, E + 5.0, 8, KOV); K.valec(G, ks, kt, 0.42, E + 5.0, E + 6.3, 8, SKLO2);
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; K.box(G.sub(ks + Math.cos(a) * 0.6, kt + Math.sin(a) * 0.6), -0.08, 0.08, -0.08, 0.08, E + 5.0, E + 6.3, KOV); }
  K.rotace(G, ks, kt, E + 6.3, [[0.95, 0], [0.75, 0.3], [0.3, 0.65], [0.07, 0.9], [0.03, 2.3]], 8, KOV);

  // jižní zeď do úzké mezery k č. p. 21 (odhad: hladká s několika okny)
  okna(J, [3.5, 7.0, 10.5], 0.9, RADY.slice(1), { ram: null, parapet: false, pricle: null });
}
