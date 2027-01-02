// Petřín 1165, vila po přestavbě: broskvová omítka s bílými pásy, červenooranžová tašková střecha s více štíty a vikýři, na Z straně
// dvoupatrová přístavba přes celou šířku s terasou a zídkou, na J a S nižší křídla s terasami. Podle Commons 081 a 082 (květen 2022,
// Z a J strana), ortofota (ploché světlé terasy, západní terasa leží mimo starší půdorys z dat) a mračna DMP 1G (hřeben 446,8, okap
// 443,2 m n. m.; laser je starší než přístavba). Rámec: s podél Z průčelí od S k J, t k východu. S a V strana jsou odhad.
export default function (M, K) {
  const O = [1736.8, 919.7], Q = [1744.8, 902.4], REAL = 430.5, Z = 32.0;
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

  const ZED = '#eabf8a', BILA = '#f3e3c8', STRECHA = '#a8483a', TMAVA = '#4b4240', DLAZ = '#d9d5cc', ZAB = '#8a7d6a';
  const E = H(443.2), TER = H(440.0), KOR = H(436.4), HR = H(447.0);
  const S0 = 3.1, S1 = 16.1, D = 10.8, BULK = [[S0, 0], [S1, 0], [S1, D], [12.7, D], [12.7, 11.9], [6.4, 11.9], [6.4, D], [S0, D]];
  const ZAP = [[3.5, -3.7], [S1, -3.7], [S1, 0], [3.5, 0]], JIH = [[S1, 0.6], [L, 0.6], [L, 6.0], [S1, 6.0]], SEV = [[0, 0], [S0, 0], [S0, 6.0], [0, 6.0]];
  K.hranol(G, BULK, DNO, E, ZED, { vicko: STRECHA, vickoBuf: 'R' });
  for (const X of [ZAP, JIH, SEV]) {
    K.hranol(G, X, DNO, TER, ZED, { vicko: DLAZ });
    K.rimsa(G, X, KOR - 0.15, 0.25, 0.16, TMAVA); K.rimsa(G, X, TER - 0.35, 0.35, 0.25, BILA); K.rimsa(G, X, TER - 1.0, 0.15, 0.08, BILA);
  }
  // plná zídka s bílými výplněmi na západní terase, kovové zábradlí na J a S terase
  for (const e of K.hrany(G, ZAP)) { if (e.n[1] > 0.9) continue; const W = stena(e.A, e.B), n = Math.max(1, Math.round(e.L / 2.6)); K.box(W, 0, e.L, 0, 0.25, TER, TER + 1.0, ZED, { top: BILA }); for (let i = 0; i < n; i++) K.box(W, e.L * (i + 0.5) / n - 0.55, e.L * (i + 0.5) / n + 0.55, -0.05, 0, TER + 0.3, TER + 0.7, BILA); }
  for (const X of [JIH, SEV]) for (const e of K.hrany(G, X)) {
    if (Math.abs(e.A[0] - e.B[0]) < 0.2 && e.A[0] > S0 - 0.2 && e.A[0] < S1 + 0.2) continue;
    const W = stena(e.A, e.B), n = Math.max(1, Math.round(e.L / 2));
    for (let i = 0; i <= n; i++) K.box(W, e.L * i / n - 0.14, e.L * i / n + 0.14, -0.02, 0.26, TER, TER + 1.1, BILA);
    for (const h of [0.15, 0.55, 0.95]) K.box(W, 0, e.L, 0.1, 0.15, TER + h, TER + h + 0.07, ZAB);
  }
  K.rimsa(G, BULK, E - 0.75, 0.16, 0.08, BILA); K.rimsa(G, BULK, E - 0.25, 0.25, 0.4, TMAVA);
  // ===== střecha: valba s krátkým hřebenem, štíty na Z, J, JV a V
  K.valba(G, S0, S1, 0, D, E, HR - E, STRECHA, { presah: 0.5, valba: [4.2, 4.2] });
  const A = [S0, 0], B = [S1, 0], FZ = stena(A, B), FJ = stena([S1, 0], [S1, D]), FV = stena([S1, D], [S0, D]), FS = stena([S0, D], [S0, 0]);
  const stit = (F, u0, u1, v, d, t0 = 0) => K.sedlo(F, u0, u1, t0, d, E - 0.02, v, STRECHA, { osa: 't', presah: 0.3, stit: ZED });
  stit(FZ, 5.6, 10.0, 2.9, 5.5, -0.02); stit(FJ, 1.0, 6.0, 2.9, 6.0, -0.02); stit(FJ, 6.3, 10.7, 2.7, 6.0, -0.25); stit(FV, 3.5, 9.6, 3.0, 5.5, -1.1); stit(FS, 0.4, 6.0, 2.9, 6.0);
  K.box(FJ, 6.3, 10.7, -0.25, 0, DNO, E, ZED);
  for (const u of [3.9, 11.3]) vikyr(FZ, u, 0.25, 1.9, 2.6, E + 0.1, 1.75, ZED, STRECHA, { okno: 0.95, vv: 0.75, dole: 0.3 });
  // ===== okna
  const OK = { ram: BILA, ramS: 0.13 }, P3 = [[H(440.5), H(442.1)]], P2 = [[H(437.3), H(439.0)]], P1 = [[H(433.1), H(435.5)]], P0 = [[H(430.7), H(432.3)]];
  okna(A, B, [1.8, 4.9, 7.8, 11.0], 1.1, P3, OK); okna(A, B, [7.8], 1.15, [[H(443.5), H(445.0)]], OK);
  const Az = [3.5, -3.7], Bz = [S1, -3.7];
  for (const [u, w, n] of [[2.2, 1.7, 3], [6.5, 3.1, 5], [10.4, 1.7, 3]]) for (const [h0, h1] of [...P2, ...P1, ...P0]) {   // široká okna s dělením
    okna(Az, Bz, [u], w, [[h0, h1]], { ...OK, pricle: null });
    for (let i = 1; i < n; i++) K.box(G, 3.5 + u - w / 2 + w * i / n - 0.05, 3.5 + u - w / 2 + w * i / n + 0.05, -3.9, -3.7, h0, h1, BILA);
    K.box(G, 3.5 + u - w / 2, 3.5 + u + w / 2, -3.9, -3.7, h1 - 0.62, h1 - 0.54, BILA);
    if (h0 === P1[0][0]) K.box(G, 3.5 + u - w / 2, 3.5 + u + w / 2, -4.0, -3.9, h0, h0 + 0.75, '#55504c');
  }
  for (const u of [0.1, 4.35, 8.6, 12.5]) K.box(G, 3.5 + u - 0.14, 3.5 + u + 0.14, -3.8, -3.7, DNO, KOR - 0.2, BILA);   // lizény
  okna([S1, -3.7], [S1, 0.6], [2.1], 0.95, [...P2, ...P1, ...P0], OK); okna([3.5, 0], [3.5, -3.7], [1.8], 0.95, [...P2, ...P1], OK);
  okna([S1, 0], [S1, D], [3.5], 1.0, P3, OK); okna([S1, 0], [S1, D], [2.8, 4.2], 0.65, [[H(443.6), H(445.0)]], OK);
  okna([S1 + 0.25, 6.3], [S1 + 0.25, 10.7], [2.2], 1.1, [...P0, ...P1, ...P2, ...P3], OK); okna([S1 + 0.25, 6.3], [S1 + 0.25, 10.7], [2.2], 0.6, [[H(443.5), H(444.6)]], OK);
  okna([S1, 0.6], [L, 0.6], [1.5], 1.0, [...P2, ...P1], OK); okna([L, 0.6], [L, 6], [1.5, 4.0], 0.95, [...P2, ...P1], OK);
  okna([12.7, 11.9], [6.4, 11.9], [1.4, 3.15, 4.9], 1.0, [[H(434.2), H(435.8)], ...P2, ...P3], OK); okna([12.7, 11.9], [6.4, 11.9], [3.15], 1.1, [[H(443.6), H(445.0)]], OK);
  okna([S0, D], [S0, 6], [2.4], 1.0, [...P2, ...P3], OK); okna([S0, D], [S0, 0], [7.5], 1.0, P3, OK); okna([S0, D], [S0, 0], [7.6], 1.0, [[H(443.5), H(444.9)]], OK);
  okna([0, 6], [0, 0], [1.6, 4.3], 1.0, [...P2, ...P1], OK); okna([0, 0], [S0, 0], [1.6], 1.0, [...P2, ...P1], OK);
  komin(7.5, 7.0, 1.3, 0.8, HR - 1, HR + 1.2, '#dcc49c');
}
