// Petřín 1166, volně stojící žlutá vila: třípodlažní hranol se štíty na všechny strany a tmavě šedou členitou střechou, vikýře na Z
// straně, světlé římsy, nižší přístavky s terasami na SZ a J. Podle Commons 184 (od Z) a 081 (od JZ), ortofota (křížové hřebeny,
// terasy) a mračna DMP 1G (hřeben 448,6, okap 443,7, terasy 436,2 m n. m.). Rámec: s podél Z průčelí od S k J, t k východu.
// Východní strana k ulici a severní průčelí jsou odhad.
export default function (M, K) {
  const O = [1729.9, 943.3], Q = [1733.9, 930.9], REAL = 431.5, Z = 30.9;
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

  const ZED = '#e6cf7f', RIM = '#f0e3ad', STRECHA = '#454a52', PLECH = '#9aa3aa', ZELEN = '#4c6b57', DLAZ = '#8d8a84';
  const E = H(443.7), KOR = H(436.2), HR = H(448.6), D = 11.5;
  const CORE = [[0, 0], [L, 0], [L, D], [9.9, D], [9.9, 12.6], [3.7, 12.6], [3.7, D], [0, D]];
  const T1 = [[-0.1, -4.95], [5.0, -4.95], [5.0, 0], [-0.1, 0]], T2 = [[L, 5.2], [17.35, 5.2], [17.35, 11.3], [L, 11.3]];
  K.hranol(G, CORE, DNO, E, ZED, { vicko: STRECHA, vickoBuf: 'R' });
  for (const X of [T1, T2]) {                                          // přístavky s terasou a zídkou
    K.hranol(G, X, DNO, KOR, ZED, { vicko: DLAZ });
    K.rimsa(G, X, KOR - 0.3, 0.3, 0.2, RIM);
    for (const e of K.hrany(G, X)) { const W = stena(e.A, e.B); K.box(W, 0, e.L, 0, 0.22, KOR, KOR + 0.75, ZED, { top: RIM }); }
  }
  K.rimsa(G, CORE, KOR - 0.1, 0.3, 0.2, RIM); K.rimsa(G, CORE, E - 0.4, 0.3, 0.3, RIM);
  // ===== střecha: valba a štíty na čtyři strany
  K.valba(G, 0, L, 0, D, E, HR - E, STRECHA, { presah: 0.45 });
  const FZ = stena([0, 0], [L, 0]), FJ = stena([L, 0], [L, D]), FV = stena([L, D], [0, D]), FS = stena([0, D], [0, 0]);
  const stit = (F, u0, u1, v, d, t0 = 0) => { K.sedlo(F, u0, u1, t0, d, E - 0.05, v, STRECHA, { osa: 't', presah: 0.35, stit: ZED }); const m = (u0 + u1) / 2; for (const u of [u0, u1]) K.tram(F, [u + (u < m ? -0.35 : 0.35), t0 - 0.37, E - 0.05 - 0.35 * v / (m - u0)], [m, t0 - 0.37, E + v], 0.12, 0.22, PLECH); };
  stit(FZ, 3.9, 10.3, 4.0, 5.8); stit(FJ, 3.0, 11.3, 3.8, 6.0); stit(FS, 0.2, 8.5, 3.8, 6.0); stit(FV, 3.1, 9.3, 3.7, 6.0, -1.1);
  // ===== okna
  const OK = { ram: '#f4eed8', ramS: 0.12 }, PAT = [[H(437.2), H(439.0)], [H(440.7), H(442.5)]];
  const A = [0, 0], B = [L, 0];
  okna(A, B, [2.3, 10.9], 1.5, PAT, OK); okna(A, B, [6.9], 1.1, PAT, OK);
  for (const u of [2.3, 10.9]) for (const [h0, h1] of PAT) K.box(G, u - 0.08, u + 0.08, -0.2, 0, h0, h1, '#f4eed8');   // sdružená okna
  okna(A, B, [6.4, 7.1, 7.8], 0.42, [[H(444.5), H(445.9)]], { ...OK, pricle: null, ramS: 0.06 });
  okna(A, B, [6.85, 7.35], 0.3, [[H(446.3), H(447.0)]], { ram: null, pricle: null, parapet: false });
  okna(A, B, [10.9], 1.1, [[H(432.6), H(434.5)]], OK); okna(A, B, [7.3], 0.9, [[H(432.6), H(434.5)]], OK);
  okna([-0.1, -4.95], [5, -4.95], [2.6], 0.95, [[H(433.2), H(435.1)]], OK); okna([5, -4.95], [5, 0], [2.4], 0.85, [[H(433.2), H(435.1)]], OK);
  okna([-0.1, 0], [-0.1, -4.95], [1.3, 3.6], 0.9, [[H(433.2), H(435.1)]], OK); K.dvere(G, [-0.1, 0], [-0.1, -4.95], 3.6, 1.1, 1.6, { barva: '#4a3a30', ram: RIM, ramS: 0.12, od: 0.1, h0: -1 });
  okna([L, 0], [L, D], [2.6, 7.2, 9.6], 1.1, PAT, OK); okna([L, 0], [L, D], [2.6], 1.0, [[H(432.6), H(434.5)]], OK);
  okna([L, 0], [L, D], [6.4, 7.9], 0.8, [[H(444.4), H(445.9)]], OK);
  okna([L, 5.2], [17.35, 5.2], [2.2], 1.0, [[H(432.8), H(434.8)]], OK); okna([17.35, 5.2], [17.35, 11.3], [1.7, 4.4], 1.0, [[H(432.8), H(434.8)]], OK);
  okna([0, D], [0, 0], [2.2, 6.0, 9.4], 0.95, PAT, OK); okna([0, D], [0, 0], [2.2, 6.0, 9.4], 0.95, [[H(433.2), H(434.9)]], OK); okna([L, D], [9.9, D], [1.5], 0.95, PAT, OK); okna([3.7, D], [0, D], [1.9], 0.95, PAT, OK); okna([0, D], [0, 0], [4.4], 0.9, [[H(444.5), H(446.0)]], OK);
  okna([9.9, 12.6], [3.7, 12.6], [1.5, 4.7], 1.1, [[H(433.2), H(434.9)], ...PAT], OK); okna([9.9, 12.6], [3.7, 12.6], [3.1], 1.0, [[H(444.4), H(446.0)]], OK);
  K.dvere(G, [9.9, 12.6], [3.7, 12.6], 3.1, 1.3, H(434.6), { barva: '#5a4030', ram: RIM, ramS: 0.2, h0: H(432.3), od: 0.1 });
  // ===== vikýře: vlevo široký pultový nad lícem zdi, vpravo zelený se štítkem, na J valbě malý
  const Dv = [1.2, 4.1], va = H(445.8), vb = H(446.5);
  K.box(FZ, Dv[0], Dv[1], 0.02, 3.0, E - 0.1, va, ZED);
  for (const u of Dv) K.tri('X', FZ, [u, 0.02, va], [u, 3.0, va], [u, 3.0, vb], ZED);
  K.quad('X', FZ, [Dv[0], 3.0, va], [Dv[1], 3.0, va], [Dv[1], 3.0, vb], [Dv[0], 3.0, vb], STRECHA);
  K.quad('R', FZ, [Dv[0] - 0.2, -0.3, va - 0.02], [Dv[1] + 0.2, -0.3, va - 0.02], [Dv[1] + 0.2, 3.05, vb + 0.04], [Dv[0] - 0.2, 3.05, vb + 0.04], STRECHA, tasky(G, vb, va));
  for (const s of [Dv[0] - 0.2, Dv[1] + 0.2]) K.tram(FZ, [s, -0.3, va + 0.02], [s, 3.05, vb + 0.08], 0.1, 0.14, PLECH);
  okna(A, B, [2.65], 0.9, [[H(444.0), H(445.5)]], OK);
  vikyr(FZ, 11.5, 0.35, 1.3, 2.2, E + 0.35, 1.5, ZELEN, '#3c4a46', { okno: 0.75, vv: 0.7 });
  // ===== komíny, hřebenové lemy
  komin(8.9, 7.4, 0.9, 0.7, HR - 1.5, HR + 1.3, '#cdbf9a'); komin(4.2, 8.0, 0.7, 0.7, HR - 1.5, HR + 1.1, '#cdbf9a');
  for (const s of [4.0]) K.quad('X', G, [s - 1.9, 3.4, HR - 2.0], [s - 1.0, 3.4, HR - 2.0], [s - 1.0, 4.1, HR - 1.4], [s - 1.9, 4.1, HR - 1.4], '#c5ced4');
}
