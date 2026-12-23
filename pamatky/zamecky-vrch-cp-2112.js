// Zámecký vrch 2112: novější řadový dům mezi Monplaisirem (414, J) a č. p. 417 (S). Průčelí do uličky (V) bledě zelené
// s bosovanými lizénami a krémovými plochami, mátový parter se sloupy a zelenými výlohami, v krajních osách nad sebou čtyři
// balkony se zeleným zábradlím, v podkroví štítové vikýře. Střecha: vpředu světle šedá krytina se dvěma krajními vikýři
// a velkým obloukovým vikýřem uprostřed, vzadu mírná plechová plocha s proskleným světlíkem, terasy se zeleným kobercem.
// Podle vlastní fotky uživatele (fotky/dum-monplaisir/monplaisir-01: jižní okraj průčelí přes všechna patra), ortofota
// (střecha, vikýře, světlík, terasy) a laseru DMP 1G (vrchol 428, zadní okraj 427, terasy 417–424 m n. m.).
// Střed a severní polovina průčelí (zrcadlově k jižnímu okraji) a zadní strana jsou odhad.
export default function (M, K) {
  const DL = 6.7;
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
  const komin = (x, y, h0, h1, col = '#a4664a', a = 0.4) => { const [s, t] = w([x, y]); K.box(S, s - a, s + a, t - a, t + a, e(h0), e(h1), col, { top: '#4e4a45' }); };
  const JV = [1417.27, 1099.97], SV = [1414.04, 1113.68], SZ = [1397.15, 1109.6], JZ = [1400.42, 1095.94], P = [JV, SV, SZ, JZ];
  const ZED = '#b9c8a2', KREM = '#d9d3b2', MATA = '#a3c9b4', ZELEN = '#4d8a5c', BALK = '#c9cdb4', RAM = '#eeece2', STR = '#a6a39b', PLECH = '#a9b0b5', SVET = '#c3c6c4', TRAVA = '#6f9a62', SOKL = '#8f958a';
  const HE = 30.9, H1 = 37.6, { L, G } = seg(JV, SV), Lz = seg(JV, JZ).L;                // G: s = k severu, t = do svahu
  const T = (s, t, h) => [...mid(mid(JV, SV, s / L), mid(JZ, SZ, s / L), t / Lz), h];
  const zp = [T(0, 0).slice(0, 2), T(L, 0).slice(0, 2), T(L, 14.2).slice(0, 2), T(0, 14.2).slice(0, 2)];
  hr(P, null, 14.0, SOKL); hr(P, 14.0, 26.8, ZED); deska(P, 26.8, '#9c9a92', 'X');
  hr(zp, 26.8, HE, ZED);
  // boční a zadní stěny pod střechou
  const prof = [[0, HE], [1.3, 33.4], [4.4, 36.4], [8.0, H1 + 0.3], [14.2, 36.6]];
  st(SV, SZ, HE - 0.1, prof.map(([t, h]) => [t, h - 0.08]).concat([[14.21, HE - 0.1]]), ZED);
  st(JZ, JV, HE - 0.1, [[Lz - 14.21, HE - 0.1], ...prof.slice().reverse().map(([t, h]) => [Lz - t, h - 0.08])], ZED);
  hr(zp.slice(2).concat([T(0.05, 13.9).slice(0, 2), T(L - 0.05, 13.9).slice(0, 2)]), HE, 36.5, KREM);
  for (let i = 0; i < 4; i++) { const [t0, h0] = prof[i], [t1, h1] = prof[i + 1]; pl([T(0, i ? t0 : -0.3, h0), T(L, i ? t0 : -0.3, h0), T(L, i === 3 ? 14.6 : t1, h1), T(0, i === 3 ? 14.6 : t1, h1)], i === 3 ? PLECH : STR, false); }
  K.box(G, 0, L, 7.9, 8.15, e(H1), e(H1 + 0.5), SVET);
  // průčelí: parter se sloupy, lizény, okna, balkony
  bx(JV, SV, 0, L, 0.12, 0, 13.2, 16.7, MATA);
  ok(JV, SV, [2.5, 5.6, 8.5, 11.6], 2.1, [[13.7, 16.2]], { ram: ZELEN, sklo: '#2c343e', vzdy: 1, sviti: 0.7, od: 0.16 });
  for (const s of [0.6, 4.0, 7.05, 10.1, 13.5]) K.valec(G, s, -0.3, 0.32, e(12.4), e(16.7), 8, MATA);
  bx(JV, SV, -0.02, L + 0.02, 0.6, 0, 16.7, 17.05, KREM); pas(JV, SV, HE - 0.35, 0.4, 0.45, KREM);
  bx(JV, SV, 1.0, 4.4, 0.05, 0, 19.9, HE - 0.35, KREM); bx(JV, SV, L - 4.4, L - 1.0, 0.05, 0, 19.9, HE - 0.35, KREM);
  bx(JV, SV, 4.9, L - 4.9, 0.55, 0, 17.05, HE, ZED);
  const RD = [[17.6, 19.4], [20.5, 22.4], [23.1, 25.0], [25.7, 27.6], [28.2, 30.0]];
  ok(JV, SV, [2.7, L - 2.7], 1.7, RD, { ram: RAM, pricle: RAM, od: 0.08 });
  ok(JV, SV, [5.95, L - 5.95], 1.15, RD, { ram: RAM, pricle: RAM, od: 0.6 });
  for (const [h] of RD.slice(1)) for (const s of [2.7, L - 2.7]) balkon(JV, SV, s - 1.45, s + 1.45, h - 0.1, 1.2, BALK, ZELEN);
  // střešní vikýře: dva krajní štítové, uprostřed oblouk s terasou
  for (const s of [2.2, L - 2.2]) vik(JV, SV, s, 3.3, 0.2, 5.2, HE, 2.7, KREM, '#b3b0a8', { pocet: 2, okno: 1.1, sv: 1.4, ram: RAM });
  valec(JV, SV, 4.0, L - 8.0, 0.9, 5.4, HE + 2.2, 3.0, KREM, PLECH); K.box(G, 4.05, L - 4.05, 0.92, 4.5, e(HE), e(HE + 2.2), KREM);
  K.okna(G, [4.05, 0.9], [L - 4.05, 0.9], { pocet: 3, okraj: 0.4, sirka: 1.6, rady: [[e(HE + 0.3), e(HE + 2.7)]], sklo: '#3b4552', ram: RAM, ramS: 0.12, parapet: false });
  K.box(G, 4.2, L - 4.2, -0.5, -0.44, e(HE), e(HE + 0.95), ZELEN);
  // světlík a střešní okna
  { const sk = (s0, s1, t0, t1, h) => { K.box(G, s0, s1, t0, t1, e(h - 0.6), e(h + 0.35), RAM, { top: '#54616b' }); }; for (const s of [5.0, 6.4, 7.8]) for (const t of [8.5, 10.4]) sk(s, s + 1.2, t, t + 1.7, 37.75 - (t - 8) * 0.2); sk(5.2, 6.4, 5.4, 6.4, 37.0); sk(8.0, 9.2, 5.6, 6.6, 37.0); }
  // zadní oblouková přístavba a terasy
  { const V = seg(SZ, JZ), a = 5.2, b = 4.2; K.box(V.G, a, a + b, 0.1, 6.2, e(26.8), e(35.0), KREM); valec(SZ, JZ, a, b, 0.1, 6.5, 35.0, 1.9, KREM, PLECH); K.okna(V.G, [a, 0.08], [a + b, 0.08], { pocet: 2, okraj: 0.5, sirka: 1.2, rady: [[e(27.4), e(29.6)], [e(30.4), e(32.4)], [e(33.0), e(34.9)]], sklo: '#3b4552', ram: RAM, ramS: 0.12, parapet: false });
    for (const [u0, u1] of [[0.3, 4.9], [9.7, 13.8]]) { K.box(V.G, u0, u1, 0.3, 2.9, e(26.8), e(26.95), TRAVA); K.box(V.G, u0 - 0.2, u1 + 0.2, 0.02, 0.14, e(26.8), e(27.8), RAM); }
    K.okna(V.G, [0, 3.15], [V.L, 3.15], { pozice: [1.6, 3.8, 10.6, 12.6], pocet: 4, sirka: 1.3, rady: [[e(27.2), e(29.3)], [e(30.2), e(32.0)], [e(33.0), e(34.9)]], sklo: '#3b4552', ram: RAM, ramS: 0.12, parapet: false }); }
  ok(SZ, JZ, [2.0, 5.0, 8.2, 11.4], 1.2, [[21.0, 22.6], [23.9, 25.6]], { ram: RAM, pricle: RAM });
  { const [x, y] = T(L - 0.7, 9.2).slice(0, 2); komin(x, y, 36.5, 39.2, SVET, 0.45); }
}
