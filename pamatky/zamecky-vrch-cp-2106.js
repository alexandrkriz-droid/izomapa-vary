// Zámecký vrch 2106: velký moderní bytový dům proti č. p. 422. Do ulice (SV) lososově růžová fasáda se světlými pásy, zaoblenými
// arkýři a balkony s vínovým zábradlím, cihlově červený obchodní parter a šedorůžový sokl s terasou; severozápadní nároží zaoblené
// s červenou stanovou stříškou. Střecha: k ulici červená taška s vikýři a kruhově vykrojenou terasou, dál plochý světle šedý plech
// se světlíkem, k jihozápadu do svahu světlé balkony a zahloubená terasa se zasklením.
// Podle fotek z Commons (zamecky-vrch 099 průčelí šikmo, 098 a 101 obě nároží, 162 sokl), ortofota (střechy, terasy, světlík)
// a laseru DMP 1G (plochá střecha 427,0, okap k ulici 423,7, terasa 420,8, sokl 408 m n. m.). Jihozápadní strany jsou odhad.
export default function (M, K) {
  const DL = 4.2;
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
  // sedlový vikýř nad stěnou A -> B: střed u, šířka b, líc dt za stěnou, hloubka hl, spodek h, výška čela v
  const vik = (A, B, u, b, dt, hl, h, v, zed, str, o = {}) => {
    const { G } = seg(A, B), sv = o.sv ?? b * 0.42;
    K.box(G, u - b / 2, u + b / 2, dt, dt + hl, e(h), e(h + v), zed);
    if (o.okno !== 0) K.okna(G, [u - b / 2, dt], [u + b / 2, dt], { pocet: o.pocet || 1, okraj: 0.25, sirka: o.okno || b * 0.5, rady: [[e(h + 0.35), e(h + v - 0.2)]], sklo: '#3b4552', ram: o.ram || '#eeeae0', ramS: 0.1, parapet: false });
    K.sedlo(G, u - b / 2, u + b / 2, dt, dt + hl, e(h + v), sv, str, { osa: 't', presah: 0.18, stit: zed });
  };
  // nízký válcový obrys (oblouk) nad stěnou: valená střecha s čelem
  const oblouk = (L, h, v, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [L / 2 + Math.cos(a) * L / 2, h + Math.sin(a) * v]; });
  const valec = (A, B, u0, b, dt, hl, h, v, zed, str) => {
    const { G } = seg(A, B), pr = oblouk(b, h, v).map(([u, z]) => [u + u0, z]);
    for (let i = 0; i + 1 < pr.length; i++) {
      const [a, z0] = pr[i], [c, z1] = pr[i + 1];
      K.quad('R', G, [a, dt - 0.15, e(z0)], [c, dt - 0.15, e(z1)], [c, dt + hl, e(z1)], [a, dt + hl, e(z0)], str);
    }
    K.profil(G, [0, dt], [1, dt], [[u0, e(h) - 0.05], [u0 + b, e(h) - 0.05], ...pr.slice().reverse().map(([u, z]) => [u, e(z)])], 0.05, zed);
  };
  const deska = (P, h, col, B = 'R') => K.deska(S, P.map(w), e(h), col, { buf: B });
  // rámec: počátek v západním rohu, s podél jihozápadní stěny k JV, t k ulici (SV)
  const A0 = [1361.69, 1136.31], AN = Math.atan2(1127.06 - 1136.31, 1376.11 - 1361.69), c0 = Math.cos(AN), s0 = Math.sin(AN);
  const X = (s, t) => [A0[0] + c0 * s - s0 * t, A0[1] + s0 * s + c0 * t], X3 = (s, t, h) => [...X(s, t), h];
  const [gx, gy] = w(A0), G = S.sub(gx, gy, AN), kv = (a, b, c, d, h0, h1, col, o) => K.box(G, a, b, c, d, e(h0), e(h1), col, o);
  const ZED = '#dba38f', PAS = '#e6d8cb', KREM = '#e0cbb6', PART = '#9a5a4c', SOKL = '#8a7a77', TASKY = '#a9563f', PLECH = '#a7adb3', RAM = '#f1ede4', ZAB = '#6e3a45', BILA = '#ece8e0';
  const HP = 37.0, HE = 33.6, L = 17.13, sA = -3.6, sB = 20.6, tU = 24.4, tM = 18.4, tZ = 13.0;
  // hmoty: spodek celého obrysu, terasa na západě, jihozápadní křídlo, příčné křídlo k ulici
  hr(P0(), null, 18.0, SOKL); deska(P0(), 18.0, '#9b9390', 'X');
  function P0() { return K.zjednodus(M.data.budovy[0].ring.map((p) => p.slice()), 0.12); }
  hr([X(0, 0), X(L, 0), X(L, tZ), X(0, tZ)], 18, 30.6, KREM); deska([X(0, 0), X(L, 0), X(L, tZ), X(0, tZ)], 30.6, BILA, 'X');
  hr([X(4.9, 1.2), X(L, 1.2), X(L, tZ), X(4.9, tZ)], 30.6, HP, KREM); deska([X(4.6, 0.7), X(L + 0.4, 0.7), X(L + 0.4, tZ + 0.1), X(4.6, tZ + 0.1)], HP + 0.05, PLECH);
  hr([X(sA, tZ), X(sB, tZ), X(sB, tU), X(sA, tU)], 18, HE, ZED);
  hr([X(sA, tZ), X(sB, tZ), X(sB, tM), X(sA, tM)], HE, HP, KREM); deska([X(sA - 0.3, tZ - 0.3), X(sB + 0.3, tZ - 0.3), X(sB + 0.3, tM), X(sA - 0.3, tM)], HP + 0.05, PLECH);
  st(X(sB, tM), X(sB, tU), HE - 0.1, [[0, HP - 0.1], [tU - tM, HE]], ZED); st(X(sA, tU), X(sA, tM), HE - 0.1, [[0, HE], [tU - tM, HP - 0.1]], ZED);
  // plechové drážky
  for (let s = 5.4; s < L; s += 1.6) kv(s - 0.04, s + 0.04, 0.7, tM, HP + 0.05, HP + 0.12, K.sv(PLECH, 0.88));
  // červená tašková plocha k ulici s kruhově vykrojenou terasou
  const sl = (t) => HP + (HE - 0.25 - HP) * (t - tM) / (tU + 0.35 - tM), ts = 13.4, tr = 2.6;
  for (const [a, b] of [[sA - 0.25, ts - tr], [ts + tr, sB + 0.25]]) pl([X3(a, tM, HP), X3(b, tM, HP), X3(b, tU + 0.35, HE - 0.25), X3(a, tU + 0.35, HE - 0.25)], TASKY);
  const ob = Array.from({ length: 9 }, (_, i) => { const a = Math.PI * i / 8; return [ts - Math.cos(a) * tr, 22.0 - Math.sin(a) * tr]; });
  pl([X3(ts - tr, tM, HP), X3(ts + tr, tM, HP), X3(ts + tr, 19.4, sl(19.4)), X3(ts - tr, 19.4, sl(19.4))], TASKY);
  for (let i = 0; i < 8; i++) { const [a, b] = [ob[i], ob[i + 1]]; pl([X3(a[0], 19.4, sl(19.4)), X3(b[0], 19.4, sl(19.4)), X3(b[0], b[1], sl(b[1])), X3(a[0], a[1], sl(a[1]))], TASKY); st(X(...b), X(...a), HE, [[0, sl(b[1])], [seg(X(...b), X(...a)).L, sl(a[1])]], ZED); }
  deska([X(ts - tr, 22), X(ts + tr, 22), X(ts + tr, tU), X(ts - tr, tU)], HE + 0.03, '#a3aab0', 'X'); deska(ob.map((p) => X(...p)), HE + 0.03, '#a3aab0', 'X');
  // vikýře do ulice (stěna U1 -> U0, vnějšek SV): dva menší, velký u č. p. 2085, zaoblené nároží
  const U1 = X(sB, tU), U0 = X(sA, tU), u = (s) => sB - s;
  vik(U1, U0, u(6.0), 2.8, 0.1, 5.0, HE, 1.5, ZED, TASKY, { pocet: 2, okno: 0.9, sv: 1.2 }); vik(U1, U0, u(9.2), 2.8, 0.1, 5.0, HE, 1.5, ZED, TASKY, { pocet: 2, okno: 0.9, sv: 1.2 });
  vik(U1, U0, u(1.2), 2.8, 0.1, 5.0, HE, 1.5, ZED, TASKY, { pocet: 2, okno: 0.9, sv: 1.2 }); vik(U1, U0, u(18.4), 4.2, 0.0, 5.4, HE, 1.5, ZED, TASKY, { pocet: 2, okno: 1.1, sv: 1.8 });
  { const [s, t] = [sA + 1.6, tU - 0.6]; K.valec(G, s, t, 2.6, e(18), e(HE + 0.6), 12, ZED); for (const h of [21.3, 24.4, 27.5, 30.6]) K.valec(G, s, t, 2.68, e(h), e(h + 0.4), 12, PAS);
    K.jehlan(G, s, t, 3.0, 0, e(HE + 0.5), e(37.6), 8, TASKY, {}); K.koule(G, s, t, e(37.5), 0.18, PLECH);
    for (const a of [Math.PI * 0.5, Math.PI * 0.8, Math.PI * 1.1]) { const H = G.sub(s + Math.cos(a) * 2.6, t + Math.sin(a) * 2.6, a + Math.PI / 2); K.okna(H, [-0.8, 0], [0.8, 0], { pocet: 1, sirka: 1.0, rady: [[22.0, 23.7], [25.1, 26.8], [28.2, 29.9], [31.3, 33.0]].map(([p, q]) => [e(p), e(q)]), sklo: '#3b4552', ram: RAM, ramS: 0.12, pricle: RAM, parapet: false, od: 0.1 }); } }
  // průčelí: parter, pásy, balkony, okna
  bx(U1, U0, 0, sB - sA, 0.08, 0, 18.0, 21.2, PART); ok(U1, U0, 7, 1.8, [[18.3, 20.7]], { ram: BILA, sklo: '#2c343e', vzdy: 1, sviti: 0.7, od: 0.12 });
  for (const h of [21.3, 24.4, 27.5, 30.6]) pas(U1, U0, h, 0.4, 0.12, PAS); pas(U1, U0, HE - 0.4, 0.4, 0.4, BILA);
  const RD = [[21.95, 23.8], [25.05, 26.9], [28.15, 30.0], [31.2, 33.0]], O = { ram: RAM, pricle: RAM, od: 0.05 };
  ok(U1, U0, [u(1.6), u(3.6), u(7.6), u(10.5), u(16.4), u(20)], 1.15, RD, O);
  for (const s of [5.6, ts, 18.3]) for (const [h0, h1] of RD) { // zaoblené balkony jako tenké válcové výseče
    const n = 8, b = s === ts ? 2.5 : 1.6, pp = Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return X(s - Math.cos(a) * b, tU + Math.sin(a) * 1.15); });
    hr(pp, h0 - 0.35, h0 - 0.08, PAS, { vicko: PAS }); for (let i = 0; i < n; i++) bx(pp[i], pp[i + 1], 0, seg(pp[i], pp[i + 1]).L, 0, 0.05, h0 - 0.08, h0 + 0.85, ZAB);
    ok(U1, U0, [u(s)], 1.7, [[h0, h1]], O);
  }
  // sokl do ulice s okénky a zábradlím terasy
  { const C = K.ccw(P0()); C.forEach((a, i) => { const b = C[(i + 1) % C.length], l = seg(a, b).L, m = mid(a, b); if (l < 1 || m[1] < 1156 || m[0] < 1373.5) return; bx(a, b, 0, l, 0.03, 0.03, 18, 19, ZAB); ok(a, b, [l / 2], 1.0, [[16.0, 17.2]], { ram: BILA, vzdy: 1 }); }); }
  // jihozápadní strana do svahu: světlé balkony přes celou stěnu, zahloubená terasa, zasklení
  const Z0 = X(0, 0), Z1 = X(L, 0), RZ = [[24.6, 26.3], [27.8, 29.6]];
  ok(Z0, Z1, [1.6, 4.2, 7.2, 10.0, 12.8, 15.6], 1.25, RZ, O); { const a = X(4.9, 1.2), b = X(L, 1.2); ok(a, b, [1.6, 4.4, 7.4, 10.3], 1.5, [[30.9, 32.9], [34.0, 35.9]], O); bx(a, b, 0, L - 4.9, 1.2, 0, 33.2, 33.5, KREM); bx(a, b, 0, L - 4.9, 1.2, -1.1, 33.5, 34.4, KREM); }
  bx(Z0, Z1, 0, L, 0, 0.12, 30.6, 31.6, KREM); bx(X(0, 11.5), Z0, 0, 11.5, 0, 0.12, 30.6, 31.6, KREM);
  { const a = X(4.9, tZ), b = X(4.9, 1.2); ok(a, b, [2.0, 5.0, 8.4], 1.5, [[30.9, 33.0], [34.0, 35.9]], O); }
  kv(1.0, 4.9, 1.6, 4.6, 30.6, 32.6, RAM, { top: '#6d7c84' }); for (const s of [1.9, 2.9, 3.9]) kv(s - 0.06, s + 0.06, 1.55, 4.65, 32.6, 32.72, RAM);
  kv(1.0, 3.0, 8.4, 9.2, 30.6, 31.2, '#8a7c6c'); kv(1.2, 2.0, 6.4, 7.2, 30.6, 31.2, '#8a7c6c');
  // jihovýchodní a severozápadní boky
  ok(X(L, 0), X(L, tZ), [2.4, 5.6, 9.0], 1.15, [[24.6, 26.3], [27.8, 29.6], [31.0, 32.8], [34.0, 35.8]], O);
  ok(X(sA, tU), X(sA, tZ), [5.0, 8.4], 1.15, [[22.0, 23.8], [25.1, 26.9], [28.2, 30.0], [31.2, 33.0]], O); ok(X(sA, tZ), X(0, tZ), [1.8], 1.2, [[28.2, 30.0], [31.2, 33.0], [34.2, 35.9]], O);
  // světlík, komíny a střešní technika
  for (const s of [8.9, 10.5]) for (const t of [11.4, 12.8, 14.2]) kv(s, s + 1.3, t, t + 1.2, HP, HP + 0.7, RAM, { top: '#55606a' }); kv(8.2, 12.4, 15.7, 16.1, HP, HP + 0.9, '#3f4448');
  for (const [s, t] of [[2.2, 14.6], [4.4, 16.4], [7.5, 7.0], [11.0, 4.6], [14.5, 9.5], [14.2, 15.0]]) kv(s - 0.3, s + 0.3, t - 0.3, t + 0.3, HP, HP + 0.8, '#d6d6d2'); kv(18.2, 19.2, 16.2, 17.0, HP, HP + 1.8, '#c9b8a8', { top: '#4e4a45' });
}
