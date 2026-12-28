// Lázeňský dům Labitzký (Mariánskolázeňská 467/15): dlouhý nízký dům mezi 448 a Albánií (472), přízemí + 2 patra, 10 os.
// Levých 7 os s mělkými pilastry a stupňovitým štukem mezi patry, pravé 3 osy hladké, oddělené svodem. Fialkově šedá omítka,
// obloukovitá vrata s litinovým balkonem, tmavé výkladce, tmavě hnědošedá sedlová střecha s 9 vikýři, komín.
// Podle fotek z Commons (171 levá část, 133 a 159 pravá) a ortofota; laser na domě chybí, výšky z fotek (okap ~12,4, hřeben ~16,6 m).
// Rámec G: s podél průčelí od domu 448 k domu 472, t dovnitř bloku, h nad ulicí před domem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, Z = 4.2 - M.g;
  const a = [1338.57 - OX, 598.92 - OY], b = [1368.01 - OX, 596.12 - OY], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const G = K.svet.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]), Z), DNO = K.dno - Z;
  const ZED = '#cbbfbf', PIL = '#b3a6a7', ZED2 = '#d3c9c9', ZADNI = '#cfc6c0', SKLO = '#414b55', RAM = '#f3f1ec', STRECHA = '#5a5150', VIK = '#4b4748', ZELENA = '#27302c', ZAB = '#8a8e90';
  const E = 12.4, HR = 16.6, D = 11.7, TH = 6.0, U = 21.3, A = [0, 0], B = [L, 0], sk = (t) => 0.148 * t;   // zkosení půdorysu
  const zem = (u) => K.vyskaF(G, u, -1.5);

  const P = K.pudorys(0, G);
  K.hranol(G, P, DNO, E - 0.05, ZADNI, { vicko: STRECHA, vickoBuf: 'R' });
  // sedlová střecha (kosý půdorys), štíty
  const aw = [1, G.P(0, 0, HR)[1], G.P(0, 0, E)[1], 0], p = 0.45, dh = p * (HR - E) / TH;
  K.quad('R', G, [sk(-p), -p, E - dh], [L + sk(-p), -p, E - dh], [L + sk(TH), TH, HR], [sk(TH), TH, HR], STRECHA, aw);
  K.quad('R', G, [L + sk(D), D + 0.2, E], [sk(D), D + 0.2, E], [sk(TH), TH, HR], [L + sk(TH), TH, HR], STRECHA, aw);
  for (const s of [0, L]) K.tri('X', G, [s, 0, E - 0.05], [s + sk(D), D, E - 0.05], [s + sk(TH), TH, HR - 0.05], ZADNI);
  K.box(G, sk(TH), L + sk(TH), TH - 0.12, TH + 0.12, HR - 0.08, HR + 0.08, '#77706e');
  // zadní nástavec (orto) a komíny
  K.sedlo(G, 14.3, 18.4, 8.0, 12.7, E + 0.9, 1.6, STRECHA, { osa: 't', presah: 0.1, stit: ZADNI });
  for (const [s, t] of [[22.6, 6.4], [6.5, 7.0]]) { K.box(G, s, s + 1.2, t, t + 0.8, HR - 1.6, HR + 1.1, '#c9c4bd'); K.box(G, s - 0.1, s + 1.3, t - 0.1, t + 0.9, HR + 1.1, HR + 1.25, '#9a9690'); }
  // vikýře a střešní okna
  const sklon = (t) => E + (HR - E) * t / TH;
  for (let i = 0; i < 9; i++) {
    const u = 1.9 + i * (L - 3.8) / 8, t0 = 1.0, h = sklon(t0) - 0.1;
    K.box(G, u - 0.65, u + 0.65, t0, t0 + 2.4, h, h + 1.35, VIK);
    K.okna(G, [u - 0.65, t0], [u + 0.65, t0], { pocet: 1, sirka: 0.75, rady: [[h + 0.25, h + 1.25]], sklo: SKLO, ram: RAM, ramS: 0.12, pricle: RAM, parapet: false, sviti: 0.4 });
    K.sedlo(G, u - 0.7, u + 0.7, t0, t0 + 3.0, h + 1.35, 0.55, VIK, { osa: 't', presah: 0.16, stit: '#8b8684' });
  }
  for (const u of [5.2, 11.8, 18.6, 24.9]) { const t = 4.4, q = (x, y) => [u + x, y, sklon(y) + 0.08]; K.quad('X', G, q(0, t), q(0.7, t), q(0.7, t + 0.8), q(0, t + 0.8), '#9fb0ba'); }

  // průčelí
  const plocha = (u0, u1, h0, h1, c, t = -0.03) => K.quad('X', G, [u0, t, h0], [u1, t, h0], [u1, t, h1], [u0, t, h1], c);
  plocha(0, U, 0, E - 0.1, ZED); plocha(U, L, 0, E - 0.1, ZED2);
  const O1 = Array.from({ length: 7 }, (_, i) => U * (i + 0.5) / 7), O2 = [0, 1, 2].map((i) => U + 0.3 + (L - U - 0.4) * (i + 0.5) / 3), RADY = [[4.9, 7.0], [8.9, 10.9]];
  const okna = (poz, rady, o = {}) => K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka: 1.15, rady, sklo: SKLO, ram: RAM, ramS: 0.1, pricle: RAM, parapet: true, sviti: 0.3, od: 0.05, ...o });
  okna(O1, RADY); okna(O2, RADY);
  for (let i = 0; i <= 7; i++) { const u = Math.min(U - 0.3, Math.max(0.3, U * i / 7)); K.box(G, u - 0.27, u + 0.27, -0.13, 0, 4.35, E - 0.45, PIL); }
  for (const u of O1) {                                                                  // stupňovitý štuk mezi 1. a 2. patrem
    K.box(G, u - 0.95, u + 0.95, -0.12, 0, 7.4, 7.55, PIL); K.box(G, u - 0.6, u + 0.6, -0.12, 0, 7.55, 7.85, PIL); K.box(G, u - 0.3, u + 0.3, -0.12, 0, 7.85, 8.15, PIL);
    K.box(G, u - 0.75, u + 0.75, -0.16, 0, 8.4, 8.55, PIL);
  }
  K.box(G, 0, L, -0.2, 0, 4.1, 4.35, PIL);
  K.box(G, U, L, -0.13, 0, 7.85, 8.05, PIL);
  K.box(G, 0, L, -0.4, 0, E - 0.45, E - 0.12, '#bdb1b1', { top: '#6b6564' });
  K.box(G, U - 0.08, U + 0.08, -0.22, 0, 0.9, E - 0.4, '#6f6b6b');                       // svod na rozhraní
  // parter: vlevo okna (odhad), vrata s balkonem, výkladce
  K.box(G, 0, L, -0.08, 0, DNO, 0.35, '#a49b98');
  const vyk = (u, w, sklo, ram) => { const z = Math.max(0.3, zem(u) + 0.45); K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [[z, 3.4]], sklo, ram, ramS: 0.18, parapet: false, sviti: 0.75, od: 0.07 }); };
  vyk(O1[0], 1.9, SKLO, PIL); vyk(O1[1], 1.9, SKLO, PIL);
  const UV = 9.6;
  K.okna(G, A, B, { pozice: [UV], pocet: 1, sirka: 2.0, rady: [[zem(UV), 2.7]], oblouk: 'seg', sklo: ZELENA, ram: PIL, ramS: 0.25, parapet: false, sviti: 0, od: 0.07 });
  for (const u of [13.4, 17.0, 20.0, 23.2, 26.2]) vyk(u, u === 20 || u > 26 ? 2.0 : 2.7, '#2f3a40', ZELENA);
  vyk(28.5, 1.1, '#2a2f30', ZELENA);
  { const u0 = 6.3, u1 = 11.9, h = 4.4, hl = 1.05;                                       // litinový balkon nad vraty
    K.box(G, u0, u1, -hl, 0, h - 0.18, h, '#8d8583');
    for (const u of [u0 + 0.5, (u0 + u1) / 2, u1 - 0.5]) K.box(G, u - 0.12, u + 0.12, -hl * 0.8, 0, h - 0.65, h - 0.18, '#4a4a4c');
    K.box(G, u0, u1, -hl - 0.02, -hl + 0.06, h + 0.9, h + 1.0, ZAB);
    for (let u = u0; u <= u1 + 0.01; u += 0.16) K.box(G, u - 0.04, u + 0.04, -hl, -hl + 0.05, h, h + 0.95, ZAB);
    for (const u of [u0, u1 - 0.05]) for (let t = -hl; t < -0.05; t += 0.2) K.box(G, u, u + 0.05, t, t + 0.08, h, h + 0.95, ZAB);
  }
  for (const e of K.hrany(G, P)) if (e.n[1] > 0.5 && e.L > 3) K.okna(G, e.A, e.B, { rozestup: 3.0, sirka: 1.05, rady: RADY, sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false });   // dvůr (odhad)
}
