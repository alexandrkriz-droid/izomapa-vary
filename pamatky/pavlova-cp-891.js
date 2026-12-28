// Městská knihovna, I. P. Pavlova 891: severní čelo bloku u křižovatky. Okrově žlutý neorenesanční dům: v přízemí segmentové
// výkladce v bosovaném pásu, 1. patro s obloukovými okny a frontony, 2. patro s pravoúhlými okny a rámovanými poli,
// zubořezová římsa, strmá mansarda s šedou šupinovou krytinou a vikýři, nahoře mírná valba z červeného plechu. Na SZ čele
// mezi okny 1. patra socha Karla IV. na konzole. Podle fotek 166, 176, 173, 094, 106, 191, 194, orta a laseru (hřeben ~393,8 m n. m.).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  // půdorys proti směru hodin: JZ strana (Karla IV.), JV u souseda 635, SV (I. P. Pavlova), zkosený S roh, SZ čelo se sochou
  const V = [w(1269.09, 1539.68), w(1285.46, 1521.94), w(1298.16, 1530.39), w(1283.97, 1543.8), w(1276.42, 1546.54)];
  const zu = Math.min(K.vyska(...w(1268, 1538.6)), K.vyska(...w(1276, 1530.2)), K.vyska(...w(1283.6, 1522.0)));
  const zs = Math.max(zu, K.vyska(...w(1268, 1538.6)) - 0.9);         // chodník klesá k JV, úroveň podle SZ poloviny
  const G = K.ramec(V[0][0], V[0][1], zs, Math.atan2(V[1][1] - V[0][1], V[1][0] - V[0][0]));
  const P = V.map(([x, y]) => G.st(x, y)), DNO = Math.min(M.b - zs, zu - zs - 0.8);
  const ZED = '#ddb768', LEM = '#eedfb4', PRIZ = '#e2c27c', SOKL = '#a29070', SKLO = '#3a4551', SKLO2 = '#2b343d', BILA = '#f1ecdd';
  const SUPINY = '#7b7a74', CERV = '#ab5248', CTM = '#8f4239', KAMEN = '#77706a', STIT = '#d9d4c8';
  const E = 13.1, HM = 16.5, HR = 18.3;

  K.hranol(G, P, DNO, E, ZED, { vicko: SUPINY });

  // ===== fasáda jedné strany: osy oken, os = osy výkladců, k = kvádrovaná nároží [vlevo, vpravo]
  const fasada = (A, B, osy, osyV, sv, narozi, dvere) => {
    const len = Math.hypot(B[0] - A[0], B[1] - A[1]), H = G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));
    const pas = (h0, h1, p, c = LEM) => K.box(H, 0, len, -p, 0.02, h0, h1, c);
    const ok = (poz, sir, rady, o = {}) => poz.length && K.okna(H, [0, 0], [len, 0], { pozice: poz, pocet: poz.length, sirka: sir, rady, sklo: SKLO, ram: LEM, ramS: 0.2, pricle: BILA, parapet: false, ...o });
    pas(DNO, 0.45, 0.14, SOKL);
    pas(0.45, 4.35, 0.06, PRIZ); K.pasy(H, [0, -0.06], [len, -0.06], 0.45, 4.35, 0.6, K.sv(PRIZ, 0.88));
    pas(4.45, 4.7, 0.16); pas(4.7, 5.0, 0.36);                       // kordon se zubořezem
    for (let u = 0.3; u < len; u += 0.6) K.box(H, u - 0.13, u + 0.13, -0.26, 0, 4.5, 4.72, LEM);
    pas(5.35, 5.5, 0.1); pas(8.7, 8.85, 0.12); pas(9.15, 9.3, 0.08);
    pas(12.1, 12.25, 0.12); pas(12.25, 12.6, 0.2); pas(12.75, E, 0.62); pas(E - 0.04, E + 0.12, 0.7, CTM);   // hlavní římsa s červeným okapem
    for (let u = 0.35; u < len; u += 0.7) K.box(H, u - 0.16, u + 0.16, -0.48, 0, 12.4, 12.76, LEM);
    // výkladce: široké segmentové otvory s klenbou z kvádrů
    ok(osyV, sv, [[0.5, 2.75]], { oblouk: 'seg', sklo: SKLO2, ram: null, pricle: undefined, od: 0.1, sviti: 0.8 });
    for (const u of osyV) {
      const n = 7, r = (i, d) => { const t = i / n; return [u - sv / 2 - d + (sv + 2 * d) * t, 2.75 + d * 0.6 + Math.sin(Math.PI * t) * sv * 0.22]; };
      for (let i = 0; i < n; i++) K.quad('X', H, [r(i, 0)[0], -0.16, r(i, 0)[1]], [r(i + 1, 0)[0], -0.16, r(i + 1, 0)[1]], [r(i + 1, 0.42)[0], -0.16, r(i + 1, 0.42)[1] + 0.25], [r(i, 0.42)[0], -0.16, r(i, 0.42)[1] + 0.25], i % 2 ? LEM : K.sv(LEM, 0.93));
      for (const x of [-sv / 6, sv / 6]) K.box(H, u + x - 0.05, u + x + 0.05, -0.15, -0.09, 0.5, 2.6, '#6d5a45');
      K.box(H, u - sv / 2, u + sv / 2, -0.15, -0.09, 2.3, 2.42, '#6d5a45');
    }
    if (dvere != null) K.box(H, dvere - 0.95, dvere + 0.95, -1.0, 0, DNO, 0.4, KAMEN);
    // 1. patro: obloukové okno v šambráně, nad ním segmentový fronton na konzolách
    ok(osy, 1.15, [[5.75, 7.35]], { oblouk: 'pul' });
    for (const u of osy) {
      K.box(H, u - 0.95, u + 0.95, -0.22, 0, 5.5, 5.68, LEM);
      K.profil(H, [u - 1.05, 0], [u + 1.05, 0], [[0, 8.2], [2.1, 8.2], [2.1, 8.38], [1.6, 8.75], [1.05, 8.88], [0.5, 8.75], [0, 8.38]], 0.3, LEM);
      for (const x of [-0.85, 0.85]) K.box(H, u + x - 0.1, u + x + 0.1, -0.2, 0, 7.75, 8.2, LEM);
      K.box(H, u - 0.55, u + 0.55, -0.12, 0, 9.35, 9.62, LEM);        // girlanda pod oknem 2. patra
    }
    // 2. patro
    ok(osy, 1.15, [[9.75, 11.75]]);
    for (const u of osy) K.box(H, u - 0.8, u + 0.8, -0.2, 0, 9.55, 9.7, LEM);
    const kraje = [0, ...osy, len];
    for (let i = 0; i + 1 < kraje.length; i++) {                       // rámovaná pole mezi okny
      const a = kraje[i] + (i ? 1.0 : narozi[0] ? 1.0 : 0.4), b = kraje[i + 1] - (i + 2 < kraje.length ? 1.0 : narozi[1] ? 1.0 : 0.4);
      if (b - a < 0.5) continue;
      K.box(H, a, b, -0.05, 0, 9.85, 11.75, LEM); K.box(H, a + 0.09, b - 0.09, -0.07, 0, 9.94, 11.66, K.sv(ZED, 1.03));
    }
    // bosovaná nároží
    for (const [q, u] of [[narozi[0], 0.4], [narozi[1], len - 0.4]]) if (q) {
      for (let h = 0.45, i = 0; h < 4.3; h += 0.62, i++) K.box(H, u - (i % 2 ? 0.42 : 0.3), u + (i % 2 ? 0.42 : 0.3), -0.2, 0, h, h + 0.52, LEM);
      K.pilastry(H, [0, 0], [len, 0], [u], 0.65, 0.14, 5.0, 12.1, LEM);
    }
    return H;
  };
  const osy = (len, n, kr) => Array.from({ length: n }, (_, i) => (n > 1 ? kr + (len - 2 * kr) * i / (n - 1) : len / 2));
  const del = (i) => { const a = P[i], b = P[(i + 1) % 5]; return Math.hypot(b[0] - a[0], b[1] - a[1]); };
  const O = [osy(del(0), 8, 1.9), [], osy(del(2), 6, 1.75), osy(del(3), 2, 2.2), osy(del(4), 2, 2.75)];
  { // JZ strana do ulice Karla IV. (fotky 191 a 194): v přízemí nad soklem řada užších obloukových oken v ose horních pater
    const H = fasada(P[0], P[1], O[0], [], 0, [1, 0]), len = del(0);
    K.box(H, 0, len, -0.16, 0.02, DNO, 1.05, SOKL); K.box(H, 0, len, -0.26, 0, 1.05, 1.18, LEM);
    K.okna(H, [0, 0], [len, 0], { pozice: O[0], pocet: O[0].length, sirka: 1.25, rady: [[1.25, 3.05]], oblouk: 'pul', sklo: SKLO2, ram: LEM, ramS: 0.2, parapet: false, od: 0.1, sviti: 0.3 });
    for (const u of O[0]) for (const x of [-0.82, 0.82]) K.box(H, u + x - 0.12, u + x + 0.12, -0.2, 0, 2.9, 3.12, LEM); }
  fasada(P[2], P[3], O[2], [2.7, 7.4, 12.1, 16.8], 2.5, [0, 1]);
  fasada(P[3], P[4], O[3], [del(3) / 2], 2.6, [1, 1]);
  const C = fasada(P[4], P[0], O[4], O[4], 2.7, [1, 1], O[4][1]);

  // ===== Karel IV. na konzole mezi okny 1. patra SZ čela
  { const u = del(4) / 2, S = C.sub(u, -0.5, 0);
    K.rotace(S, 0, 0.1, 4.95, [[0.05, 0], [0.22, 0.25], [0.3, 0.6], [0.5, 0.95], [0.55, 1.12]], 8, KAMEN, { buf: 'X' });
    K.box(S, -0.55, 0.55, -0.42, 0.5, 6.05, 6.2, KAMEN);
    K.socha(S, 0, 0, 6.2, 2.05, '#6b645e', { ruka: true });
    K.jehlan(S, 0, 0, 0.42, 0.24, 6.2, 7.6, 7, '#6b645e', { buf: 'X' });                    // plášť
    K.jehlan(S, 0, 0, 0.13, 0.19, 8.18, 8.36, 6, '#5d5650', { buf: 'X' });                 // koruna
    K.box(S, -0.5, -0.42, -0.16, -0.08, 6.3, 7.75, '#5d5650'); }                           // žezlo / meč

  // ===== mansarda: horní hrana odsazená dovnitř (u souseda 635 kolmá)
  const od = [1.25, 0, 1.25, 1.25, 1.25], prus = (d) => P.map((_, i) => {
    const pr = (k) => { const a = P[k], b = P[(k + 1) % 5], l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dy = (b[1] - a[1]) / l; return [a[0] - dy * d[k], a[1] + dx * d[k], dx, dy]; };
    const [x1, y1, a1, b1] = pr((i + 4) % 5), [x2, y2, a2, b2] = pr(i), q = ((x2 - x1) * b2 - (y2 - y1) * a2) / (a1 * b2 - b1 * a2);
    return [x1 + a1 * q, y1 + b1 * q];
  });
  const Q0 = prus([-0.35, 0, -0.35, -0.35, -0.35]), Q1 = prus(od), Q2 = prus([1.0, 0, 1.0, 1.0, 1.0]);
  const aw = [1, HM, E, 0];
  for (let i = 0; i < 5; i++) {
    const j = (i + 1) % 5;
    if (i === 1) { K.quad('X', G, [...P[1], E], [...P[2], E], [...Q1[2], HM], [...Q1[1], HM], STIT); continue; }
    K.quad('R', G, [...Q0[i], E + 0.1], [...Q0[j], E + 0.1], [...Q1[j], HM], [...Q1[i], HM], SUPINY, aw);
    K.quad('X', G, [...Q2[i], HM - 0.05], [...Q2[j], HM - 0.05], [...Q2[j], HM + 0.14], [...Q2[i], HM + 0.14], CTM);   // červená hrana
  }
  // horní valba z červeného plechu s drážkami, hřeben od souseda k SZ čelu
  const mez = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const Ra = mez(Q2[1], Q2[2], 0.5), cel = mez(Q2[4], Q2[0], 0.5), Rb = mez(cel, Ra, 0.27), h0 = HM + 0.14;
  const plocha = (a, b, c, d) => (d ? K.quad('R', G, [...a, h0], [...b, h0], [...c, HR], [...d, HR], CERV) : K.tri('R', G, [...a, h0], [...b, h0], [...c, HR], CERV));
  plocha(Q2[0], Q2[1], Ra, Rb); plocha(Q2[2], Q2[3], Rb, Ra); plocha(Q2[3], Q2[4], Rb); plocha(Q2[4], Q2[0], Rb);
  K.tri('X', G, [...Q2[1], h0], [...Q2[2], h0], [...Ra, HR], STIT);
  const drazky = (a, b, c, d, n) => { for (let i = 1; i < n; i++) { const p = mez(a, b, i / n), q = mez(c, d, i / n); K.tram(G, [...p, h0 + 0.03], [...q, HR + 0.03], 0.1, 0.07, CTM); } };
  drazky(Q2[0], Q2[1], Rb, Ra, 16); drazky(Q2[2], Q2[3], Ra, Rb, 13); drazky(Q2[3], Q2[4], Rb, Rb, 5); drazky(Q2[4], Q2[0], Rb, Rb, 6);
  K.tram(G, [...Rb, HR + 0.05], [...Ra, HR + 0.05], 0.2, 0.12, CTM);

  // vikýře: světlé čelo s oknem, pilastry a trojúhelníkový štítek s plechovou stříškou
  const vikyr = (A, B, u) => {
    const H = G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0])).sub(u, 0), a = [-0.72, 0.0], b = [0.72, 0.0];
    K.box(H, -0.72, 0.72, 0.0, 1.5, E, E + 2.25, LEM);
    for (const x of [-0.72, 0.72]) K.box(H, x - 0.13, x + 0.13, -0.1, 0.2, E, E + 2.1, LEM);
    K.okna(H, a, b, { pocet: 1, sirka: 0.85, rady: [[E + 0.45, E + 1.95]], sklo: SKLO, ram: BILA, ramS: 0.08, pricle: BILA, parapet: false });
    K.profil(H, [-0.95, 0], [0.95, 0], [[0, E + 2.15], [1.9, E + 2.15], [0.95, E + 2.85]], 0.2, LEM);
    K.quad('R', H, [-1.0, -0.3, E + 2.2], [0, -0.3, E + 2.95], [0, 1.5, E + 2.95], [-1.0, 1.5, E + 2.2], '#97625a');
    K.quad('R', H, [0, -0.3, E + 2.95], [1.0, -0.3, E + 2.2], [1.0, 1.5, E + 2.2], [0, 1.5, E + 2.95], '#97625a');
  };
  for (const i of [0, 2, 3, 4]) for (const u of O[i]) vikyr(P[i], P[(i + 1) % 5], u);

  // střešní okna, výlez a odvětrání (orto, 173)
  const S = K.ramec(...G.xy(...Rb), zs, G.a + Math.atan2(Ra[1] - Rb[1], Ra[0] - Rb[0]));
  for (const [s, t] of [[2.5, 2.8], [8.5, -2.6], [13.5, 2.4]]) K.box(S, s - 0.4, s + 0.4, t - 0.35, t + 0.35, 17.0, 17.95, '#5b6a77');
  K.box(S, 9.6, 11.0, 0.6, 1.4, 17.4, 18.55, CTM); K.valec(S, 6.0, 1.8, 0.16, 17.2, 19.0, 6, CTM); K.valec(S, 11.8, -1.6, 0.16, 17.2, 19.0, 6, CTM);
}
