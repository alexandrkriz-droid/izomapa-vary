// Petřín 2096: novější bílý dům s tmavou mansardou (fotky 082 a 184). Na západě nižší díl s terasou a prosklenou nástavbou, na průčelí
// rizalit s obloukovým štítem, širokými okny a růžovými boky, vedle něj balkony a světlé vikýře; na západní stěně bílý nástavec přes mansardu.
// Střecha podle ortofota a laseru (hřeben ~460 m n. m., terasa 448 m). Parter a východní část průčelí jsou odhad.
export default function (M, K) {
  // výšky h = laser (m n. m. − 383), body ve světových souřadnicích; DZ posouvá dům na úroveň ulice v mapě (terén mapy je vyhlazený)
  const DZ = -5.7, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = ([x, y]) => [x - OX, y - OY], F = K.ramec(0, 0, DZ, 0);
  const RING = K.ccw(M.budovy[0].p), DNO = Math.min(M.b, ...RING.map(([x, y]) => K.vyska(x, y))) - DZ - 1;
  const hrana = (A, B) => { const a = w(A), b = w(B); return { G: K.ramec(a[0], a[1], DZ, Math.atan2(b[1] - a[1], b[0] - a[0])), L: Math.hypot(b[0] - a[0], b[1] - a[1]) }; };   // s podél zdi, t dovnitř
  const okna = (e, osy, rady, o = {}) => K.okna(e.G, [0, 0], [e.L, 0], { pozice: osy, pocet: osy.length, sirka: 1.1, rady, sklo: '#3b4552', ram: '#efe9da', ramS: 0.14, parapet: true, pricle: '#e6e2d6', ...o });
  const balkon = (e, a, b, h, hl, deska, zab) => { K.box(e.G, a, b, -hl, 0, h - 0.22, h, deska, { dno: true }); K.box(e.G, a, b, -hl, -hl + 0.06, h, h + 0.95, zab); for (const s of [a, b]) K.box(e.G, s - 0.03, s + 0.03, -hl, 0, h, h + 0.95, zab); };
  const dvere = (e, u, h, o = {}) => K.dvere(e.G, [0, 0], [e.L, 0], u, 1.4, h + 2.6, { h0: h, barva: '#5a3c29', ram: '#e9e2d0', ramS: 0.22, oblouk: 'seg', od: 0.08, ...o });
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
  const ZED = '#e7e6e2', RUZ = '#e3c3bc', LEM = '#f6f4ef', MAN = '#57575b', STR = '#6f6c6b', SOKL = '#a19c94', TER = '#d9d5cc', ZAB = '#4b5058', E = 70.9, H2 = 74.4;
  const J = hrana([1845.98, 884.85], [1870.04, 886.88]), G = J.G;
  const P = [[6.65, 0], [24.3, 0], [24.4, 7.6], [14.5, 7.6], [14.5, 12.8], [6.65, 12.8]], I = [[7.75, 1.0], [24.33, 1.0], [24.38, 6.6], [13.4, 6.6], [13.4, 11.7], [7.75, 11.7]];
  // hmoty: hlavní dům, dvorní část, západní díl s terasou
  K.hranol(G, P, DNO, 53.3, SOKL, { vicko: false }); K.hranol(G, P, 53.3, E, ZED);
  K.hranol(G, [[14.5, 7.6], [24.45, 7.6], [24.5, 11.6], [22.65, 11.7], [22.6, 12.9], [14.5, 12.8]], DNO, 65.5, ZED, { vicko: TER });
  const T = [[0, 0], [6.65, 0], [6.65, 9.55], [0.24, 9.55]];
  K.hranol(G, T, DNO, 53.3, SOKL, { vicko: false }); K.hranol(G, T, 53.3, 64.8, ZED, { vicko: TER });
  K.rimsa(G, T, 64.5, 0.35, 0.25, LEM);
  K.box(G, 0.1, 6.6, -0.05, 0.02, 64.85, 65.75, '#8f9aa0'); K.box(G, 0.05, 0.13, 0, 9.5, 64.85, 65.75, '#8f9aa0');
  K.box(G, 1.6, 6.7, 2.9, 9.5, 64.8, 67.9, ZED, { top: '#e4e1da' }); K.rimsa(G, [[1.6, 2.9], [6.64, 2.9], [6.64, 9.5], [1.6, 9.5]], 67.75, 0.3, 0.35, LEM);
  // mansarda a nízká horní střecha (hřebeny do L)
  const q = (i, h) => [...P[i], h], r = (i) => [...I[i], H2], R0 = [10.6, 3.8, 77.1], RE = [24.35, 3.8, 77.0], RN = [10.6, 8.6, 77.1];
  for (const i of [0, 2, 3, 4, 5]) { const j = (i + 1) % 6; K.quad('R', G, q(i, E), q(j, E), r(j), r(i), MAN); }
  K.quad('R', G, r(0), r(1), RE, R0, STR); K.quad('R', G, r(2), r(3), R0, RE, STR); K.quad('R', G, r(3), r(4), RN, R0, STR); K.quad('R', G, r(5), r(0), R0, RN, STR); K.tri('R', G, r(4), r(5), RN, STR);
  K.quad('X', G, [24.3, 0, E], [24.4, 7.6, E], r(2), r(1), ZED); K.tri('X', G, r(1), r(2), RE, ZED);
  K.rimsa(G, P, E - 0.3, 0.35, 0.3, LEM); K.rimsa(G, I, H2 - 0.1, 0.2, 0.15, '#8d8f92');
  K.box(G, 13.3, 16.2, 8.3, 11.7, 65.5, 77.0, ZED, { top: STR });                     // výtahová věž ve dvoře
  const okn = { ram: '#cfd2d4', ramS: 0.1, sklo: '#414d5a', pricle: LEM }, PATRA = [[56.4, 58.3], [59.4, 61.3], [62.4, 64.3], [65.4, 67.3], [68.3, 70.1]];
  // rizalit s obloukovým štítem
  const a = 10.3, b = 15.9, t0 = -1.0, oblouk = (k0, k1, h, v, n = 10) => Array.from({ length: n + 1 }, (_, i) => [k0 + (k1 - k0) * i / n, h + Math.sin(Math.PI * i / n) * v]);
  K.box(G, a, b, t0, 1.2, DNO, 53.3, SOKL); K.box(G, a, b, t0, 3.2, 53.3, 74.9, RUZ);
  K.profil(G, [a, t0], [b, t0], [[0, 53.3], [b - a, 53.3], ...oblouk(b - a, 0, 74.9, 1.7)], 0.16, '#eeeff1', { od: 0 });
  { const o = oblouk(a - 0.1, b + 0.1, 74.9, 1.7); for (let i = 0; i < 10; i++) K.quad('R', G, [o[i][0], t0 - 0.3, o[i][1] + 0.12], [o[i + 1][0], t0 - 0.3, o[i + 1][1] + 0.12], [o[i + 1][0], 3.8, o[i + 1][1] + 0.12], [o[i][0], 3.8, o[i][1] + 0.12], STR); }
  K.okna(G, [a, t0 - 0.16], [b, t0 - 0.16], { ...okn, pozice: [1.35, 2.8, 4.25], pocet: 3, sirka: 1.15, rady: [...PATRA, [71.9, 74.0]], parapet: true });
  K.okna(G, [a, t0 - 0.16], [b, t0 - 0.16], { ...okn, pozice: [2.8], pocet: 1, sirka: 3.6, rady: [[53.6, 55.3]], parapet: false });
  for (const h of [56.0, 59.0, 62.0, 65.0, 67.9, 71.4]) K.box(G, a + 0.7, b - 0.7, t0 - 0.24, t0 - 0.1, h, h + 0.3, '#c6cacd');
  // západní pole: francouzská okna, balkon a vikýř
  okna(J, [7.7, 9.2], PATRA.slice(0, 4), okn); okna(J, [7.7, 9.2], [[67.95, 70.2]], { ...okn, parapet: false });
  balkon(J, 6.9, 10.2, 67.85, 1.1, LEM, ZAB); balkon(J, 6.9, 10.2, 62.0, 1.1, LEM, ZAB);
  okna(J, [1.4, 3.35, 5.3], PATRA.slice(0, 3), okn); okna(J, [1.4, 3.35, 5.3], [[53.7, 55.4]], { ...okn, sirka: 1.4 });
  K.okna(G, [1.6, 2.9], [6.64, 2.9], { ...okn, pozice: [1.2, 2.6, 4.0], pocet: 3, sirka: 1.2, rady: [[65.0, 67.2]], parapet: false });
  // východní pole
  okna(J, [17.4, 20.1, 22.8], PATRA, okn); dvere(J, 20.1, 53.6, { barva: '#59626b', ram: LEM, oblouk: 0 }); okna(J, [17.4, 22.8], [[53.9, 55.5]], { ...okn, sirka: 1.9 });
  for (const h of [59.1, 65.1]) balkon(J, 16.4, 18.5, h, 1.0, LEM, ZAB); for (const h of [62.1, 68.0]) balkon(J, 21.7, 23.9, h, 1.0, LEM, ZAB);
  for (const u of [8.5, 17.8, 21.6]) vikyr(J, u, 1.5, 0.1, 1.6, E + 0.1, 2.5, 'obl', LEM, '#8d8f92', { vs: 0.45, ow: 0.95 });
  // západní stěna: bílý nástavec přes mansardu, velké střešní okno a okna
  const Z = { G: G.sub(6.65, 12.8, -Math.PI / 2), L: 12.8 };
  K.box(Z.G, 5.0, 9.2, -0.25, 2.6, 68.0, 75.3, ZED, { top: STR }); K.box(Z.G, 8.95, 9.25, -0.3, 2.6, 65.5, 75.35, RUZ); K.box(Z.G, 4.9, 9.3, -0.45, 2.6, 75.3, 75.5, STR); K.box(Z.G, 5.0, 8.9, -0.4, 0, 70.6, 70.85, LEM);
  K.okna(Z.G, [0, -0.25], [12.8, -0.25], { ...okn, pozice: [7.2], pocet: 1, sirka: 1.0, rady: [[68.6, 70.2], [72.0, 73.9]], parapet: true });
  K.box(Z.G, 1.5, 3.7, 0.15, 1.2, 71.7, 73.7, '#49515a'); K.okna(Z.G, [0, 0.15], [12.8, 0.15], { pozice: [2.05, 3.15], pocet: 2, sirka: 0.9, rady: [[71.85, 73.55]], sklo: '#9fb0c0', ram: LEM, ramS: 0.08, parapet: false });
  const ZT = { G: G.sub(0.24, 9.55, Math.atan2(-9.55, -0.24)), L: 9.55 };
  okna(ZT, [1.7, 4.7, 7.8], PATRA.slice(0, 3), okn); K.okna(G.sub(1.6, 9.5, -Math.PI / 2), [0, 0], [6.6, 0], { ...okn, pozice: [2.0, 4.6], pocet: 2, sirka: 1.5, rady: [[65.1, 67.1]], parapet: false });
  const S = { G: G.sub(14.5, 12.8, Math.PI), L: 7.85 }; okna(S, [1.5, 4.0, 6.4], [[59.4, 61.3], [62.4, 64.3], [65.4, 67.3], [68.3, 70.1]], { ...okn, parapet: false });
  K.box(G, 18.9, 19.8, 3.4, 4.1, 75.8, 78.2, '#d3cfc8', { top: '#4b4641' });
}
