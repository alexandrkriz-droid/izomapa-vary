// Sadová 867, pravá půlka dvoudomu 866 + 867. Žlutá fasáda s bílými články, okna ve dvou dvojicích, balkony v patrech, v západní
// polovině velký obloukový štít s příčnou střechou; antracitová střecha s hřebenem podél ulice, vzadu pultové části a malá
// terasa ve střeše (ortofoto). Zadní strana je odhad.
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
  // nadokenní římsa: 'troj' | 'seg' | rovná
  const fronton = (G, A, B, u, h, w, tvar) => {
    const p = tvar === 'troj' ? [[0, h], [w, h], [w / 2, h + 0.5]] : tvar === 'seg' ? [[0, h], [w, h], [w * 0.8, h + 0.3], [w / 2, h + 0.42], [w * 0.2, h + 0.3]] : [[0, h], [w, h], [w, h + 0.17], [0, h + 0.17]];
    const H = naHrane(G, A, B); K.profil(H, [u - w / 2, 0], [u + w / 2, 0], p, 0.2, BILA, { od: 0 });
  };
  const komin = (G, s, t, h0, h1, a = 0.45, b = 0.35, col = CIHLA) => { K.box(G, s - a, s + a, t - b, t + b, h0, h1, col); K.box(G, s - a - 0.08, s + a + 0.08, t - b - 0.08, t + b + 0.08, h1, h1 + 0.15, '#5a5650'); };
  // střešní okno ležící na profilu
  const stresni = (G, pr, s, t, w = 0.8, d = 1.2, col = '#a9bcc4') => { const q = (ds, dt, z) => [s + ds, t + dt, hp(pr, t + dt) + z]; K.quad('X', G, q(-w / 2 - 0.1, -d / 2 - 0.1, 0.07), q(w / 2 + 0.1, -d / 2 - 0.1, 0.07), q(w / 2 + 0.1, d / 2 + 0.1, 0.07), q(-w / 2 - 0.1, d / 2 + 0.1, 0.07), '#6d7276'); K.quad('X', G, q(-w / 2, -d / 2, 0.11), q(w / 2, -d / 2, 0.11), q(w / 2, d / 2, 0.11), q(-w / 2, d / 2, 0.11), col); };
  // ---------- řadový dům: průčelí t = 0 (k ulici), zadní strana do dvora (z mapy vidět) ----------
  const radovy = (G, P, c) => {
    const L = Math.max(...P.filter((p) => p[1] < 1).map((p) => p[0])), A = [0, 0], B = [L, 0], E = c.E, pr = c.prof;
    zdi(G, P, DNO, ([, t]) => (t < 0.05 ? E : hp(pr, t)), pr.map((p) => p[0]), (n) => (n[1] < -0.8 ? c.zed : n[1] > 0.6 ? c.dvur : c.stit || c.dvur));
    strecha(G, P, pr, c.strecha, c.tasky);
    // průčelí
    const O = c.osy || osy(L, c.n), F = c.patra;                       // F = podlahy pater nad parterem
    K.box(G, 0.03, L - 0.03, -0.07, 0, DNO, F[0] - 0.35, c.parter || c.zed);
    K.pasy(G, [0.03, -0.07], [L - 0.03, -0.07], F[0] - 4.2, F[0] - 0.5, 0.6, K.sv(c.parter || c.zed, 0.88));
    const d = c.dvere ?? 2, pp = O.filter((_, i) => i !== d);
    okna(G, [0, -0.07], [L, -0.07], pp, [[F[0] - 3.2, F[0] - (c.pul ? 1.6 : 1.0)]], { oblouk: c.pul ? 'pul' : 0, ram: null, parapet: false, sirka: 1.15 });
    K.dvere(G, [0, -0.07], [L, -0.07], O[d], 1.3, F[0] - 1.3, { h0: F[0] - 5, barva: '#54392a', ram: BILA, ramS: 0.16 });
    pas(G, A, B, F[0] - 0.35, 0.3, 0.24, BILA);
    F.forEach((f, i) => {
      const r = [f + 0.9, f + 3.0], pul = c.pulPatro === i;
      okna(G, A, B, O, [pul ? [r[0], r[1] - 0.45] : r], { oblouk: pul ? 'pul' : 0, pricle: BILA });
      if (c.frontony && c.frontony[i]) for (const u of O) fronton(G, A, B, u, r[1] + 0.27, 1.6, c.frontony[i]);
      if (i) pas(G, A, B, f - 0.05, 0.16, 0.1, BILA);
    });
    pas(G, A, B, E - 0.95, 0.45, 0.12, K.sv(c.zed, 1.05));
    for (let u = 0.4; u < L; u += 0.8) K.box(G, u - 0.1, u + 0.1, -0.45, 0, E - 0.75, E - 0.42, BILA);
    pas(G, A, B, E - 0.42, 0.42, 0.55, BILA);
    K.pilastry(G, A, B, [0.2, L - 0.2], 0.35, 0.1, F[0], E - 0.9, BILA);
    for (const [u0, u1, h] of c.balkony || []) balkon(G, A, B, u0, u1, h);
    // zadní strana: okna po patrech, římsa, svod
    for (const [a, b, n, o = {}] of c.zadni || []) {
      const l = delka(a, b), Z = osy(l, n, o.okr ?? Math.min(1.4, l / (n + 1)));
      const vrch = Math.min(hp(pr, a[1]), hp(pr, b[1])) - (o.niz || 0);
      const R = [F[0] - 4, ...F, F[F.length - 1] + (F[1] - F[0])].map((f) => [f + 1.0, f + 2.7]).filter((r) => r[1] < vrch - 0.35);
      okna(G, a, b, Z, R, { sirka: o.sirka ?? 1.0, ram: o.ram === undefined ? BILA : o.ram, ramS: 0.1, pricle: BILA });
      pas(G, a, b, vrch - 0.28, 0.28, 0.28, o.lem || c.lem || '#b9b0a0');
      if (o.svod !== false) K.box(naHrane(G, a, b), 0.18, 0.3, -0.14, 0, DNO, vrch - 0.2, '#7d776d');
    }
  };
  // zadní rizalit (schodiště) s pultovou stříškou skloněnou do dvora
  const rizalit = (G, P, h1, h2, zed, col, okn) => {
    const t0 = Math.min(...P.map((p) => p[1])), t1 = Math.max(...P.map((p) => p[1])), pr = [[t0, h1], [t1, h2]];
    zdi(G, P, DNO, ([, t]) => hp(pr, t), [], zed); strecha(G, P, pr, col);
    for (const e of K.hrany(G, P)) {
      if (e.n[1] > 0.7 && e.L > 1.2) { okna(G, e.A, e.B, okn.poz || osy(e.L, okn.n, Math.min(1.1, e.L / (okn.n + 1))), okn.rady, { sirka: okn.sirka || 0.9, ramS: 0.1, pricle: BILA }); pas(G, e.A, e.B, h2 - 0.2, 0.2, 0.25, '#b9b0a0'); }
    }
  };

  // ===== dům
  const G = ramec([1046.38, 1261.49], [1035.72, 1260.03]), L = 10.8, E = 35.6, ANT = '#4a5159', ZED = '#e8cf86';
  const P = [[0, 0], [L, 0], [11.0, 13.5], [0, 13.4]];
  const prof = [[0, 35.7], [1.7, 38.2], [5.8, 39.9], [6.0, 38.9], [14.1, 37.8]], OS = [1.4, 3.1, 6.6, 8.6];
  radovy(G, P, {
    E, prof, strecha: [K.sv(ANT, 0.86), ANT, '#5d6266', '#515962'], zed: ZED, parter: '#ecdcae', dvur: '#eadfc6', stit: '#dfd3b8', lem: '#6a7076',
    osy: OS, patra: [23.2, 27.3, 31.3], frontony: ['seg', 'troj', null], pul: true, dvere: 1, balkony: [[0.5, 10.2, 23.2], [5.8, 9.4, 27.3], [5.8, 9.4, 31.3], [0.7, 3.8, 27.3]],
    zadni: [[[11.0, 13.5], [6.5, 13.45], 2], [[2.75, 13.42], [0, 13.4], 1, { svod: false }]],
  });
  rizalit(G, [[2.75, 13.4], [6.5, 13.4], [6.5, 14.1], [2.75, 14.1]], 37.4, 37.0, '#eadfc6', '#515962', { n: 2, sirka: 1.15, rady: [[20.4, 22.1], [24.2, 26.0], [28.3, 30.1], [32.3, 34.0]] });
  // obloukový štít a příčná střecha za ním
  const s0 = 4.9, s1 = 10.5, m = (s0 + s1) / 2, W = s1 - s0, pf = [[0, E], [W, E], [W, E + 2.4]];
  for (let i = 1; i < 10; i++) pf.push([W * (1 - i / 10), E + 2.4 + Math.sin(Math.PI * i / 10) * 1.9]);
  pf.push([0, E + 2.4]);
  K.profil(G, [s0, 0.4], [s1, 0.4], pf, 0.45, ZED, { od: 0 });
  K.lem(G, [s0, 0.4], [s1, 0.4], pf.slice(2), BILA, 0.16, 0.65, -0.05);
  K.okna(G, [s0, -0.05], [s1, -0.05], { pozice: [W / 2 - 1.1, W / 2 + 1.1], pocet: 2, sirka: 0.95, rady: [[E + 0.6, E + 2.2]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
  K.quad('R', G, [s0, 0.4, 37.2], [m, 0.4, 39.7], [m, 5.6, 39.85], [s0, 1.6, 38.1], K.sv(ANT, 1.18));
  K.quad('R', G, [m, 0.4, 39.7], [s1, 0.4, 37.2], [s1, 1.6, 38.1], [m, 5.6, 39.85], K.sv(ANT, 0.95));
  stresni(G, prof, 3.4, 3.4, 0.7, 1.1); stresni(G, prof, 1.7, 3.4, 0.7, 1.1);
  K.box(G, 3.6, 6.6, 6.3, 8.4, 38.4, 38.98, '#a8927c'); K.box(G, 3.5, 3.65, 6.3, 8.4, 38.4, 39.9, '#5a626a'); K.box(G, 6.6, 6.75, 6.3, 8.4, 38.4, 39.9, '#5a626a');  // terasa
  K.box(G, 3.2, 3.9, 8.4, 11.0, 38.0, 39.7, '#5a626a');
  komin(G, 0.4, 6.4, 38.6, 41.0, 0.35, 0.5, '#b9b2a4'); komin(G, 8.8, 7.4, 38.2, 40.0, 0.35, 0.35, '#b9b2a4');
}
