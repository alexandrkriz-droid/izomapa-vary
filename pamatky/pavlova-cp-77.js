// I. P. Pavlova 77: růžová neorenesanční severní část hotelu Kolonáda. 4 osy a vpravo krajní rizalit s dvojokny, u něj v 1. patře
// sloupkový portikus nesoucí balkon s balustrádou; segmentové frontony nad okny 2. patra, konzolová římsa v rovině s čp. 522.
// Modrošedá plechová mansarda s plochými okny, nad rizalitem nízká věžička s komolou jehlancovou střechou (nápis vynechán).
// Podle: Commons 145, 120, 078 (ulice pavlova), 022 a 040 (Mlýnské nábřeží), ortofoto. Laser střechu nezachytil: výšky podle
// sousedů a fotek. Rámec G: s podél průčelí od severu (čp. 469) k jihu (čp. 522), t dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1362.68, 1393.06), ANG = Math.atan2(1379.4 - 1393.06, 1369.58 - 1362.68), L = Math.hypot(1379.4 - 1393.06, 1369.58 - 1362.68);
  const Z0 = 1.25, G = K.svet.sub(O[0], O[1], ANG, Z0 - M.g), DNO = Math.min(K.dno + M.g - Z0, -0.5);   // Z0 = chodník před průčelím ve výškách mapy
  const st = (x, y) => G.st(...w(x, y));
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => st(x, y)));
  const PLECH = '#6b7f8c', PLECH2 = '#7b8f9b', PLOCHA = '#5d5c58', CERNA = '#45474a', SKLO = '#3d4854', SKLO2 = '#2b333c', DREVO = '#8a5234';
  const ZED = '#e6c5b6', STUK = '#f1e0d3', SOKL = '#a08c80', ZABR = '#3c3f3e';
  const E = 16.6, HT = 19.9, Q = [[0, 0], [L, 0]], PROF = [[-0.15, E], [1.0, E + 3.0], [6.5, E + 4.0], [8.6, HT]];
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
  K.hranol(G, P, 0.6, E, ZED, { vicko: CERNA });
  K.hranol(G, zaT(P, 8.0), E, HT, ZED, { vicko: CERNA });
  plast(Q, 0, PROF, [PLECH, PLECH2, PLECH2]); konec(Q, 0, PROF, PLECH); konec(Q, 1, PROF, PLECH);
  const A = [0, 0], B = [L, 0], OSY = [1.6, 4.2, 6.8, 9.4], R0 = 11.0, R1 = L - 0.05, RS = (R0 + R1) / 2;
  K.box(G, R0, R1, -0.3, 0.1, DNO, E, ZED);                                                // rizalit
  // konzolová římsa a vlys, kordony
  K.box(G, 0, L, -0.75, 0.1, E - 0.3, E, STUK, { dno: true }); K.box(G, 0, L, -0.42, 0, E - 1.15, E - 0.75, STUK);
  for (let s = 0.4; s < L; s += 0.75) K.box(G, s - 0.13, s + 0.13, -0.65, 0, E - 0.7, E - 0.3, STUK);
  K.box(G, 0, L, -0.36, 0, 4.3, 4.6, STUK); K.box(G, 0, L, -0.36, 0, 8.05, 8.25, STUK); K.box(G, 0, L, -0.36, 0, 12.1, 12.3, STUK);
  // okna: 4 osy + dvojokno v rizalitu
  const RADY = [[5.2, 7.3], [9.0, 11.1], [13.0, 14.95]], okna = { sirka: 1.15, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.2, parapet: true, pricle: '#f6f3ec' };
  K.okna(G, A, B, { ...okna, pozice: OSY, pocet: 4 });
  K.okna(G, [R0, -0.3], [R1, -0.3], { ...okna, pozice: [RS - R0 - 0.85, RS - R0 + 0.85], pocet: 2 });
  const SEG = (r, v) => { const p = []; for (let i = 0; i <= 6; i++) p.push([2 * r * (1 - i / 6), Math.sin(Math.PI * i / 6) * v]); return p; };
  for (const s of OSY) {
    K.profil(G, [s - 0.95, 0], [s + 0.95, 0], SEG(0.95, 0.5).map(([u, h]) => [u, 11.4 + h]), 0.24, STUK, { od: 0 });
    K.box(G, s - 0.9, s + 0.9, -0.26, 0, 7.55, 7.75, STUK);
    K.box(G, s - 0.75, s + 0.75, -0.18, 0, 15.15, 15.3, STUK);
  }
  // portikus u rizalitu: sloupky v 1. patře nesou balkon 2. patra
  K.box(G, R0 - 0.2, R1, -1.6, 0, 4.35, 4.7, STUK, { dno: true });
  for (const s of [R0 + 0.15, RS, R1 - 0.3]) K.valec(G, s, -1.3, 0.17, 4.7, 7.9, 6, STUK);
  K.balustrada(G, [R0, -1.4], [R1 - 0.1, -1.4], 4.7, 0.8, STUK, { krok: 0.45 });
  K.box(G, R0 - 0.2, R1, -1.6, 0, 7.9, 8.3, STUK, { dno: true });
  K.balustrada(G, [R0 - 0.05, -1.45], [R1 - 0.1, -1.45], 8.3, 0.95, STUK, { krok: 0.4 });
  K.pilastry(G, [R0, -0.3], [R1, -0.3], [0.3, RS - R0, R1 - R0 - 0.3], 0.3, 0.14, 8.3, 12.1, STUK);
  K.box(G, R0, R1, -0.55, 0, 11.6, 11.85, STUK);
  // parter: výkladce v dřevěných rámech, světlá markýza
  K.pasy(G, A, B, 0.8, 4.2, 0.65, K.sv(ZED, 0.93));
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.7, rady: [[0.6, 3.5]], sklo: SKLO2, ram: DREVO, ramS: 0.13, parapet: false, sviti: 0.7 });
  K.okna(G, [R0, -0.3], [R1, -0.3], { pocet: 1, sirka: 2.4, rady: [[0.6, 3.5]], sklo: SKLO2, ram: DREVO, ramS: 0.13, parapet: false, sviti: 0.7 });
  K.quad('R', G, [0.4, -1.5, 3.2], [R0 - 0.5, -1.5, 3.2], [R0 - 0.5, 0, 3.85], [0.4, 0, 3.85], '#e6e1d8');
  // plochá okna v mansardě
  const m = 1.15 / 3.0;
  for (const s of [1.6, 4.2, 6.8, 9.4]) { const T = (h) => -0.15 + (h - E) * m - 0.08; for (const [d, h0, h1, k, col] of [[0.6, E + 0.65, E + 2.45, 0, '#55656f'], [0.45, E + 0.8, E + 2.3, 0.04, SKLO2]]) K.quad('X', G, [s - d, T(h0) - k, h0], [s + d, T(h0) - k, h0], [s + d, T(h1) - k, h1], [s - d, T(h1) - k, h1], col); }
  // věžička nad rizalitem
  const v0 = -0.3, v1 = 3.4, HV = E + 3.5, SV = (v0 + v1) / 2, VP = [[R0 + 0.2, v0], [R1 - 0.2, v0], [R1 - 0.2, v1], [R0 + 0.2, v1]];
  K.hranol(G, VP, E, HV, ZED, { vicko: PLECH });
  K.rimsa(G, VP, HV - 0.35, 0.35, 0.35, STUK, { top: PLECH });
  K.pilastry(G, VP[0], VP[1], [0.2, 1.88, 3.55], 0.3, 0.1, E, HV - 0.35, STUK);
  K.okna(G, VP[0], VP[1], { pozice: [1.1, 2.65], pocet: 2, sirka: 0.85, rady: [[E + 0.7, E + 2.7]], sklo: SKLO, ram: STUK, ramS: 0.14, parapet: false });
  K.okna(G, VP[3], VP[0], { pocet: 1, sirka: 0.9, rady: [[E + 0.9, E + 2.7]], sklo: SKLO, ram: STUK, ramS: 0.14, parapet: false });
  const kr = [[2.45, 0], [1.75, 0.9], [1.2, 1.9], [0.85, 3.0]], hw = (R1 - R0) / 2, hd = (v1 - v0) / 2;
  for (let k = 0; k + 1 < kr.length; k++) {
    const V = ([r, h]) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [RS + a * hw * r / 2.45, SV + b * hd * r / 2.45 * 1.1, HV + h]);
    const a = V(kr[k]), b = V(kr[k + 1]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', G, a[i], a[j], b[j], b[i], PLECH); }
  }
  K.box(G, RS - 0.95, RS + 0.95, SV - 0.95, SV + 0.95, HV + 3.0, HV + 3.2, PLECH2);
  const ZR = [[5.2, 7.0], [9.0, 10.8], [12.8, 14.6]];
  // zadní stěny do svahu a dvorků: jen pár jednoduchých oken (z mapy nejsou vidět)
  for (const e of K.hrany(G, P)) {
    if (e.L < 5 || e.n[1] < 0.6) continue;
    const n = Math.round(e.L / 3);
    K.okna(G, e.A, e.B, { pocet: n, okraj: 1.2, sirka: 1.0, rady: ZR, sklo: SKLO, ram: null, parapet: false });
  }
}
