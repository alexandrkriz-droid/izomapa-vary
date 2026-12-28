// Zadní trakt domu Mariánskolázeňská 698 (bez adresy, oid 62fd8ed1 + 32c25090): prosté světle žluté křídlo ve svahu, skoro rovná
// šedá plechová střecha s několika komínky, u západní stěny světlá terasa se schody. Bez fotky: podle ortofota a laseru ČÚZK
// (střecha 411 m n. m. = asi 3 m nad střechou domu 698). Rámec G jako u domu 698: s podél ulice, t do svahu, h nad ulicí.
export default function (M, K) {
  const ZED = '#dccb9f', DET = '#ebe3cd', SKLO = '#3f4750', PLECH = '#757b80', SVETLA = '#c9c4b6';
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (p) => [p[0] - OX, p[1] - OY];
  const A0 = w([1501.07, 477.81]), B0 = w([1534.11, 462.56]), ANG = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]), L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
  const G = K.svet.sub(A0[0], A0[1], ANG, 12.1 - M.g), DNO = K.dno - (12.1 - M.g);   // h = výška nad 12.1 (úroveň ulice v mapě)
  const ul = (s) => K.vyskaF(G, s, -1.5);                            // chodník před průčelím (ulice v mapě stoupá k východu)
  // tělo domu pod střechou s profilem [[t, h], …]: stěny po hranách až ke střeše, střecha po pásech
  const vyskaT = (R, t) => { if (t <= R[0][0]) return R[0][1]; for (let i = 1; i < R.length; i++) if (t <= R[i][0]) return R[i - 1][1] + (R[i][1] - R[i - 1][1]) * (t - R[i - 1][0]) / (R[i][0] - R[i - 1][0]); return R[R.length - 1][1]; };
  const orez = (P, t, k) => { const o = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length], da = (a[1] - t) * k, db = (b[1] - t) * k; if (da >= 0) o.push(a); if (da * db < 0) { const u = da / (da - db); o.push([a[0] + (b[0] - a[0]) * u, t]); } }); return o; };
  const telo = (P, R, barvaZdi, barvyStrech) => {
    P.forEach((a, i) => {
      const b = P[(i + 1) % P.length], c = barvaZdi(i), us = [0, 1];
      for (const [t] of R) if ((a[1] - t) * (b[1] - t) < 0) us.push((t - a[1]) / (b[1] - a[1]));
      us.sort((x, y) => x - y);
      for (let j = 0; j + 1 < us.length; j++) { const p = us[j], q = us[j + 1], X = [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p], Y = [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; K.quad('X', G, [...X, DNO], [...Y, DNO], [...Y, vyskaT(R, Y[1])], [...X, vyskaT(R, X[1])], c); }
    });
    for (let i = 0; i + 1 < R.length; i++) {
      const Q = orez(orez(P, R[i][0], 1), R[i + 1][0], -1); if (Q.length < 3) continue;
      const hh = [R[i][1], R[i + 1][1]], aw = [1, G.P(0, 0, Math.max(...hh))[1], G.P(0, 0, Math.min(...hh))[1], 0];
      for (let j = 1; j + 1 < Q.length; j++) K.tri('R', G, ...[Q[0], Q[j], Q[j + 1]].map((q) => [q[0], q[1], vyskaT(R, q[1]) + 0.03]), barvyStrech[i], barvyStrech[i] === PLECH ? undefined : aw);
    }
  };
  const okno = (u, h0, h1, o = {}) => K.okna(G, [0, 0], [L, 0], { pozice: [u], pocet: 1, sirka: 1.05, rady: [[h0, h1]], sklo: SKLO, ram: DET, ramS: 0.14, pricle: '#eceae2', sviti: 0.3, ...o });
  // otvor v přízemí stojící na chodníku (kde je ulice výš, je nižší)
  const vchod = (u, sir, h1, o = {}) => { const h0 = Math.max(0, ul(u)) + (o.sokl || 0.02); if (h1 - h0 > 0.7) okno(u, h0, h1, { sirka: sir, parapet: false, pricle: null, ...o }); };
  const p = (x, y) => G.st(...w([x, y]));
  const S0 = 10.75, S1 = 26.9, T0 = 13.12, T1 = p(1530.68, 497.14)[1], V = 26.6, R = [[T0, V], [T1 + 0.1, V - 0.6]];
  const P = [[S0 + 1.6, T0], [S1, T0], [S1, T1], [S0 + 1.6, T1]];       // západní pruh 1,6 m patří terase
  telo(P, R, (i) => K.sv(ZED, [0.97, 0.95, 0.9, 1][i]), [PLECH]);
  K.rimsa(G, P, V - 0.75, 0.3, 0.2, DET);
  for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4]; K.tram(G, [...a, vyskaT(R, a[1]) + 0.1], [...b, vyskaT(R, b[1]) + 0.1], 0.25, 0.25, K.sv(PLECH, 0.8)); }
  // okna: jen patra nad terénem svahu
  const patra = [8.0, 11.2, 14.4, 17.6, 20.8, 23.4];
  const rada = (A, B, n) => { const L1 = Math.hypot(B[0] - A[0], B[1] - A[1]); for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, z = K.vyskaF(G, A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k); K.okna(G, A, B, { pozice: [L1 * k], pocet: 1, sirka: 1.05, rady: patra.filter((h) => h > z + 0.8).map((h) => [h, h + 1.6]), sklo: SKLO, ram: DET, ramS: 0.13, pricle: '#e9e6da', sviti: 0.25 }); } };
  rada(P[3], P[0], 5); rada(P[1], P[2], 5); rada(P[2], P[3], 4);
  K.okna(G, P[0], P[1], { pocet: 5, okraj: 1.4, sirka: 1.0, rady: [[24.2, 25.4]], sklo: SKLO, ram: DET, ramS: 0.12 });
  // terasa se schody u západní stěny
  const zt = Math.max(K.vyskaF(G, S0, T0 + 4), K.vyskaF(G, S0, T0 + 9)) + 0.6;
  K.box(G, S0, S0 + 1.6, T0, T0 + 9.5, DNO, zt, SVETLA); K.box(G, S0, S0 + 0.15, T0, T0 + 9.5, zt, zt + 0.95, K.sv(SVETLA, 1.08));
  K.schody(G.sub(S0 + 0.8, T0 + 9.5, Math.PI / 2), 0, 4.5, -0.8, 0.8, DNO, K.vyskaF(G, S0 + 0.8, T0 + 14) + 0.3, 8, SVETLA);
  // komínky a výlez
  for (const [s, t, v] of [[15.0, 17.5, 1.1], [18.6, 15.0, 0.9], [21.4, 20.5, 1.2], [24.8, 17.0, 0.9], [23.2, 26.0, 1.1]]) K.box(G, s - 0.35, s + 0.35, t - 0.35, t + 0.35, V - 0.7, V + v, '#a89a86', { top: '#5e5a54' });
  K.box(G, 16.6, 18.4, 21.8, 23.6, V - 0.7, V + 0.5, K.sv(PLECH, 1.1), { top: K.sv(PLECH, 1.2) });
}
