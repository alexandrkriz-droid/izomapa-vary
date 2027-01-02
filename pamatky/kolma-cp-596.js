// Kolmá 596, domek pod č. p. 166: oranžová sedlová střecha, západní štít zpola bílý a zpola béžový s obdélníkovými poli
// a dvěma pásy oken. Podle fotek 020, 019 a 018, ortofota a mračna DMP 1G (hřeben 3,4 m nad okapem, zeď k okapu asi 5–6 m nad zahradou).
// V terénu mapy je svah mírnější než ve skutečnosti, výška je proto měřená od zahrady u domu, ne absolutně. J a V strana jsou odhad.
// Rámec G: s od SV rohu k SZ, t k jihu, h nad úrovní zahrady u západního štítu.
export default function (M, K) {
  const O = [1673.96, 958.69], Q = [1665.93, 957.17], Z = 19.0, TOL = 0.1;
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]), L = Math.hypot(Q[0] - O[0], Q[1] - O[1]);
  const G = K.svet.sub(O[0] - OX, O[1] - OY, ANG, Z - M.g), DNO = K.dno - (Z - M.g) - 0.8;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), TOL), SKLO = '#3b4552', BILA = '#ece6d8';
  const E = 5.8, V = 3.4, D = 8.05, TH = 4.02, BEZ = '#bda67f', BI = '#efede6', STR = '#b5532d';
  const SV = [0, 0], SZ = [L, 0], JZ = [8.67, 8.25], JV = [-1.24, 7.89], hr = (t) => E + V * (1 - Math.abs(t - TH) / TH);
  K.hranol(G, P, DNO, E, BI, { vicko: false });
  const W = G.sub(SZ[0], SZ[1], Math.atan2(JZ[1], JZ[0] - L)), LW = Math.hypot(JZ[0] - L, JZ[1]);
  // štíty a střecha (boky se k jihu rozbíhají podle půdorysu)
  const m = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], HV = m(SV, JV), HZ = m(SZ, JZ);
  K.tri('X', G, [...SZ, E], [...JZ, E], [...HZ, E + V - 0.1], BI); K.tri('X', G, [...SV, E], [...JV, E], [...HV, E + V - 0.1], BI);
  const x = 0.4, aw = [1, G.P(0, 0, E + V)[1], G.P(0, 0, E - 0.4)[1], 0], dh = V / TH * x;
  const a = [SV[0] - 0.3, -x, E - dh], b = [SZ[0] + x, -x, E - dh], c = [JZ[0] + x, JZ[1] + x, E - dh], d = [JV[0] - 0.3, JV[1] + x, E - dh], h1 = [HV[0] - 0.3, HV[1], E + V], h2 = [HZ[0] + x, HZ[1], E + V];
  K.quad('R', G, a, b, h2, h1, STR, aw); K.quad('R', G, c, d, h1, h2, STR, aw);
  // západní štít: béžová jižní polovina, pole a pásy oken
  K.profil(W, [0, 0], [LW, 0], [[3.3, DNO], [LW - 0.02, DNO], [LW - 0.02, E - 0.05], [LW / 2, E + V - 0.15], [3.3, hr(3.3) - 0.15]], 0.04, BEZ);
  const pole = (u0, u1, h0, h1, col) => K.box(W, u0, u1, -0.08, 0, h0, h1, col);
  pole(0.9, 2.5, 2.5, 3.7, '#cdbfb2'); pole(2.7, 3.15, 3.75, 5.5, '#cdbfb2'); pole(3.15, 4.9, 3.75, 5.5, BI); pole(6.3, 6.95, 3.5, 5.3, BI);
  for (const [u0, u1, h0, h1, n] of [[2.75, 5.7, 5.7, 7.0, 6], [3.25, 5.0, 2.35, 3.6, 3]]) {
    pole(u0 - 0.08, u1 + 0.08, h0 - 0.12, h1 + 0.08, BI);
    const k = (u1 - u0) / n; K.okna(W, [0, 0], [LW, 0], { pozice: Array.from({ length: n }, (_, i) => u0 + k * (i + 0.5)), pocet: n, sirka: k - 0.14, rady: [[h0, h1]], sklo: SKLO, ram: null, parapet: false, od: 0.11 });
  }
  pole(LW / 2 - 0.2, LW / 2 + 0.2, 7.85, 8.25, '#2a2d33');
  const ok = (A, B, poz, rady) => K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka: 1.0, rady, sklo: SKLO, ram: '#fbf9f3', ramS: 0.12, parapet: true, pricle: BILA });
  ok(JZ, JV, [2.2, 5.0, 7.8], [[3.4, 4.8]]); ok(JZ, JV, [2.2], [[0.9, 2.1]]); ok(SV, SZ, [2.0, 4.1, 6.2], [[3.2, 4.6]]);
  K.box(G, 1.5, 2.2, 5.0, 5.7, 7.2, 10.4, '#b9a98e'); K.box(G, 1.42, 2.28, 4.92, 5.78, 10.4, 10.55, '#8a8176');
  for (const [s, t] of [[2.9, 4.9], [6.4, 6.3]]) K.quad('X', G, [s - 0.35, t - 0.4, hr(t - 0.4) + 0.12], [s + 0.35, t - 0.4, hr(t - 0.4) + 0.12], [s + 0.35, t + 0.4, hr(t + 0.4) + 0.12], [s - 0.35, t + 0.4, hr(t + 0.4) + 0.12], '#6f7a82');
}
