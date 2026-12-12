// Boží muka v Horách, na okraji lesíka u cesty. Modelář: modelar-27a.
// Bílý omítnutý hranolový pilíř s modrým soklovým pásem, nahoře širší skříňka s modrým výklenkem (obraz Panny Marie
// s kytkami), nad ní sedlová stříška z hnědého plechu a malý křížek ve štítu. Podle fotky z Commons 01 (jediná).
// Zvětšeno ~1,3× kvůli čitelnosti (skutečně ~2,5 m, model 3,3 m). Líc k jihozápadu (k divákovi mapy), skutečná orientace
// nejspíš k cestě (na východ) – na ortofotu pod korunami neověřitelné. Bod posunut o 1,2 m na západ z cesty k okraji lesa.
export default function (M, K) {
  const k = 1.3, G = K.F.sub(-1.2, 0, -Math.PI / 4), z = K.vyskaF(G, 0, 0);
  const BILA = '#ece9e1', MODRA = '#5a86b8', MODRA2 = '#3f5f8a', STR = '#8a5a3c', NIKA = '#7a98c4';
  K.stromyPryc(G, 0, 0, 1.6);
  const w = 0.42 * k, hp = 1.75 * k;                                     // pilíř
  K.box(G, -w / 2, w / 2, -w / 2, w / 2, z - 0.5, z + 0.2 * k, MODRA);
  K.box(G, -w / 2, w / 2, -w / 2, w / 2, z + 0.2 * k, z + hp, BILA);
  const sw = 0.78 * k, sd = 0.62 * k, h0 = z + hp, h1 = h0 + 0.68 * k; // skříňka s výklenkem
  K.box(G, -sw / 2, sw / 2, -sd / 2, sd / 2, h0, h1, BILA);
  K.box(G, -sw / 2 - 0.04, sw / 2 + 0.04, -sd / 2 - 0.04, sd / 2 + 0.04, h0 - 0.06, h0 + 0.02, K.sv(BILA, 0.9));
  K.okna(G, [-sw / 2, -sd / 2], [sw / 2, -sd / 2], { pocet: 1, sirka: 0.42 * k, rady: [[h0 + 0.08 * k, h1 - 0.3 * k]], oblouk: 'pul', sklo: NIKA, ram: MODRA2, ramS: 0.05, parapet: false, sviti: 0, od: 0.02 });
  K.box(G, -0.1, 0.1, -sd / 2 - 0.05, -sd / 2, h0 + 0.12 * k, h0 + 0.24 * k, '#c4553f');   // kytice
  K.sedlo(G, -sw / 2, sw / 2, -sd / 2, sd / 2, h1, 0.38 * k, STR, { osa: 't', presah: 0.1, stit: BILA, tasky: false });
  K.kriz(G, 0, -sd / 2 - 0.03, h1 + 0.02, 0.28 * k, '#5a4030');
}
