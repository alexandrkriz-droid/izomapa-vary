// Zahradní 719: dlouhý světle zelený dům s krémově žlutými články (asi 42 m, 15 os), konzolová římsa, podkroví s řadou vikýřů s oblými
// štítky a dvěma vyššími vlnovými štíty (uprostřed a na JV konci). Střecha dnes šedomodrý plech (ortofoto): k ulici strmá s vikýři,
// dozadu mírná s řadou sedlových vikýřů v líci zadní stěny, dva komíny, u JV konce prosklený jehlanový světlík a plochá část, která
// navazuje na křídlo c5e5690f. Zadní stěna krémová, místy předstupuje, okna odhad. Podle fotek 028, 103, 104, 107, ortofota a laseru
// DMP 1G (hřeben 23,0 m, vikýře a zadní plocha ~21,6 m nad ulicí). Rámec G: s podél ulice od JV rohu (č. p. 2169) k SZ (č. p. 734),
// t dovnitř bloku, h nad ulicí za polovinou průčelí (v mapě ulice k JV klesá, ve skutečnosti ne; střechy proto lícují s č. p. 734).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1071.99, 1459.3), Q = w(1034.35, 1478.7), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.max(ul(21), ul(41.4) - 0.3) - M.g, G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.8);
  const L = 42.35, D = 15.0, A = [0, 0], B = [L, 0], ZA = [L, D], ZB = [0, D];
  // střecha z příčného řezu [[t, h], …] protažená podél s0..s1, boky (štítové zdi) od výšky e
  const rez = (s0, s1, prof, barvy, e, zed) => {
    for (let i = 0; i + 1 < prof.length; i++) {
      const [t0, h0] = prof[i], [t1, h1] = prof[i + 1];
      K.quad('R', G, [s0, t0, h0], [s1, t0, h0], [s1, t1, h1], [s0, t1, h1], barvy[i]);
      for (const s of [s0, s1]) K.quad('X', G, [s, t0, e], [s, t1, e], [s, t1, h1], [s, t0, h0], zed);
    }
  };
  const komin = (s, t, a, b, h0, h1, col) => { K.box(G, s - a / 2, s + a / 2, t - b / 2, t + b / 2, h0, h1, col); K.box(G, s - a / 2 - 0.08, s + a / 2 + 0.08, t - b / 2 - 0.08, t + b / 2 + 0.08, h1 - 0.25, h1, K.sv(col, 0.85), { top: '#4a4744' }); };
  const balkon = (u0, u1, h, k, deska, zab) => { K.box(G, u0, u1, -k, 0, h - 0.25, h, deska); for (const u of [u0 + 0.25, u1 - 0.25]) K.box(G, u - 0.12, u + 0.12, -k * 0.7, 0, h - 0.8, h - 0.25, deska); K.box(G, u0, u1, -k, -k + 0.06, h, h + 0.95, zab); for (const u of [u0, u1 - 0.06]) K.box(G, u, u + 0.06, -k, 0, h, h + 0.95, zab); };
  const ZED = '#bccdbb', SVET = '#ece2b6', ZAD = '#ebe2cb', SOKL = '#a09a8c', PL = '#6f7a83', PL2 = '#828d95', PL3 = '#5d6770', SKLO = '#3b4552', BILA = '#f3f0e6', ZAB = '#4a443e', DVERE = '#4a3426';
  const E = 17.9, H = 23.0, EZ = 19.0;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.4), PO = [A, B, [L, D], [0, D]];
  K.hranol(G, P, DNO, 0.7, SOKL, { vicko: false });
  K.hranol(G, P, 0.7, E, ZAD, { vicko: PL });
  K.box(G, 0, L, -0.04, 0.3, 0.7, E, ZED);
  // ===== střecha
  const zz = (t) => H + (t - 7) * (EZ - H) / (D - 7);
  rez(0, L, [[-0.4, E], [1.0, 20.2], [7, H]], [PL, PL], E, ZAD);                        // k ulici
  rez(16.2, L, [[7, H], [14.1, zz(14.1)]], [PL2], E, ZAD);                                // dozadu
  rez(0, 8.6, [[7, H], [9.6, 21.7], [D, 21.5]], [PL2, PL2], E, ZAD);                      // plochá část u křídla
  K.quad('X', G, [0, D, E], [8.6, D, E], [8.6, D, 21.5], [0, D, 21.5], ZAD);
  K.tram(G, [0, 7, H + 0.04], [L, 7, H + 0.04], 0.35, 0.12, PL3);
  // zadní stěna nad římsou (předstupující části)
  for (const [s0, s1, t1] of [[16.2, 28.8, 15.0], [28.8, 32.7, 14.1], [32.7, 38.1, 15.0], [38.1, L, 14.05]]) {
    K.box(G, s0, s1, 13.4, t1, E - 0.1, zz(t1), ZAD); K.quad('R', G, [s0, 13.4, zz(13.4)], [s1, 13.4, zz(13.4)], [s1, t1 + 0.3, zz(t1 + 0.3)], [s0, t1 + 0.3, zz(t1 + 0.3)], PL2);
    K.box(G, s0, s1, t1 + 0.18, t1 + 0.35, zz(t1 + 0.3) - 0.2, zz(t1 + 0.3), '#c9c6bb');
  }
  // prosklený jehlanový světlík
  K.box(G, 8.6, 16.2, 7, D, E, 20.5, ZAD, { top: PL2 }); K.box(G, 15.7, 16.3, 7, 9.6, 20, H + 0.5, BILA);
  { const s0 = 9.0, s1 = 15.6, t0 = 8.6, t1 = 14.7, m = [(s0 + s1) / 2, (t0 + t1) / 2, 23.4], q = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], S1 = '#8fa3ae', S2 = '#e6eaea';
    K.quad('X', G, [8.6, 7, 20.5], [16.2, 7, 20.5], [16.2, 7, H], [8.6, 7, H], ZAD);
    for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4]; K.tri('X', G, [...a, 20.7], [...b, 20.7], m, i === 2 ? S2 : S1, [0.3, 1, 0, 0]); K.tram(G, [...a, 20.7], m, 0.14, 0.14, BILA);
      for (const k of [0.25, 0.5, 0.75]) { const x = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, 20.72], f = 1 - Math.abs(k - 0.5) * 2, y = [x[0] + (m[0] - (a[0] + b[0]) / 2) * f, x[1] + (m[1] - (a[1] + b[1]) / 2) * f, 20.72 + 2.7 * f]; K.tram(G, x, y, 0.07, 0.07, BILA); } } }
  // zadní sedlové vikýře v líci stěny
  for (const [s, t1] of [[18.0, 15.0], [20.9, 15.0], [23.9, 15.0], [26.9, 15.0], [30.7, 14.1], [35.4, 15.0], [39.9, 14.05]]) {
    K.box(G, s - 0.95, s + 0.95, 10.5, t1 + 0.05, zz(15) - 0.3, 21.0, ZAD);
    K.sedlo(G, s - 0.95, s + 0.95, 9.3, t1 + 0.05, 21.0, 0.75, PL, { osa: 't', presah: 0.2, stit: ZAD, tasky: false });
    K.okna(G, [s + 0.95, t1 + 0.05], [s - 0.95, t1 + 0.05], { pocet: 1, sirka: 1.0, rady: [[19.3, 20.7]], sklo: SKLO, ram: BILA, ramS: 0.12, pricle: BILA, parapet: false });
  }
  komin(28.9, 9.9, 0.7, 1.2, 20.5, H + 1.3, '#57524d'); komin(37.0, 9.4, 1.5, 0.7, 20.5, H + 1.3, '#cfc8bb');
  // ===== zadní stěna: okna po patrech
  const rady = [[5.7, 7.7], [9.9, 11.9], [14.0, 15.9]];
  for (const [s0, s1, t1, n] of [[8.0, 16.2, 15.0, 3], [16.2, 28.8, 15.0, 5], [28.8, 32.7, 14.1, 1], [32.7, 38.1, 15.0, 2], [38.1, L, 14.05, 2]]) {
    const pz = Array.from({ length: n }, (_, i) => (s1 - s0) * (i + 0.5) / n);
    K.okna(G, [s1, t1], [s0, t1], { pozice: pz, pocet: n, sirka: 1.1, rady: n === 1 ? [[4.6, 6.2], [7.8, 9.6], [11.9, 13.7], [16.0, 17.6]] : rady, sklo: SKLO, ram: BILA, ramS: 0.14, pricle: BILA, parapet: true });
    K.box(G, s0, s1, t1, t1 + 0.12, 16.9, 17.2, BILA);
  }
  // ===== průčelí
  const n = 15, OS = Array.from({ length: n }, (_, i) => L * (i + 0.5) / n), okno = (rady, o = {}) => K.okna(G, A, B, { pozice: OS, pocet: n, sirka: 1.1, rady, sklo: SKLO, ram: SVET, ramS: 0.22, pricle: BILA, parapet: false, od: 0.08, ...o });
  okno([[1.6, 3.7]]); okno([[5.7, 7.8], [9.9, 12.0], [14.0, 16.0]]);
  for (const [h, v, k] of [[4.6, 0.35, 0.28], [8.8, 0.25, 0.2], [13.0, 0.3, 0.22], [E - 0.95, 0.3, 0.25], [E - 0.35, 0.4, 0.65]]) K.box(G, 0, L, -k, 0, h, h + v, SVET);
  for (const u of OS) { K.profil(G, [u - 0.95, -0.04], [u + 0.95, -0.04], [[0, 12.35], [1.9, 12.35], [0.95, 12.9]], 0.2, SVET); K.box(G, u - 0.12, u + 0.12, -0.55, 0, E - 0.7, E - 0.35, SVET); }
  for (const u of [0.3, 19.6, 22.7, L - 0.3]) K.box(G, u - 0.3, u + 0.3, -0.14, 0, 0.7, E - 0.95, SVET);
  K.dvere(G, A, B, L / 2, 1.5, 3.4, { barva: DVERE, ram: SVET, od: 0.1 }); balkon(19.5, 22.9, 4.9, 1.1, '#8d7a68', ZAB); balkon(19.5, 22.9, 9.0, 1.1, '#8d7a68', ZAB);
  // vikýře k ulici: 10 menších po dvou oknech, 2 vyšší vlnové štíty
  const vik = (s, wd, v, st) => {
    const h = 20.5 + v; K.box(G, s - wd / 2, s + wd / 2, 0.1, 3.5 + v * 2, E, h, SVET);
    const o = Array.from({ length: 7 }, (_, i) => [wd * (1 - i / 6), h + Math.sin(Math.PI * i / 6) * st]);
    K.profil(G, [s - wd / 2, 0.1], [s + wd / 2, 0.1], [[0, h - 0.1], [wd, h - 0.1], ...o], 0.14, SVET);
    K.sedlo(G, s - wd / 2, s + wd / 2, 0.1, 4.6 + v * 1.6, h, st * 0.95, PL2, { osa: 't', presah: 0.1, stit: false, tasky: false });
    K.okna(G, [s - wd / 2, 0.1], [s + wd / 2, 0.1], { pozice: [wd * 0.29, wd * 0.71], pocet: 2, sirka: 0.72, rady: [[18.6, 20.2 + v * 0.3]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.05 });
  };
  for (const s of [8.0, 11.0, 14.0, 17.0, 20.1, 29.8, 33.0, 36.2, 39.3]) vik(s, 2.2, 0, 0.75);
  for (const s of [3.2, 25.4]) vik(s, 3.6, 1.5, 1.0);
}
