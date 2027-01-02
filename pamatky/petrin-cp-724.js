// Petřín 724, koncový vyšší dům severní řady: tři podlaží, žlutá omítka, tmavě šedá sedlová střecha se čtyřmi vikýři do ulice a bílými
// komíny v hřebeni, volný žlutý JZ štít nad nižším 687 s dvojicí okének, volný SV štít. Podle Commons 184 a ortofota, výšky z mračna
// DMP 1G (hřeben 448,1, okapy 443,2 a 443 m n. m., pata průčelí ~432,5 podle fotky). SV štít a dvůr jsou odhad.
export default function (M, K) {
  const O = [1811.5, 977.2], Q = [1797.3, 972.5], REAL = 432.5, Z = 38.6;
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

  const ZED = '#ead58e', BILA = '#f3ead0', SOKL = '#8a5f50', STRECHA = '#4a4c51', KOM = '#e6e2d8';
  const D = 10.75, E = 10.7, HR = 15.6, EZ = 10.5;
  K.hranol(G, P, DNO, 1.0, SOKL, { vicko: false });
  K.hranol(G, P, 1.0, EZ, ZED, { vicko: STRECHA, vickoBuf: 'R' });
  profilStrecha(G, 0, L, [[-0.5, E - 0.35], [5.0, HR], [D + 0.4, EZ - 0.25]], [STRECHA, '#56585c'], [ZED, ZED], 0.18);
  profilStrecha(G, 5.8, 8.6, [[D - 0.4, EZ + 0.3], [12.3, EZ - 0.5]], '#56585c', [ZED, ZED]);
  const A = [0, 0], B = [L, 0], OSY = [1.5, 3.9, 6.3, 8.7, 11.1, 13.5], OK = { ram: BILA, ramS: 0.15 };
  K.box(G, 0, L, -0.35, 0, E - 0.6, E - 0.25, BILA); K.box(G, 0, L, -0.15, 0, 4.0, 4.25, BILA); K.box(G, 0, L, -0.1, 0, 7.3, 7.45, BILA);
  okna(A, B, OSY, 1.05, [[4.9, 6.7], [8.0, 9.7]], OK);
  okna(A, B, [1.5, 3.9, 6.3, 11.1, 13.5], 1.05, [[1.6, 3.3]], OK);
  K.dvere(G, A, B, 8.7, 1.3, 3.1, { barva: '#5e4030', ram: BILA, ramS: 0.18 });
  // JZ štít nad 687 (s = L): dvojité okno a otvor pod hřebenem; SV štít (s = 0) se třemi osami
  okna([L, 0], [L, D], [3.4], 0.95, [[10.9, 12.3]], { ram: BILA, ramS: 0.1 });
  okna([L, 0], [L, D], [5.0], 0.35, [[13.9, 14.3]], { ram: null, parapet: false, pricle: null });
  okna([0, D], [0, 0], [2.6, 5.4, 8.1], 1.0, [[7.0, 8.6]], OK); okna([0, D], [0, 0], [4.5, 7.0], 0.9, [[11.0, 12.4]], OK);
  const ZR = [[3.9, 5.4], [6.5, 8.0], [8.7, 10.0]];
  okna([L, D], [8.5, D], [1.7, 4.6], 1.0, ZR, OK); okna([8.5, 12.1], [5.9, 12.1], [1.3], 1.0, ZR, OK); okna([5.9, D], [0, D], [1.6, 4.2], 1.0, ZR, OK);
  const F0 = stena(A, B), F1 = stena([L, D], [0, D]);
  for (const u of [2.3, 5.4, 8.5, 11.7]) vikyr(F0, u, 0.8, 1.35, 2.2, E + 0.55, 1.5, '#6a6560', '#3f4146', { okno: 0.8, vv: 0.5 });
  for (const u of [4.0, 9.3]) vikyr(F1, u, 1.3, 1.1, 1.8, EZ + 0.9, 1.2, '#6a6560', '#3f4146', { okno: 0.7, vv: 0.4 });
  for (const [s, w] of [[12.4, 1.0], [10.2, 0.8], [6.3, 1.3], [0.5, 0.7]]) komin(s, 5.4, w, 0.6, 14.3, 17.0, KOM);
}
