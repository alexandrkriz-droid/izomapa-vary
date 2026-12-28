// Nábřeží Jana Palacha 1139: řadový činžovní dům mezi 1394 a 1101. Vpředu světlý plech se třemi tmavými štítovými vikýři, za ním hnědošedá střecha.
// Fotka není: střecha podle ortofota a laseru DMP 1G (vpředu 19.2 m, hřeben dopočtený ~21.6 m), fasáda je ODHAD podle sousedů.
export default function (M, K) {
  const ZED = '#ddcba4', STUK = '#efe7d6', PARTER = '#c2a983', SOKL = '#8f8477', SKLO = '#4a5661', KOV = '#3a3636';
  const PLECH = '#a9b4bb', HNEDA = '#80756e', TMAVA = '#5a595b';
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
  const a = [622.52, 2207.6], b = [629.94, 2194.79], Z0 = uroven(zed(a, b)), { G, L } = zed(a, b, Z0);
  const E = 16.6, EP = 4.3, RADY = [[5.4, 7.5], [9.3, 11.3], [13.0, 14.9]], OSY = [1.7, 4.55, 7.4, 10.25, 13.1];
  K.hranol(K.svet, pudorys, K.dno, 0.8 + Z0, SOKL, { vicko: false });
  K.hranol(K.svet, pudorys, 0.8 + Z0, EP + Z0, PARTER, { vicko: false });
  K.hranol(K.svet, pudorys, EP + Z0, E + Z0, ZED, { vicko: TMAVA });
  dvur(pudorys, [[1.5, 3.2], ...RADY], (e) => e.sv === 'SV' || e.sv === 'V');
  strecha(G, [[-0.35, E, PLECH], [0.6, 19.0, PLECH], [4.0, 19.6, HNEDA], [6.4, 21.6, TMAVA], [13.4, 18.8, TMAVA]], 0, L, E, { boky: [ZED, ZED], zadni: ZED });
  K.pasy(G, [0, 0], [L, 0], 0.8, EP - 0.3, 0.55, K.sv(PARTER, 0.9));
  K.box(G, 0, L, -0.22, 0, EP - 0.2, EP + 0.15, STUK);
  okna(G, OSY.filter((u) => u !== 7.4), [[1.4, 3.3]], { sirka: 1.25, parapet: false });
  K.dvere(G, [0, 0], [L, 0], 7.4, 1.5, 3.0, { barva: K.C.dvere, ram: STUK, ramS: 0.25 });
  okna(G, OSY, RADY); nadokni(G, OSY, 7.85, 1.8, 'troj', STUK); nadokni(G, OSY, 11.6, 1.7, '', STUK);
  for (const h of [8.7, 12.4]) K.box(G, 0, L, -0.1, 0, h, h + 0.22, STUK);
  K.pilastry(G, [0, 0], [L, 0], [0.3, L - 0.3], 0.5, 0.12, EP + 0.15, E - 0.9, STUK);
  for (const h of [4.75, 8.9]) balkon(G, 6.2, 8.6, h, 1.0, STUK);
  hlavni(G, 0, L, E, STUK, PLECH);
  for (const u of [5.3, 7.4, 9.5]) vikyr(G, u, 1.7, E + 0.05, 19.0, 'troj', STUK, TMAVA, { hl: 3.0 });
  for (const u of [1.9, 12.9]) vikyr(G, u, 1.5, E + 0.05, 18.7, 'pult', STUK, PLECH, { hl: 1.6, v: 0.3 });
  for (const [s, t] of [[0.6, 7.2], [10.5, 7.6]]) K.box(G.sub(s, t), -0.4, 0.4, -0.5, 0.5, 20, 22.8, '#8e5e4c', { top: '#4e4a45' });
  K.box(G, 4.5, 7.5, 9.6, 12.6, 18.5, 20.9, STUK, { top: TMAVA });                                    // dvorní nástavba se stříškou
  K.valba(G, 4.5, 7.5, 9.6, 12.6, 20.9, 1.1, HNEDA, { presah: 0.2 });
}
