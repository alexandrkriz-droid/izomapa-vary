// I. P. Pavlova 441: hladký činžovní dům stejného typu jako 473, jižní stěna oranžovočervená, oranžová taška, na severu vyšší 1216.
// Výšky podle laseru DMP 1G (okap 398.3, hřeben 403.2 m n. m.), vzhled podle Commons 158 (dvorní strana shora) a 123 (ulice).
export default function (M, K) {
  // rámec G: s podél strany, t dovnitř domu, h přímo v m n. m. (mapa = m n. m. − C; terén mapy je vyhlazený)
  const C = 385, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(870.57, 1817.69), E1 = w(880.29, 1802.9), G = K.ramec(O[0], O[1], -C, Math.atan2(E1[1] - O[1], E1[0] - O[0]));
  const q = (x, y) => G.st(...w(x, y)), DNO = K.dno + M.g + C;
  const L = 17.7, D = 11.28, E = 398.3, V = 4.9;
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
  K.sedlo(G, 0, L, 0, D, E, V, TASKY, { valba: [0, 5.6], presah: 0.45, stit: ZED });
  // patra po 2,85 m shora dolů; dvorní (JZ) strana hladká, střídají se širší a úzká okna
  const RADY = [0, 1, 2, 3, 4, 5, 6].map((i) => [E - 2.35 - i * 2.85, E - 0.8 - i * 2.85]), n = Math.round(L / 2.9);
  const osy = Array.from({ length: n }, (_, i) => L * (i + 0.5) / n), sire = osy.filter((_, i) => i % 3 !== 1), uzka = osy.filter((_, i) => i % 3 === 1);
  okna([0, 0], [L, 0], RADY, { pozice: sire, pocet: sire.length, sirka: 1.5, sklo: SKLO, pricle: BILA });
  okna([0, 0], [L, 0], RADY, { pozice: uzka, pocet: uzka.length, sirka: 0.8, sklo: SKLO });
  // uliční strana: červenavé přízemí, hladká okna a sloupce balkonů
  const U = K.vyskaF(G, L / 2, D + 1.5), bal = [1.7, L - 1.7];
  K.box(G, 0.02, L - 0.02, D - 0.05, D + 0.05, DNO, U + 2.9, SOKL);
  const ul = osy.filter((s) => bal.every((b) => Math.abs(b - s) > 1.7));
  okna([L, D], [0, D], RADY, { pozice: ul.map((s) => L - s), pocet: ul.length, sirka: 1.25, sklo: SKLO, od: 0.1 });
  okna([L, D], [0, D], RADY, { pozice: bal.map((s) => L - s), pocet: bal.length, sirka: 1.7, sklo: SKLO, od: 0.1 });
  for (const s of bal) for (const [h0] of RADY) if (h0 > U + 3) {
    K.box(G, s - 1.05, s + 1.05, D, D + 1.0, h0 - 0.75, h0 - 0.6, BALK, { dno: true });
    K.box(G, s - 1.05, s + 1.05, D + 0.94, D + 1.0, h0 - 0.6, h0 + 0.35, '#a9b4b4');
  }
  for (const s of [9.5]) K.box(G, s, s + 1.3, 6.4, 7.1, E + 2, E + V + 0.8, '#c9c4ba', { top: '#5a5650' });   // komíny u hřebene
  // jižní stěna nad nízkou spojkou 2050 je výrazně oranžovočervená
  K.box(G, L - 0.02, L + 0.06, 0, D, DNO, E - 0.3, '#c5573a');
}
