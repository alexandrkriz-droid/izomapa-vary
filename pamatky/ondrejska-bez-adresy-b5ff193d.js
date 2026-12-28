// Zarostlá proluka jižně od Ondřejské 115: v datech mapy je tu budova, ve skutečnosti jen opěrná zeď do ulice a zarostlý svah.
// Podle ortofota a laseru (body v terénu). Kamenná zeď podle zdi u garáží (fotky 116, 117), výška zdi a keře jsou odhad.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const A = w(1473.03, 1309.59), B = w(1479.03, 1297.94), G = K.ramec(A[0], A[1], 0, Math.atan2(B[1] - A[1], B[0] - A[0])), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const T = (s, t) => K.vyskaF(G, s, t), KAMEN = '#8f897c', TRAVA = K.sezona === 'winter' ? '#e4e8ec' : K.sezona === 'autumn' ? '#7c7a45' : '#5f8a48';
  const n = 7, top = (s) => T(s, -0.3) + 2.3, st = 4.2;
  for (let i = 0; i < n; i++) {                                       // zeď po stupních podle ulice, za ní zásyp k terénu svahu
    const s0 = L * i / n, s1 = L * (i + 1) / n, h = top((s0 + s1) / 2);
    K.box(G, s0, s1, 0.1, 0.6, T(s0, 0) - 1.5, h, K.sv(KAMEN, 0.94 + 0.12 * K.hash(i, 3))); K.box(G, s0, s1, 0, 0.7, h, h + 0.16, '#a8a294');
    K.quad('X', G, [s0, 0.6, h - 0.05], [s1, 0.6, h - 0.05], [s1, st, T(s1, st) + 0.05], [s0, st, T(s0, st) + 0.05], TRAVA);
    for (let k = 0; k < 4; k++) { const u = s0 + (0.1 + 0.8 * K.hash(i, k)) * (s1 - s0) - 0.2, z = T(s0, 0) + 0.3 + k * 0.5; K.box(G, u, u + 0.45, 0.06, 0.1, z, z + 0.28, K.sv(KAMEN, 0.8 + 0.35 * K.hash(k, i))); }
  }
  for (const s of [0.02, L - 0.02]) K.tri('X', G, [s, 0.6, top(s) - 0.05], [s, st, T(s, st) + 0.05], [s, 0.6, T(s, 0.6) - 0.5], KAMEN);
  for (const [s, t, v] of [[2.2, 3.0, 2.6], [5.2, 5.4, 3.6], [8.6, 3.2, 2.4], [10.8, 6.2, 4.4], [3.2, 8.6, 4.8], [7.4, 9.6, 5.2], [11.2, 10.6, 4.6]]) K.strom(G, s, t, v, false);
}
