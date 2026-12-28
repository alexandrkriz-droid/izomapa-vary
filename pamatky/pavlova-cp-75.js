// I. P. Pavlova 75: úzký vysoký hladký dům, světle krémová fasáda o 4 osách, přízemí s hnědým kamenným obkladem a 4 oblouky
// (tři výkladce, vpravo vrata), 4 patra a tenké římsy, tmavě šedá střecha se 3 bílými vikýři (prostřední dvojitý), cihelné komíny,
// holý okrový jižní štít nad nižším čp. 2047, vzadu úzké křídlo do svahu. Podle fotek Commons 151, 097 a 098 a ortofota.
// Laser střechu nezachytil: okap ~396 a hřeben ~400 m n. m. jsou odhad z fotky 151 podle sousedního čp. 74.
// Rámec G: s podél ulice od severního rohu (74) k jižnímu (2047), t do svahu, h nad ulicí před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = ([x, y]) => [x - OX, y - OY];
  const O = w([1338.7, 1459.0]), Q = w([1342.9, 1450.3]), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]), L = Math.hypot(Q[0] - O[0], Q[1] - O[1]);
  // výška ulice 1,5 m před průčelím; mapová ulice tu k severu stoupá, dům proto stojí mírně nad jejím nejnižším místem
  const Z = [w([1338.7, 1459.0]), w([1342.9, 1450.3])], ul = [0.05, 0.35, 0.65, 0.95].map((q) => K.vyska(Z[0][0] + (Z[1][0] - Z[0][0]) * q + Math.sin(ANG) * 1.5, Z[0][1] + (Z[1][1] - Z[0][1]) * q - Math.cos(ANG) * 1.5));
  const z = Math.min(...ul) + 0 * (Math.max(...ul) - Math.min(...ul)), zs = z - M.g, G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -2);
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), A = [0, 0], B = [L, 0];
  // boční hrany půdorysu nejsou přesně kolmé k ulici: poloha severní (sL) a jižní (sR) zdi v hloubce t
  const roh = (s) => P.reduce((m, q, i) => (Math.hypot(q[0] - s, q[1]) < Math.hypot(P[m][0] - s, P[m][1]) ? i : m), 0);
  const vA = P[(roh(0) + P.length - 1) % P.length], vB = P[(roh(L) + 1) % P.length], sL = (t) => vA[0] * Math.max(0, t) / vA[1], sR = (t) => L + (vB[0] - L) * Math.max(0, t) / vB[1];
  const ZED = '#ece0b4', BILA = '#f4efdf', KAMEN = '#8d775f', SOKL = '#7d6b57', BOK = '#d6ab72', SKLO = '#3b4552', STRECHA = '#4b4e54';
  const EP = 4.4, E = 21.0, H = 25.0, TR = 5.6, D = 11.8;            // kordon, okap, hřeben a jeho hloubka, hloubka hlavního domu
  const RADY = [[5.3, 7.2], [9.2, 11.1], [13.1, 15.0], [17.3, 18.9]];
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E - 1.6, BOK, { vicko: STRECHA });
  K.hranol(G, [[0, 0], [L, 0], [sR(D), D], [sL(D), D]], E - 1.6, E - 0.1, BOK);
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
  strecha([[-0.4, E - 0.1], [TR, H], [D, E + 0.6], [D, E - 0.1]], E - 0.1, STRECHA, BOK, true);
  for (const e of K.hrany(G, P)) {                                   // zadní stěny do svahu: okna jen nad terénem
    if (e.L < 2.5 || e.n[1] < 0.9) continue;
    const tz = K.vyskaF(G, (e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2 + 1.5), n = Math.max(1, Math.round(e.L / 3));
    K.okna(G, e.A, e.B, { pocet: n, sirka: 1.0, rady: RADY.filter(([h0]) => h0 > tz + 0.8), sklo: SKLO, ram: null, parapet: false });
  }
  K.okna(G, [L, 0], [sR(D), D], { pozice: [5.0, 8.0], pocet: 2, sirka: 0.7, rady: [[E - 0.1, E + 1.3]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });   // okna jižního štítu

  // ===== průčelí
  const OSY = [1.35, 3.65, 6.0, 8.3].map((u) => u * L / 9.66);
  K.box(G, 0.02, L - 0.02, -0.06, 0.1, EP, E, ZED); K.box(G, 0.02, L - 0.02, -0.1, 0.1, 0.4, EP, KAMEN);
  K.okna(G, A, B, { pozice: OSY.slice(0, 3), pocet: 3, sirka: 1.45, rady: [[0.7, 2.3]], oblouk: 'pul', sklo: '#2c343e', ram: '#a5553f', ramS: 0.14, parapet: false, sviti: 0.8, od: 0.13 });
  K.dvere(G, A, B, OSY[3], 1.5, 2.3, { oblouk: 'pul', barva: '#3f3630', ram: '#6f5c49', ramS: 0.14, od: 0.13 });
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.05, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA, od: 0.08 });
  K.box(G, 0, L, -0.22, 0, EP, EP + 0.2, BILA); K.box(G, 0, L, -0.16, 0, 8.4, 8.55, BILA); K.box(G, 0, L, -0.22, 0, 16.2, 16.45, BILA);
  K.box(G, 0, L, -0.3, 0, E - 0.75, E - 0.5, BILA); K.box(G, 0, L, -0.55, 0, E - 0.35, E - 0.05, BILA);
  // tři bílé vikýře, prostřední dvojitý
  for (const [u, sir, n] of [[1.6, 1.3, 1], [L / 2, 2.4, 2], [L - 1.6, 1.3, 1]]) {
    K.box(G, u - sir / 2, u + sir / 2, 0.35, 2.9, E, E + 1.7, BILA, { top: STRECHA });
    K.okna(G, [u - sir / 2, 0.35], [u + sir / 2, 0.35], { pozice: n > 1 ? [0.65, sir - 0.65] : [sir / 2], pocet: n, sirka: 0.75, rady: [[E + 0.35, E + 1.5]], sklo: SKLO, ram: null, parapet: false });
    K.sedlo(G, u - sir / 2, u + sir / 2, 0.35, 3.0, E + 1.7, 0.6, STRECHA, { osa: 't', presah: 0.12, stit: BILA, tasky: false });
  }
  for (const [s, t, h] of [[0.5, 6.6, H + 1.2], [4.0, 6.6, H + 1.3], [0.5, 10.4, H - 0.2]]) K.box(G, s - 0.4, s + 0.4, t - 0.35, t + 0.35, E + 1.5, h, '#b9ab9b', { top: '#4e4a45' });
}
