// Petřín 767: velký nárožní dům na ohybu ulice, šedozelená omítka, 4 podlaží, průčelí lomené do tří ploch (3 + 3 + 3 osy),
// skoro bílá plechová střecha s nárožími a pěti červenohnědými vikýři. Podle fotek 081, 082, 083, 184, ortofota a laseru (hřeben 452 m n. m.).
export default function (M, K) {
  const ULICE = [[1774.34,891.99],[1776.8,888]], Z_ULICE = 34.6;
  // --- společné pomůcky západní a jižní řady Petřína; výšky h jsou přímo výšky mapy, body ve světových souřadnicích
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
  // nadezdívka v líci průčelí s obloučkem nad římsou (štít mezi vikýři)
  const nadezdivka = (e, u, sw, hl, h, v, ro, vo, zed, lem, str, o = {}) => {
    vikyr(e, u, sw, 0, hl, h, v, 'ploch', zed, lem, { n: 2, ram: lem, ...o });
    const p = [[sw / 2 - ro, h + v]]; for (let i = 0; i <= 8; i++) { const a = Math.PI * (1 - i / 8); p.push([sw / 2 + Math.cos(a) * ro, h + v + 0.12 + Math.sin(a) * vo]); } p.push([sw / 2 + ro, h + v]);
    K.profil(e.G, [u - sw / 2, 0], [u + sw / 2, 0], p, 0.35, zed, { od: -0.3, bok: lem });
  };
  // --- konec pomůcek
  const ZED = '#cbc5a4', LEM = '#eceadf', STR = '#dcdcda', STRS = '#c2c1be', SOKL = '#8f8b7c', CERV = '#8a4438', E = 49.8, T = 53.5;
  telo(35.9, E, ZED, SOKL, STRS);
  const a = [1774.2, 896.08], b = [1777.24, 889.42], c = [1786.27, 886.04], d = [1793.29, 885.37], f = [1786.42, 901.14], R0 = [...w([1780.2, 898.6]), T], R1 = [...w([1783.5, 892.06]), T];
  const [d1, f1, a1, b1, c1] = K.odsad([d, f, a, b, c].map(w), 0.35).map((p) => [...p, E - 0.12]), AW = [1, T + DZ, E + DZ, 0];
  K.quad('R', F, a1, b1, R1, R0, STR, AW); K.tri('R', F, b1, c1, R1, STR, AW); K.tri('R', F, c1, d1, R1, STR, AW); K.quad('R', F, d1, f1, R0, R1, STRS, AW);
  K.tri('X', F, [...w(f), E], [...w(a), E], [R0[0], R0[1], T - 0.08], ZED);
  const W = hrana(a, b), S1 = hrana(b, c), S2 = hrana(c, d), Z = hrana(d, f);
  K.rimsa(F, [d, f, a, b, c].map(w), E - 0.5, 0.45, 0.3, LEM);
  const OW = [1.35, 3.6, 5.85], OS = [1.7, 4.8, 7.9], O2 = [1.2, 3.2, 5.2];
  const NIZ = [37.0, 38.8], RADY = [[40.3, 42.3], [43.7, 45.8], [47.0, 48.7]];
  for (const [e, o] of [[W, OW], [S1, OS], [S2, O2]]) {
  okna(e, o, e === S2 ? [[37.9, 39.1], ...RADY] : [NIZ, ...RADY], { ram: LEM, sirka: 1.1 });
  pas(e, 39.5, 0.3, 0.14, LEM); pas(e, 46.35, 0.25, 0.12, LEM); pas(e, 42.95, 0.12, 0.08, LEM);
  for (const u of o) { pas(e, 46.02, 0.2, 0.22, LEM, u - 0.85, u + 0.85); pas(e, 42.35, 0.95, 0.06, '#dcd8c2', u - 0.6, u + 0.6); }
  }
  dvere(S1, 3.25, 35.65, { barva: '#4f3a2c', ram: LEM });
  for (const [e, u] of [[W, 1.9], [W, 5.3], [S1, 2.5], [S1, 6.4], [S2, 1.6]]) vikyr(e, u, 1.15, 0.9, e === W ? 2.6 : 1.9, E + 0.45, 1.25, 'troj', CERV, STR, { ram: CERV, vs: 0.55, ow: 0.6 });
  for (const u of [3.5, 6.5, 9.8, 13]) vikyr(Z, u, 1.1, 1.2, 2.2, E + 0.6, 1.1, 'troj', CERV, STRS, { ram: CERV, vs: 0.5, ow: 0.6 });
  K.box(K.ramec(R0[0], R0[1], DZ, W.G.a), 1.2, 1.9, -0.9, -0.3, T - 1, T + 1.0, '#b5aea2', { top: '#4b4641' });
  K.box(K.ramec(R1[0], R1[1], DZ, W.G.a), -0.5, 0.4, -0.3, 0.3, T - 1, T + 1.3, '#b5aea2', { top: '#4b4641' });
  K.quad('X', F, ...[[0.42, 0.55], [0.55, 0.55], [0.55, 0.7], [0.42, 0.7]].map(([u, v]) => { const p = mix(w(a), w(b), u), q = mix([R0[0], R0[1]], [R1[0], R1[1]], u); return [...mix(p, q, v), E + (T - E) * v + 0.1]; }), '#8fa0aa');
  okna(Z, [3.2, 6.6, 10, 13.4], [[40.3, 42.1], [43.7, 45.5], [47.0, 48.6]], { ram: null, parapet: false });
}
