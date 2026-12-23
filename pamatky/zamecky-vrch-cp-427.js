// Zámecký vrch 8/427: nejvyšší dům řady. Krémově bílá, bohatě štukovaná fasáda se 4 osami, dva černé kované balkony na konzolách před
// středními osami, nad okny 2. patra červené stříšky, strmá tmavá mansarda se 4 vikýři. Podle 148 (fotky/02), 095 (fotky/01),
// ortofota (4 vikýře, tmavá krytina) a laseru (lom mansardy 24,0, hřeben 28,0). Holá štítová zeď nad č. p. 2062 je vidět na 148.
// Počet os vychází z vikýřů a šikmých fotek, parter a zadní strana = odhad.
// Rámec G: s podél průčelí od SZ k JV, t od ulice ke svahu, h = výška v m n. m. − 392,6 (přímo laser DMP 1G); celý dům je posunutý
// o 3,0 m nahoru, protože vyhlazený terén mapy tu leží o tolik výš než skutečná ulice.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1467.6, 1100.66), ANG = Math.atan2(1095.48 - 1100.66, 1474.27 - 1467.6), L = 8.45;
  const G = K.svet.sub(O[0], O[1], ANG, 3.0 - M.g), DNO = M.b - 3.0;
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
  const ZED = '#e2d9c8', BILA = '#f0eadd', BOK = '#cfc3ae', STR = '#4d4a4c', SKLO = '#3d4753', ZAB = '#303134', CERV = '#a35445';
  const KN = [[0, 20.9], [1.1, 24.1], [6.0, 28.0], [11.4, 24.6], [12.9, 21.0]];
  hmota(P, KN, [STR, '#5d646b', '#474a50', '#474a50'], [ZED, BOK, '#d8ccb8']);
  // ===== průčelí
  pas(DNO, 5.8 - DNO, 0.06, '#a39a8c'); K.pasy(G, A, B, 5.8, 9.2, 0.55, '#c9bda8');
  pas(9.2, 0.3, 0.25, BILA); pas(13.1, 0.2, 0.18, BILA); pas(16.9, 0.2, 0.18, BILA); pas(19.9, 0.35, 0.2, BILA); pas(20.3, 0.6, 0.6, BILA);
  for (let u = 0.4; u < L - 0.2; u += 0.62) K.box(G, u - 0.1, u + 0.1, -0.45, 0, 19.85, 20.3, BILA);
  const OSY = [1.15, 3.2, 5.25, 7.3];
  okna(A, B, OSY, [[6.3, 8.6]], 1.05, { oblouk: 'seg', sviti: 0.6, parapet: false });
  okna(A, B, OSY, [[9.9, 12.2], [13.7, 15.9], [17.4, 19.3]], 1.05, { ramS: 0.2 });
  for (const u of OSY) {
    K.profil(G, [u - 0.8, 0], [u + 0.8, 0], [[0, 12.5], [1.6, 12.5], [0.8, 13.0]], 0.2, BILA, { od: 0 });
    K.box(G, u - 0.75, u + 0.75, -0.3, 0, 16.2, 16.35, BILA); K.sedlo(G, u - 0.7, u + 0.7, -0.3, 0.1, 16.35, 0.45, CERV, { osa: 't', presah: 0.05, stit: BILA });
  }
  for (const u of [0.12, 2.17, 4.22, 6.27, 8.33]) K.box(G, u - 0.13, u + 0.13, -0.1, 0, 9.5, 19.9, BILA);
  for (const h of [9.65, 13.4]) { balkon(2.2, 6.25, h, 1.0, ZAB, BILA); for (const u of [2.5, 4.22, 5.95]) K.box(G, u - 0.18, u + 0.18, -0.65, 0, h - 0.9, h - 0.18, BILA); }
  for (const s of OSY) { K.box(G, s - 0.6, s + 0.6, 0.15, 1.6, 20.9, 23.0, BILA); K.sedlo(G, s - 0.6, s + 0.6, 0.15, 2.4, 23.0, 0.7, STR, { osa: 't', presah: 0.15, stit: BILA }); K.okna(G, [s - 0.6, 0.15], [s + 0.6, 0.15], { pocet: 1, sirka: 0.65, rady: [[21.3, 22.5]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false }); }
  komin(KN, 8.0, 6.2, 0.7, 1.4, 1.3, '#c2b7a4'); komin(KN, 0.6, 6.6, 0.7, 1.2, 1.3, '#c2b7a4');
  svetlik(KN, 3.0, 8.4); svetlik(KN, 5.6, 8.4);
  zadni(P, [[6.3, 8.2], [9.9, 11.8], [13.7, 15.5], [17.4, 19.1]]);
}
