// Moravská 187: úzký nájemní dům přilepený k čp. 188. Šedobéžová štuková fasáda, nad římsou zděné podkrovní podlaží se třemi
// okny, tmavá sedlová střecha s plechovým pásem k ulici; západní štít je holý krémový (nad nízkým čp. 186 celý vidět).
// Podle fotky 184 (shora od Z), ortofota a laseru (hřeben ~428 m n. m., ulice ~405 m n. m.). Rámec G: s podél ulice
// od čp. 186 k čp. 188, t dovnitř bloku, h nad ulicí.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  // rámec: počátek a směr podle dvou bodů z dat, výška h = 0 na skutečné úrovni ulice (m n. m.); terén mapy je podél celé
  // Moravské o ~15,4 m výš než skutečnost (vyhlazený svah), stejný posun u všech domů drží jejich vzájemné převýšení
  const ramec = (a, b, mnm) => { const p = w(...a), q = w(...b); return K.ramec(p[0], p[1], mnm - 392.6 + 15.4, Math.atan2(q[1] - p[1], q[0] - p[0])); };
  const bod = (F, x, y) => F.st(...w(x, y));
  // střecha z profilu [podíl hloubky, h, zkrácení vlevo, zkrácení vpravo, barva úseku, je to zeď] mezi levou a pravou hranou domu
  const strecha = (F, LE, RE, prof, col, stitL, stitR) => {
    const na = (E, v) => { for (let i = 1; i < E.length; i++) if (v <= E[i][0] + 1e-9) { const [v0, a] = E[i - 1], [v1, b] = E[i], k = (v - v0) / (v1 - v0); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; } return E[E.length - 1][1]; };
    const pts = prof.map(([v, h, kl = 0, kr = 0]) => {
      const a = na(LE, v), b = na(RE, v), d = Math.hypot(b[0] - a[0], b[1] - a[1]), e = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
      return [[a[0] + e[0] * kl, a[1] + e[1] * kl, h], [b[0] - e[0] * kr, b[1] - e[1] * kr, h]];
    });
    for (let i = 1; i < pts.length; i++) K.quad(prof[i][5] ? 'X' : 'R', F, pts[i - 1][0], pts[i - 1][1], pts[i][1], pts[i][0], prof[i][4] || col);
    [stitL, stitR].forEach((sc, j) => {
      const q = pts.map((p) => p[j]), n = q.length - 1, m = [0, 1, 2].map((k) => (q[0][k] + q[n][k]) / 2);
      for (let i = 1; i <= n; i++) K.tri(sc ? 'X' : 'R', F, q[i - 1], q[i], m, sc || col);
    });
  };
  // vikýř s čelem na t (dovnitř +t): kvádr, štítová / oblouková / pultová stříška, okna v čele
  const vikyr = (F, s, t, d, sir, h0, h1, o = {}) => {
    const a = s - sir / 2, b = s + sir / 2, r = o.v ?? 0.9, z = o.zed || ZED, st = o.str || STR, p = 0.18;
    K.box(F, a, b, t, t + d, h0, h1, z, { top: st });
    const obl = o.tvar === 'oblouk', N = obl ? 6 : 2, c = (i) => { const k = i / N; return [a - p + (sir + 2 * p) * k, h1 + (obl ? Math.sin(Math.PI * k) * r : r * (1 - Math.abs(1 - 2 * k)))]; };
    if (o.tvar === 'pult') K.quad('R', F, [a - p, t - p, h1], [b + p, t - p, h1], [b + p, t + d, h1 + r], [a - p, t + d, h1 + r], st);
    else for (let i = 0; i < N; i++) {
      const [s0, k0] = c(i), [s1, k1] = c(i + 1);
      K.quad('R', F, [s0, t - p, k0], [s1, t - p, k1], [s1, t + d, k1], [s0, t + d, k0], st);
      K.tri('X', F, [s0, t - 0.02, k0], [s1, t - 0.02, k1], [s, t - 0.02, h1], o.celo || z);
    }
    const n = o.okna ?? 1, ws = o.sirka ?? Math.min(0.95, (sir - 0.5) / n - 0.15);
    K.okna(F, [a, t], [b, t], { pocet: n, pozice: Array.from({ length: n }, (_, i) => sir / 2 + (i - (n - 1) / 2) * (ws + 0.28)), sirka: ws, rady: [[h0 + (o.par ?? 0.7), h1 - (o.obl ? 0.5 : 0.2)]], oblouk: o.obl, sklo: SKLO, ram: o.ram || BILA, ramS: 0.1, parapet: false });
  };
  // okna na ostatních stěnách půdorysu (vyber = podmínka pro hranu z K.hrany)
  const steny = (F, P, vyber, rady, o = {}) => {
    for (const e of K.hrany(F, P)) {
      if (e.L < 2.2 || !vyber(e)) continue;
      const n = Math.max(1, Math.round(e.L / (o.roz || 2.8)));
      K.okna(F, e.A, e.B, { pocet: n, pozice: Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n), sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.11, parapet: false, ...o });
    }
  };
  const G = ramec([1709.17, 871.63], [1715.22, 868.17], 405), DNO = K.dno + K.M.g - G.z - 1, L = 6.97;
  const ZED = '#cbbda6', BILA = '#e3d8c4', STIT = '#e6dcc4', STR = '#4f4e50', PLECH = '#8d9a9c', SKLO = '#3b4552', SOKL = '#9d968a';
  const E = 14.3, EA = 17.3, HR = 22.9, P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), D = 11.9;
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, STIT, { vicko: PLECH, vickoBuf: 'R' });
  strecha(G, [[0, [0, 0]], [1, bod(G, 1715.0, 881.04)]], [[0, [L, 0]], [1, [L, D]]], [[0, E], [0.05, EA, 0, 0, ZED, 1], [0.3, EA + 3.4, 0, 0, PLECH], [0.52, HR], [1, EA], [1, E, 0, 0, STIT, 1]], STR, STIT, STIT);
  const A = [0, 0], B = [L, 0], OSY = [1.25, 3.48, 5.72];
  K.box(G, 0, L, -0.06, 0.3, 0.5, E, ZED); K.box(G, 0, L, -0.02, 1.2, E, EA, ZED, { top: PLECH });
  K.pasy(G, A, B, 0.6, 3.7, 0.6, K.sv(ZED, 0.9), { od: 0.08 });
  K.okna(G, A, B, { pocet: 3, pozice: OSY, sirka: 1.05, rady: [[4.9, 6.9], [8.3, 10.3], [11.5, 13.2]], sklo: SKLO, ram: BILA, ramS: 0.15, pricle: '#f2efe8', od: 0.1 });
  K.okna(G, A, B, { pocet: 2, pozice: [OSY[0], OSY[2]], sirka: 1.3, rady: [[1.2, 3.1]], sklo: SKLO, ram: BILA, ramS: 0.14, parapet: false, od: 0.1 });
  K.dvere(G, A, B, OSY[1], 1.2, 3.0, { barva: '#4a3426', ram: BILA, ramS: 0.16, od: 0.1 });
  K.okna(G, A, B, { pocet: 3, pozice: OSY, sirka: 1.25, rady: [[E + 0.7, E + 2.5]], sklo: SKLO, ram: BILA, ramS: 0.14, parapet: false, pricle: '#f2efe8' });
  for (const u of OSY) for (const h of [7.15, 10.55]) K.box(G, u - 0.8, u + 0.8, -0.25, 0, h, h + 0.2, BILA);
  for (const u of [0.25, 2.36, 4.6, L - 0.25]) K.box(G, u - 0.16, u + 0.16, -0.14, 0, E + 0.3, EA - 0.3, BILA);
  for (const [h, v, k] of [[3.8, 0.3, 0.22], [7.7, 0.15, 0.14], [E - 0.7, 0.35, 0.3], [E - 0.35, 0.35, 0.55], [EA - 0.3, 0.3, 0.25]]) K.box(G, 0, L, -k, 0.1, h, h + v, BILA);
  steny(G, P, (e) => e.n[1] > 0.5, [[1.4, 3.1], [5.0, 6.8], [8.4, 10.2], [11.5, 13.2]], { ram: null, roz: 2.4 });
  K.box(G, 0.05, 0.85, 5.6, 6.6, HR - 1.5, HR + 1.2, STIT, { top: '#8b8378' });
  for (const s of [2.0, 4.6]) { const H = G.sub(s, 11.6, Math.PI); vikyr(H, 0, 0.3, 3.4, 1.4, EA + 0.3, EA + 2.1, { v: 0.5, tvar: 'pult', zed: '#55555a', str: STR }); }
}
