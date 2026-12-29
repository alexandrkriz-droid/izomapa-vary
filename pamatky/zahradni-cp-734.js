// Zahradní 734: velmi světle růžový dům z počátku 20. století s nárožní věží na SZ rohu. Průčelí 8 os (2+1+2+1+2), předsazený portik
// s balkonem, dvojosé balkony na krajích, podkroví s trojúhelnými štíty a vikýři, věž se stupňovitou hnědou helmicí a měděnou lucernou.
// Od mapy: červenohnědá plechová zadní rovina střechy, střední rizalit s vlastní jehlanovou střechou, hnědá přední polovina s vikýřky,
// komíny, u SV konce světlá terasa s lávkou do svahu; bílé zadní stěny (okna odhad). Podle fotek 028, 103, 104, 107, ortofota
// a pár bodů laseru (střecha 14,4–14,8 = ~22 m nad ulicí, stejně jako 719).
// Rámec G: s podél ulice od JV rohu (č. p. 719) k SZ (příjezd), t dovnitř bloku, h nad ulicí uprostřed průčelí.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1034.35, 1478.7), Q = w(1016.98, 1487.87), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = ul(9.8) - M.g, G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.8);
  const L = 19.64, D = 14.05, A = [0, 0], B = [L, 0], ZA = [L, D], ZB = [0, D];
  // střecha z příčného řezu [[t, h], …] protažená podél s0..s1, boky (štítové zdi) od výšky e
  const rez = (s0, s1, prof, barvy, e, zed) => {
    for (let i = 0; i + 1 < prof.length; i++) {
      const [t0, h0] = prof[i], [t1, h1] = prof[i + 1];
      K.quad('R', G, [s0, t0, h0], [s1, t0, h0], [s1, t1, h1], [s0, t1, h1], barvy[i]);
      for (const s of [s0, s1]) K.quad('X', G, [s, t0, e], [s, t1, e], [s, t1, h1], [s, t0, h0], zed);
    }
  };
  const komin = (s, t, a, b, h0, h1, col) => { K.box(G, s - a / 2, s + a / 2, t - b / 2, t + b / 2, h0, h1, col); K.box(G, s - a / 2 - 0.08, s + a / 2 + 0.08, t - b / 2 - 0.08, t + b / 2 + 0.08, h1 - 0.25, h1, K.sv(col, 0.85), { top: '#4a4744' }); };
  const balkon = (u0, u1, h, k, deska, zab) => { K.box(G, u0, u1, -k, 0, h - 0.25, h, deska); for (const u of [u0 + 0.25, u1 - 0.25]) K.box(G, u - 0.12, u + 0.12, -k * 0.7, 0, h - 0.8, h - 0.25, deska); K.box(G, u0, u1, -k, -k + 0.06, h, h + 0.95, zab); for (const u of [u0, u1 - 0.06]) K.box(G, u, u + 0.06, -k, 0, h, h + 0.95, zab); };
  const ZED = '#ecdbd3', BILA = '#f5f1ea', SOKL = '#a59d95', HNED = '#6e564f', HNED2 = '#7d635b', CERV = '#93594e', CERV2 = '#7b4a42', MED = '#b57457', SKLO = '#3b4552', ZAB = '#3a3b3e', DVERE = '#4a3426';
  const E = 15.9, E2 = 19.2, H = 22.3, EZ = 20.7, TW = 15.2, TT = 4.6;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), PO = [A, B, [L, D], [0, D]];
  K.hranol(G, P, DNO, 0.6, SOKL, { vicko: false });
  K.hranol(G, P, 0.6, E, ZED, { vicko: HNED });
  K.rimsa(G, P, E - 0.45, 0.45, 0.35, K.sv(HNED, 0.8)); K.rimsa(G, P, E - 0.9, 0.45, 0.15, BILA); K.rimsa(G, P, 3.9, 0.3, 0.12, BILA);
  // hmota podkroví a střecha
  K.box(G, 0, L, 1.0, D, E, EZ - 0.2, ZED, { top: CERV });
  rez(0, L, [[0.05, E], [1.0, E2], [6.8, H], [D + 0.3, EZ - 0.1]], [HNED, HNED, CERV], E, ZED);
  K.tram(G, [0, 6.8, H + 0.04], [L, 6.8, H + 0.04], 0.3, 0.12, CERV2);
  K.box(G, 0, 5.3, D + 0.05, D + 0.35, EZ - 0.55, EZ - 0.1, '#a9563f');
  for (let s = 1.2; s < L; s += 1.5) K.tram(G, [s, 6.9, H + 0.02], [s, D + 0.25, EZ - 0.05], 0.07, 0.06, CERV2);
  // zadní rizalit s jehlanovou střechou
  K.box(G, 5.3, 12.2, 9.2, 16.05, E, EZ + 0.4, ZED); K.valba(G, 5.3, 12.2, 9.2, 16.1, EZ + 0.4, 2.7, CERV2, { presah: 0.35, tasky: false });
  // vikýřky, komíny
  for (const s of [2.6, 6.4, 9.4, 13.2]) K.vikyr(G, s, 3.3, Math.PI, 0.7, 1.6, E2 + 1.0, 0.7, HNED2, HNED2, { ram: null });
  for (const [s, t, a] of [[4.7, 5.6, 1.2], [11.6, 5.6, 1.2], [4.0, 8.6, 0.6], [11.9, 7.7, 0.6], [14.8, 7.9, 0.6]]) komin(s, t, a, 0.7, H - 1.4, H + 1.4, '#ded4ca');
  // ===== průčelí
  const OS = [1.6, 3.3, 6.1, 8.9, 10.6, 13.5, 16.4, 18.3], okno = (pz, rady, o = {}) => K.okna(G, A, B, { pozice: pz, pocet: pz.length, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.17, pricle: BILA, parapet: false, ...o });
  okno(OS, [[1.1, 3.0], [4.8, 7.0], [8.7, 10.8], [12.4, 14.4]]);
  for (const u of [0.2, 4.7, 7.5, 12.0, 15.0, L - 0.2]) K.box(G, u - 0.15, u + 0.15, -0.1, 0, 4.2, E - 0.9, BILA);
  for (const [u0, u1, os] of [[0.05, 4.8, [1.6, 3.3]], [7.4, 12.1, [8.9, 10.6]]]) {      // štíty podkroví
    K.box(G, u0, u1, 0.05, 2.2, E, 19.0, ZED); K.box(G, u0, u1, -0.12, 0.1, 18.75, 19.0, BILA);
    K.sedlo(G, u0, u1, 0.05, 4.6, 19.0, 1.4, HNED2, { osa: 't', presah: 0.12, stit: BILA });
    K.okna(G, [0, 0.05], [L, 0.05], { pozice: os, pocet: 2, sirka: 1.0, rady: [[16.7, 18.4]], sklo: SKLO, ram: BILA, ramS: 0.15, pricle: BILA, parapet: false });
  }
  for (const u of [6.1, 13.5]) { K.box(G, u - 0.75, u + 0.75, 0.05, 1.8, E, 18.7, BILA, { top: HNED2 }); K.okna(G, [0, 0.05], [L, 0.05], { pozice: [u], pocet: 1, sirka: 0.95, rady: [[16.7, 18.3]], sklo: SKLO, ram: null, parapet: false }); }
  for (const [u0, u1] of [[0.5, 4.4], [15.4, 19.3]]) { balkon(u0, u1, 4.3, 1.1, BILA, BILA); balkon(u0, u1, 8.2, 1.1, BILA, ZAB); }
  K.box(G, 7.7, 11.8, -2.0, 0, 3.5, 4.2, ZED); K.box(G, 7.6, 11.9, -2.1, 0, 7.5, 8.2, BILA);                   // portik
  for (const u of [8.05, 11.45]) for (const [h0, h1] of [[DNO, 3.5], [4.2, 7.5]]) K.box(G, u - 0.35, u + 0.35, -2.0, -1.3, h0, h1, ZED);
  K.balustrada(G, [8.4, -1.85], [11.1, -1.85], 4.2, 0.85, BILA, { krok: 0.4 }); K.box(G, 7.7, 11.8, -2.05, -1.99, 8.2, 9.1, ZAB); K.dvere(G, A, B, 9.75, 1.5, 3.1, { barva: DVERE, ram: BILA });
  // ===== SZ strana (volná) a zadní stěny
  const NA = [L, 0], NB = [L, D], rady = [[4.8, 7.0], [8.7, 10.8], [12.4, 14.4]];
  K.okna(G, NA, NB, { pozice: [2.3, 5.8, 8.6, 11.6], pocet: 4, sirka: 1.05, rady, sklo: SKLO, ram: BILA, ramS: 0.17, pricle: BILA, parapet: true });
  K.okna(G, NA, NB, { pozice: [5.8, 8.6, 11.6], pocet: 3, sirka: 1.0, rady: [[16.7, 18.3]], sklo: SKLO, ram: BILA, ramS: 0.14, parapet: false });
  for (const e of K.hrany(G, P)) {
    if (e.n[1] < 0.9 || e.L < 2.5) continue;
    const n = Math.max(1, Math.round(e.L / 2.4)), pz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: pz, pocet: n, sirka: 1.05, rady: e.B[0] < 1 ? [[6.3, 8.2], ...rady.slice(1), [16.7, 18.5]] : [...rady, [16.7, 18.5]], sklo: SKLO, ram: BILA, ramS: 0.14, pricle: BILA, parapet: true, od: 0.16 });
  }
  // terasa a lávka do svahu
  K.box(G, 0.6, 4.8, D, 16.9, DNO, 5.4, ZED, { top: '#f3f0ea' }); K.box(G, 0.6, 4.8, 16.75, 16.9, 5.4, 6.3, BILA); K.box(G, 0.6, 0.72, D, 16.9, 5.4, 6.3, BILA);
  const hs = Math.max(4.4, K.vyskaF(G, 2.8, 23.5) + 0.1); K.tram(G, [2.8, 16.8, 5.3], [2.8, 23.5, hs], 1.7, 0.25, '#85776b');
  for (const s of [1.95, 3.65]) K.tram(G, [s, 16.8, 6.3], [s, 23.5, hs + 1], 0.08, 0.08, ZAB);
  // ===== nárožní věž
  K.box(G, TW, L + 0.03, -0.03, TT, E, 19.7, ZED); const V = G.sub((TW + L) / 2, TT / 2), r = 3.3;
  for (const [a, b] of [[[TW, -0.03], [L, -0.03]], [[L + 0.03, 0], [L + 0.03, TT]], [[TW, TT], [TW, 0]].reverse()]) K.okna(G, a, b, { pozice: [1.2, 3.1], pocet: 2, sirka: 1.0, rady: [[16.7, 18.5]], sklo: SKLO, ram: BILA, ramS: 0.15, pricle: BILA, parapet: false });
  K.rimsa(G, [[TW, 0], [L, 0], [L, TT], [TW, TT]], 19.4, 0.35, 0.25, BILA);
  for (const [r0, r1, h0, h1, col] of [[r + 0.35, r - 0.35, 19.75, 21.0, HNED2], [r - 0.35, r - 0.35, 21.0, 22.1, HNED], [r - 0.1, 1.2, 22.1, 24.0, HNED2]]) K.jehlan(V, 0, 0, r0, r1, h0, h1, 4, col);
  K.valec(V, 0, 0, 0.75, 23.6, 25.9, 8, HNED); K.rotace(V, 0, 0, 25.9, [[1.05, 0], [0.95, 0.25], [0.45, 1.0], [0.2, 1.7], [0.05, 2.1]], 8, MED); K.valec(V, 0, 0, 0.05, 27.9, 29.2, 4, MED); K.koule(V, 0, 0, 28.3, 0.14, MED);
}
