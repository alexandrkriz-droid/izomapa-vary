// Nová louka 284: úzký světle šedobílý dům mezi 281 (SV, úzká mezera) a žlutým č. p. 285 (JZ). Průčelí k SZ: parter s výlohami,
// mezanin a 4 patra; mělký střední arkýř, po stranách průběžné balkony s bílými plnými parapety, nahoře lodžie s pilířky
// a balustráda, nad ní tmavá mansarda s trojicí vikýřů, střešními okny a horním plechovým vikýřem, vzadu odstupněná světle šedá
// plechová střecha se skleněným světlíkem. Podle Commons 242 (shora od SZ), ortofota a laseru (střecha 26–27,4 m nad nábřežím).
// Rámec G: s podél průčelí od SV rohu (u 281) k JZ (u 285), t dovnitř bloku, h nad chodníkem Nové louky.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const A0 = [1361.86 - OX, 742.6 - OY], B0 = [1352.55 - OX, 738.79 - OY], ANG = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]);
  const zs = 0.18 - M.g, G = K.svet.sub(A0[0], A0[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5), L = 10.06;
  const ZED = '#d3d8d9', BILA = '#ecebe6', SOKL = '#8f9294', SKLO = '#3b4552', SKLO2 = '#2c343e', STR = '#4e5259', PLECH = '#8b949b', ZADNI = '#d8d6cf', ZAB = '#50565b';
  const E = 19.6, F0 = (i) => 6.4 + 3.3 * i;
  const box = (s0, s1, t0, t1, h0, h1, col, o) => K.box(G, s0, s1, t0, t1, h0, h1, col, o);

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: PLECH });
  // pravý (JZ) a levý (SV) bok a záď jako lomené čáry s(t) podle půdorysu
  const zad = P.filter((p) => p[1] > 8), z0 = zad.reduce((a, b) => (a[0] < b[0] ? a : b)), z1 = zad.reduce((a, b) => (a[0] > b[0] ? a : b));
  const sL = (t) => z0[0] * t / z0[1], sR = (t) => L + (z1[0] - L) * t / z1[1];

  // ===== průčelí
  const A = [0, 0], B = [L, 0], C0 = 3.1, C1 = 7.0, OS = [1.6, 5.05, 8.5];
  K.okna(G, A, B, { pozice: OS, pocet: 3, sirka: 2.6, rady: [[0.5, 2.7]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8 });
  box(0.4, L - 0.4, -0.35, 0.02, 2.8, 3.7, K.sv(ZED, 0.92));
  K.okna(G, A, B, { pozice: OS, pocet: 3, sirka: 1.8, rady: [[4.2, 5.6]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: BILA });
  box(0, L, -0.35, 0.02, 6.0, 6.35, BILA);
  box(C0, C1, -0.5, 0.02, 6.35, F0(3), ZED);
  K.okna(G, [C0, -0.5], [C1, -0.5], { pocet: 1, sirka: 1.8, rady: [0, 1, 2].map((i) => [F0(i) + 0.85, F0(i) + 2.45]), sklo: SKLO, ram: BILA, ramS: 0.14, parapet: false, pricle: BILA });
  for (const [u, s0, s1] of [[1.6, 0.15, C0], [8.5, C1, L - 0.15]]) {
    box(s0, s1, -0.02, 0.02, 6.4, E - 0.4, K.sv(ZED, 0.86));                      // zastíněná plocha za balkony
    K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: 1.9, rady: [0, 1, 2, 3].map((i) => [F0(i) + 0.3, F0(i) + 2.5]), sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: BILA });
    for (const i of [0, 1, 2, 3]) {
      box(s0, s1, -0.8, 0.02, F0(i) - 0.25, F0(i) + 0.05, BILA);
      box(s0, s1, -0.8, -0.72, F0(i) + 0.05, F0(i) + 0.45, BILA); box(s0, s1, -0.79, -0.74, F0(i) + 0.45, F0(i) + 0.95, ZAB);
    }
  }
  box(C0, C1, -0.8, 0.02, F0(3) - 0.25, F0(3) + 0.05, BILA);
  K.okna(G, A, B, { pozice: [5.05], pocet: 1, sirka: 1.8, rady: [[F0(3) + 0.4, F0(3) + 2.5]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: BILA });
  for (const u of [0.15, C0, C1, L - 0.15]) box(u - 0.14, u + 0.14, -0.75, 0.02, F0(3), E - 0.35, BILA);
  box(0, L, -0.85, 0.02, E - 0.4, E, BILA);
  K.balustrada(G, [C0, -0.7], [C1, -0.7], E, 0.95, BILA, { krok: 0.35 });

  // ===== mansarda do ulice, za ní odstupněná plechová střecha
  const H1 = E + 3.6, H2 = E + 6.4, H3 = E + 7.4, HZ = E + 5.0, T1 = 1.2, T2 = 4.6, T3 = 7.0, T4 = 11.6, TZ = z1[1];
  const aw = [1, G.P(0, 0, H2)[1], G.P(0, 0, E)[1], 0];
  const pas = (ta, ha, tb, hb, col, w) => K.quad('R', G, [sL(ta), ta, ha], [sR(ta), ta, ha], [sR(tb), tb, hb], [sL(tb), tb, hb], col, w);
  pas(-0.1, E, T1, H1, STR, aw); pas(T1, H1, T2, H2, STR, aw); pas(T2, H2, T3, H3, PLECH); pas(T3, H3, T4, H3 - 0.4, PLECH);
  const kon = [[-0.1, E], [T1, H1], [T2, H2], [T3, H3], [T4, H3 - 0.4], [T4, HZ]];
  for (const f of [sL, sR]) {                                                    // štítové zdi k sousedům
    const tz = f === sL ? z0[1] : z1[1], pts = [...kon, [tz, HZ - 0.8]];
    for (let i = 0; i + 1 < pts.length; i++) if (pts[i + 1][0] - pts[i][0] > 0.01) K.quad('X', G, [f(pts[i][0]), pts[i][0], E - 0.1], [f(pts[i + 1][0]), pts[i + 1][0], E - 0.1], [f(pts[i + 1][0]), pts[i + 1][0], pts[i + 1][1]], [f(pts[i][0]), pts[i][0], pts[i][1]], ZADNI);
  }
  K.quad('X', G, [sR(T4), T4, HZ], [sL(T4), T4, HZ], [sL(T4), T4, H3 - 0.4], [sR(T4), T4, H3 - 0.4], ZADNI);
  K.quad('R', G, [sL(T4), T4, HZ], [sR(T4), T4, HZ], [...z1, HZ - 0.8], [...z0, HZ - 0.8], PLECH);
  K.quad('X', G, [...z1, E - 0.1], [...z0, E - 0.1], [...z0, HZ - 0.8], [...z1, HZ - 0.8], ZADNI);
  box(5.7, 8.7, 7.4, 10.4, H3 - 0.3, H3 + 0.35, '#7f888d', { top: '#a3bdc0' });     // skleněný světlík
  box(2.2, 4.6, 7.8, 11.0, H3 - 0.3, H3 + 0.25, PLECH, { top: K.sv(PLECH, 1.1) });
  for (const t of [2.4, 6.2]) box(0.05, 0.75, t, t + 1.4, H1, H3 + 0.9, BILA);          // bílé komíny u 281
  // vikýře: krajní a široký střední pod společnou plechovou stříškou, horní plechový, střešní okna
  box(0.7, 2.9, 0.1, 2.6, E, E + 2.5, BILA, { top: PLECH }); box(7.2, 9.4, 0.1, 2.6, E, E + 2.5, BILA, { top: PLECH });
  box(C0, C1, -0.2, 2.8, E, E + 3.0, BILA, { top: PLECH });
  K.okna(G, [0, 0.1], [L, 0.1], { pozice: [1.8, 8.3], pocet: 2, sirka: 1.1, rady: [[E + 0.7, E + 2.1]], sklo: SKLO, ram: null, parapet: false, pricle: BILA });
  K.okna(G, [0, -0.2], [L, -0.2], { pozice: [5.05], pocet: 1, sirka: 1.8, rady: [[E + 0.9, E + 2.4]], sklo: SKLO, ram: null, parapet: false, pricle: BILA });
  box(3.8, 6.4, 2.2, 5.6, H1, H2 + 0.2, PLECH);
  K.okna(G, [0, 2.2], [L, 2.2], { pozice: [5.1], pocet: 1, sirka: 2.1, rady: [[H1 + 0.9, H1 + 1.9]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  for (const u of [1.5, 2.8, 7.3, 8.6]) {                                          // střešní okna
    const k = (H2 - H1) / (T2 - T1), q = (t) => H1 + (t - T1) * k + 0.08;
    K.quad('X', G, [u - 0.35, 2.3, q(2.3)], [u + 0.35, 2.3, q(2.3)], [u + 0.35, 3.3, q(3.3)], [u - 0.35, 3.3, q(3.3)], '#c3ced4');
  }
  // záď do svahu
  const LZ = Math.hypot(z1[0] - z0[0], z1[1] - z0[1]), poz = [0.18, 0.5, 0.82].map((q) => q * LZ);
  K.okna(G, z1, z0, { pozice: poz, pocet: 3, sirka: 1.2, rady: [[4.0, 5.6], ...[0, 1, 2, 3].map((i) => [F0(i) + 0.85, F0(i) + 2.45]), [E + 0.8, E + 2.4]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
}
