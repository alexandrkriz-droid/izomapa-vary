// Zámecký vrch 4/429 (dům s deskou Jánose Aranye): bledě růžová fasáda, sytěji růžové šambrány, šedý kamenný sokl, 4 osy, přízemí + 2 patra,
// strmá skoro černá mansarda se dvěma dvojitými obloukovými vikýři v růžovém rámu; volný JV štít se dvěma balkony; vzadu terasa.
// Podle fotek Commons 01–09, ortofota a laseru (lom mansardy 19,2, hřeben 21,0; okap 15,4 z poměru zdi a střechy na 02).
// Rámec G: s podél průčelí od SZ k JV, t od ulice ke svahu, h = výška v m n. m. − 392,6 (přímo laser DMP 1G); celý dům je posunutý
// o 0,25 m nahoru, protože vyhlazený terén mapy tu leží o tolik výš než skutečná ulice.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1487.47, 1085.55), ANG = Math.atan2(1078.8 - 1085.55, 1493.93 - 1487.47), L = 9.34;
  const G = K.svet.sub(O[0], O[1], ANG, 0.25 - M.g), DNO = M.b - 0.25;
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
  const ZED = '#e9cdc8', BILA = '#d49a94', STUK = '#dba7a0', STR = '#3d3a3c', SOKL = '#9c9b95', SKLO = '#39424d', RAM = '#5a4038', ZAB = '#4a3a38';
  const KN = [[0, 15.4], [1.0, 19.2], [4.8, 21.1], [8.6, 19.0], [9.75, 15.4]];
  hmota(P, KN, [STR, '#4a4648', '#4a4648', STR], [ZED, ZED, '#e2bcb6']);
  // ===== průčelí
  pas(DNO, 6.7 - DNO, 0.06, SOKL); pas(15.0, 0.4, 0.4, STUK); pas(14.75, 0.25, 0.15, STUK);
  const OSY = [1.15, 3.5, 5.85, 8.15];
  okna(A, B, OSY, [[7.3, 9.0]], 1.0, { ramS: 0.2, pricle: RAM, vynech: [1] });
  okna(A, B, OSY, [[10.2, 12.0], [13.0, 14.6]], 1.0, { ramS: 0.2, pricle: RAM });
  for (const u of OSY) for (const h of [9.9, 12.7]) { K.box(G, u - 0.75, u + 0.75, -0.22, 0, h, h + 0.16, BILA); for (const d of [-0.55, 0.55]) K.box(G, u + d - 0.08, u + d + 0.08, -0.15, 0, h - 0.3, h, BILA); }
  K.dvere(G, A, B, 3.5, 1.05, 8.8, { h0: 6.1, barva: '#4a2c24', ram: BILA, ramS: 0.2, od: 0.08 });
  K.profil(G, [2.7, 0], [4.3, 0], [[0, 9.05], [0.15, 9.05], [0.45, 9.4], [0.8, 9.5], [1.15, 9.4], [1.45, 9.05], [1.6, 9.05], [1.6, 9.2], [1.15, 9.6], [0.8, 9.7], [0.45, 9.6], [0, 9.2]], 0.6, BILA, { od: 0 });
  // dvojité obloukové vikýře v mansardě (ulice i zadní strana)
  const vik = (s, z) => {
    const F = z ? G.sub(s, 9.35, Math.PI) : G.sub(s, 0.35), ob = Array.from({ length: 9 }, (_, i) => { const k = 1 - i / 8; return [2.3 * k, 18.0 + Math.sin(Math.PI * k) * 0.7]; });
    K.profil(F, [-1.15, 0], [1.15, 0], [[0, 15.9], [2.3, 15.9], ...ob], 2.4, ZED, { od: -2.4, bok: STR });
    K.lem(F, [-1.15, 0], [1.15, 0], ob.slice().reverse(), BILA, 0.14, 0.3, -0.1);
    okna2(F, [-1.15, 0], [1.15, 0]);
  };
  const okna2 = (F, a, b) => K.okna(F, a, b, { pozice: [0.65, 1.65], pocet: 2, sirka: 0.75, rady: [[16.4, 17.9]], sklo: SKLO, ram: '#efe4e0', ramS: 0.1, parapet: false, pricle: '#efe4e0' });
  vik(2.4, 0); vik(6.9, 0); vik(1.6, 1); vik(4.7, 1); vik(7.8, 1);
  // ===== jihovýchodní štít: dvě osy vpravo, dlouhý balkon a malý balkon nad ním, tmavý lem střechy
  for (const e of K.hrany(G, P)) if (e.n[0] > 0.8 && e.L > 5) {
    okna(e.A, e.B, [4.2, 6.2], [[12.7, 14.7], [16.3, 17.8]], 0.9, { ramS: 0.18, pricle: RAM });
    const F = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]));
    for (const [a, b, h, k] of [[3.2, 7.2, 12.6, 0.9], [3.6, 4.8, 16.2, 0.45]]) { K.box(F, a, b, -k, 0, h - 0.18, h, BILA, { dno: true }); K.box(F, a, b, -k, -k + 0.05, h + 0.9, h + 1.0, ZAB); for (let u = a; u < b; u += 0.28) K.box(F, u, u + 0.05, -k, -k + 0.05, h, h + 0.95, ZAB); }
    K.profil(G, e.A, e.B, [[0, 9.6], [e.L, 9.6], [e.L, 9.75], [0, 9.75]], 0.08, STUK, { od: 0 });
    K.lem(G, e.A, e.B, [[0, 15.4], [1.0, 19.2], [4.8, 21.1], [8.6, 19.0], [e.L, 15.4]], STR, 0.16, 0.35, -0.15);
  }
  komin(KN, 0.7, 5.0, 0.6, 0.6, 1.2, '#b9b2a8'); komin(KN, 7.4, 5.0, 0.6, 0.6, 1.0, '#b9b2a8');
  for (const e of K.hrany(G, P)) if (e.n[1] > 0.8 && e.L > 5) { okna(e.A, e.B, [1.6, 4.2, 6.8, 9.6].filter((u) => u < e.L - 0.6), [[10.2, 12.0], [13.0, 14.6]], 1.0, { ramS: 0.2, pricle: RAM }); K.quad('X', G, [e.A[0], e.A[1] + 0.06, DNO], [e.B[0], e.B[1] + 0.06, DNO], [e.B[0], e.B[1] + 0.06, 9.0], [e.A[0], e.A[1] + 0.06, 9.0], '#a9a49b'); }
}
