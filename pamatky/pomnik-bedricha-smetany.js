// Pomník Bedřicha Smetany v sadech u Poštovního dvora, Karlovy Vary (odhalen 1950, Josef Wagner, arch. Pavel Smetana). Modelář: modelar-g.
// Tři stupně z tmavé šedomodré žuly, nízký hranolový podstavec z leštěné žuly se jménem a na něm bronzová sedící postava
// v rozepnutém plášti, hlava otočená k levému rameni, pravá ruka s ratolestí na koleni, vlevo u sedadla plastika (symbol múz).
// Socha hledí k severu, do louky; za ní (na JZ) je velký keř. Herní cíl: postava zvětšená ~1,3× a podstavec o kus vyšší,
// obecné stromy mapy v průhledu k JZ odebrány (mapa se dívá na sochu zezadu zleva).
// Podle fotek z Commons (01–07) a ortofota (pomník je ve stínu na SV straně keře; bod posunut ~4,9 m na jih).
export default function (M, K) {
  const G = K.F.sub(0, 0, Math.PI);                                           // −t = líc k severu
  const ZULA = '#5f646b', ZULA2 = '#545960', ZULA3 = '#6d727a';
  const BRONZ = '#4e7a70', BRONZ2 = '#41665d', BRONZ3 = '#5c8a7f';

  const zz = [[-2, -1.8], [2, -1.8], [2, 1.8], [-2, 1.8]].map(([s, t]) => K.vyskaF(G, s, t));
  const zmin = Math.min(...zz), z = (Math.max(...zz) + zmin) / 2;
  K.stromyPryc(G, 0, 0, 5.5);
  const kd = K.F.kDivakovi;
  for (const d of [5, 9, 13]) K.stromyPryc(K.F, kd[0] * d, kd[1] * d, 3.5);

  // ---------- tři stupně (vzadu hlubší plato) ----------
  for (let i = 0; i < 3; i++) {
    const k0 = i * 0.38;
    K.box(G, -2.0 + k0, 2.0 - k0, -1.8 + k0, 1.8 - k0 * 0.6, i ? z + 0.2 * i : zmin - 0.5, z + 0.2 * (i + 1), i % 2 ? ZULA3 : ZULA);
  }
  // ---------- podstavec ----------
  const h = z + 0.6;
  K.box(G, -0.6, 0.6, -0.5, 0.5, h, h + 1.55, ZULA2);
  K.box(G, -0.4, 0.4, -0.52, -0.5, h + 1.1, h + 1.3, '#8c7e58');              // jméno (zlacené písmo, jen tónem)
  K.box(G, -0.64, 0.64, -0.54, 0.54, h + 1.55, h + 1.65, ZULA3);               // bronzová plinta / deska
  const B = h + 1.65;

  // ---------- sedící postava (~1,75 m) ----------
  const k = 1.3, P = (s, t, v) => [s * k, t * k, B + v * k];
  const T = (a, b, w, d, c = BRONZ) => K.tram(G, P(...a), P(...b), w * k, d * k, c);
  K.box(G, -0.28 * k, 0.28 * k, -0.02 * k, 0.36 * k, B, B + 0.45 * k, BRONZ2);                     // sedadlo s přehozeným pláštěm
  for (const sg of [-1, 1]) {
    T([sg * 0.12, 0.08, 0.47], [sg * 0.15, -0.32, 0.5], 0.17, 0.16);                               // stehno
    T([sg * 0.15, -0.32, 0.5], [sg * 0.16, -0.38, 0.02], 0.13, 0.13, BRONZ2);                       // bérec
  }
  K.box(G, -0.3 * k, 0.3 * k, -0.3 * k, 0.12 * k, B + 0.4 * k, B + 0.56 * k, BRONZ3);              // plášť v klíně
  T([0, 0.12, 0.5], [0, 0.06, 1.02], 0.38, 0.24);                                                   // trup mírně v předklonu
  K.box(G, -0.25 * k, 0.25 * k, -0.04 * k, 0.2 * k, B + 0.92 * k, B + 1.06 * k, BRONZ3);           // ramena, klopy pláště
  const Hd = G.sub(0, 0.06 * k, 0.45);                                                             // hlava otočená k levému rameni
  K.box(Hd, -0.1 * k, 0.1 * k, -0.11 * k, 0.1 * k, B + 1.06 * k, B + 1.3 * k, BRONZ3);
  K.box(Hd, -0.06 * k, 0.06 * k, -0.15 * k, -0.08 * k, B + 1.03 * k, B + 1.15 * k, BRONZ2);        // vousy
  T([0.24, 0.1, 1.0], [0.3, -0.08, 0.72], 0.1, 0.1);                                               // pravá paže
  T([0.3, -0.08, 0.72], [0.18, -0.32, 0.6], 0.09, 0.09);                                           // předloktí na koleni
  T([0.18, -0.34, 0.6], [0.32, -0.6, 0.55], 0.03, 0.03, BRONZ3);                                   // ratolest
  T([-0.24, 0.1, 1.0], [-0.32, -0.02, 0.72], 0.1, 0.1);                                            // levá paže
  T([-0.32, -0.02, 0.72], [-0.2, -0.28, 0.58], 0.09, 0.09);
  K.box(G, -0.52 * k, -0.3 * k, -0.15 * k, 0.3 * k, B, B + 0.55 * k, BRONZ2);                      // plastika múz u levého boku
  T([-0.45, 0.0, 0.55], [-0.4, 0.2, 0.75], 0.06, 0.06, BRONZ3);                                    // lyra
}
