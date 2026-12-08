// Busta Adama Mickiewicze v parku u Slovenské ulice, Karlovy Vary (pomník 1897, dnešní busta B. Werner 1948). Modelář: modelar-h.
// Bronzová busta na dvakrát odstupňovaném hranolovém podstavci z leštěné červené švédské žuly s profilovanou krycí
// deskou, na líci bronzový reliéf (harfa, brk, kytice) a zlatý nápis, po stranách pilířky s bronzovými pochodněmi;
// celé na stupni z neleštěné žuly uprostřed kruhové štěrkové plochy v trávníku.
// Herní cíl („Najdi Mickiewicze“): POMNÍK JE ZÁMĚRNĚ ZVĚTŠENÝ 1,5×, aby byl v mapě čitelný; stromy mapy kolem a směrem
// k divákovi (JZ) jsou odebrané. Líc míří k jihozápadu, k přístupové cestičce (jako ve skutečnosti).
// Podle fotek z Commons (01–05) a ortofota; bod posunut ~7 m na konec slepé cestičky v parku. Rámec K.F: s = východ, t = sever.
export default function (M, K) {
  const F = K.F, k = 1.5;
  const G = F.sub(0, 0, -Math.PI / 4);                        // −t rámce G = líc k JZ
  const ZULA = '#93584a', ZULA2 = '#7f4c40', ZULA3 = '#a5685a', KAMEN = '#8c7a70';
  const BRONZ = '#4f6457', BRONZ2 = '#405248', ZLATO = '#cfa94c', STERK = '#b9b1a2';
  const z = K.vyskaF(G, 0, 0);

  K.stromyPryc(F, 0, 0, 5.0);
  for (let d = 4; d <= 28; d += 4) K.stromyPryc(F, -d * Math.SQRT1_2, -d * Math.SQRT1_2, 4.5);

  // ---------- kruhová štěrková plocha ----------
  K.jehlan(G, 0, 0, 3.6, 3.6, z - 0.4, z + 0.04, 16, STERK, { buf: 'X', vicko: true });

  // ---------- podstavec (rozměry × k) ----------
  let h = z + 0.04;
  K.box(G, -1.0 * k, 1.0 * k, -1.0 * k, 1.0 * k, h - 0.4, h + 0.22 * k, KAMEN); h += 0.22 * k;              // stupeň z neleštěné žuly
  K.box(G, -0.78 * k, 0.78 * k, -0.78 * k, 0.78 * k, h, h + 0.28 * k, ZULA2); h += 0.28 * k;                // 1. odstupňování
  K.box(G, -0.62 * k, 0.62 * k, -0.62 * k, 0.62 * k, h, h + 0.25 * k, ZULA); h += 0.25 * k;                 // 2. odstupňování
  K.box(G, -0.5 * k, 0.5 * k, -0.5 * k, 0.5 * k, h, h + 0.12 * k, ZULA3); h += 0.12 * k;                    // patka dříku
  const h0 = h, hd = 1.45 * k;
  K.box(G, -0.36 * k, 0.36 * k, -0.36 * k, 0.36 * k, h, h + hd, ZULA);                                        // dřík
  for (const s of [-1, 1]) {                                                                                  // boční pilířky s pochodní
    K.box(G, s * 0.36 * k - (s > 0 ? 0 : 0.12 * k), s * 0.36 * k + (s > 0 ? 0.12 * k : 0), -0.3 * k, 0.3 * k, h, h + hd * 0.82, ZULA2);
    const sp = s * 0.36 * k + s * 0.13 * k;
    K.box(G, sp - 0.02, sp + 0.02, -0.06 * k, 0.06 * k, h + hd * 0.35, h + hd * 0.7, BRONZ);                // pochodeň
    K.box(G, sp - 0.03, sp + 0.03, -0.08 * k, 0.08 * k, h + hd * 0.7, h + hd * 0.8, BRONZ2);
  }
  h += hd;
  K.box(G, -0.46 * k, 0.46 * k, -0.46 * k, 0.46 * k, h, h + 0.1 * k, ZULA3); h += 0.1 * k;                  // profilovaná krycí deska
  K.box(G, -0.4 * k, 0.4 * k, -0.4 * k, 0.4 * k, h, h + 0.1 * k, ZULA2); h += 0.1 * k;
  // líc: bronzový reliéf (harfa, brk, kytice) a zlatý nápis pod ním
  const f = -0.36 * k;
  K.box(G, -0.2 * k, 0.2 * k, f - 0.04, f, h0 + hd * 0.6, h0 + hd * 0.92, BRONZ);
  K.box(G, -0.05 * k, 0.05 * k, f - 0.07, f - 0.04, h0 + hd * 0.64, h0 + hd * 0.9, BRONZ2);                // harfa
  for (const [u, hh] of [[0.24, 0.42], [0.2, 0.36], [0.24, 0.3], [0.16, 0.24]])
    K.box(G, -u * k, u * k, f - 0.03, f, h0 + hd * hh, h0 + hd * hh + 0.035 * k, ZLATO);                   // řádky nápisu

  // ---------- bronzová busta ----------
  const hb = h;
  K.box(G, -0.14 * k, 0.14 * k, -0.12 * k, 0.12 * k, hb, hb + 0.08 * k, BRONZ2);                             // nožka
  K.box(G, -0.3 * k, 0.3 * k, -0.15 * k, 0.14 * k, hb + 0.08 * k, hb + 0.32 * k, BRONZ);                    // hruď a ramena (kabát)
  K.box(G, -0.24 * k, 0.24 * k, -0.12 * k, 0.12 * k, hb + 0.32 * k, hb + 0.37 * k, BRONZ);
  K.tram(G, [-0.12 * k, -0.155 * k, hb + 0.32 * k], [0.02 * k, -0.155 * k, hb + 0.12 * k], 0.06 * k, 0.02 * k, BRONZ2);   // klopa
  K.valec(G, 0, -0.01 * k, 0.08 * k, hb + 0.32 * k, hb + 0.44 * k, 8, BRONZ);                              // krk
  K.rotace(G, 0, -0.03 * k, hb + 0.42 * k, [[0.05 * k, 0], [0.12 * k, 0.05 * k], [0.13 * k, 0.15 * k], [0.12 * k, 0.24 * k], [0.02, 0.29 * k]], 8, BRONZ, { buf: 'X' });   // hlava
  K.box(G, -0.025 * k, 0.025 * k, -0.18 * k, -0.14 * k, hb + 0.5 * k, hb + 0.57 * k, BRONZ);                // nos
  K.koule(G, 0, 0.04 * k, hb + 0.55 * k, 0.12 * k, BRONZ2);                                                  // vlasy (hříva vzadu)
}
