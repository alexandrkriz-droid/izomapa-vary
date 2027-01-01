// Petra Velikého 2131 – zahradní terasa s posezením v úrovni silnice, NENÍ to běžný dům. Plošina na opěrných zdech (za ní svah
// padá o ~4 m), béžový stan na SZ konci, tmavá paluba se světlými stoly, písková dlažba, růžovomodrý slunečník u silnice
// a hnědočervený přístřešek na JZ straně. Podle ortofota a laseru (povrch 417,2 m n. m., rovný). Fotka z ulice není:
// výšky stanu, slunečníku a přístřešku a podoba opěrných zdí a zábradlí jsou odhad.
export default function (M, K) {
  const F = K.F, P = K.pudorys(0, F, 0.1), OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const st = (dx, dy) => F.st(1161.36 + dx - OX, 1183.97 + dy - OY);                  // posun od středu v metrech (V, S) z ortofota
  const KAM = '#8f8a80', PISEK = '#cdbf9c', TMA = '#3f4247', KOV = '#3a3d41', zima = K.sezona === 'winter';
  const se = K.hrany(F, P).filter((e) => e.sv === 'JV' || e.sv === 'J')[0], H = (se ? Math.max(K.vyskaF(F, ...se.A), K.vyskaF(F, ...se.B)) : 0.5) + 0.12;
  K.hranol(F, P, K.dno - 1, H, KAM, { vicko: PISEK });
  for (const e of K.hrany(F, P)) {
    const D = F.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0])), ul = e === se || (se && e.i === se.i);
    K.pasy(F, e.A, e.B, K.dno, H - 0.2, 0.55, '#7d786f');
    K.box(D, 0, e.L, -0.1, 0.25, H - 0.15, H + 0.08, '#b5b0a4');
    const u1 = ul ? e.L * 0.45 : e.L;                                              // k silnici je vstup
    K.box(D, 0, u1, 0.03, 0.1, H + 0.95, H + 1.03, KOV); K.box(D, 0, u1, 0.04, 0.09, H + 0.5, H + 0.55, KOV);
    for (let u = 0.1; u < u1; u += 0.6) K.box(D, u - 0.04, u + 0.04, 0.03, 0.1, H, H + 1.0, KOV);
  }
  const ctv = (c, a, h, col) => K.quad('X', F, [c[0] - a, c[1] - a, h], [c[0] + a, c[1] - a, h], [c[0] + a, c[1] + a, h], [c[0] - a, c[1] + a, h], col);
  const stul = (s, t, c = '#e6e3da') => { K.box(F.sub(s, t), -0.4, 0.4, -0.4, 0.4, H + 0.68, H + 0.76, c); K.box(F.sub(s, t), -0.06, 0.06, -0.06, 0.06, H, H + 0.68, KOV);
    for (const [a, b] of [[0.7, 0], [-0.7, 0]]) K.box(F.sub(s + a, t + b), -0.2, 0.2, -0.2, 0.2, H, H + 0.45, c); };
  const strecha = (c, a, b, h0, h1, col, nohy = true, C2) => {                          // stanová stříška nad obdélníkem
    const q = [[-a, -b], [a, -b], [a, b], [-a, b]].map(([s, t]) => [c[0] + s, c[1] + t]);
    for (let i = 0; i < 4; i++) { const A = q[i], B = q[(i + 1) % 4], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      K.tri('X', F, [...A, h0], [...B, h0], [c[0], c[1], h1], i % 2 ? K.sv(col, 0.92) : col);
      if (C2) { const w = (p, k) => [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k, h1 + (h0 - h1) * k + 0.03]; K.tri('X', F, w(A, 0.9), w(B, 0.9), w(m, 0.45), C2); }
      K.quad('X', F, [...A, h0 - 0.22], [...B, h0 - 0.22], [...B, h0], [...A, h0], K.sv(col, 0.85));
      if (nohy) K.box(F.sub(...A), -0.05, 0.05, -0.05, 0.05, H, h0, '#d9d6cc'); }
  };
  // tmavá paluba se světlými stoly
  const B = st(1.15, 2.06); ctv(B, 1.8, H + 0.05, TMA);
  for (const [a, b] of [[-0.85, -0.9], [0.95, -0.9], [-0.85, 0.9], [0.95, 0.9]]) stul(B[0] + a, B[1] + b);
  const S = st(4.1, -0.9); stul(S[0] - 0.4, S[1] + 0.9, '#cfa878'); stul(S[0] + 0.9, S[1] - 0.6, '#cfa878');
  // béžový stan na SZ konci
  strecha(st(-1.3, 4.7), 1.9, 2.1, H + 2.3, H + 3.3, '#e3c98e');
  // slunečník u silnice (v zimě složený)
  const U = st(0.6, -3.1); K.box(F.sub(...U), -0.05, 0.05, -0.05, 0.05, H, H + 2.8, '#d9d6cc');
  if (zima) K.jehlan(F, U[0], U[1], 0.22, 0.05, H + 1.2, H + 2.8, 6, '#7f86a0', { buf: 'X' });
  else strecha(U, 1.45, 1.45, H + 2.25, H + 2.95, '#8890ad', false, '#d9a0a8');
  // hnědočervený přístřešek s barem na JZ straně
  const R = st(-1.9, -0.9), s0 = R[0] - 1.9, s1 = R[0] + 1.9, t0 = Math.max(R[1] - 1.3, Math.min(...P.map((p) => p[1])) + 0.3), t1 = t0 + 2.3;
  K.box(F, s0 + 0.15, s1 - 0.15, t0 + 0.1, t0 + 0.9, H, H + 1.1, '#6b4a32', { top: '#a98a62' });
  for (const s of [s0 + 0.1, s1 - 0.1]) for (const t of [t0 + 0.1, t1 - 0.1]) K.box(F.sub(s, t), -0.06, 0.06, -0.06, 0.06, H, H + 2.4, '#5c4130');
  K.quad('R', F, [s0, t0 - 0.1, H + 2.35], [s1, t0 - 0.1, H + 2.35], [s1, t1, H + 2.85], [s0, t1, H + 2.85], '#7d4c43', [0, 0, 0, 0]);
  K.box(F, s0, s1, t0 - 0.12, t0 - 0.04, H + 2.15, H + 2.4, '#6a3f37');
}
