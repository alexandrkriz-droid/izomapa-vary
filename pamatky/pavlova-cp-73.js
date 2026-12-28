// I. P. Pavlova 73, hotel Malta: béžová fasáda o 11 osách (4 + 3 + 4), střední pole tmavší s balkonky v 1. a 3. patře a velkým
// obloukovým vikýřem, přízemí se vchodem a stříškou, 3 patra, šedomodrá plechová mansarda se 4 obloukovými vikýři po dvou oknech,
// nad ní téměř plochá střecha. Podle fotek Commons 151 (dnešní barvy), 004 a 083 (tvar), ortofota a laseru (396,7–398,8 m n. m.).
// Rámec G: s podél ulice od severního rohu (782) k jižnímu (74), t do svahu, h nad ulicí před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = ([x, y]) => [x - OX, y - OY];
  const O = w([1326.8, 1496.0]), Q = w([1333.7, 1471.3]), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]), L = Math.hypot(Q[0] - O[0], Q[1] - O[1]);
  // výška ulice 1,5 m před průčelím; mapová ulice tu k severu stoupá, dům proto stojí mírně nad jejím nejnižším místem
  const Z = [w([1326.8, 1496.0]), w([1333.7, 1471.3])], ul = [0.05, 0.35, 0.65, 0.95].map((q) => K.vyska(Z[0][0] + (Z[1][0] - Z[0][0]) * q + Math.sin(ANG) * 1.5, Z[0][1] + (Z[1][1] - Z[0][1]) * q - Math.cos(ANG) * 1.5));
  const z = Math.min(...ul) + 0.15 * (Math.max(...ul) - Math.min(...ul)), zs = z - M.g, G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -2);
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), A = [0, 0], B = [L, 0];
  // boční hrany půdorysu nejsou přesně kolmé k ulici: poloha severní (sL) a jižní (sR) zdi v hloubce t
  const roh = (s) => P.reduce((m, q, i) => (Math.hypot(q[0] - s, q[1]) < Math.hypot(P[m][0] - s, P[m][1]) ? i : m), 0);
  const vA = P[(roh(0) + P.length - 1) % P.length], vB = P[(roh(L) + 1) % P.length], sL = (t) => vA[0] * Math.max(0, t) / vA[1], sR = (t) => L + (vB[0] - L) * Math.max(0, t) / vB[1];
  const ZED = '#e6dbb8', STR = '#d9b78f', BILA = '#f0ead8', SOKL = '#a49b8a', BOK = '#d5c8a8', SKLO = '#3b4552', PLECH = '#6d7885', ZAB = '#3b3d40';
  const EP = 4.7, E = 18.1, EM = 21.4, H = 23.2, TR = 7.5, D = 12.5;  // kordon, okap, vršek mansardy, hřeben a jeho hloubka, hloubka hlavní střechy
  const RADY = [[5.7, 7.8], [9.9, 11.9], [14.0, 16.0]];
  K.hranol(G, P, DNO, 0.6, SOKL, { vicko: false });
  K.hranol(G, P, 0.6, E, BOK, { vicko: '#7a828a' });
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
  strecha([[-0.35, E], [1.1, EM], [TR, H], [D, EM + 0.2], [D, E]], E, PLECH, PLECH);
  for (const e of K.hrany(G, P)) {                                   // zadní stěny do svahu: okna jen nad terénem
    if (e.L < 2.5 || e.n[1] < 0.9) continue;
    const tz = K.vyskaF(G, (e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2 + 1.5), n = Math.max(1, Math.round(e.L / 3));
    K.okna(G, e.A, e.B, { pocet: n, sirka: 1.0, rady: RADY.filter(([h0]) => h0 > tz + 0.8), sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí
  const U0 = 9.3, U1 = 15.6, LEVE = [1.1, 3.35, 5.6, 7.85], PRAVE = [17.0, 19.35, 21.7, 24.2], STRED = [10.6, 12.45, 14.3], VSE = [...LEVE, ...STRED, ...PRAVE];
  K.box(G, 0.02, L - 0.02, -0.06, 0.1, 0.6, E, ZED);
  K.box(G, U0, U1, -0.22, 0, 0.6, E, STR);
  const okna = (poz, rady, o = {}) => K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.12, pricle: BILA, od: 0.1, ...o });
  okna([...LEVE, ...PRAVE], [[1.2, 3.5], ...RADY]); okna(STRED, RADY, { od: 0.26 }); okna([STRED[0], STRED[2]], [[1.2, 3.5]], { od: 0.26 });
  K.dvere(G, A, B, STRED[1], 1.5, 3.3, { barva: '#4a3426', ram: BILA, ramS: 0.15, od: 0.26 });
  K.pasy(G, A, B, EP + 0.4, E - 0.8, 0.95, K.sv(ZED, 0.95), { od: 0.07 });
  K.box(G, 0, L, -0.25, 0, EP, EP + 0.25, BILA); for (const h of [9.0, 13.1]) K.box(G, 0, L, -0.26, 0, h, h + 0.18, BILA);
  for (const [h, x] of [[EP + 0.25, 0.3], [13.3, 0]]) {              // balkonky středního pole (dolní je zároveň stříška vchodu)
    K.box(G, U0 + 0.3 - x, U1 - 0.3 + x, -1.2, 0, h, h + 0.18, BILA);
    const zab = K.mix(ZAB, STR, 0.4);
    K.box(G, U0 + 0.3 - x, U1 - 0.3 + x, -1.2, -1.15, h + 0.18, h + 1.1, zab); for (const u of [U0 + 0.3 - x, U1 - 0.35 + x]) K.box(G, u, u + 0.05, -1.17, -0.2, h + 0.18, h + 1.1, zab);
    if (x) for (const u of [U0 + 1.4, U1 - 1.4]) K.box(G, u - 0.15, u + 0.15, -0.9, 0, h - 0.7, h, STR);
  }
  K.box(G, 0, L, -0.45, 0, E - 0.35, E, BILA);
  // ===== vikýře v mansardě: oblouková stříška, čelo mírně za okapem
  const vikyr = (u, sir, h, v, t0, t1, celo, poz, okS) => {
    const m = 8, ob = Array.from({ length: m + 1 }, (_, i) => { const a = Math.PI * i / m; return [u + Math.cos(a) * sir / 2, E + h + Math.sin(a) * v]; });
    K.box(G, u - sir / 2, u + sir / 2, t0, t1, E, E + h, PLECH);
    K.profil(G, [0, t0], [L, t0], [[u - sir / 2, E], [u + sir / 2, E], ...ob], 0.12, PLECH, { od: 0 });
    K.profil(G, [0, t0], [L, t0], [[u - sir / 2 + 0.25, E + 0.1], [u + sir / 2 - 0.25, E + 0.1], ...ob.map(([a, b]) => [u + (a - u) * (1 - 0.5 / sir), b - 0.25])], 0.08, celo, { od: 0.12 });
    for (let i = 0; i < m; i++) K.quad('R', G, [ob[i][0], t0 - 0.25, ob[i][1]], [ob[i][0], t1, ob[i][1]], [ob[i + 1][0], t1, ob[i + 1][1]], [ob[i + 1][0], t0 - 0.25, ob[i + 1][1]], PLECH);
    okna(poz, [[E + 0.55, E + 2.05]], { sirka: okS, ramS: 0.1, parapet: false, od: 0.24 - t0 });
  };
  for (const u of [2.3, 6.8, 18.2, 22.9]) vikyr(u, 3.3, 2.3, 0.7, 0.15, 3.2, STR, [u - 0.7, u + 0.7], 0.85);
  vikyr((U0 + U1) / 2, U1 - U0, 2.7, 1.5, -0.15, 5.5, STR, STRED, 0.95);
  for (const [u, t] of [[7.5, 8.2], [17.5, 8.6]]) K.box(G, u - 0.35, u + 0.35, t - 0.35, t + 0.35, H - 0.6, H + 1.2, '#b8b2a8', { top: '#4e4a45' });
}
