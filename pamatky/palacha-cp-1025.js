// Nábřeží Jana Palacha 1025: řadový dům mezi 1024 a nárožím 1026, vpředu světle šedá plechová střecha, vzadu červená.
// Fotka průčelí není: střecha a vikýře podle ortofota a laseru DMP 1G (zlom 20.6 m, hřeben 23.1 m), fasáda je ODHAD podle 1026.
export default function (M, K) {
  const ZED = '#e9dcc0', STUK = '#f4eee4', PARTER = '#d8c49c', SOKL = '#a3917f', SKLO = '#47535f', KOV = '#3a3636', VIN = '#7c3b38';
  const SEDA = '#a3a8ab', SEDA2 = '#8b9195', CERV = '#b04a37', DVUR = '#dccba2';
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
  const a = [705.48, 2065.12], b = [712.92, 2052.09], Z0 = uroven(zed(a, b)), { G, L } = zed(a, b, Z0);
  const E = 17.8, EP = 4.5, RADY = [[5.7, 8.0], [9.8, 12.0], [13.7, 15.8]], OSY = [1.7, 4.6, 7.5, 10.4, 13.3];
  K.hranol(K.svet, pudorys, K.dno, 0.9 + Z0, SOKL, { vicko: false });
  K.hranol(K.svet, pudorys, 0.9 + Z0, E + Z0, DVUR, { vicko: CERV });
  dvur(pudorys, [[1.6, 3.4], ...RADY], (e) => e.sv === 'SV' || e.sv === 'V');
  strecha(G, [[-0.35, E, SEDA], [0.75, 20.5, SEDA], [4.6, 21.4, SEDA2], [6.3, 23.1, CERV], [9.0, 21.3, CERV], [12.6, 20.6, CERV]], 0, L, E, { boky: [STUK, STUK], zadni: DVUR });
  // průčelí: krajní osy v mělkých rizalitech, uprostřed balkony
  K.box(G, 0, L, -0.05, 0, 0.9, EP, PARTER); K.box(G, 0, L, -0.05, 0, EP, E - 0.4, ZED);
  for (const u of [1.7, 13.3]) K.box(G, u - 1.45, u + 1.45, -0.25, 0, 0.9, E - 0.4, '#ead2c4');
  const Q = G.sub(0, -0.05), Q2 = G.sub(0, -0.25), K1 = [1.7, 13.3], K2 = [4.6, 7.5, 10.4];
  K.pasy(Q, [0, 0], [L, 0], 0.9, EP - 0.3, 0.6, K.sv(PARTER, 0.92));
  K.box(G, 0, L, -0.4, 0, EP - 0.2, EP + 0.2, STUK);
  for (const [q, us] of [[Q, K2], [Q2, K1]]) {
    okna(q, us, [[1.5, 3.2]], { oblouk: 'pul', pricle: VIN, parapet: false }); okna(q, us, RADY, { sirka: us === K1 ? 1.3 : 1.05 });
    for (const h of [8.35, 12.35]) nadokni(q, us, h, us === K1 ? 2.1 : 1.7, us === K1 ? 'troj' : 'seg', STUK);
    for (const h of [5.05, 9.15]) for (const u of us) K.box(q, u - 0.8, u + 0.8, -0.12, 0, h, h + 0.5, STUK);
  }
  K.box(G, 0, L, -0.14, 0, 13.0, 13.25, STUK);
  for (const h of [4.95, 9.05]) balkon(Q, 3.6, 11.4, h, 1.1, STUK);
  hlavni(Q2, 0, L, E, STUK, SEDA2);
  for (const u of OSY) vikyr(G, u, K1.includes(u) ? 1.9 : 1.3, E + 0.05, 20.2, K1.includes(u) ? 'troj' : 'obl', STUK, SEDA2, { oken: K1.includes(u) ? 2 : 1 });
  for (const [s, t] of [[5.2, 9.4], [11.0, 8.8]]) K.box(G.sub(s, t), -0.35, 0.35, -0.45, 0.45, 20.8, 23.5, '#a86a58', { top: '#4e4a45' });
  K.box(G, 7.6, 8.3, 3.0, 4.0, 20.9, 21.45, '#6f7f8c');
}
