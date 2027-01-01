// Moravská 180: historický nájemní dům mezi jižním domkem čp. 2088 (Z) a hotelem čp. 2111 (V). Na fotce 184 shora je vidět zdobné
// bíložlutorůžové průčelí k ulici s řadou obloukových oken v horním patře a bílou římsou, nad ní řada sedmi vikýřů v tmavé strmé
// střeše a žlutá západní štítová zeď s půlkruhovým okénkem nad oranžovou střechou souseda. Parter a spodní patra jsou odhad podle stylu,
// laser dům nezachytil (výšky z fotky 184 vůči sousedovi). Rámec G: s od západu k východu podél průčelí, t dovnitř, h = výška mapy.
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
  const A0 = w(1656.69, 899.71), B0 = w(1670.42, 892.96), G = K.ramec(A0[0], A0[1], 0, Math.atan2(B0[1] - A0[1], B0[0] - A0[0])), L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]), DNO = M.b - 0.5;
  const ZED = '#e6d5c6', BILA = '#f3eee6', ZLUTA = '#e2d08e', SOKL = '#a59c90', SKLO = '#465260', BRID = '#555b63', DVERE = '#5a4232';
  const E = 34.6, R = 6.3, k = 1.15;
  const P = orez(K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), (q) => q[1]), zs = 2 * R;
  K.hranol(G, P, DNO, 20.6, SOKL, { vicko: false }); K.hranol(G, P, 20.6, E, ZLUTA, { vicko: false });
  strecha(G, P, [[0, k, E, BRID, 1], [0, -k, E + zs * k, BRID, 1]].map((r) => (r[1] < 0 ? [r[0], r[1], r[2] + 0.3, r[3], r[4]] : r)), E, ZLUTA);
  // západní štít: kamenná hlava a půlkruhové okno (zeď A -> B, vnějšek vpravo = západ)
  const q = (t) => G.st(...w(1656.69 + 8.15 * t / 12.8, 899.71 + 9.85 * t / 12.8));
  const gA = q(12.6), gB = q(0), gl = Math.hypot(gB[0] - gA[0], gB[1] - gA[1]);
  K.okna(G, gA, gB, { pozice: [gl / 2], pocet: 1, sirka: 1.7, rady: [[E + 4.0, E + 4.4]], oblouk: 'pul', sklo: '#4a3c36', ram: null, parapet: false, sviti: 0.3, od: 0.08 });
  for (const [a, b] of [[0, R], [R, 2 * R]]) K.tram(G, [...q(a), E + (a ? R * k : 0) + 0.12], [...q(b), E + (a ? 0 : R * k) + 0.12], 0.35, 0.28, '#3f444a');
  // ===== průčelí
  const A = [0, 0], B = [L, 0], n = 7, OSY = Array.from({ length: n }, (_, i) => 1.25 + i * (L - 2.5) / (n - 1)), o = { pozice: OSY, pocet: n, sklo: SKLO, ram: BILA, ramS: 0.17, pricle: BILA };
  K.box(G, 0, L, -0.06, 0.05, 20.6, E, ZED);
  K.pasy(G, A, B, 20.6, 23.9, 0.55, K.sv(ZED, 0.9), { od: 0.09 });
  K.okna(G, A, B, { ...o, vynech: [3], sirka: 1.1, rady: [[21.3, 23.0]], oblouk: 'pul', od: 0.1, sviti: 0.7 });
  K.dvere(G, A, B, OSY[3], 1.4, 23.0, { h0: 20.1, oblouk: 'pul', barva: DVERE, ram: BILA, ramS: 0.25, od: 0.12 });
  K.okna(G, A, B, { ...o, sirka: 1.0, rady: [[25.1, 27.0]], od: 0.1 });
  for (const u of OSY) K.profil(G, [u - 0.72, -0.06], [u + 0.72, -0.06], [[0, 27.3], [1.44, 27.3], [0.72, 27.8]], 0.18, BILA);
  K.okna(G, A, B, { ...o, sirka: 1.05, rady: [[29.5, 31.6]], oblouk: 'pul', od: 0.1 });
  for (const [h, v, p] of [[24.0, 0.35, 0.25], [28.4, 0.25, 0.2], [E - 1.1, 0.3, 0.25], [E - 0.5, 0.55, 0.65]]) K.box(G, 0, L, -p, 0, h, h + v, BILA);
  K.pilastry(G, A, B, [0.25, ...OSY.slice(0, -1).map((u, i) => (u + OSY[i + 1]) / 2), L - 0.25], 0.32, 0.17, 28.6, E - 1.1, BILA);
  for (let u = 0.3; u < L; u += 0.6) K.box(G, u - 0.1, u + 0.1, -0.5, 0, E - 0.8, E - 0.5, BILA);
  for (const u of OSY) {                                               // řada vikýřů s plochou stříškou
    K.box(G, u - 0.62, u + 0.62, 0.35, 3.0, E, E + 2.2, BILA); K.box(G, u - 0.75, u + 0.75, 0.15, 3.0, E + 2.15, E + 2.4, '#7d858c');
    K.okna(G, [u - 0.62, 0.35], [u + 0.62, 0.35], { pocet: 1, sirka: 0.75, rady: [[E + 0.6, E + 1.95]], sklo: SKLO, ram: null, parapet: false });
  }
  for (const [s, t] of [[3.0, 8.0], [11.5, 7.6]]) K.box(G, s, s + 0.9, t, t + 0.9, E + 3, E + R * k + 1.3, '#b98a70', { top: '#55504b' });
  for (const s of [4.6, 7.4]) K.quad('X', G, [s, 3.4, E + 3.4 * k + 0.12], [s + 0.9, 3.4, E + 3.4 * k + 0.12], [s + 0.9, 4.5, E + 4.5 * k + 0.12], [s, 4.5, E + 4.5 * k + 0.12], '#c3ccd1');
  for (const e of K.hrany(G, P)) if (e.L > 3.5 && e.n[1] > 0.5) K.okna(G, e.A, e.B, { rozestup: 2.6, sirka: 1.0, rady: [[25.1, 27], [29.5, 31.4]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
}
