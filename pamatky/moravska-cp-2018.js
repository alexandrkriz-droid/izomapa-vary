// Moravská 2018 „Balneo“ (70. léta) mezi bývalou spořitelnou (Divadelní náměstí 243) a Norimberským dvorem čp. 239.
// Průčelí k SZ: mírně skládané (5 záhybů po dvou osách), šedobéžový keramický obklad, zapuštěný parter se dveřmi po stranách
// a velkým oknem, nízký pás oken, dvojitý vysoký prosklený pás, zvlněná atika ~20,3 m. Nad ní ustoupená prosklená nástavba
// s lomenou střechou (~25,9 m), která běží do hloubky domu; střechy i boky měděnka. Podle fotek z Commons 01, 02, 184 shora,
// ortofota a laseru (vršek 407–408 m n. m.).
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
  const [G, L, DNO] = ram([1526.16, 880.49], [1515.86, 869.37]);
  const OBKLAD = '#bdb6a6', SPARA = '#a39c8d', RAM = '#d9dad6', SKLO = '#566b80', SKLO2 = '#3b4754', MED = '#86ad9b', MED2 = '#4c5a54', SOKL = '#8d8980', ZADNI = '#d3ccbd';
  const E = 20.3, PO = 4.0;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  const V = orez(P, (q) => q[1] - 0.45);                             // hmota za skládaným průčelím
  K.hranol(G, V, DNO, E - 0.5, ZADNI, { vicko: false });
  strecha(G, V, [[0, 0.16, E - 0.6, MED], [0, 0, E + 1.6, MED]], E - 0.5, ZADNI);
  // parter: sokl, dveře po stranách, obložený střed
  K.box(G, 0, L, 0.1, 0.5, DNO, 0.4, SOKL);
  K.box(G, 2.9, 12.1, -0.15, 0.5, 0.4, PO, OBKLAD);
  for (const u of [1.5, 13.6]) K.okna(G, [0, 0.45], [L, 0.45], { pozice: [u], pocet: 1, sirka: 2.2, rady: [[0.1, 3.6]], sklo: '#c9cbc8', ram: RAM, parapet: false, pricle: '#8a8f92', sviti: 0.3 });
  // skládané průčelí
  const n = 5, sir = L / n, tt = (i) => [-0.25, 0.05, -0.55, 0.05, -0.55, -0.1][i];
  for (let i = 0; i < n; i++) {
    const A = [i * sir, tt(i)], B = [(i + 1) * sir, tt(i + 1)], zv = (k) => E + (tt(k) < -0.3 ? 0.35 : -0.15);
    K.quad('X', G, [...A, PO], [...B, PO], [...B, zv(i + 1)], [...A, zv(i)], OBKLAD);
    K.quad('X', G, [...A, zv(i)], [...B, zv(i + 1)], [B[0], 0.6, zv(i + 1)], [A[0], 0.6, zv(i)], MED);
    K.quad('X', G, [A[0], 0.5, PO], [B[0], 0.5, PO], [...B, PO], [...A, PO], SPARA);
    K.pasy(G, A, B, PO, E - 0.3, 0.62, SPARA);
    const o = { pozice: [sir * 0.25, sir * 0.75], pocet: 2, sirka: 1.34, ram: RAM, ramS: 0.08, parapet: false };
    K.okna(G, A, B, { ...o, rady: [[9.2, 11.0]], sklo: SKLO });
    K.okna(G, A, B, { ...o, rady: [[12.3, 13.95], [16.3, 18.3]], sklo: SKLO });
    K.okna(G, A, B, { ...o, rady: [[14.1, 15.0], [15.25, 16.15]], sklo: '#7c90a2' });
    if (i > 0 && i < 4) K.okna(G, A, B, { ...o, rady: [[3.3, 5.1], [5.25, 6.1]], sklo: SKLO2, sviti: 0.8 });
  }
  for (const [s, a, b] of [[0, -0.25, 0.5], [L, 0.5, -0.1]]) K.quad('X', G, [s, a, PO], [s, b, PO], [s, b, E - 0.15], [s, a, E - 0.15], OBKLAD);
  // prosklená nástavba: lomený profil protažený do hloubky
  const S0 = 3.3, D = 22.5, pr = [[0, 0], [0.45, 3.9], [4.1, 5.5], [7.75, 3.9], [8.2, 0]].map(([u, h]) => [S0 + u, E + h]), T0 = 1.1;
  for (let i = 0; i < 4; i++) K.quad('R', G, [pr[i][0], T0 - 0.5, pr[i][1]], [pr[i][0], D, pr[i][1]], [pr[i + 1][0], D, pr[i + 1][1]], [pr[i + 1][0], T0 - 0.5, pr[i + 1][1]], i === 0 || i === 3 ? MED2 : MED);
  K.profil(G, [S0, T0], [S0 + 8.2, T0], pr.map(([u, h]) => [u - S0, h]), 0.2, MED2);
  K.profil(G, [S0, D], [S0 + 8.2, D], pr.map(([u, h]) => [u - S0, h]), 0.2, ZADNI);
  for (const [a, b, h1, h2] of [[0.85, 2.75, 3.55, 4.35], [3.0, 5.2, 4.45, 4.45], [5.45, 7.35, 4.35, 3.55]]) {
    const q = (u, h, c, k) => [S0 + u, T0 - 0.25 - k, E + h];
    K.quad('X', G, q(a, 0.4, 0, 0), q(b, 0.4, 0, 0), q(b, h2, 0, 0), q(a, h1, 0, 0), SKLO, [0.3, 1, 0, 0]);
    for (const u of [a, (a + b) / 2, b]) K.box(G, S0 + u - 0.05, S0 + u + 0.05, T0 - 0.32, T0 - 0.2, E + 0.4, E + Math.min(h1, h2), RAM);
    K.box(G, S0 + a, S0 + b, T0 - 0.32, T0 - 0.2, E + 2.5, E + 2.62, RAM);
  }
  K.box(G, 0.3, S0, 13.5, 24.0, E, E + 3.2, ZADNI, { top: MED });      // zadní křídlo u čp. 239
  K.box(G, 6.2, 9.0, 14.5, 18.5, E + 4.6, E + 6.1, '#b9b6a8', { top: '#a58f7c' });   // strojovna na hřebeni
  K.valec(G, 12.6, 21.5, 0.75, E, E + 3.4, 8, '#3b4240');
  K.okna(G, [L, 15], [L, 26], { rozestup: 3.0, sirka: 1.2, rady: [[13.5, 15.1], [17, 18.6]], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false });
  for (const e of K.hrany(G, P)) {                                    // zadní stěna a volná část boků
    if (e.L < 4 || e.n[1] < 0.5) continue;
    K.okna(G, e.A, e.B, { rozestup: 2.6, sirka: 1.5, rady: [[6.5, 8.1], [10, 11.6], [13.5, 15.1], [17, 18.6]], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false });
  }
}
