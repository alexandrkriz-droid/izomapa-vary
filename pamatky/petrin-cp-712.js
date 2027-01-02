// Petřín 712, nárožní dům u ohybu ulice: tři podlaží, béžová omítka s římsami, okrovější přízemí, červená plechová mansarda s vikýřovými
// okny v béžových rámech, nad ní valbová střecha s širokým nízkým vikýřem. Podle Commons 184 (Z průčelí a šikmo S), ortofota a mračna
// DMP 1G (zlom mansardy 444,9, hřebeny 446,9–447,3, ulice 431,2 m n. m.). Ke 706 volný štít nad nízkou střechou, k 735 štítová zeď.
// Rámec: s podél Z průčelí od SZ nároží k 735, t dovnitř. Čtvrtá osa Z průčelí (na fotce za vilou 1166) a dvůr jsou odhad.
export default function (M, K) {
  const O = [1751.2, 957.6], Q = [1755.2, 945.0], REAL = 431.2, Z = 32.5;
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

  const ZED = '#d9c6a0', PRIZ = '#d9c088', RIMSA = '#c4ac80', SVETLA = '#eadfc4', SOKL = '#a3947c', MANS = '#a8443c', STRECHA = '#c25a4c';
  const E = 11.1, ZL = 13.7, HR = 16.0, T = 8.8, S1 = 10.7;
  K.hranol(G, P, DNO, 0.7, SOKL, { vicko: false });
  K.hranol(G, P, 0.7, 4.0, PRIZ, { vicko: false });
  K.hranol(G, P, 4.0, E, ZED, { vicko: STRECHA, vickoBuf: 'R' });
  // ===== střecha: mansarda na Z a S, hřeben S–J k 735 a V–Z ke štítu nad 706
  const aw1 = tasky(G, ZL, E), aw2 = tasky(G, HR, ZL), R = (a, b, c, d, col, aw) => K.quad('R', G, a, b, c, d, col, aw), p = 0.35, k = 0.8, TH = 4.8, SH = 4.5;
  R([-p, -p, E], [L, -p, E], [L, k, ZL], [k, k, ZL], MANS, aw1); R([-p, -p, E], [-p, T, E], [k, T, ZL], [k, k, ZL], MANS, aw1);
  const q = 0.3;                                                       // horní střecha mírně přesahuje
  R([k - q, k - q, ZL - 0.1], [L, k - q, ZL - 0.1], [L, TH, HR - 0.2], [SH, TH, HR], STRECHA, aw2);
  R([k - q, k - q, ZL - 0.1], [k - q, T, ZL - 0.1], [SH, T, HR], [SH, TH, HR], STRECHA, aw2);
  R([SH, TH, HR], [SH, T, HR], [S1 + 0.2, T + 0.2, ZL - 0.1], [S1 + 0.2, TH, ZL - 0.1], STRECHA, aw2);
  R([SH, TH, HR], [L, TH, HR - 0.2], [L, 7.2, ZL - 0.1], [SH, 7.2, ZL - 0.1], STRECHA, aw2);
  const X = (...b) => K.quad('X', G, ...b, K.sv(ZED, 0.95));
  X([0, T, E - 0.1], [S1, T, E - 0.1], [S1, T, ZL - 0.1], [k, T, ZL - 0.1]); K.tri('X', G, [k, T, ZL - 0.1], [S1, T, ZL - 0.1], [SH, T, HR - 0.1], K.sv(ZED, 0.95));
  X([S1, 7, E - 0.1], [S1, T, E - 0.1], [S1, T, ZL - 0.1], [S1, 7, ZL - 0.1]); X([S1, 7, E - 0.1], [L, 7, E - 0.1], [L, 7, ZL - 0.1], [S1, 7, ZL - 0.1]);
  X([L, 0, E - 0.1], [L, 7, E - 0.1], [L, 7, ZL - 0.1], [L, k, ZL - 0.1]); K.tri('X', G, [L, k, ZL - 0.1], [L, 7, ZL - 0.1], [L, TH, HR - 0.3], ZED);
  // ===== průčelí Z (A–B) a S (C–A)
  const A = [0, 0], B = [L, 0], C = [0, T], OZ = [2.6, 5.4, 8.2, 11.2], OS = [1.3, 3.4, 5.4, 7.5];
  for (const [h, v, kk, col] of [[3.95, 0.3, 0.22, RIMSA], [4.55, 0.15, 0.12, RIMSA], [E - 0.45, 0.25, 0.25, SVETLA], [E - 0.2, 0.2, 0.42, RIMSA]]) { K.box(G, -kk, L, -kk, 0, h, h + v, col); K.box(G, -kk, 0, -kk, T, h, h + v, col); }
  const OK = { ram: SVETLA, ramS: 0.17 };
  okna(A, B, [2.6, 8.2, 11.2], 1.05, [[5.0, 6.8], [8.1, 9.9]], OK);
  for (const [h0, h1] of [[5.0, 6.8], [8.1, 9.9]]) K.box(G, 5.4 - 0.6, 5.4 + 0.6, -0.05, 0, h0, h1, K.sv(ZED, 1.07));   // slepá osa
  for (const u of OZ) { K.box(G, u - 0.8, u + 0.8, -0.16, 0, 7.15, 7.3, RIMSA); }
  okna(A, B, [2.6, 8.2, 11.2], 1.05, [[1.4, 3.1]], OK);
  okna(C, A, OS.map((u) => u), 0.95, [[5.0, 6.8], [8.1, 9.9]], OK);
  for (const u of OS) K.box(G, -0.16, 0, T - u - 0.7, T - u + 0.7, 7.15, 7.3, RIMSA);
  okna(C, A, [1.3, 5.4, 7.5], 0.95, [[1.4, 3.1]], OK);
  K.dvere(G, C, A, 3.4, 1.2, 2.9, { barva: '#5e4030', ram: SVETLA, ramS: 0.18 });
  const FZ = stena(A, B), FS = stena(C, A);
  for (const u of OZ) vikyr(FZ, u, 0.05, 1.15, 1.2, E + 0.15, 1.85, SVETLA, MANS, { typ: 'oblouk', okno: 0.72, vv: 0.18, dole: 0.25 });
  for (const u of [1.6, 4.3, 7.0]) vikyr(FS, u, 0.05, 1.15, 1.2, E + 0.15, 1.85, SVETLA, MANS, { typ: 'oblouk', okno: 0.72, vv: 0.18, dole: 0.25 });
  vikyr(FZ, 6.2, 1.5, 2.4, 2.8, ZL + 0.3, 0.9, '#8d4038', STRECHA, { typ: 'pult', vv: 0.55, okno: 0.9, n: 2, ram: null, dole: 0.12, pricle: null });
  vikyr(FS, 4.4, 1.7, 1.5, 1.8, ZL + 0.35, 0.45, '#8d4038', STRECHA, { typ: 'pult', vv: 0.45, okno: 0.9, ram: null, dole: 0.1, pricle: null });
  okna([L, 7], [S1, 7], [1.2], 0.9, [[5.0, 6.6], [8.1, 9.7]], OK); okna([S1, T], [6, T], [1.0], 0.9, [[9.2, 10.6]], { ...OK, vynech: [0] });
  komin(L - 0.45, 4.9, 0.8, 0.9, 14.5, 17.4, '#a8443c'); komin(4.3, 7.6, 1.2, 0.6, 15, 17.1, '#b04a40');
}
