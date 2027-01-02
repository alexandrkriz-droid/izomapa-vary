// Petřín 692: nižší koncový dům nad svahem (Petřín/Hynaisova) s červenou pavilonovou střechou: paprsčité hřebeny ke štítkům uprostřed stran,
// hlavní římsa krytá taškami, na západě spojovací křídlo k č. p. 1298 s terasou. Podle ortofota a laseru (vršek 456,0, římsa 449,8 m n. m.).
// Žádná fotka zblízka, celé průčelí a barva zdí jsou odhad ve stylu sousedů.
export default function (M, K) {
  // výšky h = laser (m n. m. − 383), body ve světových souřadnicích; DZ posouvá dům na úroveň ulice v mapě (terén mapy je vyhlazený)
  const DZ = 2.2, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = ([x, y]) => [x - OX, y - OY], F = K.ramec(0, 0, DZ, 0);
  const RING = K.ccw(M.budovy[0].p), DNO = Math.min(M.b, ...RING.map(([x, y]) => K.vyska(x, y))) - DZ - 1;
  const hrana = (A, B) => { const a = w(A), b = w(B); return { G: K.ramec(a[0], a[1], DZ, Math.atan2(b[1] - a[1], b[0] - a[0])), L: Math.hypot(b[0] - a[0], b[1] - a[1]) }; };   // s podél zdi, t dovnitř
  const telo = (sokl, h1, zed, solCol, o = {}) => {      // podezdívka a zdi z půdorysu dat; o.dvur = barva zdí k severu
    K.hranol(F, RING, DNO, sokl, solCol, { vicko: false });
    for (const e of K.hrany(F, RING)) K.quad('X', F, [...e.A, sokl], [...e.B, sokl], [...e.B, h1], [...e.A, h1], o.dvur && e.n[1] > 0.5 ? o.dvur : zed);
    K.deska(F, RING, h1, o.vicko || zed, { buf: 'R' });
  };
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
  const ZED = '#e3c19a', LEM = '#f4e8d3', STR = '#b5493f', STR2 = '#a14139', TAS = '#c9744e', SOKL = '#9a8b78', E = 66.7;
  const J = hrana([1946.18, 888.25], [1958.61, 888.17]), G = J.G, L = J.L, D = 9.6;
  telo(55.7, E, ZED, SOKL);
  // spojovací křídlo: předsunutá terasa a pultová střecha
  K.box(G, -3.8, 0, 1.9, 3.1, DNO, E - 0.6, ZED, { top: '#cdbba4' }); K.box(G, -3.8, 0, 1.85, 1.93, E - 0.6, E + 0.3, '#5d5a55');
  K.box(G, -3.8, 0.3, 3.2, 7.05, E, 69.8, ZED); K.quad('R', G, [-3.8, 2.95, 69.75], [0.9, 2.95, 69.75], [0.9, 7.1, 72.1], [-3.8, 7.1, 72.1], STR); K.quad('X', G, [0, 7.05, E], [-3.8, 7.05, E], [-3.8, 7.05, 72.0], [0, 7.05, 72.0], ZED);
  K.tri('X', G, [-3.8, 7.05, 69.7], [-3.8, 3.1, 69.7], [-3.8, 7.05, 72.0], ZED);
  K.okna(G, [-3.8, 3.2], [0, 3.2], { pozice: [1.1, 2.7], pocet: 2, sirka: 1.1, rady: [[67.0, 69.0]], sklo: '#3b4552', ram: LEM, ramS: 0.12, parapet: false });
  K.okna(G, [-3.8, 1.9], [0, 1.9], { pozice: [1.1, 2.7], pocet: 2, sirka: 1.1, rady: [[56.9, 58.8], [60.1, 62.1], [63.5, 65.3]], sklo: '#3b4552', ram: LEM, ramS: 0.12, parapet: true });
  // římsa krytá taškami a strmý pás mansardy
  const OB = [[0, 0], [L, 0], [L, D], [0, D]], M0 = [[0.45, 0.45], [L - 0.45, 0.45], [L - 0.45, D], [0.45, D]];
  K.rimsa(G, OB, E - 0.5, 0.5, 0.5, LEM, { top: TAS });
  for (const i of [0, 1, 3]) { const j = (i + 1) % 4; K.quad('R', G, [...K.odsad(OB, 0.4)[i], E + 0.03], [...K.odsad(OB, 0.4)[j], E + 0.03], [...M0[j], 70.0], [...M0[i], 70.0], STR2); }
  // paprsčitá střecha: vějíř od vrcholu k rohům, úžlabím a štítkům
  const C = [6.35, 5.5, 73.0], x0 = 0.35, x1 = L - 0.35, t0 = 0.3;
  const O = [[x0, t0, 70.0], [3.5, t0, 70.2], [6.25, t0 - 0.15, 72.2], [9.0, t0, 70.2], [x1, t0, 70.0], [x1, 2.9, 70.2], [x1, 5.3, 72.2], [x1, 7.7, 70.2], [x1, D, 70.4], [6.35, D, 72.9], [x0, D, 70.4], [x0, 8.9, 70.3], [x0, 6.7, 72.2], [x0, 4.4, 70.2]];
  O.forEach((q, i) => { const r = O[(i + 1) % O.length]; K.tri('R', G, q, r, C, [0, 2, 4, 6, 8, 10, 12].includes(i) ? STR : STR2); });
  for (let i = 0; i < 14; i++) { const q = O[i], m = [C[0] + (q[0] - C[0]) * 0.02, C[1] + (q[1] - C[1]) * 0.02, C[2]]; if (i !== 9) K.tram(G, [q[0], q[1], q[2] + 0.04], [m[0], m[1], m[2] + 0.04], 0.14, 0.08, '#cf8a78'); }
  const stitek = (e, a, b, top) => { K.box(e.G, a, b, -0.25, 1.2, E, 70.15, ZED); K.profil(e.G, [a, -0.25], [b, -0.25], [[0, 70.1], [b - a, 70.1], [(b - a) / 2, top]], 0.15, ZED, { od: -0.1 }); if (e === J) K.lem(e.G, [a, -0.25], [b, -0.25], [[-0.1, 70.05], [(b - a) / 2, top], [b - a + 0.1, 70.05]], LEM, 0.16, 0.4, -0.2);
    K.quad('R', e.G, [a - 0.1, -0.35, 70.1], [(a + b) / 2, -0.35, top + 0.06], [(a + b) / 2, 0.5, top + 0.06], [a - 0.1, 0.5, 70.1], STR); K.quad('R', e.G, [b + 0.1, -0.35, 70.1], [(a + b) / 2, -0.35, top + 0.06], [(a + b) / 2, 0.5, top + 0.06], [b + 0.1, 0.5, 70.1], STR2);
    K.okna(e.G, [a, -0.3], [b, -0.3], { pozice: [(b - a) * 0.28, (b - a) * 0.72], pocet: 2, sirka: 1.1, rady: [[67.5, 69.4]], sklo: '#3b4552', ram: LEM, ramS: 0.13, parapet: true, pricle: LEM }); };
  const V = { G: G.sub(L, 0, Math.PI / 2), L: D }, Z = { G: G.sub(0, D, -Math.PI / 2), L: D };
  K.box(V.G, 8.0, 9.6, 0.2, 0.5, E, 70.2, ZED);
  stitek(J, 3.7, 8.8, 72.15); stitek(V, 2.9, 7.7, 72.15);
  for (const u of [1.9, L - 1.9]) vikyr(J, u, 1.4, -0.1, 1.7, E + 0.3, 2.4, 'troj', LEM, STR, { vs: 0.55 });
  vikyr(Z, 8.2, 1.3, -0.1, 1.7, E + 0.3, 2.4, 'troj', LEM, STR, { vs: 0.55 });
  const OJ = [1.55, 4.65, 7.75, 10.85], OV = [1.6, 4.3, 7.0], PATRA = [[60.1, 62.2], [63.5, 65.4]];
  for (const [e, o] of [[J, OJ], [V, OV]]) { okna(e, o, PATRA, { ram: LEM }); nadokni(e, o, 62.4, 1.65, 'rovna', LEM); okna(e, e === J ? [1.55, 7.75, 10.85] : o, [[56.7, 58.6]], { ram: LEM, sirka: 1.3, parapet: false }); pas(e, 59.2, 0.28, 0.16, LEM); K.pasy(e.G, [0, 0], [e.L, 0], 55.7, 59.1, 0.6, '#cfab82'); }
  dvere(J, 4.65, 55.8, { ram: LEM }); okna(Z, [8.6], [[56.9, 58.6], ...PATRA], { ram: LEM, sirka: 1.0 });
  K.pilastry(G, [0, 0], [L, 0], [0.25, 3.1, 9.3, L - 0.25], 0.45, 0.1, 59.5, E - 0.5, LEM);
  K.box(G, 5.3, 6.1, 4.6, 5.3, 72.0, 74.4, '#b9a794', { top: '#4b4641' }); K.box(G, 6.9, 7.8, 5.3, 6.0, 72.0, 74.5, '#b9a794', { top: '#4b4641' });
}
