// Dvorek ve svahu za domem Mariánskolázeňská 698 (západní): žádný dům, jen dlážděné dno, opěrná zeď a zeleň nad ní.
// Podle ortofota a laseru ČÚZK (body na úrovni terénu), bez fotky. Rámec: osa t míří od domu 698 do svahu.
export default function (M, K) {
  const G = K.svet.sub(M.budovy[0].p.reduce((a, q) => a + q[0], 0) / M.budovy[0].p.length, M.budovy[0].p.reduce((a, q) => a + q[1], 0) / M.budovy[0].p.length, -0.4324);
  const P = K.ccw(M.budovy[0].p.map(([x, y]) => G.st(x, y))), s0 = Math.max(...P.filter((q) => q[0] < 0).map((q) => q[0])) + 0.05, s1 = Math.min(...P.filter((q) => q[0] > 0).map((q) => q[0])) - 0.05;
  const t0 = Math.max(...P.filter((q) => q[1] < 0).map((q) => q[1])), t1 = Math.min(...P.filter((q) => q[1] > 0).map((q) => q[1])), TZ = t0 + (t1 - t0) * 0.6;
  const z = (s, t) => K.vyskaF(G, s, t), n = 6;
  // dlažba kopíruje terén, na kraji u svahu opěrná zeď s korunou
  for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) {
    const a = s0 + (s1 - s0) * i / n, b = s0 + (s1 - s0) * (i + 1) / n, c = t0 + (TZ - t0) * j / 4, d = t0 + (TZ - t0) * (j + 1) / 4;
    K.quad('X', G, [a, c, z(a, c) + 0.1], [b, c, z(b, c) + 0.1], [b, d, z(b, d) + 0.1], [a, d, z(a, d) + 0.1], (i + j) % 2 ? '#918d84' : '#969288');
  }
  for (let i = 0; i < n; i++) {
    const a = s0 + (s1 - s0) * i / n, b = s0 + (s1 - s0) * (i + 1) / n, h = Math.max(z(a, TZ), z(b, TZ));
    K.box(G, a, b, TZ - 0.2, TZ + 0.2, h - 1.5, h + 1.3, '#8b857a', { top: '#a39d90' });
  }
  // zeleň nad zdí
  for (const [k, d, v] of [[0.2, 0.6, 5], [0.55, 0.85, 6.5], [0.85, 0.5, 4.5]]) K.strom(G, s0 + (s1 - s0) * k, TZ + (t1 - TZ) * d, v);
}
