// Nová louka 285/7: žlutý secesně-historizující dům mezi 284 (SV) a Mickiewiczem č. p. 287 (JZ). Průčelí k SZ: parter s výlohami,
// mezanin, 3 patra; středový trojboký arkýř zakončený balkonem a štítem s kruhovým oknem, po stranách kamenné balkony, nad římsou
// dva krajní štítkové vikýře, v oranžové taškové mansardě dvě řady vikýřů, nahoře tmavý plechový pás a plochá střecha se dvěma
// světlíky. Zadní křídlo k JV s terasou. Podle Commons 01 (= 242 shora od SZ), 02 (kousek průčelí od řeky), ortofota a laseru
// (střecha 407,4–408,4 m n. m. = 27–28 m nad nábřežím). Záď je odhad.
// Rámec G: s podél průčelí od SV rohu (u 284) k JZ (u 287), t dovnitř bloku, h nad chodníkem Nové louky.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const A0 = [1352.55 - OX, 738.79 - OY], B0 = [1340.42 - OX, 733.82 - OY], ANG = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]);
  const zs = 0.12 - M.g, G = K.svet.sub(A0[0], A0[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5), L = 13.11;
  const ZED = '#e4d08c', BILA = '#efe8d2', SOKL = '#a39c8c', SKLO = '#3b4552', SKLO2 = '#2c343e', TASKY = '#ad5236', TMAVA = '#4a4e54', PLOCHA = '#5d6165', ZADNI = '#ddd0a8';
  const E = 17.9, F0 = (i) => 6.6 + 3.75 * i, H1 = E + 6.6, H2 = E + 9.7, T1 = 2.6, T2 = 5.2;
  const box = (s0, s1, t0, t1, h0, h1, col, o) => K.box(G, s0, s1, t0, t1, h0, h1, col, o);

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: false });
  // střešní patra: hmota za mansardou má svislé zdi po obvodu půdorysu (štíty k sousedům a záď)
  const Q = P.map(([s, t]) => [s, t < 1 ? T2 : t]), HZ = H2 - 0.6;
  K.hranol(G, Q, E, HZ, ZADNI, { vicko: PLOCHA });
  const aw = [1, G.P(0, 0, H1)[1], G.P(0, 0, E)[1], 0], kL = (t) => { const z = P.filter((p) => p[1] > 5).reduce((a, b) => (a[0] < b[0] ? a : b)); return Math.min(0, z[0]) * t / z[1]; };
  K.quad('R', G, [0, -0.15, E], [L, -0.15, E], [L, T1, H1], [kL(T1), T1, H1], TASKY, aw);
  K.quad('R', G, [kL(T1), T1, H1], [L, T1, H1], [L, T2, H2], [kL(T2), T2, H2], TMAVA);
  K.quad('R', G, [kL(T2), T2, H2], [L, T2, H2], [L, T2 + 2.4, HZ], [kL(T2 + 2.4), T2 + 2.4, HZ], PLOCHA);
  for (const f of [kL, () => L]) {
    const pr = [[0, E], [T1, H1], [T2, H2], [T2 + 2.4, HZ], [T2 + 2.4, E], [0, E]];
    K.quad('X', G, [f(0), 0, E], [f(T1), T1, E], [f(T1), T1, H1], [f(0), 0, E], ZADNI);
    K.quad('X', G, [f(T1), T1, E], [f(T2), T2, E], [f(T2), T2, H2], [f(T1), T1, H1], ZADNI);
    K.quad('X', G, [f(T2), T2, E], [f(pr[3][0]), pr[3][0], E], [f(pr[3][0]), pr[3][0], HZ], [f(T2), T2, H2], ZADNI);
  }

  // ===== průčelí
  const A = [0, 0], B = [L, 0], K0 = 2.25, K1 = 10.85, S = 6.55;
  K.okna(G, A, B, { pozice: [1.7, 5.0, 8.1, 11.4], pocet: 4, sirka: 2.3, rady: [[0.5, 3.1]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.8 });
  K.okna(G, A, B, { pozice: [1.5, 3.6, 5.6, 7.5, 9.5, 11.6], pocet: 6, sirka: 1.35, rady: [[4.3, 5.8]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: BILA });
  box(0, L, -0.2, 0.02, 3.6, 3.85, BILA); box(0, L, -0.4, 0.02, 6.2, 6.6, BILA);
  // trojboký arkýř přes tři patra
  const ARK = [[8.9, 0.1], [4.2, 0.1], [4.7, -0.45], [5.5, -0.95], [7.6, -0.95], [8.4, -0.45]].reverse();
  K.hranol(G, ARK, 6.6, E + 0.1, ZED, { vicko: BILA });
  for (const e of K.hrany(G, ARK)) {
    if (e.n[1] > -0.4 || e.L < 0.8) continue;
    K.okna(G, e.A, e.B, { pocet: 1, sirka: e.L > 1.5 ? 1.15 : 0.5, rady: [0, 1, 2].map((i) => [F0(i) + 0.85, F0(i) + 2.75]), sklo: SKLO, ram: BILA, ramS: 0.13, parapet: false, pricle: e.L > 1.5 ? BILA : null });
  }
  for (const h of [F0(1) - 0.4, F0(2) - 0.4, E - 0.45]) K.rimsa(G, ARK, h, 0.35, 0.15, BILA);
  for (const u of [K0, K1]) {
    K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: 1.8, rady: [0, 1, 2].map((i) => [F0(i) + 0.4, F0(i) + 2.75]), sklo: SKLO, ram: BILA, ramS: 0.16, parapet: false, pricle: BILA });
    [0, 1, 2].forEach((i) => {
      const w = i < 2 ? 1.9 : 1.35, s0 = Math.max(0.15, u - w), s1 = Math.min(L - 0.15, u + w);
      box(s0, s1, -0.85, 0.02, F0(i) - 0.2, F0(i) + 0.08, BILA); K.balustrada(G, [s0, -0.75], [s1, -0.75], F0(i) + 0.08, 0.85, BILA, { krok: 0.3 });
    });
  }
  box(0, L, -0.45, 0.02, E - 0.4, E, BILA);
  // balkon nad arkýřem a středový štít s kruhovým oknem
  K.balustrada(G, [5.2, -0.9], [7.9, -0.9], E + 0.1, 0.8, BILA, { krok: 0.3 });
  const W0 = 4.5, sp = [[0, 0], [0, 2.9], [0.35, 3.3], [0.9, 3.5], [1.25, 4.2], [1.55, 5.3], [1.8, 5.9], [2.05, 6.8]];
  const pf = [...sp, ...sp.slice().reverse().map(([u, h]) => [4.1 - u, h])].map(([u, h]) => [u, E + h]);
  K.profil(G, [W0, 0], [W0 + 4.1, 0], pf, 0.4, ZED, { od: -0.25 });
  K.lem(G, [W0, 0], [W0 + 4.1, 0], pf.slice(1, -1), BILA, 0.14, 0.6, -0.3);
  box(W0, W0 + 4.1, 0.1, 2.6, E, E + 3.0, ZED);
  K.sedlo(G, W0 + 0.3, W0 + 3.8, 0.2, 3.0, E + 3.0, 2.3, TMAVA, { osa: 't', presah: 0.1, stit: false });
  K.okna(G, [W0, 0], [W0 + 4.1, 0], { pozice: [1.0, 3.1], pocet: 2, sirka: 0.95, rady: [[E + 0.5, E + 2.6]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: BILA, od: 0.18 });
  K.jehlan(G.sub(S, 0), 0, 0, 0.01, 0.01, E, E, 3, ZED);
  for (let i = 0; i < 10; i++) {                                                  // oculus
    const a = i / 10 * Math.PI * 2, b = (i + 1) / 10 * Math.PI * 2, p = (q, r, od) => [S + Math.cos(q) * r, -od, E + 4.15 + Math.sin(q) * r];
    K.tri('X', G, p(0, 0, 0.2), p(a, 0.62, 0.2), p(b, 0.62, 0.2), BILA); K.tri('X', G, p(0, 0, 0.23), p(a, 0.42, 0.23), p(b, 0.42, 0.23), SKLO2);
  }
  // krajní štítkové vikýře
  const vs = [[0, 0], [0, 2.7], [0.3, 3.0], [0.75, 3.2], [1.05, 3.7], [1.2, 4.2], [1.35, 3.7], [1.65, 3.2], [2.1, 3.0], [2.4, 2.7], [2.4, 0]];
  for (const u of [K0, K1]) {
    const s0 = u - 1.2;
    box(s0, s0 + 2.4, 0.05, 1.7, E, E + 2.7, ZED, { top: TMAVA });
    K.profil(G, [s0, 0], [s0 + 2.4, 0], vs.map(([a, h]) => [a, E + h]), 0.3, ZED, { od: -0.1 });
    K.lem(G, [s0, 0], [s0 + 2.4, 0], vs.slice(1, -1).map(([a, h]) => [a, E + h]), BILA, 0.12, 0.45, -0.15);
    K.okna(G, [s0, 0], [s0 + 2.4, 0], { pocet: 1, sirka: 1.25, rady: [[E + 0.4, E + 2.2]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: BILA, od: 0.23 });
  }
  // vikýře v taškách: dva světlé po stranách štítu, výš dvojice tmavých
  const vik = (u, t, w, h, v, col) => { box(u - w / 2, u + w / 2, t, t + v * (T1 / 6.6) + 1.2, h, h + v, col, { top: TMAVA }); K.okna(G, [u - w / 2, t], [u + w / 2, t], { pocet: 1, sirka: w * 0.6, rady: [[h + 0.3, h + v - 0.3]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false }); box(u - w / 2 - 0.1, u + w / 2 + 0.1, t - 0.2, t + 0.9, h + v, h + v + 0.15, TMAVA); };
  for (const u of [3.75, 9.4]) vik(u, 1.0, 1.35, E + 2.7, 1.9, BILA);
  for (const u of [5.5, 7.6]) vik(u, 1.8, 1.25, E + 4.7, 1.8, TMAVA);

  // ===== plochá střecha: dva světlíky, nástavby, terasa zadního křídla
  box(1.6, 5.4, 6.4, 9.0, HZ, HZ + 0.8, '#7f868a', { top: '#c9d3d6' });
  box(7.4, 11.2, 6.4, 9.0, HZ, HZ + 0.8, '#7f868a', { top: '#c9d3d6' });
  const zd = P.filter((p) => p[1] > 14);
  if (zd.length > 1) { const cs = zd.reduce((a, p) => a + p[0], 0) / zd.length, ct = zd.reduce((a, p) => a + p[1], 0) / zd.length; box(cs - 1.0, cs + 1.0, ct - 4.6, ct - 2.6, HZ, HZ + 1.0, '#8b8f91'); }
  for (const e of K.hrany(G, Q)) {                                                // taškový lem zadního křídla kolem terasy (orto)
    if (Math.min(e.A[1], e.B[1]) < 14 || e.L < 1.5 || e.n[0] > 0.8) continue;
    const q = (p, k, h) => [p[0] + e.n[0] * k, p[1] + e.n[1] * k, h];
    K.quad('R', G, q(e.A, 0.45, HZ - 2.2), q(e.B, 0.45, HZ - 2.2), q(e.B, 0.03, HZ + 0.1), q(e.A, 0.03, HZ + 0.1), TASKY, [1, G.P(0, 0, HZ)[1], G.P(0, 0, HZ - 2.2)[1], 0]);
    for (const p of [e.A, e.B]) K.tri('R', G, q(p, 0.45, HZ - 2.2), q(p, 0, HZ - 2.2), q(p, 0.03, HZ + 0.1), TASKY);
  }
  // okna dvorních stěn
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.n[1] < -0.8 || e.n[0] < -0.8 || (e.n[0] > 0.8 && e.A[1] < 6 && e.B[1] < 9)) continue;
    const n = Math.max(1, Math.round((e.L - 0.6) / 2.7)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.1, rady: [[3.6, 5.3], ...[0, 1, 2, 3, 4].map((i) => [F0(i) + 0.85, F0(i) + 2.55])], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
  }
}
