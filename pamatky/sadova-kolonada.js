// Sadová kolonáda v Dvořákových sadech, Karlovy Vary (Fellner & Helmer 1880–81, litina). Modelář: modelar-i.
// Rámec K.F: +s = SV (pavilon u Vojenského lázeňského ústavu), −s = JZ (pavilon k divákovi mapy), t napříč (+t = SZ).
// Krémová litinová kolonáda: řada štíhlých sloupů s krajkovými oblouky, nízká plechová valená střecha, uprostřed
// vyšší vstupní pole se segmentovým štítem; na koncích osmiboké pavilony s oblouky, břidlicovou zvonovitou kupolí
// a prolamovanou lucernou. Podle fotek z Commons (01, 04, 06, 09), ortofota a půdorysu z dat.
// Laser DMP 1G dává jen ~5,8 m (střecha kolonády); kupole pavilonů jsou podle fotek (~10,5 m, lucerna ~13 m).
export default function (M, K) {
  const F = K.F;
  const KREM = '#e7e0cd', KREM2 = '#d3cab3', VNITR = '#b9b09a', PLECH = '#a1abb2', BRID = '#4d545d', PODL = '#b9b3a7', SOKL = '#9b968b';
  const FL = 0.55;                         // podlaha na kamenné terase
  const HS = 4.1, HC = 4.75, HE = 5.15;    // pata oblouků, vrchol oblouků, okap kolonády
  const T = 2.05;                          // osa sloupů od středu (šířka chodby ~4,1 m)
  const SW = { s: -23.65, t: 0, R: 4.75 }, NE = { s: 23.85, t: 0.2, R: 4.45 };
  const S0 = SW.s + SW.R * Math.cos(Math.PI / 8), S1 = NE.s - NE.R * Math.cos(Math.PI / 8);

  // krajkový vlys s n oblouky na úsečce A -> B (vnějšek vpravo): pata hs, vrchol hc, horní hrana he (nebo oblouk nahoru o dv)
  const vlys = (A, B, hs, hc, he, n, col, tl = 0.16, od = 0, dv = 0) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), w = L / n, m = 8;
    // obrys: levá pata -> horní hrana zleva doprava -> pravá pata -> oblouky zprava doleva
    const prof = [[0, hs]];
    for (let j = 0; j <= m; j++) prof.push([L * j / m, he + dv * Math.sin(Math.PI * j / m)]);
    prof.push([L, hs]);
    for (let k = n - 1; k >= 0; k--) for (let j = 1; j < m; j++) { const u = (k + 1) * w - w * j / m; prof.push([u, hs + (hc - hs) * Math.sin(Math.PI * j / m)]); }
    K.profil(F, A, B, prof, tl, col, { od });
  };
  const sloup = (s, t, h0, h1, r = 0.11) => {
    K.box(F.sub(s, t), -0.2, 0.2, -0.2, 0.2, h0, h0 + 0.45, KREM2);
    K.valec(F, s, t, r, h0 + 0.45, h1 - 0.3, 6, KREM);
    K.box(F.sub(s, t), -0.2, 0.2, -0.2, 0.2, h1 - 0.3, h1, KREM);
  };
  // nízká valená střecha nad s0..s1, polovina šířky w, okap h, vzepětí v
  const valena = (s0, s1, w, h, v, col, n = 6) => {
    const P = (s, k) => { const t = -w + 2 * w * k / n, q = t / w; return [s, t, h + v * (1 - q * q)]; };
    for (let k = 0; k < n; k++) K.quad('R', F, P(s0, k), P(s1, k), P(s1, k + 1), P(s0, k + 1), col);
    for (const s of [s0, s1]) for (let k = 0; k < n; k++) K.tri('X', F, [s, 0, h], P(s, k), P(s, k + 1), KREM);   // čela
  };

  // ---------- terasa a podlaha ----------
  const P = K.odsad(K.pudorys(0, F, 0.3), -0.15);
  K.hranol(F, P, K.dno, FL, SOKL, { vicko: PODL });

  // ---------- kolonáda ----------
  const nb = 16, L = S1 - S0;
  for (let k = 0; k <= nb; k++) {
    const s = S0 + L * k / nb;
    for (const t of [-T, T]) sloup(s, t, FL, HS + 0.05);
  }
  for (const t of [-T, T]) {
    const A = t < 0 ? [S0, t] : [S1, t], B = t < 0 ? [S1, t] : [S0, t];
    vlys(A, B, HS, HC, HE, nb, KREM, 0.16, -0.08);
    K.balustrada(F, A, B, FL, 0.85, KREM, { krok: 0.3, sokl: true });
  }
  // příčné konzoly (krajkové oblouky přes chodbu) u každého druhého sloupu – vidět skrz otevřená čela
  for (let k = 0; k <= nb; k += 2) { const s = S0 + L * k / nb; vlys([s, -T], [s, T], HS + 0.2, HE - 0.1, HE, 1, KREM2, 0.12, -0.06); }
  K.box(F, S0, S1, -T - 0.25, T + 0.25, HE - 0.12, HE, KREM2);                  // podhled / věnec
  valena(S0, S1, T + 0.3, HE, 0.85, PLECH);
  // příčné lišty plechové krytiny nad každým sloupem (rytmus polí)
  for (let k = 0; k <= nb; k++) {
    const s = S0 + L * k / nb, w = T + 0.3, n = 6, Z = (q) => HE + 0.85 * (1 - q * q) + 0.04;
    for (let j = 0; j < n; j++) { const q0 = -1 + 2 * j / n, q1 = -1 + 2 * (j + 1) / n; K.quad('X', F, [s - 0.07, q0 * w, Z(q0)], [s - 0.07, q1 * w, Z(q1)], [s + 0.07, q1 * w, Z(q1)], [s + 0.07, q0 * w, Z(q0)], '#b6bec4'); }
  }

  // vyšší střední vstupní pole se segmentovým štítem na obou stranách
  {
    const m = (S0 + S1) / 2 + 0.15, w = 3.3, h = HE + 0.35;
    for (const sg of [-1, 1]) { sloup(m - w / 2, sg * (T + 0.35), FL, HS + 0.4); sloup(m + w / 2, sg * (T + 0.35), FL, HS + 0.4); }
    for (const sg of [-1, 1]) {
      const A = sg < 0 ? [m - w / 2, -T - 0.45] : [m + w / 2, T + 0.45], B = sg < 0 ? [m + w / 2, -T - 0.45] : [m - w / 2, T + 0.45];
      vlys(A, B, HS + 0.4, HE + 0.1, h, 1, KREM, 0.22, 0, 1.0);
      K.lem(F, A, B, Array.from({ length: 9 }, (_, j) => [w * j / 8, h + 1.0 * Math.sin(Math.PI * j / 8)]), KREM2, 0.15, 0.35, -0.1);
    }
    // příčná střecha nad polem (valená přes celou šířku, vrchol nad štíty)
    const G = F.sub(m, 0, Math.PI / 2), n = 6, hw = w / 2;
    for (let k = 0; k < n; k++) {
      const q0 = -hw + w * k / n, q1 = -hw + w * (k + 1) / n, z = (q) => h + 1.0 * Math.cos(Math.PI / 2 * q / hw);
      K.quad('R', G, [-T - 0.7, q0, z(q0)], [T + 0.7, q0, z(q0)], [T + 0.7, q1, z(q1)], [-T - 0.7, q1, z(q1)], PLECH);
    }
  }

  // ---------- pavilony ----------
  const pavilon = (C) => {
    const N = 8, rot = Math.PI / 8, R = C.R;
    const V = Array.from({ length: N }, (_, i) => [C.s + Math.cos(rot + i / N * Math.PI * 2) * R, C.t + Math.sin(rot + i / N * Math.PI * 2) * R]);
    const h0 = FL, hs = 4.45, hc = 6.0, he = 6.55;
    for (const [s, t] of V) {                                     // zdvojené sloupy v rozích
      const dx = s - C.s, dy = t - C.t, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, px = -uy, py = ux;
      for (const k of [-0.28, 0.28]) sloup(s - ux * 0.3 + px * k, t - uy * 0.3 + py * k, h0, hs + 0.05, 0.13);
    }
    for (let i = 0; i < N; i++) {
      const A = V[i], B = V[(i + 1) % N], mx = (A[0] + B[0]) / 2;
      vlys(A, B, hs, hc, he, 1, KREM, 0.3, -0.1, 0.75);              // oblouk s vlysem vybíhajícím do kupole
      if (Math.abs(mx - C.s) < R * 0.8) K.balustrada(F, A, B, h0, 0.85, KREM, { krok: 0.3, sokl: true });   // zábradlí mimo vstupy (čelo a napojení)
    }
    // vnitřní podhled a věnec
    K.deska(F, V, he - 0.05, VNITR);
    K.rimsa(F, V, he - 0.2, 0.25, 0.2, KREM2);
    // zvonovitá kupole (břidlice, šupiny)
    K.rotace(F, C.s, C.t, he, [[R + 0.25, 0], [R + 0.05, 0.35], [R * 0.93, 1.1], [R * 0.8, 2.0], [R * 0.6, 2.8], [R * 0.36, 3.35], [1.05, 3.6]], N, BRID, { rot, buf: 'R' });
    // prolamovaná lucerna: tenké sloupky, věneček, malá kupolka s fiálkou
    const lh = he + 3.6, lr = 0.95;
    K.valec(F, C.s, C.t, 1.1, lh, lh + 0.2, N, KREM, { rot });
    for (let i = 0; i < N; i++) { const a = rot + i / N * Math.PI * 2; K.valec(F, C.s + Math.cos(a) * lr, C.t + Math.sin(a) * lr, 0.07, lh + 0.2, lh + 1.6, 4, KREM); }
    K.valec(F, C.s, C.t, 0.55, lh + 0.2, lh + 1.5, N, '#8e958f', { rot });             // síť / sklo uvnitř lucerny
    K.valec(F, C.s, C.t, 1.1, lh + 1.6, lh + 1.85, N, KREM, { rot });
    K.kupole(F, C.s, C.t, 1.05, lh + 1.85, 0.7, KREM, { n: N, m: 3 });
    K.jehlan(F, C.s, C.t, 0.12, 0, lh + 2.5, lh + 3.2, 4, KREM, { buf: 'X' });
  };
  pavilon(SW);
  pavilon(NE);
}
