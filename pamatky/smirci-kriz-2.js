// Smírčí kříž Na Milíři (17.–18. stol., registr kamenných křížů č. 0004), svah pod opěrnou zdí Pražské silnice u cesty
// Na Milíři, pozemek hotelu Bellevue, Karlovy Vary. Modelář: modelar-w.
// Nízký monolitický kříž z karlovarské žuly 0,87 × 0,65 × 0,23 m: krátká pata dole mírně rozšířená, rozšířená zaoblená ramena,
// zaoblená hlava; šedohnědý kámen s mechem. Podle fotek z Commons 01–09 a Wikipedie.
// Herní cíl: kříž je zvětšený 2× (1,75 m nad terénem, 1,3 m široký), ve skutečné velikosti by měl na mapě (0,2 m/px) jen ~4 px.
// Líc natočen k divákovi mapy (JZ). Bod z Wikidat pod korunami neověřitelný, leží ~2–3 m od pěšiny Na Milíři – ponechán.
export default function (M, K) {
  const G = K.F.sub(0, 0, -Math.PI / 4), k = 2.0;                    // −t = líc k JZ, k = zvětšení
  const KAMEN = '#8f897d', MECH = '#7d8270';
  const z = K.vyskaF(G, 0, 0);
  K.stromyPryc(G, 0, 0, 1.8);                                          // kmen obecného stromu nesmí procházet křížem

  // obrys (u, h) v metrech skutečné velikosti, pravá polovina zdola nahoru; levá zrcadlově
  const pul = [[0.15, -0.15], [0.15, 0], [0.12, 0.3], [0.12, 0.37], [0.2, 0.355], [0.28, 0.37], [0.32, 0.43], [0.33, 0.52],
    [0.31, 0.61], [0.26, 0.665], [0.18, 0.66], [0.12, 0.65], [0.13, 0.74], [0.11, 0.83], [0.05, 0.868], [0, 0.875]];
  const obrys = [...pul, ...pul.slice(0, -1).reverse().map(([u, h]) => [-u, h])].map(([u, h]) => [u * k, z + h * k]);
  const tl = 0.23 * k;
  K.profil(G, [-1, 0], [1, 0], obrys.map(([u, h]) => [u + 1, h]), tl, KAMEN, { od: -tl / 2 });
  // mech na hlavě a horních plochách ramen (tenká čepička)
  K.box(G, -0.09 * k, 0.09 * k, -tl / 2 + 0.02, tl / 2 - 0.02, z + 0.86 * k, z + 0.88 * k, MECH);
  for (const sg of [-1, 1]) K.box(G, sg > 0 ? 0.16 * k : -0.29 * k, sg > 0 ? 0.29 * k : -0.16 * k, -tl / 2 + 0.02, tl / 2 - 0.02, z + 0.655 * k, z + 0.672 * k, MECH);
}
