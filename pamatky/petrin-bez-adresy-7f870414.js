// Petřín, uliční zídka se sloupky u vily 1165 – NENÍ to dům. Na ortofotu je podél ulice jen nízká kamenná zídka, uprostřed lávka
// ke vchodu vily. Výška zídky je odhad.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, S = K.svet, w = ([x, y]) => [x - OX, y - OY];
  const KAM = '#aaa294', HLAVA = '#c9c3b5', A = [1756.0, 914.9], B = [1751.8, 928.0], N = 9;
  const bod = (k) => { const [x, y] = w([A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]); return [x, y, K.vyska(x, y) - S.z]; };
  const a = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
  for (let i = 0; i < N; i++) {
    const p = bod(i / N), q = bod((i + 1) / N), G = K.ramec(p[0], p[1], S.z, a), h = Math.max(p[2], q[2]);
    if (i !== 4) { K.box(G, 0, L / N, -0.18, 0.18, Math.min(p[2], q[2]) - 1, h + 0.75, KAM); K.box(G, 0, L / N, -0.25, 0.25, h + 0.75, h + 0.87, HLAVA); }
    if (i % 2 === 0 || i === 5) { K.box(G, -0.25, 0.25, -0.28, 0.28, p[2] - 1, p[2] + 1.35, KAM); K.box(G, -0.33, 0.33, -0.36, 0.36, p[2] + 1.35, p[2] + 1.5, HLAVA); }
  }
  // lávka od ulice ke vchodu
  const m = bod(4.5 / N), G = K.ramec(m[0], m[1], S.z, a);
  K.box(G, -0.75, 0.75, 0.1, 3.6, m[2] - 0.3, m[2] + 0.12, '#9aa3a6');
}
