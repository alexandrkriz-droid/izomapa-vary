// Zámecký vrch 412: secesní nárožní dům na špici mezi ulicí Zámecký vrch (SV) a horní uličkou (Z). Béžově olivová fasáda se
// štukem, do ulice (SV) i na úzké severní čelo vysoké volutové štíty s půlkruhovým oknem, reliéfem a obeliskem se zlatou korouhví,
// zaoblený arkýř na severovýchodním nároží s červenou stříškou, zelená zábradlí balkonů, bosovaný parter s výlohou. Střecha
// z červených tašek: hřeben od severu k č. p. 411 a příčné hřebeny ke štítům.
// Podle fotek z Commons (zamecky-vrch 015 průčelí, 094/095 štít zblízka, 099 severní čelo, 096 parter), ortofota (hvězda
// hřebenů, bílé hrany štítů) a laseru DMP 1G (okap ~417,5, hřeben 420,9 m n. m.). Západní strana do uličky je odhad.
export default function (M, K) {
  const DL = 5.3;
  // ---------- pomůcky: světové souřadnice, výšky v m n. m. − 390 (laser) posunuté o DL na zjednodušený terén mapy ----------
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, S = K.svet;
  const w = ([x, y]) => [x - OX, y - OY], e = (v) => v - 2.6 + DL - M.g;
  const D = Math.min(K.dno, ...M.budovy[0].p.map(([x, y]) => K.vyska(x, y) - M.g - 0.8));
  const mid = (A, B, k = 0.5) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
  const seg = (A, B) => { const a = w(A), b = w(B), L = Math.hypot(b[0] - a[0], b[1] - a[1]); return { L, G: S.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0])) }; };
  // hranol z obrysu [x, y] (proti směru hodin), h0 = null = pod terén
  const hr = (P, h0, h1, col, o = {}) => K.hranol(S, P.map(w), h0 === null ? D : e(h0), e(h1), col, { vicko: false, ...o });
  // střešní plocha z bodů [x, y, výška], normála vždy nahoru
  const pl = (Q, col, tas = true) => {
    const q = Q.map(([x, y, h]) => [...w([x, y]), e(h)]), top = Math.max(...q.map((p) => p[2])), low = Math.min(...q.map((p) => p[2]));
    const aw = tas ? [1, S.P(0, 0, top)[1], S.P(0, 0, low)[1], 0] : [0, 0, 0, 0];
    for (let i = 1; i + 1 < q.length; i++) {
      const [a, b, c] = [q[0], q[i], q[i + 1]], n = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      if (Math.abs(n) > 1e-6) K.tri('R', S, a, n > 0 ? b : c, n > 0 ? c : b, col, aw);
    }
  };
  // svislá stěna mezi A a B pod lomenou horní hranou: prof = [[u, výška], …], spodek h0
  const st = (A, B, h0, prof, col, tl = 0.02, od = 0) => { const { L, G } = seg(A, B); K.profil(G, [0, 0], [L, 0], [[0, e(h0)], [L, e(h0)], ...prof.slice().reverse().map(([u, h]) => [u, e(h)])], tl, col, { od }); };
  // kvádr na stěně A -> B: u0..u1 podél, od −ven do +dovnitř
  const bx = (A, B, u0, u1, ven, dov, h0, h1, col, o) => { const { G } = seg(A, B); K.box(G, u0, u1, -ven, dov, e(h0), e(h1), col, o); };
  const pas = (A, B, h, v, p, col) => bx(A, B, -p * 0.5, seg(A, B).L + p * 0.5, p, 0.02, h, h + v, col);
  // okna: osy = pole vzdáleností od A nebo počet; řady pod terénem se vynechají
  const ok = (A, B, osy, sirka, rady, o = {}) => {
    const { L, G } = seg(A, B), U = Array.isArray(osy) ? osy : Array.from({ length: osy }, (_, i) => L * (i + 0.5) / osy);
    for (const u of U) for (const [h0, h1] of rady) {
      if (e(h0) < K.vyskaF(G, u, -0.6) + 0.35 && !o.vzdy) continue;
      K.okna(G, [0, 0], [L, 0], { pozice: [u], pocet: 1, sirka, rady: [[e(h0), e(h1)]], sklo: '#3b4552', ramS: 0.13, parapet: false, sviti: 0.3, ...o });
    }
  };
  const balkon = (A, B, u0, u1, h, hl, col, zab, plne = false) => {
    bx(A, B, u0, u1, hl, 0, h - 0.2, h, col);
    if (plne) { bx(A, B, u0, u1, hl, 0, h - 0.2, h + 1.0, zab, { top: K.sv(zab, 0.8) }); return; }
    bx(A, B, u0, u1, hl, -hl + 0.06, h, h + 0.95, zab); bx(A, B, u0, u0 + 0.06, hl, 0, h, h + 0.95, zab); bx(A, B, u1 - 0.06, u1, hl, 0, h, h + 0.95, zab);
  };
  // nízký válcový obrys (oblouk) nad stěnou: valená střecha s čelem
  const oblouk = (L, h, v, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [L / 2 + Math.cos(a) * L / 2, h + Math.sin(a) * v]; });
  const komin = (x, y, h0, h1, col = '#a4664a', a = 0.4) => { const [s, t] = w([x, y]); K.box(S, s - a, s + a, t - a, t + a, e(h0), e(h1), col, { top: '#4e4a45' }); };
  const T1 = [1419.06, 1134.6], T2 = [1415.35, 1132.15], W1 = [1415.28, 1127.85], S1 = [1418.5, 1115.84], S2 = [1428.44, 1122.16], T3 = [1420.94, 1133.38];
  const P = [T1, T2, W1, S1, S2, T3];
  const ZED = '#c9c2a0', STUK = '#ded7ba', BOS = '#b9b18f', SOKL = '#8f8b78', TASKY = '#a2513a', ZAB = '#4f7a64', RAM = '#ece7d6', ZLATO = '#c9a24e';
  const HE = 27.4, HV = 30.9, C = [1420.7, 1124.3], N0 = [1417.2, 1133.35], SM = mid(S1, S2);
  hr(P, null, 11.9, SOKL); hr(P, 11.9, 15.6, BOS); hr(P, 15.6, HE, ZED);
  for (const [A, B] of [[T3, T1], [T1, T2], [T2, W1], [W1, S1], [S2, T3]]) { pas(A, B, 15.4, 0.3, 0.2, STUK); pas(A, B, HE - 0.45, 0.45, 0.4, STUK); }
  // střecha: hlavní hřeben S–J, okapy podél uličky a ulice
  const pr = (a, h) => [...a, h], Pk = K.odsad(P.map((p) => p), 0.35), [t1, t2, w1, s1, s2, t3] = Pk, hk = HE - 0.1;
  pl([pr(t2, hk), pr(w1, hk), pr(N0, HV)], TASKY); pl([pr(w1, hk), pr(C, HV), pr(N0, HV)], TASKY); pl([pr(w1, hk), pr(s1, hk), pr(C, HV)], TASKY); pl([pr(s1, hk), pr(SM, HV), pr(C, HV)], TASKY);
  pl([pr(s2, hk), pr(C, HV), pr(SM, HV)], TASKY); pl([pr(s2, hk), pr(t3, hk), pr(C, HV)], TASKY); pl([pr(t3, hk), pr(N0, HV), pr(C, HV)], TASKY); pl([pr(t3, hk), pr(t1, hk), pr(N0, HV)], TASKY);
  // volutový štít nad stěnou A -> B v úseku u0..u0+b, s obeliskem; vrací nic
  const stit = (A, B, u0, b, v, ob) => {
    const L = seg(A, B).L, k = [[0, 0], [0.02, 0.2], [0.1, 0.24], [0.12, 0.42], [0.2, 0.47], [0.23, 0.66], [0.31, 0.71], [0.36, 0.9], [0.42, 0.93], [0.43, 1]];
    const { G } = seg(A, B), pf = [...k.map(([u, z]) => [u0 + u * b, e(HE + z * v)]), ...k.slice().reverse().map(([u, z]) => [u0 + b - u * b, e(HE + z * v)])];
    K.profil(G, [0, 0], [L, 0], pf, 0.5, ZED, { od: -0.35 });
    K.lem(G, [0, 0], [L, 0], pf, STUK, 0.16, 0.7, -0.42);
    const c = u0 + b / 2, H = G.sub(c, 0.1);
    K.box(H, -0.42, 0.42, -0.42, 0.42, e(HE + v), e(HE + v + 0.7), STUK);
    K.jehlan(H, 0, 0, 0.42, 0.24, e(HE + v + 0.7), e(HE + v + ob), 4, STUK, { buf: 'X' });
    K.box(H, -0.26, 0.26, -0.26, 0.26, e(HE + v + ob), e(HE + v + ob + 0.2), STUK);
    K.box(H, -0.04, 0.04, -0.04, 0.04, e(HE + v + ob), e(HE + v + ob + 1.7), ZLATO); K.box(H, 0, 0.75, -0.03, 0.03, e(HE + v + ob + 1.05), e(HE + v + ob + 1.45), ZLATO);
    ok(A, B, [c], b * 0.27, [[HE + 0.5, HE + 1.9]], { oblouk: 'pul', ram: STUK, ramS: 0.2, od: 0.2 });
    for (const [h, q] of [[HE + v * 0.62, 0.32], [HE - 1.35, 0.55]]) K.box(G, c - q * b * 0.42, c + q * b * 0.42, -0.24, 0, e(h), e(h + 0.75), STUK);   // štukové reliéfy
  };
  const Lse = seg(S2, T3).L;                                        // ~13,5 m
  stit(S2, T3, 1.5, 7.8, 5.6, 2.4);
  stit(T1, T2, 0.1, 4.25, 4.8, 1.9);
  // příčný hřeben ke štítu do ulice a sedlový štít do uličky
  const pricny = (A, B, u0, b, h, zpet) => {
    const L = seg(A, B).L, a = mid(A, B, u0 / L), c = mid(A, B, (u0 + b) / L), m = mid(A, B, (u0 + b / 2) / L);
    pl([pr(a, HE), pr(m, h), pr(zpet, h)], TASKY); pl([pr(c, HE), pr(zpet, h), pr(m, h)], TASKY);
    pl([pr(a, HE), pr(zpet, h), pr(mid(a, zpet, 0.6), HE)], TASKY); pl([pr(c, HE), pr(mid(c, zpet, 0.6), HE), pr(zpet, h)], TASKY);
  };
  pricny(S2, T3, 1.7, 7.4, HV + 0.1, C);
  pricny(W1, S1, 2.2, 5.6, HV - 0.2, mid(C, SM, 0.15));
  st(W1, S1, HE - 0.1, [[2.2, HE], [5.0, HV - 0.25], [7.8, HE]].map(([u, h]) => [u, h]), ZED, 0.12);
  ok(W1, S1, [5.0], 1.1, [[HE + 0.4, HE + 1.9]], { ram: RAM, od: 0.16 });
  // okna: severní čelo, ulička, průčelí
  const R = [[16.3, 18.3], [20.1, 22.1], [23.8, 25.7]], O = { ram: STUK, pricle: RAM };
  ok(T1, T2, [1.15, 3.3], 0.95, R, O);
  { const { G } = seg(T1, T2); K.okna(G, [0, 0], [4.44, 0], { pocet: 1, sirka: 2.4, rady: [[e(12.6), e(14.7)]], sklo: '#2c343e', ram: STUK, ramS: 0.14, parapet: false, sviti: 0.8 }); }
  balkon(T1, T2, 0.35, 4.1, 19.6, 0.85, STUK, ZAB);
  ok(T2, W1, [2.1], 1.0, R, O);
  ok(W1, S1, [1.6, 5.0, 8.3, 11.0], 1.0, R, { ...O, parapet: true });
  ok(S2, T3, [2.4, 4.2, 6.5, 8.4], 1.05, R, O);
  ok(S2, T3, [0.7], 0.75, R, O);
  ok(S2, T3, [2.4, 5.4, 8.4], 1.7, [[11.6, 14.3]], { ram: STUK, sklo: '#2c343e', sviti: 0.8, vzdy: 1 });
  balkon(S2, T3, 1.7, 3.3, 15.9, 0.8, STUK, ZAB); balkon(S2, T3, 7.7, 9.3, 23.4, 0.8, STUK, ZAB);
  // arkýř na nároží s konzolou a červenou stříškou, druhá stříška u č. p. 411
  bx(S2, T3, Lse - 3.3, Lse - 0.5, 0.95, 0, 16.0, 26.9, ZED); bx(S2, T3, Lse - 2.9, Lse - 0.9, 0.6, 0, 15.2, 16.0, STUK);
  bx(S2, T3, Lse - 3.45, Lse - 0.35, 1.1, 0, 26.6, 27.0, STUK);
  { const { G } = seg(S2, T3), H = G.sub(Lse - 1.9, -0.95); K.okna(H, [-1.4, 0], [1.4, 0], { pocet: 1, sirka: 1.3, rady: R.map(([a, b]) => [e(a), e(b)]), sklo: '#3b4552', ram: STUK, ramS: 0.13, pricle: RAM, parapet: false, od: 0.03 }); }
  { const { G } = seg(S2, T3); K.jehlan(G, Lse - 1.9, 0.2, 2.05, 0, e(27.0), e(29.6), 6, '#97443a', {}); K.jehlan(G, 0.75, 0.5, 1.15, 0, e(27.4), e(29.2), 6, '#97443a', {}); }
  { const [x, y] = [1422.6, 1123.4]; komin(x, y, 29, 32.4, '#b5644a', 0.35); }
}
