// Lázeňská 4/543: bělomátový dům s pěti osami oken (dvojice vlevo, trojice vpravo), hladký parter s obchody, tři plná patra a nízké
// horní patro pod konzolovou římsou. Hnědá sedlová střecha se střešní terasou v severozápadním rohu.
// Podle fotek z Commons (ulice/trziste 330: počet pater a os, 02 z dálky) a ortofota (hnědá krytina, červená plochá terasa, komíny).
// Rámec G: s podél průčelí od jižního rohu k severnímu, t od ulice ke svahu, h nad chodníkem. Výšky z laseru DMP 1G v m n. m.
// (ulice 378,1): souvislá řada má okap ~17,6 m a hřeben ~20,4 m nad ulicí. Zadní strana ke svahu nemá fotky = odhad.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1477.12, 1148.48), ANG = Math.atan2(1158.63 - 1148.48, 1471.89 - 1477.12), L = 11.42;
  // rámec na úrovni chodníku před průčelím (M.g je na svahu výš než ulice)
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(L - 1)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);

  const ZED = '#dbe4d8', BOK = '#d3d9cd', ZAD = '#d6dccf', BILA = '#f2f3ec', KAMEN = '#a39a88', ZLAB = '#7f7f7c', SKLO = '#3b4552', SKLO2 = '#2c343e';
  const KN = [[0, 17.6], [5.4, 20.5], [10.4, 17.4]], STR = ['#6a5048', '#785a50'], ZRADY = [[5.4, 7.1], [8.7, 10.4], [12.0, 13.7], [15.1, 16.4]];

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
  const OSY = [1.3, 3.1, 5.5, 7.9, 10.1];
  K.okna(G, A, B, { pozice: [2.2, 5.4], pocet: 2, sirka: 2.3, rady: [[0.5, 2.5]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.8 });
  K.okna(G, A, B, { pozice: [9.6], pocet: 1, sirka: 1.9, rady: [[0.5, 2.5]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.8 });
  K.dvere(G, A, B, 7.7, 1.1, 2.5, { ram: BILA, ramS: 0.12 });
  K.box(G, 1.0, 6.4, -0.12, 0, 2.7, 3.2, '#5d4238');
  pas(3.5, 0.3, 0.28, BILA); pas(7.0, 0.16, 0.1, BILA); pas(10.65, 0.16, 0.1, BILA); pas(14.0, 0.3, 0.22, BILA); pas(16.65, 0.35, 0.3, BILA); pas(17.0, 0.6, 0.65, BILA);
  K.okna(G, A, B, { pozice: OSY, pocet: 5, sirka: 1.1, rady: [[4.3, 6.2], [7.8, 9.8], [11.4, 13.3]], sklo: SKLO, ram: BILA, ramS: 0.18, parapet: true, pricle: BILA });
  K.okna(G, A, B, { pozice: OSY, pocet: 5, sirka: 1.05, rady: [[14.9, 16.1]], sklo: SKLO, ram: BILA, ramS: 0.15, parapet: true });
  for (const u of OSY) for (const h of [6.5, 10.1]) K.box(G, u - 0.75, u + 0.75, -0.2, 0, h, h + 0.16, BILA);
  for (let u = 0.45; u < L; u += 0.95) K.box(G, u - 0.12, u + 0.12, -0.45, 0, 16.6, 17.0, BILA);

  // ===== střecha: terasa s červenou dlažbou v SZ rohu, komíny a světlíky (ortofoto)
  const s0 = 6.7, s1 = 10.9, t0 = 6.6, t1 = 9.9, HT = 18.1;
  K.box(G, s0, s1, t0, t1, 16.6, HT, '#e4e2da', { top: '#96544a' });
  for (const [a, b, c, d] of [[s0, s0 + 0.25, t0, t1], [s1 - 0.25, s1, t0, t1], [s0, s1, t1 - 0.25, t1]]) K.box(G, a, b, c, d, HT - 0.2, HT + 0.8, '#e9e7df');
  K.box(G, s0 + 0.3, s1 - 0.3, t0 - 0.2, t0 + 0.1, HT, z(t0) + 0.05, '#e4e2da');
  komin(3.0, 5.6, 1.6, 0.6, 1.4, '#a9a29a'); komin(5.0, 7.6, 0.9, 0.6, 1.4, '#c8c2b8');
  for (const s of [2.2, 5.6, 9.2]) svetlik(s, 2.7);
}
