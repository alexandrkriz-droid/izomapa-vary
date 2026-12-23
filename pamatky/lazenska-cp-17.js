// Lázeňská 6/17: šedobéžový dům o čtyřech osách se šedofialovými šambránami, parapetními pásy a výraznými kordony, lososově béžový
// parter s výlohou, konzolová římsa a dva červené vikýřky. Plechová střecha, zadní rovina velmi světlá.
// Podle fotek z Commons (02: průčelí zblízka, ulice/trziste 330: celá výška s vikýřky) a ortofota.
// Rámec G: s podél průčelí od jižního rohu k severnímu, t od ulice ke svahu, h nad chodníkem. Výšky z laseru DMP 1G v m n. m.
// (ulice 378,1): souvislá řada má okap ~17,6 m a hřeben ~20,4 m nad ulicí. Zadní strana ke svahu nemá fotky = odhad.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1481.44, 1142.83), ANG = Math.atan2(1148.48 - 1142.83, 1477.12 - 1481.44), L = 7.11;
  // rámec na úrovni chodníku před průčelím (M.g je na svahu výš než ulice)
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(L - 1)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);

  const ZED = '#c9bfb6', BOK = '#d8d0c4', ZAD = '#d2cabd', BILA = '#eeece8', SEDA = '#a9a9b3', KAMEN = '#a39a88', ZLAB = '#7f7f7c', SKLO = '#3b4552', SKLO2 = '#2c343e', CERV = '#8c3b34';
  const KN = [[0, 17.6], [5.0, 20.5], [12.6, 17.5]], STR = ['#a3a6a8', '#cfd0cc'], ZRADY = [[5.6, 7.3], [8.8, 10.5], [12.0, 13.7], [15.0, 16.4]];

  // hmota se střechou podle laserového profilu: KN = [vzdálenost od ulice, výška nad chodníkem]
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), nk = KN.length;
  const z = (t) => { let i = 0; while (i < nk - 2 && t > KN[i + 1][0]) i++; const [a, b] = [KN[i], KN[i + 1]]; return b[1] + (a[1] - b[1]) * Math.min(1, (b[0] - t) / (b[0] - a[0])); };
  const orez = (Q, f) => { const o = []; Q.forEach((a, i) => { const b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b); if (fa <= 0) o.push(a); if ((fa <= 0) !== (fb <= 0)) { const k = fa / (fa - fb); o.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); } }); return o; };
  const S = { ...G, P: (s, t, h) => G.P(s, t, z(t) + h) };           // rámec „na střeše“: h = výška nad střešní rovinou
  for (let i = 0; i < nk - 1; i++) {
    let Q = P; if (i > 0) Q = orez(Q, ([, t]) => KN[i][0] - t); if (i < nk - 2) Q = orez(Q, ([, t]) => t - KN[i + 1][0]);
    if (Q.length > 2) K.deska(S, Q, 0, STR[i], { buf: 'R' });
  }
  for (const e of K.hrany(G, P)) {                                    // stěny až po střešní rovinu (lomy podle KN)
    const us = [0, 1], dt = e.B[1] - e.A[1], zada = e.n[1] > 0.45;
    if (Math.abs(dt) > 0.1) for (const [t] of KN) { const u = (t - e.A[1]) / dt; if (u > 0.01 && u < 0.99) us.push(u); }
    us.sort((a, b) => a - b);
    const p = (u) => [e.A[0] + (e.B[0] - e.A[0]) * u, e.A[1] + dt * u], col = e.n[1] < -0.9 ? ZED : zada ? ZAD : BOK;
    for (let i = 0; i + 1 < us.length; i++) { const a = p(us[i]), b = p(us[i + 1]); K.quad('X', G, [...a, DNO], [...b, DNO], [...b, z(b[1])], [...a, z(a[1])], col); }
    if (!zada) continue;                                              // zadní strana ke svahu: kamenný sokl, okna, žlab
    const v = (q, k) => [q[0] + e.n[0] * k, q[1] + e.n[1] * k], a = v(e.A, 0.06), b = v(e.B, 0.06), h = Math.min(z(e.A[1]), z(e.B[1]));
    K.quad('X', G, [...a, DNO], [...b, DNO], [...b, 4.4], [...a, 4.4], KAMEN);
    K.tram(G, [...v(e.A, 0.15), z(e.A[1]) - 0.1], [...v(e.B, 0.15), z(e.B[1]) - 0.1], 0.4, 0.3, ZLAB);
    if (e.L < 2.2) continue;
    const n = Math.max(1, Math.round(e.L / 2.7)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: ZRADY.filter((r) => r[1] < h - 0.5), sklo: SKLO, ram: BILA, ramS: 0.12, parapet: true, pricle: BILA });
    K.okna(G, e.A, e.B, { pozice: [poz[n - 1]], pocet: 1, sirka: 0.8, rady: [[2.0, 3.2]], sklo: SKLO, ram: null, parapet: false, od: 0.1 });
  }
  const komin = (s, t, b, d, v, col) => { const h = z(t); K.box(G, s - b / 2, s + b / 2, t - d / 2, t + d / 2, h - 0.8, h + v, col, { top: '#4b4844' }); K.box(G, s - b / 2 - 0.08, s + b / 2 + 0.08, t - d / 2 - 0.08, t + d / 2 + 0.08, h + v - 0.3, h + v - 0.12, K.sv(col, 0.85)); };

  // ===== průčelí do ulice
  const A = [0, 0], B = [L, 0];
  const pas = (h, v, k, col, a = 0, b = L) => K.box(G, a, b, -k, 0.02, h, h + v, col);   // římsa / kordon na průčelí
  const OSY = [1.05, 2.72, 4.39, 6.06], RADY = [[5.2, 7.0], [8.5, 10.3], [11.7, 13.4], [14.8, 16.2]];
  K.box(G, 0.05, L - 0.05, -0.06, 0.02, 0, 3.9, '#d6b193');
  K.okna(G, A, B, { pozice: [2.35], pocet: 1, sirka: 3.6, rady: [[0.4, 3.0]], sklo: SKLO2, ram: BILA, ramS: 0.2, parapet: false, sviti: 1, od: 0.1 });
  K.dvere(G, A, B, 6.0, 1.1, 2.8, { ram: '#b8926f', ramS: 0.15, od: 0.1 });
  pas(3.9, 0.3, 0.35, SEDA); pas(7.45, 0.28, 0.32, SEDA); pas(10.7, 0.28, 0.32, SEDA); pas(13.85, 0.28, 0.32, SEDA); pas(16.55, 0.4, 0.3, SEDA); pas(16.95, 0.65, 0.65, SEDA);
  for (const [h0] of RADY) for (const u of OSY) K.box(G, u - 0.68, u + 0.68, -0.09, 0, h0 - 0.75, h0 - 0.2, SEDA);
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 0.95, rady: RADY, sklo: SKLO, ram: SEDA, ramS: 0.24, parapet: true, pricle: BILA });
  for (let u = 0.35; u < L; u += 0.8) K.box(G, u - 0.12, u + 0.12, -0.45, 0, 16.55, 16.95, SEDA);

  // ===== červené vikýřky a komíny
  for (const s of [1.9, 5.2]) {
    const h = z(1.0);
    K.box(G, s - 0.6, s + 0.6, 1.0, 3.4, h - 0.3, h + 1.35, CERV);
    K.okna(G, [s - 0.6, 1.0], [s + 0.6, 1.0], { pocet: 1, sirka: 0.7, rady: [[h + 0.2, h + 1.1]], sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false });
    K.sedlo(G, s - 0.6, s + 0.6, 0.9, 3.8, h + 1.35, 0.4, CERV, { osa: 't', presah: 0.12, stit: CERV });
  }
  // požární zídka nad jižní boční stěnou (vede přesně po hraně půdorysu)
  const j = K.hrany(G, P).filter((q) => q.n[0] < -0.7).sort((a, b) => b.L - a.L)[0];
  if (j) {
    const [a, b] = j.A[1] < j.B[1] ? [j.A, j.B] : [j.B, j.A], q = (t) => [a[0] + (b[0] - a[0]) * (t - a[1]) / (b[1] - a[1]) + 0.16, t];
    const ts = [Math.max(0.3, a[1]), ...KN.map((k) => k[0]).filter((t) => t > 0.3 && t < b[1] - 0.4), b[1] - 0.3];
    for (let i = 0; i + 1 < ts.length; i++) K.tram(S, [...q(ts[i]), 0.15], [...q(ts[i + 1]), 0.15], 0.28, 0.45, '#d9d5cc');
  }
  komin(3.6, 6.6, 1.3, 0.7, 1.4, '#a39086'); komin(1.6, 7.6, 0.9, 0.7, 1.3, '#a39086'); komin(5.6, 5.6, 0.8, 0.6, 1.2, '#bdb3a8');
}
