// Moravská 1095: nejvyšší dům západní strany bloku, světle mátová omítka, vysoká tmavá břidlicová mansarda: uprostřed vystupuje zeď se dvěma
// okny, po stranách bílé vikýře se segmentem po dvou oknech, výš řada malých tmavých vikýřů, nahoře mírná šedomodrá plechová střecha.
// Podle fotky 184, ortofota a laseru (hřeben 462,5 m n. m.).
export default function (M, K) {
  const ULICE = [[1908.5, 831], [1911.5, 820.5]], Z_ULICE = 52.85;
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
  const ZED = '#cfded2', LEM = '#eef2ea', STR = '#454c55', PL1 = '#64717a', PL2 = '#4d5964', SOKL = '#8f958f', BILA = '#f1f3ee', E = 68.7;
  const st = [[[1909.87, 832.6], [1921.43, 834.66]], [[1912.9, 819.29], [1922.5, 821.65]]];
  const prof = [[-0.02, E - 0.05, STR], [0.1, 73.5, PL1], [0.5, 75.2, PL2], [1.02, 73.7, PL2]];
  telo(54.2, E, ZED, SOKL);
  strecha(st, prof, E, ZED);
  const Z = hrana(st[0][0], st[1][0]), m = Z.L / 2, OSY = [1.7, 3.2, m - 0.95, m + 0.95, Z.L - 3.2, Z.L - 1.7];
  okna(Z, [OSY[0], OSY[1], OSY[3], OSY[4], OSY[5]], [[55.0, 56.9]], { ram: LEM, sirka: 1.0, oblouk: 'seg', pricle: false });
  dvere(Z, m - 0.95, 53.9, { barva: '#3d4a45', ram: LEM });
  okna(Z, OSY, [[58.7, 60.9], [62.3, 64.4], [65.7, 67.5]], { ram: LEM, sirka: 1.0 });
  pas(Z, 57.7, 0.3, 0.15, LEM); pas(Z, 61.6, 0.15, 0.08, LEM); pas(Z, 65.0, 0.15, 0.08, LEM); pas(Z, E - 0.5, 0.5, 0.45, LEM);
  for (let h = 54.6; h < 57.6; h += 0.5) pas(Z, h, 0.08, 0.04, '#b8cabd');
  K.pilastry(Z.G, [0, 0], [Z.L, 0], [0.3, m - 2.2, m + 2.2, Z.L - 0.3], 0.45, 0.12, 58, E - 0.5, LEM);
  for (const h of [58.4, 62.0]) balkon(Z, m - 1.9, m + 1.9, h, 0.95, LEM, '#3c4043');
  // mansarda: střední zděný výstupek, bílé vikýře, horní malé vikýře
  K.box(Z.G, m - 2.2, m + 2.2, 0.0, 2.2, E, 72.0, ZED, { top: PL1 }); K.box(Z.G, m - 2.35, m + 2.35, -0.25, 2.2, 72.0, 72.25, LEM, { top: PL1 });
  okna(Z, [m - 0.95, m + 0.95], [[69.5, 71.3]], { ram: LEM, sirka: 0.95 });
  for (const u of [2.45, Z.L - 2.45]) vikyr(Z, u, 2.7, 0.15, 2.0, E, 2.35, 'obl', BILA, STR, { vs: 0.6, n: 2, ow: 0.85 });
  for (const u of [2.45, m, Z.L - 2.45]) vikyr(Z, u, 1.9, 0.95, 2.6, 72.3, 1.15, 'obl', STR, PL1, { vs: 0.25, n: u === m ? 1 : 2, ow: 0.65, ram: '#7f8890', celo: STR });
  komin(st, prof, 0, 0.3, 0.5, 1.3, 0.35, 0.6, '#c8cec6'); komin(st, prof, 0, 0.26, 0.9, 1.1, 0.35, 0.35, '#c8cec6');
}
