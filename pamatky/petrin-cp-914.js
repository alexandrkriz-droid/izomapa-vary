// Petřín 914: vysoký řadový dům mezi 558 a 1298, světle modrošedá fasáda, bílý ozdobný středový štítek a dva štítové vikýře do ulice
// (fotka 082, částečně zakrytá). Tmavě šedomodrá střecha, vzadu široký dvorní rizalit s hřebenem do dvora a okrová dvorní fasáda (ortofoto).
// Střecha podle ortofota a laseru (hřeben 459,8 m n. m.), nižší patra a parter jsou odhad.
export default function (M, K) {
  // výšky h = laser (m n. m. − 383), body ve světových souřadnicích; DZ posouvá dům na úroveň ulice v mapě (terén mapy je vyhlazený)
  const DZ = 1.4, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = ([x, y]) => [x - OX, y - OY], F = K.ramec(0, 0, DZ, 0);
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
  const ZED = '#cbd5d6', LEM = '#f0f1ec', STR = '#4c565c', STR2 = '#454e54', SOKL = '#8f9494', E = 70.6;
  const st = [[[1916.81, 891.03], [1915.64, 904.13]], [[1931.77, 891.19], [1932.06, 904.13]]];
  const prof = [[-0.035, 70.4, STR], [0.5, 76.8, STR2], [0.93, 74.4, STR2], [1.015, 70.7, STR2]];
  telo(54.5, E, ZED, SOKL, { dvur: '#cf9a58' });
  strecha(st, prof, E, '#d4d3cb');
  const J = hrana(st[0][0], st[1][0]), S = hrana([1926.89, 905.55], [1920.71, 905.49]), OSY = [1.6, 4.5, 7.48, 10.45, 13.35], PATRA = [[59.9, 62.1], [63.6, 65.8], [67.2, 69.2]];
  // dvorní rizalit s bílými bočními zdmi
  K.box(J.G, 4.0, 10.05, 9.5, 14.35, E, 73.6, '#cf9a58'); K.box(J.G, 3.85, 4.1, 9.0, 14.3, 73.0, 74.3, '#e6e6e2'); K.box(J.G, 9.95, 10.2, 9.0, 14.3, 73.0, 74.3, '#e6e6e2');
  K.sedlo(J.G, 4.0, 10.05, 6.0, 14.35, 73.6, 2.6, STR, { osa: 't', presah: 0.1, tasky: false, stit: '#cf9a58' });
  okna(J, OSY, PATRA, { ram: LEM, sirka: 1.2 }); nadokni(J, OSY, 62.3, 1.75, 'obl', LEM); nadokni(J, OSY, 66.0, 1.65, 'rovna', LEM);
  okna(J, [OSY[0], OSY[1], OSY[3], OSY[4]], [[55.4, 57.7]], { ram: LEM, sirka: 1.5, parapet: false }); dvere(J, OSY[2], 54.5, { ram: LEM, oblouk: 'pul', barva: '#4b3a30' });
  K.pasy(J.G, [0, 0], [J.L, 0], 54.5, 58.4, 0.55, '#b6c0c1');
  pas(J, 58.5, 0.35, 0.22, LEM); pas(J, 63.0, 0.15, 0.08, LEM); pas(J, 66.6, 0.2, 0.1, LEM); pas(J, E - 0.6, 0.6, 0.5, LEM);
  K.pilastry(J.G, [0, 0], [J.L, 0], [0.25, 5.98, 8.98, J.L - 0.25], 0.45, 0.12, 58.8, E - 0.6, LEM);
  K.box(J.G, 6.3, 8.66, -0.85, 0, 63.1, 63.3, LEM, { dno: true }); K.balustrada(J.G, [6.35, -0.78], [8.6, -0.78], 63.3, 0.9, LEM, { krok: 0.35 });
  // středový štítek a štítové vikýře
  K.box(J.G, 5.9, 9.06, 0.05, 3.2, E, 73.2, LEM, { top: STR }); K.stit(J.G, [5.9, 0.05], [9.06, 0.05], 73.1, 2.0, LEM, 'vlna', { tl: 0.35, od: -0.3, lem: '#ffffff' }); K.sedlo(J.G, 5.9, 9.06, 0.2, 4.3, 73.1, 1.4, STR, { osa: 't', presah: 0, tasky: false, stit: LEM });
  K.okna(J.G, [5.9, 0], [9.06, 0], { pozice: [1.0, 2.16], pocet: 2, sirka: 0.8, rady: [[71.2, 72.8]], oblouk: 'pul', sklo: '#35404c', ram: '#b9c4c6', ramS: 0.1, parapet: false });
  for (const u of [2.5, 12.5]) vikyr(J, u, 1.9, 0.1, 2.9, E, 2.0, 'troj', LEM, STR, { ow: 1.0, vs: 1.2, ram: '#b9c4c6' });
  okna(S, [1.3, 3.1, 4.9], [[59.9, 61.8], [63.6, 65.5], [67.2, 69.0], [71.2, 72.8]], { ram: LEM, parapet: false });
  const D = hrana(st[1][1], st[0][1]); okna(D, [1.3, 3.6, 12.6, 14.1], [[59.9, 61.8], [63.6, 65.5], [67.2, 69.0]], { ram: LEM, parapet: false });
  for (const u of [1.2, 3.3, 12.4, 14.0]) vikyr(D, u, 1.1, 0.4, 2.4, 71.4, 2.2, 'ploch', '#6d777d', '#7d868b', { ram: null });
  komin(1920.6, 898.0, 75.6, 78.1); komin(1927.9, 898.0, 75.6, 78.1); komin(1922.4, 896.2, 75.4, 77.7); komin(1927.2, 896.2, 75.4, 77.7); komin(1917.0, 896.3, 74.6, 77.0, 1.3, 0.25, '#dcdad3'); komin(1931.5, 896.9, 74.6, 77.2, 1.3, 0.25, '#dcdad3');
}
