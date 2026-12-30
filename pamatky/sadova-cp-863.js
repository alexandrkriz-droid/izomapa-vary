// Sadová 863, poslední dům jižně od Slovanu, průčelí k V, jih volný. Dvě patra tmavě vínová s bílými šambránami a frontony, pod nimi
// bílé bosované přízemí, dole parter ve svahu, bílá římsa; antracitová plechová střecha: k V nízká mansarda s bílými vikýři, nad ní
// sedlo s valbou k jihu a trojicemi střešních oken. Podle fotky 060, ortofota a laseru; západní a jižní strana je odhad.
export default function (M, K) {
  // ---------- souřadnice a rámec: h = absolutní výška mapy (rámec má z = 0), s podél průčelí A -> B (vnějšek vpravo), t dovnitř ----------
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ramec = (a, b) => K.ramec(a[0] - OX, a[1] - OY, 0, Math.atan2(b[1] - a[1], b[0] - a[0]));
  const DNO = M.b - 1.5, SKLO = '#3b4552', SKLO2 = '#2c343e', BILA = '#f1ece1', ZAB = '#3a3d40', CIHLA = '#9a5a44';
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const naHrane = (G, A, B) => G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));
  // výška profilu střechy [[t, h], …] v místě t
  const hp = (pr, t) => { if (t <= pr[0][0]) return pr[0][1]; for (let i = 0; i + 1 < pr.length; i++) if (t <= pr[i + 1][0]) { const [a, x] = pr[i], [b, y] = pr[i + 1]; return x + (y - x) * (t - a) / (b - a || 1); } return pr[pr.length - 1][1]; };
  // vodorovný pás (římsa, kordon) po hraně A -> B
  const pas = (G, A, B, h, v, p, col, ext = 0) => K.box(naHrane(G, A, B), -ext, delka(A, B) + ext, -p, 0.02, h, h + v, col);
  // okna, která nejsou pod terénem mapy
  const okna = (G, A, B, poz, rady, o = {}) => {
    const H = naHrane(G, A, B);
    for (const r of rady) { const p = poz.filter((u) => K.vyskaF(H, u, -0.6) < r[0] + 0.15); if (p.length) K.okna(G, A, B, { pozice: p, pocet: p.length, sirka: 1.05, sklo: SKLO, ram: BILA, ramS: 0.13, parapet: true, ...o, rady: [r] }); }
  };
  const osy = (L, n, okr = 1.3) => Array.from({ length: n }, (_, i) => (n > 1 ? okr + i * (L - 2 * okr) / (n - 1) : L / 2));
  // balkon s kovovým zábradlím na hraně A -> B
  const balkon = (G, A, B, u0, u1, h, hl = 0.95, o = {}) => {
    const H = naHrane(G, A, B), z = o.zab || ZAB;
    K.box(H, u0, u1, -hl, 0, h - 0.2, h, o.deska || BILA, { dno: true });
    for (const u of [u0 + 0.35, u1 - 0.35]) K.box(H, u - 0.12, u + 0.12, -hl * 0.65, 0, h - 0.6, h - 0.2, o.deska || BILA);
    K.box(H, u0, u1, -hl, -hl + 0.06, h + 0.92, h + 1.0, z);
    for (const u of [u0, u1 - 0.06]) K.box(H, u, u + 0.06, -hl, 0, h + 0.92, h + 1.0, z);
    const n = Math.max(2, Math.round((u1 - u0) / 0.55));
    for (let i = 0; i <= n; i++) { const u = u0 + (u1 - u0 - 0.05) * i / n; K.box(H, u, u + 0.05, -hl, -hl + 0.05, h, h + 0.92, z); }
    for (const u of [u0, u1 - 0.05]) for (const k of [0.33, 0.66]) K.box(H, u, u + 0.05, -hl * k - 0.025, -hl * k + 0.025, h, h + 0.92, z);
  };
  // nadokenní římsa: 'troj' | 'seg' | rovná
  const fronton = (G, A, B, u, h, w, tvar) => {
    const p = tvar === 'troj' ? [[0, h], [w, h], [w / 2, h + 0.5]] : tvar === 'seg' ? [[0, h], [w, h], [w * 0.8, h + 0.3], [w / 2, h + 0.42], [w * 0.2, h + 0.3]] : [[0, h], [w, h], [w, h + 0.17], [0, h + 0.17]];
    const H = naHrane(G, A, B); K.profil(H, [u - w / 2, 0], [u + w / 2, 0], p, 0.2, BILA, { od: 0 });
  };
  const komin = (G, s, t, h0, h1, a = 0.45, b = 0.35, col = CIHLA) => { K.box(G, s - a, s + a, t - b, t + b, h0, h1, col); K.box(G, s - a - 0.08, s + a + 0.08, t - b - 0.08, t + b + 0.08, h1, h1 + 0.15, '#5a5650'); };
  // střešní okno ležící na profilu
  const stresni = (G, pr, s, t, w = 0.8, d = 1.2, col = '#a9bcc4') => { const q = (ds, dt, z) => [s + ds, t + dt, hp(pr, t + dt) + z]; K.quad('X', G, q(-w / 2 - 0.1, -d / 2 - 0.1, 0.07), q(w / 2 + 0.1, -d / 2 - 0.1, 0.07), q(w / 2 + 0.1, d / 2 + 0.1, 0.07), q(-w / 2 - 0.1, d / 2 + 0.1, 0.07), '#6d7276'); K.quad('X', G, q(-w / 2, -d / 2, 0.11), q(w / 2, -d / 2, 0.11), q(w / 2, d / 2, 0.11), q(-w / 2, d / 2, 0.11), col); };
  // vikýř s čelem k ulici (−t): 'sedlo' | 'pult' | 'seg'
  const vik = (G, s, w, t0, h, v, o = {}) => {
    const d = o.d ?? 3, a = s - w / 2, b = s + w / 2, z = o.zed || BILA, r = o.col || '#5b5f63', n = o.n || 1;
    K.box(G, a, b, t0, t0 + d, h, h + v, z);
    K.okna(G, [a, t0], [b, t0], { pozice: osy(w, n, w / (n + 1)), pocet: n, sirka: Math.min(1.0, w / n * 0.55), rady: [[h + 0.35, h + v - 0.25]], sklo: SKLO, ram: o.ram === undefined ? BILA : o.ram, ramS: 0.09, parapet: false });
    if (o.tvar === 'pult') K.quad('R', G, [a - 0.12, t0 - 0.25, h + v], [b + 0.12, t0 - 0.25, h + v], [b + 0.12, t0 + d, h + v + (o.sv ?? 0.4)], [a - 0.12, t0 + d, h + v + (o.sv ?? 0.4)], r);
    else if (o.tvar === 'seg') { const N = 6, q = (i) => [s - (w / 2 + 0.12) * Math.cos(Math.PI * i / N), h + v + Math.sin(Math.PI * i / N) * (o.sv ?? w * 0.35)]; for (let i = 0; i < N; i++) { const [u, x] = q(i), [u1, x1] = q(i + 1); K.quad('R', G, [u, t0 - 0.2, x], [u1, t0 - 0.2, x1], [u1, t0 + d, x1], [u, t0 + d, x], r); K.tri('X', G, [s, t0, h + v], [u1, t0, x1], [u, t0, x], z); } }
    else { const x = o.sv ?? w * 0.35; K.quad('R', G, [a - 0.15, t0 - 0.25, h + v], [s, t0 - 0.25, h + v + x], [s, t0 + d, h + v + x], [a - 0.15, t0 + d, h + v], r); K.quad('R', G, [s, t0 - 0.25, h + v + x], [b + 0.15, t0 - 0.25, h + v], [b + 0.15, t0 + d, h + v], [s, t0 + d, h + v + x], r); K.tri('X', G, [a, t0, h + v], [b, t0, h + v], [s, t0, h + v + x], z); }
  };

  // ===== dům
  const G = ramec([1095.39, 1224.56], [1096.18, 1234.3]), L = 9.8, E = 34.9, VIN = '#6e2f2f', SV = '#e9e3d6', DV = '#e4d9c4', ANT = '#454b52';
  const P = [[0, 0], [L, 0], [9.7, 14.0], [6.9, 14.0], [6.9, 15.2], [2.3, 15.2], [2.3, 14.0], [-0.3, 13.8]], F = [23.1, 27.0, 30.9];
  K.hranol(G, P, DNO, E, DV, { vicko: ANT, vickoBuf: 'R' });
  // průčelí
  const A = [0, 0], B = [L, 0], O = [1.5, 3.8, 6.1, 8.4];
  K.box(G, 0, L, -0.06, 0, DNO, F[1] - 0.3, SV); K.box(G, 0, L, -0.06, 0, F[1] - 0.3, E, VIN);
  K.pasy(G, [0, -0.06], [L, -0.06], F[0], F[1] - 0.4, 0.55, K.sv(SV, 0.86));
  okna(G, [0, -0.06], [L, -0.06], O, [[F[0] + 0.9, F[0] + 2.8]], { sklo: '#4a3a30', ram: null, parapet: false });
  okna(G, [0, -0.06], [L, -0.06], O, [[F[1] + 0.9, F[1] + 2.9], [F[2] + 0.8, F[2] + 2.7]], { sklo: '#4b3426', ramS: 0.22, pricle: '#7a5638' });
  for (const u of O) fronton(G, [0, -0.06], [L, -0.06], u, F[1] + 3.1, 1.7, 'troj');
  for (const f of [F[1] - 0.35, F[2] - 0.15]) pas(G, A, B, f, 0.25, 0.2, BILA);
  K.dvere(G, [0, -0.06], [L, -0.06], 8.0, 2.4, F[0] - 0.5, { h0: 19, barva: '#5d5148', ram: BILA, ramS: 0.12 });
  pas(G, A, B, E - 0.75, 0.3, 0.14, BILA); pas(G, A, B, E - 0.4, 0.4, 0.5, BILA);
  // předzahrádka se zídkou
  K.box(G, 0.2, L, -4.2, 0, DNO, F[0] - 0.9, '#a8a196', { top: '#7f9a5c' }); K.box(G, 0.1, 6.4, -4.35, -4.1, DNO, F[0] - 0.1, '#bab2a4');
  // střecha: mansardový pás k V, nad ním sedlo s valbou k jihu
  const T0 = 1.0, M1 = E + 2.0, q = [[T0, M1], [7.3, 39.8], [14.3, E + 0.1]], W = P[7][0];
  K.quad('R', G, [-0.25, -0.2, E], [L, -0.2, E], [L, T0, M1], [0.3, T0, M1], K.sv(ANT, 0.85)); K.tri('R', G, [-0.25, -0.2, E], [0.3, T0, M1], [-0.25, T0, E], ANT);
  const h0 = 5.4;                                                                                         // délka valby
  K.quad('R', G, [0.0, T0, M1], [L, T0, M1], [L, 7.3, 39.8], [h0, 7.3, 39.8], ANT);
  K.quad('R', G, [L, 14.2, E], [-0.5, 14.1, E], [h0, 7.3, 39.8], [L, 7.3, 39.8], K.sv(ANT, 1.12));
  K.tri('R', G, [-0.5, 14.1, E], [-0.25, -0.2, E], [h0, 7.3, 39.8], K.sv(ANT, 1.05)); K.tri('R', G, [-0.25, -0.2, E], [0.0, T0, M1], [h0, 7.3, 39.8], ANT);
  K.quad('X', G, [L, 0, E], [L, 7.3, E], [L, 7.3, 39.75], [L, T0, M1], DV); K.tri('X', G, [L, 7.3, E], [9.7, 14.0, E], [L, 7.3, 39.75], DV);
  K.sedlo(G, 2.3, 6.9, 10.6, 15.2, E, 1.6, K.sv(ANT, 1.05), { osa: 't', valba: [0, 1.6], presah: 0.25 });
  for (const s of [1.5, 3.8, 6.1, 8.4]) vik(G, s, 1.35, 0.05, E + 0.05, 1.75, { zed: '#efece3', col: '#5a6067', tvar: 'pult', d: 1.7, sv: 0.25 });
  for (const s of [6.6, 7.4, 8.2]) { stresni(G, q, s, 4.4, 0.55, 1.5, '#8fa3ac'); stresni(G, [[7.3, 39.8], [14.2, E]], s, 10.4, 0.55, 1.5, '#8fa3ac'); }
  komin(G, 9.2, 6.6, 39.0, 41.4, 0.35, 0.5, '#b7b2a8'); komin(G, 6.8, 7.4, 39.2, 41.0, 0.35, 0.35, '#b7b2a8');
  // jižní a západní strana (z mapy vidět)
  const J = [-0.3, 13.8], RD = [[F[0] + 0.9, F[0] + 2.6], [F[1] + 0.9, F[1] + 2.9], [F[2] + 0.8, F[2] + 2.7]];
  K.box(naHrane(G, J, A), 0, 13.8, -0.05, 0, DNO, F[0] + 0.1, '#b5ab9b');
  okna(G, J, A, [2.4, 6.9, 11.4], RD, { ramS: 0.18, pricle: BILA }); for (const u of [2.4, 6.9, 11.4]) fronton(G, J, A, u, F[1] + 3.1, 1.6, 'troj');
  for (const f of [F[1] - 0.3, F[2] - 0.1]) pas(G, J, A, f, 0.2, 0.12, BILA);
  for (let h = F[0] + 0.3; h < E - 1; h += 0.62) for (const u of [0.3, 13.5]) K.box(naHrane(G, J, A), u - 0.3, u + 0.3, -0.1, 0, h, h + 0.45, BILA);
  okna(G, [6.9, 15.2], [2.3, 15.2], [1.3, 3.3], RD, { ramS: 0.14, pricle: BILA }); okna(G, [9.7, 14.0], [6.9, 14.0], [1.4], RD, { ramS: 0.12 }); okna(G, [2.3, 14.0], J, [1.3], RD, { ramS: 0.12 });
  for (const [a, b] of [[J, A], [[9.7, 14.0], [6.9, 14.0]], [[6.9, 14.0], [6.9, 15.2]], [[6.9, 15.2], [2.3, 15.2]], [[2.3, 15.2], [2.3, 14.0]], [[2.3, 14.0], J]]) pas(G, a, b, E - 0.4, 0.4, 0.35, BILA);
  balkon(G, [6.9, 15.2], [2.3, 15.2], 0.4, 4.2, F[1] + 0.1);
}
