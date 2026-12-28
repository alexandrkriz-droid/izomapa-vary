// I. P. Pavlova 74: oranžovohnědý dům o 5 osách, parter s výkladci a bílou markýzou, 3 patra se světlými okny, štukové kordony
// a parapetní pásy, pod okapem řada konzol, hnědočervená plechová mansarda se 4 vikýři s trojúhelníkovými stříškami,
// na severní straně křídlo do svahu. Podle fotek Commons 151 (dnešní barvy) a 083, ortofota a laseru (hřeben ~398,1 m n. m.).
// Rámec G: s podél ulice od severního rohu (73) k jižnímu (75), t do svahu, h nad ulicí před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = ([x, y]) => [x - OX, y - OY];
  const O = w([1333.7, 1471.3]), Q = w([1338.7, 1459.0]), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]), L = Math.hypot(Q[0] - O[0], Q[1] - O[1]);
  // výška ulice 1,5 m před průčelím; mapová ulice tu k severu stoupá, dům proto stojí mírně nad jejím nejnižším místem
  const Z = [w([1333.7, 1471.3]), w([1338.7, 1459.0])], ul = [0.05, 0.35, 0.65, 0.95].map((q) => K.vyska(Z[0][0] + (Z[1][0] - Z[0][0]) * q + Math.sin(ANG) * 1.5, Z[0][1] + (Z[1][1] - Z[0][1]) * q - Math.cos(ANG) * 1.5));
  const z = Math.min(...ul) + 0.15 * (Math.max(...ul) - Math.min(...ul)), zs = z - M.g, G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -2);
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), A = [0, 0], B = [L, 0];
  // boční hrany půdorysu nejsou přesně kolmé k ulici: poloha severní (sL) a jižní (sR) zdi v hloubce t
  const roh = (s) => P.reduce((m, q, i) => (Math.hypot(q[0] - s, q[1]) < Math.hypot(P[m][0] - s, P[m][1]) ? i : m), 0);
  const vA = P[(roh(0) + P.length - 1) % P.length], vB = P[(roh(L) + 1) % P.length], sL = (t) => vA[0] * Math.max(0, t) / vA[1], sR = (t) => L + (vB[0] - L) * Math.max(0, t) / vB[1];
  const ZED = '#cd8a55', TM = '#b87747', BILA = '#f0e8da', KAMEN = '#b59a7c', SOKL = '#8f8478', BOK = '#c9a987', SKLO = '#3b4552', PLECH = '#7a4336';
  const EP = 4.7, E = 18.3, EM = 21.4, H = 22.9, TR = 6.2, D = 12.0;  // kordon, okap, vršek mansardy, hřeben a jeho hloubka, hloubka hlavní střechy
  const RADY = [[5.7, 7.8], [10.0, 12.0], [14.1, 16.0]];
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, BOK, { vicko: PLECH });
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
  strecha([[-0.35, E], [1.0, EM], [TR, H], [D, EM], [D, E]], E, PLECH, PLECH);
  const zad = Math.max(...P.map((q) => q[1]));                       // severní křídlo do svahu
  K.sedlo(G, 0, 5.4, D - 5.8, zad, EM - 1.2, 1.5, PLECH, { osa: 't', presah: 0.05, stit: BOK, tasky: false }); K.box(G, 0, 5.4, D - 0.1, zad, E, EM - 1.2, BOK);
  for (const e of K.hrany(G, P)) {                                   // zadní stěny do svahu: okna jen nad terénem
    if (e.L < 2.5 || e.n[1] < 0.9) continue;
    const tz = K.vyskaF(G, (e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2 + 1.5), n = Math.max(1, Math.round(e.L / 3));
    K.okna(G, e.A, e.B, { pocet: n, sirka: 1.0, rady: RADY.filter(([h0]) => h0 > tz + 0.8), sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí
  const OSY = [0, 1, 2, 3, 4].map((i) => 1.45 + i * (L - 2.9) / 4);
  K.box(G, 0.02, L - 0.02, -0.06, 0.1, 0.5, EP, KAMEN); K.box(G, 0.02, L - 0.02, -0.06, 0.1, EP, E, ZED);
  K.okna(G, A, B, { pozice: [1.75, 5.0, 8.3, 11.5], pocet: 4, sirka: 2.3, rady: [[0.5, 3.0]], sklo: '#2c343e', ram: '#6b4a32', ramS: 0.12, parapet: false, sviti: 0.8, od: 0.1 });
  for (let i = 0; i < 4; i++) {                                      // bílé markýzy
    const u0 = 0.2 + i * (L - 0.4) / 4, u1 = u0 + (L - 0.4) / 4 - 0.1;
    K.quad('X', G, [u0, -1.7, 2.6], [u1, -1.7, 2.6], [u1, -0.1, 3.5], [u0, -0.1, 3.5], '#f1efe9'); K.box(G, u0, u1, -1.72, -1.68, 2.35, 2.6, '#e2ded5');
  }
  K.okna(G, A, B, { pozice: OSY, pocet: 5, sirka: 1.1, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.17, pricle: BILA, od: 0.1 });
  K.box(G, 0, L, -0.3, 0, EP, EP + 0.3, TM);
  for (const h of [8.7, 12.9]) { K.box(G, 0, L, -0.25, 0, h, h + 0.22, K.sv(ZED, 1.12)); K.box(G, 0, L, -0.1, 0, h + 0.22, h + 0.9, TM); }
  for (const u of OSY) for (const h of [8.15, 12.35]) K.box(G, u - 0.75, u + 0.75, -0.22, 0, h, h + 0.15, K.sv(ZED, 1.15));   // nadokenní římsy
  for (let i = 0; i < 20; i++) { const u = (i + 0.5) * L / 20; K.box(G, u - 0.13, u + 0.13, -0.4, 0, E - 1.15, E - 0.35, TM); }   // konzoly
  K.box(G, 0, L, -0.12, 0, E - 1.35, E - 1.15, K.sv(ZED, 1.1)); K.box(G, 0, L, -0.55, 0, E - 0.35, E, K.sv(ZED, 1.12));
  for (let i = 0; i < 4; i++) {                                      // vikýře s trojúhelníkovou stříškou
    const u = 2.1 + i * (L - 4.2) / 3;
    K.box(G, u - 0.75, u + 0.75, 0.1, 1.6, E, E + 2.2, '#c98f5c', { top: PLECH });
    K.okna(G, [u - 0.75, 0.1], [u + 0.75, 0.1], { pocet: 1, sirka: 0.95, rady: [[E + 0.45, E + 2.0]], sklo: SKLO, ram: BILA, ramS: 0.14, parapet: false });
    K.profil(G, [u - 1, 0.1], [u + 1, 0.1], [[0, E + 2.2], [2, E + 2.2], [1, E + 2.85]], 0.25, BILA, { od: -0.05 });
    K.sedlo(G, u - 0.9, u + 0.9, 0.1, 3.0, E + 2.2, 0.6, PLECH, { osa: 't', presah: 0, stit: false, tasky: false });
  }
  for (const [u, t] of [[4.6, 7.4], [L - 1.0, 9.6]]) K.box(G, u - 0.35, u + 0.35, t - 0.35, t + 0.35, H - 0.9, H + 1.3, '#8a8078', { top: '#4e4a45' });
}
