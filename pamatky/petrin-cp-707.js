// Petřín 707: řadový dům o 4 osách, světle zelená omítka, 3 podlaží; v 1. patře segmentové frontonky, ve 2. patře rovné, uprostřed
// střechy nadezdívka se segmentovým štítkem a dva malé vikýře, světlá plechová střecha, zadní polovina tmavá. Podle fotek 081, 082 a 184.
export default function (M, K) {
  const ULICE = [[1762.9,916.6],[1765,912]], Z_ULICE = 32.98;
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
  const ZED = '#cdd0b2', LEM = '#ebeadb', STR = '#d9d8d3', STR2 = '#57504c', SOKL = '#8f8f7f', E = 45.4;
  const st = [[[1762.32, 921.59], [1769.36, 924.68]], [[1766.25, 912.98], [1773.34, 916.16]]];
  const prof = [[-0.035, E - 0.1, STR], [0.5, 49.6, STR2], [1.035, E - 0.1, STR2]];
  telo(33.9, E, ZED, SOKL, STR2); strecha(st, prof, E, ZED);
  const Z = hrana(st[0][0], st[1][0]), V = hrana(st[1][1], st[0][1]), O = [1.35,3.6,5.86,8.11];
  okna(Z, O.slice(2), [[34.9, 36.8]], { ram: LEM }); dvere(Z, O[1], 33.6, { barva: '#4b3c31', ram: LEM }); dvere(Z, O[0], 33.4, { barva: '#54443a', ram: LEM });
  okna(Z, O, [[38.5, 40.4], [42.0, 43.8]], { ram: LEM, sirka: 1.05, ramS: 0.18 });
  K.pasy(Z.G, [0, 0], [Z.L, 0], 34.0, 37.4, 0.6, '#bcbfa2');
  pas(Z, 37.5, 0.28, 0.14, LEM); pas(Z, 41.5, 0.16, 0.1, LEM); pas(Z, E - 0.5, 0.5, 0.42, LEM); pas(V, E - 0.4, 0.4, 0.3, LEM);
  for (const u of O) { K.stit(Z.G, [u - 0.85, 0], [u + 0.85, 0], 40.65, 0.42, LEM, 'pul', { tl: 0.2, od: 0, rimsa: false }); pas(Z, 44.1, 0.18, 0.2, LEM, u - 0.8, u + 0.8); }
  okna(V, [1.7, 4.7, 7.7], [[38.5, 40.2], [42.0, 43.7]], { ram: null, parapet: false });
  vikyr(Z, 4.73, 3.1, 0, 3.4, E, 1.95, 'obl', ZED, STR, { ow: 1.15, vs: 0.7, celo: LEM, ram: LEM });
  for (const u of [1.35, 8.1]) vikyr(Z, u, 1.05, 0.5, 1.9, E + 0.3, 1.15, 'troj', LEM, STR, { ow: 0.55, vs: 0.4, ram: '#a06a58' });
  komin(st, prof, 0, 0.3, 0.52, 0.9, 0.4, 0.9, '#a89f93');
}
