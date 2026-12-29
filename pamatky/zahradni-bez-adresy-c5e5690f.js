// Zadní křídlo bez adresy (oid c5e5690f) mezi č. p. 719 a křídlem č. p. 2169. Šedá plechová střecha klesající k SZ (do dvora) se třemi
// malými pultovými vikýři a řadou střešních oken, u styku s č. p. 719 hluboká obdélná světlíková šachta. Hladké světle krémové stěny
// s málo okny (odhad, starší fotka 104 ukazuje na tomto místě skoro slepou zeď s řádkem okének pod okapem). Podle ortofota a laseru
// DMP 1G (23,0 m u č. p. 2169, ~21,3 m u dvora, šachta ~7 m nad ulicí). Rámec G: s od křídla 2169 k SZ,
// t od zadní stěny č. p. 719 do svahu, h jako u č. p. 719 (nad ulicí za polovinou jeho průčelí).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1071.99, 1459.3), Q = w(1034.35, 1478.7), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.max(ul(21), ul(41.4) - 0.3) - M.g, G = K.svet.sub(O[0], O[1], ANG, zs).sub(0, 15, -0.04), DNO = Math.min(K.dno - zs, -0.8);
  const D = 15.35;
  const ZAD = '#e9e0cc', PL = '#7a848c', PL3 = '#5d6770', SKLO = '#3b4552', BILA = '#f2efe6', SOKL = '#a09a8c', TMA = '#45484c';
  const T0 = -0.35, S1 = 7.35, H0 = 22.9, H1 = 21.3, P = K.ccw(K.doRamu(G, M.budovy[0].p)), sv = (s) => H0 + (H1 - H0) * s / S1;
  const SA = [1.6, 5.4], ST = [0.3, 3.1];                                     // šachta
  K.hranol(G, P, DNO, 4.0, SOKL, { vicko: false }); K.hranol(G, P, 4.0, 20.6, ZAD, { vicko: false });
  // rohy půdorysu z dat (mírně zkosený): pt převede s 0..S1, t T0..D na skutečný obrys
  const [JV0, JV1, SZ1, SZ0] = [[1064.85, 1446.11], [1057.78, 1432.64], [1050.8, 1435.69], [1058.43, 1449.42]].map(([x, y]) => G.st(...w(x, y)));
  const pt = (s, t) => { const u = s / S1, v = (t - T0) / (D - T0); return [0, 1].map((i) => (JV0[i] * (1 - u) + SZ0[i] * u) * (1 - v) + (JV1[i] * (1 - u) + SZ1[i] * u) * v); };
  const kus = (s0, s1, t0, t1) => K.quad('R', G, [...pt(s0, t0), sv(s0)], [...pt(s1, t0), sv(s1)], [...pt(s1, t1), sv(s1)], [...pt(s0, t1), sv(s0)], PL);
  kus(0, S1 + 0.2, ST[1], D + 0.2); kus(0, SA[0], T0, ST[1]); kus(SA[1], S1 + 0.2, T0, ST[1]); kus(SA[0], SA[1], T0, ST[0]);
  for (const [a, b, ha, hb] of [[JV0, SZ0, H0, H1], [SZ0, SZ1, H1, H1], [SZ1, JV1, H1, H0], [JV1, JV0, H0, H0]]) K.quad('X', G, [...a, 20.5], [...b, 20.5], [...b, hb], [...a, ha], ZAD);
  { const [a, b] = SA, [c, d] = ST, q = [[a, c], [b, c], [b, d], [a, d]]; for (let i = 0; i < 4; i++) { const u = q[i], v = q[(i + 1) % 4]; K.quad('X', G, [...u, 9], [...v, 9], [...v, sv(v[0]) + 0.15], [...u, sv(u[0]) + 0.15], K.sv(ZAD, 0.8)); } K.deska(G, q, 9, TMA); }
  for (let t = 4.5; t < D; t += 1.7) K.tram(G, [...pt(0, t), H0 + 0.02], [...pt(S1, t), H1 + 0.02], 0.07, 0.06, PL3);
  K.tram(G, [...pt(S1 + 0.15, T0), H1 - 0.1], [...pt(S1 + 0.15, D), H1 - 0.1], 0.18, 0.18, '#c9c6bb');
  for (const t of [5.8, 9.2, 12.6]) {                                                  // pultové vikýře k SZ
    K.box(G, 5.0, 6.6, t - 0.9, t + 0.9, 21, 22.35, ZAD); K.quad('R', G, [3.0, t - 1.05, sv(3) + 0.12], [6.8, t - 1.05, 22.4], [6.8, t + 1.05, 22.4], [3.0, t + 1.05, sv(3) + 0.12], PL3);
    for (const x of [-0.9, 0.9]) K.tri('X', G, [3.2, t + x, sv(3.2)], [6.6, t + x, sv(6.6)], [6.6, t + x, 22.38], ZAD);
    K.okna(G, [6.6, t - 0.9], [6.6, t + 0.9], { pocet: 1, sirka: 1.1, rady: [[21.6, 22.2]], sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false });
  }
  for (const t of [4.6, 7.5, 10.9, 13.9]) K.quad('X', G, [1.7, t - 0.35, sv(1.7) + 0.07], [2.7, t - 0.35, sv(2.7) + 0.07], [2.7, t + 0.35, sv(2.7) + 0.07], [1.7, t + 0.35, sv(1.7) + 0.07], '#46515b');
  // stěny: do dvora (SZ) a krátká do svahu (JZ)
  K.okna(G, SZ0, SZ1, { pozice: [2.4, 5.4, 8.4, 11.4, 13.6], pocet: 5, sirka: 1.0, rady: [[9.9, 11.6], [14.0, 15.6]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: true, od: 0.05 });
  K.okna(G, SZ0, SZ1, { pozice: [1.6, 3.6, 5.6, 7.6, 9.6, 11.6, 13.6], pocet: 7, sirka: 0.8, rady: [[18.9, 19.7]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.05 });
  K.okna(G, SZ1, JV1, { pozice: [2.0, 5.0], pocet: 2, sirka: 1.0, rady: [[9.9, 11.6], [14.0, 15.6], [18.2, 19.8]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: true, od: 0.05 });
}
