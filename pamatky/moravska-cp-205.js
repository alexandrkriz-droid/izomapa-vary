// Moravská 205: nárožní dům ve vidlici ulice naproti hotelu. Okrová fasáda se štukovým členěním a bohatou římsou, velká
// šedohnědá valbová střecha ze šablon se záplatami, střešní okna, bílé cihlové komíny, zděné vikýře se štítky a na severním
// rohu věžička s prohnutou jehlancovou střechou a plochým vrškem. Podle fotek 081, 082 (střecha od JZ), 184 (fasáda od Z),
// ortofota a laseru (hřeben ~429 m n. m., ulice ~405,5 m n. m.). Rámec G: s podél JZ strany od čp. 208 k V, t k ulici (S).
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
  const G = ramec([1691.09, 850.69], [1703.82, 845.96], 405.5), DNO = K.dno + K.M.g - G.z - 1;
  const ZED = '#d8c39f', BILA = '#e9dcc2', STR = '#635d5b', PLECH = '#7c858d', SKLO = '#3b4552', SOKL = '#a0978a', KOMIN = '#d9d3c8';
  const E = 16.0, HR = 23.4, P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), g = (x, y) => bod(G, x, y);
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: PLECH, vickoBuf: 'R' });
  const LE = [[0, [0, 0]], [1, g(1697.3, 865.6)]], RE = [[0, g(1703.82, 845.96)], [1, g(1708.59, 860.54)]];
  strecha(G, LE, RE, [[0, E], [0.42, HR, 4.6, 4.6], [0.62, HR, 4.6, 4.6], [1, E]], STR);
  const RADY = [[1.4, 3.3], [5.2, 7.3], [9.0, 11.1], [12.7, 14.4]];
  const ulicni = (e) => e.sv === 'SZ' || e.sv === 'SV' || e.sv === 'S';
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.2) continue;
    const u = ulicni(e), n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    if (e.sv === 'SZ' || e.sv === 'Z') { K.okna(G, e.A, e.B, { pocet: n, pozice: poz, sirka: 1.1, rady: RADY, oblouk: 'seg', sklo: SKLO, ram: BILA, ramS: 0.15, pricle: '#f2efe8' }); }
    else K.okna(G, e.A, e.B, { pocet: n, pozice: poz, sirka: 1.05, rady: RADY, sklo: SKLO, ram: BILA, ramS: u ? 0.15 : 0.1, parapet: u, pricle: '#f2efe8' });
    if (u) { K.pilastry(G, e.A, e.B, [0.3, e.L - 0.3], 0.5, 0.12, 4.4, E - 0.9, BILA); K.pasy(G, e.A, e.B, 0.6, 4.0, 0.6, K.sv(ZED, 0.9)); }
  }
  K.rimsa(G, P, 4.1, 0.35, 0.18, BILA); K.rimsa(G, P, 8.2, 0.15, 0.1, BILA); K.rimsa(G, P, E - 0.95, 0.4, 0.25, BILA); K.rimsa(G, P, E - 0.45, 0.45, 0.55, BILA, { top: PLECH });
  // zděné vikýře se štítky: na zadní (JZ) straně tři, k ulici dva a tři
  const radaVikyru = (A, B, us, o = {}) => { const F = G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0])); for (const u of us) vikyr(F, u, o.t ?? 0.35, 3.0, o.b ?? 1.9, E, E + 2.3, { okna: 2, sirka: 0.6, par: 0.5, v: 0.95, str: PLECH, celo: BILA, tvar: 'troj' }); };
  radaVikyru([0, 0], RE[0][1], [2.4, 6.4, 10.6]);
  radaVikyru(RE[1][1], LE[1][1], [2.5, 5.5, 8.2], { b: 1.7 });
  radaVikyru(LE[1][1], LE[0][1], [5.0, 9.6]);
  // věžička na severním rohu
  const [vs, vt] = g(1698.5, 864.2), V = G.sub(vs, vt, 0), okt = (r) => Array.from({ length: 8 }, (_, i) => [Math.cos((i + 0.5) / 4 * Math.PI) * r, Math.sin((i + 0.5) / 4 * Math.PI) * r]);
  K.hranol(V, okt(1.85), E - 0.5, E + 3.0, ZED); K.rimsa(V, okt(1.85), E + 2.7, 0.35, 0.3, BILA);
  for (const e of K.hrany(V, okt(1.85))) K.okna(V, e.A, e.B, { pocet: 1, sirka: 0.65, rady: [[E + 0.7, E + 2.3]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  K.rotace(V, 0, 0, E + 3.05, [[2.2, 0], [1.45, 0.9], [1.0, 2.1], [0.75, 3.6]], 8, '#4f555e', { rot: Math.PI / 8 });
  K.valec(V, 0, 0, 0.95, E + 6.6, E + 6.95, 8, PLECH, { rot: Math.PI / 8 });
  // bílé cihlové komíny, antény a střešní okna
  for (const [s, t] of [[3.9, 9.2], [5.6, 11.0], [2.6, 5.4], [9.8, 1.9]]) { const z = t < 3 ? E + 0.8 : HR - 5; K.box(G, s - 0.5, s + 0.5, t - 0.4, t + 0.4, z, t < 3 ? E + 3.6 : HR + 0.5, KOMIN, { top: '#8b8378' }); }
  K.valec(G.sub(3.9, 8.5, 0.6), 0, 0, 0.03, HR + 0.3, HR + 1.6, 5, '#8a8d90');
  // body na východní (pravé) a jižní střešní ploše: q = podíl podél okapu, v = podíl výšky
  const plocha = (a, b, c, d) => (q, v) => [0, 1, 2].map((k) => (a[k] * (1 - q) + b[k] * q) * (1 - v) + (d[k] * (1 - q) + c[k] * q) * v);
  const hrb = (v, j) => { const a = [LE[0][1][0] + (LE[1][1][0] - LE[0][1][0]) * v, LE[0][1][1] + (LE[1][1][1] - LE[0][1][1]) * v], b = [RE[0][1][0] + (RE[1][1][0] - RE[0][1][0]) * v, RE[0][1][1] + (RE[1][1][1] - RE[0][1][1]) * v], d = Math.hypot(b[0] - a[0], b[1] - a[1]), k = j ? 1 - 4.6 / d : 4.6 / d; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, HR]; };
  const J = plocha([0, 0, E], [...RE[0][1], E], hrb(0.42, 1), hrb(0.42, 0)), V2 = plocha([...RE[0][1], E], [...RE[1][1], E], hrb(0.62, 1), hrb(0.42, 1));
  const list = (S, q, v, dq, dv, col, up = 0.07, buf = 'X') => K.quad(buf, G, ...[[q, v], [q + dq, v], [q + dq, v + dv], [q, v + dv]].map(([a, b]) => { const p = S(a, b); return [p[0], p[1], p[2] + up]; }), col);
  for (const [S, q, v] of [[J, 0.3, 0.62], [J, 0.52, 0.62], [J, 0.7, 0.3], [V2, 0.3, 0.45], [V2, 0.6, 0.45]]) { list(S, q - 0.01, v - 0.015, 0.1, 0.16, '#d5d8d8', 0.06); list(S, q + 0.005, v + 0.01, 0.07, 0.11, '#7f97a8', 0.1); }
  for (const [S, q, v] of [[J, 0.2, 0.45], [J, 0.25, 0.53], [J, 0.45, 0.35], [J, 0.62, 0.75], [J, 0.4, 0.8], [V2, 0.2, 0.3], [V2, 0.24, 0.38], [V2, 0.5, 0.7], [V2, 0.75, 0.25]]) list(S, q, v, 0.06, 0.07, '#858d96', 0.05, 'R');
}
