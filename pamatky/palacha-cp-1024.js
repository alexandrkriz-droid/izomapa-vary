// Nábřeží Jana Palacha 1024 (v datech i č. p. 359): dlouhý řadový dům se dvěma úseky střechy, severní s jehlanovou věžičkou.
// Fotka průčelí není: střecha a hmota podle ortofota a laseru DMP 1G (zlom mansardy 21.4 m, hřeben 24 m), fasáda je ODHAD podle 1033.
export default function (M, K) {
  const ZED = '#e6bfb0', ZED2 = '#e4d3b2', STUK = '#f2ebe0', PARTER = '#d3a898', PARTER2 = '#d0b993', SOKL = '#a3917f', SKLO = '#47535f', KOV = '#3a3636', CERV = '#8f3a30';
  const STR = '#b24c40', STR2 = '#9c4138', DVUR = '#dccba2';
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
  const a = [691.43, 2089.24], b = [705.48, 2065.12], Z0 = uroven(zed(a, b)), { G, L } = zed(a, b, Z0);
  const E = 18.1, EP = 4.6, S = 12.0, D = 16.3, RADY = [[5.9, 8.2], [10.0, 12.2], [14.0, 16.2]];
  const P = [[0, 0], [L, 0], [L, D], [0, D]];
  // hmota: hlavní trakt, schodišťový rizalit a nízká dvorní přístavba (podle laseru 6 m)
  K.hranol(G, P, K.dno - Z0, 0.9, SOKL, { vicko: false });
  K.hranol(G, P, 0.9, E, DVUR, { vicko: STR2 });
  K.box(G, 19.6, 23.6, D, 18.2, K.dno - Z0, 20.6, DVUR, { top: STR2 });
  K.box(G, 4.2, 16.2, D, 25.0, K.dno - Z0, 6.1, '#b9ac94', { top: '#4b4d50' });
  K.okna(G, [L, D], [0, D], { pocet: 10, sirka: 1.0, rady: RADY.map(([x, y]) => [x + 0.8, y + 0.6]), sklo: SKLO, ram: null, parapet: false, vynech: [2] });
  // střecha dvou úseků s odskočeným hřebenem
  const pr = (t) => [[-0.35, E, STR], [0.75, 21.35, STR], [t - 1.8, 22.6, STR], [t, 24.05, STR2], [t + 2.6, 22.4, STR], [D, 21.8, STR]];
  strecha(G, pr(7.2), 0, S, E, { boky: [STUK, K.sv(STR2, 0.9)], zadni: DVUR });
  strecha(G, pr(8.3), S, L, E, { boky: [K.sv(STR2, 0.9), STUK], zadni: DVUR });
  // průčelí dvou úseků
  const celo = (s0, s1, zdi, dole, dv, je, balk) => {
    K.box(G, s0, s1, -0.06, 0, 0.9, EP, dole); K.box(G, s0, s1, -0.06, 0, EP, E - 0.4, zdi);
    const Q = G.sub(0, -0.06);
    K.pasy(Q, [s0, 0], [s1, 0], 0.9, EP - 0.3, 0.6, K.sv(dole, 0.92));
    K.box(Q, s0, s1, -0.22, 0, EP - 0.2, EP + 0.2, STUK);
    okna(Q, [...dvoj(dv, 0.6), ...je], [[1.5, 3.2]], { oblouk: 'pul', sirka: 0.95, pricle: CERV, parapet: false });
    okna(Q, dvoj(dv, 0.6), RADY, { sirka: 0.95 }); okna(Q, je, RADY);
    for (const h of [8.6, 12.6]) { nadokni(Q, dv, h, 2.7, 'troj', STUK); nadokni(Q, je, h, 1.7, 'seg', STUK); }
    for (const h of [9.3, 13.35]) K.box(Q, s0, s1, -0.1, 0, h, h + 0.25, STUK);
    K.pilastry(Q, [0, 0], [L, 0], [s0 + 0.35, s1 - 0.35, ...dv.flatMap((u) => [u - 1.75, u + 1.75])].filter((u) => u > s0 + 0.2 && u < s1 - 0.2), 0.45, 0.14, EP + 0.2, E - 0.9, STUK);
    hlavni(Q, s0, s1, E, STUK, CERV);
    for (const h of [5.05, 9.25]) balkon(Q, balk - 1.7, balk + 1.7, h, 1.1, STUK);
  };
  celo(0, S, ZED, PARTER, [6.0], [1.9, 3.35 + 0.1, 8.65, 10.2], 6.0);
  celo(S, L, ZED2, PARTER2, [14.6, 25.3], [17.6, 20.0, 22.4], 20.0);
  // vikýře; na severním úseku střední štít s jehlanovou věžičkou
  for (const u of [1.9, 10.2]) vikyr(G, u, 1.4, E + 0.05, 20.7, 'obl', STUK, STR2);
  K.box(G, 4.6, 7.4, 0.02, 3.2, E, 21.7, STUK, { top: STR2 });
  okna(G.sub(0, 0.02), dvoj([6.0], 0.55), [[E + 0.6, 20.7]], { sirka: 0.8, oblouk: 'pul', parapet: false });
  K.box(G, 4.45, 7.55, -0.15, 3.3, 21.6, 21.85, STUK);
  K.jehlan(G, 6.0, 1.6, 1.65 * Math.SQRT2, 0.1, 21.85, 25.2, 4, STR2); K.valec(G, 6.0, 1.6, 0.07, 25.1, 26.0, 5, KOV);
  for (const u of [14.6, 25.3]) vikyr(G, u, 2.2, E + 0.05, 20.9, 'troj', STUK, STR2, { oken: 2 });
  for (const u of [17.6, 20.0, 22.4]) vikyr(G, u, 1.3, E + 0.05, 20.7, 'obl', STUK, STR2);
  for (const [s, t] of [[S, 6.6], [S + 0.9, 7.6], [5, 8.4], [22, 9.6]]) K.box(G.sub(s, t), -0.35, 0.35, -0.5, 0.5, 21.8, 24.9, '#a86a58', { top: '#4e4a45' });
  for (const s of [15.5, 18, 24]) K.box(G, s, s + 0.8, 4.0, 5.1, 22.0, 22.62, '#6f7f8c');      // střešní okna
}
