// Ondřejská, parcela severně od čp. 117: NENÍ to dům, jen zarostlé zbytky zdí (ortofoto). Model nahrazuje falešnou budovu z dat:
// nízké zdi podle obrysu s mezerami, sesutá příčka, trocha suti a keře. Výška zdí 0,8–2 m je odhad (laser tu body budovy nemá).
export default function (M, K) {
  const G = K.svet, P = K.zjednodus(K.ccw(M.budovy[0].p), 0.6), ZDI = ['#a3937f', '#b3a48f', '#94826e'];
  const zed = (a, b, v) => {                                        // úsek zdi po kusech s nerovnou korunou, pata sleduje terén
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 1.1)), U = G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]));
    for (let i = 0; i < n; i++) {
      const r = K.hash(a[0] + i * 1.7, b[1]), s0 = l * i / n, s1 = l * (i + 1) / n;
      if (r < 0.16) continue;
      const z0 = K.vyskaF(U, s0, 0), z1 = K.vyskaF(U, s1, 0);
      K.box(U, s0, s1, 0, 0.5, Math.min(z0, z1) - 0.8, (z0 + z1) / 2 + v * (0.45 + 0.75 * r), ZDI[i % 3], { top: '#8c8a63' });
    }
  };
  for (let i = 0; i < P.length; i++) zed(P[i], P[(i + 1) % P.length], i % 2 ? 1.1 : 1.7);
  const c = P.reduce((s, q) => [s[0] + q[0] / P.length, s[1] + q[1] / P.length], [0, 0]);
  zed([c[0] - 2.6, c[1] - 1.6], [c[0] + 2.4, c[1] + 2.0], 0.9);
  for (let i = 0; i < 9; i++) {                                     // suť
    const x = c[0] + (K.hash(i, 3) - 0.5) * 6, y = c[1] + (K.hash(i, 8) - 0.5) * 5, r = 0.3 + 0.4 * K.hash(i, 5), z = K.vyskaF(G, x, y);
    K.jehlan(G, x, y, r, r * 0.5, z - 0.3, z + r * 0.8, 5, ZDI[i % 3], { buf: 'X', vicko: true, rot: i });
  }
  for (const [x, y, v] of [[-3.6, 0.4, 3.2], [2.9, -1.8, 2.8], [1.0, 3.4, 3.6], [-0.8, -3.0, 2.4]]) K.strom(G, c[0] + x, c[1] + y, v);
}
