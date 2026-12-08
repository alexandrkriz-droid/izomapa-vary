// Busta cara Petra Velikého na Petrově výšině, Karlovy Vary (pískovec, T. Seidan 1877, kopie 1909, obnova 2011). Modelář: modelar-h.
// Skalní blok (~2,5 m) u cesty pod vyhlídkou, na líci tři pamětní desky z černého mramoru se zlaceným písmem (velká
// uprostřed, dvě menší po stranách), na vrcholu nízký volutový sokl se zlaceným „ПЕТРЪ I“ a tmavě patinovaná pískovcová
// busta v nadživotní velikosti (bohatě kadeřavé vlasy, drapérie pláště přes ramena). Schody a zábradlí vyhlídky nad
// blokem vynechány (terén mapy skálu vyhlídky nemá, visely by ve vzduchu).
// Herní cíl („Najdi cara Petra“): CELÝ POMNÍK JE ZÁMĚRNĚ ZVĚTŠENÝ 1,4×; stromy mapy kolem a směrem k divákovi (JZ)
// jsou odebrané. Líc míří k cestě (ZJZ), jako ve skutečnosti.
// Podle fotek z Commons (01, 04–08, 10) a ortofota; bod posunut ~3 m k cestě (k informační tabuli z dat mapy).
// Rámec K.F: s = východ, t = sever.
export default function (M, K) {
  const F = K.F, k = 1.4;
  const G = F.sub(0, 0, -1.15);                                 // −t rámce G = líc, míří na ZJZ (kolmo k cestě)
  const SKALA = '#8a8377', SKALA2 = '#776f64', SKALA3 = '#9c9488', MOS = '#5f6b4c';
  const DESKA = '#26262a', ZLATO = '#c9a64e', BUSTA = '#6b665c', BUSTA2 = '#59544b';
  const z = Math.min(K.vyskaF(G, 0, 0), K.vyskaF(G, 0, -1.8 * k));

  K.stromyPryc(F, 0, 0, 5.5);
  for (let d = 4; d <= 36; d += 4) K.stromyPryc(F, -d * Math.SQRT1_2, -d * Math.SQRT1_2, d < 16 ? 5.5 : 4.5);

  // ---------- skalní blok (nepravidelný, lehce ustupující nahoru) ----------
  const W = 1.7 * k, D = 1.35 * k, H = 2.5 * k;
  const blok = [[-W, -D], [-W * 0.35, -D * 1.08], [W * 0.4, -D * 1.05], [W, -D * 0.8], [W * 1.05, D * 0.5], [W * 0.4, D], [-W * 0.6, D * 0.95], [-W * 1.05, D * 0.3]];
  const vrstvy = [[0, 0.55, 1.0, SKALA2], [0.55, 0.8, 0.94, SKALA], [0.8, 1.0, 0.82, SKALA3]];
  for (const [a, b, sk, col] of vrstvy) K.hranol(G, blok.map(([s, t]) => [s * sk, t * sk + (1 - sk) * D * 0.3]), a ? z + H * a : z - 1.2, z + H * b, col, { vicko: b === 1 ? SKALA3 : false });
  for (const [s, t, h, r] of [[-W * 0.9, -D * 0.2, 0.9, 0.7], [W * 0.95, 0.2, 1.4, 0.8], [0.3 * k, D * 0.9, 2.0, 0.9]])
    K.jehlan(G, s, t, r * k, r * k * 0.6, z - 0.4, z + h * k, 5, SKALA2, { buf: 'X', rot: s, vicko: MOS });   // balvany po stranách
  // pamětní desky na líci (čelo bloku v t ≈ −D)
  const fr = -D * 1.08 - 0.06;
  K.box(G, -0.45 * k, 0.45 * k, fr - 0.05, fr + 0.15, z + 0.55 * k, z + 2.05 * k, DESKA);                  // velká deska
  for (let i = 0; i < 6; i++) K.box(G, -0.33 * k, 0.33 * k, fr - 0.07, fr - 0.05, z + (1.75 - i * 0.2) * k, z + (1.79 - i * 0.2) * k, ZLATO);
  K.box(G, -0.1 * k, 0.1 * k, fr - 0.08, fr - 0.05, z + 1.88 * k, z + 1.98 * k, ZLATO);                    // orlice / znak
  const Gl = G.sub(-1.25 * k, -D * 0.95, -0.25), Gp = G.sub(1.3 * k, -D * 0.9, 0.3);                   // postranní desky na šikmých plochách
  for (const Gx of [Gl, Gp]) {
    K.box(Gx, -0.32 * k, 0.32 * k, -0.12, 0.1, z + 0.5 * k, z + 1.5 * k, DESKA);
    for (let i = 0; i < 4; i++) K.box(Gx, -0.24 * k, 0.24 * k, -0.14, -0.12, z + (1.3 - i * 0.2) * k, z + (1.33 - i * 0.2) * k, ZLATO);
  }

  // ---------- volutový sokl a busta ----------
  let h = z + H;
  K.box(G, -0.5 * k, 0.5 * k, -0.42 * k, 0.38 * k, h - 0.1, h + 0.12 * k, BUSTA2);
  K.box(G, -0.4 * k, 0.4 * k, -0.34 * k, 0.3 * k, h + 0.12 * k, h + 0.42 * k, BUSTA);
  for (const s of [-1, 1]) K.tram(G, [s * 0.42 * k, -0.36 * k, h + 0.15 * k], [s * 0.42 * k, -0.36 * k, h + 0.4 * k], 0.12 * k, 0.1 * k, BUSTA2);   // voluty
  K.box(G, -0.26 * k, 0.26 * k, -0.36 * k, -0.34 * k, h + 0.22 * k, h + 0.3 * k, ZLATO);                  // ПЕТРЪ I
  K.box(G, -0.46 * k, 0.46 * k, -0.38 * k, 0.34 * k, h + 0.42 * k, h + 0.5 * k, BUSTA2);
  h += 0.5 * k;
  K.box(G, -0.42 * k, 0.42 * k, -0.2 * k, 0.2 * k, h, h + 0.2 * k, BUSTA);                                   // spodek hrudi
  K.box(G, -0.48 * k, 0.48 * k, -0.24 * k, 0.22 * k, h + 0.2 * k, h + 0.5 * k, BUSTA);                     // ramena s pláštěm
  K.tram(G, [-0.46 * k, -0.25 * k, h + 0.48 * k], [0.25 * k, -0.25 * k, h + 0.05 * k], 0.16 * k, 0.05 * k, BUSTA2);   // drapérie
  K.valec(G, 0, -0.02 * k, 0.1 * k, h + 0.48 * k, h + 0.62 * k, 8, BUSTA);                                // krk
  K.rotace(G, 0, -0.05 * k, h + 0.58 * k, [[0.07 * k, 0], [0.14 * k, 0.07 * k], [0.15 * k, 0.2 * k], [0.13 * k, 0.31 * k], [0.02, 0.36 * k]], 8, BUSTA, { buf: 'X' });   // hlava
  K.box(G, -0.03 * k, 0.03 * k, -0.23 * k, -0.18 * k, h + 0.68 * k, h + 0.76 * k, BUSTA);                // nos
  for (const [s, t, hh, r] of [[-0.17, 0.02, 0.62, 0.1], [0.17, 0.02, 0.62, 0.1], [-0.18, 0.04, 0.48, 0.09], [0.18, 0.04, 0.48, 0.09], [0, 0.07, 0.8, 0.13], [0, 0.12, 0.6, 0.12]])
    K.koule(G, s * k, t * k, h + hh * k, r * k, BUSTA2);                                                     // kadeřavá paruka až na ramena
}
