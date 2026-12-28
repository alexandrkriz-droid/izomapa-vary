// I. P. Pavlova 473: dlouhý hladký činžovní dům, šedá omítka, bílý jižní štít s růžovým pásem dole, oranžová tašková valba.
// Výšky podle laseru DMP 1G (okap 397.0, hřeben 402.0 m n. m.), vzhled podle Commons 158 (dvorní strana shora) a 123 (ulice).
export default function (M, K) {
  // rámec G: s podél strany, t dovnitř domu, h přímo v m n. m. (mapa = m n. m. − C; terén mapy je vyhlazený)
  const C = 384.5, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(884.41, 1796.55), E1 = w(903.64, 1767.41), G = K.ramec(O[0], O[1], -C, Math.atan2(E1[1] - O[1], E1[0] - O[0]));
  const q = (x, y) => G.st(...w(x, y)), DNO = K.dno + M.g + C;
  const L = 34.91, D = 11.3, E = 397.0, V = 5.0;
  const ZED = '#98928b', SOKL = '#a27a70', BILA = '#ece9e2', SKLO = '#465462', TASKY = '#c4632f', BALK = '#77736e';
  // okna jen v patrech, která jsou nad terénem mapy
  const okna = (A, B, rady, o) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    const z = Math.max(...[0.1, 0.5, 0.9].map((k) => K.vyskaF(G, A[0] + (B[0] - A[0]) * k + n[0], A[1] + (B[1] - A[1]) * k + n[1])));
    const r = rady.filter(([h0]) => h0 > z + 0.4); if (r.length) K.okna(G, A, B, { ram: BILA, ramS: 0.1, parapet: false, ...o, rady: r });
  };
  const P = [[0, 0], [L, 0], [L, D], [0, D]];
  K.hranol(G, P, DNO, E, ZED, { vicko: false });
  K.rimsa(G, P, E - 0.3, 0.3, 0.35, '#8a6a58');
  K.sedlo(G, 0, L, 0, D, E, V, TASKY, { valba: [5.2, 5.6], presah: 0.45, stit: ZED });
  // patra po 2,85 m shora dolů; dvorní (JZ) strana hladká, střídají se širší a úzká okna
  const RADY = [0, 1, 2, 3, 4, 5, 6].map((i) => [E - 2.35 - i * 2.85, E - 0.8 - i * 2.85]), n = Math.round(L / 2.9);
  const osy = Array.from({ length: n }, (_, i) => L * (i + 0.5) / n), sire = osy.filter((_, i) => i % 3 !== 1), uzka = osy.filter((_, i) => i % 3 === 1);
  okna([0, 0], [L, 0], RADY, { pozice: sire, pocet: sire.length, sirka: 1.5, sklo: SKLO, pricle: BILA });
  okna([0, 0], [L, 0], RADY, { pozice: uzka, pocet: uzka.length, sirka: 0.8, sklo: SKLO });
  // uliční strana: červenavé přízemí, hladká okna a sloupce balkonů
  const U = K.vyskaF(G, L / 2, D + 1.5), bal = [1.7, L * 0.3, L * 0.36, L * 0.64, L * 0.7, L - 1.7];
  K.box(G, 0.02, L - 0.02, D - 0.05, D + 0.05, DNO, U + 2.9, SOKL);
  const ul = osy.filter((s) => bal.every((b) => Math.abs(b - s) > 1.7));
  okna([L, D], [0, D], RADY, { pozice: ul.map((s) => L - s), pocet: ul.length, sirka: 1.25, sklo: SKLO, od: 0.1 });
  okna([L, D], [0, D], RADY, { pozice: bal.map((s) => L - s), pocet: bal.length, sirka: 1.7, sklo: SKLO, od: 0.1 });
  for (const s of bal) for (const [h0] of RADY) if (h0 > U + 3) {
    K.box(G, s - 1.05, s + 1.05, D, D + 1.0, h0 - 0.75, h0 - 0.6, BALK, { dno: true });
    K.box(G, s - 1.05, s + 1.05, D + 0.94, D + 1.0, h0 - 0.6, h0 + 0.35, '#a9b4b4');
  }
  for (const s of [8, 14.5, 20.5, 26.5]) K.box(G, s, s + 1.3, 6.4, 7.1, E + 2, E + V + 0.8, '#c9c4ba', { top: '#5a5650' });   // komíny u hřebene
  // jižní štít: bílá omítka, dole růžový pás, bez oken
  K.box(G, L - 0.02, L + 0.06, 0, D, DNO, 383.2, '#c98a7c'); K.box(G, L - 0.02, L + 0.06, 0, D, 383.2, E - 0.3, '#ebe8e1');
}
