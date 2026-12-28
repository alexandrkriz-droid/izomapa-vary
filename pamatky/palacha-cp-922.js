// nábřeží Jana Palacha 922: nárožní dům společného bílého průčelí s 921 a 920 (stejné římsy 389,75 a 394,5, okna, vikýře); k nábřeží sedm os,
// zkosené nároží s vysokou prohnutou věžičkou, k I. P. Pavlova čtyři osy, šedá mansarda. Podle Commons 008, 009, 158, orta a laseru
// (zlom mansardy ~396,8, hřeben 399,2 m n. m.); výška věžičky odhad ze 008.
export default function (M, K) {
  // rámec G: s podél nábřeží od severu k jihu, t dovnitř domu, h v m n. m. (mapa = h − C, C stejné jako u 921 a 920)
  const C = 384.5, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(887.46, 1715.88), O1 = w(896.62, 1699.15), G = K.ramec(O[0], O[1], -C, Math.atan2(O1[1] - O[1], O1[0] - O[0]));
  const q = (x, y) => G.st(...w(x, y)), DNO = K.dno + M.g + C, E = 394.5;
  const ZED = '#e9ebd8', BILA = '#f7f5ec', STIN = '#d9dac9', SKLO = '#46525e', STR_V = '#5b6066', PLECH = '#8b8f92', MANS = '#6c7176', PAS = '#8a9089', BRID = '#666c73', SVETLA = '#969ca1';
  const RADY = [[382.9, 385.1], [386.8, 389.0], [390.6, 392.7]];
  // štukové průčelí: tři patra oken s nadokenními římsami a parapetní balustráda
  const pruceli = (A, B, osy, o = {}) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), Z = G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0])), a = [0, 0], b = [L, 0], pul = o.dvoj ? 1.15 : 0.58;
    const poz = o.dvoj ? osy.flatMap((u) => [u - 0.62, u + 0.62]) : osy, [r1, r2, r3] = RADY, m = pul + 0.3;
    K.okna(Z, a, b, { pozice: poz, pocet: poz.length, sirka: o.dvoj ? 0.95 : 1.15, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.17, parapet: true, pricle: BILA });
    for (const u of osy) {
      K.profil(Z, [u - m, 0], [u + m, 0], [[0, r1[1] + 0.3], [2 * m, r1[1] + 0.3], [2 * m - 0.1, r1[1] + 0.6], [m + 0.3, r1[1] + 0.95], [m - 0.3, r1[1] + 0.95], [0.1, r1[1] + 0.6]], 0.24, BILA, { bok: STIN });
      K.box(Z, u - m, u + m, -0.22, 0, r2[1] + 0.3, r2[1] + 0.52, BILA); K.box(Z, u - 0.35, u + 0.35, -0.18, 0, r2[1] + 0.52, r2[1] + 0.75, BILA);
      K.profil(Z, [u - m, 0], [u + m, 0], [[0.1, r3[1] + 0.2], [2 * m - 0.1, r3[1] + 0.2], [m, r3[1] + 0.6]], 0.16, BILA, { bok: STIN });
      K.balustrada(Z, [u - m, -0.3], [u + m, -0.3], r1[0] - 0.95, 0.8, BILA, { krok: 0.35 });
    }
  };
  // zdobený bílý vikýř s obloukovým štítkem nad hlavní římsou (u = místo na zdi A -> B, W = šířka)
  const vikyr = (A, B, u, W, pocet) => {
    const Z = G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0])), p = [[0, 394.5], [W, 394.5], [W, 396.9]];
    for (let i = 1; i < 8; i++) p.push([W * (1 - i / 8), 396.9 + Math.sin(Math.PI * i / 8) * 0.6]); p.push([0, 396.9]);
    K.box(Z, u - W / 2, u + W / 2, 0.25, 2.2, 394.5, 397.0, ZED, { top: STR_V }); K.profil(Z, [u - W / 2, 0.25], [u + W / 2, 0.25], p, 0.12, BILA);
    K.lem(Z, [u - W / 2, 0.25], [u + W / 2, 0.25], p.slice(2), BILA, 0.14, 0.4, -0.05);
    K.okna(Z, [u - W / 2, 0.1], [u + W / 2, 0.1], { pocet, pozice: pocet > 1 ? [W / 2 - 0.5, W / 2 + 0.5] : [W / 2], sirka: 0.75, rady: [[395.1, 396.6]], oblouk: 'seg', sklo: SKLO, ram: null, parapet: false });
  };
  // prohnutá komolá věžička s plošinkou a kovaným hřebínkem (r poloměr k rohu, h0 spodek, v výška k plošince)
  const vezicka = (F, s, t, r, h0, v, barva, hrany, da = 0) => {
    const V = F.sub(s, t, da), pr = [[1.0, 0], [0.74, 0.28], [0.56, 0.6], [0.48, 0.88]];
    for (let i = 0; i < 3; i++) {
      K.jehlan(V, 0, 0, pr[i][0] * r, pr[i + 1][0] * r, h0 + pr[i][1] * v, h0 + pr[i + 1][1] * v, 4, barva);
      for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + k * Math.PI / 2, b = (m) => [Math.cos(a) * pr[m][0] * r, Math.sin(a) * pr[m][0] * r, h0 + pr[m][1] * v]; K.tram(V, b(i), b(i + 1), 0.22, 0.22, hrany); }
    }
    K.jehlan(V, 0, 0, r * 0.48, r * 0.74, h0 + v * 0.88, h0 + v, 4, hrany, { vicko: true });
    const q = r * 0.42, z = h0 + v, zl = '#5a3a36';
    for (const [a, b, c, d] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) {
      K.tram(V, [a * q, b * q, z + 0.6], [c * q, d * q, z + 0.6], 0.07, 0.07, zl);
      for (const k of [0, 0.33, 0.67]) K.tram(V, [(a + (c - a) * k) * q, (b + (d - b) * k) * q, z], [(a + (c - a) * k) * q, (b + (d - b) * k) * q, z + (k ? 0.75 : 1.1)], 0.07, 0.07, zl);
    }
  };
  // rohy: A sever nábřeží, B a N zkosené nároží, J styk s 921 v ulici, Z a S dvorní strana
  const A = [0, 0], B = q(896.62, 1699.15), N = q(900.78, 1697.76), J = q(910.49, 1701.74), Z = q(905.63, 1714.69), S = q(900.99, 1723.11), L = B[0];
  const NAR = Math.atan2(N[1] - B[1], N[0] - B[0]), stred = [(B[0] + N[0]) / 2, (B[1] + N[1]) / 2], dov = [-Math.sin(NAR), Math.cos(NAR)];
  K.hranol(G, [A, B, N, J, Z, S], DNO, E, ZED, { vicko: false });
  // střecha: strmá mansarda k ulicím, mírný přední pás, břidlicový hřeben; dva hřebeny se sbíhají za nárožím
  const smer = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }, dj = smer(N, J);
  const prus = (d1, d2) => { const s = (d2 - N[0] * dj[1] - (d1 - N[1]) * dj[0]) / -dj[1]; return [s, d1]; };   // bod d1 za průčelím k nábřeží a d2 za průčelím k I. P. Pavlova
  const boku = (d) => { const e = smer(J, Z), k = d / (e[0] * -dj[1] + e[1] * dj[0]); return [J[0] + e[0] * k, J[1] + e[1] * k]; };
  const m0 = [[0, 0.9], [prus(0.9, 0.9)[0] - 2.6, 0.9]], m1 = [N[0] + dov[0] * 0.9 + dj[0] * 0.5, N[1] + dov[1] * 0.9 + dj[1] * 0.5], m2 = boku(0.9);
  const p1 = prus(4.6, 4.6), h1 = prus(7.4, 6.6), hj = boku(6.6), pj = boku(4.2), hs = [0, 7.4], b0 = [0, 11.0], bz = [Z[0], 11.0];
  const pl = (b, ...P) => { for (let i = 1; i + 1 < P.length; i++) K.tri('R', G, P[0], P[i], P[i + 1], b); };
  pl(MANS, [...A, E], [...B, E], [...m0[1], 396.8], [...m0[0], 396.8]); pl(MANS, [...B, E], [...N, E], [...m1, 396.8], [...m0[1], 396.8]); pl(MANS, [...N, E], [...J, E], [...m2, 396.8], [...m1, 396.8]);
  pl(PAS, [...m0[0], 396.8], [...m0[1], 396.8], [...p1, 397.4], [0, 4.6, 397.4]); pl(SVETLA, [...m0[1], 396.8], [...m1, 396.8], [...p1, 397.4]); pl(PAS, [...m1, 396.8], [...m2, 396.8], [...pj, 397.4], [...p1, 397.4]);
  pl(BRID, [0, 4.6, 397.4], [...p1, 397.4], [...h1, 399.2], [...hs, 399.2]); pl(BRID, [...p1, 397.4], [...pj, 397.4], [...hj, 399.2], [...h1, 399.2]);
  pl(BRID, [...hs, 399.2], [...h1, 399.2], [...bz, 397.0], [...b0, 397.0]); pl(PAS, [...b0, 397.0], [...bz, 397.0], [...Z, 396.5], [...S, 396.5]); pl(BRID, [...h1, 399.2], [...hj, 399.2], [...Z, 396.5], [...bz, 397.0]);
  // štíty k sousedům a dvorní zeď nad římsou
  const stena = (...P) => { for (let i = 1; i + 1 < P.length; i++) K.tri('X', G, P[0], P[i], P[i + 1], '#dcdccd'); };
  stena([...A, E], [0, 0.9, 396.77], [0, 4.6, 397.37], [...hs, 399.17], [...b0, 396.97], [...S, 396.47], [...S, E]); stena([...J, E], [...m2, 396.77], [...pj, 397.37], [...hj, 399.17], [...Z, 396.47], [...Z, E]); stena([...S, E], [...Z, E], [...Z, 396.5], [...S, 396.5]);
  // průčelí: k nábřeží 1 + 5 + 1, nároží jedna osa v mělkém rizalitu, k I. P. Pavlova 1 + 3
  const d = [Math.sin(NAR) * 0.3, -Math.cos(NAR) * 0.3], B1 = [B[0] + d[0], B[1] + d[1]], N1 = [N[0] + d[0], N[1] + d[1]], LJ = Math.hypot(J[0] - N[0], J[1] - N[1]);
  K.hranol(G, [B, B1, N1, N], 381.3, E, ZED, { vicko: false });
  pruceli(A, B, [2.4, 5.5, 7.5, 9.5, 11.5, 13.5, 16.6]); pruceli(B1, N1, [Math.hypot(N[0] - B[0], N[1] - B[1]) / 2]); pruceli(N, J, [2.0, 5.0, 7.0, 9.0]);
  for (const [X, Y, pil] of [[A, B, [0.35, 4.0, 15.0, L - 0.35]], [B1, N1, [0.3, 4.05]], [N, J, [0.35, 3.5, LJ - 0.35]]]) {
    const l = Math.hypot(Y[0] - X[0], Y[1] - X[1]), F = G.sub(X[0], X[1], Math.atan2(Y[1] - X[1], Y[0] - X[0]));
    K.pilastry(G, X, Y, pil, 0.6, 0.25, 381.75, 389.7, BILA); K.pilastry(G, X, Y, pil, 0.5, 0.2, 390.2, 393.7, BILA);
    K.box(F, 0, l, -0.35, 0, 381.3, 381.75, BILA, { dno: true }); K.box(F, 0, l, -0.35, 0, 389.75, 390.1, BILA, { dno: true });
    K.box(F, 0, l, -0.3, 0, 393.7, 394.1, BILA); K.box(F, 0, l, -0.7, 0.3, 394.1, E, BILA, { dno: true, top: PLECH });
    for (let s = 0.4; s < l; s += 0.75) K.box(F, s - 0.12, s + 0.12, -0.6, 0, 393.75, 394.1, STIN);
  }
  // parter: hnědočervený kamenný obklad, výkladce, markýzy k I. P. Pavlova
  const parter = (X, Y, vykl, mark) => {
    const l = Math.hypot(Y[0] - X[0], Y[1] - X[1]), F = G.sub(X[0], X[1], Math.atan2(Y[1] - X[1], Y[0] - X[0]));
    K.box(F, 0, l, -0.08, 0, DNO, 381.3, '#7a5444'); K.box(F, 0, l, -0.12, 0, 379.9, 381.3, '#e2ddc9');
    for (const [u, s] of vykl) {
      const z = K.vyskaF(F, u, -1.5); K.okna(F, [0, 0], [l, 0], { pozice: [u], pocet: 1, sirka: s, rady: [[z + 0.7, 379.6]], sklo: '#2c343e', ram: '#4d352b', ramS: 0.14, parapet: false, sviti: 0.8, od: 0.12 });
      K.box(F, u - s / 2, u + s / 2, -0.2, 0, 378.5, 378.65, '#4d352b'); K.box(F, u - 0.05, u + 0.05, -0.19, 0, z + 0.7, 379.6, '#4d352b');
      if (mark) K.quad('X', F, [u - s / 2 - 0.2, -0.15, 379.9], [u + s / 2 + 0.2, -0.15, 379.9], [u + s / 2 + 0.2, -1.9, 379.0], [u - s / 2 - 0.2, -1.9, 379.0], '#ece5d6');
    }
  };
  parter(A, B, [[2.3, 2.3], [6.1, 2.4], [9.5, 1.8], [12.9, 2.4], [16.8, 2.3]]); parter(B, N, [[2.2, 2.2]]); parter(N, J, [[2.3, 3.2], [7.0, 4.6]], true);
  // vikýře a nárožní věžička na nízkém soklu
  for (const u of [2.0, 4.4, 6.6, 8.7, 10.8, 12.9, 15.2]) vikyr(A, B, u, 1.5, 1); for (const u of [3.0, 5.0, 7.0, 9.0]) vikyr(N, J, u, 1.5, 1);
  const c = [stred[0] + dov[0] * 1.5, stred[1] + dov[1] * 1.5], V = G.sub(c[0], c[1], NAR);
  K.box(V, -1.95, 1.95, -1.75, 1.95, E, 395.5, ZED); K.box(V, -2.1, 2.1, -1.95, 2.1, 395.5, 395.8, BILA, { dno: true }); vezicka(V, 0, 0, 2.6, 395.8, 5.0, '#50474a', '#9c3f36');
  // dvorní strana a komíny
  const zd = Math.max(K.vyskaF(G, S[0], S[1] + 1), K.vyskaF(G, Z[0], Z[1] + 1));
  K.okna(G, Z, S, { pocet: 3, rady: [[393.6, 395.4], [389.8, 391.6], [385.9, 387.7], [382.1, 383.9], [378.2, 380.0]].filter(([h]) => h > zd + 0.4), sirka: 1.1, okraj: 1.4, sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  for (const [s, t] of [[0.8, 8.8], [5.2, 8.6], [10.4, 8.8]]) K.box(G, s - 0.45, s + 0.45, t - 0.8, t + 0.8, 397, 400.4, '#e2dccb', { top: '#55514c' });
}
