// Staveniště na místě zbourané SPŠ keramické (nám. 17. listopadu 428 a 710, Rybáře) – podle pokynu uživatele: škola je zbouraná,
// staví se nová. Plocha = půdorysy tří budov areálu (bd158528, bc567f6c, 6b3219e3) odsazené o 1.8 m, bez sousedních budov.
// Rámec K.F: +s = J (hlavní ulice nám. 17. listopadu, brána), −s = S, +t = V (ulice k S), −t = Z.
// Obsah: srovnaný hnědý terén, výkop s rampou, betonová deska se sloupy a rozestavěným 1. podlažím, věžový jeřáb,
// stavební buňky, hromady materiálu, plot ze stavebních dílců s bránou k jižní ulici.
export default function (M, K) {
  const F = K.F;
  const HLINA = '#8a7458', HLINA2 = '#6f5c46', STERK = '#9d988e', BETON = '#a9a7a2', BETON2 = '#8f8d88';
  const ZLUTA = '#d6aa2c', PLOT = '#cfd2d2', SLOUPEK = '#8c9094', BUNKA = '#e9e7e1', MODRA = '#3f6b9a';
  const SITE = [[57.4, -37.5], [39.0, -38.1], [39.4, -24.2], [38.6, -24.2], [38.2, -11.6], [44.3, -11.4], [44.2, -7.9], [31.1, -9.1],
    [30.8, 2.5], [37.8, 2.7], [37.4, 17.6], [14.8, 17.7], [14.8, 15.8], [7.8, 15.5], [7.7, 17.5], [-18.5, 16.7], [-18.4, 13.7],
    [-16.0, 13.8], [-15.3, -10.6], [-9.2, -10.4], [-8.7, -26.8], [-39.4, -27.6], [-39.9, -11.3], [-35.0, -11.1], [-35.8, 16.0],
    [-58.7, 15.3], [-59.3, 33.4], [-29.1, 34.5], [-29.3, 36.3], [-17.2, 38.8], [-16.1, 32.9], [24.9, 34.3], [24.8, 36.7],
    [29.1, 38.4], [36.4, 37.2], [36.4, 34.5], [43.9, 34.7], [44.3, 37.6], [51.9, 37.8], [52.5, 35.1], [58.6, 35.3], [59.3, 12.4],
    [55.7, 12.3], [55.7, 10.6], [52.6, 10.5], [53.4, -13.7], [56.6, -13.5], [57.0, -21.8], [59.1, -22.1], [59.3, -29.3], [57.2, -29.8]];
  const P = K.ccw(SITE);
  const z = (s, t) => K.vyskaF(F, s, t);                      // terén pod bodem (relativně k F.z)
  const uvnitr = (s, t) => K.vPolygonu(s, t, P);

  // ===== 1) srovnaný terén: mřížka 2 m nad terénem, výkop a rampa tmavší =====
  const VYK = [-54, -22, 18, 32];                               // výkop (s0, s1, t0, t1)
  const vykop = (s, t) => s > VYK[0] && s < VYK[1] && t > VYK[2] && t < VYK[3];
  const rampa = (s, t) => s >= VYK[1] && s < VYK[1] + 6 && t > 22 && t < 27;
  const k = 2.0;
  for (let s = -60; s < 60; s += k) for (let t = -40; t < 40; t += k) {
    if (!uvnitr(s + k / 2, t + k / 2)) continue;
    const c = vykop(s + 1, t + 1) ? HLINA2 : rampa(s + 1, t + 1) ? STERK : ((Math.floor(s / k) + Math.floor(t / k)) % 3 ? HLINA : K.sv(HLINA, 0.95));
    const h = (a, b) => z(a, b) + (vykop(s + 1, t + 1) ? 0.04 : 0.12);
    K.quad('X', F, [s, t, h(s, t)], [s + k, t, h(s + k, t)], [s + k, t + k, h(s + k, t + k)], [s, t + k, h(s, t + k)], c, [0, 1, 1, 0]);
  }
  // pažení výkopu (nízké betonové zídky po obvodu, tmavý pruh = stín jámy)
  const zv = z((VYK[0] + VYK[1]) / 2, (VYK[2] + VYK[3]) / 2);
  K.hranol(F, [[VYK[0], VYK[2]], [VYK[1], VYK[2]], [VYK[1], VYK[3]], [VYK[0], VYK[3]]], zv - 0.2, zv + 0.5, BETON2, { vicko: false });
  K.box(F, VYK[0] + 3, VYK[1] - 3, VYK[2] + 3, VYK[3] - 3, zv + 0.05, zv + 0.3, BETON, { top: K.sv(BETON, 0.93) });   // podkladní beton ve výkopu

  // ===== 2) rozestavěná stavba: základová deska, sloupy, část stropu =====
  {
    const s0 = 38.5, s1 = 54, t0 = -6, t1 = 32, h0 = z((s0 + s1) / 2, (t0 + t1) / 2);
    K.box(F, s0, s1, t0, t1, h0 - 0.6, h0 + 0.5, BETON, { top: K.sv(BETON, 1.04) });
    for (let s = s0 + 1.5; s <= s1 - 1; s += 6) for (let t = t0 + 1.5; t <= t1 - 1; t += 6)
      K.box(F, s - 0.25, s + 0.25, t - 0.25, t + 0.25, h0 + 0.5, h0 + 3.8, BETON2);
    K.box(F, s0, s1, t0, t0 + 16, h0 + 3.8, h0 + 4.15, BETON, { top: K.sv(BETON, 1.06) });                  // strop nad částí
    K.box(F, s0, s1, t0 - 0.3, t0, h0 + 0.5, h0 + 3.8, BETON2);                                         // obvodová stěna
    K.box(F, s0, s0 + 0.3, t0, t0 + 16, h0 + 0.5, h0 + 3.8, BETON2);
    for (let t = t0 + 2; t < t0 + 15; t += 2.2) K.box(F, s0 + 1, s1 - 1, t - 0.04, t + 0.04, h0 + 4.15, h0 + 4.5, '#9b6a3c');  // bednění / armatura
    for (let s = s0 + 2; s < s1; s += 4) K.box(F, s - 0.6, s + 0.6, t0 + 17, t0 + 18.4, h0 + 0.5, h0 + 1.0, '#c2a27a');     // palety
  }

  // ===== 3) věžový jeřáb (výložník nad staveništěm) =====
  {
    const s = 42, t = 18, h0 = z(s, t), H = 38;
    K.box(F, s - 2.2, s + 2.2, t - 2.2, t + 2.2, h0 - 0.3, h0 + 1.0, BETON2);                         // patka
    K.box(F, s - 0.8, s + 0.8, t - 0.8, t + 0.8, h0 + 1.0, h0 + H, ZLUTA);                              // příhradová věž (zjednodušeně)
    for (let h = h0 + 4; h < h0 + H; h += 4) K.box(F, s - 0.85, s + 0.85, t - 0.85, t + 0.85, h, h + 0.15, K.sv(ZLUTA, 0.8));
    K.box(F, s - 1.2, s + 1.2, t - 1.2, t + 1.2, h0 + H, h0 + H + 2.2, '#e7e3d6');                      // kabina a točna
    K.box(F, s - 0.45, s + 0.45, t - 0.45, t + 0.45, h0 + H + 2.2, h0 + H + 6.5, ZLUTA);                 // vrchol
    K.box(F, s - 0.5, s + 0.5, t - 48, t + 12, h0 + H + 1.6, h0 + H + 2.5, ZLUTA);                      // výložník k Z + protivýložník
    K.box(F, s - 1.2, s + 1.2, t + 8, t + 11.5, h0 + H - 0.6, h0 + H + 1.6, '#7d7f80');                   // protizávaží
    K.tram(F, [s, t, h0 + H + 6.4], [s, t - 30, h0 + H + 2.5], 0.12, 0.12, '#55585a');                  // táhla
    K.tram(F, [s, t, h0 + H + 6.4], [s, t + 11, h0 + H + 2.5], 0.12, 0.12, '#55585a');
    K.box(F, s - 0.6, s + 0.6, t - 25.6, t - 24.4, h0 + H - 0.2, h0 + H + 1.6, '#55585a');              // kočka
    K.box(F, s - 0.03, s + 0.03, t - 25.03, t - 24.97, h0 + 14, h0 + H - 0.2, '#2f3133');               // lano s břemenem
    K.box(F, s - 0.8, s + 0.8, t - 25.8, t - 24.2, h0 + 12.6, h0 + 14, '#9b6a3c');
  }

  // ===== 4) stavební buňky a materiál u brány =====
  const bunka = (s, t, h, col) => K.box(F, s - 1.2, s + 1.2, t - 3, t + 3, h, h + 2.7, col, { top: '#c9c7c1' });
  { const hb = z(20, 30); bunka(19, 30.5, hb, BUNKA); bunka(22, 30.5, hb, BUNKA); bunka(20.5, 30.5, hb + 2.7, MODRA); }
  K.box(F, 16, 26, 22, 26, z(21, 24) + 0.1, z(21, 24) + 0.2, STERK);                                     // zpevněná plocha
  const hromada = (s, t, r, v, col) => K.jehlan(F, s, t, r, 0.3, z(s, t), z(s, t) + v, 8, col, { buf: 'X', vicko: true });
  hromada(-10, 25, 3.2, 1.8, '#9a8f80');
  hromada(-5, 27, 2.6, 1.4, '#b9ad94');
  hromada(-34, -20, 3.6, 2.2, HLINA2);
  hromada(-30, 6, 3.0, 1.6, '#a49d92');
  for (let i = 0; i < 4; i++) K.box(F, 4 + i * 2.6, 6 + i * 2.6, 25, 30, z(6, 27) + 0.1, z(6, 27) + 0.6 + (i % 2) * 0.3, i % 2 ? '#b07a4a' : '#8e918f');   // armatura, bednění
  K.box(F, -30, -26, -9, -4, z(-28, -6) + 0.1, z(-28, -6) + 0.9, '#8e918f');

  // ===== 5) plot ze stavebních dílců (2 m) s bránou k jižní ulici =====
  const BRANA = [20, 27];                                       // na jižní hraně (s ≈ 59) mezi t 20 a 27
  for (let i = 0; i < P.length; i++) {
    const A = P[i], B = P[(i + 1) % P.length], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const n = Math.max(1, Math.round(L / 3.5));
    for (let j = 0; j < n; j++) {
      const a = j / n, b = (j + 1) / n;
      const p0 = [A[0] + (B[0] - A[0]) * a, A[1] + (B[1] - A[1]) * a], p1 = [A[0] + (B[0] - A[0]) * b, A[1] + (B[1] - A[1]) * b];
      const m = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
      const jih = m[0] > 57 && m[1] > BRANA[0] && m[1] < BRANA[1];
      const z0 = z(...p0), z1 = z(...p1), v = jih ? 2.2 : 2.0, col = jih ? '#5f6366' : PLOT;
      K.quad('X', F, [...p0, z0 - 0.3], [...p1, z1 - 0.3], [...p1, z1 + v], [...p0, z0 + v], col);
      K.quad('X', F, [...p1, z1 - 0.3], [...p0, z0 - 0.3], [...p0, z0 + v], [...p1, z1 + v], col);
      K.box(F.sub(...p0), -0.1, 0.1, -0.1, 0.1, z0 - 0.3, z0 + v + 0.1, SLOUPEK);
      if (!jih) K.box(F.sub(...p0), -0.35, 0.35, -0.2, 0.2, z0, z0 + 0.25, '#7b7f82');                // betonové patky
    }
  }
}
