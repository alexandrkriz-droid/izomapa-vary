// Hudební pavilon v zahradě Poštovního dvora (Slovenská 309), litinový pavilon z konce 19. st. Modelář: modelar-s.
// Dvě budovy z dat: 462752ca = zděný sál (krémová omítka, vysoká okna a prosklené dveře s půlkruhovými nadsvětlíky,
// sedlová plechová střecha se štíty na koncích a příčným křídlem uprostřed se štítem k náměstí) a 05d2dcc2 = litinová
// veranda před sálem k náměstí (kamenný sokl se schody, světle zelenomodré litinové sloupy, zdobený vlys, zábradlí,
// nízká světlá střecha; uprostřed předstupující portik se štítem, na koncích menší portiky se štíty).
// Podle fotek z Commons 03, 07, 08 (Lubor Ferenc 2018–2022, z náměstí od SV a JV), ortofota ČÚZK a laseru (sál medián 5,6,
// max 7,3 m; veranda medián 4,8, max 6,0 m). Západní strana sálu (do parku, k divákovi mapy) bez fotek: okna ve stylu V strany.
// Rámec K.F: s ≈ sever (podél pavilonu, −19..19), t ≈ západ (−9,3 = líc verandy k náměstí, +9,4 = zadní stěna sálu).
export default function (M, K) {
  const G = K.F, D = K.dno;
  const ZED = '#ebe0c6', LEM = '#f3ecdc', SOKL = '#9e998e', LITINA = '#9fc4bd', LITINA2 = '#86ada7', VLYS = '#b9d4cd';
  const STR = '#6e7e7e', STRV = '#c4c9c3', STRP = '#62707a', SKLO = '#36414c', RAM = '#8fb5ae';
  const P0 = 1.0, E = 5.0, EV = 4.7;                                  // podlaha (sokl), okap sálu, vršek vlysu verandy
  const S1 = 19, SC = 6.5, TV = -6.8, TC = -9.3, TH = -0.9, TS = -3.3, TZ = 9.4;

  // ---------- sál ----------
  const HP = [[SC, TH], [S1, TH], [S1, TZ], [-S1, TZ], [-S1, TH], [-SC, TH], [-SC, TS], [SC, TS]];
  K.hranol(G, HP, D, P0, SOKL, { vicko: false });
  K.hranol(G, HP, P0, E, ZED, { vicko: false });
  K.rimsa(G, HP, E - 0.45, 0.45, 0.3, LEM);
  K.rimsa(G, HP, P0, 0.15, 0.08, LEM);
  const dvere = (A, B, o) => K.okna(G, A, B, { sirka: 1.4, rady: [[P0 + 0.1, P0 + 2.5]], oblouk: 'pul', sklo: SKLO, ram: LEM, ramS: 0.12, pricle: RAM, parapet: false, sviti: 0.3, ...o });
  dvere([SC, TH], [S1, TH], { pocet: 4, okraj: 1.3 });                // za verandou (V)
  dvere([-S1, TH], [-SC, TH], { pocet: 4, okraj: 1.3 });
  dvere([-SC, TS], [SC, TS], { pocet: 4, okraj: 1.6 });
  dvere([S1, TZ], [-S1, TZ], { pocet: 11, okraj: 1.6, sirka: 1.3, rady: [[P0 + 0.7, P0 + 2.6]], parapet: true });   // západ do parku (bez fotek)
  dvere([S1, TH], [S1, TZ], { pocet: 3, okraj: 1.8 });                // severní čelo (fotka 07)
  dvere([-S1, TZ], [-S1, TH], { pocet: 3, okraj: 1.8 });              // jižní čelo (fotka 08)
  // střecha: sedlo podél s se štíty na koncích + příčné křídlo uprostřed (štít k náměstí, k parku valba)
  const hw = (TZ - TH) / 2;
  K.sedlo(G, -S1, S1, TH, TZ, E, 2.2, STR, { presah: 0.35, stit: false, tasky: false });
  for (const [A, B] of [[[S1, TH], [S1, TZ]], [[-S1, TZ], [-S1, TH]]]) {
    K.stit(G, A, B, E, 2.2 - 0.05, ZED, 'troj', { tl: 0.3, od: -0.3, lem: LEM });
    K.okna(G, A, B, { pozice: [hw], pocet: 1, sirka: 0.9, rady: [[E + 0.35, E + 0.95]], oblouk: 'pul', sklo: SKLO, ram: LEM, ramS: 0.1, parapet: false });
  }
  K.sedlo(G, -SC, SC, TS, TZ, E, 2.5, STR, { osa: 't', valba: [0, 3.5], presah: 0.35, stit: false, tasky: false });
  K.stit(G, [-SC, TS], [SC, TS], E, 2.45, ZED, 'troj', { tl: 0.3, od: -0.3, lem: LEM });
  K.okna(G, [-SC, TS], [SC, TS], { pozice: [SC], pocet: 1, sirka: 1.1, rady: [[E + 0.4, E + 1.1]], oblouk: 'pul', sklo: SKLO, ram: LEM, ramS: 0.1, parapet: false });

  // ---------- litinová veranda ----------
  K.hranol(G, [[-S1, TV], [-SC, TV], [-SC, TC], [SC, TC], [SC, TV], [S1, TV], [S1, TH + 0.05], [-S1, TH + 0.05]], D, P0, SOKL);
  K.box(G, -S1, S1, TV - 0.02, TV + 0.25, P0 - 0.12, P0, K.sv(SOKL, 1.1));
  // obrys verandy (líc sloupů) po úsecích: [A, B, počet polí, schody v poli]
  const r = 0.35, cA = [-S1 + r, TV + r], cB = [-SC + r, TV + r], cC = [-SC + r, TC + r], cD = [SC - r, TC + r], cE = [SC - r, TV + r], cF = [S1 - r, TV + r];
  const cG = [S1 - r, TH - 0.2], cH = [-S1 + r, TH - 0.2];
  const USEKY = [[cH, cA, 2, -1], [cA, cB, 5, 0], [cB, cC, 1, -1], [cC, cD, 5, 2], [cD, cE, 1, -1], [cE, cF, 5, 4], [cF, cG, 2, -1]];
  const sloup = (s, t) => {
    K.valec(G, s, t, 0.11, P0 + 0.25, EV - 0.65, 8, LITINA);
    K.box(G.sub(s, t), -0.2, 0.2, -0.2, 0.2, P0, P0 + 0.25, LITINA2);
    K.box(G.sub(s, t), -0.24, 0.24, -0.24, 0.24, EV - 0.65, EV - 0.55, LITINA2);
    K.tram(G, [s, t, EV - 0.55], [s + 0.5, t, EV - 0.15], 0.06, 0.06, LITINA);    // ozdobné konzoly (náznak oblouků)
    K.tram(G, [s, t, EV - 0.55], [s - 0.5, t, EV - 0.15], 0.06, 0.06, LITINA);
  };
  const hotove = new Set();
  for (const [A, B, n, schody] of USEKY) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ang = Math.atan2(B[1] - A[1], B[0] - A[0]), H = G.sub(A[0], A[1], ang);
    for (let i = 0; i <= n; i++) {
      const [s, t] = [A[0] + (B[0] - A[0]) * i / n, A[1] + (B[1] - A[1]) * i / n], key = `${s.toFixed(1)},${t.toFixed(1)}`;
      if (!hotove.has(key)) { hotove.add(key); sloup(s, t); }
    }
    for (let i = 0; i < n; i++) {
      const u0 = L * i / n + 0.15, u1 = L * (i + 1) / n - 0.15;
      if (i === schody) {                                              // schody na náměstí
        K.schody(H.sub((u0 + u1) / 2, 0, Math.PI / 2), -1.5, -0.15, -(u1 - u0) / 2, (u1 - u0) / 2, -0.75, P0, 5, SOKL);
        continue;
      }
      K.balustrada(H, [u0, 0], [u1, 0], P0, 0.85, LITINA, { krok: 0.22, sokl: false });
    }
    // vlys (kladí) se zdobeným pásem
    K.box(H, -0.25, L + 0.25, -0.22, 0.22, EV - 0.55, EV, VLYS);
    K.box(H, -0.3, L + 0.3, -0.28, 0.28, EV - 0.1, EV + 0.05, LEM);
    for (let u = 0.25; u < L - 0.1; u += 0.5) K.box(H, u - 0.12, u + 0.12, 0.2, 0.25, EV - 0.45, EV - 0.15, LITINA2);
  }
  // střechy verandy: nízké světlé pásy na koncích, portiky se štíty (střed a konce)
  const awV = [0, 0, 0, 0];
  for (const [s0, s1] of [[-S1, -SC], [SC, S1]]) {
    K.quad('R', G, [s0, TV - 0.3, EV + 0.05], [s1, TV - 0.3, EV + 0.05], [s1, TH, EV + 0.45], [s0, TH, EV + 0.45], STRV, awV);
  }
  K.quad('R', G, [-SC, TC - 0.3, EV + 0.05], [SC, TC - 0.3, EV + 0.05], [SC, TS, EV + 0.6], [-SC, TS, EV + 0.6], STRV, awV);
  const portik = (s0, s1, t0, t1, v) => {
    K.sedlo(G, s0, s1, t0, t1, EV + 0.05, v, STRP, { osa: 't', presah: 0.25, stit: false, tasky: false });
    K.stit(G, [s0, t0], [s1, t0], EV + 0.05, v - 0.05, LITINA, 'troj', { tl: 0.2, od: -0.2, lem: LEM });
    K.okna(G, [s0, t0], [s1, t0], { pozice: [(s1 - s0) / 2], pocet: 1, sirka: (s1 - s0) * 0.35, rady: [[EV + 0.2, EV + 0.25 + v * 0.35]], oblouk: 'seg', sklo: VLYS, ram: null, parapet: false, sviti: 0, od: 0.05 });
  };
  portik(-3.2, 3.2, TC - 0.3, TS - 0.5, 1.25);
  portik(-S1 + 0.2, -S1 + 4.8, TV - 0.3, TH - 0.5, 0.95);
  portik(S1 - 4.8, S1 - 0.2, TV - 0.3, TH - 0.5, 0.95);
  // vrcholové ozdoby (akroterie) na štítech portiků
  for (const [s, t, h] of [[0, TC - 0.3, EV + 1.3], [-S1 + 2.5, TV - 0.3, EV + 1.0], [S1 - 2.5, TV - 0.3, EV + 1.0]]) K.box(G.sub(s, t), -0.12, 0.12, -0.12, 0.12, h, h + 0.45, LEM);
}
