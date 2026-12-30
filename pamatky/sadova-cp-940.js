// Sadová 940, koncový dům jižní řady oblouku u pravoslavného kostela, volný na západ a na jih. Růžovokrémová fasáda s bílými pruhy a
// štukem, parter + 3 patra + podkroví, na jižním zaobleném nároží kulatý arkýř s věžičkou a zvonovitou břidlicovou střechou, členitá
// modrošedá střecha se štíty na severu a na západním rizalitu, velký světlý světlík, na JV přízemní trakt s terasou.
// Podle fotek 052 (věžička, barvy) a 014 (průčelí), ortofota a laseru; jižní a východní strana jsou odhad.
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
  const G = ramec([988.55, 1236.12], [975.42, 1225.15]), E = 41.6, F = [28.4, 32.4, 36.5];
  const ZED = '#ecd2bd', PAS = '#f3e9de', PARTER = '#e2c7b2', BR = '#4b5866', BR2 = '#566473';
  const P = [[0, 0], [17.1, 0], [19.4, 2.3], [19.3, 5.3], [21.1, 5.3], [21.2, 11.2], [19.4, 11.2], [19.3, 15.0], [18.7, 15.6], [1.8, 14.8]];
  K.hranol(G, P, DNO, E, ZED, { vicko: BR, vickoBuf: 'R' });
  // strany: [A, B, osy, balkony]
  const strany = [
    [P[0], P[1], [1.6, 4.2, 6.8, 9.4, 11.7, 13.5, 15.6], [[5.7, 7.9, 0], [5.7, 7.9, 1], [10.8, 14.4, 1]]],
    [P[1], P[2], [1.62], [[0.3, 2.95, 1]]], [P[2], P[3], [1.5], []],
    [P[4], P[5], [1.5, 4.4], [[0.6, 5.3, 0], [0.6, 5.3, 1]]], [P[6], P[7], [1.3], []],
    [P[8], P[9], [4.0, 6.6, 9.2, 11.8, 14.6], [[5.6, 10.2, 1], [8.3, 10.1, 2]]],
  ];
  for (const [A, B, O, bal] of strany) {
    const L = delka(A, B), H = naHrane(G, A, B);
    okna(H, [0, -0.07], [L, -0.07], O, [[25.5, 27.3]], { oblouk: 'seg', ram: BILA, parapet: false, sirka: 1.15 });
    F.forEach((f, i) => okna(G, A, B, O, [[f + (i < 2 ? 0.6 : 0.9), f + 2.9]], { pricle: BILA, ramS: 0.17, oblouk: i === 0 ? 'seg' : 0 }));
    for (const u of O) { fronton(G, A, B, u, F[0] + 3.35, 1.7, 'seg'); fronton(G, A, B, u, F[1] + 3.15, 1.6, 'troj'); }
    for (const [u0, u1, k] of bal) balkon(G, A, B, u0, u1, F[k] + 0.05, 1.0);
    for (const u of [0.25, L - 0.25]) K.box(H, u - 0.25, u + 0.25, -0.1, 0, F[0], E - 0.6, PAS);
  }
  P.slice(0, -1).forEach((A, i) => {                                                                    // obvodové pásy (bez štítu k čp. 57)
    const B = P[i + 1], H = naHrane(G, A, B), L = delka(A, B);
    K.box(H, 0, L, -0.07, 0, DNO, F[0] - 0.3, PARTER); K.pasy(H, [0, -0.07], [L, -0.07], 24.2, F[0] - 0.3, 0.6, K.sv(PARTER, 0.87));
    for (const h of [F[0] + 1.4, F[1] + 0.35, F[1] + 1.7, F[2] + 0.35, F[2] + 1.7, F[2] + 3.1]) K.pasy(H, [0, 0], [L, 0], h - 0.3, h + 0.1, 0.3, PAS, { od: 0.025 });
    for (const [h, v, p] of [[F[0] - 0.3, 0.32, 0.25], [F[1] - 0.1, 0.18, 0.12], [F[2] - 0.1, 0.18, 0.12], [E - 1.0, 0.25, 0.1], [E - 0.45, 0.45, 0.55]]) pas(G, A, B, h, v, p, BILA);
    for (let u = 0.35; u < L; u += 0.75) K.box(H, u - 0.1, u + 0.1, -0.45, 0, E - 0.78, E - 0.45, BILA);
  });
  K.dvere(G, [0, -0.07], [17.1, -0.07], 6.8, 1.5, 26.9, { h0: 23, barva: '#4c3528', ram: BILA, ramS: 0.2 });
  // střecha: strmý břidlicový pás a nad ním valba; k čp. 57 štítová zeď
  const O = [[0, 0], [17.1, 0], [19.4, 2.3], [19.3, 15.3], [1.8, 14.8]], I = [[0.25, 1.9], [16.3, 1.9], [17.5, 3.1], [17.4, 13.3], [1.6, 12.9]], HI = 45.2, HR = 47.9;
  const r0 = [0.95, 7.4, HR], r1 = [12.0, 7.6, HR], aw = [1, G.P(0, 0, HR)[1], G.P(0, 0, E)[1], 0], q = (a, b, c, d, col) => (d ? K.quad('R', G, a, b, c, d, col, aw) : K.tri('R', G, a, b, c, col, aw));
  for (let i = 0; i < 4; i++) q([...O[i], E], [...O[i + 1], E], [...I[i + 1], HI], [...I[i], HI], BR);
  const J = I.map((p) => [...p, HI]);
  q(J[0], J[1], r1, r0, BR); q(J[1], J[2], r1, null, BR2); q(J[2], J[3], r1, null, BR2); q(J[3], J[4], r0, r1, BR2);
  for (const [a, b] of [[[...O[4], E], J[4]], [J[4], r0], [r0, J[0]], [J[0], [0, 0, E]]]) K.tri('X', G, [0.9, 7.4, E], a, b, '#dccbb8');
  // západní rizalit se štítem a severní štít v průčelí
  K.box(G, 18.6, 21.12, 5.3, 11.2, E, E + 1.1, ZED); K.sedlo(G, 12.4, 21.12, 5.3, 11.2, E + 1.1, 4.3, BR, { osa: 's', presah: 0.3, stit: ZED });
  K.okna(G, [21.12, 5.3], [21.12, 11.2], { pozice: [2.0, 3.9], pocet: 2, sirka: 1.0, rady: [[E + 0.5, E + 2.4]], sklo: SKLO, ram: BILA, ramS: 0.15, parapet: true });
  K.lem(G, [21.12, 5.3], [21.12, 11.2], [[0, E + 1.1], [2.95, E + 5.3], [5.9, E + 1.1]], BILA, 0.22, 0.4, -0.05);
  K.box(G, 10.4, 14.8, -0.3, 1.5, F[0], E + 1.0, ZED); K.sedlo(G, 10.4, 14.8, -0.3, 6.6, E + 1.0, 3.5, BR, { osa: 't', presah: 0.25, stit: ZED });
  okna(G, [10.4, -0.3], [14.8, -0.3], [1.3, 3.1], [...F.map((f) => [f + 0.8, f + 2.9]), [E + 0.3, E + 2.0]], { pricle: BILA });
  K.lem(G, [10.4, -0.3], [14.8, -0.3], [[0, E + 1.0], [2.2, E + 4.5], [4.4, E + 1.0]], BILA, 0.2, 0.4, -0.05); pas(G, [10.4, -0.3], [14.8, -0.3], E - 0.45, 0.45, 0.4, BILA);
  // vikýře
  for (const s of [2.2, 5.0, 7.8]) vik(G, s, 1.5, 0.35, E + 0.25, 2.0, { zed: PAS, col: BR2, d: 2.0, sv: 0.65 });
  const H1 = naHrane(G, O[2], O[3]), H2 = naHrane(G, O[3], O[4]);
  vik(H1, 1.4, 1.4, 0.35, E + 0.25, 2.0, { zed: PAS, col: BR2, d: 2.0, sv: 0.65 });
  for (const u of [4.6, 12.8, 15.4]) vik(H2, u, 1.5, 0.35, E + 0.25, 2.0, { zed: PAS, col: BR2, d: 2.0, sv: 0.65 });
  // světlík přes jižní rovinu střechy
  const PS = [[7.4, 8.4], [10.2, 8.4], [10.2, 14.3], [7.4, 14.3]], ps = [[8.4, 48.0], [14.3, 45.0]];
  zdi(G, PS, E, ([, t]) => hp(ps, t), [], '#cfc3b0'); strecha(G, PS, ps, '#b9b6a6');
  for (const s of [7.45, 8.35, 9.25, 10.15]) K.tram(G, [s, 8.4, 48.05], [s, 14.3, 45.05], 0.14, 0.1, '#e4dfd2');
  for (const t of [10.4, 12.4]) K.tram(G, [7.4, t, hp(ps, t) + 0.05], [10.2, t, hp(ps, t) + 0.05], 0.14, 0.1, '#e4dfd2');
  for (const [s, t] of [[3.4, 7.2], [6.0, 7.3], [12.9, 9.6], [15.2, 11.6], [15.6, 4.4], [1.2, 11.0]]) komin(G, s, t, 44.2, 49.0 - Math.abs(t - 7.4) * 0.35, 0.6, 0.32, '#d8cbb9');
  // kulatý nárožní arkýř s věžičkou (J nároží)
  const cs = 18.3, ct = 14.6, R = 2.15, N = 14, VT = 44.0;
  K.valec(G, cs, ct, R, DNO, VT, N, ZED); K.valec(G, cs, ct, R + 0.06, DNO, F[0] - 0.3, N, PARTER);
  for (const [h, v, p] of [[F[0] - 0.3, 0.32, 0.25], [F[1] - 0.1, 0.18, 0.14], [F[2] - 0.1, 0.18, 0.14], [E - 0.45, 0.4, 0.3], [VT - 0.35, 0.4, 0.4]]) K.valec(G, cs, ct, R + p, h, h + v, N, BILA);
  for (const a of [-0.35, 0.55, 1.45]) {
    const T = G.sub(cs + Math.cos(a) * R, ct + Math.sin(a) * R, a + Math.PI / 2);                          // tečna, ven = −t
    for (const r of [[24.9, 27.2], ...F.map((f) => [f + 0.5, f + 2.9]), [E + 0.45, E + 1.8]]) K.okna(T, [-0.7, 0], [0.7, 0], { pocet: 1, sirka: 0.95, rady: [r], sklo: SKLO, ram: BILA, ramS: 0.13, parapet: false, pricle: BILA });
  }
  K.jehlan(G, cs, ct, R, R + 1.0, F[1] - 1.2, F[1] - 0.15, N, PAS, { buf: 'X' }); K.valec(G, cs, ct, R + 1.05, F[1] - 0.15, F[1] + 0.05, N, BILA);
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, b = (i + 1) / 28 * Math.PI * 2, p = (x) => [cs + Math.cos(x) * (R + 0.95), ct + Math.sin(x) * (R + 0.95)]; if (a > 2.3 && a < 5.2) continue; K.tram(G, [...p(a), F[1] + 1.0], [...p(b), F[1] + 1.0], 0.07, 0.07, ZAB); K.tram(G, [...p(a), F[1]], [...p(a), F[1] + 1.0], 0.05, 0.05, ZAB); }
  K.rotace(G, cs, ct, VT, [[R + 0.45, 0], [R + 0.3, 0.5], [R - 0.1, 1.5], [R - 0.65, 2.5], [0.75, 3.4], [0.42, 3.9], [0.4, 4.4], [0.14, 5.2], [0.02, 6.4]], N, BR); K.koule(G, cs, ct, VT + 6.2, 0.16, '#b9a25c');
  // přízemní trakt s terasou na JV
  const TP = [[1.8, 14.8], [18.7, 15.6], [18.7, 20.6], [3.5, 20.9], [2.9, 16.2], [2.0, 16.4]], HT = 28.4;
  K.hranol(G, TP, DNO, HT, PARTER, { vicko: '#96604d' }); K.rimsa(G, TP, HT - 0.3, 0.3, 0.2, BILA, { top: BILA });
  okna(G, [18.7, 20.6], [3.5, 20.9], [1.8, 4.7, 7.6, 10.5, 13.4], [[25.2, 27.4]], { sirka: 1.4, ramS: 0.15 }); okna(G, [18.7, 15.6], [18.7, 20.6], [3.6], [[25.5, 27.4]], { ramS: 0.15 });
  K.balustrada(G, [18.6, 20.5], [3.6, 20.8], HT, 1.0, '#e9dfd2', { krok: 0.5 }); K.balustrada(G, [18.6, 17.2], [18.6, 20.5], HT, 1.0, '#e9dfd2', { krok: 0.5 });
}
