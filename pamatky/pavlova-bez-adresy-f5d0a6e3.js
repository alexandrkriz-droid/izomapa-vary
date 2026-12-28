// Dvorek za čp. 77 mezi zadními křídly čp. 469 a 522 (není samostatný dům): betonové dno a světlá opěrná zeď ke svahu.
// Podle ortofota a laseru (dno ~380,8 m n. m.); na žádné fotce není, provedení je odhad. Z mapy zakrytý čp. 77.
export default function (M, K) {
  const P = K.ccw(M.budovy[0].p), TV = P.map(([x, y]) => K.vyska(x, y) - M.g), LO = Math.min(...TV), HI = Math.max(...TV), G = K.svet, DNO = Math.min(K.dno, LO - 0.5);
  const HD = HI + 0.12, HZ = HD + 2.6;
  K.hranol(G, P, DNO, HD, '#a3a097', { vicko: '#aaa79d' });
  // opěrná zeď na hranách ke svahu (V, SV)
  for (const e of K.hrany(G, P)) if (e.L > 5 && (e.sv === 'V' || e.sv === 'SV')) {
    const f = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]));
    K.box(f, 0, e.L, 0, 0.45, DNO, HZ, '#c9c5ba', { top: '#d8d4c8' });
  }
}
