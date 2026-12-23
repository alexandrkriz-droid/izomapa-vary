// Zámecký vrch 10/650: smetanová fasáda s bledě růžovými plochami, růžový parter s oblouky a výklady, 3 patra, balkony na zdobených konzolách,
// mírná plechová střecha s vybledlou růžovou krytinou a 3 vikýři. Podle ulice/zamecky-vrch 163 a 095 (jen silně šikmé pohledy, nízká
// jistota), ortofota (barva střechy, vikýře) a laseru (okap 21,1, hřeben 23,8, vyšší zadní část u č. p. 427 25,6). Počet os a zadní strana = odhad.
// Rámec G: s podél průčelí od SZ k JV, t od ulice ke svahu, h = výška v m n. m. − 392,6 (přímo laser DMP 1G); celý dům je posunutý
// o 3,6 m nahoru, protože vyhlazený terén mapy tu leží o tolik výš než skutečná ulice.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1459.64, 1108.42), ANG = Math.atan2(1100.66 - 1108.42, 1467.6 - 1459.64), L = 11.12;
  const G = K.svet.sub(O[0], O[1], ANG, 3.6 - M.g), DNO = M.b - 3.6;
  const orez = (Q, f) => { const o = []; Q.forEach((a, i) => { const b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b); if (fa <= 0) o.push(a); if ((fa <= 0) !== (fb <= 0)) { const k = fa / (fa - fb); o.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); } }); return o; };
  const zKN = (KN, t) => { let i = 0; while (i < KN.length - 2 && t > KN[i + 1][0]) i++; const [a, b] = [KN[i], KN[i + 1]]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))); };
  // hmota: půdorys P, střecha po rovinách mezi body KN, stěny až po střechu; barvy: ulice, bok, zadní strana
  const hmota = (P, KN, STR, col) => {
    const S = { ...G, P: (s, t, h) => G.P(s, t, zKN(KN, t) + h) }, nk = KN.length;
    for (let i = 0; i < nk - 1; i++) {
      let Q = P; if (i > 0) Q = orez(Q, ([, t]) => KN[i][0] - t); if (i < nk - 2) Q = orez(Q, ([, t]) => t - KN[i + 1][0]);
      if (Q.length > 2) K.deska(S, Q, 0, STR[i], { buf: 'R' });
    }
    for (const e of K.hrany(G, P)) {
      const us = [0, 1], dt = e.B[1] - e.A[1]; if (Math.abs(dt) > 0.1) for (const [t] of KN) { const u = (t - e.A[1]) / dt; if (u > 0.01 && u < 0.99) us.push(u); }
      us.sort((a, b) => a - b);
      const p = (u) => [e.A[0] + (e.B[0] - e.A[0]) * u, e.A[1] + dt * u], c = e.n[1] < -0.8 ? col[0] : e.n[1] > 0.45 ? col[2] : col[1];
      for (let i = 0; i + 1 < us.length; i++) { const a = p(us[i]), b = p(us[i + 1]); K.quad('X', G, [...a, DNO], [...b, DNO], [...b, zKN(KN, b[1])], [...a, zKN(KN, a[1])], c); }
    }
  };
  const pas = (h, v, k, col, a = 0, b = L) => K.box(G, a, b, -k, 0.02, h, h + v, col);            // římsa / kordon na průčelí
  const okna = (A, B, poz, rady, sirka, o = {}) => K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka, rady, sklo: SKLO, ram: BILA, ramS: 0.13, parapet: true, pricle: BILA, ...o });
  // vikýř na uliční střeše: líc v t, spodek h0, zeď do h1, sedlová stříška v
  const vikyr = (KN, s, t, sir, h0, h1, v, zed, str, o = {}) => {
    let td = t; while (td < t + 5 && zKN(KN, td) < h1 + v * 0.6) td += 0.2;
    K.box(G, s - sir / 2, s + sir / 2, t, td, h0, h1, zed);
    K.sedlo(G, s - sir / 2, s + sir / 2, t, td, h1, v, str, { osa: 't', presah: 0.18, stit: zed });
    K.okna(G, [s - sir / 2, t], [s + sir / 2, t], { pocet: 1, sirka: sir * 0.55, rady: [[h0 + 0.35, h1 - 0.15]], sklo: SKLO, ram: o.ram || BILA, ramS: 0.1, parapet: false, pricle: BILA });
  };
  const komin = (KN, s, t, b, d, v, col) => { const h = zKN(KN, t); K.box(G, s - b / 2, s + b / 2, t - d / 2, t + d / 2, h - 0.8, h + v, col, { top: '#4b4844' }); K.box(G, s - b / 2 - 0.08, s + b / 2 + 0.08, t - d / 2 - 0.08, t + d / 2 + 0.08, h + v - 0.3, h + v - 0.12, K.sv(col, 0.85)); };
  const svetlik = (KN, s, t) => { const S = { ...G, P: (a, b, h) => G.P(a, b, zKN(KN, b) + h) }; K.box(S, s - 0.4, s + 0.4, t - 0.55, t + 0.55, 0, 0.1, '#6b7076', { top: SKLO }); };
  // okna na zadní straně ke svahu (odhad)
  const zadni = (P, rady, o = {}) => { for (const e of K.hrany(G, P)) if (e.n[1] > 0.45 && e.L > 2) { const n = Math.max(1, Math.round(e.L / 2.7)); okna(e.A, e.B, Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n), rady, 1.0, o); } };
  const balkon = (u0, u1, h, hl, zab, col) => {                                                  // deska a tyčové zábradlí na průčelí
    K.box(G, u0, u1, -hl, 0, h - 0.18, h, col, { dno: true });
    K.box(G, u0, u1, -hl, -hl + 0.06, h + 0.92, h + 1.0, zab); K.box(G, u0, u0 + 0.05, -hl, 0, h + 0.92, h + 1.0, zab); K.box(G, u1 - 0.05, u1, -hl, 0, h + 0.92, h + 1.0, zab);
    for (let u = u0 + 0.02; u < u1; u += 0.32) K.box(G, u, u + 0.06, -hl, -hl + 0.05, h, h + 0.95, zab);
  };
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.2), A = [0, 0], B = [L, 0];
  const ZED = '#e9dec4', BILA = '#f1ead8', RUZ = '#dcb9ac', STR = '#cfa99b', SKLO = '#3d4753', ZAB = '#38393c';
  const KN = [[0, 21.2], [4.6, 23.8], [11.0, 21.0], [12.2, 20.8]];
  hmota(P, KN, [STR, '#9c6a5c', '#9c6a5c'], [ZED, '#dfd3ba', '#d9ccb2']);
  K.box(G, 7.0, 11.0, 5.4, 10.4, 20.5, 24.4, '#d9ccb2'); K.sedlo(G, 7.0, 11.0, 5.4, 10.4, 24.4, 1.2, '#9c6a5c', { osa: 's', presah: 0.15, stit: '#d9ccb2' });
  // ===== průčelí
  pas(DNO, 5.9 - DNO, 0.06, '#b7ada0'); pas(5.9, 3.5, 0.05, RUZ); pas(9.4, 0.3, 0.25, BILA); pas(13.35, 0.18, 0.14, BILA); pas(17.15, 0.18, 0.14, BILA); pas(20.3, 0.35, 0.2, BILA); pas(20.65, 0.45, 0.5, BILA);
  const OSY = [1.4, 3.5, 5.56, 7.6, 9.7];
  K.okna(G, A, B, { pozice: OSY, pocet: 5, sirka: 1.4, rady: [[6.2, 8.2]], oblouk: 'pul', sklo: '#2f3843', ram: ZED, ramS: 0.2, parapet: false, sviti: 0.8, od: 0.09 });
  for (const u of [2.45, 4.53, 6.58, 8.65]) for (const [a, b] of [[10.0, 13.1], [13.8, 16.9], [17.6, 20.2]]) K.box(G, u - 0.3, u + 0.3, -0.04, 0, a, b, RUZ);
  okna(A, B, OSY, [[10.3, 12.5], [14.2, 16.3], [17.9, 19.7]], 1.05, { ramS: 0.18 });
  for (const u of OSY) for (const h of [12.8, 16.6]) K.box(G, u - 0.75, u + 0.75, -0.2, 0, h, h + 0.18, BILA);
  for (const h of [9.9, 13.7]) { balkon(4.4, 6.7, h, 0.95, ZAB, BILA); for (const u of [4.7, 6.4]) K.box(G, u - 0.15, u + 0.15, -0.6, 0, h - 0.75, h - 0.18, BILA); }
  balkon(0.4, 2.4, 9.9, 0.95, ZAB, BILA);
  for (const s of [2.0, 5.3, 8.8]) vikyr(KN, s, 0.8, 1.3, 21.5, 22.7, 0.55, BILA, '#b98a7c');
  svetlik(KN, 3.6, 7.0); komin(KN, 0.6, 5.2, 0.8, 0.6, 1.4, '#c9bda6'); komin(KN, 6.4, 5.4, 0.8, 0.6, 1.8, '#c9bda6');
  zadni(P, [[6.4, 8.2], [10.3, 12.2], [14.2, 16.0], [17.9, 19.6]]);
}
