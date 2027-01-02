// Petřín 1113: nárožní dům naproti 1132, světlá krémová fasáda, šedá mansarda s obloukovými vikýři a na JZ nároží světle šedá zaoblená
// střecha (nízká helmice bez cibule). Podle fotky 082 (jižní průčelí, nároží, vikýře), ortofota (velký obloukový vikýř na severu, vikýře)
// a laseru (hřeben 458,5 m n. m.). Průčelí k Raisově ulici a parter jsou odhad.
export default function (M, K) {
  // výšky h = laser (m n. m. − 383), body ve světových souřadnicích; DZ posouvá dům na úroveň ulice v mapě (terén mapy je vyhlazený)
  const DZ = -1.5, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = ([x, y]) => [x - OX, y - OY], F = K.ramec(0, 0, DZ, 0);
  const RING = K.ccw(M.budovy[0].p), DNO = Math.min(M.b, ...RING.map(([x, y]) => K.vyska(x, y))) - DZ - 1;
  const hrana = (A, B) => { const a = w(A), b = w(B); return { G: K.ramec(a[0], a[1], DZ, Math.atan2(b[1] - a[1], b[0] - a[0])), L: Math.hypot(b[0] - a[0], b[1] - a[1]) }; };   // s podél zdi, t dovnitř
  const plocha = (col, ...b) => { const q = b.map(([x, y, h]) => [...w([x, y]), h]); q.length > 3 ? K.quad('R', F, ...q, col) : K.tri('R', F, ...q, col); };   // rovina střechy ze světových bodů
  const telo = (sokl, h1, zed, solCol, o = {}) => {      // podezdívka a zdi z půdorysu dat; o.dvur = barva zdí k severu
    K.hranol(F, RING, DNO, sokl, solCol, { vicko: false });
    for (const e of K.hrany(F, RING)) K.quad('X', F, [...e.A, sokl], [...e.B, sokl], [...e.B, h1], [...e.A, h1], o.dvur && e.n[1] > 0.5 ? o.dvur : zed);
    K.deska(F, RING, h1, o.vicko || zed, { buf: 'R' });
  };
  const komin = (x, y, h0, h1, a = 0.45, b = 0.6, col = '#b9a794') => { const p = w([x, y]); K.box(K.ramec(p[0], p[1], DZ, 0.06), -b, b, -a, a, h0, h1, col, { top: '#4b4641' }); };
  const okna = (e, osy, rady, o = {}) => K.okna(e.G, [0, 0], [e.L, 0], { pozice: osy, pocet: osy.length, sirka: 1.1, rady, sklo: '#3b4552', ram: '#efe9da', ramS: 0.14, parapet: true, pricle: '#e6e2d6', ...o });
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
  const ZED = '#ebe1d2', LEM = '#f8f3ea', STR = '#76777a', STR2 = '#6a6a6d', SV = '#9ba3a8', SOKL = '#a59c90', RIM = '#d8ccba', E = 71.2;
  telo(54.2, E, ZED, SOKL, { dvur: '#d5c8b2', vicko: STR2 });
  // mansarda do ulic, sedlo do L, ve dvoře úžlabí
  const o = [[1884.7, 908.9, 71.2], [1886.25, 890.4, 71.2], [1888.8, 888.2, 71.2], [1901.9, 889.5, 71.2]], m = [[1886.1, 908.8, 73.2], [1887.65, 891.2, 73.2], [1889.4, 889.75, 73.2], [1901.75, 891.05, 73.2]];
  const NR = [1889.85, 909.1, 75.6], R = [1891.3, 893.7, 75.6], ER = [1901.45, 894.7, 75.5], NB = [1895.6, 909.63, 71.7], KR = [1896.7, 901.0, 71.2], EB = [1900.9, 901.4, 70.9];
  for (const i of [0, 1, 2]) plocha(i === 1 ? SV : STR, o[i], o[i + 1], m[i + 1], m[i]);
  plocha(STR, m[0], m[1], R, NR); plocha(SV, m[1], m[2], R); plocha(STR, m[2], m[3], ER, R); plocha(STR2, NR, R, KR, [1896.9, 904.4, 71.6]); plocha(STR2, NR, [1896.9, 904.4, 71.6], NB); plocha(STR2, R, ER, EB, KR);
  const stena = (...q) => q.forEach((a, i) => { const b = q[i + 1]; if (b) K.quad('X', F, [...w(a), E - 0.5], [...w(b), E - 0.5], [...w(b), b[2] - 0.05], [...w(a), a[2] - 0.05], ZED); });
  stena(NB, NR, m[0], o[0]); stena(o[3], m[3], ER, EB); stena([1896.9, 904.4, 71.6], NB);
  const Z = hrana([1884.91, 908.69], [1886.51, 890.5]), N = hrana([1886.51, 890.5], [1888.9, 888.47]), J = hrana([1888.9, 888.47], [1901.85, 889.79]), S = hrana([1900.9, 901.37], [1898.8, 901.42]);
  const PATRA = [[60.2, 62.5], [63.8, 66.1], [67.4, 69.7]], OJ = [1.7, 4.7, 7.7, 10.9], OZ = [2.3, 5.9, 8.6, 11.5, 14.4, 16.9];
  for (const [e, q] of [[Z, OZ], [N, [N.L / 2]], [J, OJ]]) {
    const sw = e === N ? 1.35 : 1.15;
    okna(e, q, PATRA, { ram: LEM, sirka: sw }); okna(e, q, [[55.2, 57.8]], { ram: LEM, sirka: e === N ? 1.3 : 1.7, oblouk: 'seg', parapet: false });
    nadokni(e, q, 62.7, sw + 0.5, 'troj', LEM); nadokni(e, q, 66.3, sw + 0.45, 'rovna', LEM); K.pasy(e.G, [0, 0], [e.L, 0], 54.2, 58.6, 0.6, '#d9cdbb');
    K.pilastry(e.G, [0, 0], [e.L, 0], [0.2, e.L - 0.2], 0.4, 0.1, 59.0, 70.4, LEM);
  }
  K.rimsa(F, RING, 58.7, 0.35, 0.2, LEM); K.rimsa(F, RING, 66.8, 0.22, 0.12, LEM); K.rimsa(F, RING, E - 0.6, 0.6, 0.5, RIM);
  okna(S, [1.0], [[60.2, 62.2], [63.8, 65.8], [67.4, 69.2]], { ram: null, parapet: false });
  // nárožní zaoblená helmice s vikýřem
  const c = w([1889.9, 891.6]), T = K.ramec(c[0], c[1], DZ, 0);
  K.rotace(T, 0, 0, 71.25, [[3.05, 0], [2.8, 1.0], [2.55, 2.0], [2.05, 3.0], [1.3, 3.8], [0.6, 4.3], [0.05, 4.55]], 12, SV);
  vikyr(N, N.L / 2, 1.7, 0.0, 1.8, 71.4, 1.7, 'obl', LEM, SV, { vs: 0.6, ow: 1.0 });
  // obloukové vikýře: velký na severu, tři na západě, čtyři na jihu
  vikyr(Z, 2.6, 4.2, 0.1, 3.0, E, 1.3, 'obl', LEM, SV, { n: 3, vs: 1.5 });
  for (const u of [6.5, 9.2, 12.0]) vikyr(Z, u, 1.9, 0.1, 2.4, E, 1.7, 'obl', LEM, SV, { vs: 0.75, ow: 1.0 });
  for (const u of [3.6, 6.3, 9.0, 11.6]) vikyr(J, u, 1.5, 0.1, 2.2, E, 1.7, 'obl', LEM, SV, { vs: 0.65, ow: 0.9 });
  komin(1891.9, 898.9, 74.0, 77.0); komin(1890.6, 905.6, 74.4, 77.2); komin(1900.9, 896.3, 73.6, 76.4, 1.3, 0.3); komin(1893.6, 894.4, 74.6, 77.0);
}
