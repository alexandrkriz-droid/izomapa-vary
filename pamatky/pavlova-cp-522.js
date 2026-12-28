// I. P. Pavlova 522: dlouhá krémová hlavní část hotelu Kolonáda mezi růžovými čp. 77 a 78. 16 os, hladká fasáda s jemnými spárami,
// okna bez výzdoby, ve 2. patře tři delší balkony, dřevěné výkladce. Modrošedá plechová mansarda se souvislou řadou 16 vikýřů,
// za hřebenem tmavé ploché střechy, nástavba výtahu a dvě křídla do svahu (dvorek mezi nimi = pavlova-bez-adresy-4dce439f).
// Podle: Commons 120, 145, 163 (ulice pavlova), 022 a 040 (Mlýnské nábřeží), ortofoto a laser (hřeben ~395,7, nástavba 398 m n. m.).
// Rámec G: s podél průčelí od severu (čp. 77) k jihu (čp. 78), t dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1369.58, 1379.4), ANG = Math.atan2(1347.97 - 1379.4, 1385.4 - 1369.58), L = Math.hypot(1347.97 - 1379.4, 1385.4 - 1369.58);
  const Z0 = 2.25, G = K.svet.sub(O[0], O[1], ANG, Z0 - M.g), DNO = Math.min(K.dno + M.g - Z0, -0.5);   // Z0 = chodník před průčelím ve výškách mapy
  const st = (x, y) => G.st(...w(x, y));
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => st(x, y)));
  const PLECH = '#6b7f8c', PLECH2 = '#7b8f9b', PLOCHA = '#5d5c58', CERNA = '#45474a', SKLO = '#3d4854', SKLO2 = '#2b333c', DREVO = '#8a5234';
  const ZED = '#e9dcc0', SPARA = '#dccfb2', STUK = '#f0e7d2', SOKL = '#a39a88', ZABR = '#8d8576', BILA = '#f2f0ea';
  const E = 15.55, HT = 18.7, Q = [[0, 0], [L, 0]], PROF = [[-0.15, E], [0.75, E + 2.75], [3.2, E + 3.9], [4.6, HT]];
  // plášť střechy podél lomené čáry Q (vnitřek vlevo): prof = [[hloubka, výška], ...], úsek i; rohy na pokos
  const odsun = (Q, d) => Q.map((q, i) => {
    const nn = [];
    if (i > 0) nn.push([Q[i - 1], q]); if (i < Q.length - 1) nn.push([q, Q[i + 1]]);
    const N = nn.map(([a, b]) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
    if (N.length === 1) return [q[0] + N[0][0] * d, q[1] + N[0][1] * d];
    const k = d / (1 + N[0][0] * N[1][0] + N[0][1] * N[1][1]);
    return [q[0] + (N[0][0] + N[1][0]) * k, q[1] + (N[0][1] + N[1][1]) * k];
  });
  const plast = (Q, i, prof, col, tasky) => {
    const top = Math.max(...prof.map((p) => p[1])), aw = tasky ? [1, G.P(0, 0, top)[1], G.P(0, 0, prof[0][1])[1], 0] : undefined;
    for (let k = 0; k + 1 < prof.length; k++) {
      const a = odsun(Q, prof[k][0]), b = odsun(Q, prof[k + 1][0]);
      K.quad('R', G, [...a[i], prof[k][1]], [...a[i + 1], prof[k][1]], [...b[i + 1], prof[k + 1][1]], [...b[i], prof[k + 1][1]], Array.isArray(col) ? col[k] : col, aw);
    }
  };
  // uzavření konce střechy (štít v profilu) v bodě j čáry Q
  const konec = (Q, j, prof, col) => {
    const b = prof.map(([d, h]) => [...odsun(Q, d)[j], h]), z = [...b[b.length - 1].slice(0, 2), prof[0][1]];
    for (let k = 0; k + 1 < b.length; k++) K.tri('X', G, z, b[k], b[k + 1], col);
  };
  // část polygonu za hloubkou t0
  const zaT = (Q, t0) => { const o = []; Q.forEach((a, i) => { const b = Q[(i + 1) % Q.length]; if (a[1] >= t0) o.push(a); if ((a[1] >= t0) !== (b[1] >= t0)) { const k = (t0 - a[1]) / (b[1] - a[1]); o.push([a[0] + (b[0] - a[0]) * k, t0]); } }); return o; };

  // ===== hmota a střecha
  K.hranol(G, P, DNO, 0.6, SOKL, { vicko: false });
  K.hranol(G, P, 0.6, E, ZED, { vicko: PLOCHA });
  K.hranol(G, zaT(P, 4.2), E, HT, K.sv(ZED, 0.96), { vicko: PLOCHA });
  plast(Q, 0, PROF, [PLECH, PLECH2, PLOCHA]); konec(Q, 0, PROF, PLECH); konec(Q, 1, PROF, PLECH);
  // nástavba výtahu a strojovny
  { const c = st(1392.2, 1360.2), f = G.sub(c[0], c[1]); K.box(f, -1.9, 1.9, -3.5, 3.5, HT, HT + 2.9, '#e8e6de', { top: '#77766f' }); }
  { const c = st(1384.5, 1381.0), f = G.sub(c[0], c[1]); K.box(f, -1.6, 1.6, -1.4, 1.4, HT, HT + 0.9, '#8a8983', { top: '#6e6d69' }); }
  for (const [s, t] of [[5, 6.5], [12, 8], [18, 6.2], [25, 8.2]]) K.box(G, s - 0.3, s + 0.3, t - 0.3, t + 0.3, HT, HT + 1.0, '#9a9890');

  // ===== průčelí
  const A = [0, 0], B = [L, 0], N = 16, OSY = Array.from({ length: N }, (_, i) => L * (i + 0.5) / N);
  K.box(G, 0, L, -0.55, 0.1, E - 0.3, E, STUK, { dno: true }); K.box(G, 0, L, -0.22, 0, E - 0.65, E - 0.3, STUK);
  K.pasy(G, A, B, 4.5, 14.6, 0.95, SPARA, { od: 0.02 });
  K.box(G, 0, L, -0.16, 0, 4.15, 4.4, STUK); K.box(G, 0, L, -0.1, 0, 11.45, 11.6, STUK);
  K.okna(G, A, B, { pozice: OSY, pocet: N, sirka: 1.0, rady: [[4.95, 6.9], [8.35, 10.4], [12.1, 13.9]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: BILA });
  // tři delší balkony ve 2. patře na konzolách
  for (const [i0, i1] of [[0, 2], [6, 9], [12, 15]]) {
    const s0 = Math.max(0.1, OSY[i0] - 0.95), s1 = Math.min(L - 0.1, OSY[i1] + 0.95);
    K.box(G, s0, s1, -1.15, 0, 7.75, 8.0, STUK, { dno: true });
    K.balustrada(G, [s0, -1.05], [s1, -1.05], 8.0, 0.95, ZABR, { krok: 0.5 });
    for (const s of [s0 + 0.07, s1 - 0.07]) K.box(G, s - 0.07, s + 0.07, -1.1, 0, 8.8, 8.95, ZABR);
    for (let s = s0 + 0.4; s < s1; s += 2.2) K.box(G, s - 0.12, s + 0.12, -0.8, 0, 7.25, 7.75, STUK);
  }
  // parter: dřevěné výkladce, vchod, užší dveře
  const VYL = [[1.6, 1.7], [4.6, 2.4], [8.0, 2.4], [15.2, 2.4], [18.8, 2.4], [22.4, 2.4], [28.6, 2.4], [32.2, 1.6]];
  for (const [s, sw] of VYL) K.okna(G, A, B, { pozice: [s], pocet: 1, sirka: sw, rady: [[0.95, 3.4]], sklo: SKLO2, ram: DREVO, ramS: 0.14, parapet: false, pricle: DREVO, sviti: 0.7 });
  K.dvere(G, A, B, 11.6, 1.9, 3.3, { h0: 0.2, barva: '#6a3f2a', ram: STUK, ramS: 0.2 });
  for (const s of [25.6, 34.2]) K.dvere(G, A, B, s, 1.0, 3.0, { h0: 0.5, barva: '#6a3f2a', ram: STUK, ramS: 0.12 });
  // souvislá řada pravoúhlých vikýřů s bílými okny
  for (const s of OSY) {
    K.box(G, s - 0.72, s + 0.72, 0.0, 1.6, E + 0.25, E + 2.5, PLECH);
    K.quad('R', G, [s - 0.8, -0.1, E + 2.45], [s + 0.8, -0.1, E + 2.45], [s + 0.8, 1.5, E + 3.15], [s - 0.8, 1.5, E + 3.15], PLECH2);
    K.okna(G, [s - 0.72, 0], [s + 0.72, 0], { pocet: 1, sirka: 0.95, rady: [[E + 0.55, E + 2.2]], sklo: SKLO, ram: BILA, ramS: 0.13, parapet: false, pricle: BILA });
  }
  const ZR = [[4.95, 6.7], [8.35, 10.1], [12.1, 13.8]];
  // zadní stěny do svahu a dvorků: jen pár jednoduchých oken (z mapy nejsou vidět)
  for (const e of K.hrany(G, P)) {
    if (e.L < 5 || e.n[1] < 0.6) continue;
    const n = Math.round(e.L / 3);
    K.okna(G, e.A, e.B, { pocet: n, okraj: 1.2, sirka: 1.0, rady: ZR, sklo: SKLO, ram: null, parapet: false });
  }
}
