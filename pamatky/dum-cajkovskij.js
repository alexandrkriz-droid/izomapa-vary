// Dům Čajkovskij, Karlovy Vary: dva řadové domy do Sadové, č. p. 964 (žlutý, oblé nároží s kruhovými balkony) a č. p. 963
// (broskvově růžový se třemi trojúhelnými štíty), a nad nimi ve svahu u silnice Krále Jiřího vyšší novější blok Čajkovskij Palace
// (krémový, spodní dvě podlaží žlutá, tmavá mansarda s vikýři ve dvou řadách, věžičky na nárožích). Podle fotek z Commons
// (ulice/sadova: 123 a 124 čelně, 020, 021, 016, 060 blok nad střechami) a ortofota (hnědé střechy s bílými hřebeny, bílé
// vikýře k JZ, tvar horního bloku). Ze strany do parku (JZ) a od silnice žádná fotka není: rozvržení oken je odhad.
// Výšky jsou v místních výškách mapy: z0 = chodník v Sadové, ZB = terén pod horním blokem.
// Pomocné prvky průčelí. Rámec G: s podél ulice zleva (JZ) doprava (SV), t dovnitř bloku, h nad chodníkem; ven do ulice je −t.
function prvky(K, G, L, C) {
  const A = [0, 0], B = [L, 0], T = {};
  // okna v osách us (šířka w, od h0 do h1)
  T.okna = (us, w, h0, h1, o = {}) => K.okna(G, A, B, { pozice: us, pocet: us.length, sirka: w, rady: [[h0, h1]], sklo: C.sklo, ram: C.stuk, ramS: 0.14, pricle: C.pricle ?? true, parapet: true, ...o });
  // nadokenní ozdoba: rovná římsa, případně s obloučkem nebo trojúhelníkem a štukovou kartuší
  T.supra = (u, w, h, tvar, k = 0.4) => {
    K.box(G, u - w / 2, u + w / 2, -0.22, 0, h, h + 0.14, C.stuk);
    if (tvar === 'seg') K.profil(G, [u - w / 2, 0], [u + w / 2, 0], [[0, h + 0.14], [w, h + 0.14], ...[1, 2, 3, 4, 5].map((i) => [w * (1 - i / 6), h + 0.14 + Math.sin(Math.PI * i / 6) * k])], 0.18, C.stuk);
    if (tvar === 'troj') K.profil(G, [u - w / 2, 0], [u + w / 2, 0], [[0, h + 0.14], [w, h + 0.14], [w / 2, h + 0.14 + k]], 0.18, C.stuk);
    if (tvar === 'kartus') K.profil(G, [u - w / 2, 0], [u + w / 2, 0], [[w * 0.2, h + 0.14], [w * 0.8, h + 0.14], [w * 0.62, h + 0.14 + k], [w * 0.38, h + 0.14 + k]], 0.16, C.stuk);
  };
  // balkon u0..u1 s podlahou ve výšce h, vyložení hl; zab = barva zábradlí, krok kuželek, konz = počet konzol
  T.balkon = (u0, u1, h, hl, zab = C.kov, o = {}) => {
    K.box(G, u0, u1, -hl, 0, h - 0.25, h, o.deska || C.stuk);
    const kr = { krok: o.krok ?? 0.34, sokl: false }, v = o.v ?? 0.95;
    K.balustrada(G, [u0, -hl + 0.08], [u1, -hl + 0.08], h, v, zab, kr);
    for (const u of [u0 + 0.08, u1 - 0.08]) K.balustrada(G, [u, 0], [u, -hl + 0.08], h, v, zab, kr);
    const n = o.konz ?? 2;
    for (let i = 0; i < n; i++) { const u = u0 + 0.3 + (u1 - u0 - 0.6) * (n > 1 ? i / (n - 1) : 0.5); K.box(G, u - 0.14, u + 0.14, -hl * 0.75, 0, h - 0.6, h - 0.25, C.stuk, { dno: true }); K.box(G, u - 0.14, u + 0.14, -hl * 0.4, 0, h - 1.0, h - 0.6, C.stuk, { dno: true }); }
  };
  // hlavní římsa s řadou konzolek
  T.konzoly = (h, v, krok, hl) => { const n = Math.round(L / krok); for (let i = 0; i < n; i++) { const u = L * (i + 0.5) / n; K.box(G, u - 0.12, u + 0.12, -hl, 0, h, h + v, C.stuk, { dno: true }); } };
  // pás přes celé průčelí
  T.pas = (h0, h1, hl, col = C.stuk, a = 0, b = L) => K.box(G, a, b, -hl, 0.02, h0, h1, col, { dno: true });
  // vikýř: čelo v t = ins, šířka w, spodek h, výška stěny v; tvar 'pul' | 'troj' | 'vlna'; nk = počet oken
  T.vikyr = (u, w, h, v, tvar, o = {}) => {
    const ins = o.ins ?? 0.1, d = o.d ?? 2.4, zed = o.zed || C.stuk, str = o.str || C.strecha, k = o.k ?? w * 0.32, a = u - w / 2, b = u + w / 2, nk = o.nk ?? 2;
    K.box(G, a, b, ins, ins + d, h, h + v, zed);
    const w1 = o.w1 ?? (nk > 1 ? w * 0.27 : w * 0.45);
    K.okna(G, [a, ins], [b, ins], { pozice: nk > 1 ? [w / 2 - w * 0.17, w / 2 + w * 0.17] : [w / 2], pocet: nk, sirka: w1, rady: [[h + 0.35, h + v - 0.25]], oblouk: o.oblouk ?? 'seg', sklo: C.sklo, ram: null, parapet: false });
    const N = 8, ob = tvar === 'troj' ? [[-w / 2 - 0.2, 0], [0, k], [w / 2 + 0.2, 0]]
      : tvar === 'vlna' ? [[-w / 2 - 0.2, 0], [-w * 0.42, 0.1], [-w * 0.3, k * 0.72], [-w * 0.14, k], [w * 0.14, k], [w * 0.3, k * 0.72], [w * 0.42, 0.1], [w / 2 + 0.2, 0]]
      : Array.from({ length: N + 1 }, (_, i) => [-Math.cos(Math.PI * i / N) * (w / 2 + 0.12), Math.sin(Math.PI * i / N) * k]);
    const z = h + v;
    K.profil(G, [a, ins], [b, ins], ob.map(([x, y]) => [x + w / 2, z + y]), 0.16, zed, { od: -0.02 });
    for (let i = 0; i + 1 < ob.length; i++) {
      const [x0, y0] = ob[i], [x1, y1] = ob[i + 1];
      K.quad('R', G, [u + x0, ins - 0.05, z + y0 + 0.03], [u + x1, ins - 0.05, z + y1 + 0.03], [u + x1, ins + d + (o.dz ?? 0.8), z + y1 + 0.03], [u + x0, ins + d + (o.dz ?? 0.8), z + y0 + 0.03], str);
    }
    K.lem(G, [a, ins], [b, ins], ob.map(([x, y]) => [x + w / 2, z + y]), o.lem || C.stuk, 0.13, 0.32, -0.02);
    if (o.lastura) K.okna(G, [a, ins], [b, ins], { pocet: 1, sirka: w * 0.32, rady: [[z + 0.1, z + 0.14]], oblouk: 'pul', sklo: K.sv(zed, 0.86), ram: null, parapet: false, od: 0.16, sviti: 0 });
  };
  // střecha řadového domu: profil [[t, h, barva], …] od ulice dozadu, meze(t) = [s0, s1] mezi štítovými zdmi; boky dozděné
  T.strecha = (meze, prof, E, zed, o = {}) => {
    const top = Math.max(...prof.map((q) => q[1]));
    for (let i = 0; i + 1 < prof.length; i++) {
      const [t0, h0, c0] = prof[i], [t1, h1] = prof[i + 1], [a0, b0] = meze(t0), [a1, b1] = meze(t1);
      K.quad('R', G, [a0, t0, h0], [b0, t0, h0], [b1, t1, h1], [a1, t1, h1], c0 || C.strecha, o.tasky === false ? undefined : [1, G.P(0, 0, top)[1], G.P(0, 0, E)[1], 0]);
    }
    const p = prof.map(([t, h]) => [Math.max(t, 0), h - 0.03]), tm = (p[0][0] + p[p.length - 1][0]) / 2;
    for (const k of [0, 1]) for (let i = 0; i + 1 < p.length; i++) {
      const x = (t) => meze(t)[k] + (k ? -0.02 : 0.02);
      K.tri('X', G, [x(p[i][0]), p[i][0], p[i][1]], [x(p[i + 1][0]), p[i + 1][0], p[i + 1][1]], [x(tm), tm, E - 0.1], zed);
    }
  };
  T.komin = (s, t, a, b, h0, h1, col) => K.box(G, s - a / 2, s + a / 2, t - b / 2, t + b / 2, h0, h1, col, { top: '#4a4642' });
  return T;
}

