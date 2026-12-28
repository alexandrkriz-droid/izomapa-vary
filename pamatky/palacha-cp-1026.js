// Nábřeží Jana Palacha 1026: klínové nároží k Vítězné, růžové s bílým štukem a krémovými bosovanými rizality, tmavě šedá mansarda.
// Podle Panoramaxu 01 a 02 (čelo a strana do Vítězné), fotky 158 (střecha a štíty), ortofota (dnes šedá) a laseru DMP 1G
// (zlom 20.5 m, hřeben 22.9 m). Strana k nábřeží je ODHAD zrcadlově podle Vítězné.
export default function (M, K) {
  const ZED = '#e4b9b0', KREM = '#e6d29c', STUK = '#f2ece2', PARTER = '#e0cd9a', SOKL = '#dfb45c', SKLO = '#47535f', KOV = '#4a3a38', VIN = '#7a3434';
  const STR = '#5b6168', STR2 = '#50565d', DVUR = '#dccba2';
  // ---- společné pomůcky (rámec zdi: s podél zdi zleva doprava při pohledu z ulice, t dovnitř domu, h nad chodníkem) ----
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const zed = (a, b, z = 0) => { const A = w(...a), B = w(...b), an = Math.atan2(B[1] - A[1], B[0] - A[0]); return { G: K.svet.sub(A[0], A[1], an, z), L: Math.hypot(B[0] - A[0], B[1] - A[1]) }; };
  const uroven = (Z) => { let m = 0; for (const k of [0.1, 0.5, 0.9]) m = Math.min(m, K.vyskaF(Z.G, Z.L * k, -1.5)); return m; };   // chodník před průčelím vůči M.g
  // střecha z příčného profilu [[t, h, barva dalšího pásu]…] mezi s = sa(t) a sb(t); boky a zadní zeď od výšky h0
  const strecha = (G, prof, sa, sb, h0, o = {}) => {
    const f = (q, t) => (typeof q === 'function' ? q(t) : q), n = o.n || 1;
    for (let i = 0; i + 1 < prof.length; i++) for (let k = 0; k < n; k++) {
      const [t0, z0, col] = prof[i], [t1, z1] = prof[i + 1], m = (q) => [t0 + (t1 - t0) * q / n, z0 + (z1 - z0) * q / n];
      const [a, ha] = m(k), [b, hb] = m(k + 1), A0 = f(sa, a), A1 = f(sb, a), B0 = f(sa, b), B1 = f(sb, b);
      K.quad('R', G, [A0, a, ha], [A1, a, ha], [B1, b, hb], [B0, b, hb], col, o.tasky ? [1, G.P(0, 0, 24)[1], G.P(0, 0, 17)[1], 0] : undefined);
      (o.boky || []).forEach((bc, j) => { if (bc && a >= -0.01) { const s0 = j ? A1 : A0, s1 = j ? B1 : B0; K.quad('X', G, [s0, a, h0], [s1, b, h0], [s1, b, hb], [s0, a, ha], bc); } });
    }
    const [tz, hz] = prof[prof.length - 1];
    if (o.zadni) K.quad('X', G, [f(sa, tz), tz, h0], [f(sb, tz), tz, h0], [f(sb, tz), tz, hz], [f(sa, tz), tz, hz], o.zadni);
  };
  const okna = (G, us, rady, o = {}) => K.okna(G, [0, 0], [100, 0], { pozice: us, pocet: us.length, rady, sirka: 1.1, sklo: SKLO, ram: STUK, ramS: 0.16, pricle: '#f4f1ea', ...o });
  const dvoj = (us, d = 0.62) => us.flatMap((u) => [u - d, u + d]);
  // nadokenní římsa: 'troj' štítek, 'seg' oblouček, jinak rovná
  const nadokni = (G, us, h, sir, typ, col) => { for (const u of us) {
    K.box(G, u - sir / 2, u + sir / 2, -0.3, 0, h, h + 0.16, col);
    if (typ === 'troj') K.profil(G, [u - sir / 2, 0], [u + sir / 2, 0], [[0, h + 0.16], [sir, h + 0.16], [sir / 2, h + 0.75]], 0.24, col);
    if (typ === 'seg') K.profil(G, [u - sir / 2, 0], [u + sir / 2, 0], [[0, h + 0.16], [sir, h + 0.16], [sir * 0.72, h + 0.45], [sir * 0.28, h + 0.45]], 0.24, col);
  } };
  // hlavní římsa na konzolách s okapem
  const hlavni = (G, s0, s1, h, col, okap) => {
    K.box(G, s0, s1, -0.12, 0, h - 0.95, h - 0.45, col);
    K.box(G, s0, s1, -0.6, 0, h - 0.4, h - 0.08, col); K.box(G, s0, s1, -0.7, 0.1, h - 0.08, h + 0.04, okap);
    for (let u = s0 + 0.35; u < s1; u += 0.95) K.box(G, u - 0.13, u + 0.13, -0.45, 0, h - 0.8, h - 0.4, K.sv(col, 0.93));
  };
  // vikýř v mansardě: čelo v t = t0; typ 'troj' štítek, 'obl' oblouk, 'pult' plochá stříška
  const vikyr = (G, u, sir, h0, h1, typ, col, str, o = {}) => {
    const t0 = o.t ?? 0.12, hl = o.hl ?? 1.9, V = G.sub(u, t0), r = sir / 2, n = o.oken ?? 1;
    K.box(V, -r, r, 0, hl, h0, h1, col, { top: str });
    K.okna(V, [-r, 0], [r, 0], { pozice: n === 2 ? [r - 0.45, r + 0.45] : [r], pocet: n, sirka: o.w ?? (n === 2 ? 0.7 : Math.min(0.85, sir * 0.6)), rady: [[h0 + 0.45, h1 - 0.25]], sklo: SKLO, ram: STUK, ramS: 0.08, parapet: false, sviti: 0.3 });
    if (typ === 'troj') { K.sedlo(V, -r, r, 0, hl + 1.2, h1, sir * 0.32, str, { osa: 't', presah: 0.16, stit: col, tasky: false }); }
    if (typ === 'obl') {
      const v = o.v ?? 0.55, p = []; for (let i = 0; i <= 6; i++) { const a = Math.PI * i / 6; p.push([r + Math.cos(a) * (r + 0.1), h1 + Math.sin(a) * v]); }
      K.profil(V, [-r, 0], [r, 0], p, 0.25, col, { od: -0.1 });
      for (let i = 0; i < 6; i++) K.quad('R', V, [p[i][0] - r, 0.05, p[i][1]], [p[i + 1][0] - r, 0.05, p[i + 1][1]], [p[i + 1][0] - r, hl + 0.8, p[i + 1][1]], [p[i][0] - r, hl + 0.8, p[i][1]], str);
    }
    if (typ === 'pult') K.quad('R', V, [-r - 0.12, -0.2, h1], [r + 0.12, -0.2, h1], [r + 0.12, hl, h1 + (o.v ?? 0.4)], [-r - 0.12, hl, h1 + (o.v ?? 0.4)], str);
  };
  const balkon = (G, s0, s1, h, d, col) => {
    K.box(G, s0, s1, -d, 0, h - 0.22, h, col, { dno: true });
    for (let u = s0 + 0.35; u < s1; u += Math.max(1.4, (s1 - s0 - 0.7) / 3 - 0.01)) K.box(G, u - 0.15, u + 0.15, -d * 0.75, 0, h - 0.75, h - 0.22, col);
    K.balustrada(G, [s0, -d + 0.06], [s1, -d + 0.06], h, 1.0, KOV, { krok: 0.3, sokl: false });
    for (const s of [s0 + 0.05, s1 - 0.05]) { K.box(G, s - 0.05, s + 0.05, -d, 0, h + 0.88, h + 1.0, KOV); K.box(G, s - 0.05, s + 0.05, -d * 0.5 - 0.05, -d * 0.5 + 0.05, h, h + 0.9, KOV); }
  };
  // dvorní zdi: prostá okna na hranách půdorysu, které vyhoví podmínce
  const dvur = (P, rady, kde) => { for (const e of K.hrany(K.svet, P)) { if (e.L < 2.4 || !kde(e)) continue; const n = Math.max(1, Math.round(e.L / 2.7));
    K.okna(K.svet, e.A, e.B, { pozice: Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n), pocet: n, rady: rady.map(([a, b]) => [a + Z0, b + Z0]), sirka: 1.0, sklo: SKLO, ram: null, parapet: false }); } };
  const pudorys = K.ccw(M.budovy[0].p);
  const wr = [[712.99, 2051.95], [722.25, 2035.62]], wv = [[730.4, 2036.68], [738.74, 2053.58]], wc = [[723.38, 2035.17], [729.65, 2036.03]];
  const Z0 = Math.min(uroven(zed(...wr)), uroven(zed(...wv)), uroven(zed(...wc)));
  const N = zed(...wr, Z0), V = zed(...wv, Z0), C = zed(...wc, Z0);
  const E = 17.8, EP = 4.5, RADY = [[5.6, 8.0], [9.8, 12.0], [13.7, 15.7]];
  K.hranol(K.svet, pudorys, K.dno, 1.0 + Z0, SOKL, { vicko: false });
  K.hranol(K.svet, pudorys, 1.0 + Z0, EP + Z0, PARTER, { vicko: false });
  K.hranol(K.svet, pudorys, EP + Z0, E + Z0, ZED, { vicko: STR2 });
  dvur(pudorys, [[1.6, 3.4], ...RADY], (e) => e.sv === 'S' || e.sv === 'SZ');
  // střecha: dvě křídla sražená na ose klínu, vpředu uříznutá čelem
  const PR = [[-0.35, E, STR], [0.75, 20.5, STR], [3.6, 21.0, STR], [6.0, 22.9, STR2], [8.6, 20.9, STR], [12.2, 20.3, STR]];
  const mez = (G, H, LH, z) => (t) => {                                    // průsečík čáry t s osou klínu / s čelem
    const [ax, ay] = H.xy(0, t), [bx, by] = H.xy(LH, t), p = G.st(ax, ay), q = G.st(bx, by);
    const s1 = p[0] + (q[0] - p[0]) * (t - p[1]) / (q[1] - p[1]);
    const u = G.st(...C.G.xy(0, 0.3)), v = G.st(...C.G.xy(C.L, 0.3)), s2 = u[0] + (v[0] - u[0]) * (t - u[1]) / (v[1] - u[1]);
    return z > 0 ? Math.min(s1, s2) : Math.max(s1, s2);
  };
  strecha(N.G, PR, 0, mez(N.G, V.G, V.L, 1), E, { n: 6, boky: [STUK, null] });
  strecha(V.G, PR, mez(V.G, N.G, N.L, -1), V.L, E, { n: 6, boky: [null, STUK] });
  K.quad('X', N.G, [0, 12.2, E], [6, 12.2, E], [6, 12.2, 20.3], [0, 12.2, 20.3], DVUR);
  // boční průčelí: arkýř / 4 osy s balkony / arkýř
  const bok = (G, L, ark, osy) => {
    K.pasy(G, [0, 0], [L, 0], 1.0, EP - 0.3, 0.55, K.sv(PARTER, 0.9));
    K.box(G, 0, L, -0.2, 0, EP - 0.2, EP + 0.2, STUK);
    okna(G, osy, [[1.5, 3.2]], { oblouk: 'pul', pricle: VIN, parapet: false }); okna(G, osy, RADY, { sirka: 1.0 });
    okna(G, ark, [[1.6, 3.7]], { sirka: 1.9, pricle: VIN, parapet: false });
    for (const h of [8.3, 12.3]) nadokni(G, osy, h, 1.6, '', STUK);
    K.box(G, 0, L, -0.12, 0, 13.0, 13.25, STUK);
    const o0 = osy[0] - 0.9, o1 = osy[osy.length - 1] + 0.9;
    for (const h of [4.95, 9.05]) balkon(G, o0, o1, h, 1.15, STUK);
    for (const u of ark) {
      K.box(G, u - 1.75, u + 1.75, -0.1, 0, EP + 0.2, E - 0.4, KREM);
      const AR = [[u - 1.35, 0], [u - 1.0, -0.85], [u + 1.0, -0.85], [u + 1.35, 0]];
      K.hranol(G, AR, EP + 0.3, 13.0, KREM, { vicko: STUK });
      K.hranol(G, K.odsad(AR, 0.12), EP - 0.1, EP + 0.35, STUK); K.hranol(G, K.odsad(AR, -0.35), EP - 0.55, EP - 0.1, STUK);
      for (const h of [5.2, 9.0, 12.8]) K.rimsa(G, AR, h, 0.25, 0.14, STUK);
      K.okna(G, AR[1], AR[2], { pocet: 1, sirka: 1.15, rady: RADY.slice(0, 2), sklo: SKLO, ram: STUK, ramS: 0.25, pricle: '#f4f1ea' });
      const X = G.sub(0, -0.85); nadokni(X, [u], 8.3, 1.9, 'troj', STUK); nadokni(X, [u], 12.2, 1.7, 'seg', STUK);
      K.balustrada(G, [u - 1.05, -0.8], [u + 1.05, -0.8], 13.05, 0.9, KOV, { krok: 0.3, sokl: false });
      okna(G.sub(0, -0.1), dvoj([u], 0.5), [[13.7, 15.4]], { sirka: 0.72, oblouk: 'pul', parapet: false });
    }
    hlavni(G, 0, L, E, STUK, STR2);
    for (const u of osy) vikyr(G, u, 1.3, E + 0.05, 20.0, 'obl', STUK, STR2);
    for (const u of ark) {                                                 // štítek s nástavcem nad arkýřem
      vikyr(G, u, 1.9, E + 0.05, 20.3, 'troj', STUK, STR2, { w: 0.7 });
      K.box(G, u - 1.3, u + 1.3, -0.3, 0.3, E, 18.75, STUK); K.box(G, u - 0.42, u + 0.42, 0, 0.35, 20.6, 21.7, STUK);
    }
  };
  bok(V.G, V.L, [3.1, 16.6], [6.6, 8.75, 10.9, 13.05]);
  bok(N.G, N.L, [2.1, 15.6], [5.6, 7.75, 9.9, 12.05]);
  // čelo k jihu: mělký arkýř se dvěma osami, medailon, fronton, nahoře pavilon se stanovou střechou
  const G = C.G, L = C.L, m = L / 2;
  K.pasy(G, [0, 0], [L, 0], 1.0, EP - 0.3, 0.55, K.sv(PARTER, 0.9));
  okna(G, [m - 1.6, m + 1.6], [[1.5, 3.3]], { oblouk: 'pul', sirka: 1.25, pricle: VIN, parapet: false });
  K.box(G, -0.3, L + 0.3, -0.05, 0, EP, E - 0.4, KREM);
  K.box(G, m - 2.7, m + 2.7, -0.65, 0, EP + 0.2, 13.0, ZED, { top: STUK });
  K.box(G, m - 2.85, m + 2.85, -0.8, 0, EP - 0.1, EP + 0.35, STUK, { dno: true });
  for (const u of [-2.2, 0, 2.2]) K.box(G, m + u - 0.2, m + u + 0.2, -0.6, 0, EP - 0.8, EP - 0.1, STUK);
  const X = G.sub(0, -0.65), OSY = [m - 1.6, m + 1.6];
  okna(X, OSY, RADY.slice(0, 2), { sirka: 1.2, ramS: 0.25 });
  K.pilastry(X, [0, 0], [L, 0], [m - 2.5, m - 0.65, m + 0.65, m + 2.5], 0.3, 0.12, EP + 0.4, 12.9, STUK);
  for (const h of [6.8, 10.9]) K.profil(X, [m - 0.42, 0], [m + 0.42, 0], Array.from({ length: 10 }, (_, i) => [0.42 + Math.cos(i / 5 * Math.PI) * 0.4, h + Math.sin(i / 5 * Math.PI) * 1.0]), 0.08, STUK);
  for (const h of [8.5, 12.7]) K.box(G, m - 2.85, m + 2.85, -0.85, 0, h, h + 0.35, STUK);
  K.profil(X, [m - 1.2, 0], [m + 1.2, 0], [[0, 8.85], [2.4, 8.85], [1.2, 9.6]], 0.2, STUK);
  K.balustrada(G, [m - 2.7, -0.6], [m + 2.7, -0.6], 13.0, 0.8, STUK, { krok: 0.4 });
  okna(G.sub(0, -0.05), OSY, [RADY[2]], { sirka: 1.15 });
  hlavni(G, -0.3, L + 0.3, E, STUK, STR2);
  K.box(G, 0.1, L - 0.1, 0.05, 5.6, E, 20.3, STUK, { top: STR2 });
  K.profil(G, [m - 1.9, 0], [m + 1.9, 0], Array.from({ length: 9 }, (_, i) => [1.9 + Math.cos(i / 8 * Math.PI) * 1.9, E + Math.sin(i / 8 * Math.PI) * 1.2]), 0.35, STUK, { od: -0.05 });
  okna(G.sub(0, 0.05), [m - 2.2, m + 2.2], [[E + 0.9, E + 2.0]], { sirka: 0.75, parapet: false });
  K.rimsa(G, [[0.1, 0.05], [L - 0.1, 0.05], [L - 0.1, 5.6], [0.1, 5.6]], 20.05, 0.3, 0.3, STUK);
  const Z = [[-0.15, -0.2], [L + 0.15, -0.2], [L + 0.15, 5.8], [-0.15, 5.8]], I = [[1.0, 0.75], [L - 1.0, 0.75], [L - 1.0, 4.8], [1.0, 4.8]], T = [[2.2, 1.9], [L - 2.2, 1.9], [L - 2.2, 3.6], [2.2, 3.6]];
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', G, [...Z[i], 20.35], [...Z[j], 20.35], [...I[j], 22.4], [...I[i], 22.4], STR2); K.quad('R', G, [...I[i], 22.4], [...I[j], 22.4], [...T[j], 23.7], [...T[i], 23.7], STR); }
  K.hranol(G, T, 23.7, 24.0, STR2); K.balustrada(G, [2.2, 1.9], [L - 2.2, 1.9], 24.0, 0.45, STR2, { krok: 0.5, sokl: false });
  for (const [Q, s, t] of [[N.G, 3.5, 6.5], [N.G, 9.5, 8.6], [V.G, 15, 6.5]]) K.box(Q.sub(s, t), -0.35, 0.35, -0.45, 0.45, 20.8, 23.9, '#a86a58', { top: '#4e4a45' });
}
