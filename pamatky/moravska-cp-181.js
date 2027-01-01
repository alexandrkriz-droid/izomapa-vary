// Moravská 181: malý bílý domek ve svahu nad čp. 180, na fotce 184 (shora od Z) s lomenou tmavě švestkovou střechou a bílým
// štítem se třemi řadami oken k JV, vlevo dole přízemní přístavek. Ortofoto ukazuje tutéž tmavou střechu. Výšky jsou odhad
// z fotky, dům sedí na terénu mapy. Rámec G: s podél delší JZ strany (ze Z na J), t do svahu.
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
  // okna na ostatních stěnách půdorysu (vyber = podmínka pro hranu z K.hrany)
  const steny = (F, P, vyber, rady, o = {}) => {
    for (const e of K.hrany(F, P)) {
      if (e.L < 2.2 || !vyber(e)) continue;
      const n = Math.max(1, Math.round(e.L / (o.roz || 2.8)));
      K.okna(F, e.A, e.B, { pocet: n, pozice: Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n), sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.11, parapet: false, ...o });
    }
  };
  const a = w(1672.12, 921.3), b = w(1678.86, 916.87), G0 = ramec([1672.12, 921.3], [1678.86, 916.87], 0);
  const G = K.ramec(a[0], a[1], Math.min(K.vyska(...a), K.vyska(...b)), G0.a), DNO = K.dno + K.M.g - G.z - 1, L = 8.07, D = 6.0;
  const ZED = '#e4e2db', BILA = '#f2f0ea', STR = '#5d4b4e', SKLO = '#3b4552', SOKL = '#9d968a', PLECH = '#7c858d';
  const E = 4.6, HR = 9.2, P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: PLECH, vickoBuf: 'R' });
  strecha(G, [[0, [-0.1, -0.15]], [1, [0.5, D + 0.1]]], [[0, [L, -0.15]], [1, [L + 0.6, D + 0.1]]], [[0, E], [0.14, E + 2.2], [0.3, E + 3.7], [0.5, HR], [0.7, E + 3.7], [0.86, E + 2.2], [1, E]], STR, ZED, ZED);
  steny(G, P, (e) => e.sv !== 'JV', [[1.3, 2.9]], { roz: 2.7, pricle: '#f2efe8' });
  for (const e of K.hrany(G, P)) if (e.sv === 'JV') {                // štítová stěna
    K.okna(G, e.A, e.B, { pocet: 2, pozice: [e.L * 0.28, e.L * 0.72], sirka: 0.95, rady: [[1.2, 2.8], [4.1, 5.6]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: '#f2efe8' });
    K.okna(G, e.A, e.B, { pocet: 2, pozice: [e.L * 0.38, e.L * 0.62], sirka: 0.65, rady: [[6.6, 7.7]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  }
  K.box(G, 0.4, 3.6, -1.6, 0, DNO, 2.7, ZED, { top: PLECH });         // přístavek se vchodem
  K.okna(G, [0.4, -1.6], [3.6, -1.6], { pocet: 1, pozice: [0.9], sirka: 0.8, rady: [[1.1, 2.1]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  K.dvere(G, [0.4, -1.6], [3.6, -1.6], 2.3, 0.9, 2.1, { barva: '#5a4636', ram: BILA, ramS: 0.1 });
  K.box(G, 4.6, 5.2, 2.7, 3.3, HR - 0.8, HR + 0.9, '#c9b9a4', { top: '#77706a' });
}
