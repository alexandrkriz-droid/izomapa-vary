// Nábřeží Jana Palacha 1033 / Koptova 1034: růžové nároží s bílým štukem, červenou mansardou a břidlicovou věžičkou nad arkýřem.
// Podle fotek z Commons (061 čelně, 017 a 038 nároží), ortofota a laseru DMP 1G (zlom mansardy 21 m, hřeben 23 m nad chodníkem).
export default function (M, K) {
  const ZED = '#e2a596', STUK = '#f2e9e1', PARTER = '#d59581', SOKL = '#a88a7c', SKLO = '#47535f', KOV = '#3a3636', CERV = '#8f3a30';
  const STR = '#b04a3e', STR2 = '#a2433a', BRID = '#4c5058', DVUR = '#dccba2';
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
  const A = [683.92, 2101.93], N = [684.6, 2104.55];
  let R = zed(A, [691.43, 2089.24]), KO = zed([707.5, 2118.04], N), S = zed(N, A);
  const Z0 = Math.min(uroven(R), uroven(S));
  R = zed(A, [691.43, 2089.24], Z0); KO = zed([707.5, 2118.04], N, Z0); S = zed(N, A, Z0);
  const E = 18.1, EP = 4.6, RADY = [[5.9, 8.2], [10.0, 12.2], [14.0, 16.2]];
  // hmota
  K.hranol(K.svet, pudorys, K.dno, 0.9 + Z0, SOKL, { vicko: false });
  K.hranol(K.svet, pudorys, 0.9 + Z0, EP + Z0, PARTER, { vicko: false });
  K.hranol(K.svet, pudorys, EP + Z0, E + Z0, ZED, { vicko: STR2 });
  dvur(pudorys, [[1.6, 3.4], ...RADY], (e) => e.sv === 'JV' || e.sv === 'J' || e.sv === 'V');
  // střecha: dvě křídla sražená na úhlopříčce nároží
  const PR = [[-0.35, E, STR], [0.75, 20.95, STR], [5.0, 21.9, STR], [6.5, 23.0, STR2], [8.3, 21.7, STR], [13.2, 21.0, STR]];
  const n = R.G.st(...w(...N)), sR = n[0], a = KO.G.st(...w(...A)), sK = KO.G.st(...R.G.xy(sR, 0))[0];      // roh bez zkosení v obou rámcích
  strecha(R.G, PR, (t) => Math.max(sR + t, n[0] / n[1] * t), R.L, E, { n: 5, boky: [null, K.sv(STUK, 0.95)], zadni: DVUR });
  strecha(KO.G, PR, 0, (t) => Math.min(sK - t, KO.L + (a[0] - KO.L) / a[1] * t), E, { n: 5, boky: [K.sv(STUK, 0.95), null], zadni: DVUR });
  // průčelí k nábřeží a do Koptovy
  const celo = (G, L, dv, je, pil) => {
    K.pasy(G, [0, 0], [L, 0], 0.9, EP - 0.3, 0.6, K.sv(PARTER, 0.92));
    K.box(G, 0, L, -0.22, 0, EP - 0.2, EP + 0.2, STUK);
    okna(G, dvoj(dv, 0.6), [[1.5, 3.2]], { oblouk: 'pul', sirka: 0.95, ram: STUK, pricle: CERV, parapet: false });
    okna(G, je, [[1.5, 3.2]], { oblouk: 'pul', sirka: 1.0, pricle: CERV, parapet: false });
    okna(G, dvoj(dv, 0.6), RADY, { sirka: 0.95 }); okna(G, je, RADY);
    for (const h of [5.35, 9.4]) for (const [q, s] of [[dv, 2.7], [je, 1.7]]) for (const u of q) K.box(G, u - s / 2, u + s / 2, -0.12, 0, h - 0.35, h + 0.35, STUK);
    for (const h of [8.6, 12.6]) { nadokni(G, dv, h, 2.8, 'troj', STUK); nadokni(G, je, h, 1.8, 'seg', STUK); }
    K.box(G, 0, L, -0.08, 0, 15.6, 15.85, STUK);
    K.pilastry(G, [0, 0], [L, 0], pil, 0.6, 0.16, EP + 0.2, E - 0.9, STUK);
    hlavni(G, 0, L, E, STUK, CERV);
  };
  celo(R.G, R.L, [2.2, 12.3], [5.8, 8.7], [0.35, 4.1, 10.4, 14.3]);
  const k = (u) => KO.L - u;
  celo(KO.G, KO.L, [k(1.9), k(13.0), k(23.6)], [k(5.4), k(8.4), k(16.6), k(19.8)], [k(3.6), k(10.9), k(14.9), k(26.2)]);
  for (const u of [2.2, 12.3]) vikyr(R.G, u, 2.2, E + 0.05, 20.7, 'troj', STUK, STR2, { oken: 2 });
  for (const u of [5.8, 8.7]) vikyr(R.G, u, 1.3, E + 0.05, 20.6, 'obl', STUK, STR2, { v: 0.4 });
  for (const u of [1.9]) vikyr(KO.G, k(u), 2.2, E + 0.05, 20.7, 'troj', STUK, STR2, { oken: 2 });
  for (const u of [13.0, 23.6]) vikyr(KO.G, k(u), 2.3, E + 0.05, 20.5, 'obl', STUK, STR2, { oken: 2, v: 1.0 });
  for (const u of [5.4, 8.4, 16.6, 19.8]) vikyr(KO.G, k(u), 1.3, E + 0.05, 20.6, 'obl', STUK, STR2, { v: 0.4 });
  balkon(R.G, 0.7, 5.0, EP + 0.45, 1.1, STUK);
  // nárožní arkýř na konzolách a břidlicová věžička
  const H = S.G, L = S.L, m = L / 2;
  const AR = [[-0.5, 0.5], [0.45, -0.75], [L - 0.45, -0.75], [L + 0.5, 0.5], [L + 0.2, 1.6], [-0.2, 1.6]];
  K.hranol(H, AR, EP + 0.2, E, ZED, { vicko: STR });
  for (const [z, d] of [[EP - 0.1, 0.05], [EP - 0.5, -0.3], [EP - 0.9, -0.65]]) K.hranol(H, K.odsad(AR, d), z, z + 0.42, STUK);
  for (const z of [5.2, 9.2, 13.3, E - 0.4]) K.rimsa(H, AR, z, z > 17 ? 0.4 : 0.25, z > 17 ? 0.5 : 0.14, STUK);
  K.okna(H, AR[1], AR[2], { pocet: 1, sirka: 1.0, rady: RADY, sklo: SKLO, ram: STUK, pricle: '#f4f1ea' });
  for (const [a, b] of [[0, 1], [2, 3]]) K.okna(H, AR[a], AR[b], { pocet: 1, sirka: 0.55, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.12 });
  okna(H, [m], [[1.5, 3.4]], { pricle: CERV });
  const V = H.sub(m, 0.75), pl = (r) => [[-r, -r], [r, -r], [r, r], [-r, r]];
  K.hranol(V, pl(1.62), E, 19.0, STUK); K.rimsa(V, pl(1.62), 18.95, 0.16, 0.15, CERV);
  const v0 = 1.6, v1 = 0.62, h0 = 19.1, h1 = 22.9, r = Math.SQRT2;
  K.jehlan(V, 0, 0, v0 * r, v1 * r, h0, h1, 4, BRID);
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) K.tram(V, [a * v0, b * v0, h0], [a * v1, b * v1, h1], 0.24, 0.24, CERV);
  K.jehlan(V, 0, 0, 0.62 * r, 1.0 * r, h1, h1 + 0.4, 4, CERV, { vicko: true });
  K.valec(V, 0, 0, 0.16, h1 + 0.4, h1 + 1.5, 6, CERV); K.koule(V, 0, 0, h1 + 1.4, 0.2, CERV);
  // komíny
  for (const [s, t] of [[7.2, 7.3], [13.6, 6.6]]) K.box(R.G.sub(s, t), -0.35, 0.35, -0.5, 0.5, 21.6, 24.0, '#a86a58', { top: '#4e4a45' });
  K.box(KO.G.sub(12, 7.4), -0.35, 0.35, -0.5, 0.5, 21.6, 24.0, '#a86a58', { top: '#4e4a45' });
}
