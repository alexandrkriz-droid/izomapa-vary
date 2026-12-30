// Sadová 836, dům jižně od hotelu Slovan, průčelí k V do náměstíčka. Krémová omítka s bílými bosovanými pruhy, ve střední ose
// v každém patře dvojice francouzských oken s balkonem, k ulici strmá červenohnědá tašková mansarda s velkým krémovým vikýřem,
// nahoře mírné sedlo z tmavého plechu se střešními okny, i na západě oranžový pás mansardy. Podle fotky 060 a ortofota;
// zadní (západní) strana je odhad.
export default function (M, K) {
  // ---------- souřadnice a rámec: h = absolutní výška mapy (rámec má z = 0), s podél průčelí A -> B (vnějšek vpravo), t dovnitř ----------
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ramec = (a, b) => K.ramec(a[0] - OX, a[1] - OY, 0, Math.atan2(b[1] - a[1], b[0] - a[0]));
  const DNO = M.b - 1.5, SKLO = '#3b4552', SKLO2 = '#2c343e', BILA = '#f1ece1', ZAB = '#3a3d40', CIHLA = '#9a5a44';
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const naHrane = (G, A, B) => G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));
  // výška profilu střechy [[t, h], …] v místě t
  const hp = (pr, t) => { if (t <= pr[0][0]) return pr[0][1]; for (let i = 0; i + 1 < pr.length; i++) if (t <= pr[i + 1][0]) { const [a, x] = pr[i], [b, y] = pr[i + 1]; return x + (y - x) * (t - a) / (b - a || 1); } return pr[pr.length - 1][1]; };
  // střecha nad libovolným půdorysem podle profilu napříč domem (pásy mezi lomy, barvy po pásech)
  const strecha = (G, P, pr, col, tasky = false) => {
    const T = [...new Set([...P.map((p) => p[1]), ...pr.map((p) => p[0])].map((x) => +x.toFixed(3)))].sort((a, b) => a - b);
    const top = Math.max(...pr.map((p) => p[1])), low = Math.min(...pr.map((p) => p[1]));
    for (let k = 0; k + 1 < T.length; k++) {
      const a = T[k], b = T[k + 1], m = (a + b) / 2, X = []; if (b - a < 0.005) continue;
      for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; if ((p[1] - m) * (q[1] - m) < 0) { const f = (t) => p[0] + (q[0] - p[0]) * (t - p[1]) / (q[1] - p[1]); X.push([f(m), f(a), f(b)]); } }
      X.sort((x, y) => x[0] - y[0]);
      let c = 0; while (c + 2 < pr.length && m > pr[c + 1][0]) c++;
      const C = Array.isArray(col) ? col[Math.min(c, col.length - 1)] : col, ha = hp(pr, a), hb = hp(pr, b);
      for (let j = 0; j + 1 < X.length; j += 2) K.quad('R', G, [X[j][1], a, ha], [X[j + 1][1], a, ha], [X[j + 1][2], b, hb], [X[j][2], b, hb], C, tasky ? [1, G.P(0, 0, top)[1], G.P(0, 0, low)[1], 0] : undefined);
    }
  };
  // obvodové zdi od h0 až pod profil střechy (štíty vyjdou samy), barva podle hrany
  const zdi = (G, P, h0, hf, lomy, col) => {
    for (let i = 0; i < P.length; i++) {
      const A = P[i], B = P[(i + 1) % P.length], L = delka(A, B); if (L < 0.02) continue;
      const n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L], C = typeof col === 'function' ? col(n, A, B) : col, U = [0, 1];
      for (const t of lomy) { const u = (t - A[1]) / (B[1] - A[1] || 1e-9); if (u > 0.001 && u < 0.999) U.push(u); }
      U.sort((a, b) => a - b);
      for (let k = 0; k + 1 < U.length; k++) { const p = [A[0] + (B[0] - A[0]) * U[k], A[1] + (B[1] - A[1]) * U[k]], q = [A[0] + (B[0] - A[0]) * U[k + 1], A[1] + (B[1] - A[1]) * U[k + 1]]; K.quad('X', G, [...p, h0], [...q, h0], [...q, hf(q)], [...p, hf(p)], C); }
    }
  };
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
  const G = ramec([1096.18, 1234.3], [1096.71, 1245.14]), L = 10.85, E = 35.2, ZED = '#ece0c6', TAS = '#96503c';
  const P = [[0, 0], [L, 0], [11.2, 13.7], [0.35, 14.0]], F = [23.4, 27.3, 31.1];
  const pr = [[0, E], [1.5, 38.2], [7.1, 39.1], [12.6, 38.1], [14.0, E]], PLE = '#53585c';
  zdi(G, P, DNO, ([, t]) => hp(pr, t), pr.map((p) => p[0]), ZED);
  strecha(G, P, pr, [TAS, PLE, K.sv(PLE, 1.08), '#b0603f']);
  // průčelí
  const A = [0, 0], B = [L, 0], m = L / 2;
  for (const u of [0.35, 3.1, 7.75, L - 0.35]) for (let h = 20.2; h < E - 1; h += 0.62) K.box(G, u - 0.3, u + 0.3, -0.1, 0, h, h + 0.45, BILA);
  okna(G, A, B, [1.75, L - 1.75], F.map((f) => [f + 0.9, f + 2.9]), { pricle: BILA });
  okna(G, A, B, [m - 1.0, m + 1.0], F.map((f) => [f + 0.15, f + 2.9]), { pricle: BILA, parapet: false });
  K.okna(G, A, B, { pozice: [2.0, m, L - 2.0], pocet: 3, sirka: 2.0, rady: [[20.0, 22.4]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.8 });
  for (const f of F) { balkon(G, A, B, m - 2.1, m + 2.1, f, 1.1, { deska: '#7a5a45' }); pas(G, A, B, f - 0.25, 0.2, 0.1, BILA); }
  pas(G, A, B, E - 0.45, 0.45, 0.5, BILA);
  // velký vikýř s balkonem a malé vikýřky
  vik(G, m, 3.4, 0.1, E, 2.9, { zed: '#efe5cd', col: '#a2553d', n: 2, d: 4.2, sv: 1.1 }); balkon(G, [0, 0.1], [L, 0.1], m - 1.9, m + 1.9, E + 0.05, 1.0, { deska: '#7a5a45' });
  for (const s of [1.7, L - 1.7]) vik(G, s, 1.2, 0.35, E + 0.5, 1.4, { zed: '#efe5cd', col: '#a2553d', d: 1.6, sv: 0.5 });
  // tmavá pergola restaurace
  for (const t of [-1.6, -4.6]) for (const s of [0.6, 4.0, 7.4, 10.4]) K.box(G, s - 0.08, s + 0.08, t - 0.08, t + 0.08, 18.2, 22.6, '#33302e');
  for (let s = 0.4; s < 10.7; s += 0.85) K.box(G, s, s + 0.1, -4.9, -0.1, 22.6, 22.75, '#33302e'); for (const t of [-1.6, -4.6]) K.box(G, 0.3, 10.7, t - 0.08, t + 0.08, 22.42, 22.6, '#2c2927');
  // zadní strana
  const C = [11.2, 13.7], D = [0.35, 14.0], O = [1.4, 4.0, 6.8, 9.5];
  okna(G, C, D, O, [[20.2, 21.8], ...F.map((f) => [f + 0.9, f + 2.6])], { pricle: BILA });
  pas(G, C, D, E - 0.3, 0.3, 0.35, '#c9b594'); K.box(naHrane(G, C, D), 5.35, 5.47, -0.14, 0, DNO, E - 0.3, '#7d776d');
  for (const s of [3.2, 8.0]) K.okna(G, C, D, { pozice: [s], pocet: 1, sirka: 1.0, rady: [[E + 0.7, E + 2.1]], sklo: SKLO, ram: '#7a3f2e', ramS: 0.1, parapet: false, od: -0.35 });
  for (const [s, t] of [[1.6, 3.6], [2.8, 3.6], [6.3, 3.4], [9.4, 3.6], [10.3, 3.6], [1.6, 10.6], [2.8, 10.6], [7.0, 10.4], [9.2, 10.4]]) stresni(G, pr, s, t, 0.75, 1.3, '#9fbdb8');
  komin(G, 5.0, 6.9, 38.7, 40.4, 0.35, 0.45, '#b7b2a8'); komin(G, 0.6, 7.3, 38.7, 40.9, 0.4, 0.5, '#b7b2a8');
  for (const s of [4.6, 5.6, 6.6, 7.6]) K.box(G, s - 0.16, s + 0.16, 8.2, 8.52, 38.6, 39.25, '#c7ccca');
}
