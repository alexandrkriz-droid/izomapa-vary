// Moravská 222, dům Tři bažanti: krémově žlutá bohatá neorenesance mezi uličkou u Norimberského dvora (JZ) a čp. 221 (SV).
// Sedm skupin oken: vlevo osa s balkony a vstupem, dvě střední sdružené osy, vpravo rizalit s balkony; parter s velkými
// výkladci v tmavě hnědých rámech, 1.–2. patro se štukovými nadokenními římsami, 3. patro s oblouky, hlavní římsa ~23 m,
// mansarda s obloučkovými vikýři a na JZ nároží vysoká mansardová věžička s hnědou římsou a hrotem. Střechy měděnka,
// uprostřed prosklený světlík. Podle fotek Commons 01, 02, 04, 2018/04, 184 shora, ortofota a laseru (střecha 408–410 m n. m.).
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
  // rámec G: s zleva doprava při pohledu z ulice (od SV k JZ), t dovnitř bloku, h nad chodníkem před průčelím
  const ram = (A, B) => {
    const O = w(...A), ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const ul = (k) => K.vyska(O[0] + Math.cos(ang) * k + Math.sin(ang) * 1.5, O[1] + Math.sin(ang) * k - Math.cos(ang) * 1.5);
    const z = Math.min(ul(0.5), ul(L / 2), ul(L - 0.5));
    return [K.ramec(O[0], O[1], z, ang), L, M.b - z - 0.3];
  };
  const [G, L, DNO] = ram([1550.54, 906.98], [1539.95, 895.43]);
  const ZED = '#e6dab0', STUK = '#efe6c8', TMA = '#cfc193', SOKL = '#b5aa8b', SKLO = '#46535f', SKLO2 = '#2f3338', HNED = '#43302a', MED = '#8fb3a0', MED2 = '#5e7d73', ZAB = '#2f3236', RIM = '#8a5a3a';
  const E = 23.0, EP = 7.3;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), A = [0, 0], B = [L, 0];
  K.hranol(G, P, DNO, 1.3, SOKL, { vicko: false });
  K.hranol(G, P, 1.3, E, ZED, { vicko: false });
  K.rimsa(G, P, EP - 0.4, 0.4, 0.25, STUK); K.rimsa(G, P, 17.0, 0.3, 0.18, STUK); K.rimsa(G, P, E - 0.8, 0.8, 0.65, STUK);
  const zs = Math.max(...P.map((q) => q[1]));
  strecha(G, P, [...K.hrany(G, P).filter((e) => e.L > 7 && e.n[0] > -0.5).map((e) => odHrany(e.A, e.B, 2.1, E, MED, 1)), [0, -2.1, E + zs * 2.1, MED, 1], [0, 0.12, E + 3.0, MED], [0, -0.12, E + 3.0 + zs * 0.12, MED]], E, ZED);
  // prosklený světlík a komíny
  K.sedlo(G, 3.6, 8.2, 8.0, 12.6, E + 3.6, 1.6, '#74878f', { valba: true, presah: 0, tasky: false });
  K.box(G, 3.5, 8.3, 7.9, 12.7, E + 2.5, E + 3.6, TMA);
  for (const [s, t] of [[1.0, 6.2], [1.0, 13.0], [10.5, 7.5], [10.8, 14.5], [4.5, 15.5]]) K.box(G, s, s + 0.75, t, t + 1.5, E + 2, E + 5.1, '#c0a68c', { top: '#5a544d' });

  const RADY = [[8.4, 10.7], [13.0, 15.3]], o = { sklo: SKLO, ram: STUK, ramS: 0.2, pricle: '#f3eede' };
  for (const e of K.hrany(G, P)) {                                     // stěna do uličky a dozadu
    if (e.L < 2.5 || e.n[1] < -0.8 || e.n[0] < -0.5) continue;
    K.okna(G, e.A, e.B, { ...o, rozestup: 3.0, sirka: 1.1, okraj: 1.3, rady: [[3.3, 5.5], ...RADY], pricle: null });
    K.okna(G, e.A, e.B, { ...o, rozestup: 3.0, sirka: 1.0, okraj: 1.3, rady: [[18.0, 19.8]], oblouk: 'pul', pricle: null });
  }
  // ===== průčelí
  const KR = [1.3, 2.9], ST = [[4.95, 6.1], [7.85, 9.0]], PR = [12.15, 13.95], VSE = [...KR, ...ST.flat(), ...PR];
  K.pasy(G, A, B, 1.3, EP - 0.5, 0.6, TMA);
  for (const [u, s] of [[7.0, 5.2], [13.05, 3.0]]) {                   // výkladce
    K.box(G, u - s / 2 - 0.25, u + s / 2 + 0.25, -0.15, 0, 2.2, 6.6, HNED);
    K.okna(G, A, B, s > 4 ? { pozice: [u - 1.3, u + 1.3], pocet: 2, sirka: 2.3, rady: [[2.5, 5.9]], sklo: '#56605f', ram: null, parapet: false, sviti: 1, od: 0.17 } : { pozice: [u], pocet: 1, sirka: 2.6, rady: [[2.5, 5.9]], sklo: '#56605f', ram: null, parapet: false, sviti: 1, od: 0.17 });
  }
  K.okna(G, A, B, { pozice: [5.6, 8.4, 11.9, 14.1], pocet: 4, sirka: 1.5, rady: [[0.2, 1.1]], sklo: SKLO2, ram: null, parapet: false, sviti: 0 });
  K.dvere(G, A, B, 2.1, 1.7, 4.3, { h0: 0.4, oblouk: 'pul', barva: '#3a2a24', ram: STUK, ramS: 0.3 });
  K.okna(G, A, B, { ...o, pozice: VSE, pocet: 8, sirka: 0.98, rady: RADY });
  K.okna(G, A, B, { ...o, pozice: VSE, pocet: 8, sirka: 0.98, rady: [[18.0, 19.8]], oblouk: 'pul' });
  K.pilastry(G, A, B, [0.25, 3.95, 10.75, L - 0.25], 0.5, 0.16, EP, 16.9, STUK);
  K.pilastry(G, A, B, [0.25, 3.95, 10.75, L - 0.25], 0.5, 0.16, 17.3, E - 0.8, STUK);
  K.box(G, 0.1, L - 0.1, -0.1, 0, 12.0, 12.2, STUK);
  for (const [a, b] of ST) for (const h of [10.95, 15.55]) {           // nadokenní štuk sdružených oken
    K.profil(G, [a - 0.7, 0], [b + 0.7, 0], [[0, h], [b - a + 1.4, h], [b - a + 1.0, h + 0.45], [(b - a) / 2 + 0.7, h + 0.85], [0.4, h + 0.45]], 0.22, STUK);
    K.box(G, a - 0.6, b + 0.6, -0.16, 0, h - 3.45, h - 2.75, TMA);
  }
  for (const u of [...KR, ...PR]) K.profil(G, [u - 0.7, 0], [u + 0.7, 0], [[0, 15.55], [1.4, 15.55], [0.7, 16.25]], 0.22, STUK);
  const balkon = (a, b, h, plny) => {
    K.box(G, a, b, -1.2, 0, h - 0.3, h, STUK);
    for (const u of [a + 0.25, (a + b) / 2, b - 0.25]) K.box(G, u - 0.17, u + 0.17, -0.9, 0, h - 1.1, h - 0.3, STUK);
    if (plny) { K.box(G, a, b, -1.2, -1.05, h, h + 1.0, STUK); for (const s of [a, b - 0.15]) K.box(G, s, s + 0.15, -1.2, 0, h, h + 1, STUK); return; }
    for (let u = a; u <= b + 0.01; u += 0.3) K.box(G, u - 0.04, u + 0.04, -1.2, -1.14, h, h + 0.95, ZAB);
    K.box(G, a, b, -1.22, -1.12, h + 0.95, h + 1.05, ZAB); for (const s of [a, b - 0.06]) K.box(G, s, s + 0.06, -1.2, 0, h + 0.5, h + 1.05, ZAB);
  };
  balkon(0.5, 3.7, 8.2, true); balkon(0.5, 3.7, 12.8); balkon(11.2, 14.9, 8.2, true); balkon(11.1, 15.0, 12.8);
  for (let u = 0.4; u < L; u += 0.62) K.box(G, u - 0.11, u + 0.11, -0.5, 0, E - 1.15, E - 0.8, STUK);   // zubořez
  // vikýře
  const vik = (u, W, v, tvar) => {
    K.box(G, u - W / 2, u + W / 2, 0.15, 2.4, E, E + v, ZED, { top: MED });
    const p = tvar === 'pul' ? oblouk(W + 0.3, E + v, 0.75) : [[0, E + v], [W + 0.3, E + v], [W * 0.75, E + v + 0.6], [W / 2 + 0.15, E + v + 1.25], [W * 0.25 + 0.3, E + v + 0.6]];
    K.profil(G, [u - W / 2 - 0.15, 0.15], [u + W / 2 + 0.15, 0.15], p, 0.3, STUK, { od: -0.1 });
    K.sedlo(G, u - W / 2, u + W / 2, 0.3, 2.6, E + v, 0.7, MED, { osa: 't', presah: 0.05, stit: ZED });
    K.okna(G, [u - W / 2, 0.15], [u + W / 2, 0.15], { pozice: [W / 2 - 0.5, W / 2 + 0.5], pocet: 2, sirka: 0.72, rady: [[E + 0.5, E + v - 0.35]], sklo: SKLO, ram: STUK, ramS: 0.12, parapet: false });
  };
  vik(2.1, 2.1, 2.3, 'troj'); vik(5.5, 2.4, 2.3, 'pul'); vik(8.4, 2.4, 2.3, 'pul');
  // JZ nárožní mansardová věžička
  const vs = 13.1, vt = 2.5;
  K.box(G, vs - 2.3, vs + 2.3, vt - 2.3, vt + 2.3, E, E + 0.5, STUK);
  K.jehlan(G, vs, vt, 2.25 * Math.SQRT2, 1.5 * Math.SQRT2, E + 0.5, E + 6.0, 4, MED2);
  K.box(G, vs - 1.75, vs + 1.75, vt - 1.75, vt + 1.75, E + 6.0, E + 6.7, RIM, { top: MED });
  K.box(G, vs - 1.95, vs + 1.95, vt - 1.95, vt + 1.95, E + 6.7, E + 6.95, RIM, { top: MED });
  K.jehlan(G, vs, vt, 1.9 * Math.SQRT2, 0.15, E + 6.95, E + 7.7, 4, MED);
  K.box(G, vs - 0.06, vs + 0.06, vt - 0.06, vt + 0.06, E + 7.6, E + 11, ZAB);
  for (const a of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) {            // štíty s dvojicí oken na stranách věžičky
    const V = G.sub(vs, vt, a);
    K.box(V, -1.25, 1.25, -2.35, -1.2, E + 0.4, E + 3.0, ZED);
    K.profil(V, [-1.5, -2.35], [1.5, -2.35], [[0, E + 3.0], [3, E + 3.0], [2.5, E + 3.6], [1.5, E + 4.6], [0.5, E + 3.6]], 0.25, STUK, { od: -0.15 });
    K.okna(V, [-1.25, -2.35], [1.25, -2.35], { pozice: [0.75, 1.75], pocet: 2, sirka: 0.72, rady: [[E + 0.8, E + 2.7]], sklo: SKLO, ram: STUK, ramS: 0.12, parapet: false });
  }
}
