// I. P. Pavlova 622: jižní polovina žlutého domu, který má s čp. 754 jedno souměrné průčelí (oba soubory mají stejný kód, výšky
// i rozvržení, liší se jen rohem O a posunem DU). Okrově žlutá fasáda: krajní pole se sdruženými dvojokny, uprostřed 6 os se
// štukovými nadpražími, světlejší přízemí s mřížemi, 3 patra, římsa a nízké podkroví s řadou malých oken, vpředu zelená měděná
// střecha k ulici, vzadu nižší tmavá plochá část s komínky. Podle fotek Commons 071, 072, 094 a 175, ortofota a laseru
// (hřeben ~398,4, vzadu ~396 m n. m.). Rámec G: s podél ulice od severu k jihu, t do svahu, h nad ulicí (společná pro obě poloviny).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = ([x, y]) => [x - OX, y - OY];
  const O = w([1317.7, 1523.1]), Q = w([1321.0, 1513.4]), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]), L = Math.hypot(Q[0] - O[0], Q[1] - O[1]);
  // výška ulice 1,5 m před průčelím; mapová ulice tu k severu stoupá, dům proto stojí mírně nad jejím nejnižším místem
  const Z = [w([1314.2, 1533.2]), w([1321.0, 1513.4])], ul = [0.05, 0.35, 0.65, 0.95].map((q) => K.vyska(Z[0][0] + (Z[1][0] - Z[0][0]) * q + Math.sin(ANG) * 1.5, Z[0][1] + (Z[1][1] - Z[0][1]) * q - Math.cos(ANG) * 1.5));
  const z = Math.min(...ul) + 0.25 * (Math.max(...ul) - Math.min(...ul)), zs = z - M.g, G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -2);
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), A = [0, 0], B = [L, 0];
  // boční hrany půdorysu nejsou přesně kolmé k ulici: poloha severní (sL) a jižní (sR) zdi v hloubce t
  const roh = (s) => P.reduce((m, q, i) => (Math.hypot(q[0] - s, q[1]) < Math.hypot(P[m][0] - s, P[m][1]) ? i : m), 0);
  const vA = P[(roh(0) + P.length - 1) % P.length], vB = P[(roh(L) + 1) % P.length], sL = (t) => vA[0] * Math.max(0, t) / vA[1], sR = (t) => L + (vB[0] - L) * Math.max(0, t) / vB[1];
  const DU = 10.69, T = 20.94;                                      // začátek této poloviny a délka celého průčelí
  const ZED = '#d0a95c', PRIZ = '#e6d08e', BILA = '#ece4cf', SOKL = '#a19c94', SKLO = '#3b4552', MED = '#7fa99a', PLOCHA = '#5c5a58';
  const EP = 4.7, E = 19.2, EA = 20.5, H = 23.4, TR = 6.6;          // kordon, hlavní římsa, okap podkroví, hřeben a jeho hloubka
  const RADY = [[5.7, 7.9], [10.1, 12.1], [14.3, 16.3]];
  K.hranol(G, P, DNO, 0.6, SOKL, { vicko: false });
  K.hranol(G, P, 0.6, EA, ZED, { vicko: PLOCHA });
  // střecha s profilem [[t, h], …] mezi bočními hranami půdorysu, boky zazděné od výšky hb
  const strecha = (prof, hb, barva, stit, tasky = false) => {
    const hs = prof.map((q) => q[1]), aw = tasky ? [1, G.P(0, 0, Math.max(...hs))[1], G.P(0, 0, Math.min(...hs))[1], 0] : undefined;
    for (let i = 0; i + 1 < prof.length; i++) {
      const [t0, h0] = prof[i], [t1, h1] = prof[i + 1];
      K.quad('R', G, [sL(t0), t0, h0], [sR(t0), t0, h0], [sR(t1), t1, h1], [sL(t1), t1, h1], barva, aw);
      K.quad('X', G, [sR(t0), t0, hb], [sR(t1), t1, hb], [sR(t1), t1, h1], [sR(t0), t0, h0], stit);
      K.quad('X', G, [sL(t1), t1, hb], [sL(t0), t0, hb], [sL(t0), t0, h0], [sL(t1), t1, h1], stit);
    }
  };
  strecha([[-0.5, EA - 0.1], [TR, H], [TR + 0.3, EA + 0.6], [TR + 0.3, EA]], EA - 0.1, MED, ZED);
  for (const e of K.hrany(G, P)) {                                   // zadní stěny do svahu: okna jen nad terénem
    if (e.L < 2.5 || e.n[1] < 0.9) continue;
    const tz = K.vyskaF(G, (e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2 + 1.5), n = Math.max(1, Math.round(e.L / 3));
    K.okna(G, e.A, e.B, { pocet: n, sirka: 1.0, rady: RADY.filter(([h0]) => h0 > tz + 0.8), sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí: pozice ve společné souřadnici celého domu, kreslí se jen osy této poloviny
  const moje = (us) => us.map((u) => u - DU).filter((u) => u > 0.2 && u < L - 0.2);
  const KRAJ = moje([1.35, 2.85, T - 2.85, T - 1.35]), STRED = moje([-5.15, -3.09, -1.03, 1.03, 3.09, 5.15].map((d) => T / 2 + d));
  K.box(G, 0, L, -0.05, 0.05, 0.6, EP, PRIZ);
  const okna = (poz, rady, o = {}) => K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.17, pricle: BILA, od: 0.07, ...o });
  const vchod = T / 2 - 3.09 - DU, vP = vchod > 0;
  okna(KRAJ, [[1.2, 3.6]]); okna(STRED.filter((u) => !vP || Math.abs(u - vchod) > 0.1), [[1.2, 3.6]]);
  if (vP) K.dvere(G, A, B, vchod, 1.15, 3.6, { barva: '#6a3a30', ram: BILA, ramS: 0.17, od: 0.07 });
  okna(KRAJ, RADY); okna(STRED, RADY);
  for (const u of STRED) for (const h of [8.35, 12.5]) {            // štuková nadpraží nad 1. a 2. patrem
    K.box(G, u - 0.75, u + 0.75, -0.22, 0, h, h + 0.16, BILA);
    K.profil(G, A, B, [[u - 0.6, h + 0.16], [u + 0.6, h + 0.16], [u, h + 0.55]], 0.14, BILA, { od: 0 });
  }
  for (const u of moje([-4.12, -2.06, 0, 2.06, 4.12].map((d) => T / 2 + d))) K.box(G, u - 0.26, u + 0.26, -0.1, 0, 17.0, 17.6, BILA);   // terče pod římsou
  K.box(G, 0, L, -0.3, 0, EP, EP + 0.3, BILA);
  K.box(G, 0, L, -0.12, 0, E - 1.0, E - 0.85, BILA);
  K.box(G, 0, L, -0.55, 0, E - 0.45, E, BILA);
  K.box(G, 0, L, -0.6, 0, E, E + 0.08, '#4a4d4e');
  const n = 5; for (let i = 0; i < n; i++) okna([(i + 0.5) * L / n], [[E + 0.25, E + 0.95]], { sirka: 1.15, ramS: 0.1, pricle: null, parapet: false });   // okénka podkroví
  for (const u of moje([4.2, T - 4.2])) K.box(G, u - 0.07, u + 0.07, -0.18, 0, EP, E, '#4a4642');   // okapové svody
  for (const [u, t] of [[2.6, 8.2], [7.4, 9.0]]) K.box(G, u - 0.25, u + 0.25, t - 0.25, t + 0.25, EA, EA + 2.0, '#8a4a3a', { top: '#4e4a45' });
}