export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(957.92, 1242.32), Q = w(973.10, 1257.50), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]), L = Math.hypot(Q[0] - O[0], Q[1] - O[1]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * L * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * L * k - Math.cos(ANG) * 1.5);
  const z0 = ul(0.95) + 0.1, G = K.ramec(O[0], O[1], z0, ANG), DNO = Math.min(M.b - z0, -0.6);
  const doG = (...b) => b.map(([x, y]) => G.st(...w(x, y)));
  const HNEDA = '#61554f', LEM = '#efebe2', E = 18.2, L4 = 10.4;                  // L4 = hranice domů 964 | 963
  const hreben = (a, b) => K.tram(G, a, b, 0.26, 0.2, LEM);                      // bílé plechování hřebenů a úžlabí

  // zadní stěny do svahu (odhad): prostá okna nad terénem
  const zady = (P) => { for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.n[1] < 0.5) continue;
    const tz = K.vyskaF(G, (e.A[0] + e.B[0]) / 2 + e.n[0] * 1.5, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.5);
    K.okna(G, e.A, e.B, { pocet: Math.max(1, Math.round(e.L / 2.8)), sirka: 1.0, rady: [[6.1, 8.0], [10.1, 11.9], [14.0, 15.7]].filter(([h]) => h > tz + 0.8), sklo: '#4a4244', ram: null, parapet: false });
  } };

  // ===================== č. p. 963: broskvově růžový, osy 2 + 1 + 2, tři trojúhelné štíty =====================
  {
    const C = { stuk: '#f5dcc6', sklo: '#4a4244', kov: '#47474a', strecha: HNEDA, pricle: '#6e4a42' }, ZED = '#ecbf9f';
    const H = G.sub(L4, 0), LL = L - L4, T = prvky(K, H, LL, C), c = LL / 2, V = [1.6, 3.0], R = [LL - 3.0, LL - 1.6], OSY = [...V, c, ...R];
    const P = K.ccw(doG([965.29, 1249.62], [973.1, 1257.5], [964.26, 1269.79], [954.67, 1260.3]));
    K.hranol(G, P, DNO, 1.4, '#b99a86', { vicko: false });
    K.hranol(G, P, 1.4, E, ZED, { vicko: HNEDA, vickoBuf: 'R' }); zady(P);
    K.pasy(H, [0, 0], [LL, 0], 1.4, 15.9, 0.55, K.sv(ZED, 0.93));
    T.okna([...V, ...R], 1.0, 2.3, 4.1, { oblouk: 'seg' });
    K.dvere(H, [0, 0], [LL, 0], c, 1.4, 3.7, { h0: 1.2, barva: '#5c3a30', ram: C.stuk, ramS: 0.22 });
    K.schody(H.sub(c, 0, Math.PI / 2), -2.0, 0, -1.0, 1.0, DNO, 1.2, 6, '#a58578');
    T.okna(OSY, 1.0, 6.2, 8.1);
    T.balkon(0.5, 4.1, 5.6, 0.9, C.stuk, { deska: ZED }); T.balkon(LL - 4.1, LL - 0.5, 5.6, 0.9, C.stuk, { deska: ZED });
    T.pas(9.1, 9.4, 0.2);
    T.okna(OSY, 1.0, 9.9, 11.9);
    T.balkon(0.3, 4.3, 9.4, 1.2); T.balkon(LL - 4.3, LL - 0.3, 9.4, 1.2);
    for (const [u, s] of [[2.3, 3.0], [c, 1.7], [LL - 2.3, 3.0]]) { T.supra(u, s, 12.2, 'seg', 0.6); T.supra(u, s, 16.0, 'troj', 0.3); }
    T.okna(OSY, 1.0, 13.8, 15.6);
    T.konzoly(16.7, 0.85, 0.55, 0.45);
    T.pas(17.55, E, 0.65);
    for (const u of [1.95, c, LL - 1.95]) T.vikyr(u, 2.75, E, 2.2, 'troj', { zed: ZED, lem: C.stuk, k: 1.7, ins: -0.05, d: 3.0, dz: 1.2, w1: 0.75, oblouk: 0, lastura: true });
  }

  // ===================== č. p. 964: žlutý, oblé nároží s kruhovými balkony =====================
  {
    const C = { stuk: '#f7f3e0', sklo: '#4a4244', kov: '#47474a', strecha: '#55504f', pricle: '#6e4a42' }, ZED = '#e9dfa3';
    const T = prvky(K, G, L4, C), OSY = [2.0, 4.6], R = [L4 - 2.75, L4 - 1.15], rc = (R[0] + R[1]) / 2;
    const P = K.ccw(doG([957.92, 1242.32], [965.29, 1249.62], [954.96, 1260.06], [951.45, 1256.46], [950.63, 1257.24], [950.68, 1257.92], [946.62, 1261.96],
      [942.0, 1254.3], [945.81, 1250.39], [944.76, 1249.35], [948.0, 1246.19], [949.5, 1247.52], [954.5, 1242.41], [954.84, 1241.5], [955.76, 1240.88], [957.31, 1241.2]));
    K.hranol(G, P, DNO, 1.4, '#b7ae88', { vicko: false });
    K.hranol(G, P, 1.4, E, ZED, { vicko: HNEDA, vickoBuf: 'R' }); zady(P);
    K.pasy(G, [0, 0], [L4, 0], 1.4, 9.0, 0.55, K.sv(ZED, 0.92));
    T.okna([OSY[0], ...R], 1.0, 2.4, 3.8, { oblouk: 'pul' });
    K.dvere(G, [0, 0], [L4, 0], OSY[1], 1.5, 4.0, { h0: 1.3, barva: '#5a3d30', ram: C.stuk, ramS: 0.3 });
    T.supra(OSY[1], 2.4, 4.4, 'seg', 0.75);
    // letní terasa s dřevěným zábradlím
    K.box(G, 0.6, 6.4, -2.8, 0, DNO, 1.1, '#8d8478', { top: '#7c5a48' });
    K.balustrada(G, [0.6, -2.72], [6.4, -2.72], 1.1, 0.95, '#7a3b2e', { krok: 0.4, sokl: false });
    // patra: vlevo dvě osy, vpravo rizalit se sdruženými okny a balkony
    K.box(G, L4 - 3.9, L4 - 0.05, -0.22, 0, 1.4, E - 0.6, K.sv(ZED, 1.04));
    const T2 = prvky(K, G.sub(0, -0.22), L4, C);
    T.okna(OSY, 1.05, 6.1, 8.0); T2.okna(R, 1.0, 5.9, 8.0);
    T2.balkon(L4 - 3.7, L4 - 0.3, 5.4, 1.1);
    K.jehlan(G, rc, -0.2, 0.3, 1.2, 4.1, 5.15, 10, C.stuk, { buf: 'X' });
    T.pas(9.0, 9.35, 0.25);
    T.okna(OSY, 1.05, 10.1, 11.9, { ramS: 0.28 }); T2.okna(R, 1.0, 9.8, 11.9);
    for (const u of OSY) T.supra(u, 1.8, 12.3, 'kartus', 0.55);
    T2.balkon(L4 - 4.0, L4 - 0.05, 9.4, 1.3, C.kov, { konz: 3 });
    T2.supra(rc, 3.3, 12.3, 'seg', 0.85);
    T.okna(OSY, 1.05, 14.0, 15.7); T2.okna(R, 1.0, 14.0, 15.7);
    T.pas(16.6, 16.85, 0.2);
    T.konzoly(16.85, 0.6, 0.9, 0.45);
    T.pas(17.45, E, 0.65);
    T2.supra(rc, 3.8, E - 0.35, 'seg', 0.9);                                     // obloukově vzedmutá římsa nad rizalitem
    T.vikyr(OSY[0], 1.8, E, 2.0, 'pul', { nk: 1, k: 0.55, w1: 0.95, oblouk: 0 }); T.vikyr(OSY[1], 1.8, E, 2.0, 'pul', { nk: 1, k: 0.55, w1: 0.95, oblouk: 0 });
    T.vikyr(rc, 2.6, E + 0.2, 2.1, 'pul', { k: 0.8, w1: 0.8, oblouk: 0 });
    // oblé nároží: válec, okna, dva kruhové balkony, římsa a střešní terasa se zábradlím
    const [ns, nt] = G.st(...w(956.2, 1242.95)), r = 2.15, N = G.sub(ns, nt), kr = (q, n = 16) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * 2 * Math.PI) * q, Math.sin(i / n * 2 * Math.PI) * q]);
    K.valec(G, ns, nt, r, DNO, E, 16, ZED);
    for (const a of [-2.6, -1.75, -3.45]) {                                      // okna k JV, J a JZ
      const m = [Math.cos(a) * r, Math.sin(a) * r], d = [-Math.sin(a), Math.cos(a)], a0 = [m[0] - d[0], m[1] - d[1]], b0 = [m[0] + d[0], m[1] + d[1]];
      const z = { pocet: 1, sirka: 0.95, sklo: C.sklo, ram: C.stuk, ramS: 0.14, pricle: C.pricle, parapet: false, od: 0.03 };
      K.okna(N, a0, b0, { ...z, rady: [[2.4, 3.8]], oblouk: 'pul' }); K.okna(N, a0, b0, { ...z, rady: [[5.7, 8.0], [9.8, 11.9], [14.0, 15.7]] });
    }
    for (const [h, q] of [[5.4, 3.2], [9.4, 3.5]]) {
      K.jehlan(N, 0, 0, r, q, h - 0.8, h - 0.25, 16, C.stuk, { buf: 'X' }); K.valec(N, 0, 0, q, h - 0.25, h, 16, C.stuk);
      const Z = kr(q - 0.1); for (let i = 0; i < 16; i++) { const p = Z[i], n = Z[(i + 1) % 16]; if (p[0] > 0.6 && p[1] > 0) continue; K.balustrada(N, p, n, h, 0.95, C.kov, { krok: 0.42, sokl: false }); }
    }
    K.rimsa(N, kr(r), 16.6, 0.25, 0.2, C.stuk); K.rimsa(N, kr(r), 17.45, 0.75, 0.55, C.stuk);
    { const Z = kr(r + 0.1); for (let i = 0; i < 16; i++) K.balustrada(N, Z[i], Z[(i + 1) % 16], E, 0.95, C.kov, { krok: 0.42, sokl: false }); }

    // strana do parku (JZ, z mapy nejvíc vidět): ve stylu průčelí, arkýř s balkonem; odhad
    const hr = K.hrany(G, P).filter((e) => e.divak > 0.2 && e.L > 2.2 && !(e.n[1] < -0.9));
    for (const e of hr) {
      const n = Math.max(1, Math.round(e.L / 2.7)), z = { pocet: n, okraj: n > 1 ? 1.0 : 0.5, sirka: 1.05, sklo: C.sklo, ram: C.stuk, ramS: 0.16, pricle: C.pricle };
      const mx = [(e.A[0] + e.B[0]) / 2 + e.n[0] * 1.5, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.5], tz = K.vyskaF(G, ...mx);
      K.okna(G, e.A, e.B, { ...z, rady: [[2.4, 3.8]].filter(([h]) => h > tz), oblouk: 'pul' });
      K.okna(G, e.A, e.B, { ...z, rady: [[6.1, 8.0], [10.1, 11.9], [14.0, 15.7]].filter(([h]) => h > tz + 0.3) });
      K.pasy(G, e.A, e.B, 1.4, 9.0, 0.55, K.sv(ZED, 0.92));
      const S = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0])), U = prvky(K, S, e.L, C);
      if (e.L > 4) for (let i = 0; i < n; i++) U.supra(n > 1 ? 1.52 + i * (e.L - 3.05) / (n - 1) : e.L / 2, 1.6, 12.3, 'kartus', 0.5);
    }
    K.rimsa(G, P, 9.0, 0.35, 0.22, C.stuk); K.rimsa(G, P, 16.6, 0.25, 0.18, C.stuk); K.rimsa(G, P, 17.45, 0.75, 0.55, C.stuk);
    // arkýř do parku: balkon ve 2. patře a trojúhelný štít, vedle bílé vikýře (ortofoto)
    const [ba, bb] = doG([944.76, 1249.35], [948.0, 1246.19]), Lb = Math.hypot(bb[0] - ba[0], bb[1] - ba[1]);
    const B = G.sub(ba[0], ba[1], Math.atan2(bb[1] - ba[1], bb[0] - ba[0])), TB = prvky(K, B, Lb, C);
    TB.balkon(0.3, Lb - 0.3, 9.4, 1.1);
    TB.vikyr(Lb / 2, 3.4, E, 1.9, 'troj', { zed: ZED, lem: LEM, k: 1.9, ins: 0, d: 4.5, dz: 1.5, w1: 0.8, oblouk: 0, str: HNEDA });
    const [ca, cb] = doG([949.5, 1247.52], [954.5, 1242.41]), Lc = Math.hypot(cb[0] - ca[0], cb[1] - ca[1]);
    const TC = prvky(K, G.sub(ca[0], ca[1], Math.atan2(cb[1] - ca[1], cb[0] - ca[0])), Lc, C);
    TC.vikyr(1.9, 2.3, E, 1.9, 'troj', { zed: C.stuk, lem: LEM, k: 1.3, ins: 0.1, d: 3.2, dz: 1.2, oblouk: 0, str: HNEDA }); TC.vikyr(4.9, 1.8, E, 1.9, 'pul', { nk: 1, k: 0.55, w1: 0.9, oblouk: 0, str: HNEDA });
    const [da, db] = doG([942.0, 1254.3], [945.81, 1250.39]), Ld = Math.hypot(db[0] - da[0], db[1] - da[1]);
    prvky(K, G.sub(da[0], da[1], Math.atan2(db[1] - da[1], db[0] - da[0])), Ld, C).vikyr(2.4, 2.8, E, 1.8, 'pul', { k: 0.4, ins: 0.8, d: 3.0, oblouk: 0, str: '#e6e3dc' });
  }

  // ===================== společná hnědá střecha obou domů s bílými hřebeny (ortofoto) =====================
  {
    const T7 = 24.6, zl = 21.2;
    // křídlo podél Sadové: mansarda k ulici, hřeben podél ulice, dozadu mírný sklon; vlevo valba nad nárožím
    const s0 = 0.5, sR = (t) => L + (G.st(...w(964.26, 1269.79))[0] - L) * t / 14.8, q = (a, b, c2, d) => K.quad('R', G, a, b, c2, d, HNEDA, [1, z0 + T7, z0 + E, 0]);
    q([s0, -0.4, E], [L, -0.4, E], [sR(2.4), 2.4, zl], [s0 + 1.6, 2.4, zl]);
    q([s0 + 1.6, 2.4, zl], [sR(2.4), 2.4, zl], [sR(7.3), 7.3, T7], [4.0, 7.3, T7]);
    q([4.0, 7.3, T7], [sR(7.3), 7.3, T7], [sR(14.8), 14.8, E + 0.3], [L4, 14.8, E + 0.3]);
    for (let i = 0; i < 3; i++) { const p = [[0, E], [2.4, zl], [7.3, T7], [14.8, E + 0.3]]; K.tri('X', G, [sR(p[i][0]), ...p[i]], [sR(p[i + 1][0]), ...p[i + 1]], [sR(7), 7, E - 0.1], '#d8b195'); }
    // křídlo podél parku: od nároží ke svahu, okap na straně JZ
    const [pA, pB, pC, pD] = doG([955.2, 1241.9], [942.0, 1254.3], [946.62, 1261.96], [954.96, 1260.06]);
    const m1 = [pB[0] + 2.4, pB[1] + 0.3], m0 = [pA[0] + 3.0, 2.6], r1 = [pB[0] + 6.6, pB[1] + 0.5], r0 = [4.0, 7.3];
    q([pA[0] - 0.3, pA[1] - 0.2, E], [m0[0], m0[1], zl], [m1[0], m1[1], zl], [pB[0] - 0.3, pB[1], E]);
    q([m0[0], m0[1], zl], [r0[0], r0[1], T7], [r1[0], r1[1], T7], [m1[0], m1[1], zl]);
    q([pB[0] - 0.3, pB[1] + 0.2, E], [m1[0], m1[1], zl], [r1[0], r1[1], T7], [pC[0], pC[1] + 0.2, E]);
    q([r0[0], r0[1], T7], [pD[0], pD[1], E + 0.3], [pC[0], pC[1], E], [r1[0], r1[1], T7]);
    q([s0, -0.4, E], [s0 + 1.6, 2.4, zl], [m0[0], m0[1], zl], [pA[0] - 0.3, pA[1] - 0.2, E]);
    q([s0 + 1.6, 2.4, zl], [4.0, 7.3, T7], [4.0, 7.3, T7], [m0[0], m0[1], zl]);
    hreben([4.0, 7.3, T7 + 0.05], [sR(7.3), 7.3, T7 + 0.05]); hreben([...r0, T7 + 0.05], [...r1, T7 + 0.05]); hreben([...r0, T7 + 0.05], [s0 + 1.6, 2.4, zl + 0.05]);
    hreben([...r1, T7 + 0.05], [...m1, zl + 0.05]); hreben([...m1, zl + 0.05], [pB[0] - 0.2, pB[1] + 0.1, E + 0.05]);
    // nárožní věžička za střešní terasou s bílou hrotnicí
    const [ns, nt] = G.st(...w(956.2, 1242.95));
    K.valec(G, ns + 0.9, nt + 1.9, 1.75, E - 0.2, E + 2.5, 8, '#e9dfa3'); K.jehlan(G, ns + 0.9, nt + 1.9, 2.1, 0.1, E + 2.5, E + 5.9, 8, '#4f4b4b'); K.box(G, ns + 0.83, ns + 0.97, nt + 1.83, nt + 1.97, E + 5.8, E + 7.2, LEM);
    for (const [s, t] of [[L4, 6.6], [L - 1.6, 9.2], [r1[0] - 0.6, 11.5]]) K.box(G, s - 0.4, s + 0.4, t - 0.7, t + 0.7, E + 3.5, T7 + 1.2, '#cfc3ae', { top: '#4a4642' });
  }

  // ===================== Čajkovskij Palace ve svahu =====================
  // rámec B: s podél silnice Krále Jiřího od J rohu k severu, t od silnice ke svahu do Sadové je záporné (vlevo od směru je silnice)
  {
    const J = w(927.27, 1263.76), S = w(935.40, 1281.71), aB = Math.atan2(S[1] - J[1], S[0] - J[0]), B = K.ramec(J[0], J[1], 0, aB);
    const doB = (...b) => b.map(([x, y]) => B.st(...w(x, y)));
    const KREM = '#efe6cd', ZLUTA = '#e6cd94', BILA = '#f7f3e8', TMAVA = '#41474f', TMAVA2 = '#4a5159', SKLO = '#4c5a68', KOV = '#63666a';
    const ZB = 29.0, EB = 46.6, HM = 49.9, VR = 53.6, PZ = 3.15, D0 = Math.min(M.b, ZB - 4), LB = Math.hypot(S[0] - J[0], S[1] - J[1]);
    const PB = K.ccw(doB([927.27, 1263.76], [930.0, 1262.01], [937.59, 1254.56], [942.7, 1261.5], [950.26, 1279.62], [941.05, 1283.8], [936.34, 1284.86], [935.4, 1281.71]));
    const patra = [0, 1, 2, 3, 4].map((i) => [EB - PZ * (5 - i) + 0.55, EB - PZ * (5 - i) + 2.55]);
    K.hranol(B, PB, D0, EB - 3 * PZ, ZLUTA, { vicko: false });
    K.hranol(B, PB, EB - 3 * PZ, EB, KREM, { vicko: false });
    K.rimsa(B, PB, EB - 3 * PZ - 0.15, 0.3, 0.14, BILA); K.rimsa(B, PB, EB - 0.45, 0.45, 0.5, BILA);
    for (let i = 1; i < 3; i++) K.rimsa(B, PB, EB - i * PZ - 0.1, 0.14, 0.08, '#e3cf9d');
    // mansarda, nad ní šikmá střecha k podélnému světlíku
    const A0 = K.ccw(K.odsad(PB, 0.35)), A1 = K.odsad(PB, -1.1), A2 = K.odsad(PB, -4.6), n = A0.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      K.quad('R', B, [...A0[i], EB], [...A0[j], EB], [...A1[j], HM], [...A1[i], HM], TMAVA);
      K.quad('R', B, [...A1[i], HM], [...A1[j], HM], [...A2[j], VR], [...A2[i], VR], TMAVA2, [1, VR, HM, 0]);
    }
    K.deska(B, A2, VR, TMAVA2, { buf: 'R' });
    K.box(B, 5.0, 15.5, -8.0, -7.0, VR, VR + 0.5, '#8fa4b0', { top: '#a9bac4' });
    // fasády: okna po patrech, k tomu balkony, okna mansardy a vikýře horní řady
    for (const e of K.hrany(B, PB)) {
      if (e.L < 3.2) continue;
      const nn = Math.max(1, Math.round(e.L / 3.4)), m = [(e.A[0] + e.B[0]) / 2 + e.n[0] * 1.5, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.5], tz = K.vyskaF(B, ...m);
      const U = B.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]));
      for (let i = 0; i < nn; i++) {
        const u = e.L * (i + 0.5) / nn, male = nn > 3 && (i === nn - 1), sw = male ? 0.9 : 1.55;
        K.okna(U, [0, 0], [e.L, 0], { pozice: [u], pocet: 1, sirka: sw, rady: patra.filter(([h]) => h > tz + 0.3), sklo: SKLO, ram: BILA, ramS: 0.13, pricle: true, parapet: false });
        if (!male) for (const [h] of patra.slice(2)) if (h > tz + 1.5) {          // mělké balkony
          K.box(U, u - 1.1, u + 1.1, -0.6, 0, h - 0.3, h - 0.1, BILA, { dno: true }); K.balustrada(U, [u - 1.05, -0.55], [u + 1.05, -0.55], h - 0.1, 0.9, KOV, { krok: 0.5, sokl: false });
        }
        K.box(U, u - sw / 2 - 0.3, u + sw / 2 + 0.3, -0.05, 1.6, EB, HM - 0.4, BILA, { top: TMAVA });     // okna v mansardě
        K.okna(U, [0, -0.05], [e.L, -0.05], { pozice: [u], pocet: 1, sirka: sw, rady: [[EB + 0.6, EB + 2.5]], sklo: SKLO, ram: null, pricle: BILA, parapet: false });
        if (!male && (e.L > 15 || (e.divak > 0.8 && i === 1))) {                                                   // pultové vikýře v horní šikmé střeše
          K.box(U, u - 1.0, u + 1.0, 1.7, 3.2, HM, HM + 1.35, BILA);
          K.okna(U, [0, 1.7], [e.L, 1.7], { pozice: [u], pocet: 1, sirka: 1.4, rady: [[HM + 0.65, HM + 1.2]], sklo: SKLO, ram: null, pricle: BILA, parapet: false });
          K.quad('R', U, [u - 1.3, 1.35, HM + 1.35], [u + 1.3, 1.35, HM + 1.35], [u + 1.3, 4.6, VR - 0.1], [u - 1.3, 4.6, VR - 0.1], TMAVA);
          for (const k of [-1.3, 1.3]) K.tri('R', U, [u + k, 1.35, HM + 1.35], [u + k, 4.6, VR - 0.1], [u + k, 3.0, HM + 1.2], TMAVA);
        }
      }
    }
    // nárožní věžičky: oblá na JZ rohu u silnice a na S rohu (na ortofotu kulaté rohy), se špičatou střechou
    for (const [x, y, r, v] of [[928.9, 1264.0, 2.0, 5.2], [937.6, 1283.4, 2.0, 4.6]]) {
      const [s, t] = B.st(...w(x, y)), N = B.sub(s, t);
      K.valec(B, s, t, r, D0, EB - 3 * PZ, 14, ZLUTA); K.valec(B, s, t, r, EB - 3 * PZ, HM + 0.3, 14, KREM);
      const kr = Array.from({ length: 14 }, (_, i) => [Math.cos(i / 7 * Math.PI) * r, Math.sin(i / 7 * Math.PI) * r]);
      K.rimsa(N, kr, EB - 0.45, 0.45, 0.35, BILA); K.rimsa(N, kr, HM - 0.05, 0.35, 0.3, BILA);
      for (let k = 0; k < 8; k++) { const a = k / 8 * 2 * Math.PI, d = [-Math.sin(a), Math.cos(a)], c0 = [Math.cos(a) * r, Math.sin(a) * r];
        if (Math.cos(a - Math.atan2(t + 7, s - 9)) < 0.2) continue;                  // jen vnější strana
        K.okna(N, [c0[0] - d[0], c0[1] - d[1]], [c0[0] + d[0], c0[1] + d[1]], { pocet: 1, sirka: 0.8, rady: [...patra.slice(1), [EB + 0.7, EB + 2.5]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.02 }); }
      K.rotace(B, s, t, HM + 0.3, [[r + 0.35, 0], [r * 0.8, 1.1], [r * 0.35, v * 0.62], [0.05, v]], 14, TMAVA, { buf: 'R' });
      K.box(N, -0.05, 0.05, -0.05, 0.05, HM + v, HM + v + 1.6, KOV);
    }
    for (const [s, t] of [[4.0, -5.8], [12.5, -5.2], [17.0, -9.0]]) K.box(B, s - 0.35, s + 0.35, t - 0.35, t + 0.35, VR - 0.2, VR + 1.0, '#c9c4b8', { top: '#4a4642' });
    // zelená terasa ve svahu (oblouk k SV) a nízký krček k domu 964
    const TE = doB([950.26, 1279.62], [942.7, 1261.5], [946.62, 1261.96], [950.26, 1265.63], [958.44, 1271.03], [958.2, 1273.58], [957.54, 1275.5], [956.48, 1277.24], [953.78, 1279.74], [950.88, 1281.02]);
    const zT = K.vyska(...w(948, 1270)) + 1.2;
    K.hranol(B, TE, D0, zT, '#a59c8b', { vicko: '#6f8a4e', vickoBuf: 'R' });
    const KR = doB([937.59, 1254.56], [939.66, 1256.67], [942.0, 1254.3], [946.62, 1261.96], [942.7, 1261.5]);
    K.hranol(B, KR, D0, ZB + 4.4, KREM, { vicko: '#6f8a4e', vickoBuf: 'R' });
  }
}
