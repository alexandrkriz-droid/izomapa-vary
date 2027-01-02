// Petřín 711: třípatrový dům o patro vyšší než 774, na východě průjezd s garáží. Vpředu rezavě hnědá, vzadu tmavá sedlová střecha
// se dvěma světlými vikýři u okapu a střešními okny, krémově žluté zdi a štít (fotky 184 a 082), dvorní křídla do U s terasami.
// Střecha podle ortofota a laseru (hřeben 450,0 m n. m.), průčelí do ulice je odhad.
export default function (M, K) {
  // výšky h = laser (m n. m. − 383), body ve světových souřadnicích; DZ posouvá dům na úroveň ulice v mapě (terén mapy je vyhlazený)
  const DZ = -9.3, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = ([x, y]) => [x - OX, y - OY], F = K.ramec(0, 0, DZ, 0);
  const RING = K.ccw(M.budovy[0].p), DNO = Math.min(M.b, ...RING.map(([x, y]) => K.vyska(x, y))) - DZ - 1;
  const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const hrana = (A, B) => { const a = w(A), b = w(B); return { G: K.ramec(a[0], a[1], DZ, Math.atan2(b[1] - a[1], b[0] - a[0])), L: Math.hypot(b[0] - a[0], b[1] - a[1]) }; };   // s podél zdi, t dovnitř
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
  const ZED = '#e6d1a0', LEM = '#f3e9d0', STR = '#a3644c', STR2 = '#574642', SOKL = '#9a8d78', TER = '#8f857c', E = 63.2;
  const st = [[[1829.13, 881.72], [1829.95, 890.4]], [[1840.41, 880.66], [1841.3, 889.3]]];
  const prof = [[-0.07, 62.95, STR], [0.49, 67.0, STR2], [1.03, 62.9, STR2]];
  const DUM = [...st.map((q) => q[0]), ...st.map((q) => q[1]).reverse()].map(w);
  const ZK = [[1829.95, 890.4], [1835.5, 889.8], [1835.95, 894.58], [1830.23, 895.18]].map(w), VK = [[1841.1, 886.7], [1844.77, 886.55], [1844.36, 894.92], [1839.29, 895.37], [1838.74, 889.51], [1841.3, 889.3]].map(w);
  K.hranol(F, DUM, DNO, 52.9, SOKL, { vicko: false }); K.hranol(F, DUM, 52.9, E, ZED);
  K.hranol(F, ZK, DNO, 55.6, ZED, { vicko: TER }); K.rimsa(F, ZK, 55.45, 0.3, 0.1, LEM);
  K.hranol(F, [[1829.95, 890.4], [1835.5, 889.8], [1835.75, 892.4], [1830.2, 892.95]].map(w), 55.6, 59.2, ZED, { vicko: STR2, vickoBuf: 'R' });
  K.hranol(F, VK, DNO, 55.9, ZED, { vicko: TER }); K.rimsa(F, VK, 55.75, 0.3, 0.1, LEM);
  strecha(st, prof, E, ZED);
  const J = hrana(st[0][0], st[1][0]), S = hrana(st[1][1], st[0][1]), V = hrana(st[1][0], st[1][1]), Z = hrana(st[0][1], st[0][0]), OSY = [1.5, 4.25, 7.05, 9.8];
  okna(J, [OSY[0], OSY[2], OSY[3]], [[53.8, 55.6]], { ram: LEM }); dvere(J, OSY[1], 52.9, { ram: LEM });
  okna(J, OSY, [[57.2, 59.3], [60.5, 62.3]], { ram: LEM }); nadokni(J, OSY, 59.45, 1.6, 'troj', LEM);
  pas(J, 56.3, 0.28, 0.14, LEM); pas(J, 60.0, 0.15, 0.08, LEM); pas(J, E - 0.55, 0.5, 0.4, LEM); pas(S, E - 0.4, 0.35, 0.25, LEM);
  K.pilastry(J.G, [0, 0], [J.L, 0], [0.25, J.L - 0.25], 0.45, 0.1, 56.5, E - 0.5, LEM);
  okna(V, [1.9, 6.2], [[57.2, 59.1], [60.5, 62.2]], { ram: LEM }); okna(V, [3.1, 5.6], [[64.0, 65.2]], { ram: LEM, sirka: 0.8, pricle: false });
  okna(Z, [4.4], [[64.4, 65.6]], { ram: LEM, sirka: 0.9, pricle: false });
  okna(S, [1.3, 4.2, 7.1, 10.0], [[60.4, 62.2]], { ram: null, parapet: false });
  for (const u of [3.75, 7.75]) vikyr(J, u, 1.5, 0.25, 1.9, 63.35, 1.25, 'troj', LEM, '#a3a19b', { vs: 0.55 });
  for (const [a, b] of [[0.16, 0.25], [0.84, 0.92], [0.45, 0.52]]) svetlik(st, prof, a, b, 0.6, 0.72);
  komin(1832.2, 886.3, 65.6, 68.0); komin(1840.0, 885.2, 65.6, 68.0);
}
