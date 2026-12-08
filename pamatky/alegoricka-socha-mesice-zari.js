// Alegorická socha měsíce září (dívka s ovocem), Skalníkovy sady, Karlovy Vary. Modelář: modelar-i.
// Pískovcová dětská postava s kudrnatými vlasy v krátké tunice s drapérií přes rameno, v obou pažích girlandy ovoce
// (hrozny, hrušky, listí), u nohy pařez. Hranolový pískovcový podstavec s krycí deskou na nízké desce, na trávníku
// u příjezdové cesty severozápadně od domu s nárožním arkýřem; lícem k severovýchodu do parku (od JZ je vidět záda a boky).
// Podle fotek z Commons (01 a 03 celek, 02 detail) a ortofota; bod Wikidat byl ~22 m vedle (za domem), posunut na trávník.
// Skutečně ~2,9 m celkem; v modelu ZÁMĚRNĚ 1,7× zvětšeno (herní cíl „Najdi …“, ať je v pixelech čitelná).
// Rámec G: s = doprava z pohledu diváka zepředu, t = dozadu, h = nad terénem.
export default function (M, K) {
  const k = 1.7, A = 3 * Math.PI / 4;                                    // líc (−t) míří k SV
  const G = K.F.sub(0, 0, A), z = K.vyskaF(G, 0, 0);
  const PS = '#cdbf98', PS2 = '#bcae88', PS3 = '#dacca6';
  const S = '#8f8a74', S2 = '#7e7a66', S3 = '#a29c84', OVOCE = '#6f7357', OVOCE2 = '#857a52';
  const B = (s0, s1, t0, t1, h0, h1, c) => K.box(G, s0 * k, s1 * k, t0 * k, t1 * k, z + h0 * k, z + h1 * k, c);
  const P = (s, t, h) => [s * k, t * k, z + h * k];
  const T = (a, b, w, d, c) => K.tram(G, P(...a), P(...b), w * k, d * k, c);
  const KO = (s, t, h, r, c) => K.koule(G, s * k, t * k, z + h * k, r * k, c);
  K.stromyPryc(G, 0, 0, 2.5);

  // ---------- podstavec ----------
  B(-0.48, 0.48, -0.48, 0.48, -0.5, 0.08, PS2);                          // deska
  B(-0.33, 0.33, -0.33, 0.33, 0.08, 1.12, PS);                           // dřík
  B(-0.38, 0.38, -0.38, 0.38, 1.12, 1.2, PS3);                           // krycí deska
  B(-0.26, 0.26, -0.24, 0.24, 1.2, 1.3, S2);                             // plinta sochy
  const h = 1.3;

  // ---------- dívka s ovocem ----------
  T([-0.08, 0, h], [-0.08, 0, h + 0.55], 0.11, 0.12, S3);                // nohy
  T([0.08, 0, h], [0.08, 0, h + 0.55], 0.11, 0.12, S3);
  K.jehlan(G, 0.2 * k, 0.08 * k, 0.09 * k, 0.08 * k, z + h * k, z + (h + 0.35) * k, 6, S2, { buf: 'X' });                   // pařez
  K.rotace(G, 0, 0, z + (h + 0.5) * k, [[0.2 * k, 0], [0.17 * k, 0.3 * k], [0.15 * k, 0.45 * k]], 8, S, { buf: 'X' });    // tunika
  B(-0.15, 0.15, -0.1, 0.1, h + 0.95, h + 1.18, S);                      // hruď s drapérií
  B(-0.07, 0.07, -0.08, 0.08, h + 1.18, h + 1.38, S3);                   // hlava
  B(-0.09, 0.09, -0.03, 0.1, h + 1.25, h + 1.42, S2);                    // kudrny
  T([-0.16, -0.02, h + 1.12], [-0.22, -0.1, h + 0.9], 0.08, 0.08, S3);   // paže k girlandám
  T([0.16, -0.02, h + 1.12], [0.22, -0.1, h + 0.9], 0.08, 0.08, S3);
  for (const sg of [-1, 1]) {                                           // girlandy ovoce po obou stranách
    KO(sg * 0.24, -0.08, h + 0.92, 0.1, OVOCE);
    KO(sg * 0.27, -0.04, h + 0.74, 0.11, OVOCE2);
    KO(sg * 0.25, 0.0, h + 0.55, 0.09, OVOCE);
    KO(sg * 0.2, -0.12, h + 1.08, 0.08, OVOCE2);
  }
}
