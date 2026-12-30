// Sadová 798, hotel Moskevský dvůr: bílý nárožní dům na horním konci řady. Šedorůžový bosovaný parter s půlkruhovými okny,
// 4 patra, konzolová římsa, tmavá plechová mansarda s velkými bílými vikýři s obloukovým vrškem (po 2 oknech), na zkoseném
// nároží hnědý komolý jehlan s kulatým okénkem a zábradlím, uvnitř světlá plochá střecha s nástavbou a parabolou. Na JZ
// nízký bílý přístavek s obloukovým štítkem. Podle fotek z Commons (017, 021), orta a laseru (horní hrana mansardy ~411,5,
// nástavba 413,8 m n. m.). Obrys v datech má uvnitř dvůr, který je ve skutečnosti zastřešený, a dům je vzadu delší: opraveno
// podle laseru a orta. Zadní (SZ) stěna je odhad.
// Rámec G: s podél Sadové od horního (JZ) rohu dolů k SV, t dovnitř bloku (SZ), h = m n. m. − 380 přímo podle laseru;
// posun VZ srovná dům s úrovní ulice v mapě (mapa má svah strmější než skutečnost).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => G.st(x - OX, y - OY);
  const VZ = 7.3, G = K.ramec(1099.61 - OX, 1286.66 - OY, VZ, Math.atan2(14.83, 10.93)), L = 18.42, A = [0, 0], B = [L, 0];
  const DNO = Math.min(K.dno + M.g - VZ - 1, K.vyskaF(G, L, -1) - 1);
  const okn = (A, B, rady, o = {}) => {                              // okna rovnoměrně po zdi, nebo v osách o.poz
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), n = o.n || Math.max(1, Math.round(l / (o.roz || 2.6)));
    K.okna(G, A, B, { pozice: o.poz || Array.from({ length: n }, (_, i) => l * (i + 0.5) / n), pocet: o.poz ? o.poz.length : n, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.13, parapet: false, ...o.k });
  };
  const teren = (A, B) => Math.max(...[0.1, 0.5, 0.9].map((k) => K.vyskaF(G, A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k)));   // terén mapy u zdi
  const komin = (s, t, h0, h1, a = 0.5, b = 0.35) => { K.box(G, s - a, s + a, t - b, t + b, h0, h1, '#bdb0a0', { top: '#4e4a45' }); K.box(G, s - a - 0.08, s + a + 0.08, t - b - 0.08, t + b + 0.08, h1 - 0.25, h1 - 0.1, '#8f867a'); };
  const ZED = '#eeebe4', PART = '#cdbcb4', BILA = '#f6f4ee', SOKL = '#8f857e', SKLO = '#3b4552', STR = '#3f444a', HNED = '#5f5148', RUDA = '#7c3b30', SVET = '#cfccc4', ZAB = '#2f3336';
  const E = 26.9, HK = 30.4, HT = 32.0;                                // okap, zlom mansardy, horní hrana
  // obrys: zkosené nároží, průčelí do Sadové, soused 783, zadní roh, konec JZ křídla
  const R = [w(1095.12, 1286.0), w(1099.61, 1286.66), w(1110.54, 1301.49), w(1099.7, 1309.35), w(1090.8, 1313.6), w(1081.04, 1306.06)];
  K.hranol(G, R, DNO, 7.4, SOKL, { vicko: false }); K.hranol(G, R, 7.4, 11.3, PART, { vicko: false }); K.hranol(G, R, 11.3, E, ZED, { vicko: STR });
  // mansarda: strmý spodek a mírnější horní pás po obvodu; u souseda 783 (hrana 2) a vzadu (3, 4) svislá zeď
  const ods = (dd) => R.map((b, i) => {                               // odsazení každé hrany zvlášť (průsečíky posunutých přímek)
    const n = R.length, a = R[(i + n - 1) % n], c = R[(i + 1) % n], d1 = dd[(i + n - 1) % n], d2 = dd[i];
    const u1 = [b[0] - a[0], b[1] - a[1]], u2 = [c[0] - b[0], c[1] - b[1]], l1 = Math.hypot(...u1), l2 = Math.hypot(...u2);
    const p = [b[0] - u1[1] / l1 * d1, b[1] + u1[0] / l1 * d1], q = [b[0] - u2[1] / l2 * d2, b[1] + u2[0] / l2 * d2];
    const k = ((q[0] - p[0]) * u2[1] - (q[1] - p[1]) * u2[0]) / (u1[0] * u2[1] - u1[1] * u2[0]);
    return [p[0] + u1[0] * k, p[1] + u1[1] * k];
  });
  const R0 = ods([-0.35, -0.35, 0, 0, 0, -0.35]), R1 = ods([1.2, 1.2, 0, 0, 0, 1.2]), R2 = ods([2.4, 3.9, 0, 0, 0, 4.6]);
  const aw = [1, G.P(0, 0, HT)[1], G.P(0, 0, E)[1], 0];
  for (const i of [1, 5]) { const j = (i + 1) % 6; K.quad('R', G, [...R0[i], E], [...R0[j], E], [...R1[j], HK], [...R1[i], HK], STR, aw); K.quad('R', G, [...R1[i], HK], [...R1[j], HK], [...R2[j], HT], [...R2[i], HT], STR, aw); }
  for (const i of [2, 3, 4]) { const j = (i + 1) % 6; K.quad('X', G, [...R[i], E], [...R[j], E], [...R1[j], HK], [...R1[i], HK], ZED); K.quad('X', G, [...R1[i], HK], [...R1[j], HK], [...R2[j], HT], [...R2[i], HT], ZED); }
  K.deska(G, R2, HT, SVET, { buf: 'R' }); K.rimsa(G, R2, HT - 0.1, 0.35, 0.12, '#7b6a60');
  // nároží: komolý jehlan, rudý lem, zábradlí, kulaté okénko
  const na = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  const J0 = [R[0], R[1], na(R[1], R[2], 0.2), na(R[0], R[5], 0.16)], stred = J0.reduce((z, p) => [z[0] + p[0] / 4, z[1] + p[1] / 4], [0, 0]), J1 = J0.map((p) => na(p, stred, 0.36));
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', G, [...J0[i], E], [...J0[j], E], [...J1[j], 32.0], [...J1[i], 32.0], HNED); K.quad('X', G, [...J1[i], 32.0], [...J1[j], 32.0], [...J1[j], 32.7], [...J1[i], 32.7], RUDA); }
  K.deska(G, J1, 32.7, '#8a8782', { buf: 'R' });
  for (let i = 0; i < 4; i++) { const a = J1[i], b = J1[(i + 1) % 4]; K.tram(G, [...a, 33.6], [...b, 33.6], 0.07, 0.07, ZAB); for (const k of [0, 0.33, 0.66]) { const p = na(a, b, k); K.box(G.sub(...p), -0.04, 0.04, -0.04, 0.04, 32.7, 33.6, ZAB); } }
  // okna: bosovaný parter s oblouky, 4 patra, nadokenní římsy v 1. a 2. patře
  const RADY = [[12.3, 14.5], [16.2, 18.3], [20.1, 22.0], [23.7, 25.4]];
  const stena = (a, b, n, dvojice) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), at = Math.atan2(b[1] - a[1], b[0] - a[0]), H = G.sub(a[0], a[1], at), z = teren(a, b) + 0.5;
    const osy = Array.from({ length: n }, (_, i) => l * (i + 0.5) / n);
    okn(a, b, RADY.filter(([q]) => q > z), { poz: osy, k: { sirka: 1.1, parapet: true, pricle: BILA } });
    if (z < 9.0) okn(a, b, [[Math.max(8.0, z), 9.7]], { poz: osy, k: { sirka: 1.15, oblouk: 'pul', sviti: 0.6 } });
    for (const u of osy) for (const h of [14.95, 18.7]) { K.box(H, u - 0.85, u + 0.85, -0.3, 0, h, h + 0.2, BILA); K.box(H, u - 0.6, u + 0.6, -0.2, 0, h - 0.25, h, BILA); }
    K.pasy(G, a, b, 7.5, 11.2, 0.5, K.sv(PART, 0.88)); for (const h of [11.2, 15.6, 22.8]) K.box(H, 0, l, -0.2, 0, h, h + 0.28, BILA);
    K.box(H, -0.1, l + 0.1, -0.5, 0, E - 0.35, E + 0.02, BILA); for (let u = 0.6; u < l; u += 1.35) K.box(H, u - 0.14, u + 0.14, -0.42, 0, E - 0.95, E - 0.35, BILA);
    // vikýře s obloukovým vrškem
    for (const u of dvojice) {
      const s = 1.35, m = 6, ob = (k) => [u + s + 0.12 - (2 * s + 0.24) * k / m, 29.45 + Math.sin(Math.PI * k / m) * 0.65];
      K.box(H, u - s, u + s, 0.1, 1.5, E, 29.45, BILA); K.profil(H, [0, 0.1], [l, 0.1], [[u - s - 0.12, 29.45], [u + s + 0.12, 29.45], ...Array.from({ length: m - 1 }, (_, k) => ob(k + 1))], 0.2, BILA);
      for (let k = 0; k < m; k++) { const [u0, h0] = ob(k), [u1, h1] = ob(k + 1); K.quad('R', H, [u0, -0.12, h0 + 0.05], [u1, -0.12, h1 + 0.05], [u1, 2.0, h1 + 0.05], [u0, 2.0, h0 + 0.05], STR); }
      K.okna(H, [0, 0.1], [l, 0.1], { pozice: [u - 0.62, u + 0.62], pocet: 2, sirka: 0.8, rady: [[27.4, 29.1]], sklo: SKLO, ram: BILA, ramS: 0.1, pricle: BILA, parapet: false });
    }
  };
  stena(R[1], R[2], 7, [5.0, 8.1, 11.2, 14.3, 17.0]); stena(R[5], R[0], 9, [2.4, 6.2, 10.0, 13.8, 17.6]);
  for (const i of [3, 4]) { const z = teren(R[i], R[i + 1]) + 0.6; okn(R[i], R[i + 1], [[8.2, 10.0], ...RADY].filter(([q]) => q > z), { roz: 3.0, k: { ram: null } }); }   // zadní stěny (odhad)
  // zkosené nároží: 2 okna v patře, vikýř, prosklený vstup s balkonem
  stena(R[0], R[1], 2, [2.27]);
  { const [a, b] = [R[0], R[1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), H = G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]));
    K.box(H, 0.3, l - 0.3, -2.0, 0, DNO, 11.3, BILA); K.okna(H, [0.3, -2.0], [l - 0.3, -2.0], { pocet: 3, okraj: 0.3, sirka: 1.0, rady: [[7.7, 10.4]], sklo: SKLO, ram: '#dfe3e2', ramS: 0.08, pricle: BILA, parapet: false, sviti: 0.9 });
    K.balustrada(H, [0.3, -1.95], [l - 0.3, -1.95], 11.3, 0.95, ZAB, { krok: 0.3 }); K.valec(H, l / 2, 0.75, 0.42, 30.2, 30.21, 10, BILA);
    K.box(H, l / 2 - 0.35, l / 2 + 0.35, 0.65, 0.95, 29.95, 30.6, SKLO); }
  // nízký přístavek na JZ (patro nad vjezdem) s obloukovým štítkem a balkonkem
  const Q = K.ccw([w(1086.02, 1298.97), w(1082.34, 1296.48), w(1078.45, 1302.04), w(1082.13, 1304.5)]);
  const zq = Math.max(...Q.map(([s, t]) => K.vyskaF(G, s, t))), HQ = Math.max(15.4, zq + 6.4);
  K.hranol(G, Q, DNO, HQ - 3.9, PART, { vicko: false }); K.hranol(G, Q, HQ - 3.9, HQ, BILA, { vicko: SVET, vickoBuf: 'R' }); K.rimsa(G, Q, HQ - 0.3, 0.35, 0.2, BILA);
  for (const e of K.hrany(G, Q)) {
    if (e.divak < 0.05 && e.sv !== 'JV') continue; if (e.sv === 'SV' || e.L < 2) continue;
    okn(e.A, e.B, [[HQ - 3.1, HQ - 0.9]], { n: e.sv === 'JZ' ? 4 : 3, k: { sirka: 0.95, pricle: BILA } });
    if (e.sv === 'JZ') continue;
    K.stit(G, e.A, e.B, HQ, 0.8, BILA, 'pul', { tl: 0.25, rimsa: false }); okn(e.A, e.B, [[Math.min(HQ - 6.6, HQ - 6.4), HQ - 4.4]], { n: 1, k: { sirka: 2.2, sklo: '#5b5f62', sviti: 0 } });
    const H = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0])); K.box(H, 0.2, e.L - 0.2, -0.9, 0, HQ - 3.9, HQ - 3.65, BILA, { dno: true }); K.balustrada(H, [0.2, -0.85], [e.L - 0.2, -0.85], HQ - 3.65, 0.85, ZAB, { krok: 0.3 });
  }
  // vršek: světlá plochá střecha, nástavba, výtahová strojovna, parabola
  const N = [[8.6, 6.2], [17.8, 6.2], [17.8, 11.4], [8.6, 11.4]];
  K.hranol(G, N, HT - 0.1, 33.7, '#dcd9d2', { vicko: '#e4e2dc', vickoBuf: 'R' }); K.rimsa(G, N, 33.5, 0.22, 0.15, '#b9b5ad');
  okn(N[0], N[1], [[32.5, 33.3]], { n: 5, k: { sirka: 1.0, ram: null } }); okn(N[3], N[0], [[32.5, 33.3]], { n: 2, k: { sirka: 1.0, ram: null } });
  K.box(G, 10.5, 13.0, 15.0, 18.0, HT, 32.9, '#9fb0b8'); komin(7.0, 13.0, HT, 33.6);
  K.box(G, 9.4, 9.5, 9.0, 9.1, 33.7, 34.5, '#8a8f93'); K.jehlan(G.sub(9.45, 9.0), 0, 0, 0.75, 0.2, 34.4, 34.7, 10, '#e9e9e6', { buf: 'X', vicko: true });
}
