// Moravská 2093, hotel Grande Madonna (dřív Aura Palace) na jižní straně náměstí Svobody: tři stupňovitě posazené díly ve svahu.
// Východní (nejvyšší) broskvově krémový s kulatými věžičkami na SV a JV nároží a balkony, střední světle mátový s proskleným
// svislým pásem a segmentovým štítem, západní krémový. Broskvová bosovaná podnož, 3 vikýře na díl, mezi díly světlé štítové zdi,
// sedlové střechy hnědočervené. Severní průčelí podle fotky Commons 173, jižní podle fotky 184 shora (světlé fasády, vikýře, JV věžička
// s bání), výšky podle laseru (hřebeny ~412–419 m n. m.). Rámec G: s podél severního průčelí od východu, t k jihu, h = výška mapy.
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
  const oblouk = (L, h, v, n = 8) => [[0, h], [L, h], ...Array.from({ length: n - 1 }, (_, i) => { const k = (i + 1) / n; return [L * (1 - k), h + Math.sin(Math.PI * k) * v]; })];
  const O = w(1641.77, 895.82), ang = Math.atan2(915.56 - 895.82, 1613.19 - 1641.77), G = K.ramec(O[0], O[1], 0, ang), DNO = M.b - 0.5;
  const KREM = '#ecdfc6', ZLUTA = '#eadfb8', MATA = '#d3dfcd', BROSK = '#e5bd8c', BILA = '#f2efe6', SKLO = '#4a5865', ZELR = '#9db5a2', STRECHA = '#6e4a42', ZAB = '#3b4a48', LEM = '#3a3532';
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), L = 34.73, TJ = 15.0;
  const ter = (s, t) => K.vyska(...G.xy(s, t));
  // díly: s0, s1, okap, vršek podnože, barva S, barva J, osy oken na S, balkonová osa
  const DILY = [
    { s0: -3, s1: 13.2, E: 34.5, PD: 22.3, z: KREM, zj: ZLUTA, osy: [1.3, 3.9, 11.3], bal: [7.1], osyJ: [2.2, 4.6, 9.6, 12.0], balJ: 7.1 },
    { s0: 13.2, s1: 23.4, E: 31.4, PD: 19.3, z: MATA, zj: MATA, osy: [], bal: [14.9, 21.5], osyJ: [14.7, 21.9], balJ: 18.3 },
    { s0: 23.4, s1: 38, E: 28.5, PD: 16.5, z: KREM, zj: ZLUTA, osy: [25.1, 32.8], bal: [28.9], osyJ: [25.2, 27.4, 32.0, 33.3], balJ: 29.8 },
  ];
  const zab = (a, b, t0, t1, h) => {                                   // zábradlí kolem balkonu (čelo t1)
    K.box(G, a, b, Math.min(t1, t1 + 0.06), Math.max(t1, t1 + 0.06), h + 0.95, h + 1.05, ZAB);
    for (let u = a; u <= b + 0.01; u += 0.32) K.box(G, u - 0.035, u + 0.035, t1, t1 + 0.05, h, h + 0.95, ZAB);
    for (const s of [a, b - 0.06]) K.box(G, s, s + 0.06, Math.min(t0, t1), Math.max(t0, t1), h + 0.95, h + 1.05, ZAB);
  };
  DILY.forEach((d, i) => {
    const Q = orez(orez(P, (q) => q[0] - d.s0), (q) => d.s1 - q[0]), E = d.E;
    K.hranol(G, Q, DNO, d.PD, BROSK, { vicko: false }); K.hranol(G, Q, d.PD, E, d.z, { vicko: false });
    strecha(G, Q, [[0, 0.8, E, STRECHA, 1], [0, -0.8, E + TJ * 0.8, STRECHA, 1]], E, BILA);
    for (const e of K.hrany(G, Q)) {                                   // římsy jen na vnějších stranách
      if (Math.abs(e.n[1]) < 0.6) continue;
      const R = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]));
      K.box(R, 0, e.L, -0.5, 0, E - 0.7, E - 0.1, BILA); K.box(R, 0, e.L, -0.6, 0, E - 0.1, E + 0.1, LEM);
      K.box(R, 0, e.L, -0.2, 0, d.PD - 0.3, d.PD + 0.1, BILA);
      if (e.n[1] > 0) K.box(R, 0, e.L, -0.05, 0, d.PD + 0.1, E - 0.7, d.zj);
      K.pasy(G, e.A, e.B, d.PD - 6, d.PD - 0.4, 0.55, K.sv(BROSK, 0.9), { od: 0.06 });
    }
    const a0 = Math.max(0.1, d.s0), a1 = Math.min(L, d.s1);
    for (const u of [a0 + 0.3, a1 - 0.3]) { K.box(G, u - 0.3, u + 0.3, -0.1, 0, d.PD, E - 0.7, BROSK); K.box(G, u - 0.3, u + 0.3, TJ - 0.1, TJ + 0.13, d.PD, E - 0.7, BROSK); }
    const radyH = [2.75, 5.7, 8.65, 11.6].map((x) => [E - x - 0.1, E - x + 1.75]), zak = [[d.PD - 2.7, d.PD - 0.7], [d.PD - 5.6, d.PD - 3.6]];
    const A = [0, 0], B = [L, 0], AJ = [L, TJ], BJ = [0, TJ], o = { sklo: SKLO, ram: BILA, ramS: 0.13, parapet: false, pricle: BILA };
    const nad = (s, t, r) => r.filter(([h]) => h > ter(s, t) + 0.3);
    // sever (náměstí)
    for (const u of d.osy) K.okna(G, A, B, { ...o, pozice: [u], pocet: 1, sirka: u < 2 ? 0.9 : 1.8, rady: nad(u, -1.2, radyH) });
    for (const u of [...d.osy, ...d.bal]) K.okna(G, A, B, { ...o, ram: ZELR, pozice: [u], pocet: 1, sirka: u < 2 ? 0.9 : 2.0, rady: nad(u, -1.2, zak), sviti: 0.7 });
    for (const u of d.bal) {
      const r = nad(u, -1.2, radyH);
      K.okna(G, A, B, { ...o, pozice: [u], pocet: 1, sirka: 1.7, rady: r.map(([a, b]) => [a - 0.5, b]) });
      for (const [h] of r) {
        if (i) { zab(u - 1.0, u + 1.0, 0, -0.3, h - 0.5); continue; }
        K.hranol(G, [[u - 2.7, 0], [u - 2.3, -0.9], [u - 0.9, -1.35], [u + 0.9, -1.35], [u + 2.3, -0.9], [u + 2.7, 0]], h - 0.8, h - 0.5, BILA); zab(u - 2.3, u + 2.3, 0, -1.0, h - 0.5);
      }
    }
    // jih (zahrada; z mapy nejvíc vidět)
    const pJ = (u) => L - u;
    for (const u of d.osyJ) K.okna(G, AJ, BJ, { ...o, od: 0.14, pozice: [pJ(u)], pocet: 1, sirka: 1.25, rady: nad(u, TJ + 1.2, [...radyH, ...zak]) });
    for (const [a, b] of nad(d.balJ, TJ + 1.2, [...radyH, zak[0]])) {
      K.okna(G, AJ, BJ, { ...o, od: 0.14, pozice: [pJ(d.balJ)], pocet: 1, sirka: 1.9, rady: [[a - 0.5, b]] });
      K.box(G, d.balJ - 1.6, d.balJ + 1.6, TJ, TJ + 1.0, a - 0.75, a - 0.5, BILA); zab(d.balJ - 1.6, d.balJ + 1.6, TJ, TJ + 0.95, a - 0.5);
    }
    // vikýře
    const vik = (u, W, jih, tr) => {
      const V = jih ? G.sub(u, TJ, Math.PI) : G.sub(u, 0), v = 2.5;
      K.box(V, -W / 2, W / 2, 0.35, 3.6, E, E + v, BILA, { top: STRECHA });
      if (tr) { K.sedlo(V, -W / 2, W / 2, 0.35, 5, E + v, 1.1, STRECHA, { osa: 't', presah: 0.15, stit: BILA }); } else K.profil(V, [-W / 2, 0.35], [W / 2, 0.35], oblouk(W, E + v, 0.55), 3, BILA, { od: -3, bok: STRECHA });
      K.okna(V, [-W / 2, 0.35], [W / 2, 0.35], { ...o, pocet: 1, sirka: Math.min(1.6, W * 0.55), rady: [[E + 0.7, E + 2.2]] });
    };
    if (i !== 1) { const c = d.bal[0]; vik(c - 3.9 + (i ? 0.2 : 0), 1.7, false, false); vik(c, 2.9, false, true); vik(c + 3.9 - (i ? 0.2 : 0), 1.7, false, false); }
    if (i === 0) { vik(4.2, 1.9, true, true); vik(7.0, 1.9, true, true); vik(10.6, 1.7, true, false); }
    if (i === 1) { K.box(G, 15, 20, 9.2, 12.6, E + 2, E + 4.5, '#5a5f66', { top: '#7b6a66' }); K.box(G, 21.6, 22.6, 13, 14.2, E, E + 5.0, BILA, { top: '#55504b' }); }
    if (i === 2) { vik(28.4, 1.9, true, true); vik(30.6, 1.9, true, true); }
  });
  // štítové zdi mezi díly s kamennou hlavou, kulaté okno v západním štítu, střešní okna
  for (const [s, E] of [[13.2, 34.5], [23.4, 31.4]]) for (const [a, b] of [[0, 7.5], [7.5, 15]]) K.tram(G, [s, a, E + (a ? 6 : 0) + 0.15], [s, b, E + (a ? 0 : 6) + 0.15], 0.35, 0.3, LEM);
  for (const [s, t, E] of [[9, 10, 34.5], [26.5, 10, 28.5]]) K.quad('X', G, [s, t, E + (15 - t) * 0.8 + 0.1], [s + 1.8, t, E + (15 - t) * 0.8 + 0.1], [s + 1.8, t - 1.6, E + (16.6 - t) * 0.8 + 0.1], [s, t - 1.6, E + (16.6 - t) * 0.8 + 0.1], '#9fb4bd');
  // prosklený svislý pás středního dílu se segmentovým štítem
  K.box(G, 16.5, 20.1, -0.55, 3.5, DNO, 33.0, BILA, { top: STRECHA });
  K.profil(G, [16.3, -0.55], [20.3, -0.55], oblouk(4.0, 32.9, 0.8), 3.5, BILA, { od: -3.3 });
  K.okna(G, [16.5, -0.55], [20.1, -0.55], { pocet: 1, sirka: 2.7, rady: [[13.6, 31.9]], oblouk: 'seg', sklo: '#6c8388', ram: null, parapet: false, sviti: 1 });
  for (let h = 16.3; h < 32; h += 1.45) K.box(G, 16.95, 19.65, -0.66, -0.55, h, h + 0.13, ZELR);
  for (const u of [17.85, 18.75]) K.box(G, u - 0.05, u + 0.05, -0.66, -0.55, 16.3, 32.2, ZELR);
  K.box(G, 16.2, 20.4, -1.9, -0.5, 17.0, 17.25, '#a9c0c0');
  for (const e of K.hrany(G, P)) {                                     // východní štít (okna jsou odhad), kulaté okno v západním štítu
    if (e.n[0] < -0.9 && e.L > 8) K.okna(G, e.A, e.B, { pozice: [e.L * 0.38, e.L * 0.62], pocet: 2, sirka: 1.1, rady: [[22.8, 24.6], [25.75, 27.55], [28.7, 30.5], [31.65, 33.4], [35.5, 37.2]], sklo: SKLO, ram: BILA, ramS: 0.13, parapet: false });
    if (e.n[0] > 0.8 && e.L > 5) { const u = Math.abs((7.5 - e.A[1]) / (e.B[1] - e.A[1])) * e.L; if (u > 0.8 && u < e.L - 0.8) K.okna(G, e.A, e.B, { pozice: [u], pocet: 1, sirka: 1.3, rady: [[30.2, 31.2]], oblouk: 'seg', sklo: SKLO, ram: '#55504b', ramS: 0.12, parapet: false, pricle: true }); }
  }
  // kulaté nárožní věžičky: SV (nad parterem, s bubnem) a JV (s tmavou bání)
  const vezicka = (s, t, r, h0, dom) => {
    K.jehlan(G, s, t, r * 0.55, r, h0 - 1.0, h0, 12, BILA, { buf: 'X' });
    K.valec(G, s, t, r, h0, 34.0, 12, KREM);
    for (let h = 34.5 - 12.9; h < 34; h += 2.95) {
      if (h > h0 - 0.2) K.valec(G, s, t, r + 0.12, h, h + 1.15, 12, BROSK);
      if (h + 1.3 > h0) for (let k = 0; k < 12; k++) { const a = (k + 0.5) / 12 * Math.PI * 2, V = G.sub(s, t, a), c = r * Math.cos(Math.PI / 12); K.okna(V, [c, -0.5], [c, 0.5], { pocet: 1, sirka: 0.78, rady: [[h + 1.35, h + 2.75]], sklo: SKLO, ram: null, parapet: false }); }
    }
    K.valec(G, s, t, r + 0.55, 33.9, 34.6, 12, BILA);
    K.valec(G, s, t, r - 0.25, 34.6, 37.0, 12, BILA);
    for (let k = 0; k < 12; k++) { const V = G.sub(s, t, (k + 0.5) / 12 * Math.PI * 2), c = (r - 0.25) * Math.cos(Math.PI / 12); K.okna(V, [c, -0.5], [c, 0.5], { pocet: 1, sirka: 0.65, rady: [[35.3, 36.6]], sklo: SKLO, ram: null, parapet: false }); }
    K.valec(G, s, t, r + 0.1, 37.0, 37.35, 12, BILA);
    if (dom) K.kupole(G, s, t, r - 0.05, 37.3, 1.5, '#565d64'); else { K.valec(G, s, t, r - 0.5, 37.3, 38.0, 12, BILA); K.kupole(G, s, t, r - 0.4, 38.0, 0.7, '#77807f'); }
  };
  vezicka(-0.5, 0.9, 1.9, 21.6, false); vezicka(-0.9, 14.0, 2.0, 19.0, true);
}
