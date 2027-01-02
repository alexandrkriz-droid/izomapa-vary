// Petřín 1132: nárožní dům do Raisovy ulice, žluté průčelí s výraznou hlavní římsou, podkrovní štítek a na JV nároží věžička
// se zvonovou helmicí, lucernou a cibulí (fotka 082). Modrošedá střecha s pěti širokými vikýři k Raisově ulici a menšími do dvora.
// Střecha podle ortofota a laseru (hřeben 460,2 m n. m.); výška cibule z fotky, průčelí k Raisově ulici a parter jsou odhad.
export default function (M, K) {
  // výšky h = laser (m n. m. − 383), body ve světových souřadnicích; DZ posouvá dům na úroveň ulice v mapě (terén mapy je vyhlazený)
  const DZ = -4.1, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = ([x, y]) => [x - OX, y - OY], F = K.ramec(0, 0, DZ, 0);
  const RING = K.ccw(M.budovy[0].p), DNO = Math.min(M.b, ...RING.map(([x, y]) => K.vyska(x, y))) - DZ - 1;
  const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const hrana = (A, B) => { const a = w(A), b = w(B); return { G: K.ramec(a[0], a[1], DZ, Math.atan2(b[1] - a[1], b[0] - a[0])), L: Math.hypot(b[0] - a[0], b[1] - a[1]) }; };   // s podél zdi, t dovnitř
  const plocha = (col, ...b) => { const q = b.map(([x, y, h]) => [...w([x, y]), h]); q.length > 3 ? K.quad('R', F, ...q, col) : K.tri('R', F, ...q, col); };   // rovina střechy ze světových bodů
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
  const ZED = '#e6cb7c', LEM = '#f1dfa6', RIM = '#b9ac90', STR = '#566269', STR2 = '#4d585f', HEL = '#5d6975', SOKL = '#a3947a', E = 71.5;
  const V0 = [1876.77, 889.05], V1 = [1874.85, 911.78];
  telo(54.1, E, ZED, SOKL, { vicko: STR2 });
  // jižní část je půlka sedla k požární zdi domu 2096, severní celé sedlo
  strecha([[[1876.56, 891.5], [1869.85, 891.0]], [[1875.97, 898.5], [1869.48, 898.49]]], [[-0.05, 71.5, STR], [1, 76.8, STR]], E, '#d8c48c');
  strecha([[[1875.97, 898.5], [1862.62, 899.35]], [V1, [1861.68, 910.88]]], [[-0.03, 71.5, STR], [0.49, 77.2, STR2], [1.02, 71.7, STR2]], E, '#d8c48c');
  plocha(STR2, [1869.9, 886.6, 71.6], [1876.9, 888.9, 71.6], [1869.85, 891.0, 76.8]); plocha(STR, [1876.9, 888.9, 71.5], [1876.88, 891.5, 71.5], [1869.85, 891.0, 76.8]);
  { const a = w([1870.04, 886.88]), b = w([1869.85, 891.0]); K.tri('X', F, [...b, E], [...a, E], [...b, 76.75], '#d8c48c'); }
  const J = hrana([1870.04, 886.88], [1875.28, 887.28]), V = hrana(V0, V1), Z = hrana([1861.68, 910.88], [1862.62, 899.35]);
  const PATRA = [[59.8, 62.1], [63.5, 65.8], [67.2, 69.4]], OJ = [1.25, 3.05], OV = [2.2, 4.8, 7.4, 10.0, 12.6, 15.2, 17.8, 20.4];
  for (const [e, o] of [[J, OJ], [V, OV]]) {
    okna(e, o, PATRA, { ram: LEM, sirka: 1.05 }); nadokni(e, o, 62.3, 1.5, 'obl', LEM); nadokni(e, o, 66.0, 1.5, 'rovna', LEM);
    okna(e, o, [[55.0, 57.4]], { ram: LEM, sirka: 1.2, oblouk: 'seg', parapet: false });
    K.pasy(e.G, [0, 0], [e.L, 0], 54.1, 58.3, 0.55, '#cdb268');
  }
  K.rimsa(F, RING, 58.4, 0.35, 0.2, LEM); K.rimsa(F, RING, 66.5, 0.25, 0.12, LEM); K.rimsa(F, RING, 70.4, 0.3, 0.15, LEM); K.rimsa(F, RING, E - 0.55, 0.6, 0.55, RIM);
  okna(Z, [1.8, 4.6, 7.4, 10.0], [[59.8, 61.9], [63.5, 65.6], [67.2, 69.2]], { ram: null, parapet: false });
  // podkrovní štítek nad jižním průčelím
  K.box(J.G, 0.35, 3.85, 0.15, 3.4, E, 73.7, ZED, { top: STR2 });
  K.stit(J.G, [0.35, 0.15], [3.85, 0.15], 73.6, 2.1, ZED, 'vlna', { tl: 0.35, od: -0.3, lem: LEM }); K.sedlo(J.G, 0.4, 3.8, 0.3, 3.6, 73.6, 1.1, STR2, { osa: 't', presah: 0, stit: ZED });
  K.okna(J.G, [0.35, 0.1], [3.85, 0.1], { pozice: [1.15, 2.35], pocet: 2, sirka: 0.8, rady: [[72.0, 73.6]], sklo: '#3b4552', ram: LEM, ramS: 0.12, parapet: true });
  K.box(J.G, 1.6, 2.6, 0.0, 0.1, 74.0, 74.9, LEM);
  // nárožní věžička
  const c = w([1875.55, 888.75]), T = K.ramec(c[0], c[1], DZ, Math.PI / 8), R = 1.75, kruh = (r) => Array.from({ length: 8 }, (_, i) => [Math.cos(i / 8 * Math.PI * 2) * r, Math.sin(i / 8 * Math.PI * 2) * r]);
  K.jehlan(T, 0, 0, R * 0.6, R, 57.6, 58.9, 8, LEM, { buf: 'X' }); K.valec(T, 0, 0, R, 58.9, 74.3, 8, ZED);
  for (const [h, v, p, k] of [[58.8, 0.3, 0.15, LEM], [66.5, 0.25, 0.12, LEM], [E - 0.55, 0.6, 0.5, RIM], [74.0, 0.35, 0.3, RIM]]) K.rimsa(T, kruh(R), h, v, p, k);
  const k8 = kruh(R); for (const i of [4, 5, 6, 7]) K.okna(T, k8[i], k8[(i + 1) % 8], { pocet: 1, sirka: 0.72, rady: [...PATRA, [72.1, 73.6]], sklo: '#3b4552', ram: LEM, ramS: 0.1, parapet: false });
  K.rotace(T, 0, 0, 74.35, [[R + 0.25, 0], [R * 0.95, 0.5], [R * 0.86, 1.2], [R * 0.62, 1.9], [0.95, 2.2]], 8, HEL);
  K.valec(T, 0, 0, 0.92, 76.4, 78.1, 8, '#73808b'); const k2 = kruh(0.92); for (let i = 0; i < 8; i++) K.okna(T, k2[i], k2[(i + 1) % 8], { pocet: 1, sirka: 0.4, rady: [[76.75, 77.6]], oblouk: 'pul', sklo: '#2c333b', ram: null, parapet: false });
  K.rotace(T, 0, 0, 78.05, [[1.25, 0], [1.05, 0.2], [0.78, 0.35], [1.1, 0.75], [1.2, 1.15], [1.0, 1.6], [0.55, 2.1], [0.2, 2.6], [0.07, 3.1]], 10, HEL);
  K.koule(T, 0, 0, 81.0, 0.16, '#8f8a78'); K.box(T, -0.04, 0.04, -0.04, 0.04, 81.2, 82.4, '#4b5058');
  // vikýře: široké k Raisově ulici, malé do dvora
  for (const u of [4.0, 8.4, 12.6, 17.0, 21.0]) vikyr(V, u, 2.7, 0.45, 3.6, 71.8, 1.9, 'troj', ZED, STR, { n: 2, vs: 1.5 });
  for (const u of [1.7, 4.1, 6.5]) vikyr(Z, u, 1.2, 0.6, 1.8, 72.0, 1.4, 'troj', ZED, STR2);
  komin(1868.9, 905.5, 75.8, 78.6); komin(1868.6, 909.8, 75.8, 78.4); komin(1870.4, 894.3, 75.4, 78.0);
}
