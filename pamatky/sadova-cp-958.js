// Sadová 958, Karlovy Vary: krémový dům, který patří k sousednímu Anglickému dvoru (č. p. 956, vlastní hotový model). Osy 2 + 1 + 2,
// parter se vstupem v oblouku, 4 patra, balkony (níž bílá balustráda, ve 3. patře kované zábradlí), hustý štukový vlys, vysoká
// břidlicová mansarda se dvěma řadami obloukových vikýřů po třech, nahoře plochá s klimatizacemi. Podle fotek z Commons (018 a 022
// čelně, 016, 021), ortofota a laseru (střecha p98 26,4 m nad ulicí). Zadní strana je odhad.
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
  const O = w(1046.04, 1289.01), Q = w(1057.18, 1290.69), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]), L = Math.hypot(Q[0] - O[0], Q[1] - O[1]);
  // výška chodníku v mapě = nejnižší terén těsně před průčelím
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * L * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * L * k - Math.cos(ANG) * 1.5);
  const z0 = Math.min(ul(0.05), ul(0.5), ul(0.95)) - 0.2, G = K.ramec(O[0], O[1], z0, ANG), DNO = Math.min(M.b - z0, -0.6);
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.15);
  const ZL = G.st(...w(1042.76, 1303.45)), ZR = G.st(...w(1055.34, 1305.09)), D = Math.min(ZL[1], ZR[1]);   // zadní rohy
  const C = { stuk: '#f5f1e4', sklo: '#45515f', kov: '#2f3133', strecha: '#4a5058' };
  const ZED = '#ebe1c0', E = 18.4, MZ = E + 5.9, PATRA = [[5.6, 7.6], [9.0, 10.9], [12.2, 13.9], [15.0, 16.6]];
  const T = prvky(K, G, L, C), c = L / 2, V = [1.35, 2.65], R = [L - 3.15, L - 1.85], OSY = [...V, c - 0.3, ...R];
  K.hranol(G, P, DNO, 1.3, '#b5aa92', { vicko: false });
  K.hranol(G, P, 1.3, E, ZED, { vicko: C.strecha, vickoBuf: 'R' });
  T.okna([...V, ...R], 0.8, 0.4, 0.95, { ram: null, pricle: false, parapet: false });
  T.pas(1.2, 1.4, 0.12, '#a9a397');
  K.pasy(G, [0, 0], [L, 0], 1.3, 4.7, 0.45, K.sv(ZED, 0.9));
  T.okna([...V, ...R], 0.95, 2.2, 4.0);
  K.dvere(G, [0, 0], [L, 0], OSY[2], 1.3, 3.5, { h0: 0.9, oblouk: 'pul', barva: '#6a5242', ram: C.stuk, ramS: 0.28 });
  T.supra(OSY[2], 2.0, 4.35, 'troj', 0.6);
  // 1. patro: bílé balkony vlevo a vpravo
  T.okna(OSY, 0.95, ...PATRA[0]);
  T.balkon(0.1, 3.9, 5.0, 1.05, C.stuk); T.balkon(L - 4.4, L - 0.4, 5.0, 1.05, C.stuk);
  T.pas(4.7, 5.0, 0.25);
  // 2. patro: kovaná zábradlí na konzolách, bohaté štuky
  T.pas(8.2, 8.45, 0.2);
  T.okna(OSY, 0.95, ...PATRA[1]);
  T.balkon(0.1, 3.9, 8.6, 1.05); T.balkon(L - 4.4, L - 0.4, 8.6, 1.05);
  for (const [u, s] of [[2.0, 2.6], [OSY[2], 1.5], [L - 2.5, 2.6]]) T.supra(u, s, 11.15, 'seg', 0.5);
  T.okna(OSY, 0.95, ...PATRA[2]);
  T.pas(14.35, 14.6, 0.15);
  T.okna(OSY, 0.9, ...PATRA[3]);
  T.konzoly(16.95, 0.85, 0.5, 0.45);
  T.pas(17.8, E, 0.65);
  // mansarda se dvěma řadami vikýřů, světlý hřebínek požární zdi k č. p. 956
  const meze = (t) => [ZL[0] * t / ZL[1], L + (ZR[0] - L) * t / ZR[1]];
  T.strecha(meze, [[-0.4, E], [2.6, MZ, '#5a6066'], [4.0, MZ + 0.9, '#5a6066'], [D - 2.4, MZ + 0.7], [D, E]], E, '#d9d2ba');
  for (const [u, s, nk] of [[1.85, 1.9, 2], [OSY[2], 1.35, 1], [L - 2.35, 1.9, 2]]) {
    T.vikyr(u, s, E + 0.1, 1.75, 'pul', { nk, k: s * 0.4, w1: 0.5 });
    T.vikyr(u, s * 0.85, E + 3.0, 1.35, 'pul', { nk, k: s * 0.33, w1: 0.42, ins: 1.5, d: 1.8 });
  }
  for (const k of [0, 1]) for (const [a, b] of [[[-0.4, E + 0.1], [2.6, MZ + 0.1]], [[2.6, MZ + 0.1], [4.0, MZ + 1.0]], [[4.0, MZ + 1.0], [D - 2.4, MZ + 0.8]]]) {
    const x = (t) => meze(t)[k] + (k ? -0.14 : 0.14); K.tram(G, [x(a[0]), ...a], [x(b[0]), ...b], 0.3, 0.3, '#8b9094');
  }
  for (const t of [9.4, 11.2]) for (let i = 0; i < 5; i++) K.box(G, 3.2 + i * 1.4, 4.1 + i * 1.4, t, t + 0.6, MZ + 0.7, MZ + 1.6, '#d5d8da');
  T.komin(0.6, 7.5, 0.7, 1.4, MZ, MZ + 2.4, '#e2dac4');
  // zadní stěny do svahu (odhad: hladká omítka, okna jen nad terénem)
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.n[1] < 0.5) continue;
    const m = [(e.A[0] + e.B[0]) / 2 + e.n[0] * 1.5, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.5], tz = K.vyskaF(G, ...m), n = Math.max(1, Math.round(e.L / 2.8));
    K.okna(G, e.A, e.B, { pocet: n, sirka: 1.0, rady: PATRA.filter(([h0]) => h0 > tz + 0.8), sklo: C.sklo, ram: null, parapet: false });
  }
}
