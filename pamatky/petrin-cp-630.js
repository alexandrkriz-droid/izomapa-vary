// Petřín 630, volně stojící vila u ohybu ulice: bílá omítka, tři podlaží, červená plechová mansarda s bílými sdruženými vikýři po obvodu
// a nízkou valbou, bílé komíny. Podle Commons 184 (Z a J strana) a 081 (J strana zblízka), ortofota a mračna DMP 1G (zlom mansardy
// 436,4, hřeben 439,5 m n. m., terén J 423, V 426). Rámec: s podél J průčelí od JZ k JV rohu, t k severu. S a V strana jsou odhad.
export default function (M, K) {
  const O = [1698.6, 926.7], Q = [1714.0, 921.2], REAL = 423.2, Z = 24.2;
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

  const ZED = '#edebe6', BILA = '#f8f6f1', SOKL = '#b9b4aa', MANS = '#9c3a33', STRECHA = '#bf4f43', LEM = '#c9584b';
  const E = H(433.3), ZL = H(436.4), HR = H(439.5), D = 10.45, S0 = 0;
  K.hranol(G, P, DNO, 0.8, SOKL, { vicko: false });
  K.hranol(G, P, 0.8, E, ZED, { vicko: LEM, vickoBuf: 'R' });
  // ===== mansarda sleduje půdorys včetně zkoseného SZ rohu: vyložený okapový límec, strmá část, valba
  const P2 = K.odsad(P, 0.55), P1 = K.odsad(P, -0.1), P0 = K.odsad(P, -0.45), n = P.length;
  const pr = (A, ha, B, hb, col) => { for (let i = 0; i < n; i++) { const j = (i + 1) % n; K.quad('R', G, [...A[i], ha], [...A[j], ha], [...B[j], hb], [...B[i], hb], col, tasky(G, hb, ha)); } };
  pr(P2, E - 0.1, P1, E + 0.45, LEM); pr(P1, E + 0.45, P0, ZL, MANS);
  K.rimsa(G, P, E - 0.35, 0.28, 0.35, BILA);
  const P3 = K.odsad(P, 0.0), r0 = [5.2, 5.3], r1 = [L - 5.2, 5.2];   // valba: každá hrana k bližšímu konci hřebene
  for (let i = 0; i < n; i++) { const a = P3[i], b = P3[(i + 1) % n], ka = a[0] < L / 2 ? r0 : r1, kb = b[0] < L / 2 ? r0 : r1, aw = tasky(G, HR, ZL); K.tri('R', G, [...a, ZL - 0.05], [...b, ZL - 0.05], [...kb, HR], STRECHA, aw); if (ka !== kb) K.tri('R', G, [...a, ZL - 0.05], [...kb, HR], [...ka, HR], STRECHA, aw); }
  // ===== fasády
  const A = [0, 0], B = [L, 0], OK = { ram: '#dcd8cf', ramS: 0.1, pricle: BILA }, OSY = [3.3, 6.75, 8.2, 9.65, L - 3.3];
  const PAT = [[H(427.4), H(429.1)], [H(430.7), H(432.4)]];
  const sirky = [[3.3, L - 3.3], [6.75, 8.2, 9.65]];
  okna(A, B, sirky[0], 1.45, PAT, OK); okna(A, B, sirky[1], 0.9, PAT, OK);
  okna(A, B, [3.3, L - 3.3, 6.75, 8.2], 0.95, [[H(424.3), H(425.7)]], { ...OK, oblouk: 'seg' });
  K.dvere(G, A, B, 10.9, 1.2, 2.5, { barva: '#3a3330', ram: BILA, ramS: 0.12, od: 0.1 });
  K.box(G, 0.05, L - 0.05, -0.06, 0, H(426.5), H(426.62), K.sv(ZED, 0.93)); K.box(G, 0.05, L - 0.05, -0.06, 0, H(430.0), H(430.1), K.sv(ZED, 0.93));
  const F0 = stena(A, B), VH = E + 0.5, VV = ZL - VH - 0.02;
  // prostřední trojice oken s lomeným štítkem, po stranách široké vikýře
  vikyr(F0, 3.3, -0.12, 2.2, 1.0, VH - 0.1, VV + 0.1, BILA, LEM, { typ: 'pult', vv: 0.1, okno: 1.35 });
  vikyr(F0, L - 3.3, -0.12, 2.2, 1.0, VH - 0.1, VV + 0.1, BILA, LEM, { typ: 'pult', vv: 0.1, okno: 1.35 });
  K.box(F0, 5.75, 10.65, -0.14, 1.0, VH - 0.1, ZL + 0.02, BILA);
  K.sedlo(F0, 7.0, 9.4, -0.14, 2.6, ZL, 1.15, STRECHA, { osa: 't', presah: 0.12, stit: BILA, tasky: false });
  K.okna(F0, [5.75, -0.14], [10.65, -0.14], { pozice: [0.95, 2.45, 3.95], pocet: 3, sirka: 0.95, rady: [[VH + 0.35, ZL - 0.2]], ram: null, pricle: BILA, sklo: '#3b4552', parapet: false });
  // ostatní strany: Z (k ulici) se dvěma osami, zkosený roh, S a V
  for (const e of K.hrany(G, P)) {
    if (e.n[1] < -0.9) continue;
    const W = stena(e.A, e.B), poz = e.L > 11 ? [2.0, 5.0, 8.0, 11.0] : e.L > 6 ? [e.L / 2 - 1.45, e.L / 2 + 1.45] : [e.L / 2];
    okna(e.A, e.B, poz, 1.05, [[H(424.4), H(426.0)], ...PAT], OK);
    for (const u of poz) vikyr(W, u, -0.12, e.L > 6 ? 1.9 : 1.5, 1.0, VH - 0.1, VV + 0.1, BILA, LEM, { typ: 'pult', vv: 0.1, okno: 1.0 });
  }
  // ===== komíny, střešní okna, svod
  const KO = '#ece8e0';
  komin(4.6, 8.4, 1.5, 0.7, ZL, HR + 1.0, KO); komin(3.2, 6.9, 0.7, 0.7, ZL, HR + 0.4, KO); komin(6.1, 4.2, 0.9, 0.7, ZL + 1, HR + 1.1, KO); komin(8.4, 6.2, 1.1, 0.6, HR - 1, HR + 1.0, KO); komin(L - 1.2, 6.6, 0.7, 1.7, ZL - 0.3, ZL + 2.9, KO);
  for (const s of [8.0, 9.9]) { const t = 3.0, h = ZL + t * (HR - ZL) / 5.25 + 0.03; K.quad('X', G, [s - 0.35, t - 0.4, h - 0.23], [s + 0.35, t - 0.4, h - 0.23], [s + 0.35, t + 0.4, h + 0.25], [s - 0.35, t + 0.4, h + 0.25], '#5b6670'); }
  K.box(G, L - 0.2, L - 0.06, -0.16, -0.02, 0, E - 0.3, '#9c3a33'); K.box(G, 0.06, 0.2, -0.16, -0.02, 0, E - 0.3, '#9c3a33');
}
