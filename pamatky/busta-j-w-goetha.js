// Busta J. W. Goetha na Goethově stezce, Karlovy Vary (Adolf Donndorf 1883, na dnešním žulovém soklu od 1952). Modelář: modelar-h.
// Bílá mramorová busta (hruď s drapérií, vlnité vlasy) na žulovém hranolovém soklu se stupni, na líci soklu bílá
// mramorová kartuše s nápisem GOETHE. Stojí na kraji stezky podél Teplé, za ní nízká kamenná opěrná zeď a zalesněný svah.
// Herní cíl („Najdi Goetha“): CELÁ PAMÁTKA JE ZÁMĚRNĚ ZVĚTŠENÁ 1,7× a natočená lícem k západu (ve skutečnosti hledí na sever
// ke stezce a řece), aby od JZ (pohled mapy) byla vidět tvář i kartuše; kolem je vykácená mýtinka, ať ji nekryjí stromy.
// Podle fotek z Commons (01, 05, 06, 08, 10) a ortofota; bod posunut z Wikidat ~15 m na sever na okraj stezky.
// Rámec K.F: s = východ, t = sever.
export default function (M, K) {
  const F = K.F, k = 1.7;                                   // zvětšení kvůli čitelnosti v mapě
  const G = F.sub(0, 0, -5 * Math.PI / 12);                 // −t rámce G = líc, míří na Z (az ~255°)
  const ZULA = '#9a968e', ZULA2 = '#878279', ZULA3 = '#aaa59b', MRAMOR = '#f0ece2', MRAMOR2 = '#d8d3c7', ZLATO = '#c9a64e';
  const ZED = '#857f72', ZED2 = '#736f64', DLAZBA = '#b3ac9c';
  const z = K.vyskaF(G, 0, 0);

  // průsek ve stromech mapy k divákovi (JZ): v pohledu 30° nad obzorem kryjí bustu koruny až ~45 m daleko
  K.stromyPryc(F, 0, 0, 6.0);
  for (let d = 4; d <= 46; d += 3) K.stromyPryc(F, -d * Math.SQRT1_2, -d * Math.SQRT1_2, d < 20 ? 6.5 : 5.5);

  // ---------- plocha u busty a nízká kamenná zeď za ní (oblouk na JV–J, do svahu) ----------
  K.box(G, -2.2, 2.2, -2.6, 2.0, z - 0.5, z + 0.06, DLAZBA);
  const oblouk = [];
  for (let i = 0; i <= 6; i++) { const a = -Math.PI * (0.0 + 0.55 * i / 6); oblouk.push([Math.cos(a) * 3.2, Math.sin(a) * 3.2]); }
  for (let i = 0; i < 6; i++) {
    const A = oblouk[i], B = oblouk[i + 1], zh = z + 0.75;         // líc zdi k bustě (vpravo od A -> B)
    K.zed(F, A, B, z - 0.6, zh, ZED, 5);
    K.pasy(F, A, B, z - 0.6, zh - 0.05, 0.3, ZED2);
    K.box(F.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0])), 0, Math.hypot(B[0] - A[0], B[1] - A[1]), -0.05, 0.5, z - 0.6, zh + 0.12, ZED2);
  }

  // ---------- žulový sokl se stupni (rozměry × k) ----------
  let h = z + 0.06;
  K.box(G, -0.95 * k, 0.95 * k, -0.95 * k, 0.95 * k, h - 0.4, h + 0.16 * k, ZULA2); h += 0.16 * k;           // spodní stupeň
  K.box(G, -0.75 * k, 0.75 * k, -0.75 * k, 0.75 * k, h, h + 0.2 * k, ZULA3); h += 0.2 * k;                   // druhý stupeň
  K.box(G, -0.58 * k, 0.58 * k, -0.58 * k, 0.58 * k, h, h + 0.18 * k, ZULA); h += 0.18 * k;                  // patka
  const h0 = h;
  K.box(G, -0.46 * k, 0.46 * k, -0.46 * k, 0.46 * k, h, h + 1.05 * k, ZULA); h += 1.05 * k;                  // dřík
  K.box(G, -0.56 * k, 0.56 * k, -0.56 * k, 0.56 * k, h, h + 0.12 * k, ZULA3); h += 0.12 * k;                 // římsa
  K.box(G, -0.5 * k, 0.5 * k, -0.5 * k, 0.5 * k, h, h + 0.1 * k, ZULA2); h += 0.1 * k;
  // mramorová kartuše na líci se zlatým nápisem (jen proužek)
  K.box(G, -0.3 * k, 0.3 * k, -0.46 * k - 0.05, -0.46 * k, h0 + 0.5 * k, h0 + 0.82 * k, MRAMOR);
  K.box(G, -0.36 * k, 0.36 * k, -0.46 * k - 0.04, -0.46 * k, h0 + 0.6 * k, h0 + 0.72 * k, MRAMOR);       // uši kartuše
  K.box(G, -0.18 * k, 0.18 * k, -0.46 * k - 0.07, -0.46 * k - 0.05, h0 + 0.64 * k, h0 + 0.69 * k, ZLATO);

  // ---------- mramorová busta ----------
  K.rotace(G, 0, 0, h, [[0.2 * k, 0], [0.16 * k, 0.08 * k], [0.22 * k, 0.14 * k], [0.01, 0.15 * k]], 8, MRAMOR2, { buf: 'X' });  // nožka busty
  const hb = h + 0.14 * k;
  K.box(G, -0.3 * k, 0.3 * k, -0.15 * k, 0.15 * k, hb, hb + 0.16 * k, MRAMOR);                              // spodek hrudi
  K.box(G, -0.36 * k, 0.36 * k, -0.18 * k, 0.17 * k, hb + 0.16 * k, hb + 0.4 * k, MRAMOR);                      // hruď a ramena
  K.tram(G, [-0.33 * k, -0.19 * k, hb + 0.05 * k], [0.2 * k, -0.19 * k, hb + 0.42 * k], 0.12 * k, 0.04 * k, MRAMOR2);  // drapérie přes hruď
  K.box(G, -0.28 * k, 0.28 * k, -0.14 * k, 0.14 * k, hb + 0.4 * k, hb + 0.46 * k, MRAMOR);                     // zaoblení ramen
  K.valec(G, 0, -0.01 * k, 0.09 * k, hb + 0.4 * k, hb + 0.56 * k, 8, MRAMOR);                                // krk
  K.rotace(G, 0, -0.04 * k, hb + 0.53 * k, [[0.06 * k, 0], [0.13 * k, 0.06 * k], [0.14 * k, 0.17 * k], [0.12 * k, 0.27 * k], [0.02, 0.32 * k]], 8, MRAMOR, { buf: 'X' });  // hlava
  K.box(G, -0.03 * k, 0.03 * k, -0.19 * k, -0.15 * k, hb + 0.62 * k, hb + 0.7 * k, MRAMOR);                  // nos
  for (const [s, t, hh, r] of [[-0.08, 0.05, 0.74, 0.06], [0.08, 0.05, 0.74, 0.06], [0, 0.03, 0.8, 0.09], [0, 0.1, 0.66, 0.08]])
    K.koule(G, s * k, t * k, hb + hh * k, r * k, MRAMOR2);                                                   // vlnité vlasy
}
