// Petřín 558: vysoký řadový dům mezi nárožním 1113 a 914, okrově krémová fasáda o čtyřech osách a čtyři červené obloukové vikýře
// v krémových rámech (fotka 082). Vpředu rezavě červená, vzadu tmavě hnědočervená střecha s valbou nad dvorním rizalitem.
// Střecha podle ortofota a laseru (hřeben 458,8 m n. m.), parter a nižší patra jsou odhad.
export default function (M, K) {
  // výšky h = laser (m n. m. − 383), body ve světových souřadnicích; DZ posouvá dům na úroveň ulice v mapě (terén mapy je vyhlazený)
  const DZ = 0.6, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = ([x, y]) => [x - OX, y - OY], F = K.ramec(0, 0, DZ, 0);
  const RING = K.ccw(M.budovy[0].p), DNO = Math.min(M.b, ...RING.map(([x, y]) => K.vyska(x, y))) - DZ - 1;
  const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const hrana = (A, B) => { const a = w(A), b = w(B); return { G: K.ramec(a[0], a[1], DZ, Math.atan2(b[1] - a[1], b[0] - a[0])), L: Math.hypot(b[0] - a[0], b[1] - a[1]) }; };   // s podél zdi, t dovnitř
  const telo = (sokl, h1, zed, solCol, o = {}) => {      // podezdívka a zdi z půdorysu dat; o.dvur = barva zdí k severu
    K.hranol(F, RING, DNO, sokl, solCol, { vicko: false });
    for (const e of K.hrany(F, RING)) K.quad('X', F, [...e.A, sokl], [...e.B, sokl], [...e.B, h1], [...e.A, h1], o.dvur && e.n[1] > 0.5 ? o.dvur : zed);
    K.deska(F, RING, h1, o.vicko || zed, { buf: 'R' });
  };
  // střecha po dvojicích bodů [ulice, dvůr] s profilem [[podíl hloubky, výška, barva], ...]; konce uzavře štítem
  const strecha = (st, prof, hz, zed) => {
    const P = (i, k) => [...mix(w(st[i][0]), w(st[i][1]), prof[k][0]), prof[k][1]], top = Math.max(...prof.map((q) => q[1])), low = Math.min(...prof.map((q) => q[1])), m = prof.length;
    for (let i = 0; i + 1 < st.length; i++) {
      for (let k = 0; k + 1 < m; k++) K.quad('R', F, P(i, k), P(i + 1, k), P(i + 1, k + 1), P(i, k + 1), prof[k][2], [1, top + DZ, low + DZ, 0]);
      for (const k of [0, m - 1]) { const a = P(i, k), b = P(i + 1, k); if (a[2] > hz + 0.05) K.quad('X', F, ...(k ? [b, a, [a[0], a[1], hz], [b[0], b[1], hz]] : [[a[0], a[1], hz], [b[0], b[1], hz], b, a]), zed); }
    }
    for (const i of [0, st.length - 1]) for (let k = 0; k + 1 < m; k++) {
      const a = P(i, k), b = P(i, k + 1), c = [[a[0], a[1], hz], [b[0], b[1], hz], [b[0], b[1], Math.max(hz, b[2] - 0.06)], [a[0], a[1], Math.max(hz, a[2] - 0.06)]];
      K.quad('X', F, ...(i ? c : c.reverse()), zed);
    }
  };
  const bodStr = (st, prof, u, v, dh = 0) => {             // bod na střeše (první pole dvojic)
    let k = 0; while (k < prof.length - 2 && prof[k + 1][0] < v) k++;
    const [v0, h0] = prof[k], [v1, h1] = prof[k + 1];
    return [...mix(mix(w(st[0][0]), w(st[0][1]), v), mix(w(st[1][0]), w(st[1][1]), v), u), h0 + (h1 - h0) * (v - v0) / (v1 - v0) + dh];
  };
  const svetlik = (st, prof, u0, u1, v0, v1, col = '#c3d0d8') => K.quad('X', F, bodStr(st, prof, u0, v0, 0.09), bodStr(st, prof, u1, v0, 0.09), bodStr(st, prof, u1, v1, 0.09), bodStr(st, prof, u0, v1, 0.09), col);
  const komin = (x, y, h0, h1, a = 0.45, b = 0.6, col = '#b9a794') => { const p = w([x, y]); K.box(K.ramec(p[0], p[1], DZ, 0.06), -b, b, -a, a, h0, h1, col, { top: '#4b4641' }); };
  const okna = (e, osy, rady, o = {}) => K.okna(e.G, [0, 0], [e.L, 0], { pozice: osy, pocet: osy.length, sirka: 1.1, rady, sklo: '#3b4552', ram: '#efe9da', ramS: 0.14, parapet: true, pricle: '#e6e2d6', ...o });
  const pas = (e, h, v, k, col, a = 0, b = e.L) => K.box(e.G, a, b, -k, 0.02, h, h + v, col);
  const dvere = (e, u, h, o = {}) => K.dvere(e.G, [0, 0], [e.L, 0], u, 1.4, h + 2.6, { h0: h, barva: '#5a3c29', ram: '#e9e2d0', ramS: 0.22, oblouk: 'seg', od: 0.08, ...o });
  const nadokni = (e, osy, h, sw, tvar, col) => { for (const u of osy) {      // římsa, trojúhelník nebo oblouk nad oknem
    const p = tvar === 'troj' ? [[0, h], [sw, h], [sw / 2, h + sw * 0.3]] : tvar === 'obl' ? [[0, h], [sw, h], [sw * 0.8, h + 0.3], [sw / 2, h + 0.42], [sw * 0.2, h + 0.3]] : [[0, h], [sw, h], [sw, h + 0.2], [0, h + 0.2]];
    K.profil(e.G, [u - sw / 2, 0], [u + sw / 2, 0], p, 0.18, col, { od: 0 });
  } };
  // vikýř s čelem t0 m za lícem zdi: 'troj' (štítek) | 'ploch' | 'obl' (oblouková stříška)
  const vikyr = (e, u, sw, t0, hl, h, v, tvar, zed, str, o = {}) => {
    const G = e.G, a = u - sw / 2, b = u + sw / 2, n = o.n || 1, top = h + v;
    K.box(G, a, b, t0, t0 + hl, h, top, o.bok || zed); K.box(G, a, b, t0 - 0.05, t0, h, top, zed);
    K.okna(G, [a, t0 - 0.05], [b, t0 - 0.05], { pozice: Array.from({ length: n }, (_, i) => sw * (i + 0.5) / n), pocet: n, sirka: o.ow || Math.min(1.0, sw / n * 0.62), rady: [[h + 0.35, top - 0.2]], sklo: '#35404c', ram: o.ram === undefined ? '#efe9da' : o.ram, ramS: 0.1, parapet: false, oblouk: o.oblouk });
    if (tvar === 'troj') K.sedlo(G, a, b, t0, t0 + hl, top, o.vs || sw * 0.45, str, { osa: 't', presah: 0.15, stit: zed, tasky: false });
    else if (tvar === 'obl') for (let i = 0; i < 6; i++) {
      const q = (k) => [a - 0.12 + (sw + 0.24) * k / 6, top + Math.sin(Math.PI * k / 6) * (o.vs || 0.5)], [s0, z0] = q(i), [s1, z1] = q(i + 1);
      K.quad('R', G, [s0, t0 - 0.2, z0 + 0.06], [s1, t0 - 0.2, z1 + 0.06], [s1, t0 + hl, z1 + 0.06], [s0, t0 + hl, z0 + 0.06], str); K.quad('X', G, [s0, t0 - 0.17, top - 0.08], [s1, t0 - 0.17, top - 0.08], [s1, t0 - 0.17, z1 + 0.04], [s0, t0 - 0.17, z0 + 0.04], zed);
    } else K.box(G, a - 0.12, b + 0.12, t0 - 0.15, t0 + hl, top, top + 0.14, str);
  };
  // --- dům
  const ZED = '#e5cda4', LEM = '#f3e6cb', STR = '#a65f4e', STR2 = '#6f4441', SOKL = '#a08c70', CERV = '#8e4038', E = 70.5;
  const st = [[[1901.85, 889.79], [1900.79, 902.64]], [[1916.81, 891.03], [1915.64, 904.13]]];
  const prof = [[-0.035, 70.3, STR], [0.475, 75.8, STR2], [1.02, 70.4, STR2]];
  telo(53.9, E, ZED, SOKL, { dvur: '#c9b08a' });
  strecha(st, prof, E, '#d9c6a4');
  const J = hrana(st[0][0], st[1][0]), S = hrana([1913.48, 905.26], [1906.77, 904.65]), SZ = hrana([1906.88, 903.38], [1900.79, 902.64]), OSY = [2.3, 5.75, 9.2, 12.65], PATRA = [[59.3, 61.5], [63.0, 65.2], [66.8, 68.9]];
  K.sedlo(J.G, 5.0, 11.75, 9.0, 14.35, 70.45, 2.4, STR2, { osa: 't', valba: [0, 2.2], presah: 0.25, tasky: false });
  okna(J, OSY, PATRA, { ram: LEM, sirka: 1.75 }); nadokni(J, OSY, 61.7, 2.3, 'troj', LEM); nadokni(J, OSY, 65.4, 2.2, 'rovna', LEM);
  okna(J, [OSY[0], OSY[2], OSY[3]], [[54.7, 57.1]], { ram: LEM, sirka: 1.9, oblouk: 'seg', parapet: false }); dvere(J, OSY[1], 53.8, { ram: LEM });
  K.pasy(J.G, [0, 0], [J.L, 0], 53.9, 57.9, 0.55, '#cdb389');
  pas(J, 58.0, 0.35, 0.22, LEM); pas(J, 62.55, 0.15, 0.08, LEM); pas(J, 66.2, 0.2, 0.1, LEM); pas(J, 69.3, 0.25, 0.12, LEM); pas(J, E - 0.6, 0.6, 0.5, LEM);
  K.pilastry(J.G, [0, 0], [J.L, 0], [0.25, J.L - 0.25], 0.5, 0.12, 58.3, E - 0.6, LEM);
  for (const u of OSY) vikyr(J, u, 1.75, 0.1, 2.3, E, 1.75, 'obl', LEM, STR, { bok: CERV, vs: 0.8, ow: 0.95, ram: '#ffffff' });
  okna(S, [1.5, 3.4, 5.3], [[59.3, 61.2], [63.0, 64.9], [66.8, 68.6]], { ram: null, parapet: false }); okna(SZ, [1.6, 4.3], [[59.3, 61.2], [63.0, 64.9], [66.8, 68.6]], { ram: null, parapet: false });
  const D = hrana(st[1][1], st[0][1]); for (const u of [1.3, 10.3, 11.9, 13.5]) vikyr(D, u, 1.1, 0.5, 2.0, 70.9, 1.2, 'ploch', '#8b7d74', '#9a9a9a', { ram: null });
  komin(1905.9, 897.7, 74.6, 77.1); komin(1905.8, 895.6, 75.0, 77.1); komin(1912.1, 896.3, 75.0, 77.1); komin(1902.0, 895.0, 74.0, 76.4, 1.2, 0.25, '#d9cfc0'); svetlik(st, prof, 0.12, 0.17, 0.6, 0.67);
}
