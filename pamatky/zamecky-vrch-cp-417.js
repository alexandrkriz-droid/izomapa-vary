// Zámecký vrch 417: řadový dům mezi č. p. 2112 (J) a úzkým domem bez adresy (S), jeden stavební celek s ním a s č. p. 2085.
// Do uličky (V) tmavá šedohnědá střecha s řadou drobných vikýřků nad okapem a řadou střešních oken, za hřebenem mírná tmavá
// plechová plocha k západu, vzadu světlá zeď s vyšším bočním dílem.
// Fotka není: barvu (krémová, podle sousedního celku č. p. 2085 na fotce Commons 099) a okna jsou odhad. Střecha podle ortofota,
// výšky podle laseru DMP 1G (zadní plocha 427,5–428,6 m n. m.; přední díl je novější než laser, okap odhadem 422,5).
export default function (M, K) {
  const DL = 5.6;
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
  const komin = (x, y, h0, h1, col = '#a4664a', a = 0.4) => { const [s, t] = w([x, y]); K.box(S, s - a, s + a, t - a, t + a, e(h0), e(h1), col, { top: '#4e4a45' }); };
  const SV = [1411.52, 1123.01], SZ = [1398.2, 1120.2], JZ = [1400.52, 1110.55], JV = [1413.8, 1113.61], P = [SV, SZ, JZ, JV];
  const ZED = '#ddd1b0', BILA = '#efe9da', SOKL = '#99907f', PART = '#c7bb9c', BRID = '#5b5754', PLECH = '#6b6f74', RAM = '#f1ede4', ZAB = '#4a4c50';
  const HE = 32.3, HV = 38.7, HZ = 37.4, { L, G } = seg(JV, SV), Lz = seg(JV, JZ).L, th = 7.0;
  const T = (s, t, h) => [...mid(mid(JV, SV, s / L), mid(JZ, SZ, s / L), t / Lz), h];
  hr(P, null, 14.2, SOKL); hr(P, 14.2, 17.7, PART); hr(P, 17.7, HE, ZED);
  st(JZ, JV, HE - 0.1, [[0, HZ - 0.1], [Lz - th, HV - 0.1], [Lz, HE]], ZED); st(SV, SZ, HE - 0.1, [[0, HE], [th, HV - 0.1], [Lz, HZ - 0.1]], ZED); st(SZ, JZ, HE - 0.1, [[0, HZ - 0.1], [L, HZ - 0.1]], ZED);
  pl([T(0, -0.35, HE - 0.3), T(L, -0.35, HE - 0.3), T(L, th, HV), T(0, th, HV)], BRID); pl([T(0, th, HV), T(L, th, HV), T(L, Lz + 0.3, HZ), T(0, Lz + 0.3, HZ)], PLECH, false);
  K.box(G, 0, L, th - 0.12, th + 0.12, e(HV - 0.1), e(HV + 0.12), '#8d8a85');
  // průčelí do uličky
  pas(JV, SV, 17.5, 0.3, 0.2, BILA); pas(JV, SV, HE - 0.5, 0.5, 0.4, BILA);
  const U = [1.25, 3.6, 6.0, 8.4], R = [[18.4, 20.3], [21.9, 23.8], [25.3, 27.2], [28.7, 30.5]];
  ok(JV, SV, U, 1.1, R, { ram: BILA, pricle: RAM, parapet: true }); ok(JV, SV, [1.6, 4.8, 8.0], 1.9, [[14.3, 16.9]], { ram: BILA, sklo: '#2c343e', vzdy: 1, sviti: 0.7 });
  for (const h of [21.7, 25.1]) balkon(JV, SV, 2.8, 6.8, h, 0.8, BILA, ZAB);
  for (const h of [21.0, 24.4, 27.9]) pas(JV, SV, h, 0.15, 0.08, BILA);
  // vikýřky nad okapem a střešní okna
  for (let i = 0; i < 5; i++) { const s = L * (i + 0.5) / 5; K.box(G, s - 0.55, s + 0.55, 0.25, 2.2, e(HE), e(HE + 1.6), BRID, { top: '#7a7f84' }); K.okna(G, [s - 0.55, 0.25], [s + 0.55, 0.25], { pocet: 1, sirka: 0.75, rady: [[e(HE + 0.3), e(HE + 1.4)]], sklo: '#3b4552', ram: RAM, ramS: 0.09, parapet: false }); }
  const okno = (s, t, b, d) => { const h = (q) => HE + (HV - HE) * (q + 0.35) / (th + 0.35) + 0.0, k = 0.12; pl([T(s - b / 2, t, h(t) + k), T(s + b / 2, t, h(t) + k), T(s + b / 2, t + d, h(t + d) + k), T(s - b / 2, t + d, h(t + d) + k)], '#a9bfc4', false); };
  for (const s of [1.3, 3.0, 5.6, 7.0]) okno(s, 3.3, 0.9, 1.1);
  // zadní (západní) stěna, vyšší boční díl a terasa
  ok(SZ, JZ, [2.0, 4.9, 7.8], 1.2, [[24.8, 26.4], [28.0, 29.8], [31.2, 33.0], [34.3, 36.2]], { ram: BILA, pricle: RAM });
  bx(SZ, JZ, 0.3, 3.4, 0.0, 3.4, HZ - 1.5, HZ + 1.3, ZED, { top: PLECH }); balkon(SZ, JZ, 3.9, 9.4, 34.1, 0.9, BILA, ZAB);
  { const [x, y] = T(7.5, 7.6).slice(0, 2); komin(x, y, 37.8, 40.0, '#8f8a84', 0.4); } { const [x, y] = T(1.5, 5.2).slice(0, 2); komin(x, y, 36.3, 39.6, '#8f8a84', 0.3); }
}
