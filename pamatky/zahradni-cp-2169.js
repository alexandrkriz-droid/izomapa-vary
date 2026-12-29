// Zahradní 2169: velká novější dostavba proluky (po roce 2017) s křídlem do svahu. Fotka domu není: půdorys z dat, střecha podle
// orta (světle šedý plech, stupně podél ulice oddělené světlými pruhy, řada vikýřů do ulice, zadní křídlo s řadou šikmých světlíků),
// výška podle sousedů 719 a 653 (406–408 m n. m., laser je starší než stavba), krémové stěny do dvora podle orta, průčelí a počet pater odhad.
// Rámec G: s podél ulice od JV (653) k SZ (719), t dozadu do svahu.
export default function (M, K) {
  const ZED = '#d9dcdc', KREM = '#ebdfc3', BILA = '#f3f0e8', SKLO = '#3d4854', SOKL = '#9b9a97';
  const PLECH = '#868c93', SVETLY = '#989ea4', TMAVY = '#666c73', PRUH = '#e9e6dd';
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  // h = m n. m. − 380 (přímo podle laseru); posun VZ srovná rámec s úrovní ulice v mapě (mapa má terén vyhlazený)
  const VZ = -8.7, O = [1104.75 - OX, 1440.52 - OY], G = K.ramec(O[0], O[1], VZ, Math.atan2(18.78, -32.76));
  const DNO = K.dno + M.g - VZ - 1;
  const okn = (A, B, rady, o = {}) => {                               // okna rovnoměrně po zdi
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), n = o.n || Math.max(1, Math.round(l / (o.roz || 2.6)));
    K.okna(G, A, B, { pozice: o.poz || Array.from({ length: n }, (_, i) => l * (i + 0.5) / n), pocet: o.poz ? o.poz.length : n, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, ...o.k });
  };
  // hmota protažená podél s: řez [[t, h]…], barvy střešních ploch po úsecích, boky (štíty) barvou zdi
  const rez = (s0, s1, r, barvy, bok, od) => {
    for (let i = 0; i + 1 < r.length; i++) K.quad('R', G, [s0, ...r[i]], [s1, ...r[i]], [s1, ...r[i + 1]], [s0, ...r[i + 1]], barvy[i]);
    const t0 = r[0][0], t1 = r[r.length - 1][0], p = [[0, od], ...r.map(([t, h]) => [t - t0, h]), [t1 - t0, od]];
    for (const s of [s0, s1]) K.profil(G, [s, t0], [s, t1], p, 0.04, bok);
  };
  const L = 37.76, D = 18.0;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 7.0, SOKL, { vicko: false }); K.hranol(G, P, 7.0, 23.2, KREM, { vicko: SVETLY });
  // hlavní trakt: řez – strmý pás s vikýři, pak stupně směrem do dvora se světlými čely; dva „domy“ mírně výškově posunuté
  for (const [a, b, dh] of [[0.05, 16.6, 0], [16.6, L - 0.1, 0.45]]) {
    const t0 = a < 1 ? 0 : 0.35, d = a < 1 ? 17.2 : 14.6, z = 23.2, v = [27.4 + dh, 26.7 + dh, 26.0 + dh], T = [2.2, 6.4, 10.4, d];
    K.quad('R', G, [a, t0, z], [b, t0, z], [b, T[0], 26.6 + dh], [a, T[0], 26.6 + dh], PLECH);
    K.box(G, a, b, T[0], T[1], z, v[0], KREM, { top: SVETLY }); K.box(G, a, b, T[1], T[2], z, v[1], KREM, { top: PLECH }); K.box(G, a, b, T[2], T[3], z, v[2], KREM, { top: SVETLY });
    for (const s of [a, b]) K.tri('X', G, [s, t0, z], [s, T[0], z], [s, T[0], 26.6 + dh], KREM);
    K.box(G, a, b, T[0] - 0.05, T[0] + 0.35, v[0], v[0] + 0.22, PRUH); K.box(G, a, b, T[1] - 0.3, T[1] + 0.12, v[1], v[0] + 0.2, PRUH); K.box(G, a, b, T[2] - 0.3, T[2] + 0.12, v[2], v[1] + 0.2, PRUH);
    K.box(G, a, b, d - 0.2, d + 0.05, v[2], v[2] + 0.3, TMAVY);
    for (let s = a + 1.5; s < b - 0.8; s += 2.36) {                  // vikýře do ulice
      K.box(G, s - 0.75, s + 0.75, t0 + 0.25, 2.4, z + 0.1, z + 2.7 + dh, '#7b8188', { top: PLECH });
      okn([s - 0.75, t0 + 0.25], [s + 0.75, t0 + 0.25], [[z + 0.6, z + 2.3 + dh]], { n: 1 });
    }
    // dvorní okna podkroví, střešní okna a vzduchotechnika
    okn([b, d + 0.05], [a, d + 0.05], [[z + 0.7, z + 2.2]], { roz: 2.8 });
    for (const [s, t, q] of [[a + 4, 8.4, 1], [a + 9.6, 4.4, 0], [b - 3.6, 12.4, 2], [a + 6.8, 13.0, 2]]) K.box(G, s - 0.6, s + 0.6, t - 0.45, t + 0.45, v[q] - 0.1, v[q] + 0.18, '#4d5a68');
    K.box(G, a + 2.0, a + 3.4, 11.8, 12.8, v[2], v[2] + 1.1, '#c9ccce'); K.valec(G, a + 5.6, 11.6, 0.45, v[2], v[2] + 0.9, 8, '#e4e4e0'); K.box(G, b - 6.4, b - 5.6, 7.6, 8.4, v[1], v[1] + 1.3, '#b7babc', { top: '#55595d' });
  }
  // zadní křídlo do svahu: krčí se o stupeň níž, plochá střecha s atikou a šikmými světlíky na východní hraně
  const kr = [[1057.02, 1430.78], [1051.29, 1420.92], [1053.81, 1418.81], [1063.02, 1418.41], [1067.3, 1426.15], [1074.24, 1436.12], [1078.5, 1444.2], [1064.6, 1445.4]].map(([x, y]) => G.st(x - OX, y - OY));
  K.hranol(G, kr, 23.2, 25.2, KREM, { vicko: PLECH }); K.rimsa(G, kr, 25.1, 0.3, 0.12, TMAVY, { top: '#aeb3b7' });
  const W = K.ramec(1067.3 - OX, 1426.15 - OY, VZ, Math.atan2(1436.12 - 1426.15, 1074.24 - 1067.3));   // podél východní hrany křídla, +t dovnitř
  for (let i = 0; i < 10; i++) {
    const s = -4.6 + i * 1.75, h = 25.25;
    K.quad('X', W, [s, 0.5, h], [s, 3.6, h], [s + 0.75, 3.6, h + 0.8], [s + 0.75, 0.5, h + 0.8], '#dfe6e8'); K.quad('X', W, [s + 0.8, 0.5, h], [s + 0.8, 3.6, h], [s + 0.75, 3.6, h + 0.8], [s + 0.75, 0.5, h + 0.8], PRUH);
    for (const t of [0.5, 3.6]) K.tri('X', W, [s, t, h], [s + 0.8, t, h], [s + 0.75, t, h + 0.8], PRUH);
  }
  for (const [s, t] of [[-5.5, 5.6], [2.4, 6.4], [9.2, 6.6]]) K.box(W, s - 0.6, s + 0.6, t - 0.5, t + 0.5, 25.2, 26.1, '#b9bdc0', { top: '#5d6368' });
  K.box(W, -1.0, 2.2, 7.4, 7.8, 25.2, 25.9, '#e6e6e2');
  // dvorní a svahové stěny
  const R = [[11.0, 12.7], [14.4, 16.1], [17.8, 19.5], [20.9, 22.6]];
  for (const e of K.hrany(G, P)) {
    if (e.L < 3 || e.n[1] < -0.8) continue;
    if (e.n[0] < -0.6 && e.A[0] < 1) continue;                        // JV zeď k 653 slepá
    if (e.n[0] > 0.6 && e.L > 25) continue;                          // SZ zeď k 719 a c5e5690f slepá
    okn(e.A, e.B, R, { roz: 2.6, k: { sirka: 1.15 } });
  }
  K.rimsa(G, P, 16.8, 0.22, 0.1, BILA);
  // béžové balkony ve dvorním koutě
  const e = K.hrany(G, P).filter((q) => q.n[1] > 0.8 && q.L > 6);
  for (const q of e) { const Z = G.sub(q.A[0], q.A[1], Math.atan2(q.B[1] - q.A[1], q.B[0] - q.A[0])); for (const h of [14.2, 17.6]) { K.box(Z, 1, q.L - 1, -1.1, 0, h - 0.18, h, '#d8c8a4'); K.box(Z, 1, q.L - 1, -1.1, -1.04, h, h + 0.95, '#a9b3b6'); } }
  // ===== průčelí do ulice: tři „domy“ v odstínech, 5 podlaží
  const FR = [[7.4, 9.9], [11.2, 13.0], [14.5, 16.3], [17.8, 19.6], [20.9, 22.6]];
  const fr = K.hrany(G, P).filter((q) => q.n[1] < -0.8 && q.L > 5);
  for (const q of fr) {
    K.quad('X', G, [q.A[0] + q.n[0] * 0.03, q.A[1] + q.n[1] * 0.03, 7], [q.B[0] + q.n[0] * 0.03, q.B[1] + q.n[1] * 0.03, 7], [q.B[0] + q.n[0] * 0.03, q.B[1] + q.n[1] * 0.03, 23.2], [q.A[0] + q.n[0] * 0.03, q.A[1] + q.n[1] * 0.03, 23.2], q.A[0] < 5 ? ZED : '#e4e2da');
    okn(q.A, q.B, FR, { roz: 2.4, k: { od: 0.07, sirka: 1.2 } });
    const Z = G.sub(q.A[0], q.A[1], Math.atan2(q.B[1] - q.A[1], q.B[0] - q.A[0]));
    K.box(Z, 0, q.L, -0.45, 0, 22.9, 23.25, BILA); K.box(Z, 0, q.L, -0.15, 0, 10.4, 10.7, BILA);
  }
}
