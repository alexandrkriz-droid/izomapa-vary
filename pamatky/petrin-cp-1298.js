// Petřín 1298: řadový dům mezi 914 a koncovým 692 s jasně červenou střechou a širokým světlým trojúhelným štítem uprostřed průčelí
// (fotka 082 a ortofoto), po stranách štítu v mansardě světlá střešní okna, vzadu úzký rizalit s valbičkou.
// Střecha podle ortofota a laseru (hřeben 458,3, okap 452,2 m n. m.); členění průčelí pod štítem je odhad.
export default function (M, K) {
  // výšky h = laser (m n. m. − 383), body ve světových souřadnicích; DZ posouvá dům na úroveň ulice v mapě (terén mapy je vyhlazený)
  const DZ = 1.9, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = ([x, y]) => [x - OX, y - OY], F = K.ramec(0, 0, DZ, 0);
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
  // --- dům
  const ZED = '#ece4d0', LEM = '#faf5e9', STR = '#b84a40', STR2 = '#9c3d37', SOKL = '#9d9383', PAS = '#c9b18c', E = 69.2;
  const st = [[[1931.77, 891.19], [1932.04, 903.23]], [[1942.22, 891.26], [1942.63, 903.26]]];
  const prof = [[-0.05, 69.1, STR], [0.05, 72.0, STR], [0.52, 75.3, STR2], [1.02, 72.0, STR2]];
  telo(55.0, E, ZED, SOKL, { dvur: '#bda78a' });
  strecha(st, prof, E, '#d8cdb8');
  const J = hrana(st[0][0], st[1][0]), S = hrana([1939.24, 905.21], [1935.88, 905.15]), D = hrana(st[1][1], st[0][1]), OSY = [1.55, 4.0, 6.45, 8.9], PATRA = [[60.2, 62.3], [63.8, 65.9], [66.6, 68.2]];
  K.box(J.G, 4.05, 7.45, 11.9, 13.95, E, 71.4, '#bda78a'); K.sedlo(J.G, 4.05, 7.45, 10.5, 13.95, 71.4, 1.3, STR, { osa: 't', valba: [0, 1.5], presah: 0.2, tasky: false });
  // štít: zeď přes mansardu a trojúhelník, za ním sedlo do hřebene
  const a = 1.75, b = 8.7;
  K.box(J.G, a, b, -0.05, 1.0, E - 0.2, 71.8, ZED); K.profil(J.G, [a, 0], [b, 0], [[0, 71.8], [b - a, 71.8], [(b - a) / 2, 75.1]], 0.3, ZED, { od: -0.25 });
  K.lem(J.G, [a, 0], [b, 0], [[-0.15, 71.7], [(b - a) / 2, 75.1], [b - a + 0.15, 71.7]], LEM, 0.2, 0.5, -0.3);
  K.sedlo(J.G, a, b, 0.25, 5.8, 71.85, 3.2, STR, { osa: 't', presah: 0, tasky: false, stit: ZED });
  const s0 = { G: J.G.sub(a, -0.05), L: b - a }; okna(s0, [1.45, 3.475, 5.5], [[69.7, 71.3]], { ram: LEM, sirka: 1.05 }); okna(s0, [3.475], [[72.3, 73.5]], { ram: LEM, sirka: 1.0, oblouk: 'pul', pricle: false });
  pas(s0, 71.65, 0.18, 0.1, LEM); for (const u of [0.25, 6.7]) K.box(s0.G, u - 0.25, u + 0.25, -0.1, 0.3, 71.6, 73.0, LEM);
  okna(J, OSY, PATRA.slice(0, 2), { ram: LEM }); okna(J, OSY, [[67.0, 68.4]], { ram: LEM }); nadokni(J, OSY, 62.5, 1.65, 'troj', LEM); nadokni(J, OSY, 66.1, 1.5, 'rovna', LEM);
  okna(J, [OSY[0], OSY[2], OSY[3]], [[55.9, 58.1]], { ram: LEM, sirka: 1.4, parapet: false }); dvere(J, OSY[1], 55.0, { ram: LEM });
  K.pasy(J.G, [0, 0], [J.L, 0], 55.0, 59.0, 0.55, '#d3c8b0'); pas(J, 59.1, 0.3, 0.2, PAS); pas(J, 63.1, 0.14, 0.07, PAS); pas(J, E - 0.55, 0.45, 0.45, LEM);
  K.pilastry(J.G, [0, 0], [J.L, 0], [0.22, J.L - 0.22], 0.44, 0.12, 59.4, E - 0.5, PAS);
  for (const u of [0.95, 9.5]) { const q = (s, t, h) => [s, t, h]; K.quad('X', J.G, q(u - 0.35, 1.4, 72.62), q(u + 0.35, 1.4, 72.62), q(u + 0.35, 3.1, 73.72), q(u - 0.35, 3.1, 73.72), '#d5dadb'); }
  okna(S, [1.7], [[60.2, 62.0], [63.8, 65.6], [67.0, 68.6]], { ram: null, parapet: false, sirka: 1.6 }); okna(D, [1.6, 8.9], [[60.2, 62.0], [63.8, 65.6], [67.0, 68.6], [70.0, 71.3]], { ram: null, parapet: false });
  komin(1942.3, 896.9, 74.0, 76.4, 1.2, 0.25, '#dcd6ca'); komin(1935.0, 897.9, 74.6, 76.4, 0.3, 0.4);
}
