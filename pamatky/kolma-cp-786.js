// Kolmá 786: nejužší dům řady (6,8 m) s hnědošedou střechou, dvěma vikýři do ulice a řadou komínů na hřebeni, u východní zdi úzký dvorní
// přístavek (je i v půdorysu). Laser dům minul: hřeben ~459,7 m n. m. je odhad (stín na č. p. 889 = o ~1,2 m výš než 889, těsně nad 771).
// Dvorní zeď a barva jsou odhad podle sousedů.
export default function (M, K) {
  // výšky h jsou v m n. m. podle laseru, H0 je převádí na výšky mapy (sedí na úroveň Kolmé podél celé horní řady ±1 m)
  const H0 = 388.5, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const RO = [[1881.27, 1002.66], [1888.0, 1003.42], [1887.08, 1013.88], [1880.43, 1013.17]].map(([x, y]) => [x - OX, y - OY]);      // rohy JZ, JV, SV, SZ
  const R = 459.7, E = 455.2, EN = 455.3;                                  // hřeben, okap do dvora (J) a do ulice (S)
  const ZED = '#d3c5a8', ULICE = '#c2aa80', STIT = '#dcd6c9', SJ = '#6b615f', SS = '#4b4a4b', SOKL = '#8f887d', RAM = '#f2ece0', SKLO = '#3b4552', ZLAB = '#5b5d5f';
  const G = K.ramec(RO[0][0], RO[0][1], -H0, Math.atan2(RO[1][1] - RO[0][1], RO[1][0] - RO[0][0]));   // s podél dvorní zdi k V, t k ulici
  const P = RO.map(([x, y]) => G.st(x, y)), L = P[1][0], str = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], rZ = str(P[0], P[3]), rV = str(P[1], P[2]);
  const zem = (F, s, t) => K.vyskaF(F, s, t), DNO = Math.min(...P.map(([s, t]) => zem(G, s, t))) - 1;
  const J = { G, L, D: (rZ[1] + rV[1]) / 2, E, sl: 0 }, S = { G: K.ramec(RO[2][0], RO[2][1], -H0, Math.atan2(RO[3][1] - RO[2][1], RO[3][0] - RO[2][0])), E: EN };
  S.L = Math.hypot(RO[3][0] - RO[2][0], RO[3][1] - RO[2][1]); S.D = J.D; for (const e of [J, S]) e.sl = (R - e.E) / e.D;
  const hs = (e, t) => e.E + e.sl * t;                                   // výška střechy t metrů od líce
  // zdi, štíty a dvě střešní roviny mezi skutečnými rohy půdorysu (sousedé sdílejí rohy, řada je bez mezer)
  for (const [i, j, h0, h1, c] of [[0, 1, E, E, ZED], [1, 2, E, EN, STIT], [2, 3, EN, EN, ULICE], [3, 0, EN, E, STIT]]) K.quad('X', G, [...P[i], DNO], [...P[j], DNO], [...P[j], h1], [...P[i], h0], c);
  K.tri('X', G, [...P[1], E], [...P[2], EN], [...rV, R], STIT); K.tri('X', G, [...P[3], EN], [...P[0], E], [...rZ, R], STIT);
  const ven = (a, r, k) => { const d = Math.hypot(a[0] - r[0], a[1] - r[1]); return [a[0] + (a[0] - r[0]) * k / d, a[1] + (a[1] - r[1]) * k / d]; }, SP = 0.06, zp = 0;
  const posun = ([s, t]) => [s - zp, t];
  for (const [a, b, ra, rb, e, c, taska] of [[P[0], P[1], rZ, rV, J, SJ, true], [P[2], P[3], rV, rZ, S, SS, true]]) {
    const z = (q) => (q === P[0] || q === P[3] || q === rZ ? posun : (x) => x), A = z(a)(ven(a, ra, 0.35)), B = z(b)(ven(b, rb, 0.35)), h = e.E - 0.35 * e.sl + SP;
    const aw = taska ? [1, G.P(0, 0, R)[1], G.P(0, 0, h)[1], 0] : undefined;
    K.quad('R', G, [...A, h], [...B, h], [...z(rb)(rb), R + SP], [...z(ra)(ra), R + SP], c, aw);
    K.quad('X', G, [...A, h - 0.22], [...B, h - 0.22], [...B, h], [...A, h], ZLAB);                     // žlab
  }
  // okna ve sloupcích: patra odpočítaná od okapu dolů, jen co je nad terénem; o.v = posun výšky (schodiště)
  const okna = (e, osy, o = {}) => { for (const u of osy) {
    const g = Math.max(zem(e.G, u - 0.6, -0.5), zem(e.G, u + 0.6, -0.5)), rady = [], [pt, v, sw] = [o.pt || 3.25, o.vo || 1.75, o.sirka || 1.05];
    for (let h = e.E - (o.od0 || 0.85) - (o.v || 0); h - v > g + 0.45; h -= pt) rady.push([h - v, h]);
    if (rady.length) K.okna(e.G, [0, 0], [e.L, 0], { pozice: [u], pocet: 1, sirka: sw, rady, sklo: SKLO, ram: RAM, ramS: 0.13, parapet: o.parapet !== false, pricle: '#e9e6de', oblouk: o.oblouk });
  } };
  const sokl = (e, v, c) => K.quad('X', e.G, [0, -0.06, DNO], [e.L, -0.06, DNO], [e.L, -0.06, zem(e.G, e.L, -0.3) + v], [0, -0.06, zem(e.G, 0, -0.3) + v], c);
  const rimsa = (e, h, v, k, c) => K.box(e.G, 0, e.L, -k, 0.02, h, h + v, c);
  const vikyrSt = (e, u, sw, t0, v, c, zed = ZED) => {                     // vikýř se sedlovou stříškou
    const h0 = hs(e, t0), top = h0 + v, vs = sw * 0.42, t1 = Math.min(e.D, t0 + (v + vs) / e.sl), a = u - sw / 2, b = u + sw / 2;
    K.box(e.G, a, b, t0, Math.min(e.D, t0 + v / e.sl), h0 - 0.1, top, zed);
    K.sedlo(e.G, a, b, t0, t1, top, vs, c, { osa: 't', presah: 0.12, stit: zed, tasky: false });
    K.okna(e.G, [a, t0], [b, t0], { pocet: 1, sirka: Math.min(1, sw * 0.55), rady: [[h0 + 0.3, top - 0.15]], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false });
  };
  const vikyrPl = (e, a, b, t0, v, t1, n, c, zed = ZED) => {               // široký pultový vikýř
    const h0 = hs(e, t0), z1 = h0 + v, z2 = hs(e, t1) + 0.1;
    K.quad('X', e.G, [a, t0, h0 - 0.1], [b, t0, h0 - 0.1], [b, t0, z1], [a, t0, z1], zed);
    for (const s of [a, b]) K.tri('X', e.G, [s, t0, h0], [s, t1, z2], [s, t0, z1], K.sv(zed, 0.94));
    K.quad('R', e.G, [a - 0.12, t0 - 0.2, z1 + 0.02], [b + 0.12, t0 - 0.2, z1 + 0.02], [b + 0.12, t1, z2 + 0.05], [a - 0.12, t1, z2 + 0.05], c);
    K.box(e.G, a - 0.12, b + 0.12, t0 - 0.22, t0 - 0.1, z1 - 0.14, z1 + 0.02, ZLAB);
    K.okna(e.G, [a, t0], [b, t0], { pozice: Array.from({ length: n }, (_, i) => (b - a) * (i + 0.5) / n), pocet: n, sirka: 1.0, rady: [[h0 + 0.25, z1 - 0.25]], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false });
  };
  const stresni = (e, body, c = '#33404e', sw = 0.75, l = 1.0) => { for (const [u, t] of body) for (const [k, z, cc] of [[0.1, 0.1, '#a9adb0'], [0, 0.13, c]]) { const a = u - sw / 2 - k, b = u + sw / 2 + k, p = t - l / 2 - k, q = t + l / 2 + k; K.quad('X', e.G, [a, p, hs(e, p) + z], [b, p, hs(e, p) + z], [b, q, hs(e, q) + z], [a, q, hs(e, q) + z], cc, k ? undefined : [0.15, 1, 0, 0]); } };
  const komin = (u, t, sw, d, v, c) => { const h = hs(J, Math.min(t, 2 * J.D - t)); K.box(G, u - sw / 2, u + sw / 2, t - d / 2, t + d / 2, h - 0.8, R + v, c, { top: '#4e4a45' }); K.box(G, u - sw / 2 - 0.07, u + sw / 2 + 0.07, t - d / 2 - 0.07, t + d / 2 + 0.07, R + v - 0.2, R + v - 0.05, K.sv(c, 0.85)); };

  sokl(J, 0.6, SOKL); sokl(S, 0.7, SOKL); okna(J, [1.2, 3.7]); okna(S, [1.3, 3.35, 5.4]);
  rimsa(J, E - 0.4, 0.3, 0.16, RAM); rimsa(S, EN - 0.45, 0.35, 0.22, RAM);
  const a = L - 1.6, b = L - 0.02, t0 = -1.15, H1 = E - 3.6;               // dvorní přístavek s balkony
  K.box(G, a, b, t0, 0.1, DNO, H1, '#c3b193', { top: '#8b8680' }); okna({ G: G.sub(a, t0), L: b - a, E: H1 }, [0.8], { od0: 0.8, sirka: 0.6, vo: 1.1, parapet: false });
  K.box(G, a, b, t0, t0 + 0.06, H1, H1 + 1.0, '#54565a'); K.okna(G, [0, 0], [L, 0], { pozice: [a + 0.8], pocet: 1, sirka: 0.85, rady: [[H1 + 0.1, H1 + 2.2]], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false });
  for (const u of [1.7, 4.7]) vikyrSt(S, u, 1.4, 0.9, 1.4, '#a8a49e', '#cdc3b2');
  stresni(J, [[1.9, 1.8], [4.0, 1.8]], '#4e5257', 0.7, 0.8);
  K.box(G, 0.3, 5.4, J.D - 0.35, J.D - 0.05, R - 0.3, R + 0.25, '#6e4a43'); komin(1.9, 5.8, 1.1, 0.5, 0.9, '#c4b8aa'); komin(4.6, 5.9, 0.7, 0.5, 0.9, '#c4b8aa');
}
