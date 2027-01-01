// Moravská 2088: novostavba na východní straně náměstí Svobody za kostelem, v datech jeden půdorys, ve skutečnosti tři části.
// 1) Jižní dům: krémový parter s výkladci přes dvě úrovně; část k náměstí broskvová se dvěma růžovými obloukovými rizality
//    a růžovým lichoběžníkovým arkýřem uprostřed, tmavá mansarda s obloučkovými vikýři; za lomem zelený díl se 4 špičatými
//    vikýři a na jižním konci růžovošedý domek s oranžovou střechou a 2 vikýři. 2) Nízká bílá terasa. 3) Severní broskvový dům
//    o 3 patrech s růžovým parterem, mansardou s obloučkovými vikýři a kulatou nárožní věžičkou.
// Podle fotky 184 (celá čtvrť shora od západu), 102 (jižní konec), ortofota a laseru (hřeben ~417–418 m n. m.).
// Rámec W: osy světa, h = výška mapy; uliční rámce GA (k náměstí), GB (k Moravské), GC (severní dům).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];   // světové (json) -> místní
  // ořez polygonu polorovinou f >= 0
  const orez = (P, f) => P.flatMap((A, i) => {
    const B = P[(i + 1) % P.length], a = f(A), b = f(B), o = a >= 0 ? [A] : [];
    if ((a > 0 && b < 0) || (a < 0 && b > 0)) { const k = a / (a - b); o.push([A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]); }
    return o;
  });
  // střecha = spodní obálka rovin [a, b, c, barva] (h = a·s + b·t + c) nad polygonem P, na okrajích štítové zdi od výšky h0
  const strecha = (F, P, R, h0, stit) => {
    const v = (r, q) => r[0] * q[0] + r[1] * q[1] + r[2], mi = (q) => Math.min(...R.map((r) => v(r, q)));
    R.forEach((r, i) => {
      let Q = P;
      R.forEach((z, j) => { if (j !== i && Q.length > 2) Q = orez(Q, (q) => v(z, q) - v(r, q) + (j > i ? 1e-6 : -1e-6)); });
      if (Q.length < 3 || Math.abs(K.plocha(Q)) < 0.05) return;
      for (const [a, b, c] of TRI(Q)) K.tri('R', F, [...a, v(r, a)], [...b, v(r, b)], [...c, v(r, c)], r[3], [r[4] ? 1 : 0, F.P(0, 0, 42)[1], F.P(0, 0, 18)[1], 0]);
    });
    P.forEach((A, i) => {
      const B = P[(i + 1) % P.length], n = Math.max(1, Math.round(Math.hypot(B[0] - A[0], B[1] - A[1]) / 0.8)), p = (k) => [A[0] + (B[0] - A[0]) * k / n, A[1] + (B[1] - A[1]) * k / n];
      for (let k = 0; k < n; k++) { const a = p(k), b = p(k + 1), ha = mi(a), hb = mi(b); if (ha > h0 + 0.05 || hb > h0 + 0.05) K.quad('X', F, [...a, h0], [...b, h0], [...b, Math.max(h0, hb)], [...a, Math.max(h0, ha)], stit); }
    });
  };
  // rovina střechy stoupající od hrany A -> B (vnějšek vpravo) dovnitř se sklonem k, na hraně výška h
  const odHrany = (A, B, k, h, ...o) => { const l = Math.hypot(B[0] - A[0], B[1] - A[1]), a = -(B[1] - A[1]) / l * k, b = (B[0] - A[0]) / l * k; return [a, b, h - a * A[0] - b * A[1], ...o]; };
  // triangulace (ušní metoda) i pro nekonvexní půdorysy
  const TRI = (P0) => {
    const P = K.ccw(P0).filter((q, i, a) => Math.hypot(q[0] - a[(i + 1) % a.length][0], q[1] - a[(i + 1) % a.length][1]) > 1e-3), out = [];
    const cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    let guard = 200;
    while (P.length > 3 && guard--) {
      let ok = false;
      for (let i = 0; i < P.length; i++) {
        const a = P[(i + P.length - 1) % P.length], b = P[i], c = P[(i + 1) % P.length], z = cr(a, b, c);
        if (z < -1e-9 || P.some((q) => q !== a && q !== b && q !== c && cr(a, b, q) > 1e-6 && cr(b, c, q) > 1e-6 && cr(c, a, q) > 1e-6)) continue;
        if (z > 1e-9) out.push([a, b, c]);
        P.splice(i, 1); ok = true; break;
      }
      if (!ok) break;
    }
    if (P.length === 3) out.push([P[0], P[1], P[2]]);
    return out;
  };
  const oblouk = (L, h, v, n = 8) => [[0, h], [L, h], ...Array.from({ length: n - 1 }, (_, i) => { const k = (i + 1) / n; return [L * (1 - k), h + Math.sin(Math.PI * k) * v]; })];
  const W = K.ramec(0, 0, 0, 0), DNO = M.b - 0.5;
  const BROSK = '#e8cba6', RUZ = '#cf8f80', ZELEN = '#b9c08c', DOMEK = '#d6bdb0', PARTER = '#d9d0c0', BILA = '#efe8dc', SKLO = '#4a5560', VYKL = '#3b3a3c', BRID = '#4d5259', BRID2 = '#3c4147', ORANZ = '#c8703f', ZADNI = '#ddcbb0';
  const ram = (a, b) => { const A = w(...a), B = w(...b); return [K.ramec(A[0], A[1], 0, Math.atan2(B[1] - A[1], B[0] - A[0])), Math.hypot(B[0] - A[0], B[1] - A[1])]; };
  const a0 = [1636.54, 923.18], a1 = [1646.3, 910.2], b1 = [1656.69, 899.71], [GA, LA] = ram(a0, a1), [GB, LB] = ram(a1, b1), [GC, LC] = ram([1634.32, 955.76], [1632.6, 941.5]);
  const J = [a0, a1, b1, [1660.97, 905.37], [1661.2, 907.5], [1660.56, 910.19], [1652.98, 922.93], [1653.47, 925.54], [1646.77, 936.45], [1636.29, 930.17], [1638.33, 927.55], [1636.87, 926.43]].map((p) => w(...p));
  const S0 = 9.2, sB = (q) => GB.st(...q)[0];
  const okr = { sklo: SKLO, ram: BILA, ramS: 0.13, parapet: true, pricle: BILA };
  const radek = (G, L, poz, sir, rady, o = {}) => K.okna(G, [0, 0], [L, 0], { ...okr, pozice: poz, pocet: poz.length, sirka: sir, rady, ...o });
  const ter = (G, s) => K.vyska(...G.xy(s, -1.2));

  // ===== jižní dům: tmavá část (broskvová a zelená) + domek s oranžovou střechou
  const E = 31.3, D1 = orez(J, (q) => S0 - sB(q)), D2 = orez(J, (q) => sB(q) - S0);
  K.hranol(W, D1, DNO, E, BROSK, { vicko: false }); K.hranol(W, D2, DNO, E + 0.5, DOMEK, { vicko: false });
  const X = (p) => w(...p), zad = odHrany(X([1660.56, 910.19]), X([1652.98, 922.93]), 1.15, E, BRID, 1), cel = odHrany(X(a1), X(b1), 1.15, E, BRID, 1);
  strecha(W, D1, [odHrany(X(a0), X(a1), 2.6, E, BRID2, 1), odHrany(X(a0), X(a1), 0.85, E + 2.4, BRID, 1), cel, zad, odHrany(X([1653.47, 925.54]), X([1646.77, 936.45]), 1.15, E, BRID, 1),
    odHrany(X([1646.77, 936.45]), X([1636.29, 930.17]), 1.6, E, BRID, 1), odHrany(X([1636.87, 926.43]), X(a0), 2.0, E, BRID, 1), [0, 0, 39.8, BRID]], E, ZADNI);
  const po = (r) => [r[0], r[1], r[2] + 0.6, ORANZ, 1];
  strecha(W, D2, [po(cel), po(zad), odHrany(X([1656.69, 899.71]), X([1660.97, 905.37]), 9, E + 6, ORANZ, 1)], E + 0.5, DOMEK);
  const pas = (G, a, b, h0, h1, c, v = 0.06) => K.box(G, a, b, -v, 0.05, h0, h1, c);
  for (const [G, L, e] of [[GA, LA, E], [GB, S0, E], [GB, LB, E + 0.5]]) { const s = L === LB ? S0 : 0; pas(G, s, L, DNO, 21.0, PARTER, 0.1); pas(G, s, L, 20.8, 21.2, BILA, 0.3); pas(G, s, L, e - 0.35, e + 0.05, '#50545a', 0.45); }
  pas(GB, 2.3, S0, 21.2, E - 0.35, ZELEN);
  const RADY = [[22.0, 23.8], [25.1, 26.9], [28.2, 30.0]];
  const vyk = (G, L, poz, s) => poz.forEach((u) => { const t = ter(G, u) + 0.3; radek(G, L, [u], s, t < 17.3 ? [[t, 17.3], [17.8, 20.3]] : [[Math.min(t, 18.9), 20.3]], { sklo: VYKL, ram: null, parapet: false, sviti: 0.9, od: 0.13, pricle: '#8d8478' }); });
  vyk(GA, LA, [1.4, 4.0, 6.4, 9.0, 11.6, 14.4], 2.0); vyk(GB, LB, [1.2, 3.4, 5.6, 7.8, 10.5, 13.0], 1.7);
  radek(GA, LA, [3.9, 11.1, 12.8], 1.05, RADY); radek(GA, LA, [5.5], 0.9, RADY);
  radek(GB, LB, [1.2], 1.15, RADY);
  radek(GB, LB, [3.2, 4.9, 6.6, 8.3], 1.05, RADY, { od: 0.1 }); radek(GB, LB, [10.3, 12.0, 13.7], 0.95, RADY.map(([a, b]) => [a + 0.3, b + 0.3]));
  // růžové rizality s obloukovým štítem
  for (const u of [1.35, LA - 1.4]) {
    K.box(GA, u - 1.35, u + 1.35, -0.55, 2.4, 20.9, E + 3.4, RUZ, { top: BRID }); K.box(GA, u - 1.35, u + 1.35, -0.6, -0.2, DNO, 20.9, PARTER);
    K.profil(GA, [u - 1.45, -0.55], [u + 1.45, -0.55], oblouk(2.9, E + 3.3, 0.75), 2.8, BILA, { od: -2.6, bok: '#8b9a94' });
    K.okna(GA, [u - 1.35, -0.55], [u + 1.35, -0.55], { ...okr, pozice: [0.75, 1.95], pocet: 2, sirka: 0.72, rady: [...RADY, [E + 0.6, E + 2.5]], ramS: 0.08, parapet: false });
    for (const h of [24.4, 27.5, 30.6]) K.box(GA, u - 1.35, u + 1.35, -0.65, -0.5, h, h + 0.25, K.sv(RUZ, 1.15));
  }
  // lichoběžníkový arkýř s balkony a zkoseným vrškem
  const c = 8.3, ark = [[c - 1.9, 0.05], [c - 1.2, -0.8], [c + 1.2, -0.8], [c + 1.9, 0.05]];
  K.hranol(GA, ark, 21.0, E + 0.9, RUZ, { vicko: false });
  K.profil(GA, [c - 1.9, 0], [c + 1.9, 0], [[0, E + 0.8], [3.8, E + 0.8], [2.75, E + 4.6], [1.9, E + 5.1], [1.05, E + 4.6]], 2.6, RUZ, { od: -2.4, bok: BRID });
  for (let i = 0; i < 3; i++) K.quad('X', GA, [...ark[i], E + 0.9], [...ark[i + 1], E + 0.9], [c + [-0.7, 0.7, 1.4][i], -0.2, E + 2.4], [c + [-1.4, -0.7, 0.7][i], -0.2, E + 2.4], K.sv(RUZ, 1.08));
  for (const [h0, h1] of RADY) {
    K.okna(GA, [c - 1.2, -0.8], [c + 1.2, -0.8], { ...okr, pocet: 1, sirka: 1.9, rady: [[h0 - 0.5, h1]], sklo: '#5f6f7c', parapet: false });
    K.box(GA, c - 1.25, c + 1.25, -1.35, -0.75, h0 - 0.75, h0 - 0.5, BILA); K.box(GA, c - 1.25, c + 1.25, -1.35, -1.29, h0 + 0.35, h0 + 0.45, BRID2);
    for (let u = -1.2; u <= 1.21; u += 0.3) K.box(GA, c + u - 0.03, c + u + 0.03, -1.35, -1.3, h0 - 0.5, h0 + 0.4, BRID2);
  }
  // vikýře: obloučkové v mansardě, špičaté nad zelenou částí a domkem
  const obl = (G, u, h) => { K.box(G, u - 0.65, u + 0.65, 0.3, 1.8, h, h + 1.6, BROSK, { top: BRID }); K.profil(G, [u - 0.75, 0.3], [u + 0.75, 0.3], oblouk(1.5, h + 1.5, 0.6), 1.4, BILA, { od: -1.3, bok: BRID }); K.okna(G, [u - 0.65, 0.3], [u + 0.65, 0.3], { ...okr, pocet: 1, sirka: 0.75, rady: [[h + 0.4, h + 1.5]], oblouk: 'seg', ramS: 0.1, parapet: false, od: 0.12 }); };
  for (const [G, u] of [[GA, 4.3], [GA, 11.3], [GA, 12.9], [GB, 1.2]]) obl(G, u, E + 0.3);
  const spic = (G, u, h, zed, st) => { K.box(G, u - 0.6, u + 0.6, 0.6, 2.6, h, h + 1.9, zed); K.sedlo(G, u - 0.6, u + 0.6, 0.55, 4.0, h + 1.9, 1.0, st, { osa: 't', presah: 0.18, stit: zed }); K.okna(G, [u - 0.6, 0.6], [u + 0.6, 0.6], { ...okr, pocet: 1, sirka: 0.72, rady: [[h + 0.55, h + 1.8]], ramS: 0.1, parapet: false }); };
  for (const u of [3.2, 4.9, 6.6, 8.3]) spic(GB, u, E + 0.3, ZELEN, BRID);
  for (const u of [11.0, 13.1]) spic(GB, u, E + 0.9, DOMEK, ORANZ);
  // komíny a zadní okna
  for (const [x, y] of [[1649.5, 920], [1655, 911.5]]) { const p = X([x, y]); K.box(W, p[0] - 0.5, p[0] + 0.5, p[1] - 0.5, p[1] + 0.5, 38, 41, BILA, { top: '#55504b' }); }
  const zadOkna = (Q, rady) => { for (const e of K.hrany(W, Q)) { const t = K.vyska((e.A[0] + e.B[0]) / 2 + e.n[0] * 1.5, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.5); if (e.L > 4 && (e.sv === 'V' || e.sv === 'SV' || e.sv === 'S')) K.okna(W, e.A, e.B, { rozestup: 2.8, sirka: 1.1, rady: rady.filter(([h]) => h > t + 0.6), sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false }); } };
  zadOkna(D1, RADY);

  // ===== nízká terasa mezi domy
  const TE = [[1632.9, 941.3], [1635.1, 938.6], [1639.15, 932.9], [1636.29, 930.17], [1646.77, 936.45], [1642.31, 940.41]].map(X);
  K.hranol(W, TE, DNO, 18.6, BROSK, { vicko: '#d9d6cd' }); K.rimsa(W, TE, 18.5, 0.5, 0.1, BILA);

  // ===== severní dům
  const C = [[1634.32, 955.76], [1632.6, 941.5], [1642.31, 940.41], [1643.85, 954.75]].map(X), EC = 27.8;
  K.hranol(W, C, DNO, 17.3, '#d59a86', { vicko: false }); K.hranol(W, C, 17.3, EC, BROSK, { vicko: false });
  K.rimsa(W, C, 17.1, 0.3, 0.15, BILA); K.rimsa(W, C, EC - 0.35, 0.4, 0.4, '#50545a');
  const H4 = K.hrany(W, C);
  strecha(W, C, [...H4.map((e) => odHrany(e.A, e.B, 2.6, EC, BRID2, 1)), ...H4.map((e) => odHrany(e.A, e.B, 0.55, EC + 2.4, BRID, 1))], EC, BROSK);
  const RC = [[18.4, 20.1], [21.5, 23.2], [24.6, 26.3]], OC = [1.7, 3.9, 6.1, 8.3, 10.5, 12.5];
  radek(GC, LC, OC, 1.05, RC); radek(GC, LC, [1.9, 5.2, 8.5, 11.8], 2.0, [[13.4, 16.3]], { sklo: VYKL, sviti: 0.8 });
  for (const u of [2.8, 6.1, 9.4, 12.0]) obl(GC, u, EC + 0.3);
  const GJ = ram([1632.6, 941.5], [1642.31, 940.41]); radek(GJ[0], GJ[1], [3.5, 6.0, 8.4], 1.05, RC.slice(1)); for (const u of [4.2, 7.0]) obl(GJ[0], u, EC + 0.3);
  zadOkna(C, RC);
  const v = X([1633.3, 942.1]);
  K.valec(W, v[0], v[1], 1.5, DNO, EC + 2.6, 12, RUZ); K.valec(W, v[0], v[1], 1.75, EC + 2.5, EC + 2.9, 12, BILA); K.kupole(W, v[0], v[1], 1.65, EC + 2.9, 1.9, BRID2);
  for (let k = 0; k < 12; k++) { const V = W.sub(v[0], v[1], (k + 0.5) / 12 * Math.PI * 2), x = 1.5 * Math.cos(Math.PI / 12); K.okna(V, [x, -0.38], [x, 0.38], { pocet: 1, sirka: 0.55, rady: [...RC, [EC + 0.6, EC + 2.1]], sklo: SKLO, ram: null, parapet: false }); }
}
