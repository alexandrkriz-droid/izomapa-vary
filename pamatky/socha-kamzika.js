// Socha kamzíka na skále Jelení skok, Karlovy Vary (bronz, symbol města, pověst o objevení pramenů). Modelář: modelar-e.
// Štíhlá žulová skalní jehla nad svahem údolí Teplé, nahoře balvan a na něm bronzový kamzík v napjatém postoji
// (zadní nohy zapřené, krk vztyčený, rohy zahnuté dozadu). Kamzík je cílem hry „Najdi kamzíka“: tmavá silueta je
// stojí bokem k divákovi mapy (od JZ), hlavou k severozápadu. VÝŠKA JEHLY A VELIKOST SOCHY JSOU ZÁMĚRNĚ PŘEHNANÉ (herní cíl):
// kamzík (2,5× skutečnosti) stojí nad korunami stromů mapy, aby od JZ vykukoval nad lesem.
// Podle fotek z Commons (01, 05, 06 socha; 02, 03, 07, 08 skalní jehla) a ortofota (světlá skála přímo v bodě Wikidat).
// Terén mapy skalní jehlu nemá, je doplněná. Rámec K.F: s = východ, t = sever.
export default function (M, K) {
  const F = K.F;
  const SK = '#8c857a', SK2 = '#7a7368', SK3 = '#9a9386', BRONZ = '#46504a', BRONZ2 = '#3a423d';

  // ---------- skalní jehla ----------
  let zmin = 1e9, zmax = -1e9;
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, z = K.vyskaF(F, Math.cos(a) * 2.5, Math.sin(a) * 2.5); zmin = Math.min(zmin, z); zmax = Math.max(zmax, z); }
  // vršek jehly: kopyta ~76 m výšky mapy = nad korunami stromů mapy v průhledu od JZ (spočteno ze scene.json, rezerva ~4 m)
  const zt = Math.max(zmax + 5.5, K.vyskaF(F, 0, 0) + 7.0, 75.4 - M.g);
  K.stromyPryc(F, 0, 0, 6.0);
  const vrstvy = [[3.8, 3.3], [3.3, 2.9], [2.9, 2.6], [2.6, 2.3], [2.3, 2.0], [2.0, 1.8], [1.8, 1.6]];
  const zb = zmin - 0.8, dz = (zt - zb) / vrstvy.length;
  vrstvy.forEach(([r0, r1], i) => {
    const os = [(K.hash(i, 1) - 0.5) * 0.5, (K.hash(i, 2) - 0.5) * 0.5], rot = K.hash(i, 3) * 2;
    K.jehlan(F, os[0], os[1], r0, r1, zb + dz * i - 0.15, zb + dz * (i + 1), 6, i % 2 ? SK : SK2, { buf: 'X', rot, vicko: i === vrstvy.length - 1 ? SK3 : false });
  });
  // boční odštěpky (kvádrový rozpad žuly)
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * Math.PI * 2 + 0.6, r = 2.8, h = zb + (zt - zb) * (0.2 + 0.15 * K.hash(i, 4));
    K.jehlan(F, Math.cos(a) * r, Math.sin(a) * r, 1.4, 0.7, zb, h, 5, SK2, { buf: 'X', rot: a, vicko: SK3 });
  }
  // balvan na vrcholu (podstavec sochy, foto 01)
  K.jehlan(F, 0, 0, 1.85, 1.6, zt - 0.05, zt + 0.6, 6, SK3, { buf: 'X', rot: 0.4, vicko: true });
  const z0 = zt + 0.6;

  // ---------- kamzík: bokem k JZ, hlavou na SZ ----------
  const G = F.sub(0, 0, 3 * Math.PI / 4), k = 2.5;                    // s = dopředu (SZ), t = do boku, h = nahoru
  const P = (s, t, h) => [s * k, t * k, z0 + h * k];
  const T = (a, b, w, d, c = BRONZ) => K.tram(G, P(...a), P(...b), w * k, d * k, c);
  T([-0.5, 0, 0.8], [0.38, 0, 0.87], 0.36, 0.32);                      // trup
  T([-0.42, 0, 0.76], [-0.2, 0, 0.78], 0.42, 0.36, BRONZ2);             // záď
  T([0.3, 0, 0.88], [0.55, 0, 1.32], 0.22, 0.18);                        // krk vztyčený
  T([0.5, 0, 1.37], [0.8, 0, 1.25], 0.19, 0.16);                       // hlava, čenich dopředu
  for (const sg of [-1, 1]) {
    T([0.55, sg * 0.05, 1.44], [0.57, sg * 0.06, 1.8], 0.08, 0.08, BRONZ2);   // rohy nahoru
    T([0.57, sg * 0.06, 1.8], [0.44, sg * 0.06, 1.73], 0.08, 0.08, BRONZ2);   // a háček dozadu
    T([0.5, sg * 0.08, 1.42], [0.44, sg * 0.17, 1.54], 0.05, 0.08);       // ucho
    T([0.3, sg * 0.1, 0.8], [0.4, sg * 0.1, 0.0], 0.1, 0.1);         // přední noha, mírně vpřed
    T([-0.42, sg * 0.1, 0.76], [-0.6, sg * 0.1, 0.0], 0.11, 0.11);        // zadní noha zapřená vzad
  }
  T([-0.55, 0, 0.84], [-0.66, 0, 0.94], 0.07, 0.07);                   // ocásek
}
