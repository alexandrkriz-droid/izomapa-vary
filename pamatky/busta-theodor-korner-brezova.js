// Busta Theodora Körnera, Březová (bronz s patinou na žulovém pilíři, v zeleni u Hamerské). Modelář: modelar-a.
// Světle šedý hranolový pilíř z tryskané žuly s tenkou krycí deskou, na líci zlacený nápis a malá bronzová tabulka
// (jako tmavé plošky), na něm bronzový osmiboký podstavec s meandrem, prstenec a busta v uniformě s pláštěm přes
// ramena, kadeřavé vlasy. Zelenomodrá patina. CELÝ POMNÍK JE ZÁMĚRNĚ ZVĚTŠENÝ 1,5× (čitelnost v mapě); obecné stromy
// mapy těsně kolem a ve směru k divákovi (JZ) jsou odebrané. Líc míří na západ k ulici, jako ve skutečnosti.
// Podle fotek z Commons 01–03 a ortofota; bod posunut ~5,5 m jižně (světlá ploška pod korunou, souřadnice fotky
// „Theodor Körner bust“). Rámec K.F: s = východ, t = sever.
export default function (M, K) {
  const F = K.F, k = 1.5;
  const G = F.sub(0, 0, -Math.PI / 2);                          // −t rámce G = líc, míří na západ
  const ZULA = '#bdb9b2', ZULA2 = '#a9a59e', BRONZ = '#4e6e64', BRONZ2 = '#3f5a52', PISMO = '#8a6a3c', TAB = '#5c7a6c';
  const z = Math.min(K.vyskaF(G, 0, 0), K.vyskaF(G, 0, -0.6));

  K.stromyPryc(F, 0, 0, 4.0);
  for (let d = 4; d <= 14; d += 3.5) K.stromyPryc(F, -d * Math.SQRT1_2, -d * Math.SQRT1_2, 3.2);

  // ---------- pilíř ----------
  const w = 0.3 * k, H = z + 1.8 * k;
  K.box(G, -w - 0.08, w + 0.08, -w - 0.08, w + 0.08, z - 0.6, z + 0.08, ZULA2);
  K.box(G, -w, w, -w, w, z + 0.08, H - 0.06, ZULA);
  K.box(G, -w - 0.06, w + 0.06, -w - 0.06, w + 0.06, H - 0.06, H, K.sv(ZULA, 1.05));
  K.box(G, -0.2 * k, 0.2 * k, -w - 0.02, -w, H - 0.75 * k, H - 0.6 * k, PISMO);   // THEODOR
  K.box(G, -0.19 * k, 0.19 * k, -w - 0.02, -w, H - 0.92 * k, H - 0.78 * k, PISMO); // KÖRNER
  K.box(G, -0.13 * k, 0.13 * k, -w - 0.02, -w, H - 1.25 * k, H - 1.12 * k, TAB);   // tabulka

  // ---------- bronzový podstavec ----------
  let h = H;
  K.jehlan(G, 0, 0, 0.27 * k, 0.24 * k, h, h + 0.24 * k, 8, BRONZ2, { buf: 'X', rot: Math.PI / 8, vicko: true });
  K.jehlan(G, 0, 0, 0.285 * k, 0.285 * k, h + 0.1 * k, h + 0.15 * k, 8, K.sv(BRONZ, 1.15), { buf: 'X', rot: Math.PI / 8, vicko: false });   // meandr
  h += 0.24 * k;
  K.jehlan(G, 0, 0, 0.2 * k, 0.17 * k, h, h + 0.07 * k, 12, BRONZ, { buf: 'X', vicko: true });          // prstenec
  h += 0.07 * k;
  K.jehlan(G, 0, 0, 0.09 * k, 0.13 * k, h, h + 0.12 * k, 8, BRONZ2, { buf: 'X', vicko: true });         // patka busty
  h += 0.12 * k;

  // ---------- busta ----------
  K.box(G, -0.28 * k, 0.28 * k, -0.14 * k, 0.14 * k, h, h + 0.16 * k, BRONZ);                        // spodek hrudi
  K.box(G, -0.34 * k, 0.34 * k, -0.17 * k, 0.16 * k, h + 0.16 * k, h + 0.36 * k, BRONZ);             // ramena s pláštěm
  K.tram(G, [-0.33 * k, -0.18 * k, h + 0.34 * k], [0.22 * k, -0.18 * k, h + 0.06 * k], 0.12 * k, 0.04 * k, BRONZ2);   // přehozený plášť
  K.box(G, -0.09 * k, 0.09 * k, -0.15 * k, 0.05 * k, h + 0.33 * k, h + 0.43 * k, BRONZ2);           // vysoký límec
  K.valec(G, 0, -0.02 * k, 0.065 * k, h + 0.36 * k, h + 0.46 * k, 8, BRONZ);                         // krk
  K.rotace(G, 0, -0.03 * k, h + 0.42 * k, [[0.05 * k, 0], [0.1 * k, 0.05 * k], [0.105 * k, 0.15 * k], [0.09 * k, 0.24 * k], [0.02, 0.27 * k]], 8, BRONZ, { buf: 'X' });   // hlava
  K.box(G, -0.02 * k, 0.02 * k, -0.16 * k, -0.12 * k, h + 0.53 * k, h + 0.58 * k, BRONZ);           // nos
  for (const [s, t, hh, r] of [[-0.08, 0.0, 0.6, 0.07], [0.08, 0.0, 0.6, 0.07], [0, 0.05, 0.64, 0.085], [-0.04, -0.07, 0.65, 0.05], [0.05, -0.06, 0.64, 0.05]])
    K.koule(G, s * k, t * k, h + hh * k - r * k, r * k, BRONZ2);                                        // kadeře
}
