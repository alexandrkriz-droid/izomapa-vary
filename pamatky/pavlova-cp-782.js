// I. P. Pavlova 782: bílý dům s bohatým štukem, nejvyšší v severní části řady. Bosované přízemí a 4 patra, uprostřed 6 os, po stranách
// mělké rizality se sdruženými okny (v nejvyšším patře trojice obloukových), balkony na konzolách ve 2. patře, nad rizality
// obloukové lasturové štíty s měděnou stříškou a tmavými komíny. Zelená měděná sedlová střecha, oba štíty nad sousedy holé.
// Podle fotek Commons 151, 083, 072 a 175, ortofota a laseru (hřeben ~402,2 m n. m.).
// Rámec G: s podél ulice od severního rohu (622) k jižnímu (73), t do svahu, h nad ulicí před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = ([x, y]) => [x - OX, y - OY];
  const O = w([1321.0, 1513.4]), Q = w([1326.8, 1496.0]), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]), L = Math.hypot(Q[0] - O[0], Q[1] - O[1]);
  // výška ulice 1,5 m před průčelím; mapová ulice tu k severu stoupá, dům proto stojí mírně nad jejím nejnižším místem
  const Z = [w([1321.0, 1513.4]), w([1326.8, 1496.0])], ul = [0.05, 0.35, 0.65, 0.95].map((q) => K.vyska(Z[0][0] + (Z[1][0] - Z[0][0]) * q + Math.sin(ANG) * 1.5, Z[0][1] + (Z[1][1] - Z[0][1]) * q - Math.cos(ANG) * 1.5));
  const z = Math.min(...ul) + 0.2 * (Math.max(...ul) - Math.min(...ul)), zs = z - M.g, G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -2);
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), A = [0, 0], B = [L, 0];
  // boční hrany půdorysu nejsou přesně kolmé k ulici: poloha severní (sL) a jižní (sR) zdi v hloubce t
  const roh = (s) => P.reduce((m, q, i) => (Math.hypot(q[0] - s, q[1]) < Math.hypot(P[m][0] - s, P[m][1]) ? i : m), 0);
  const vA = P[(roh(0) + P.length - 1) % P.length], vB = P[(roh(L) + 1) % P.length], sL = (t) => vA[0] * Math.max(0, t) / vA[1], sR = (t) => L + (vB[0] - L) * Math.max(0, t) / vB[1];
  const ZED = '#e6e3dc', BILA = '#f5f3ee', PRIZ = '#d8d4cb', SOKL = '#a09b93', BOK = '#cdc4b6', SKLO = '#3b4552', MED = '#7fa99a', ZAB = '#4a3633';
  const EP = 4.8, E = 22.9, H = 27.2, TR = 7.2, D = 13.4;           // kordon, hlavní římsa, hřeben a jeho hloubka, hloubka domu
  const RADY = [[5.9, 8.1], [10.2, 12.3], [14.4, 16.4], [18.3, 20.2]];
  K.hranol(G, P, DNO, 0.7, SOKL, { vicko: false });
  K.hranol(G, P, 0.7, E, BOK, { vicko: '#6b7a74' });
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
  strecha([[-0.4, E], [TR, H], [D, E + 0.6], [D, E]], E, MED, BOK);
  K.okna(G, [sL(D), D], [0, 0], { pozice: [D - 8.6], pocet: 1, sirka: 0.7, rady: [[E + 0.8, E + 2.2]], sklo: '#2c343e', ram: null, parapet: false });
  for (const e of K.hrany(G, P)) {                                   // zadní stěny do svahu: okna jen nad terénem
    if (e.L < 2.5 || e.n[1] < 0.9) continue;
    const tz = K.vyskaF(G, (e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2 + 1.5), n = Math.max(1, Math.round(e.L / 3));
    K.okna(G, e.A, e.B, { pocet: n, sirka: 1.0, rady: RADY.filter(([h0]) => h0 > tz + 0.8), sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí
  const RZ = 3.7, osy = [0, 1, 2, 3, 4, 5].map((i) => RZ + 1.0 + i * (L - 2 * RZ - 2.0) / 5), kr = [RZ / 2, L - RZ / 2];
  K.box(G, 0.02, L - 0.02, -0.06, 0.1, 0.7, E, ZED);
  for (const u of kr) K.box(G, u - RZ / 2, u + RZ / 2, -0.35, 0, 0.7, E, BILA);
  K.pasy(G, A, B, 0.7, EP, 0.6, PRIZ, { od: 0.08 });
  for (const u of kr) K.pasy(G, [u - RZ / 2, -0.35], [u + RZ / 2, -0.35], 0.7, EP, 0.6, PRIZ);
  const okna = (poz, rady, o = {}) => K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.16, pricle: BILA, od: 0.1, ...o });
  okna(osy.filter((u, i) => i !== 2), [[1.2, 3.5]], { oblouk: 'seg' });
  K.dvere(G, A, B, osy[2], 1.2, 3.5, { barva: '#4a3426', ram: BILA, ramS: 0.2, od: 0.1 });
  okna(osy, RADY);
  for (const u of kr) {
    const d = [u - 0.8, u + 0.8], R = { od: 0.39, ram: '#d9d5cc' };
    okna(d, [[1.2, 3.4]], { ...R, oblouk: 'seg' }); okna(d, [[5.9, 7.8]], { ...R, oblouk: 'pul' }); okna(d, RADY.slice(1, 3), R);
    okna([u - 1.05, u, u + 1.05], [[18.2, 19.8]], { ...R, sirka: 0.7, ramS: 0.12, oblouk: 'pul' });
    for (const q of [-1.65, 0, 1.65]) K.box(G, u + q - 0.13, u + q + 0.13, -0.47, -0.3, EP + 0.3, E - 0.8, ZED);
    // balkon ve 2. patře na konzolách
    K.box(G, u - 1.8, u + 1.8, -1.45, -0.3, 9.25, 9.45, BILA);
    for (const q of [-1.3, 1.3]) K.box(G, u + q - 0.2, u + q + 0.2, -1.15, -0.3, 8.55, 9.25, ZED);
    const zab = K.mix(ZAB, ZED, 0.3);
    K.box(G, u - 1.8, u + 1.8, -1.45, -1.4, 9.45, 10.35, zab); for (const q of [-1.78, 1.74]) K.box(G, u + q, u + q + 0.04, -1.42, -0.35, 9.45, 10.35, zab);
    // lasturový štít nad rizalitem, měděná stříška a komín
    const oblouk = (r, v) => Array.from({ length: 11 }, (_, i) => { const a = Math.PI * i / 10; return [u + Math.cos(a) * r, E + 0.7 + Math.sin(a) * v]; });
    K.profil(G, A, B, [[u - 1.75, E], [u + 1.75, E], [u + 1.75, E + 0.7], ...oblouk(1.35, 1.5), [u - 1.75, E + 0.7]], 0.4, BILA, { od: 0.05 });
    K.profil(G, A, B, oblouk(0.95, 1.05), 0.1, '#cfcabf', { od: 0.44 });
    const ob = oblouk(1.35, 1.5); for (let i = 0; i < 10; i++) K.quad('R', G, [ob[i][0], -0.05, ob[i][1]], [ob[i][0], 2.6, ob[i][1]], [ob[i + 1][0], 2.6, ob[i + 1][1]], [ob[i + 1][0], -0.05, ob[i + 1][1]], MED);
    for (const q of [-1.6, 1.6]) K.box(G, u + q - 0.17, u + q + 0.17, -0.45, 0, E + 0.7, E + 1.35, BILA);
    K.box(G, u - 0.1, u + 0.8, 1.6, 2.4, E + 0.5, E + 3.3, BILA, { top: '#3c3f42' }); K.box(G, u - 0.02, u + 0.72, 1.68, 2.32, E + 3.3, E + 3.9, '#3c3f42');
  }
  for (const [h, v] of [[EP, 0.35], [9.0, 0.2], [13.3, 0.22], [17.4, 0.25]]) { K.box(G, 0, L, -0.22, 0, h, h + v, BILA); for (const u of kr) K.box(G, u - RZ / 2, u + RZ / 2, -0.5, 0, h, h + v, BILA); }
  for (const u of osy) for (const h of [12.6, 8.4]) K.box(G, u - 0.7, u + 0.7, -0.25, 0, h, h + 0.15, BILA);
  K.box(G, 0, L, -0.5, 0, E - 0.5, E, BILA); for (const u of kr) K.box(G, u - RZ / 2 - 0.1, u + RZ / 2 + 0.1, -0.75, 0, E - 0.5, E, BILA);
  for (const [u, t] of [[7, 3.4], [11.5, 4.4]]) K.quad('X', G, ...[[u, t], [u + 0.9, t], [u + 0.9, t + 1.1], [u, t + 1.1]].map(([s, q]) => [s, q, E + (H - E) * (q + 0.4) / (TR + 0.4) + 0.08]), '#3a4450');   // střešní okna
}
