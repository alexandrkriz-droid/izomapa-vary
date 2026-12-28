// I. P. Pavlova 78: jižní nároží hotelu Kolonáda, světle růžovokrémové. K řece 6 os (v 1. a 2. patře po dvojicích, nad 2. patrem
// velké segmentové frontony se štukem), jižní bok 2 osy v rovině nároží a za nimi o kus ustoupené sytěji růžové křídlo s 5 osami
// a nízkou mansardou. Nad nárožím vysoká modrošedá plechová valba s 5 střešními okny, vzadu černá plochá střecha se světlíkem.
// Podle: Commons 163, 183 (ulice pavlova), 022 a 040 (Mlýnské nábřeží), Vřídelní 159, ortofoto a laser (hřeben ~397 m n. m.).
// Nízký přízemní krámek jižně od domu má vlastní objekt (vridelni-dum-za-588). Vzadu a dvůr: odhad.
// Rámec G: s podél průčelí od severu (čp. 522) k jihu (nároží), t dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1385.4, 1347.97), ANG = Math.atan2(1334.45 - 1347.97, 1392.05 - 1385.4), L = Math.hypot(1334.45 - 1347.97, 1392.05 - 1385.4);
  const Z0 = 3.05, G = K.svet.sub(O[0], O[1], ANG, Z0 - M.g), DNO = Math.min(K.dno + M.g - Z0, -0.5);   // Z0 = chodník před průčelím ve výškách mapy
  const st = (x, y) => G.st(...w(x, y));
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => st(x, y)));
  const PLECH = '#6b7f8c', PLECH2 = '#7b8f9b', PLOCHA = '#5d5c58', CERNA = '#45474a', SKLO = '#3d4854', SKLO2 = '#2b333c', DREVO = '#8a5234';
  const ZED = '#ecd6c8', STUK = '#f5e9de', KRIDLO = '#dfb3a4', SOKL = '#a3948a', BILA = '#f4f1ea';
  const E = 15.6, HR = 20.5, HT = 19.9;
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

  // ===== hmota: nárožní blok (hloubka bočního průčelí C) a křídlo ustoupené o 0,9 m
  const C = st(1397.57, 1337.32), V = st(1416.41, 1349.11), Z = st(1410.05, 1360.96), TB = C[1], BS = C[0];
  const lk = Math.hypot(V[0] - C[0], V[1] - C[1]), nk = [-(V[1] - C[1]) / lk, (V[0] - C[0]) / lk], C1 = [C[0] + nk[0] * 0.9, C[1] + nk[1] * 0.9], V1 = [V[0] + nk[0] * 0.9, V[1] + nk[1] * 0.9];
  const PN = [[0, 0], [L, 0], C, [C[0] - 6, TB], [0, TB]], PK = [[0, TB - 0.5], [C1[0], TB - 0.5], C1, V1, Z];
  K.hranol(G, PK, DNO, E, KRIDLO, { vicko: PLOCHA });
  K.hranol(G, PN, DNO, 0.6, SOKL, { vicko: false });
  K.hranol(G, PN, 0.6, E, ZED, { vicko: PLOCHA });
  // valba nad nárožím
  const p = 0.35, a = [-0.05, -p, E], b = [L + p, -p, E], c = [BS + p, TB + 0.35, E], d = [-0.05, 9.0, E], h1 = [4.4, 7.6, HR], h2 = [L - 4.6, 7.6, HR];
  K.quad('R', G, a, b, h2, h1, PLECH2); K.tri('R', G, b, c, h2, PLECH); K.tri('R', G, a, h1, d, PLECH);
  K.quad('R', G, h1, h2, [L - 4.6, 9.0, HT], [4.4, 9.0, HT], CERNA);
  // křídlo: nízká mansarda k jihu, za ní černá plochá střecha se světlíkem
  const uk = [(V1[0] - C1[0]) / lk, (V1[1] - C1[1]) / lk], QK = [[C1[0] + uk[0] * 0.5, C1[1] + uk[1] * 0.5], V1], PR = [[-0.15, E], [0.8, E + 3.2], [4.2, HT]];
  plast(QK, 0, PR, [PLECH, '#6a6c6e']); konec(QK, 0, PR, PLECH); konec(QK, 1, PR, PLECH);
  const I = odsun(QK, 3.6);
  K.hranol(G, [[4.4, 7.7], [L - 4.6, 7.7], [I[0][0], 8.0], I[1], Z, [0, 9.0]], E, HT, PLECH, { vicko: CERNA });
  K.box(G, 2.1, 6.3, 15.2, 23.4, HT, HT + 0.7, '#cfcdc4', { top: '#93a2a8' });
  for (const [s, t] of [[1.2, 12.5], [8.2, 13], [9.6, 19]]) K.box(G, s - 0.25, s + 0.25, t - 0.25, t + 0.25, HT, HT + 1.3, '#8d9296');
  { const q = st(1412.6, 1353.6), f = G.sub(q[0], q[1]); K.box(f, -1.8, 1.8, -2.2, 1.6, E, HT + 1.3, '#e8e2d4', { top: '#77766f' }); }   // nástavba vzadu

  // ===== průčelí a jižní bok nároží
  const SEG = (r, v) => { const q = []; for (let i = 0; i <= 8; i++) q.push([2 * r * (1 - i / 8), Math.sin(Math.PI * i / 8) * v]); return q; };
  const fronton = (f, s, r, h, v, t) => {
    K.box(f, s - r, s + r, -t, 0, h - 0.16, h, STUK);
    K.profil(f, [s - r, 0], [s + r, 0], SEG(r, v).map(([u, z]) => [u, h + z]), t * 0.6, K.sv(ZED, 0.94), { od: 0 });
    K.lem(f, [s - r, 0], [s + r, 0], SEG(r, v).map(([u, z]) => [u, h + z]).reverse(), STUK, 0.16, t, 0);
  };
  const strana = (A, B, dvoj, osy3) => {
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), f = G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0])), a0 = [0, 0], b0 = [l, 0];
    K.box(f, 0, l, -0.7, 0.1, E - 0.3, E, STUK, { dno: true }); K.box(f, 0, l, -0.3, 0, E - 0.95, E - 0.7, STUK);
    for (let s = 0.35; s < l; s += 0.7) K.box(f, s - 0.12, s + 0.12, -0.6, 0, E - 0.7, E - 0.3, STUK);
    for (const [h, v, t] of [[4.3, 0.35, 0.3], [7.95, 0.25, 0.2], [12.1, 0.25, 0.22]]) K.box(f, 0, l, -t, 0, h, h + v, STUK);
    K.pasy(f, a0, b0, 0.7, 4.2, 0.6, K.sv(ZED, 0.93)); K.pasy(f, a0, b0, 12.4, 14.6, 0.55, K.sv(ZED, 0.96));
    const o = { sirka: 1.1, sklo: SKLO, ram: STUK, ramS: 0.17, parapet: true, pricle: BILA };
    const osy = dvoj.flatMap(([s, d]) => [s - d, s + d]);
    K.okna(f, a0, b0, { ...o, pozice: osy, pocet: osy.length, rady: [[5.2, 7.3], [8.85, 10.95]] });
    K.okna(f, a0, b0, { ...o, pozice: osy3, pocet: osy3.length, rady: [[12.75, 14.3]] });
    for (const [s, d] of dvoj) { fronton(f, s, d + 0.95, 11.3, 0.6, 0.3); K.box(f, s - d - 0.85, s + d + 0.85, -0.24, 0, 7.55, 7.72, STUK); }
    for (const s of osy3) K.profil(f, [s - 0.7, 0], [s + 0.7, 0], SEG(0.7, 0.22).map(([u, z]) => [u, 14.42 + z]), 0.18, STUK, { od: 0 });
    return { f, l, a0, b0 };
  };
  const T = strana([0, 0], [L, 0], [[2.75, 0.95], [L / 2, 0.95], [L - 2.75, 0.95]], [1.65, 3.95, 6.35, L - 6.35, L - 3.95, L - 1.65]);
  for (const s of [3.7, 7.5, 12.0]) K.okna(T.f, T.a0, T.b0, { pozice: [s], pocet: 1, sirka: 2.4, rady: [[0.7, 3.6]], sklo: SKLO2, ram: DREVO, ramS: 0.14, parapet: false, pricle: DREVO, sviti: 0.7 });
  K.dvere(T.f, T.a0, T.b0, 1.2, 1.0, 3.1, { h0: 0.3, barva: '#5a3626', ram: STUK, ramS: 0.12 });
  const U = strana([L, 0], C, [[TB / 2, 1.3]], [TB / 2 - 1.3, TB / 2 + 1.3]);
  K.okna(U.f, U.a0, U.b0, { pocet: 1, sirka: 2.8, rady: [[1.0, 3.6]], sklo: SKLO2, ram: DREVO, ramS: 0.14, parapet: false, pricle: DREVO, sviti: 0.7 });
  // střešní okna ve valbě
  { const H = (t) => E + (t + p) / (7.6 + p) * (HR - E) + 0.08; for (const s of [3.4, 5.4, 7.4, 9.4, 11.4]) for (const [q, t0, t1, k, col] of [[0.5, 1.7, 3.2, 0, '#56646d'], [0.38, 1.85, 3.05, 0.04, '#b9c6cc']]) K.quad('X', G, [s - q, t0, H(t0) + k], [s + q, t0, H(t0) + k], [s + q, t1, H(t1) + k], [s - q, t1, H(t1) + k], col); }
  // křídlo: 5 os (dál do dvora pokračují), rovná nadpraží, okna v mansardě
  const lw = Math.hypot(V1[0] - C1[0], V1[1] - C1[1]), W = G.sub(C1[0], C1[1], Math.atan2(V1[1] - C1[1], V1[0] - C1[0])), OK = [1.9, 5.3, 8.7, 12.1, 15.5, 18.9].filter((s) => s < lw - 1.2);
  K.okna(W, [0, 0], [lw, 0], { pozice: OK, pocet: OK.length, sirka: 1.05, rady: [[5.2, 7.2], [8.85, 10.85], [12.4, 14.2]], sklo: SKLO, ram: STUK, ramS: 0.14, parapet: true, pricle: BILA });
  for (const s of OK) for (const h of [7.55, 11.2, 14.5]) K.box(W, s - 0.8, s + 0.8, -0.22, 0, h, h + 0.16, STUK);
  K.box(W, 0, lw, -0.5, 0.1, E - 0.3, E, STUK, { dno: true }); K.box(W, 0, lw, -0.15, 0, 11.75, 11.95, STUK); K.box(W, 0, lw, -0.15, 0, 8.1, 8.3, STUK);
  { const m = 0.95 / 3.2, X = (h) => -0.15 + (h - E) * m - 0.08; for (const s of OK) K.quad('X', W, [s - 0.5, X(E + 0.7), E + 0.7], [s + 0.5, X(E + 0.7), E + 0.7], [s + 0.5, X(E + 2.5), E + 2.5], [s - 0.5, X(E + 2.5), E + 2.5], SKLO2); }
}
