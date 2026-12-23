// Lázeňská 8/510: nejužší dům řady, bělokrémový se žlutými pilastry. Parter se třemi obloukovými vchody, nad ním průběžný balkon
// s kovovým zábradlím, tři patra o třech osách (2. patro se žlutou římsou a štítkem) a štítový vikýř s dvojicí obloukových oken
// a kulatým okénkem s červeným lemem. Tmavá šedá střecha. Podle fotek z Commons (02 zblízka, ulice/trziste 330) a ortofota.
// Rámec G: s podél průčelí od jižního rohu k severnímu, t od ulice ke svahu, h nad chodníkem. Výšky z laseru DMP 1G v m n. m.
// (ulice 378,1): souvislá řada má okap ~17,6 m a hřeben ~20,4 m nad ulicí. Zadní strana ke svahu nemá fotky = odhad.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1485.01, 1138.12), ANG = Math.atan2(1142.83 - 1138.12, 1481.44 - 1485.01), L = 5.91;
  // rámec na úrovni chodníku před průčelím (M.g je na svahu výš než ulice)
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(L - 1)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);

  const ZED = '#ece6d6', BOK = '#d8cfbd', ZAD = '#ddd2ba', BILA = '#f4f0e4', ZLUT = '#d9b565', KAMEN = '#a39a88', ZLAB = '#6d6f70', SKLO = '#3b4552', SKLO2 = '#2c343e', CERV = '#8c3b34', ZAB = '#3a3b3e';
  const KN = [[0, 17.5], [5.2, 20.2], [11.4, 16.3]], STR = ['#5b5f64', '#696b6d'], ZRADY = [[5.4, 7.1], [8.6, 10.3], [11.7, 13.4]];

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
  const svetlik = (s, t) => { K.box(S, s - 0.45, s + 0.45, t - 0.55, t + 0.55, 0, 0.12, '#6b7076', { top: SKLO }); };

  // ===== průčelí do ulice
  const A = [0, 0], B = [L, 0];
  const pas = (h, v, k, col, a = 0, b = L) => K.box(G, a, b, -k, 0.02, h, h + v, col);   // římsa / kordon na průčelí
  const OSY = [1.15, 2.95, 4.75];
  K.okna(G, A, B, { pozice: OSY, pocet: 3, sirka: 1.15, rady: [[0.1, 2.7]], oblouk: 'pul', sklo: '#4a2f28', ram: ZLUT, ramS: 0.2, parapet: false, sviti: 0.6 });
  K.box(G, 0.1, L - 0.1, -1.25, 0, 4.55, 4.85, BILA); for (const u of [0.4, 2.05, 3.85, 5.5]) K.box(G, u - 0.14, u + 0.14, -0.9, 0, 4.0, 4.55, BILA);
  K.balustrada(G, [0.15, -1.15], [L - 0.15, -1.15], 4.85, 0.95, ZAB, { krok: 0.35 });
  for (const s of [0.15, L - 0.15]) K.box(G, s - 0.04, s + 0.04, -1.15, 0, 5.7, 5.8, ZAB);
  pas(8.75, 0.3, 0.32, ZLUT); pas(12.4, 0.32, 0.36, ZLUT); pas(13.1, 0.14, 0.12, BILA); pas(16.45, 0.4, 0.3, BILA); pas(16.85, 0.65, 0.65, BILA);
  K.okna(G, A, B, { pozice: OSY, pocet: 3, sirka: 1.0, rady: [[5.9, 8.0], [9.8, 11.7], [13.7, 15.6]], sklo: SKLO, ram: BILA, ramS: 0.16, parapet: true, pricle: BILA });
  for (const [h0, h1] of [[5.0, 8.75], [9.2, 12.4]]) K.pilastry(G, A, B, [0.25, 2.05, 3.85, L - 0.25], 0.34, 0.14, h0, h1, ZLUT);
  for (const u of OSY) for (const d of [-0.75, 0.75]) K.box(G, u + d - 0.08, u + d + 0.08, -0.1, 0, 13.5, 16.2, ZLUT);
  for (const u of OSY) K.box(G, u - 0.4, u + 0.4, -0.14, 0, 15.85, 16.15, ZLUT);
  K.profil(G, [1.75, 0], [4.15, 0], [[0, 12.7], [2.4, 12.7], [1.2, 13.45]], 0.3, ZLUT, { od: 0 });   // štítek nad středem 2. patra
  for (let u = 0.35; u < L; u += 0.75) K.box(G, u - 0.11, u + 0.11, -0.45, 0, 16.45, 16.85, BILA);

  // ===== štítový vikýř přes většinu průčelí
  const a0 = 1.05, a1 = 4.85, T = 0.35, hs = 19.6;
  K.box(G, a0, a1, T, 4.6, 17.0, hs, BILA);
  K.stit(G, [a0, T], [a1, T], hs, 1.35, BILA, 'troj', { tl: 0.3, od: -0.2, rimsa: false });
  K.sedlo(G, a0, a1, T - 0.1, 6.2, hs, 1.4, '#5b5f64', { osa: 't', presah: 0.22, stit: false });
  K.lem(G, [a0 - 0.25, T], [a1 + 0.25, T], [[0, hs - 0.12], [2.15, hs + 1.42], [4.3, hs - 0.12]], CERV, 0.16, 0.4, 0);
  K.okna(G, [a0, T], [a1, T], { pozice: [1.05, 2.75], pocet: 2, sirka: 1.05, rady: [[17.8, 18.9]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: BILA, od: 0.06 });
  K.hodiny(G, [a0, T], [a1, T], 1.9, 20.05, 0.26, { cifernik: SKLO, ram: ZLUT, od: 0.14 });
  // požární zídka nad jižní boční stěnou (vede přesně po hraně půdorysu)
  const j = K.hrany(G, P).filter((q) => q.n[0] < -0.7).sort((a, b) => b.L - a.L)[0];
  if (j) {
    const [a, b] = j.A[1] < j.B[1] ? [j.A, j.B] : [j.B, j.A], q = (t) => [a[0] + (b[0] - a[0]) * (t - a[1]) / (b[1] - a[1]) + 0.16, t];
    const ts = [Math.max(0.3, a[1]), ...KN.map((k) => k[0]).filter((t) => t > 0.3 && t < b[1] - 0.4), b[1] - 0.3];
    for (let i = 0; i + 1 < ts.length; i++) K.tram(S, [...q(ts[i]), 0.15], [...q(ts[i + 1]), 0.15], 0.28, 0.45, '#d9d5cc');
  }
  komin(5.3, 5.6, 0.7, 1.2, 1.4, '#cfc6b6'); komin(0.8, 5.4, 0.6, 0.9, 1.2, '#cfc6b6'); svetlik(2.0, 8.4); svetlik(4.2, 8.8);
}
