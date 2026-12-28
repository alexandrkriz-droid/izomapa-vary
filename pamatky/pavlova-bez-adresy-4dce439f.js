// Dvorek za čp. 522 mezi jeho zadními křídly (není samostatný dům): dno dvora, nízká plochá přístavba u hlavního traktu
// a světlá opěrná zeď ke svahu. Podle ortofota a laseru (dno nebo přístavba ~385 m n. m.); bez fotky, provedení je odhad.
export default function (M, K) {
  const P = K.ccw(M.budovy[0].p), TV = P.map(([x, y]) => K.vyska(x, y) - M.g), LO = Math.min(...TV), HI = Math.max(...TV), G = K.svet, DNO = Math.min(K.dno, LO - 0.5);
  const HD = HI + 0.12, HZ = HD + 3.2;
  K.hranol(G, P, DNO, HD, '#99968e', { vicko: '#a09d94' });
  // nízká plochá přístavba v SV části u severního křídla
  const w = (x, y) => [x - M.data.ram.x + M.ram.x, y - M.data.ram.y + M.ram.y];
  const N = [w(1385.4, 1376.9), w(1387.6, 1373.0), w(1396.4, 1377.6), w(1394.4, 1381.3)];
  K.hranol(G, N, DNO, HD + 2.9, '#ddd3bd', { vicko: '#6f6e6a' });
  // opěrná zeď na hranách ke svahu (V, SV)
  for (const e of K.hrany(G, P)) if (e.L > 5 && (e.sv === 'V' || e.sv === 'SV')) {
    const f = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]));
    K.box(f, 0, e.L, 0, 0.45, DNO, HZ, '#c9c5ba', { top: '#d8d4c8' });
  }
}
