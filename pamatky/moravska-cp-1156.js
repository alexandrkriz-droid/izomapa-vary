// Moravská 1156: druhý dům řady, okrově krémová omítka, růžová římsa, tmavá sedlová střecha s bílými lemy; na obě strany uprostřed
// široký štítový vikýř, po stranách úzké vikýře. Podle ortofota, fotky 184 (severní štít a barva) a laseru (hřeben 449,1 m n. m.).
export default function (M, K) {
  const ULICE = [[1862, 860], [1867, 861]], Z_ULICE = 47.25;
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
  const ZED = '#e6d3a8', LEM = '#f0e6cf', RUZ = '#dcb5a6', STR = '#494a50', STR2 = '#5c5350', SOKL = '#9d8f7c', E = 61.5;
  const st = [[[1861.1, 861.26], [1858.53, 872.75]], [[1872.65, 863.73], [1870.96, 873.32]]];
  const prof = [[-0.03, E - 0.1, STR2], [0.5, 66.1, STR], [1.03, E - 0.1, STR]];
  telo(49.2, E, ZED, SOKL);
  strecha(st, prof, E, ZED, { stit: '#dcd4c0' });
  const J = hrana(st[0][0], st[1][0]), S = hrana(st[1][1], st[0][1]), m = J.L / 2;
  okna(J, [1.5, 3.9, 7.9, 10.3], [[50.0, 51.9]], { ram: LEM, oblouk: 'seg', pricle: false });
  okna(J, [1.5, 3.9, m, 7.9, 10.3], [[53.6, 55.8], [57.4, 59.4]], { ram: LEM });
  dvere(J, m, 49.0, { ram: RUZ });
  for (let h = 49.7; h < 52.4; h += 0.45) pas(J, h, 0.08, 0.04, '#d6c295');
  pas(J, 52.6, 0.25, 0.14, RUZ); pas(J, 56.5, 0.15, 0.08, LEM); pas(J, E - 0.5, 0.5, 0.45, RUZ); pas(S, E - 0.5, 0.5, 0.4, RUZ);
  for (const u of [1.5, 3.9, 7.9, 10.3]) pas(J, 56.05, 0.16, 0.2, LEM, u - 0.8, u + 0.8);
  balkon(J, m - 1.3, m + 1.3, 53.3, 0.85, LEM, '#3c3d40');
  okna(S, [1.6, 4.4, 7.5, 10.4], [[50.6, 52.4], [53.6, 55.8], [57.4, 59.4]], { ram: null, parapet: false });
  for (const e of [J, S]) {
    const c = e.L / 2; vikyr(e, c, 3.9, 0.1, 4.2, E, 2.0, 'troj', ZED, STR2, { n: 2, vs: 1.7 });
    for (const u of [c - 4.1, c + 4.1]) vikyr(e, u, 1.3, 0.35, 2.6, E + 0.25, 1.55, 'troj', ZED, STR);
  }
  svetlik(st, prof, 0, 0.3, 0.37, 0.6, 0.72); svetlik(st, prof, 0, 0.53, 0.6, 0.36, 0.44, '#8fa0ac');
  for (const u of [0.22, 0.72]) svetlik(st, prof, 0, u, u + 0.08, 0.33, 0.42, '#3a434d');
  komin(st, prof, 0, 0.03, 0.55, 1.0); komin(st, prof, 0, 0.8, 0.53, 0.9);
}
