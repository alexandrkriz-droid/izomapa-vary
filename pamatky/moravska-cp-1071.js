// Moravská 1071: broskvový dům západní strany bloku s tmavou mansardou: uprostřed barokizující štít, po stranách nadezdívky se dvěma okny,
// nad nimi dva široké segmentové vikýře a střešní okno; dvorní polovina střechy světlý plech. Podle fotky 184, ortofota a laseru
// (hřeben 459,0 m n. m.). Čtyři patra, 6 os.
export default function (M, K) {
  const ULICE = [[1905.5, 844], [1907.5, 835.5]], Z_ULICE = 52.75;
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
  const ZED = '#e8c8a0', LEM = '#f2dfc2', STR = '#3f4047', PLECH = '#b9c2c8', SOKL = '#a08c72', E = 66.6, SKLO = '#33414c';
  const st = [[[1906.75, 845.9], [1918.86, 848.43]], [[1909.87, 832.6], [1921.43, 834.66]]];
  const prof = [[-0.02, E - 0.05, STR], [0.09, 69.6, STR], [0.48, 72.6, PLECH, true], [1.01, 71.2, PLECH]];
  telo(54.0, E, ZED, SOKL);
  strecha(st, prof, E, ZED);
  const Z = hrana(st[0][0], st[1][0]), m = Z.L / 2, OSY = [1.6, 3.2, m - 1.35, m + 1.35, Z.L - 3.2, Z.L - 1.6];
  okna(Z, [OSY[0], OSY[1], OSY[2], OSY[4], OSY[5]], [[54.5, 56.1]], { sklo: SKLO, ram: LEM, sirka: 1.0, pricle: false });
  dvere(Z, m + 1.35, 53.6, { ram: LEM });
  okna(Z, OSY, [[57.6, 59.5], [60.8, 62.7], [63.9, 65.6]], { sklo: SKLO, ram: LEM, sirka: 1.0 });
  for (const u of OSY) K.stit(Z.G, [u - 0.7, 0], [u + 0.7, 0], 59.75, 0.35, LEM, 'troj', { tl: 0.16, od: 0, rimsa: false });
  pas(Z, 56.7, 0.28, 0.14, LEM); pas(Z, 60.35, 0.14, 0.08, LEM); pas(Z, 63.3, 0.16, 0.1, LEM); pas(Z, E - 0.35, 0.35, 0.4, LEM);
  for (let h = 54.5; h < 56.6; h += 0.5) pas(Z, h, 0.08, 0.04, '#d6b58c');
  // nadezdívky v mansardě a střední štít s volutami
  for (const u of [2.4, Z.L - 2.4]) {
    K.box(Z.G, u - 1.6, u + 1.6, 0.02, 2.4, E, 69.0, ZED, { top: STR }); K.box(Z.G, u - 1.75, u + 1.75, -0.18, 2.4, 69.0, 69.2, LEM, { top: STR });
    okna(Z, [u - 0.8, u + 0.8], [[67.2, 68.7]], { sklo: SKLO, ram: LEM, sirka: 0.95, od: 0.05 });
  }
  const g = [[0, E], [4.6, E], [4.6, 67.6], [4.3, 68.9], [3.7, 69.3], [3.5, 70.2], [3.0, 70.5], [2.85, 71.1], [2.3, 71.5], [1.75, 71.1], [1.6, 70.5], [1.1, 70.2], [0.9, 69.3], [0.3, 68.9], [0, 67.6]];
  K.profil(Z.G, [m - 2.3, 0], [m + 2.3, 0], g, 0.45, ZED, { od: -0.4 }); K.lem(Z.G, [m - 2.3, 0], [m + 2.3, 0], g.slice(2), LEM, 0.14, 0.5, -0.35);
  K.box(Z.G, m - 2.2, m + 2.2, 0.3, 3.2, E, 69.4, STR); K.sedlo(Z.G, m - 1.5, m + 1.5, 0.35, 4.4, 69.4, 1.4, STR, { osa: 't', presah: 0.05, stit: false, tasky: false });
  okna(Z, [m - 1.35, m + 1.35], [[67.2, 68.6]], { sklo: SKLO, ram: LEM, sirka: 0.85, oblouk: 'pul', od: 0.1, pricle: false });
  K.box(Z.G, m - 0.12, m + 0.12, -0.1, 0.14, 71.5, 72.5, LEM);
  // segmentové vikýře a střešní okno
  for (const u of [2.5, Z.L - 2.5]) vikyr(Z, u, 2.5, 1.9, 3.4, 69.9, 1.1, 'obl', STR, STR, { vs: 0.45, n: 2, ow: 0.95, ram: '#7f8288', celo: STR });
  svetlik(st, prof, 0, 0.44, 0.58, 0.28, 0.4, '#dfe7ec');
  const [dx, dy] = bodStr(st, prof, 0, 0.62, 0.8); K.box(K.ramec(dx, dy, DZ, Z.G.a), -0.7, 0.7, -0.9, 0.9, 71, 72.5, '#8b8a86', { top: '#dfe3e4' });
  komin(st, prof, 0, 0.35, 0.66, 1.3, 0.35, 0.45, '#6d6d70');
  K.box(Z.G, 0, 0.25, 1.0, 5.6, 69.4, 70.4, ZED);
}
