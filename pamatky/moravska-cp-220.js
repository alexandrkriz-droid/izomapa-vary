// Moravská 220, dům Albatros: starorůžový funkcionalizující nájemní dům mezi čp. 221 (JZ) a obloukovým čp. 2019 (SV).
// Parter s výkladci, čtyři průběžné balkony s plnými parapety (střed = mělký rizalit, po stranách zapuštěné lodžie), nad hlavní
// římsou ustoupené patro se třemi okny, na něm růžová věžovitá nástavba s oknem; za tím vysoká tmavá mansardová střecha.
// Podle fotek Commons 01–04, 184 shora, ortofota a laseru (střecha ~410,5 m n. m.).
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
  const [G, L, DNO] = ram([1564.36, 919.01], [1556.44, 913.15]);
  const ZED = '#d8b9ab', PAR = '#dfc3b6', TM = '#bd9c90', BILA = '#f1ece5', SKLO = '#4a5563', STIN = '#9b8077', BRID = '#454a51', SOKL = '#a99086', ZADNI = '#cfc3b4';
  const E = 20.6;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), A = [0, 0], B = [L, 0], zs = Math.max(...P.map((q) => q[1]));
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false }); K.hranol(G, P, 0.5, E, ZED, { vicko: false });
  strecha(G, P, [[0, 2.4, E, BRID, 1], [0, 0.55, E + 3.9, BRID, 1], [0, -0.05, E + 6.7, BRID], [0, -2.0, E + zs * 2, BRID, 1]], E, ZADNI);
  for (const t of [10.5, 15.5]) { K.box(G, 1.0, 4.4, t, t + 1.9, E + 5.6, E + 6.6, BILA, { top: '#8796a0' }); }   // střešní světlíky
  K.box(G, 7.6, 8.4, 12.5, 14.0, E + 5, E + 8, '#c2a79a', { top: '#55504b' });
  for (const e of K.hrany(G, P)) if (e.L > 2.5 && e.n[1] > 0.5) K.okna(G, e.A, e.B, { rozestup: 2.6, sirka: 1.1, rady: [[6.5, 8.3], [10.1, 11.9], [13.7, 15.5], [17.3, 19.1]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  const o = { sklo: SKLO, ram: BILA, ramS: 0.13, parapet: false, pricle: BILA };
  // parter
  K.okna(G, A, B, { ...o, pozice: [1.9, 7.95], pocet: 2, sirka: 2.6, rady: [[0.5, 2.3], [2.7, 4.5]], sviti: 0.8 });
  K.box(G, 3.9, 5.95, -0.12, 0, 0.4, 4.8, TM); K.okna(G, A, B, { ...o, pozice: [4.92], pocet: 1, sirka: 1.2, rady: [[2.6, 4.3]], od: 0.14 });
  K.dvere(G, A, B, 4.92, 1.1, 2.3, { barva: '#5a4038', ram: null, od: 0.14 });
  for (const u of [0.25, 3.6, 6.25, L - 0.25]) K.box(G, u - 0.2, u + 0.2, -0.15, 0, 0, 5.3, PAR);
  K.box(G, 0, L, -0.3, 0, 5.1, 5.4, PAR);
  // střední rizalit a balkony
  const c0 = 3.3, c1 = 6.55;
  K.box(G, c0, c1, -0.9, 0, 5.9, E - 0.5, ZED);
  for (let i = 0; i < 4; i++) {
    const h = 5.9 + i * 3.6, q = [[0.05, 0.0], [0.05, -0.9], [0.6, -1.35], [c0, -1.35], [c0 + 0.3, -1.5], [c1 - 0.3, -1.5], [c1, -1.35], [L - 0.6, -1.35], [L - 0.05, -0.9], [L - 0.05, 0.0]];
    K.hranol(G, q, h - 0.3, h + 1.1, PAR, { vicko: '#b79d92' });
    K.quad('X', G, [0.05, 0, h - 0.3], [L - 0.05, 0, h - 0.3], [L - 0.6, -1.35, h - 0.3], [0.6, -1.35, h - 0.3], STIN);
    K.rimsa(G, q, h - 0.3, 0.2, 0.08, TM); K.rimsa(G, q, h + 1.0, 0.14, 0.06, '#6b5a55');
    K.okna(G, A, B, { ...o, pozice: [1.7, 8.15], pocet: 2, sirka: 1.7, rady: [[h + 0.4, h + 2.5]] });
    K.okna(G, [c0, -0.9], [c1, -0.9], { ...o, pocet: 1, sirka: 1.8, rady: [[h + 1.3, h + 2.8]] });
  }
  K.rimsa(G, P, E - 0.45, 0.45, 0.3, TM);
  // ustoupené patro a věžovitá nástavba
  const H1 = E + 3.5;
  K.box(G, 1.1, 8.75, 0.35, 4, E, H1, ZED, { top: BRID }); K.box(G, c0 - 0.1, c1 + 0.1, -0.7, 1, E, H1, ZED);
  K.okna(G, [1.1, 0.35], [8.75, 0.35], { ...o, pozice: [1.05, 6.6], pocet: 2, sirka: 1.15, rady: [[E + 0.8, E + 2.7]] });
  K.okna(G, [c0, -0.7], [c1, -0.7], { ...o, pocet: 1, sirka: 1.5, rady: [[E + 0.5, E + 2.6]] });
  K.box(G, 0.8, 9.05, 0.05, 4, H1 - 0.05, H1 + 0.25, '#6a5a55', { top: BRID }); K.box(G, c0 - 0.35, c1 + 0.35, -0.95, 1, H1 - 0.05, H1 + 0.25, TM);
  K.box(G, c0 - 0.1, c1 + 0.1, 0.1, 4.5, H1, H1 + 3.2, ZED); K.box(G, c0 - 0.3, c1 + 0.3, -0.1, 4.7, H1 + 3.1, H1 + 3.3, TM, { top: BRID });
  K.okna(G, [c0, 0.1], [c1, 0.1], { ...o, pocet: 1, sirka: 1.5, rady: [[H1 + 0.8, H1 + 2.4]] });
}
