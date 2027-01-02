// Petřín 530, okrová vila nad Moravskou: čtyři podlaží k JZ, velký polovalbový štít s trojitým oknem, tři balkony s tmavým zábradlím,
// hnědočervené okenice, římsy a střecha s menšími štíty a vikýři, nižší přístavky s terasami na SV a JV. Podle Commons 184, 081 a 082,
// ortofota a mračna DMP 1G (hřeben 446,2, okap 441,6, terasy 433,7, terén k JZ 426,4 a k ulici 430 m n. m.).
// Rámec: s podél JZ průčelí od SZ k JV, t k ulici. Strana k ulici (SV) a severní průčelí jsou z velké části odhad.
export default function (M, K) {
  const O = [1750.8, 890.9], Q = [1755.5, 880.7], REAL = 427.0, Z = 30.7;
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

  const ZED = '#d99f45', HNED = '#9c553c', STRECHA = '#7a453f', PRUH = '#8a4a3e', BILA = '#f3eee2', ZAB = '#3b3532', DLAZ = '#a98a72';
  const E = H(441.6), KOR = H(433.9), HR = H(446.2), D = 10.3;
  const CORE = [[0, 0], [L, 0], [L, D], [8.6, D], [8.6, 11.4], [2.6, 11.4], [2.6, D], [0, D]];
  const SEV = [[-4.7, 5.3], [0, 5.3], [0, 10.2], [-4.7, 10.2]], JIH = [[L, 5.3], [15.9, 5.3], [15.9, 10.3], [L, 10.3]];
  K.hranol(G, CORE, DNO, H(427.9), '#a5664a', { vicko: false });
  K.hranol(G, CORE, H(427.9), E, ZED, { vicko: STRECHA, vickoBuf: 'R' });
  for (const X of [SEV, JIH]) {
    K.hranol(G, X, DNO, KOR, ZED, { vicko: DLAZ });
    for (const e of K.hrany(G, X)) { if (Math.abs(e.A[0] - e.B[0]) < 0.3 && e.A[0] > -0.3 && e.A[0] < L + 0.3) continue; K.box(stena(e.A, e.B), 0, e.L, 0, 0.25, KOR, KOR + 0.9, ZED, { top: HNED }); }
    K.rimsa(G, X, KOR - 0.15, 0.25, 0.16, HNED);
  }
  K.rimsa(G, CORE, KOR - 0.15, 0.25, 0.16, HNED); K.rimsa(G, CORE, E - 0.3, 0.3, 0.35, HNED);
  // ===== střecha
  K.valba(G, 0, L, 0, D, E, HR - E - 0.15, STRECHA, { presah: 0.45, valba: [3.4, 3.6] });
  const A = [0, 0], B = [L, 0], FZ = stena(A, B), FJ = stena([L, 0], [L, D]), FV = stena([L, D], [0, D]), FS = stena([0, D], [0, 0]);
  const stit = (F, u0, u1, v, d, t0 = 0) => { K.sedlo(F, u0, u1, t0, d, E, v, STRECHA, { osa: 't', presah: 0.3, stit: ZED }); const m = (u0 + u1) / 2; for (const u of [u0, u1]) K.tram(F, [u + (u < m ? -0.3 : 0.3), t0 - 0.32, E - 0.3 * v / (m - u0)], [m, t0 - 0.32, E + v], 0.14, 0.28, HNED); };
  stit(FJ, 7.2, 10.2, 2.1, 4.0); stit(FS, 0.3, 4.9, 2.9, 4.5); stit(FV, 2.7, 8.5, 3.4, 6, -1.1);
  {                                                                   // velký JZ štít s polovalbou
    const u0 = 0.15, u1 = 7.75, m = (u0 + u1) / 2, v = HR - E, zc = 3.1, uL = u0 + (m - u0) * zc / v, uR = u1 - (m - u0) * zc / v, k = 1.5, p = 0.4, dh = p * v / (m - u0), aw = tasky(G, HR, E), d = 6;
    K.profil(FZ, [u0, 0], [u1, 0], [[0, E - 0.1], [u1 - u0, E - 0.1], [uR - u0, E + zc - 0.1], [uL - u0, E + zc - 0.1]], 0.12, ZED);
    for (const [ue, uc] of [[u0 - p, uL], [u1 + p, uR]]) {
      const a = [ue, -p, E - dh], b = [uc, -p, E + zc], c = [m, k, HR], e = [m, d, HR], f = [ue, d, E - dh];
      K.tri('R', FZ, a, b, c, STRECHA, aw); K.tri('R', FZ, a, c, e, STRECHA, aw); K.tri('R', FZ, a, e, f, STRECHA, aw);
      K.tram(FZ, [ue, -p, E - dh], [uc, -p, E + zc], 0.16, 0.34, HNED);
    }
    K.tri('R', FZ, [uL, -p, E + zc], [uR, -p, E + zc], [m, k, HR], STRECHA, aw); K.tram(FZ, [uL, -p, E + zc], [uR, -p, E + zc], 0.16, 0.25, HNED);
    K.box(FZ, m - 1.95, m + 1.95, -0.16, 0, H(442.0), H(444.05), PRUH); K.box(FZ, m - 1.0, m + 1.0, -0.16, 0, H(444.05), H(444.4), PRUH);   // hnědé orámování trojokna
    okna(A, B, [m - 1.15, m, m + 1.15], 0.72, [[H(442.35), H(443.7)]], { ram: BILA, ramS: 0.12, od: 0.2 });
    K.box(FZ, m - 2.1, m + 2.1, -0.3, 0, H(441.85), H(442.0), HNED);
  }
  // ===== JZ průčelí: tři osy, okenice, balkony
  const OSY = [2.1, 5.2, 8.7], OK = { ram: BILA, ramS: 0.1 };
  okna(A, B, OSY, 1.15, [[H(435.2), H(437.0)]], OK);
  okna(A, B, OSY, 1.1, [[H(438.3), H(440.6)]], { ...OK, parapet: false });
  okna(A, B, [2.1, 8.7], 1.3, [[H(428.6), H(430.1)], [H(431.4), H(433.1)]], OK); okna(A, B, [5.2], 0.95, [[H(428.6), H(430.1)], [H(431.4), H(433.1)]], OK);
  for (const u of OSY) {
    for (const [h0, h1] of [[H(435.1), H(437.1)], [H(438.2), H(440.7)]]) for (const k of [-0.85, 0.85]) K.box(G, u + k - 0.19, u + k + 0.19, -0.1, 0, h0, h1, HNED);
    K.box(G, u - 1.2, u + 1.2, -0.95, 0, H(438.0), H(438.2), '#c9a079', { dno: true });
    for (const t of [[-0.95, -0.88]]) { K.box(G, u - 1.2, u + 1.2, ...t, H(439.05), H(439.13), ZAB); K.box(G, u - 1.2, u + 1.2, ...t, H(438.3), H(438.38), ZAB); }
    for (let i = 0; i <= 10; i++) K.box(G, u - 1.2 + 0.235 * i, u - 1.15 + 0.235 * i, -0.95, -0.88, H(438.2), H(439.1), ZAB);
    for (const s of [u - 1.2, u + 1.13]) { K.box(G, s, s + 0.07, -0.95, 0, H(439.05), H(439.13), ZAB); for (const t of [-0.65, -0.35]) K.box(G, s, s + 0.06, t, t + 0.05, H(438.2), H(439.1), ZAB); }
  }
  // ===== ostatní strany
  const P12 = [[H(435.2), H(437.0)], [H(438.6), H(440.4)]];
  okna([L, 0], [L, D], [2.4], 0.9, P12, OK); okna([L, 0], [L, D], [2.4], 0.9, [[H(431.4), H(433.1)]], OK); okna([L, 0], [L, D], [8.7], 1.0, P12, OK);
  for (const [h0, h1] of P12) for (const k of [-0.75, 0.75]) { K.box(FJ, 2.4 + k - 0.17, 2.4 + k + 0.17, -0.1, 0, h0, h1, HNED); K.box(FJ, 8.7 + k - 0.17, 8.7 + k + 0.17, -0.1, 0, h0, h1, HNED); K.box(FS, 7.7 + k - 0.17, 7.7 + k + 0.17, -0.1, 0, h0, h1, HNED); }
  okna([0, D], [0, 0], [2.6, 7.7], 0.95, P12, OK); okna([0, 5.3], [0, 0], [2.7], 0.95, [[H(431.4), H(433.1)]], OK);
  okna([-4.7, 5.3], [0, 5.3], [2.6], 1.0, [[H(428.6), H(430.1)], [H(431.3), H(433.0)]], OK); okna([L, 5.3], [15.9, 5.3], [2.4], 1.0, [[H(431.3), H(433.0)]], OK);
  okna([-4.7, 10.2], [-4.7, 5.3], [1.4, 3.5], 0.95, [[H(431.3), H(433.0)]], OK); okna([15.9, 5.3], [15.9, 10.3], [1.4, 3.6], 0.95, [[H(431.3), H(433.0)]], OK);
  okna([8.6, 11.4], [2.6, 11.4], [1.3, 3.0, 4.7], 0.95, P12, OK); okna([8.6, 11.4], [2.6, 11.4], [3.0], 1.0, [[H(442.2), H(443.7)]], OK);
  K.dvere(G, [8.6, 11.4], [2.6, 11.4], 3.0, 1.3, H(433.4), { barva: '#5a3a2a', ram: HNED, ramS: 0.16, h0: H(430.4), od: 0.1 });
  vikyr(FZ, 9.5, 1.0, 1.1, 1.8, E + 0.9, 1.35, PRUH, '#6b3c38', { okno: 0.7, vv: 0.6 });
  vikyr(FJ, 3.6, 1.0, 1.1, 1.8, E + 0.9, 1.3, PRUH, '#6b3c38', { okno: 0.7, vv: 0.6 });
  vikyr(FS, 7.6, 0.9, 1.0, 1.6, E + 0.9, 1.0, '#8d8a86', '#8d8a86', { typ: 'pult', vv: 0.2, okno: 0.6 });
  komin(4.6, 6.6, 0.9, 0.7, HR - 0.8, HR + 1.4, '#8f5a48'); komin(8.0, 8.4, 0.8, 0.8, HR - 2.4, HR + 0.9, '#cfc4b0');
}
