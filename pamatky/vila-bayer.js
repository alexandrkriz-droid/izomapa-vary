// Vila Bayer (Krále Jiřího 1178), secesní historismus. Modelář: modelar-k.
// Bílá omítka s růžovými lizénami a výplněmi, tmavě červená mansardová střecha s vikýři, volutové štíty s červenými
// kuželovými fiálami, v jižním nároží červená dřevěná lodžiová věž, na východním nároží válcová věžička s bání.
// Podle fotek z Commons (01 průčelí k ulici a JV bok, 03/06/07 štít s lodžií, 04 průčelí s balkonem, 05 pohlednice 1912),
// ortofota a laseru (medián 21,7 m, max ~25 m). Rámec K.F: +s = JZ (ulice, k divákovi), −s = SV, +t = JV (vila Dieterle), −t = SZ.
export default function (M, K) {
  const F = K.F;
  const ZED = '#eee8e1', RUZ = '#d8a7a8', SOKL = '#a59c92', STRECHA = '#8b4436', CERV = '#8e3128', SKLO = '#4a5562', RAM = '#f4f1ec';
  const E = 16.2;
  const R = [[0.9, 2.7], [4.4, 6.3], [7.9, 9.8], [11.4, 13.3]];
  const P = K.pudorys(0, F, 0.2);

  // ===== 1) hmota =====
  K.hranol(F, P, K.dno, 0.8, SOKL, { vicko: false });
  K.hranol(F, P, 0.8, E, ZED, { vicko: false });
  K.rimsa(F, P, 3.7, 0.2, 0.08, ZED);
  K.rimsa(F, P, E - 0.4, 0.4, 0.45, CERV);
  // růžové lizény a výplně pod okny, okna (všechny volné strany)
  for (const e of K.hrany(F, P)) {
    if (e.L < 1.2) continue;
    const vid = e.divak > -0.3, n = Math.max(1, Math.round((e.L - 1.0) / 2.6));
    const poz = Array.from({ length: n }, (_, i) => (e.L / n) * (i + 0.5));
    if (vid) {
      K.pilastry(F, e.A, e.B, [0.3, e.L - 0.3], 0.5, 0.08, 0.8, E - 0.4, RUZ);
      for (const [h0] of R.slice(0, 3)) K.okna(F, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.4, rady: [[h0 - 1.2, h0 - 0.35]], sklo: RUZ, ram: null, parapet: false, sviti: 0, od: 0.03 });
    }
    K.okna(F, e.A, e.B, { pozice: poz, pocet: n, sirka: e.L < 2.5 ? 0.8 : 1.15, rady: R, sklo: SKLO, ram: RAM, ramS: 0.12, pricle: RAM, parapet: true, od: 0.05 });
  }

  // ===== 2) mansardová střecha =====
  K.mansarda(F, -8.9, 10.07, -7.7, 7.9, E, 4.2, 1.5, 3.0, STRECHA, { presah: 0.4 });
  const vik = (s, t, a) => K.vikyr(F, s, t, a, 1.5, 2.0, E + 0.5, 2.1, ZED, STRECHA, { ram: RAM });
  for (const t of [1.3]) vik(10.07 - 0.15, t, -Math.PI / 2);
  for (const s of [-4.5, 0.5]) { vik(s, 7.9 - 0.15, 0); vik(s, -7.7 + 0.15, Math.PI); }
  for (const t of [-3.5, 3.0]) vik(-8.9 + 0.15, t, Math.PI / 2);
  // komíny z režného zdiva
  for (const [s, t] of [[1.5, -2.5], [-4.0, 2.5]]) K.box(F.sub(s, t), -0.55, 0.55, -0.45, 0.45, E + 6, E + 9.4, '#9a4a38', { top: '#4a3a33' });

  // fiála: kužel s koulí
  const fiala = (s, t, h, r = 0.35) => { K.box(F.sub(s, t), -r, r, -r, r, h, h + 0.6, ZED); K.jehlan(F, s, t, r * 1.15, 0.01, h + 0.6, h + 2.2, 8, CERV, { buf: 'X', rot: Math.PI / 8 }); K.koule(F, s, t, h + 2.0, 0.12, CERV); };
  // volutový štít s okulem nad zdí A -> B
  const stit = (A, B, v) => {
    K.stit(F, A, B, E - 0.3, v, ZED, 'vlna', { tl: 0.55, od: -0.3, lem: RUZ });
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    K.okna(F, A, B, { pozice: [L / 2 - 0.65, L / 2 + 0.65], pocet: 2, sirka: 0.9, rady: [[E + 0.5, E + 2.1]], sklo: SKLO, ram: RAM, ramS: 0.1, pricle: RAM, parapet: false, od: 0.3 });
    K.okna(F, A, B, { pozice: [L / 2], pocet: 1, sirka: 0.7, rady: [[E + 3.2, E + 3.5]], oblouk: 'pul', sklo: SKLO, ram: RUZ, ramS: 0.15, parapet: false, od: 0.3 });
    const d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    fiala(A[0] + d[0] * 0.3, A[1] + d[1] * 0.3, E + v * 0.3);
    fiala(B[0] - d[0] * 0.3, B[1] - d[1] * 0.3, E + v * 0.3);
    fiala((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, E + v - 0.4, 0.4);
  };

  // ===== 3) průčelí k ulici JZ: štít na SZ konci, balkon =====
  K.sedlo(F, 2.5, 10.07, -5.7, -0.9, E, 6.2, STRECHA, { osa: 's', presah: 0.3, stit: false });
  stit([10.07, -5.7], [10.07, -0.9], 6.9);
  {
    const G = F.sub(10.07, -3.3, Math.PI / 2);
    K.box(G, -2.2, 2.2, -0.9, 0, R[1][0] - 0.3, R[1][0], ZED);
    K.balustrada(G, [-2.2, -0.82], [2.2, -0.82], R[1][0], 0.9, ZED, { krok: 0.3 });
  }
  // ===== 4) JV bok: štít na výstupku u lodžie =====
  K.sedlo(F, 2.65, 8.28, 1.5, 9.92, E, 6.0, STRECHA, { osa: 't', presah: 0.3, stit: false });
  stit([8.28, 9.92], [2.65, 9.92], 6.8);

  // ===== 5) dřevěná lodžiová věž v jižním nároží (mimo půdorys z dat) =====
  {
    const s0 = 8.28, s1 = 10.3, t0 = 3.6, t1 = 9.92, h1 = E + 2.6;
    K.box(F, s0, s1 - 0.3, t0, t1 - 0.3, K.dno, 0.8, SOKL);
    K.hranol(F, [[s0, t0], [s1 - 0.3, t0], [s1 - 0.3, t1 - 0.3], [s0, t1 - 0.3]], 0.8, 3.7, ZED, { vicko: CERV });
    for (const h of [3.7, 7.2, 10.7, 14.2]) {
      K.box(F, s0, s1, t0, t1, h, h + 0.35, CERV);                      // podlahy
      if (h < 14) K.balustrada(F, [s1 - 0.1, t0 + 0.2], [s1 - 0.1, t1 - 0.2], h + 0.35, 1.0, CERV, { krok: 0.28 });
      if (h < 14) K.balustrada(F, [s0 + 0.2, t1 - 0.1], [s1 - 0.2, t1 - 0.1], h + 0.35, 1.0, CERV, { krok: 0.28 });
    }
    for (const [s, t] of [[s1 - 0.1, t0 + 0.1], [s1 - 0.1, t1 - 0.1], [s0 + 0.1, t1 - 0.1]]) K.box(F.sub(s, t), -0.13, 0.13, -0.13, 0.13, 3.7, h1, CERV);
    // oblouky lodžií (tmavé pozadí s červeným rámem)
    for (const h of [3.7, 7.2, 10.7, 14.2]) {
      K.okna(F, [s1 - 0.6, t0 + 0.3], [s1 - 0.6, t1 - 0.3], { pocet: 1, sirka: 4.4, okraj: 0.3, rady: [[h + 0.4, h + 2.1]], oblouk: 'seg', sklo: '#5a4a44', ram: CERV, ramS: 0.2, parapet: false, sviti: 0.15, od: -0.55 });
    }
    K.valba(F, s0 - 0.3, s1 + 0.2, t0 - 0.3, t1 + 0.2, h1, 2.4, STRECHA, { presah: 0.25 });
  }

  // ===== 6) válcová věžička s bání na východním nároží =====
  {
    const s = -7.6, t = 6.6, r = 1.9, O = Array.from({ length: 12 }, (_, i) => [s + Math.cos(i / 12 * Math.PI * 2) * r, t + Math.sin(i / 12 * Math.PI * 2) * r]);
    K.hranol(F, O, K.dno, 0.8, SOKL, { vicko: false });
    K.hranol(F, O, 0.8, E + 1.6, ZED, { vicko: false });
    K.rimsa(F, O, E + 1.2, 0.4, 0.3, CERV);
    K.hrany(F, O).forEach((e, i) => { if (i % 3 === 0) K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.6, okraj: 0.1, rady: [...R, [E + 0.1, E + 1.1]], sklo: SKLO, ram: RAM, ramS: 0.08, parapet: false }); });
    K.rotace(F, s, t, E + 1.6, [[r + 0.25, 0], [r + 0.15, 0.6], [r * 0.85, 1.6], [r * 0.45, 2.5], [0.35, 2.8], [0.35, 3.2], [0.6, 3.4], [0.05, 4.4]], 12, CERV);
    K.koule(F, s, t, E + 4.4, 0.15, CERV);
    K.box(F.sub(s, t), -0.04, 0.04, -0.04, 0.04, E + 4.6, E + 5.6, CERV);
  }
}
