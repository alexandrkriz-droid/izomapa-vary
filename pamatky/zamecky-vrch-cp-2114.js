// Zámecký vrch 2114: dlouhý prohnutý dům podél oblouku ulice, novostavba. Pískově žlutá omítka s bílými rámy oken, severní nároží
// zelenkavé, světlý kamenný parter s oblouky, podél ulice řada balkonů s tmavým zábradlím. Taškově červená střecha sleduje oblouk:
// hřeben uprostřed, na severu valba, do ulice pět a do dvora tři trojúhelníkové štítové vikýře. Na jihu nízký díl s terasou.
// Podle fotky z Commons zamecky-vrch 015 (severní polovina průčelí: žlutá + zelené nároží, tři řady oken, vikýře), ortofota
// (oblouk hřebene, vikýře, jižní terasa) a laseru DMP 1G (okap ~413,8, hřeben 418,4, terasa 410,7 m n. m.).
// Dvorní (západní) a jižní strana jsou odhad ve stylu průčelí. Růžový dům na fotce 095 je č. p. 411, ne tento.
export default function (M, K) {
  const DL = 5.6;
  // ---------- pomůcky: světové souřadnice, výšky v m n. m. − 390 (laser) posunuté o DL na zjednodušený terén mapy ----------
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, S = K.svet;
  const w = ([x, y]) => [x - OX, y - OY], e = (v) => v - 2.6 + DL - M.g;
  const D = Math.min(K.dno, ...M.budovy[0].p.map(([x, y]) => K.vyska(x, y) - M.g - 0.8));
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
  // sedlový vikýř nad stěnou A -> B: střed u, šířka b, líc dt za stěnou, hloubka hl, spodek h, výška čela v
  const vik = (A, B, u, b, dt, hl, h, v, zed, str, o = {}) => {
    const { G } = seg(A, B), sv = o.sv ?? b * 0.42;
    K.box(G, u - b / 2, u + b / 2, dt, dt + hl, e(h), e(h + v), zed);
    if (o.okno !== 0) K.okna(G, [u - b / 2, dt], [u + b / 2, dt], { pocet: o.pocet || 1, okraj: 0.25, sirka: o.okno || b * 0.5, rady: [[e(h + 0.35), e(h + v - 0.2)]], sklo: '#3b4552', ram: o.ram || '#eeeae0', ramS: 0.1, parapet: false });
    K.sedlo(G, u - b / 2, u + b / 2, dt, dt + hl, e(h + v), sv, str, { osa: 't', presah: 0.18, stit: zed });
  };
  // nízký válcový obrys (oblouk) nad stěnou: valená střecha s čelem
  const oblouk = (L, h, v, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [L / 2 + Math.cos(a) * L / 2, h + Math.sin(a) * v]; });
  const deska = (P, h, col, B = 'R') => K.deska(S, P.map(w), e(h), col, { buf: B });
  const komin = (x, y, h0, h1, col = '#a4664a', a = 0.4) => { const [s, t] = w([x, y]); K.box(S, s - a, s + a, t - a, t + a, e(h0), e(h1), col, { top: '#4e4a45' }); };
  const E = [[1444.9, 1086.0], [1445.47, 1090.4], [1445.32, 1095.5], [1444.43, 1099.88], [1442.93, 1104.08], [1440.46, 1108.53], [1438.13, 1111.5]];
  const Z = [[1429.25, 1106.71], [1432.93, 1099.86], [1431.55, 1099.02], [1432.46, 1097.34], [1433.44, 1097.45], [1434.17, 1093.84], [1433.39, 1093.7], [1432.63, 1085.95]];
  const ZED = '#d6bf83', ZEL = '#a9b88c', PART = '#c9c0ac', BILA = '#ece7d9', TASKY = '#b4583a', ZAB = '#3f4246', SOKL = '#9d9586';
  const HE = 23.9, HV = 28.4;
  const P = [...E, ...Z];
  hr(P, null, 10.6, SOKL); hr(P, 10.6, 13.9, PART); hr(P, 13.9, HE, ZED);
  // severní zelenkavé nároží (obklad přes žlutou)
  for (const [A, B] of [[E[4], E[5]], [E[5], E[6]], [E[6], Z[0]]]) bx(A, B, -0.02, seg(A, B).L + 0.02, 0.06, 0, 13.9, HE, ZEL);
  const PR = P.map((p, i) => [p, P[(i + 1) % P.length]]).filter(([a, b]) => seg(a, b).L > 0.9);
  for (const [A, B] of PR) { pas(A, B, 13.7, 0.3, 0.18, BILA); pas(A, B, HE - 0.4, 0.4, 0.35, BILA); }
  // střecha podél oblouku
  const R = [[1435.3, 1103.3], [1437.9, 1098.2], [1438.9, 1093.0], [1438.8, 1085.75]], q = (a, h) => [...a, h], o = 0.45, hk = HE - 0.1;
  const Pk = K.odsad([...E, [1429.25, 1106.71], [1432.9, 1099.6], [1433.6, 1094], [1432.63, 1085.95]], o), [e0, e1, e2, e3, e4, e5, e6, z3, z2, z1, z0] = Pk.map((p) => q(p, hk));
  const [r1, r2, r3, r4] = R.map((p) => q(p, HV));
  for (const t of [[e0, e1, r4], [e1, r3, r4], [e1, e2, r3], [e2, e3, r3], [e3, r2, r3], [e3, e4, r2], [e4, r1, r2], [e4, e5, r1], [e5, e6, r1], [e6, z3, r1], [z3, z2, r1], [z2, r2, r1], [z2, z1, r2], [z1, r3, r2], [z1, z0, r3], [z0, r4, r3]]) pl(t, TASKY);
  { const A = Z[7], B = E[0], L = seg(A, B).L; st(A, B, HE - 0.1, [[0, HE], [L * 0.5, HV - 0.12], [L, HE]], ZED, 0.1); ok(A, B, [L * 0.5], 1.2, [[HE + 0.6, HE + 2.4]], { ram: BILA, pricle: BILA, od: 0.12 }); }
  // vikýře: do ulice pět, do dvora tři
  const OE = (k) => { const L = seg(E[k], E[k + 1]).L; return [E[k], E[k + 1], L / 2]; };
  for (const [k, b, dz] of [[0, 2.7, 0], [1, 3.0, 0], [2, 2.7, 0], [3, 2.7, 0], [4, 3.0, 1]]) { const [A, B, u] = OE(k); vik(A, B, u, b, 0.35, 4.0, HE - 0.1, 1.9, dz ? ZEL : ZED, TASKY, { pocet: 2, okno: 0.75, sv: 1.35 }); }
  vik([1434.0, 1093.8], [1432.63, 1085.95], 3.9, 2.4, 0.5, 4.0, HE, 2.1, ZED, TASKY, { sv: 1.0, okno: 1.0 });
  vik([1433.3, 1099.6], [1434.0, 1093.8], 2.9, 2.4, 0.5, 4.0, HE, 2.1, ZED, TASKY, { sv: 1.0, okno: 1.0 });
  vik([1429.25, 1106.71], [1432.93, 1099.86], 3.9, 2.2, 0.5, 4.0, HE, 2.0, ZED, TASKY, { sv: 0.9, okno: 0.9 });
  // okna a balkony
  const RD = [[14.6, 16.7], [17.8, 19.9], [21.0, 22.9]], O = { ram: BILA, pricle: BILA };
  for (let k = 0; k < 6; k++) {
    const A = E[k], B = E[k + 1], L = seg(A, B).L, n = Math.max(1, Math.round(L / 2.1));
    ok(A, B, n, 1.05, RD, { ...O, od: 0.09 });
    ok(A, B, Math.max(1, Math.round(L / 2.6)), 1.6, [[10.4, 12.7]], { ram: BILA, oblouk: 'seg', sklo: '#2c343e', sviti: 0.7, vzdy: 1 });
    if (k > 0 && k < 5) { balkon(A, B, 0.15, L - 0.15, 14.4, 0.95, BILA, ZAB); balkon(A, B, k === 4 ? 0.3 : L * 0.15, k === 4 ? L - 0.3 : L * 0.85, 17.6, 0.9, BILA, ZAB); }
  }
  ok(E[6], Z[0], [1.8, 5.0, 8.2], 1.05, RD, { ...O, od: 0.09 });
  ok(Z[0], Z[1], [1.7, 3.9, 6.1], 1.05, RD, O); ok(Z[4], Z[5], [1.85], 1.4, RD, O); ok(Z[6], Z[7], [1.6, 3.9, 6.2], 1.1, RD, O);
  balkon(Z[6], Z[7], 0.6, 7.2, 17.6, 1.0, BILA, ZAB);
  ok(Z[7], E[0], [9.3, 11.2], 1.0, [[18.2, 20.0], [21.3, 23.0]], O); ok(Z[7], E[0], [1.6, 4.4, 7.0], 1.4, [[21.0, 23.0]], O);
  // jižní nízký díl s terasou a schodišťový přístavek
  const J1 = [[1432.63, 1085.95], [1432.35, 1083.0], [1436.7, 1082.54], [1441.09, 1082.17], [1441.41, 1086.29]], J2 = [[1432.35, 1083.0], [1432.1, 1080.51], [1436.44, 1080.06], [1436.66, 1082.54]];
  hr(J1, null, 20.5, ZED); deska(J1, 20.5, '#a8a39a', 'X'); hr(J2, null, 18.0, PART); deska(J2, 18.0, '#8d8a85', 'X');
  for (const [A, B] of [[J1[0], J1[1]], [J1[1], J1[3]], [J1[3], J1[4]]]) { bx(A, B, 0, seg(A, B).L, 0.05, 0.12, 20.5, 21.4, BILA); }
  for (const [A, B] of [[J2[0], J2[1]], [J2[1], J2[2]], [J2[2], J2[3]]]) bx(A, B, 0, seg(A, B).L, 0.05, 0.12, 18.0, 18.9, PART);
  { const { G } = seg(J1[1], J1[3]); K.box(G, 1.2, 3.0, 1.2, 2.3, e(20.5), e(21.2), '#e9e6de'); K.box(G, 4.2, 5.4, 0.7, 1.5, e(20.5), e(21.1), '#e9e6de'); }
  ok(J1[1], J1[3], [5.9, 7.6], 1.2, [[14.8, 16.8], [17.9, 19.8]], O); ok(J2[1], J2[2], [2.2], 1.6, [[14.9, 16.8]], O); ok(J1[0], J1[1], [1.5], 1.2, [[17.6, 19.5]], O);
  for (const [x, y] of [[1434.6, 1104.6], [1437.0, 1096.6], [1438.4, 1089.4], [1441.8, 1097.5]]) komin(x, y, 25, 29.3, '#d8d0c2', 0.32);
}
