// I. P. Pavlova 512: secesní nájemní dům, severní konec východní řady (komisařství čp. 1381 vedle je od 2020 zbořené).
// Šedofialová fasáda o 6 osách s bílými šambránami, pásy a kordony, přízemí s velkými okny a vchodem, 3 patra, nad římsou tři
// štukové štíty (střední s volutami a obloukem, krajní dvojokenní), zelená měděná střecha, vzadu nižší plochý trakt.
// Podle fotek Commons 071, 072 a 105, ortofota a laseru (hřeben ~398 m n. m.). Severní stěna je odhad (hladká omítka).
// Rámec G: s podél ulice od severního rohu k jižnímu (754), t do svahu, h nad ulicí před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = ([x, y]) => [x - OX, y - OY];
  const O = w([1306.3, 1546.8]), Q = w([1314.2, 1533.2]), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]), L = Math.hypot(Q[0] - O[0], Q[1] - O[1]);
  // výška ulice 1,5 m před průčelím; mapová ulice tu k severu stoupá, dům proto stojí mírně nad jejím nejnižším místem
  const Z = [w([1306.3, 1546.8]), w([1314.2, 1533.2])], ul = [0.05, 0.35, 0.65, 0.95].map((q) => K.vyska(Z[0][0] + (Z[1][0] - Z[0][0]) * q + Math.sin(ANG) * 1.5, Z[0][1] + (Z[1][1] - Z[0][1]) * q - Math.cos(ANG) * 1.5));
  const z = Math.min(...ul) + 0 * (Math.max(...ul) - Math.min(...ul)), zs = z - M.g, G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -2);
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), A = [0, 0], B = [L, 0];
  // boční hrany půdorysu nejsou přesně kolmé k ulici: poloha severní (sL) a jižní (sR) zdi v hloubce t
  const roh = (s) => P.reduce((m, q, i) => (Math.hypot(q[0] - s, q[1]) < Math.hypot(P[m][0] - s, P[m][1]) ? i : m), 0);
  const vA = P[(roh(0) + P.length - 1) % P.length], vB = P[(roh(L) + 1) % P.length], sL = (t) => vA[0] * Math.max(0, t) / vA[1], sR = (t) => L + (vB[0] - L) * Math.max(0, t) / vB[1];
  const ZED = '#b9b8c4', BILA = '#ece9e4', STUK = '#d6d2cb', SOKL = '#94929a', BOK = '#bdb8b4', SKLO = '#3b4552', MED = '#7fa99a', PLOCHA = '#55575a';
  const EP = 4.5, E = 17.4, H = 22.0, TR = 5.4, D = 7.6;            // kordon nad přízemím, římsa, hřeben a jeho hloubka, hloubka hlavní střechy
  const RADY = [[5.6, 7.6], [9.6, 11.6], [13.6, 15.4]];
  K.hranol(G, P, DNO, 0.6, SOKL, { vicko: false });
  K.hranol(G, P, 0.6, E, BOK, { vicko: PLOCHA });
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
  strecha([[-0.35, E], [TR, H], [D, H - 1.9], [D, E]], E, MED, BOK);
  for (const e of K.hrany(G, P)) {                                   // zadní stěny do svahu: okna jen nad terénem
    if (e.L < 2.5 || e.n[1] < 0.9) continue;
    const tz = K.vyskaF(G, (e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2 + 1.5), n = Math.max(1, Math.round(e.L / 3));
    K.okna(G, e.A, e.B, { pocet: n, sirka: 1.0, rady: RADY.filter(([h0]) => h0 > tz + 0.8), sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí
  K.box(G, 0.02, L - 0.02, -0.06, 0.1, 0.6, E, ZED);
  const OSY = [1.55, 4.1, 6.65, 9.1, 11.65, 14.2].map((u) => u * L / 15.75);
  K.okna(G, A, B, { pozice: [OSY[0], OSY[1], OSY[4], OSY[5]], pocet: 4, sirka: 1.75, rady: [[1.0, 3.6]], sklo: SKLO, ram: BILA, ramS: 0.2, pricle: BILA, od: 0.1, sviti: 0.4 });
  K.dvere(G, A, B, (OSY[2] + OSY[3]) / 2, 1.3, 3.5, { barva: '#4b4340', ram: BILA, ramS: 0.2, od: 0.1 });
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 1.05, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.2, pricle: BILA, od: 0.1 });
  for (const [h0, v] of [[EP, 0.35], [8.75, 0.2], [12.75, 0.25]]) K.box(G, 0, L, -0.25, 0, h0, h0 + v, STUK);
  for (const h of [2.2, 6.4, 10.4, 14.3]) for (let i = 0; i <= 6; i++) {   // bílé pásy mezi okny
    const u0 = i ? OSY[i - 1] + 0.75 : 0.1, u1 = i < 6 ? OSY[i] - 0.75 : L - 0.1;
    if (h > 3 && u1 - u0 > 0.3) K.box(G, u0, u1, -0.09, 0, h, h + 0.32, BILA);
  }
  for (const u of [OSY[0], OSY[1], OSY[4], OSY[5]]) for (let i = 0; i < 5; i++) K.box(G, u - 0.6 + i * 0.27, u - 0.48 + i * 0.27, -0.16, 0, 8.95, 9.4, BILA);   // balustrádové výplně
  for (const u of [OSY[2], OSY[3]]) K.box(G, u - 0.5, u + 0.5, -0.14, 0, 12.1, 12.55, STUK);   // festony
  for (const u of [0.3, 5.35, 10.4, L - 0.3]) K.box(G, u - 0.18, u + 0.18, -0.25, 0, E - 1.5, E - 0.35, STUK);   // konzoly
  K.box(G, 0, L, -0.45, 0, E - 0.35, E, BILA);
  K.box(G, 0, L, -0.5, 0, E, E + 0.1, '#4a5450');
  // ===== tři štíty nad římsou
  const c = L / 2, st = [[-2.7, 0], [2.7, 0], [2.7, 2.0], [2.2, 2.1], [1.9, 2.6], [1.3, 3.0], [0.95, 3.3], [0.95, 4.2], [0.6, 4.65], [0, 4.85], [-0.6, 4.65], [-0.95, 4.2], [-0.95, 3.3], [-1.3, 3.0], [-1.9, 2.6], [-2.2, 2.1], [-2.7, 2.0]];
  const prof = st.map(([u, h]) => [c + u, E + h]);
  K.profil(G, A, B, prof, 0.45, STUK, { od: -0.35 });
  K.lem(G, A, B, prof.slice(2), BILA, 0.12, 0.6, -0.4);
  K.okna(G, A, B, { pozice: [c - 0.85, c + 0.85], pocet: 2, sirka: 0.85, rady: [[E + 0.3, E + 1.8]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, od: 0.13 });
  K.box(G, c - 0.55, c + 0.55, -0.16, 0, E + 3.4, E + 4.2, '#cbbf9f');
  K.sedlo(G, c - 2.6, c + 2.6, 0.3, 3.6, E + 0.6, 1.7, MED, { osa: 't', presah: 0, stit: false, tasky: false });
  for (const u of [2.0, L - 2.0]) {
    K.box(G, u - 1.35, u + 1.35, 0.1, 3.0, E, E + 2.4, STUK, { top: MED });
    K.okna(G, A, B, { pozice: [u - 0.6, u + 0.6], pocet: 2, sirka: 0.8, rady: [[E + 0.3, E + 1.75]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, od: -0.05 });
    K.profil(G, A, B, [[u - 1.35, E + 2.1], [u + 1.35, E + 2.1], [u + 1.3, E + 2.6], [u + 0.6, E + 2.75], [u, E + 3.1], [u - 0.6, E + 2.75], [u - 1.3, E + 2.6]], 0.3, BILA, { od: -0.15 });
    for (const q of [-1.3, 1.3]) K.box(G, u + q - 0.18, u + q + 0.18, -0.1, 0.3, E, E + 2.95, BILA);
  }
  K.box(G, 6.0, 6.7, TR + 0.4, TR + 1.1, H - 1.5, H + 0.9, '#8f6a58', { top: '#4e4a45' });
}
