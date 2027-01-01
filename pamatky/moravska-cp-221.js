// Moravská 221: úzký bílý dům (přestavba) mezi Třemi bažanty čp. 222 (JZ) a domem Albatros čp. 220 (SV). Dvě osy čtyř krémových
// lichoběžníkových balkonů, v parteru dvě velká oblouková okna v hnědém lemu, mezi osami svislé lizény s hlavicí, tmavá mansarda se dvěma
// vikýři. Vzadu nízká střecha s rezavými a zelenými pruhy plechu a měděnou nástavbou uprostřed. Podle fotek Commons 01–03, 220/01,
// 184 shora, ortofota a laseru (střecha ~408 m n. m., nástavba ~411,5 m n. m.).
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
  // rámec G: s zleva doprava při pohledu z ulice (od SV k JZ), t dovnitř bloku, h nad chodníkem před průčelím
  const ram = (A, B) => {
    const O = w(...A), ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const ul = (k) => K.vyska(O[0] + Math.cos(ang) * k + Math.sin(ang) * 1.5, O[1] + Math.sin(ang) * k - Math.cos(ang) * 1.5);
    const z = Math.min(ul(0.5), ul(L / 2), ul(L - 0.5));
    return [K.ramec(O[0], O[1], z, ang), L, M.b - z - 0.3];
  };
  const [G, L, DNO] = ram([1556.44, 913.15], [1550.54, 906.98]);
  const ZED = '#ebebe8', BILA = '#f6f6f3', KREM = '#dcd9bc', SOKL = '#d8cdb8', SKLO = '#4b5b6b', HNED = '#5b3a30', BRID = '#3f4748', MED = '#8db09f', REZ = '#9a6650', ZADNI = '#d9d3c6';
  const E = 21.8;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), A = [0, 0], B = [L, 0], zs = Math.max(...P.map((q) => q[1]));
  K.hranol(G, P, DNO, 1.5, SOKL, { vicko: false }); K.hranol(G, P, 1.5, E, ZED, { vicko: false });
  strecha(G, P, [[0, 2.6, E, BRID], [0, -0.06, E + 4.3, MED]], E, ZADNI);
  for (let t = 3.2; t < zs - 1.5; t += 1.15) K.box(G, 0.4, L - 0.4, t, t + 0.5, E + 3.0, E + 4.42 - 0.06 * t, REZ);   // pruhy plechu
  K.box(G, 1.2, 5.4, 7.2, 11.4, E + 3.5, E + 6.6, '#55625d', { top: MED });
  K.rimsa(G, [[1.2, 7.2], [5.4, 7.2], [5.4, 11.4], [1.2, 11.4]], E + 6.4, 0.25, 0.2, MED);
  for (const e of K.hrany(G, P)) if (e.L > 2.5 && e.n[1] > 0.5) K.okna(G, e.A, e.B, { rozestup: 2.6, sirka: 1.1, rady: [[6.5, 8.3], [10.1, 11.9], [13.7, 15.5], [17.3, 19.1]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  // ===== průčelí
  const OSY = [2.3, 6.0];
  for (const u of OSY) {
    K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: 2.5, rady: [[0.2, 3.5]], oblouk: 'pul', sklo: HNED, ram: null, parapet: false, sviti: 0, od: 0.03 });
    K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: 2.1, rady: [[1.6, 3.5]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, sviti: 0.8, od: 0.07, pricle: BILA });
    K.box(G, u - 1.05, u + 1.05, -0.09, 0, 0.2, 1.6, SOKL);
    for (let i = 0; i < 4; i++) {                                     // balkon a francouzské okno
      const h = 6.0 + i * 3.6, q = [[u - 1.15, 0], [u - 0.75, -1.05], [u + 0.75, -1.05], [u + 1.15, 0]];
      K.hranol(G, q, h, h + 1.25, KREM, { vicko: '#b9b59c' });
      K.quad('X', G, [u - 1.15, 0, h], [u + 1.15, 0, h], [u + 0.75, -1.05, h], [u - 0.75, -1.05, h], K.sv(KREM, 0.75));
      K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: 1.75, rady: [[h + 0.9, h + 2.95]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: BILA });
    }
  }
  for (const u of [0.55, 4.15, L - 0.55]) { K.box(G, u - 0.4, u + 0.4, -0.3, 0, 6.5, E - 0.9, BILA); K.box(G, u - 0.55, u + 0.55, -0.5, 0, E - 1.3, E - 0.6, BILA); }
  K.box(G, 0, L, -0.45, 0.1, E - 0.6, E, BILA);
  for (const u of OSY) {
    K.box(G, u - 1.0, u + 1.0, 0.1, 2.2, E, E + 2.7, BRID, { top: '#4a5352' });
    K.sedlo(G, u - 1.0, u + 1.0, 0.0, 2.6, E + 2.7, 0.7, BRID, { osa: 't', presah: 0.15, stit: BRID });
    K.okna(G, [u - 1.0, 0.1], [u + 1.0, 0.1], { pocet: 1, sirka: 1.3, rady: [[E + 0.5, E + 2.4]], sklo: SKLO, ram: BILA, ramS: 0.14, parapet: false, pricle: BILA });
  }
}
