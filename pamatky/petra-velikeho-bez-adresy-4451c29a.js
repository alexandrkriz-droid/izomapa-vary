// Terasa před vilou Shakespeare (Petra Velikého 829) – NENÍ to dům. Vyvýšená dlážděná plocha u jižní strany vily s nízkou
// omítnutou zídkou. Podle ortofota, laseru (povrch 409,9 m n. m., rovný) a fotky Commons „vila Shakespeare (04)“ (zídka u soklu vily).
// Keře a lavičky jsou doplněné odhadem.
export default function (M, K) {
  const G = K.svet, P = K.pudorys(0, G, 0.2), OM = '#d6d1c5', HR = '#a9a59a', DL = '#b9a08c';
  const H = Math.max(1.0, ...P.map((p) => K.vyska(...p) - M.g + 0.25));
  K.hranol(G, P, K.dno, H, OM, { vicko: DL });
  for (const e of K.hrany(G, P)) {
    if (e.n[1] > 0.7) continue;                                           // strana u vily je volná
    const D = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]));
    K.box(D, 0, e.L, 0, 0.28, H, H + 0.55, OM);
    K.box(D, -0.05, e.L + 0.05, -0.08, 0.36, H + 0.55, H + 0.68, HR);
  }
  const I = K.odsad(P, -0.1);                                             // spáry dlažby
  const y0 = Math.min(...P.map((p) => p[1])), y1 = Math.max(...P.map((p) => p[1])), x0 = Math.min(...P.map((p) => p[0])), x1 = Math.max(...P.map((p) => p[0]));
  for (let y = y0 + 1; y < y1; y += 1.2) for (let x = x0 + 0.6; x < x1; x += 1.2) {
    const q = [[x, y], [x + 1.08, y], [x + 1.08, y + 1.08], [x, y + 1.08]];
    if (q.every((p) => K.vPolygonu(p[0], p[1], I))) K.quad('X', G, ...q.map((p) => [...p, H + 0.03]), K.sv(DL, 1.0 + 0.1 * (K.hash(Math.round(x * 3), Math.round(y * 3)) - 0.3)));
  }
  for (const [x, y, r] of [[x0 + 1.0, y0 + 3.0, 0.6], [x0 + 3.2, y0 + 1.2, 0.7], [x1 - 1.2, y0 + 3.1, 0.6]])
    if (K.vPolygonu(x, y, P)) K.kupole(G, x, y, r, H, r * 1.5, K.sezona === 'winter' ? '#6c6a58' : '#557a3c', { n: 7, m: 2, buf: 'X' });
  const L = G.sub((x0 + x1) / 2, y1 - 2.2);
  K.box(L, -0.9, 0.9, -0.25, 0.25, H + 0.35, H + 0.45, '#8a6a48'); K.box(L, -0.8, -0.65, -0.2, 0.2, H, H + 0.35, '#4c4f52'); K.box(L, 0.65, 0.8, -0.2, 0.2, H, H + 0.35, '#4c4f52');
}
