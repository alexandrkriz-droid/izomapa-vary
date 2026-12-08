// Lázeňský dům Albánie (Mariánskolázeňská 472/17), novobarokní/secesní lázeňský dům o šesti osách. Modelář: modelar-v.
// Podle fotky z Commons (01: čelně z ulice), ortofota ČÚZK a laseru DMP 1G (ulice ~382 m, okap ~400,5 m = 18,5 m,
// vršek mansardy ~404,6 m = 22,6 m nad ulicí; zadní křídlo nižší, terén za domem o ~10 m výš).
// Průčelí na jih k ulici (k divákovi mapy): růžové bosované přízemí s okny v půlkruhových šambránách a vchodem uprostřed
// pod stříškou, krémová patra s růžovými lizénovými poli, balkony s litinovým zábradlím a kamennými sloupky (1. patro
// po krajích, 2. patro přes celou šířku, 3. patro po krajích), vlys s konzolami a okapová římsa, břidlicová mansarda
// se třemi zděnými vikýři se segmentovými štíty (prostřední s okulem) a dvěma nárožními věžičkami se špičkami.
// Boční zdi u sousedů bez oken, zadní strana a zadní křídlo bez fotek: jednoduše (odhad). Nápis nad vchodem vynechán.
// Rámec G: s podél průčelí od západního rohu, t dovnitř domu; světové souřadnice přes posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const S = K.svet, D = K.dno;
  const KREM = '#e3d6b8', DET = '#efe7d3', RUZ = '#c99382', RUZ0 = '#cf9c88', BRID = '#4b5058', SKLO = '#3d4651', RAM = '#f2eee4', ZEL = '#2f3034';
  const p0 = w(1368.01, 596.12), p1 = w(1381.38, 592.27);
  const G = S.sub(p0[0], p0[1], Math.atan2(p1[1] - p0[1], p1[0] - p0[0]));
  const L = 13.91, hS = K.vyskaF(G, L / 2, -2.0), z = (h) => hS + h;     // výšky od chodníku před průčelím
  const OKAP = z(18.5), M1 = z(21.9), TOP = z(22.7);
  const A = [0, 0], B = [L, 0], f = (k) => k * L;
  const Pm = [[0, 0], [L, 0], [14.19, 13.5], [-0.39, 13.5]], Pk = [[-0.39, 13.5], [5.7, 13.5], [5.64, 18.99], [-0.54, 18.73]];
  const plna = (P, Q, h0, h1, c) => K.quad('X', G, [...P, h0], [...Q, h0], [...Q, h1], [...P, h1], c);

  // ---------- hmota ----------
  K.hranol(G, Pm, D, z(0.5), '#9b8f82', { vicko: false });
  plna(A, B, z(0.5), z(4.6), RUZ0);
  plna(A, B, z(4.6), OKAP, KREM);
  plna(Pm[1], Pm[2], z(0.5), OKAP, K.sv(KREM, 0.93));                    // k Carlsbad Plaza
  plna(Pm[2], [5.7, 13.5], D, OKAP, K.sv(KREM, 0.9));
  plna(Pm[3], Pm[0], z(0.5), OKAP, K.sv(KREM, 0.93));                    // k domu čp. 467
  K.hranol(G, Pk, D, z(20.6), K.sv(KREM, 0.92), { vicko: false });       // zadní křídlo
  K.valba(G, -0.45, 5.67, 13.5, 18.85, z(20.6), 1.0, BRID, { presah: 0.2 });

  // ---------- přízemí ----------
  K.pasy(G, A, B, z(0.5), z(4.3), 0.5, K.sv(RUZ0, 0.9));
  const okno = (u, h0, h1, o = {}) => K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: 1.05, rady: [[h0, h1]], sklo: SKLO, ram: DET, ramS: 0.16, pricle: RAM, sviti: 0.3, ...o });
  for (const k of [0.135, 0.265, 0.735, 0.88]) okno(f(k), z(0.95), z(3.2), { oblouk: 'pul', ramS: 0.2 });
  K.dvere(G, A, B, f(0.5), 1.85, z(3.5), { h0: z(0.15), barva: '#3b2620', ram: DET, ramS: 0.15 });
  { const C = G.sub(f(0.5), -0.6, 0); K.sedlo(C, -1.4, 1.4, -0.75, 0.6, z(3.95), 0.55, '#3f4449', { osa: 's', presah: 0.05, stit: '#3f4449', tasky: false }); }
  K.box(G, -0.05, L + 0.05, -0.25, 0.02, z(4.3), z(4.6), DET);

  // ---------- patra: lizénová pole, okna, balkony ----------
  const osy = [0.148, 0.275, 0.434, 0.545, 0.717, 0.857].map(f), PAT = [5.0, 9.2, 13.4];
  PAT.forEach((b, i) => {
    for (const [k, sw] of [[0.212, 0.45], [0.395, 0.3], [0.49, 0.35], [0.598, 0.3], [0.785, 0.45]]) K.box(G, f(k) - sw / 2, f(k) + sw / 2, -0.06, 0.02, z(b + 0.35), z(b + 3.75), RUZ);
    K.okna(G, A, B, { pozice: osy, pocet: 6, sirka: 1.1, rady: [[z(b + 0.5), z(b + 2.5)]], sklo: SKLO, ram: DET, ramS: 0.14, pricle: RAM, sviti: 0.3 });
    if (i < 2) K.box(G, -0.05, L + 0.05, -0.12, 0.02, z(b + 3.3), z(b + 3.6), DET);
  });
  const balkon = (k0, k1, b) => {
    const u0 = f(k0), u1 = f(k1), hl = 1.05;
    K.box(G, u0, u1, -hl, 0.02, z(b - 0.35), z(b), DET, { top: K.sv(DET, 0.95) });
    for (let u = u0 + 0.4; u < u1 - 0.2; u += 1.6) K.box(G, u - 0.1, u + 0.1, -0.7, 0.02, z(b - 0.85), z(b - 0.35), DET);   // konzoly
    K.balustrada(G, [u0 + 0.1, -hl + 0.12], [u1 - 0.1, -hl + 0.12], z(b), 0.95, ZEL, { krok: 0.2, sokl: false });
    for (let u = u0 + 0.1; u <= u1 - 0.05; u += Math.max(1.2, (u1 - u0 - 0.2) / Math.max(1, Math.round((u1 - u0) / 2)))) K.box(G, u - 0.13, u + 0.13, -hl, -hl + 0.26, z(b), z(b + 1.0), DET);
    K.box(G, u1 - 0.36, u1 - 0.1, -hl, -hl + 0.26, z(b), z(b + 1.0), DET);
    for (const [s0, s1] of [[u0, u0 + 0.12], [u1 - 0.12, u1]]) K.box(G, s0, s1, -hl, 0, z(b), z(b + 1.0), DET);
  };
  balkon(0.03, 0.355, 5.0); balkon(0.615, 1.0, 5.0);
  balkon(0.053, 0.98, 9.2);
  balkon(0.077, 0.348, 13.4); balkon(0.627, 0.91, 13.4);
  // vlys s konzolami a okapová římsa
  K.box(G, -0.05, L + 0.05, -0.1, 0.02, z(16.7), z(17.4), K.sv(KREM, 1.03));
  for (let u = 0.6; u < L; u += 1.25) K.box(G, u - 0.12, u + 0.12, -0.35, 0.02, z(17.1), z(17.9), DET);
  K.rimsa(G, Pm, OKAP - 0.6, 0.6, 0.5, DET, { top: '#3e4248' });

  // ---------- mansarda ----------
  {
    const I = K.odsad(Pm, -1.3), aw = [1, G.P(0, 0, M1)[1], G.P(0, 0, OKAP)[1], 0], Q = K.ccw(Pm);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', G, [...Q[i], OKAP], [...Q[j], OKAP], [...I[j], M1], [...I[i], M1], BRID, aw); }
    const C = I.reduce((a, q) => [a[0] + q[0] / 4, a[1] + q[1] / 4], [0, 0]);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.tri('R', G, [...I[i], M1], [...I[j], M1], [...C, TOP], K.sv(BRID, 0.9)); }
    K.box(G, 4.2, 4.8, 7.0, 7.6, z(20), TOP + 0.8, '#a37a64', { top: '#5d4a40' });
    // zděné vikýře se segmentovými štíty
    for (const [k0, k1, vs, ok] of [[0.165, 0.34, 0.9, false], [0.35, 0.63, 1.7, true], [0.64, 0.83, 0.9, false]]) {
      const u0 = f(k0), u1 = f(k1), hv = z(21.2);
      K.box(G, u0, u1, -0.05, 1.6, OKAP - 0.6, hv, KREM);
      for (const u of [u0 + 0.12, u1 - 0.12]) K.box(G, u - 0.15, u + 0.15, -0.15, 0.02, OKAP, hv, DET);
      K.okna(G, [u0, -0.05], [u1, -0.05], { pocet: 2, okraj: (u1 - u0) * 0.22, sirka: 0.85, rady: [[z(19.0), z(20.7)]], sklo: SKLO, ram: DET, ramS: 0.12, pricle: RAM, sviti: 0.3 });
      K.box(G, u0 - 0.1, u1 + 0.1, -0.3, 0.02, hv, hv + 0.25, DET);
      K.stit(G, [u0, -0.1], [u1, -0.1], hv + 0.25, vs, KREM, 'pul', { tl: 0.35, od: 0.0, lem: DET });
      if (ok) K.okna(G, [u0, -0.12], [u1, -0.12], { pozice: [(u1 - u0) / 2], pocet: 1, sirka: 0.55, rady: [[hv + 0.6, hv + 1.1]], sklo: SKLO, ram: DET, ramS: 0.1, parapet: false, sviti: 0.2 });
      K.sedlo(G, u0 + 0.1, u1 - 0.1, 0.0, 2.8, hv + 0.2, vs * 0.9, BRID, { presah: 0.05, stit: false });
    }
    // nárožní věžičky se špičkami
    for (const k of [0.125, 0.87]) {
      const u = f(k);
      K.box(G, u - 0.4, u + 0.4, -0.2, 0.6, OKAP - 0.6, z(21.6), KREM, { top: DET });
      K.box(G, u - 0.18, u + 0.18, -0.25, -0.2, z(19.4), z(20.4), RUZ);
      K.kupole(G, u, 0.2, 0.42, z(21.6), 0.8, BRID, { n: 8, m: 4 });
      K.jehlan(G, u, 0.2, 0.08, 0, z(22.4), z(23.3), 4, ZEL, { buf: 'X' });
    }
  }

  // ---------- zadní strana a zadní křídlo (bez fotek) ----------
  {
    const tz = K.vyskaF(G, 10, 15), rady = PAT.map((b) => [z(b + 0.5), z(b + 2.4)]).filter(([a]) => a > tz + 0.6);
    K.okna(G, Pm[2], [5.7, 13.5], { pocet: 3, okraj: 1.2, sirka: 1.0, rady, sklo: SKLO, ram: DET, ramS: 0.12, pricle: RAM, sviti: 0.3 });
    const tk = K.vyskaF(G, 2.5, 20), rk = PAT.map((b) => [z(b + 0.5), z(b + 2.4)]).filter(([a]) => a > tk + 0.6);
    for (const [P, Q, n] of [[Pk[2], Pk[3], 2], [Pk[3], Pk[0], 2], [Pk[1], Pk[2], 2]]) K.okna(G, P, Q, { pocet: n, okraj: 1.4, sirka: 1.0, rady: rk, sklo: SKLO, ram: DET, ramS: 0.12, pricle: RAM, sviti: 0.3 });
  }
}
