// Zámecký vrch 2164: prostřední dům řady vedle lékárny. Béžovookrová fasáda, 4 osy, parter a 3 patra s ozdobnými nadokenními římsami,
// oranžová tašková střecha se 2 vikýři; vzadu dva příčné valbové vikýře s oranžovou krytinou.
// Podle ulice/zamecky-vrch 060 (dům hned vpravo od lékárny) a ortofota. Fotka 058 (ESCADA) NENÍ tento dům, ale č. p. 425.
// Laser (okap 18,3, hřeben 23,0) je starší než dnešní nástavba: na 060 i 058 dům převyšuje č. p. 425 zhruba o 2 m, proto okap 20,8 a hřeben 24,6.
// Rámec G: s podél průčelí od SZ k JV, t od ulice ke svahu, h = výška v m n. m. − 392,6 (přímo laser DMP 1G); celý dům je posunutý
// o 2,3 m nahoru, protože vyhlazený terén mapy tu leží o tolik výš než skutečná ulice.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1442.8, 1136.77), ANG = Math.atan2(1128.62 - 1136.77, 1446.58 - 1442.8), L = 8.98;
  const G = K.svet.sub(O[0], O[1], ANG, 2.3 - M.g), DNO = M.b - 2.3;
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
  const ZED = '#d9bd84', BILA = '#ecdcb4', STR = '#c9663a', SKLO = '#3d4753', DREVO = '#5b4030';
  const KN = [[0, 20.8], [5.8, 24.6], [12.8, 20.2]], PH = orez(P, ([, t]) => t - 12.8), PT = orez(P, ([, t]) => 12.8 - t);
  hmota(PH, KN, [STR, '#a9573a'], [ZED, K.sv(ZED, 0.97), '#cdb283']);
  if (PT.length > 2) K.hranol(G, PT, DNO, 6.0, '#9c9484', { vicko: '#8f8b80' });                     // nízká terasa vzadu (laser: za t 12,8 už jen terén)
  pas(DNO, 7.5 - DNO, 0.05, '#8d857a'); pas(10.2, 0.45, 0.12, BILA); pas(14.0, 0.14, 0.1, BILA); pas(17.3, 0.14, 0.1, BILA); pas(20.1, 0.35, 0.18, BILA); pas(20.45, 0.35, 0.45, BILA);
  const OSY = [1.3, 3.42, 5.55, 7.68];
  okna(A, B, OSY, [[11.0, 12.9], [14.5, 16.3], [17.9, 19.6]], 1.05, { ramS: 0.18, pricle: '#f0ece2' });
  for (const u of OSY) { for (const h of [13.15, 16.55]) K.box(G, u - 0.75, u + 0.75, -0.16, 0, h, h + 0.16, BILA); K.box(G, u - 0.4, u + 0.4, -0.1, 0, 13.3, 13.65, BILA); K.box(G, u - 0.4, u + 0.4, -0.1, 0, 16.7, 17.0, BILA); }
  okna(A, B, [2.0, 7.0], [[7.9, 9.8]], 2.2, { ram: DREVO, pricle: null, parapet: false, sviti: 0.8 });
  K.dvere(G, A, B, 4.5, 1.2, 9.7, { h0: 7.2, barva: DREVO, ram: DREVO, ramS: 0.15, od: 0.06 });
  for (const s of [2.3, 6.6]) vikyr(KN, s, 0.6, 1.7, 21.1, 22.6, 0.8, ZED, '#bf5f36', { ram: BILA });
  for (const s of [2.4, 6.5]) { K.box(G, s - 1.5, s + 1.5, 8.6, 12.9, 19.5, 22.4, '#cdb283'); K.sedlo(G, s - 1.5, s + 1.5, 8.0, 12.9, 22.4, 1.1, '#bf5f36', { osa: 't', presah: 0.2, valba: [0, 1.4], stit: '#cdb283' }); }
  komin(KN, 8.4, 5.2, 0.7, 0.7, 1.6, '#4a4a4c');
  zadni(PH, [[8.0, 9.8], [11.2, 13.0], [14.5, 16.3], [17.6, 19.3]]);
}
