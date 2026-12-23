// Lázeňská 2/18: první dům západní řady u Mlýnské kolonády. Krémové průčelí o čtyřech osách, červený parter, bohaté suprafenestry
// ve 3. patře, nízké horní patro se sdruženými okny; okrový severní štít nad kolonádou, plechová sedlová střecha rovnoběžná s ulicí.
// Podle fotek z Commons (01: průčelí i severní štít, ulice/trziste 330), ortofota (světlý plech, zadní rovina téměř bílá).
// Rámec G: s podél průčelí od jižního rohu k severnímu, t od ulice ke svahu, h nad chodníkem. Výšky z laseru DMP 1G v m n. m.
// (ulice 378,1): souvislá řada má okap ~17,6 m a hřeben ~20,4 m nad ulicí. Zadní strana ke svahu nemá fotky = odhad.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1471.89, 1158.63), ANG = Math.atan2(1166.47 - 1158.63, 1466.76 - 1471.89), L = 9.37;
  // rámec na úrovni chodníku před průčelím (M.g je na svahu výš než ulice)
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(L - 1)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);

  const ZED = '#ece0cb', BOK = '#dcc698', ZAD = '#d9c79f', BILA = '#f4efe4', KAMEN = '#a39a88', ZLAB = '#7f7f7c', SKLO = '#3b4552', SKLO2 = '#2c343e', CERV = '#8e3a30';
  const KN = [[0, 17.7], [4.6, 20.4], [9.2, 17.5]], STR = ['#a3a6a8', '#cfd0cc'], ZRADY = [[5.6, 7.3], [8.9, 10.6], [12.2, 13.9], [15.2, 16.4]];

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
  const OSY = [1.25, 3.55, 5.85, 8.15];
  K.box(G, 0.15, L - 0.15, -0.14, 0.02, 0, 3.5, CERV);
  K.okna(G, A, B, { pozice: [1.7, 4.7, 7.7], pocet: 3, sirka: 2.1, rady: [[0.6, 2.7]], sklo: SKLO2, ram: '#6f2c25', ramS: 0.14, parapet: false, sviti: 0.8, od: 0.18 });
  pas(3.5, 0.3, 0.3, BILA); pas(7.2, 0.2, 0.12, BILA); pas(10.8, 0.2, 0.12, BILA); pas(14.35, 0.3, 0.25, BILA); pas(16.75, 0.4, 0.3, BILA); pas(17.15, 0.55, 0.6, BILA);
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.1, rady: [[4.6, 6.4], [8.0, 9.9], [11.5, 13.3]], sklo: SKLO, ram: BILA, ramS: 0.17, parapet: true, pricle: BILA });
  for (const u of OSY) {
    K.box(G, u - 0.8, u + 0.8, -0.22, 0, 10.1, 10.3, BILA); K.box(G, u - 0.75, u + 0.75, -0.14, 0, 13.45, 14.0, K.sv(ZED, 1.05)); K.box(G, u - 0.85, u + 0.85, -0.26, 0, 14.0, 14.16, BILA);
    K.okna(G, A, B, { pozice: [u - 0.45, u + 0.45], pocet: 2, sirka: 0.6, rady: [[15.2, 16.4]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  }
  for (let u = 0.4; u < L; u += 0.95) K.box(G, u - 0.12, u + 0.12, -0.45, 0, 16.75, 17.15, BILA);   // konzoly hlavní římsy

  // ===== severní štít nad kolonádou (okna podle fotky 01)
  const e = K.hrany(G, P).filter((q) => q.n[0] > 0.7).sort((a, b) => b.L - a.L)[0], ram = { sklo: SKLO, ram: BILA, ramS: 0.13, parapet: true };
  if (e) {
    const u1 = e.L * 0.36, u2 = e.L * 0.72;
    K.okna(G, e.A, e.B, { ...ram, pozice: [u1], pocet: 1, sirka: 1.1, rady: [[11.4, 13.1]] });
    K.okna(G, e.A, e.B, { ...ram, pozice: [u1 - 0.5, u1 + 0.5, u2 - 0.5, u2 + 0.5], pocet: 4, sirka: 0.65, rady: [[15.1, 16.4]] });
    K.okna(G, e.A, e.B, { ...ram, pozice: [e.L * 0.5], pocet: 1, sirka: 0.8, rady: [[18.0, 18.9]], oblouk: 'pul' });
    K.okna(G, e.A, e.B, { ...ram, pozice: [e.L * 0.33, e.L * 0.68], pocet: 2, sirka: 0.5, rady: [[17.95, 18.6]] });
    for (const h of [14.4, 17.3]) K.tram(G, [e.A[0] + 0.05, e.A[1], h], [e.B[0] + 0.05, e.B[1], h], 0.16, 0.22, '#e6d8b6');
    for (const [a, b] of [[0, 4.6], [4.6, e.B[1]]]) {                  // tmavě červený lem štítu
      const x = (t) => e.A[0] + (e.B[0] - e.A[0]) * Math.max(0, Math.min(1, (t - e.A[1]) / (e.B[1] - e.A[1])));
      K.tram(G, [x(a), Math.max(a, e.A[1]), z(a) + 0.05], [x(b), b, z(b) + 0.05], 0.35, 0.18, '#7a3a30');
    }
  }
  komin(4.4, 5.9, 1.5, 0.6, 1.3, '#cfc4b0'); svetlik(3.0, 7.4); svetlik(7.0, 3.0);
}
