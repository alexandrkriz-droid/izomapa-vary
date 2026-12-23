// Zámecký vrch 404: samostatný dům na hraně svahu pod Monplaisirem. Bílá omítka s lososovými šambránami, vysoké štíty na SZ a JV,
// sedlová střecha s hřebenem SZ–JV mimo osu: západní plocha šedohnědá zvětralá krytina, východní (delší) tmavá břidlice
// se třemi světlými vikýři.
// Podle vlastní fotky uživatele (fotky/dum-monplaisir/monplaisir-01: horní část severního štítu s malými okny vlevo na kraji),
// ortofota (barvy a poloha hřebene, vikýře, bílé zdi) a laseru DMP 1G (hřeben 419,6, západní okap ~415 m n. m.).
// Západní, jižní a východní fasáda (počet a rozmístění oken) jsou odhad.
export default function (M, K) {
  const DL = 6.7;
  // ---------- pomůcky: světové souřadnice, výšky v m n. m. − 390 (laser) posunuté o DL na zjednodušený terén mapy ----------
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, S = K.svet;
  const w = ([x, y]) => [x - OX, y - OY], e = (v) => v - 2.6 + DL - M.g;
  const D = Math.min(K.dno, ...M.budovy[0].p.map(([x, y]) => K.vyska(x, y) - M.g - 0.8));
  const seg = (A, B) => { const a = w(A), b = w(B), L = Math.hypot(b[0] - a[0], b[1] - a[1]); return { L, G: S.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0])) }; };
  // hranol z obrysu [x, y] (proti směru hodin), h0 = null = pod terén
  const hr = (P, h0, h1, col, o = {}) => K.hranol(S, P.map(w), h0 === null ? D : e(h0), e(h1), col, { vicko: false, ...o });
  // střešní plocha z bodů [x, y, výška], normála vždy nahoru
  const pl = (Q, col, tas = true) => {
    const q = Q.map(([x, y, h]) => [...w([x, y]), e(h)]), top = Math.max(...q.map((p) => p[2])), low = Math.min(...q.map((p) => p[2]));
    const aw = tas ? [1, S.P(0, 0, top)[1], S.P(0, 0, low)[1], 0] : [0, 0, 0, 0];
    for (let i = 1; i + 1 < q.length; i++) {
      const [a, b, c] = [q[0], q[i], q[i + 1]], n = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      if (Math.abs(n) > 1e-6) K.tri('R', S, a, n > 0 ? b : c, n > 0 ? c : b, col, aw);
    }
  };
  // svislá stěna mezi A a B pod lomenou horní hranou: prof = [[u, výška], …], spodek h0
  const st = (A, B, h0, prof, col, tl = 0.02, od = 0) => { const { L, G } = seg(A, B); K.profil(G, [0, 0], [L, 0], [[0, e(h0)], [L, e(h0)], ...prof.slice().reverse().map(([u, h]) => [u, e(h)])], tl, col, { od }); };
  // okna: osy = pole vzdáleností od A nebo počet; řady pod terénem se vynechají
  const ok = (A, B, osy, sirka, rady, o = {}) => {
    const { L, G } = seg(A, B), U = Array.isArray(osy) ? osy : Array.from({ length: osy }, (_, i) => L * (i + 0.5) / osy);
    for (const u of U) for (const [h0, h1] of rady) {
      if (e(h0) < K.vyskaF(G, u, -0.6) + 0.35 && !o.vzdy) continue;
      K.okna(G, [0, 0], [L, 0], { pozice: [u], pocet: 1, sirka, rady: [[e(h0), e(h1)]], sklo: '#3b4552', ramS: 0.13, parapet: false, sviti: 0.3, ...o });
    }
  };
  // sedlový vikýř nad stěnou A -> B: střed u, šířka b, líc dt za stěnou, hloubka hl, spodek h, výška čela v
  const vik = (A, B, u, b, dt, hl, h, v, zed, str, o = {}) => {
    const { G } = seg(A, B), sv = o.sv ?? b * 0.42;
    K.box(G, u - b / 2, u + b / 2, dt, dt + hl, e(h), e(h + v), zed);
    if (o.okno !== 0) K.okna(G, [u - b / 2, dt], [u + b / 2, dt], { pocet: o.pocet || 1, okraj: 0.25, sirka: o.okno || b * 0.5, rady: [[e(h + 0.35), e(h + v - 0.2)]], sklo: '#3b4552', ram: o.ram || '#eeeae0', ramS: 0.1, parapet: false });
    K.sedlo(G, u - b / 2, u + b / 2, dt, dt + hl, e(h + v), sv, str, { osa: 't', presah: 0.18, stit: zed });
  };
  const komin = (x, y, h0, h1, col = '#a4664a', a = 0.4) => { const [s, t] = w([x, y]); K.box(S, s - a, s + a, t - a, t + a, e(h0), e(h1), col, { top: '#4e4a45' }); };
  const A = [1415.66, 1082.85], B = [1414.45, 1079.8], C = [1418.77, 1069.02], Dd = [1427.74, 1074.91], E = [1422.02, 1086.12], P = [A, B, C, Dd, E];
  const ZED = '#e6e1d8', SAM = '#cf9c86', SOKL = '#a39c92', Z_STR = '#87706a', V_STR = '#50555c', RAM = '#f1ede4';
  const HZ = 25.2, HVY = 24.4, HV = 29.6, R0 = [1417.9, 1084.0], R1 = [1423.1, 1071.87];
  hr(P, null, 16.0, SOKL); hr(P, 16.0, HVY, ZED);
  // štíty a dozdívky do šikmých okapů
  const Lea = seg(E, A).L, Lcd = seg(C, Dd).L, ur0 = Math.hypot(R0[0] - E[0], R0[1] - E[1]), ur1 = Math.hypot(R1[0] - C[0], R1[1] - C[1]);
  st(E, A, HVY - 0.1, [[0, HVY], [ur0, HV - 0.1], [Lea, HZ + 1.0]], ZED); st(C, Dd, HVY - 0.1, [[0, HZ], [ur1, HV - 0.1], [Lcd, HVY]], ZED);
  st(A, B, HVY - 0.1, [[0, HZ + 1.0], [seg(A, B).L, HZ]], ZED); st(B, C, HVY - 0.1, [[0, HZ], [seg(B, C).L, HZ]], ZED);
  // střecha s přesahem
  const [a, b, c, d, f] = K.odsad(P, 0.35), q = (p, h) => [...p, h], r0 = q([1417.72, 1084.42], HV), r1 = q([1423.28, 1071.45], HV);
  pl([q(a, HZ + 0.85), q(b, HZ - 0.3), r0], Z_STR); pl([q(b, HZ - 0.3), q(c, HZ - 0.3), r1, r0], Z_STR); pl([q(d, HVY - 0.25), q(f, HVY - 0.25), r0, r1], V_STR);
  K.tram(S, [...w(r0.slice(0, 2)), e(HV)], [...w(r1.slice(0, 2)), e(HV)], 0.3, 0.18, '#a08c84', { buf: 'X' });
  for (const u of [2.7, 6.1, 9.5]) vik(Dd, E, u, 1.6, 0.6, 3.4, HVY, 2.1, '#ddd8ce', '#8d8c88', { sv: 0.4, okno: 0.9, ram: SAM });
  // okna: malá v severním štítu podle fotky, ostatní odhad
  const O = { ram: SAM, pricle: RAM, ramS: 0.17 }, R = [[17.0, 18.6], [19.9, 21.5], [22.7, 24.2]];
  ok(E, A, [1.9, 4.6], 0.75, [[25.7, 26.8]], O); ok(E, A, [ur0 - 0.35], 0.65, [[27.6, 28.5]], O); ok(E, A, [5.2], 0.75, [[22.9, 24.1]], O); ok(E, A, [2.0], 0.95, R.slice(0, 2), O);
  ok(B, C, [1.9, 4.6, 7.3, 9.9], 0.95, R, O);
  ok(C, Dd, [2.0, 4.9, 8.3], 0.95, R, O); ok(C, Dd, [ur1 - 1.2, ur1 + 1.3], 0.85, [[25.8, 27.2]], O);
  ok(Dd, E, [1.8, 4.7, 7.7, 10.8], 1.0, R, O); { const { G } = seg(Dd, E); K.dvere(G, [0, 0], [12.5, 0], 6.2, 1.2, e(18.0), { h0: e(15.6), barva: '#5a4334', ram: SAM, ramS: 0.18 }); }
  komin(1419.3, 1081.6, 28.3, 31.0, '#a97a68', 0.38); komin(1421.6, 1074.8, 28.3, 30.8, '#a97a68', 0.38);
  { const [s, t] = w([1419.6, 1080.7]); K.box(S, s - 0.05, s + 0.05, t - 0.05, t + 0.05, e(29.4), e(31.6), '#6b6e70'); }
}
