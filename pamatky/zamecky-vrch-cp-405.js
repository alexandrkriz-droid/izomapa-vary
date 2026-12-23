// Zámecký vrch 405: drobný dům ve svahu za Monplaisirem, zadní částí zapuštěný do stráně. Béžově růžová omítka, bílé šambrány
// s nadokenními římsičkami a štuková pole, štít k východu do uličky (vchod, dvě řady oken, v podkroví velké a malé okno),
// strmá sedlová střecha z tmavé břidlice s velkým pultovým vikýřem na severní straně a střešním oknem na jižní.
// Podle vlastní fotky uživatele (fotky/dum-monplaisir/monplaisir-01, vlevo v pozadí: severní polovina východního štítu),
// ortofota (tmavá krytina, vikýř, komín) a laseru DMP 1G (hřeben 418,7 m n. m.). Jižní a západní strana jsou odhad.
export default function (M, K) {
  const DL = 7.9;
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
  const komin = (x, y, h0, h1, col = '#a4664a', a = 0.4) => { const [s, t] = w([x, y]); K.box(S, s - a, s + a, t - a, t + a, e(h0), e(h1), col, { top: '#4e4a45' }); };
  const JV = [1412.73, 1073.12], SV = [1409.26, 1080.79], SZ = [1398.49, 1075.77], JZ = [1401.86, 1067.92], P = [JV, SV, SZ, JZ];
  const ZED = '#d2ae99', BILA = '#ece5da', SOKL = '#8f8478', BRID = '#454a52', RAM = '#f0ebe2';
  const HE = 24.8, HV = 28.9;
  hr(P, null, 18.2, SOKL); hr(P, 18.2, HE, ZED);
  const L = seg(JV, SV).L; for (const [A, B] of [[JV, SV], [SZ, JZ]]) st(A, B, HE - 0.1, [[0, HE], [seg(A, B).L / 2, HV - 0.12], [seg(A, B).L, HE]], ZED);
  const [a, b, c, d] = K.odsad(P, 0.4), r0 = [...mid(a, b), HV], r1 = [...mid(c, d), HV], q = (p) => [...p, HE - 0.38];
  pl([q(a), r0, r1, q(d)], BRID); pl([q(b), q(c), r1, r0], BRID);
  { const [x0, y0] = r0, [x1, y1] = r1; K.tram(S, [...w([x0, y0]), e(HV)], [...w([x1, y1]), e(HV)], 0.28, 0.16, '#6a6e73', { buf: 'X' }); }
  // pultový vikýř na severní ploše (SV -> SZ), okna k severu
  { const { G } = seg(SV, SZ); K.box(G, 1.3, 6.6, 0.5, 3.9, e(HE), e(HE + 2.7), ZED, { top: '#565b62' }); K.okna(G, [1.3, 0.5], [6.6, 0.5], { pocet: 3, okraj: 0.6, sirka: 1.0, rady: [[e(HE + 0.9), e(HE + 2.2)]], sklo: '#3b4552', ram: RAM, ramS: 0.1, parapet: false }); }
  // východní štít
  const O = { ram: BILA, pricle: RAM, ramS: 0.16 };
  ok(JV, SV, [1.4, 4.2, 6.9], 1.05, [[20.7, 22.1], [23.2, 24.6]], O); ok(JV, SV, [3.2, 5.2], 0.95, [[25.9, 27.2]], O); ok(JV, SV, [6.9], 0.55, [[25.5, 26.1]], O);
  for (const u of [1.4, 4.2, 6.9]) for (const h of [22.35, 24.85]) bx(JV, SV, u - 0.75, u + 0.75, 0.14, 0, h, h + 0.14, BILA);
  pas(JV, SV, 22.7, 0.12, 0.08, BILA);
  { const { G } = seg(JV, SV); K.dvere(G, [0, 0], [L, 0], 6.6, 1.1, e(20.2), { h0: e(18.1), barva: '#4a2f26', ram: BILA, ramS: 0.2 }); K.box(G, 5.4, 7.8, -1.0, 0, D, e(18.1), SOKL); }
  // jižní a západní strana, střešní okno, komín s anténou
  ok(JZ, JV, [2.2, 5.0, 7.8, 10.2], 1.0, [[20.7, 22.1], [23.2, 24.4]], O); ok(SZ, JZ, [4.2], 1.0, [[25.6, 27.0]], O); ok(SV, SZ, [2.0, 5.0], 1.0, [[20.7, 22.1], [23.2, 24.4]], O);
  { const p = (u, k, z) => { const m = mid(a, d, u), n = mid(r0, r1, u), t = mid(m, n, k); return [...t, HE - 0.38 + (HV - HE + 0.38) * k + z]; }; pl([p(0.24, 0.42, 0.1), p(0.33, 0.42, 0.1), p(0.33, 0.66, 0.1), p(0.24, 0.66, 0.1)], '#a9c0c8', false); }
  komin(1406.3, 1074.9, 27.8, 30.4, '#d9d2c6', 0.4);
  { const [s, t] = w([1409.2, 1076.6]); K.box(S, s - 0.04, s + 0.04, t - 0.04, t + 0.04, e(28.6), e(30.8), '#6b6e70'); }
}
