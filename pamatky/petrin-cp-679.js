// Petřín 679, nízký jednopatrový řadový dům mezi 706 (JZ) a 681 (SV), sedlová střecha s hnědou taškou.
// Žlutá omítka, oranžové šambrány a hnědá střecha podle okraje fotky majitele (2027, pravý sousední dům); rozložení oken podle
// Commons 184 (tam ještě bílý). Výšky z mračna DMP 1G: hřeben 442,5, okapy 438,7 a 438,3 m n. m., ulice 431,2. Dvůr je odhad.
export default function (M, K) {
  const O = [1776.89, 965.85], Q = [1768.2, 963.1], REAL = 431.2, Z = 34.9;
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

  const ZED = '#e8c878', ORANZ = '#d08a45', SOKL = '#8a8378', STRECHA = '#7c4a34', OKNO = '#7a4a30';
  const D = 10.7, E = 7.5, HR = 11.3, EZ = 7.1;
  K.hranol(G, P, DNO, 0.7, SOKL, { vicko: false });
  K.hranol(G, P, 0.7, EZ, ZED, { vicko: STRECHA, vickoBuf: 'R' });
  K.quad('X', G, [0, 0, EZ - 0.1], [L, 0, EZ - 0.1], [L, 0, E], [0, 0, E], ZED);
  profilStrecha(G, 0, L, [[-0.45, E - 0.3], [5.0, HR], [D + 0.3, EZ - 0.15]], [STRECHA, '#96583a'], [ZED, ZED]);
  profilStrecha(G, 2.7, 5.7, [[D - 0.3, EZ + 0.25], [12.0, EZ - 0.5]], '#96583a', [ZED, ZED]);
  const A = [0, 0], B = [L, 0];
  K.box(G, 0, L, -0.3, 0, E - 0.5, E - 0.2, ORANZ); K.box(G, 0, L, -0.1, 0, 3.75, 3.95, ORANZ);
  for (const s of [0.18, L - 0.18]) K.box(G, s - 0.16, s + 0.16, -0.08, 0, 0.7, E - 0.5, ORANZ);
  const OK = { ram: ORANZ, ramS: 0.17, pricle: OKNO };
  okna(A, B, [1.3, 2.9, 4.5, 6.2, 7.8], 0.95, [[4.7, 6.3]], OK);
  okna(A, B, [1.3, 2.9, 6.2, 7.8], 0.95, [[1.4, 3.0]], OK);
  K.dvere(G, A, B, 4.5, 1.1, 2.7, { barva: '#6a3f2a', ram: ORANZ, ramS: 0.17 });
  okna([L, D], [5.6, D], [1.6], 1.0, [[4.3, 5.8]], OK); okna([5.6, 11.8], [2.8, 11.8], [1.4], 1.0, [[4.3, 5.8]], OK); okna([2.8, D], [0, D], [1.4], 1.0, [[4.3, 5.8]], OK);
  // střešní okna do ulice, komín
  for (const s of [2.2, 4.6, 7.0]) { const t = 3.0, h = E + (t + 0.45) * (HR - E + 0.3) / 5.45 - 0.2; K.quad('X', G, [s - 0.35, t - 0.45, h - 0.28], [s + 0.35, t - 0.45, h - 0.28], [s + 0.35, t + 0.45, h + 0.4], [s - 0.35, t + 0.45, h + 0.4], '#3c3836'); }
  komin(1.3, 6.2, 0.6, 0.9, 9.5, 12.3, '#9a5f4a');
}
