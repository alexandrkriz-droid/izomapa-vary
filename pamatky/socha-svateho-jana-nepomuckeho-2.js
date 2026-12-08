// Socha sv. Jana Nepomuckého u Školní lávky, nábřeží Osvobození, Karlovy Vary (1728, pískovec, restaurována 2019). Modelář: modelar-i.
// Prostovlasý světec v klerice, rochetě a almuci zvedá pravou ruku k nebi, v levé drží sejmutý biret; kolem hlavy železný
// rám s pěti hvězdami (herní poznávací znak – zlaté body nad hlavou). Mladší hranolový podstavec (1902) s profilovanou
// krycí deskou a patkou na nízkém soklu, u zábradlí nad řekou jižně od západního předmostí lávky, lícem k cestě (ZJZ).
// Podle fotek z Commons (04 celek, 01 a 06 bok, 05 detail hlavy a svatozáře, 02–03 podstavec bez sochy) a ortofota.
// Skutečně ~3,4 m celkem; v modelu ZÁMĚRNĚ zvětšeno (herní cíl „Najdi …“, ať je v pixelech čitelná a vykoukne z keřů).
// Rámec G: s = doprava z pohledu diváka (levá ruka světce), t = dozadu k řece, h = nad terénem.
export default function (M, K) {
  const k = 1.4, A = -Math.PI / 3;
  const G = K.F.sub(0, 0, A).sub(0, -0.7), z = K.vyskaF(G, 0, 0);          // o 0,7 m od hrany nábřežní zdi na cestu
  const KAM = '#a9a69e', KAM2 = '#97948c', KAM3 = '#b9b6ae';
  const S = '#a29a88', S2 = '#8e8676', S3 = '#b3ab98', TMA = '#4a453d', ZLATO = '#e0b84a', ZEL = '#3a3b3e';
  const B = (s0, s1, t0, t1, h0, h1, c) => K.box(G, s0 * k, s1 * k, t0 * k, t1 * k, z + h0 * k, z + h1 * k, c);
  const P = (s, t, h) => [s * k, t * k, z + h * k];
  const T = (a, b, w, d, c) => K.tram(G, P(...a), P(...b), w * k, d * k, c);
  K.stromyPryc(G, 0, 0, 2.5);

  // ---------- podstavec ----------
  B(-0.62, 0.62, -0.55, 0.55, -0.6, 0.12, KAM2);                         // nízký sokl
  B(-0.5, 0.5, -0.43, 0.43, 0.12, 0.3, KAM3);                            // profilovaná patka
  B(-0.42, 0.42, -0.36, 0.36, 0.3, 1.18, KAM);                           // dřík
  B(-0.5, 0.5, -0.44, 0.44, 1.18, 1.3, KAM3);                            // krycí deska
  B(-0.54, 0.54, -0.48, 0.48, 1.3, 1.38, KAM2);
  B(-0.34, 0.34, -0.26, 0.26, 1.38, 1.48, S2);                           // plinta sochy
  const h = 1.48;

  // ---------- světec ----------
  K.rotace(G, 0, 0, z + h * k, [[0.27 * k, 0], [0.24 * k, 0.55 * k], [0.21 * k, 0.75 * k]], 8, S, { buf: 'X' });                 // klerika
  K.rotace(G, 0, 0, z + (h + 0.62) * k, [[0.3 * k, 0], [0.25 * k, 0.45 * k]], 8, S3, { buf: 'X' });                                // rocheta
  B(-0.18, 0.18, -0.11, 0.11, h + 1.05, h + 1.45, S);                    // trup
  K.rotace(G, 0, 0, z + (h + 1.08) * k, [[0.31 * k, 0], [0.26 * k, 0.2 * k], [0.12 * k, 0.36 * k]], 8, S2, { buf: 'X' });          // almuce
  B(-0.09, 0.09, -0.11, 0.07, h + 1.45, h + 1.68, S3);                   // hlava, obličej k nebi
  B(-0.1, 0.1, -0.02, 0.1, h + 1.6, h + 1.7, S2);                        // vlasy
  T([-0.2, -0.02, h + 1.36], [-0.36, -0.12, h + 1.72], 0.11, 0.1, S);    // pravá ruka vzhůru
  T([-0.36, -0.12, h + 1.72], [-0.38, -0.16, h + 2.0], 0.08, 0.08, S3);  // předloktí a dlaň k nebi
  T([0.2, -0.02, h + 1.36], [0.38, -0.12, h + 0.98], 0.1, 0.1, S);       // levá ruka dolů
  K.rotace(G.sub(0.43 * k, -0.16 * k, 0), 0, 0, z + (h + 0.82) * k, [[0.13 * k, 0], [0.12 * k, 0.12 * k], [0.05 * k, 0.16 * k]], 8, TMA, { buf: 'X' });   // biret
  // svatozář: železný rám a pět zlatých hvězd
  const r = 0.3, hc = h + 1.62;
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (0.12 + 0.76 * i / 4), ss = Math.cos(a) * r, hs = hc + Math.sin(a) * r;
    B(ss - 0.06, ss + 0.06, 0.0, 0.1, hs - 0.06, hs + 0.06, ZLATO);
    if (i < 4) { const b = Math.PI * (0.12 + 0.76 * (i + 1) / 4); T([ss, 0.05, hs], [Math.cos(b) * r, 0.05, hc + Math.sin(b) * r], 0.025, 0.025, ZEL); }
  }
}
