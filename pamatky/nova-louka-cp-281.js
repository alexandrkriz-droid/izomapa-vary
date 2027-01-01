// Nová louka 281: velký nárožní blok mezi divadlem (SV, přes uličku) a č. p. 284 (JZ). Průčelí k SZ do ulice a k řece: šedobílé,
// s lososově oranžovými poli v ose 2. a 3. patra, 5 skupin oken (dvojokna – trojokno – dvojokna – trojokno – dvojokna), parter
// s výlohami a 5 pater, v nejvyšším průběžná lodžie mezi pilířky, balkonky s vínovými deskami. Taška ve tvaru L (SZ a SV strana)
// s volskými oky, uvnitř bloku tmavé ploché střechy se světlíky, na JZ šikmá plechová plocha za nízkou zdí.
// Podle Commons (242 shora od SZ), ortofota a laseru (hřeben 408,8 m n. m. = 28,4 m nad nábřežím). JV a J strana je odhad.
// Rámec G: s podél průčelí od SV nároží k JZ (0..25,85), t dovnitř bloku (k JV), h nad chodníkem Nové louky.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const A0 = [1386.86 - OX, 753.83 - OY], B0 = [1363.31 - OX, 743.17 - OY], ANG = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]);
  const zs = 0.25 - M.g, G = K.svet.sub(A0[0], A0[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5), L = 25.85;
  const ZED = '#dfdbd3', BILA = '#ece8e0', LOS = '#d2906f', SOKL = '#a19c94', SKLO = '#3b4552', SKLO2 = '#2c343e', VINO = '#7d4038';
  const TASKY = '#b25c3c', PLOCHA = '#565a5e', PLECH = '#5f666b', ZADNI = '#d9d4ca', ZAB = '#8d9294';
  const E = 23.2, R = E + 5.2, D = E + 4.9;
  const box = (s0, s1, t0, t1, h0, h1, col, o) => K.box(G, s0, s1, t0, t1, h0, h1, col, o);

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.5);
  K.hranol(G, P, DNO, 0.6, SOKL, { vicko: false });
  K.hranol(G, P, 0.6, E, ZED, { vicko: PLOCHA });

  // ===== průčelí
  const A = [0, 0], B = [L, 0], F0 = (i) => 4.8 + 3.68 * i;                      // podlahy pater
  const SKUP = [[1.8, 3.3], [6.1, 7.6, 9.1], [11.9, 13.4], [16.5, 18.0, 19.5], [22.4, 23.9]];
  K.okna(G, A, B, { pozice: [2.6, 7.6, 12.7, 18.0, 23.2], pocet: 5, sirka: 2.9, rady: [[0.7, 3.5]], sklo: SKLO2, ram: '#b9a79c', ramS: 0.2, parapet: false, sviti: 0.8 });
  for (const [u0, u1] of [[4.2, 11.0], [14.4, 21.4]]) box(u0, u1, -0.05, 0.02, F0(1) - 0.3, F0(3) - 0.35, LOS);
  for (const [u0, u1] of [[0.02, 0.9], [L - 0.9, L - 0.02]]) box(u0, u1, -0.05, 0.02, F0(1) - 0.3, F0(3) - 0.35, LOS);
  for (const [u0, u1] of [[4.2, 5.2], [10.0, 11.0], [14.4, 15.5], [20.5, 21.4]]) box(u0, u1, -0.05, 0.02, F0(3) + 0.5, F0(4) - 0.35, LOS);
  const vse = SKUP.flat();
  K.okna(G, A, B, { pozice: vse, pocet: vse.length, sirka: 0.95, rady: [0, 1, 2, 3].map((i) => [F0(i) + 0.85, F0(i) + 2.7]), sklo: SKLO, ram: BILA, ramS: 0.13, parapet: false, pricle: BILA, od: 0.07 });
  // nejvyšší patro: krajní dvojokna, uprostřed průběžná lodžie mezi pilířky
  const kr = [...SKUP[0], ...SKUP[4]];
  K.okna(G, A, B, { pozice: kr, pocet: 4, sirka: 0.95, rady: [[F0(4) + 0.8, F0(4) + 2.6]], sklo: SKLO, ram: BILA, ramS: 0.13, parapet: false, pricle: BILA, od: 0.07 });
  box(4.9, 20.6, -0.05, 0.02, F0(4) + 0.3, E - 0.6, K.sv(LOS, 0.78));
  K.okna(G, A, B, { pozice: [6.5, 9.6, 12.75, 15.9, 19.0], pocet: 5, sirka: 1.7, rady: [[F0(4) + 0.35, F0(4) + 2.6]], sklo: SKLO2, ram: null, parapet: false, od: 0.08 });
  for (const u of [4.9, 8.05, 11.2, 14.3, 17.45, 20.6]) box(u - 0.17, u + 0.17, -0.3, 0.02, F0(4) + 0.2, E - 0.5, BILA);
  // římsy
  for (const [h, v, k] of [[4.3, 0.35, 0.3], [F0(1) - 0.45, 0.18, 0.12], [F0(3) - 0.35, 0.3, 0.2], [F0(4) - 0.35, 0.5, 0.3]]) box(-0.02, L + 0.02, -k, 0.02, h, h + v, BILA);
  K.rimsa(G, P, E - 0.45, 0.45, 0.45, BILA);
  // balkonky
  const balkon = (u, w, h) => { box(u - w / 2, u + w / 2, -0.85, 0.02, h - 0.3, h, VINO); box(u - w / 2, u + w / 2, -0.85, -0.8, h, h + 0.9, ZAB); for (const q of [-1, 1]) box(u + q * w / 2 - 0.03, u + q * w / 2 + 0.03, -0.85, 0, h, h + 0.9, ZAB); };
  for (const u of [7.6, 18.0]) { balkon(u, 5.4, F0(0) + 0.15); balkon(u, 2.7, F0(2) + 0.1); }
  for (const u of [2.55, 23.15]) { balkon(u, 3.2, F0(1) + 0.1); balkon(u, 3.2, F0(3) + 0.1); }
  balkon(12.65, 3.0, F0(3) + 0.1);

  // ===== boky a dvůr (SV k divadlu, J a JV do svahu)
  for (const e of K.hrany(G, P)) {
    if (e.L < 3 || e.n[1] < -0.8 || e.n[0] > 0.9) continue;                        // průčelí a stěna do úzké mezery k 284
    const n = Math.max(1, Math.floor((e.L - 1) / 3.0)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    const [mx, my] = [(e.A[0] + e.B[0]) / 2 + e.n[0] * 1.5, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.5], tz = K.vyskaF(G, mx, my);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.2, rady: [[1.4, 3.3], ...[0, 1, 2, 3, 4].map((i) => [F0(i) + 0.85, F0(i) + 2.6])].filter(([h]) => h > tz + 0.7), sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
  }

  // ===== střecha: tašková valba ve tvaru L, uvnitř ploché plochy
  const aw = [1, G.P(0, 0, R)[1], G.P(0, 0, E)[1], 0], o = 0.45, r = 7;
  const JV = [0.43, 32.1], J = [16.4, 25.9], JZ = [27.85, 19.25];
  const naJ = (s) => (s < J[0] ? JV[1] + (J[1] - JV[1]) * (s - JV[0]) / (J[0] - JV[0]) : J[1] + (JZ[1] - J[1]) * (s - J[0]) / (JZ[0] - J[0]));
  const Rn = [r, r, R], Rj = [r, naJ(r), R], Rz = [19.3, r, R], EN = [-o, -o, E], EZ = [L + 0.3, -o, E], EJ = [-o + 0.4, JV[1] + 0.2, E], W2 = [26.75, 9.2, E];
  K.quad('R', G, EN, EZ, Rz, Rn, TASKY, aw);
  K.quad('R', G, EJ, EN, Rn, Rj, TASKY, aw);
  K.tri('R', G, EZ, W2, Rz, TASKY, aw);
  K.deska(G, [[r, r], [19.3, r], [19.3, naJ(19.3)], J, [r, naJ(r)]], D, PLOCHA, { buf: 'R' });
  const Z1 = [19.3, naJ(19.3), D - 0.3], Z2 = [JZ[0], JZ[1], E + 1.9], Z3 = [26.75, 9.2, E + 1.9], Z4 = [19.3, 7.4, D - 0.3];
  K.quad('R', G, Z4, Z3, Z2, Z1, PLECH);
  K.quad('X', G, W2, Z3, Z4, Rz, ZADNI);                                         // zeď JZ křídla nad valbou
  K.quad('X', G, [JZ[0], JZ[1], E], [Z3[0], Z3[1], E], Z3, Z2, ZADNI);
  K.quad('X', G, [JZ[0], JZ[1], E], [19.3, naJ(19.3), E], Z1, Z2, ZADNI);
  K.quad('X', G, [19.3, naJ(19.3), E], [...J, E], [...J, D], [19.3, naJ(19.3), D], ZADNI);
  K.quad('X', G, [...J, E], [r, naJ(r), E], [r, naJ(r), D], [...J, D], ZADNI);
  K.tri('X', G, [r, naJ(r), E], [...JV, E], Rj, ZADNI);
  K.box(G, 18.95, 19.6, 7.2, 14.5, D - 0.4, D + 0.35, TASKY, { buf: 'R' });        // tašková hrana nad JZ křídlem
  box(r - 0.15, 19.3, r - 0.1, r + 0.2, R - 0.35, R + 0.05, K.sv(TASKY, 0.85));
  // světlíky a nástavby na ploché střeše
  box(12.3, 16.2, 9.5, 12.4, D, D + 0.5, '#7b8286', { top: '#8fa3ad' });
  box(13.0, 17.4, 17.2, 19.8, D, D + 0.7, '#7b8286', { top: '#8fa3ad' });
  box(9.2, 11.8, 18.2, 20.4, D, D + 1.2, PLECH);
  for (const [s, t] of [[8.6, 13.0], [9.0, 24.0], [17.6, 14.6]]) box(s - 0.3, s + 0.3, t - 0.3, t + 0.3, D, D + 1.0, '#9a9d9f');
  box(23.0, 23.8, 15.2, 16.0, E + 2.8, E + 4.4, '#8e9295');
  // volská oka v taškách: fX(podél, do svahu) → [s, t]
  const oko = (fX, u, d) => {
    const w = 1.25, v = 0.75, k = r / (R - E), h0 = E + d / k, n = 8, ob = [];
    for (let i = 0; i <= n; i++) { const q = i / n; ob.push([u - w + 2 * w * q, v * Math.pow(Math.sin(Math.PI * q), 1.5)]); }
    for (let i = 0; i < n; i++) {
      const [u0, z0] = ob[i], [u1, z1] = ob[i + 1], b = (uu, z) => [...fX(uu, d + z * k + 0.02), h0 + z + 0.03], f = (uu, z) => [...fX(uu, d - 0.05), h0 + z + 0.03];
      K.quad('R', G, f(u0, z0), f(u1, z1), b(u1, z1), b(u0, z0), K.sv(TASKY, 0.9));
      K.quad('X', G, f(u0, 0), f(u1, 0), f(u1, z1), f(u0, z0), Math.abs((i + 0.5) / n - 0.5) < 0.27 ? SKLO2 : K.sv(TASKY, 0.7));
    }
  };
  for (const u of [8.4, 13.1, 17.8]) oko((a, d) => [a, d], u, 1.9);
  for (const t of [9.5, 14.5, 19.5, 24.5, 28.5]) oko((a, d) => [d, a], t, 1.9);
}
