// Zámecký vrch 16/425: jižní konec řady u lékárny. Krémově bílá fasáda s béžovými lizénami a sgrafitovým pásem s kosočtverci, 5 os,
// tmavě hnědý dřevěný výklad přes celý parter, 2 patra, tašková střecha se 3 velkými vikýři.
// Podle ulice/zamecky-vrch 058 (rešeršér ho měl u 2164): vlevo sousedí vyšší okrový dům = 2164, vpravo je volný štít, tři vikýře sedí
// s ortofotem a výška průčelí s laserem (okap 19,0, hřeben 23,0). Jižní štít a zadní strana = odhad. Nápisy vynechány.
// Rámec G: s podél průčelí od SZ k JV, t od ulice ke svahu, h = výška v m n. m. − 392,6 (přímo laser DMP 1G); celý dům je posunutý
// o 2,85 m nahoru, protože vyhlazený terén mapy tu leží o tolik výš než skutečná ulice.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1446.58, 1128.62), ANG = Math.atan2(1119.58 - 1128.62, 1450.87 - 1446.58), L = 10.01;
  const G = K.svet.sub(O[0], O[1], ANG, 2.85 - M.g), DNO = M.b - 2.85;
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
  const ZED = '#ebe5d6', BILA = '#f2eee4', BEZ = '#c9a987', STR = '#a86a4e', VIK = '#c4673f', SKLO = '#3d4753', DREVO = '#4b2a22';
  const KN = [[0, 19.0], [5.7, 23.0], [13.6, 18.5]], PH = orez(P, ([, t]) => t - 13.6), PT = orez(P, ([, t]) => 13.6 - t);
  hmota(PH, KN, [STR, '#8a5847'], [ZED, '#e4dcca', '#ddd3bf']);
  if (PT.length > 2) K.hranol(G, PT, DNO, 6.0, '#9c9484', { vicko: '#8f8b80' });
  // ===== průčelí
  pas(DNO, 7.2 - DNO, 0.06, '#cbb595');
  pas(7.2, 3.6, 0.12, DREVO, 0.1, L - 0.1); pas(10.8, 0.25, 0.35, '#3c211b', 0.05, L - 0.05);
  okna(A, B, [2.2, 7.8], [[7.7, 9.9]], 2.4, { ram: '#6b3e30', pricle: null, parapet: false, sviti: 0.8, od: 0.16 });
  K.dvere(G, A, B, 5.0, 1.3, 9.7, { h0: 7.0, barva: '#2b1a16', ram: '#6b3e30', ramS: 0.15, od: 0.16 });
  K.box(G, 4.1, 5.9, -0.9, 0, 10.0, 10.45, '#5a4a44');
  const OSY = [1.35, 3.18, 5.0, 6.83, 8.65];
  okna(A, B, OSY, [[11.7, 13.6], [15.6, 17.4]], 1.0, { ramS: 0.16 });
  for (const h of [11.15, 14.05, 15.25, 17.7]) pas(h, 0.12, 0.07, BEZ, 0.35, L - 0.35);
  pas(17.95, 0.3, 0.08, BEZ, 0.35, L - 0.35); pas(18.35, 0.3, 0.25, BILA); pas(18.65, 0.35, 0.5, BILA);
  for (const u of [0.4, 2.27, 4.09, 5.92, 7.74, 9.6]) for (const [a, b] of [[11.2, 14.05], [15.3, 17.7]]) K.box(G, u - 0.06, u + 0.06, -0.07, 0, a, b, BEZ);
  for (const u of OSY) {                                             // kosočtvercový pás mezi patry
    K.box(G, u - 0.4, u + 0.4, -0.08, 0, 13.75, 14.0, BEZ);
    for (const d of [-1, 1]) { K.tram(G, [u + d * 0.9, -0.04, 14.2], [u, -0.04, 14.66], 0.08, 0.09, BEZ); K.tram(G, [u + d * 0.9, -0.04, 15.15], [u, -0.04, 14.66], 0.08, 0.09, BEZ); }
  }
  for (const s of [1.75, 5.0, 8.25]) vikyr(KN, s, 0.35, 1.7, 19.2, 20.7, 0.95, BILA, VIK);
  // ===== jižní štít (odhad) a zadní strana
  for (const e of K.hrany(G, PH)) if (e.n[0] > 0.8 && e.L > 5) {
    okna(e.A, e.B, [2.6, 6.0, 9.4], [[8.0, 9.7], [11.7, 13.4], [15.6, 17.2]], 0.95, { ramS: 0.12 });
    okna(e.A, e.B, [4.7, 7.0], [[19.0, 20.3]], 0.8, { ramS: 0.12 });
    K.lem(G, e.A, e.B, [[0, 19.05], [5.7, 23.0], [e.L, 18.7]], '#8a5847', 0.18, 0.35, -0.1);
  }
  K.box(G, 6.6, 9.4, 10.2, 13.6, 17.5, 20.6, '#ddd3bf'); K.sedlo(G, 6.6, 9.4, 9.2, 13.6, 20.6, 1.1, VIK, { osa: 't', presah: 0.2, stit: '#ddd3bf' });
  komin(KN, 9.2, 6.6, 0.9, 0.6, 1.3, '#b9ad9b'); komin(KN, 0.6, 7.0, 0.8, 0.6, 1.3, '#b9ad9b');
  svetlik(KN, 2.6, 8.5); svetlik(KN, 4.6, 8.5);
  zadni(PH, [[8.0, 9.8], [11.7, 13.5], [15.6, 17.3]]);
}
