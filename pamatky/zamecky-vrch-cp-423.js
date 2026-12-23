// Zámecký vrch 18/423, lékárna St. Maria: severní konec řady tří domů. Sytě meruňková fasáda se smetanovými šambránami a frontony,
// 5 os do ulice, 4 osy v severním štítu, obloukový parter se soklem, nárožní sloupky, sedlová hnědá střecha se 3 vikýři.
// Podle fotek Commons 01–03, ortofota (3 vikýře, střešní okna) a laseru (okap 22,6, hřeben 26,0). Nápisy vynechány.
// Rámec G: s podél průčelí od SZ k JV, t od ulice ke svahu, h = výška v m n. m. − 392,6 (přímo laser DMP 1G); celý dům je posunutý
// o 1,8 m nahoru, protože vyhlazený terén mapy tu leží o tolik výš než skutečná ulice.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1437.23, 1148.44), ANG = Math.atan2(1136.77 - 1148.44, 1442.8 - 1437.23), L = 12.93;
  const G = K.svet.sub(O[0], O[1], ANG, 1.8 - M.g), DNO = M.b - 1.8;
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
  const ZED = '#d98a52', BILA = '#eed9ac', SOKL = '#a7a29a', STR = '#6b564d', SKLO = '#3d4753', OKNO = '#ece8de';
  const KN = [[0, 22.7], [5.6, 26.0], [11.9, 22.6]];
  hmota(P, KN, [STR, '#604c44'], [ZED, ZED, '#cf834e']);
  pas(DNO, 8.0 - DNO, 0.05, SOKL); pas(11.55, 0.22, 0.14, BILA); pas(15.4, 0.16, 0.12, BILA); pas(19.05, 0.16, 0.12, BILA); pas(22.25, 0.35, 0.35, '#5a4a43');
  // ===== průčelí do ulice
  const OSY = [1.75, 4.1, 6.5, 8.9, 11.2], P4 = [1.6, 4.4, 7.4, 10.2];
  const patra = (A, B, osy, sir) => {
    okna(A, B, osy, [[12.1, 14.4], [15.75, 18.0], [19.4, 21.4]], sir, { pricle: OKNO, ramS: 0.2 });
    okna(A, B, osy, [[8.3, 10.0]], sir, { oblouk: 'pul', pricle: OKNO, ramS: 0.2, sviti: 0.7 });
    const D = [(B[0] - A[0]), (B[1] - A[1])], l = Math.hypot(...D);
    for (const u of osy) for (const h of [18.3, 21.65]) { const q = (v) => [A[0] + D[0] * v / l, A[1] + D[1] * v / l]; K.profil(G, q(u - sir * 0.85), q(u + sir * 0.85), [[0, h], [sir * 1.7, h], [sir * 0.85, h + 0.5]], 0.2, BILA, { od: 0 }); }
  };
  patra(A, B, OSY, 1.15);
  for (const u of [4.1, 6.5, 8.9]) K.dvere(G, A, B, u, 1.1, 10.0, { h0: 7.4, oblouk: 'pul', barva: '#4a5560', ram: BILA, ramS: 0.2, od: 0.08 });
  // ===== severní štít: 4 osy, dvojice oken a tři ovály, zděný lem a nárožní sloupky
  const S0 = P.reduce((a, b) => (b[0] < a[0] ? b : a)), SA = [S0[0], S0[1]], SB = [0, 0], SL = Math.hypot(SA[0], SA[1]);
  patra(SA, SB, P4.map((u) => u * SL / 11.9), 0.95);
  okna(SA, SB, [SL / 2 - 0.75, SL / 2 + 0.75], [[22.6, 24.0]], 0.8, { pricle: OKNO });
  for (const [u, h] of [[2.4, 22.3], [SL - 2.4, 22.3]]) K.okna(G, SA, SB, { pozice: [u], pocet: 1, sirka: 0.5, rady: [[h - 0.35, h + 0.35]], sklo: SKLO, ram: BILA, ramS: 0.22, parapet: false });
  for (const h of [11.55, 15.4, 19.05]) K.profil(G, SA, SB, [[0, h], [SL, h], [SL, h + 0.18], [0, h + 0.18]], 0.12, BILA, { od: 0 });
  K.lem(G, SA, SB, [[0, 22.65], [SL - 5.6, 26.05], [SL, 22.75]], '#7a5a48', 0.25, 0.4, -0.35);
  K.box(G.sub(...[(SA[0]) * 0.47, SA[1] * 0.47]), -0.5, 0.3, -0.5, 0.5, 25.6, 26.7, ZED, { top: '#7a5a48' });
  for (const [s, t] of [[0, 0], SA]) { K.valec(G, s, t, 0.34, 15.2, 24.2, 8, BILA); K.jehlan(G, s, t, 0.12, 0.36, 14.6, 15.2, 8, BILA, { buf: 'X' }); K.valec(G, s, t, 0.48, 24.2, 24.6, 8, K.sv(BILA, 0.95)); }
  // ===== střecha a zadní strana
  for (const s of [3.6, 6.8, 10.0]) vikyr(KN, s, 0.9, 1.7, 23.0, 24.4, 0.75, ZED, '#5f4b43', { ram: ZED });
  svetlik(KN, 2.4, 4.2); svetlik(KN, 5.2, 4.2); svetlik(KN, 8.4, 4.2);
  komin(KN, 12.2, 6.4, 0.8, 0.6, 1.4, '#9a6a4c');
  zadni(P, [[8.4, 10.4], [12.1, 14.2], [15.75, 17.8], [19.4, 21.3]], { pricle: OKNO });
}
