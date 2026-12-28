// Dvorek za domy I. P. Pavlova 568 a 451 u paty svahu – NENÍ to dům (v datech dva falešné obrysy 15e9e335 a a4f2bf97).
// Asfaltová plocha sleduje terén, na straně svahu opěrná zeď s betonovou hlavou, dvě zaparkovaná auta. Podle ortofota
// (tmavý dvůr s auty a světlou zdí na SV); na žádné fotce není vidět, výška zdi je odhad.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const JZ0 = w(965.4, 1751.62), JZ1 = w(975.5, 1743.2), SV0 = w(968.98, 1755.99), SV1 = w(978.99, 1746.96);
  const S = K.svet, mez = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], n = 6, m = 3;
  const bod = (i, j) => { const p = mez(mez(JZ0, JZ1, i / n), mez(SV0, SV1, i / n), j / m); return [...p, K.vyska(...p) - M.g + 0.12]; };
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) K.quad('X', S, bod(i, j), bod(i + 1, j), bod(i + 1, j + 1), bod(i, j + 1), '#6f6e6b');
  K.stromyPryc(S, ...mez(mez(JZ0, JZ1, 0.25), mez(SV0, SV1, 0.25), 0.5), 4); K.stromyPryc(S, ...mez(mez(JZ0, JZ1, 0.75), mez(SV0, SV1, 0.75), 0.5), 4);

  // opěrná zeď ke svahu
  const ang = Math.atan2(SV1[1] - SV0[1], SV1[0] - SV0[0]), L = Math.hypot(SV1[0] - SV0[0], SV1[1] - SV0[1]), H = S.sub(SV0[0], SV0[1], ang);
  const top = Math.max(K.vyskaF(H, 0, 0), K.vyskaF(H, L / 2, 0), K.vyskaF(H, L, 0)) + 1.9;
  K.box(H, 0, L, -0.4, 0, K.dno, top, '#aaa28f'); K.box(H, -0.05, L + 0.05, -0.5, 0.08, top, top + 0.16, '#c4bdac');
  for (let u = 1.7; u < L; u += 3.3) K.box(H, u - 0.2, u + 0.2, -0.6, 0, K.dno, top - 0.3, '#9c9482');

  // auta kolmo ke zdi
  for (const [u, c] of [[4.6, '#c9cac6'], [10.2, '#4a5866']]) {
    const A = H.sub(u, -3.0, Math.PI / 2, K.vyskaF(H, u, -3.0) + 0.12);
    K.box(A, -2.1, 2.1, -0.88, 0.88, 0.3, 0.85, c); K.box(A, -2.0, 2.0, -0.8, 0.8, 0.05, 0.3, '#25272a');
    K.box(A, -1.45, 0.8, -0.74, 0.74, 0.85, 1.32, '#2f3944'); K.box(A, -1.25, 0.55, -0.7, 0.7, 1.32, 1.45, c);
  }
}
