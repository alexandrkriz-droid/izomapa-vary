// Moravská 1100: jihozápadní nárožní dům bloku, světle modrá omítka, zaoblené nároží s balkony, tmavá mansarda s bílými vikýři a uprostřed
// západní strany štítová osa s malou šedomodrou bání. Podle fotky 184 (západní strana a báň), ortofota (členěná šedá střecha, oblé
// balkony na nároží) a laseru (hřeben 461,8 m n. m.).
export default function (M, K) {
  const ULICE = [[1912.8, 815], [1914.8, 806.5], [1920, 803.5]], Z_ULICE = 53.11;
  // --- společné pomůcky řady a bloku Moravská (východ); výšky h jsou přímo výšky mapy, body ve světových souřadnicích
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = ([x, y]) => [x - OX, y - OY];
  const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const teren = (ps) => Math.min(...ps.map((p) => K.vyska(...w(p))));
  const DZ = teren(ULICE) - Z_ULICE, F = K.ramec(0, 0, DZ, 0);      // dům sedí na ulici před průčelím
  const RING = K.ccw(M.budovy[0].p), DNO = Math.min(M.b, ...RING.map(([x, y]) => K.vyska(x, y))) - DZ - 1;
  const hrana = (A, B) => { const a = w(A), b = w(B); return { G: K.ramec(a[0], a[1], DZ, Math.atan2(b[1] - a[1], b[0] - a[0])), L: Math.hypot(b[0] - a[0], b[1] - a[1]) }; };   // s podél zdi, t dovnitř
  // tělo domu: podezdívka a zdi z půdorysu dat do výšky h1
  const telo = (sokl, h1, zed, solCol, vicko) => { K.hranol(F, RING, DNO, sokl, solCol, { vicko: false }); K.hranol(F, RING, sokl, h1, zed, { vicko: vicko || zed, vickoBuf: 'R' }); };
  // střecha tažená po dvojicích bodů [ulice, dvůr] s profilem [[podíl hloubky, výška, barva pásu], ...]; konce uzavře štítem
  const bodStr = (st, prof, i, u, v, dh = 0) => {
    let k = 0; while (k < prof.length - 2 && prof[k + 1][0] < v) k++;
    const [v0, h0] = prof[k], [v1, h1] = prof[k + 1], j = Math.min(i + 1, st.length - 1);
    return [...mix(mix(w(st[i][0]), w(st[i][1]), v), mix(w(st[j][0]), w(st[j][1]), v), u), h0 + (h1 - h0) * (v - v0) / (v1 - v0) + dh];
  };
  const strecha = (st, prof, hz, zed, o = {}) => {
    const pr = (i) => (o.konec && o.konec[i]) || prof, P = (i, k) => { const [v, h] = pr(i)[k]; return [...mix(w(st[i][0]), w(st[i][1]), v), h]; };
    const top = Math.max(...prof.map((q) => q[1])), low = Math.min(...prof.map((q) => q[1]));
    for (let i = 0; i + 1 < st.length; i++) {
      for (let k = 0; k + 1 < prof.length; k++) K.quad('R', F, P(i, k), P(i + 1, k), P(i + 1, k + 1), P(i, k + 1), prof[k][2], o.tasky === false || prof[k][3] ? undefined : [1, top + DZ, low + DZ, 0]);
      for (const k of [0, prof.length - 1]) { const a = P(i, k), b = P(i + 1, k); if (a[2] > hz + 0.05 || b[2] > hz + 0.05) { const q = [[a[0], a[1], hz], [b[0], b[1], hz], b, a]; K.quad('X', F, ...(k ? q.reverse() : q), zed); } }
    }
    for (const i of [0, st.length - 1]) { const q = pr(i).map((_, k) => P(i, k)), m = q.length; for (let k = 0; k + 1 < m; k++) { const c = [[q[k][0], q[k][1], hz], [q[k + 1][0], q[k + 1][1], hz], [...q[k + 1].slice(0, 2), Math.max(hz, q[k + 1][2] - 0.06)], [...q[k].slice(0, 2), Math.max(hz, q[k][2] - 0.06)]]; K.quad('X', F, ...(i ? c : c.reverse()), o.stit || zed); } }
  };
  // přesah střechy u volného štítu na začátku (i = 0) nebo konci řady dvojic
  const zavetri = (st, pr, i, k, col) => {
    const j = i ? i - 1 : 1, A = w(st[i][0]), B = w(st[j][0]), l = Math.hypot(A[0] - B[0], A[1] - B[1]), d = [(A[0] - B[0]) / l * k, (A[1] - B[1]) / l * k];
    const P = (q, m, dh) => { const [x, y] = mix(w(st[i][0]), w(st[i][1]), pr[q][0]); return [x + d[0] * m, y + d[1] * m, pr[q][1] + dh]; };
    for (let q = 0; q + 1 < pr.length; q++) { const a = [P(q, 0, 0), P(q, 1, 0), P(q + 1, 1, 0), P(q + 1, 0, 0)], b = [P(q, 1, -0.22), P(q + 1, 1, -0.22), P(q + 1, 1, 0.02), P(q, 1, 0.02)]; K.quad('R', F, ...(i ? a : a.reverse()), pr[q][2]); K.quad('X', F, ...(i ? b : b.reverse()), col); }
  };
  const svetlik = (st, prof, i, u0, u1, v0, v1, col = '#c9d6de') => K.quad('X', F, bodStr(st, prof, i, u0, v0, 0.09), bodStr(st, prof, i, u1, v0, 0.09), bodStr(st, prof, i, u1, v1, 0.09), bodStr(st, prof, i, u0, v1, 0.09), col);
  const komin = (st, prof, i, u, v, dh, a = 0.45, b = 0.6, col = '#b9a794') => { const [x, y, h] = bodStr(st, prof, i, u, v); K.box(K.ramec(x, y, DZ, hrana(st[0][0], st[1][0]).G.a), -b, b, -a, a, h - 1.2, h + dh, col, { top: '#4b4641' }); };
  const okna = (e, osy, rady, o = {}) => K.okna(e.G, [0, 0], [e.L, 0], { pozice: osy, pocet: osy.length, sirka: 1.1, rady, sklo: '#3b4552', ram: '#efe9da', ramS: 0.14, parapet: true, pricle: '#e6e2d6', ...o });
  const pas = (e, h, v, k, col, a = 0, b = e.L) => K.box(e.G, a, b, -k, 0.02, h, h + v, col);
  const balkon = (e, a, b, h, hl, deska, zab) => { K.box(e.G, a, b, -hl, 0, h - 0.22, h, deska, { dno: true }); K.box(e.G, a, b, -hl, -hl + 0.06, h, h + 0.95, zab); for (const s of [a, b]) K.box(e.G, s - 0.03, s + 0.03, -hl, 0, h, h + 0.95, zab); };
  const dvere = (e, u, h, o = {}) => K.dvere(e.G, [0, 0], [e.L, 0], u, 1.4, h + 2.6, { h0: h, barva: '#5a3c29', ram: '#e9e2d0', ramS: 0.22, oblouk: 'seg', od: 0.08, ...o });
  // vikýř s čelem t0 m za lícem zdi: tvar 'troj' (štítek) | 'ploch' | 'obl' (segment), n oken
  const vikyr = (e, u, sw, t0, hl, h, v, tvar, zed, str, o = {}) => {
    const G = e.G, a = u - sw / 2, b = u + sw / 2, n = o.n || 1, top = h + v;
    K.box(G, a, b, t0, t0 + hl, h, top, zed);
    K.okna(G, [a, t0], [b, t0], { pozice: Array.from({ length: n }, (_, i) => sw * (i + 0.5) / n), pocet: n, sirka: o.ow || Math.min(1.0, sw / n * 0.62), rady: [[h + 0.35, top - 0.3]], sklo: '#35404c', ram: o.ram === undefined ? '#efe9da' : o.ram, ramS: 0.1, parapet: false });
    if (tvar === 'troj') K.sedlo(G, a, b, t0, t0 + hl, top, o.vs || sw * 0.45, str, { osa: 't', presah: 0.15, stit: zed, tasky: false });
    else if (tvar === 'obl') for (let i = 0; i < 6; i++) {
      const q = (k) => [a - 0.12 + (sw + 0.24) * k / 6, top + Math.sin(Math.PI * k / 6) * (o.vs || 0.5)], [s0, z0] = q(i), [s1, z1] = q(i + 1);
      K.quad('R', G, [s0, t0 - 0.15, z0 + 0.06], [s1, t0 - 0.15, z1 + 0.06], [s1, t0 + hl, z1 + 0.06], [s0, t0 + hl, z0 + 0.06], str); K.quad('X', G, [s0, t0 - 0.12, top - 0.12], [s1, t0 - 0.12, top - 0.12], [s1, t0 - 0.12, z1 + 0.04], [s0, t0 - 0.12, z0 + 0.04], o.celo || zed);
    } else K.box(G, a - 0.12, b + 0.12, t0 - 0.15, t0 + hl, top, top + 0.14, str);
  };
  // --- konec pomůcek
  const ZED = '#ccdae2', LEM = '#eff2f2', STR = '#4b525a', PL1 = '#7c8085', PL2 = '#62676e', SOKL = '#8d9196', BILA = '#f2f3f0', ZAB = '#eceeee', E = 68.5;
  const A = [1912.9, 819.29], D = [1923.59, 804.32], R0 = [1914.95, 810.4], R1 = [1919.3, 805.35], RC = [1915.95, 806.2];
  const bez = (k) => mix(mix(R0, RC, k), mix(RC, R1, k), k), OBL = Array.from({ length: 7 }, (_, i) => bez(i / 6));
  // vlastní půdorys: místo zkosení z dat zaoblené nároží
  const back = [[1922.5, 821.65], [1923.0, 815.4], [1923.6, 814.9], [1926.3, 814.21]];
  const obvod = [A, ...OBL, D, [1926.3, 814.21], [1923.67, 815.3], [1925.05, 817.2], [1923.59, 819.31], [1922.93, 819.17], [1922.5, 821.65]].map(w);
  K.hranol(F, obvod, DNO, 54.7, SOKL, { vicko: false }); K.hranol(F, obvod, 54.7, E, ZED, { vicko: PL2, vickoBuf: 'R' });
  const st = [[A, back[0]], [R0, [1922.9, 816]], ...OBL.slice(1, 6).map((p, i) => [p, mix([1922.9, 816], [1924.2, 814.8], (i + 1) / 6)]), [R1, [1924.2, 814.8]], [D, back[3]]];
  const prof = [[-0.02, E - 0.05, STR], [0.12, 72.3, PL1], [0.5, 74.4, PL2], [1.0, 72.8, PL2]];
  strecha(st, prof, E, ZED, { tasky: false });
  const Z = hrana(A, R0), J = hrana(R1, D), rad = [[59.0, 61.1], [62.5, 64.5], [65.7, 67.4]], LU = [A, ...OBL, D];
  for (let i = 0; i + 1 < LU.length; i++) {                         // římsy obíhají i zaoblené nároží
    const e = hrana(LU[i], LU[i + 1]);
    for (const [h, v, k] of [[58.0, 0.28, 0.14], [61.9, 0.14, 0.08], [E - 0.5, 0.5, 0.42]]) pas(e, h, v, k, LEM);
  }
  const OZ = [1.5, 4.6, 7.5];
  okna(Z, OZ, [[55.3, 57.2]], { ram: LEM, oblouk: 'seg', pricle: false }); okna(Z, OZ, rad, { ram: LEM });
  okna(J, [1.1, 3.1], [[55.3, 57.2]], { ram: LEM, oblouk: 'seg', pricle: false }); okna(J, [1.1, 3.1], rad, { ram: LEM });
  // nároží: balkonová dvířka a tři oblé balkony
  for (const i of [1, 2, 3, 4]) { const e = hrana(OBL[i], OBL[i + 1]); okna(e, [e.L / 2], [[55.3, 57.2], ...rad.map(([a, b]) => [a - 0.5, b])], { ram: null, sirka: 0.85, parapet: false }); }
  for (const h of [58.35, 61.85, 65.05]) {
    const B0 = OBL.map(w), B1 = B0.map(([x, y], i) => { const a = B0[Math.max(0, i - 1)], b = B0[Math.min(6, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = i === 0 || i === 6 ? 0.55 : 1.0; return [x + (b[1] - a[1]) / l * k, y - (b[0] - a[0]) / l * k]; });
    for (let i = 0; i < 6; i++) {
      K.quad('X', F, [...B0[i], h], [...B0[i + 1], h], [...B1[i + 1], h], [...B1[i], h], LEM); K.quad('X', F, [...B1[i], h - 0.25], [...B1[i + 1], h - 0.25], [...B1[i + 1], h + 0.05], [...B1[i], h + 0.05], LEM);
      K.quad('X', F, [...B1[i], h + 0.18], [...B1[i + 1], h + 0.18], [...B1[i + 1], h + 0.9], [...B1[i], h + 0.9], '#8c969c'); K.quad('X', F, [...B1[i], h + 0.82], [...B1[i + 1], h + 0.82], [...B1[i + 1], h + 0.95], [...B1[i], h + 0.95], ZAB);
    }
    for (const i of [0, 6]) K.quad('X', F, [...B0[i], h], [...B1[i], h], [...B1[i], h + 0.95], [...B0[i], h + 0.95], '#8c969c');
  }
  // mansarda: štítová osa s bání na západní straně, bílé vikýře
  const u = 5.9; K.box(Z.G, u - 1.7, u + 1.7, -0.05, 2.6, E, 72.0, ZED); K.stit(Z.G, [u - 1.7, 0], [u + 1.7, 0], 72.0, 0.9, ZED, 'pul', { tl: 0.35, od: -0.28, lem: LEM });
  okna(Z, [u - 0.75, u + 0.75], [[69.3, 71.3]], { ram: LEM, sirka: 0.85, oblouk: 'seg', od: 0.1, pricle: false }); pas(Z, 71.75, 0.2, 0.25, LEM, u - 1.8, u + 1.8);
  K.box(Z.G, u - 1.6, u + 1.6, 0.35, 3.2, 72.0, 73.0, BILA, { top: '#aeb8be' });
  K.rotace(Z.G, u, 1.75, 73.0, [[1.35, 0], [1.5, 0.35], [1.3, 0.95], [0.75, 1.4], [0.3, 1.65], [0.2, 2.1], [0.02, 2.9]], 10, '#7f98a8');
  vikyr(Z, 1.9, 1.9, 0.2, 2.2, E, 2.1, 'obl', BILA, STR, { vs: 0.45 });
  vikyr(J, 2.4, 1.9, 0.2, 2.2, E, 2.1, 'obl', BILA, STR, { vs: 0.45 });
  { const e = hrana(OBL[2], OBL[4]); vikyr(e, e.L / 2, 1.7, 0.25, 2.2, E, 2.1, 'obl', BILA, STR, { vs: 0.45 }); }
  for (const [i, a, b, v] of [[0, 0.2, 0.3, 0.3], [0, 0.6, 0.7, 0.68], [8 - 1, 0.35, 0.5, 0.3], [7, 0.65, 0.8, 0.3]]) svetlik(st, prof, i, a, b, v, v + 0.1, '#aebcc6');
  komin(st, prof, 0, 0.1, 0.5, 1.2, 0.35, 0.8, '#d0d5d6'); komin(st, prof, 0, 0.85, 0.62, 1.1, 0.35, 0.45, '#d0d5d6');
}
