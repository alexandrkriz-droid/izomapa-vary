// Petřín 687, jednopatrový řadový dům s vysokou tmavě šedou střechou mezi 681 (JZ) a vyšším 724 (SV).
// Smetanová omítka, šedý sokl, kazetové okno se segmentem v patře a vínově lemovaná střecha s vikýři podle levého okraje fotky
// majitele (2027; na starší Commons 184 byl dům ještě okrový). Vikýře podle ortofota (4 do ulice, 3 do dvora). Výšky z DMP 1G:
// hřeben 445,6, okap ~440 m n. m., ulice 431,3. Rozmístění oken mimo fotku a dvůr jsou odhad.
export default function (M, K) {
  const O = [1797.3, 972.5], Q = [1785.43, 968.65], REAL = 431.3, Z = 36.9;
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

  const ZED = '#eee4cd', BILA = '#f5f2ea', SOKL = '#a29e95', STRECHA = '#4c4e53', VINOVA = '#6b3330', OKR = '#e6d3a0';
  const D = 10.7, E = 8.7, HR = 14.3, EZ = 9.0;
  K.hranol(G, P, DNO, 1.2, SOKL, { vicko: false });
  K.hranol(G, P, 1.2, E, ZED, { vicko: STRECHA, vickoBuf: 'R' });
  profilStrecha(G, 0, L, [[-0.5, E - 0.35], [5.0, HR], [D + 0.3, EZ - 0.2]], [STRECHA, '#5f6064'], [ZED, ZED]);
  profilStrecha(G, 4.7, 8.6, [[D - 0.4, EZ + 0.3], [12.2, EZ - 0.55]], '#7a4a42', [ZED, ZED]);
  const A = [0, 0], B = [L, 0], OSY = [1.4, 3.8, 6.2, 8.6, 11.0], OK = { ram: BILA, ramS: 0.14 };
  K.box(G, 0, L, -0.3, 0, E - 0.75, E - 0.4, OKR); K.box(G, 0, L, -0.55, -0.42, E - 0.48, E - 0.3, VINOVA);   // římsa a vínový žlab
  K.box(G, 0, L, -0.05, 0, 1.2, 1.5, OKR);
  okna(A, B, OSY, 1.25, [[5.0, 6.5]], { ...OK, oblouk: 'seg' });
  okna(A, B, [1.4, 3.8, 8.6, 11.0], 1.2, [[1.8, 3.6]], OK);
  K.dvere(G, A, B, 6.2, 1.2, 3.1, { barva: '#5e4030', ram: BILA, ramS: 0.16 });
  okna([L, D], [8.5, D], [1.9], 1.0, [[3.8, 5.3], [6.6, 8.0]], OK); okna([8.5, 12], [4.8, 12], [1.0, 2.7], 1.0, [[3.8, 5.3], [6.6, 8.0]], OK); okna([4.8, D], [0, D], [1.4, 3.4], 1.0, [[3.8, 5.3], [6.6, 8.0]], OK);
  const F0 = stena(A, B), F1 = stena([L, D], [0, D]);
  for (const u of [1.7, 3.7, 7.4, 10.8]) vikyr(F0, u, 0.75, 1.2, 1.9, E + 0.6, 1.35, VINOVA, '#6a6d72', { okno: 0.75, vv: 0.5 });
  for (const u of [3.2, 9.1, 11.0]) vikyr(F1, u, 1.0, 1.1, 1.8, EZ + 0.7, 1.2, VINOVA, '#6a6d72', { okno: 0.7, vv: 0.45 });
  komin(9.0, 5.1, 1.5, 0.55, 13, 15.5, '#c9c2b4'); komin(5.2, 5.1, 1.0, 0.55, 13, 15.4, '#c9c2b4'); komin(2.5, 5.1, 0.8, 0.5, 13, 15.3, '#b9a28c');
}
