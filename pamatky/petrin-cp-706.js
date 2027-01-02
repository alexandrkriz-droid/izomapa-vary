// Petřín 706, nízký jednopatrový řadový dům mezi nárožním 712 (JZ) a 679 (SV), sedlová střecha: do ulice tmavě šedá, do dvora světlejší.
// Podle Commons 184 (šedá omítka, čtyři osy), ortofota (barvy střechy, dvě střešní okna, komíny) a mračna DMP 1G (hřeben 442,2,
// okapy 438,7 a 438,4 m n. m., ulice 431,2). Dvorní strana je odhad.
export default function (M, K) {
  const O = [1768.2, 963.1], Q = [1759.6, 960.3], REAL = 431.2, Z = 33.9;
  // ---------- společné pomůcky (rámec G: s podél průčelí zleva doprava při pohledu zvenku, t dovnitř, h nad úrovní ulice)
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]), L = Math.hypot(Q[0] - O[0], Q[1] - O[1]);
  const G = K.svet.sub(O[0] - OX, O[1] - OY, ANG, Z - M.g), DNO = Math.min(K.dno - (Z - M.g), -0.5) - 0.6;
  const H = (a) => a - REAL;                                         // absolutní výška z laseru -> výška v rámci
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.35).map(([s, t]) => [Math.abs(s) < 0.3 ? 0 : Math.abs(s - L) < 0.3 ? L : s, Math.abs(t) < 0.3 ? 0 : t]);
  const stena = (A, B) => G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));   // rámec zdi, ven je -t
  const okna = (A, B, poz, sirka, rady, o = {}) => K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka, rady, sklo: '#3b4552', ram: '#f1ece1', ramS: 0.13, parapet: true, pricle: '#f1ece1', od: 0.12, ...o });
  const tasky = (F, a, b) => [1, F.P(0, 0, a)[1], F.P(0, 0, b)[1], 0];
  // střecha / štít z příčného profilu [[t, h], ...] vytažená podél s0..s1; stit = [barva na s0, barva na s1] (null = bez)
  const profilStrecha = (F, s0, s1, prof, col, stit = [null, null], pr = 0) => {
    const hs = prof.map((q) => q[1]), lo = Math.min(...hs), aw = tasky(F, Math.max(...hs), lo), n = prof.length;
    for (let i = 0; i + 1 < n; i++) K.quad('R', F, [s0 - pr, ...prof[i]], [s1 + pr, ...prof[i]], [s1 + pr, ...prof[i + 1]], [s0 - pr, ...prof[i + 1]], Array.isArray(col[0]) || (Array.isArray(col) && typeof col[0] === 'string') ? col[i] : col, aw);
    [s0, s1].forEach((s, k) => { if (!stit[k]) return; for (let i = 0; i + 1 < n; i++) { const [a, ha] = prof[i], [b, hb] = prof[i + 1], d = 0.1; K.quad('X', F, [s, a, lo - 0.2], [s, b, lo - 0.2], [s, b, hb - d], [s, a, ha - d], stit[k]); } });
  };
  // vikýř v rámci zdi F: čelo v t0, šířka w, hloubka d, spodek h, výška čela v; typ 'sedlo' | 'oblouk' | 'pult'
  const vikyr = (F, u, t0, w, d, h, v, zed, stre, o = {}) => {
    K.box(F, u - w / 2, u + w / 2, t0, t0 + d, h, h + v, zed, { top: stre });
    if (o.typ === 'oblouk') {
      const p = [[0, h + v]]; for (let i = 0; i <= 8; i++) p.push([w * (1 - i / 8) - 0, h + v + Math.sin(Math.PI * i / 8) * (o.vv ?? 0.35)]);
      const q = p.slice(1).reverse();
      for (let i = 0; i + 1 < q.length; i++) K.quad('R', F, [u - w / 2 + q[i][0], t0 - 0.15, q[i][1] + 0.05], [u - w / 2 + q[i + 1][0], t0 - 0.15, q[i + 1][1] + 0.05], [u - w / 2 + q[i + 1][0], t0 + d, q[i + 1][1] + 0.05], [u - w / 2 + q[i][0], t0 + d, q[i][1] + 0.05], stre);
      K.profil(F, [u - w / 2, t0], [u + w / 2, t0], q, 0.08, zed);
    } else if (o.typ === 'pult') K.quad('R', F, [u - w / 2 - 0.15, t0 - 0.2, h + v + 0.03], [u + w / 2 + 0.15, t0 - 0.2, h + v + 0.03], [u + w / 2 + 0.15, t0 + d, h + v + (o.vv ?? 0.4)], [u - w / 2 - 0.15, t0 + d, h + v + (o.vv ?? 0.4)], stre);
    else K.sedlo(F, u - w / 2, u + w / 2, t0 - 0.05, t0 + d, h + v, o.vv ?? w * 0.35, stre, { osa: 't', presah: 0.12, stit: zed, tasky: false });
    const n = o.n ?? 1, ow = o.okno ?? w * 0.6, poz = Array.from({ length: n }, (_, i) => w * (i + 0.5) / n);
    K.okna(F, [u - w / 2, t0], [u + w / 2, t0], { pozice: poz, pocet: n, sirka: ow, rady: [[h + (o.dole ?? 0.35), h + v - 0.15]], sklo: '#3b4552', ram: o.ram === undefined ? '#f1ece1' : o.ram, ramS: 0.08, parapet: false, pricle: o.pricle ?? '#f1ece1' });
  };
  const komin = (s, t, w, d, h0, h1, col) => { K.box(G, s - w / 2, s + w / 2, t - d / 2, t + d / 2, h0, h1, col); K.box(G, s - w / 2 - 0.08, s + w / 2 + 0.08, t - d / 2 - 0.08, t + d / 2 + 0.08, h1, h1 + 0.15, K.sv(col, 0.8)); };

  const ZED = '#c9c3b4', BILA = '#ece8de', SOKL = '#9b968c', STRECHA = '#54565a', SVETLA = '#88847c';
  const D = 10.7, E = 7.5, HR = 11.1, EZ = 7.2;
  K.hranol(G, P, DNO, 0.9, SOKL, { vicko: false });
  K.hranol(G, P, 0.9, EZ, ZED, { vicko: SVETLA, vickoBuf: 'R' });
  K.quad('X', G, [0, 0, EZ - 0.1], [L, 0, EZ - 0.1], [L, 0, E], [0, 0, E], ZED);
  profilStrecha(G, 0, L, [[-0.4, E - 0.3], [4.8, HR], [D + 0.3, EZ - 0.15]], [STRECHA, SVETLA], [ZED, ZED]);
  profilStrecha(G, 1.4, 5.7, [[D - 0.3, EZ + 0.25], [12.0, EZ - 0.45]], SVETLA, [ZED, ZED]);
  const A = [0, 0], B = [L, 0], OK = { ram: BILA, ramS: 0.15 };
  K.box(G, 0, L, -0.28, 0, E - 0.5, E - 0.2, BILA); K.box(G, 0, L, -0.1, 0, 3.75, 3.95, BILA);
  okna(A, B, [1.3, 3.4, 5.6, 7.7], 1.0, [[4.7, 6.3]], OK);
  okna(A, B, [1.3, 5.6, 7.7], 1.0, [[1.5, 3.1]], OK);
  K.dvere(G, A, B, 3.4, 1.1, 2.7, { barva: '#5a4232', ram: BILA, ramS: 0.15 });
  okna([L, D], [5.6, D], [1.6], 1.0, [[4.4, 5.9]], OK); okna([5.6, 11.85], [1.5, 11.85], [1.0, 3.0], 1.0, [[4.4, 5.9]], OK);
  for (const s of [1.5, 4.2]) { const t = 2.7, h = E + (t + 0.4) * (HR - E + 0.3) / 5.2 - 0.2; K.quad('X', G, [s - 0.4, t - 0.5, h - 0.3], [s + 0.4, t - 0.5, h - 0.3], [s + 0.4, t + 0.5, h + 0.42], [s - 0.4, t + 0.5, h + 0.42], '#2c3036'); }
  vikyr(stena([5.6, D], [1.5, D]), 2.0, 1.8, 1.1, 1.8, EZ + 0.9, 1.1, '#8a6a58', SVETLA, { typ: 'pult', vv: 0.25, okno: 0.7, dole: 0.2 });
  komin(0.5, 5.6, 0.6, 0.8, 9.5, 12.0, '#d8d3c8'); komin(4.0, 5.2, 1.4, 0.5, 10, 11.9, '#a39a8c');
}
