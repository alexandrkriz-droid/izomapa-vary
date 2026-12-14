// Pomník obětem válek a bezpráví, Kolová (parčík u silnice, 2008). Modelář: modelar-b.
// Neopracovaný žulový balvan ve tvaru stély s šikmým nepravidelným vrškem, uprostřed líce černá leštěná deska se zlatým
// písmem, kolem lože z bílého štěrku. Podle fotky z Commons „Kolová, memorial.jpg“ (2012) a ortofota (kamen na severním
// okraji kruhové dlážděné plošky). Skutečně ~1,3 × 1,7 m, zvětšeno 1,5× kvůli čitelnosti. Líc k jihozápadu (k divákovi).
export default function (M, K) {
  const k = 1.5, G = K.F.sub(0, 0, -Math.PI / 4), z = K.vyskaF(G, 0, 0);
  const ZULA = '#9c968b', STERK = '#e6e3da', DESKA = '#1e1f21', ZLATO = '#c9a64a';
  K.stromyPryc(G, 0, 0, 1.8);
  K.box(G, -1.1 * k, 1.1 * k, -0.75 * k, 0.75 * k, z - 0.3, z + 0.05, STERK);                 // štěrkové lože
  const w = 0.66 * k, d = 0.26 * k;
  const prof = [[0.02, 0], [0.97, 0], [1.0, 0.55], [0.95, 0.85], [0.75, 1.08], [0.5, 1.32], [0.3, 1.56], [0.14, 1.62], [0.04, 1.45], [0, 0.7]]
    .map(([u, h]) => [u * 2 * w, z + 0.02 + h * k]);
  prof[0][1] = prof[1][1] = z - 0.25;
  K.profil(G, [-w, d], [w, d], prof, 2 * d, ZULA, { od: 0, bok: K.sv(ZULA, 0.88) });
  K.box(G, -0.22 * k, 0.22 * k, -d - 0.04, -d + 0.01, z + 0.78 * k, z + 1.2 * k, DESKA);    // černá deska
  for (let i = 0; i < 3; i++) K.box(G, -0.15 * k, 0.15 * k, -d - 0.05, -d - 0.035, z + (1.08 - i * 0.1) * k, z + (1.1 - i * 0.1) * k, ZLATO);
}
