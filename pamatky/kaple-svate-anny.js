// Kaple sv. Anny (Schwarzova kaple), výklenková kaple ve svahu nad ulicí Petra Velikého, Karlovy Vary. Modelář: modelar-v.
// Podle fotek z Commons (01, 03, 08 průčelí, 05 od ulice, 09 bok a střecha): drobná zděná kaplička ~2 × 1,7 m, žlutá omítka,
// bílé nárožní pilastry, sokl a římsa, segmentový štít s bílým rámem, na rozích štítu kamenné vázy, nahoře kříž; plechová
// sedlová stříška; v průčelí půlkruhový výklenek s kovanou mříží (socha sv. Anny uvnitř). Líc míří ke spodní cestě/ulici (SSZ).
// Bod z Wikidat ponechán: leží 4–9 m nad ulicí ve svahu pod korunami stromů (na ortofotu kaple vidět není, laser 20 m = stromy).
export default function (M, K) {
  const a = -2.656;                                                   // líc (−t) míří na SSZ k ulici
  const G = K.F.sub(0, 0, a), z = K.vyskaF(G, 0, 0);
  const ZLUTA = '#d9b75c', BILA = '#ece8de', SOKL = '#c9c3b5', PLECH = '#7d8389', TMAVA = '#2b2a28', KAMEN = '#b9b2a2';
  const w = 2.1, d = 1.7, H = 3.2, A = [-w / 2, -d / 2], B = [w / 2, -d / 2];
  K.box(G, -w / 2 - 0.08, w / 2 + 0.08, -d / 2 - 0.08, d / 2 + 0.08, z - 1.0, z + 0.35, SOKL);
  K.box(G, -w / 2, w / 2, -d / 2, d / 2, z + 0.35, z + H, ZLUTA);
  for (const s of [-w / 2 + 0.17, w / 2 - 0.17]) for (const t of [-d / 2, d / 2]) K.box(G, s - 0.2, s + 0.2, t - 0.06, t + 0.06, z + 0.35, z + H, BILA);   // nárožní pilastry
  K.box(G, -w / 2 - 0.12, w / 2 + 0.12, -d / 2 - 0.12, d / 2 + 0.12, z + H, z + H + 0.22, BILA);                                               // římsa
  // výklenek s mříží
  K.dvere(G, A, B, w / 2, 1.0, z + 2.0, { h0: z + 0.45, oblouk: 'pul', barva: TMAVA, ram: BILA, ramS: 0.12 });
  // segmentový štít nad průčelím (žluté pole v bílém rámu) a plechová stříška
  K.stit(G, [-w / 2 - 0.1, -d / 2 - 0.05], [w / 2 + 0.1, -d / 2 - 0.05], z + H + 0.22, 0.85, ZLUTA, 'pul', { tl: 0.18, od: -0.1, lem: BILA });
  K.sedlo(G, -w / 2, w / 2, -d / 2 + 0.05, d / 2, z + H + 0.22, 0.75, PLECH, { osa: 't', presah: 0.12, stit: BILA, tasky: false });
  // vázy na rozích štítu a kříž
  for (const s of [-w / 2 + 0.1, w / 2 - 0.1]) {
    K.box(G, s - 0.12, s + 0.12, -d / 2 - 0.1, -d / 2 + 0.14, z + H + 0.22, z + H + 0.4, KAMEN);
    K.koule(G, s, -d / 2 + 0.02, z + H + 0.4, 0.14, KAMEN);
  }
  K.box(G, -0.14, 0.14, -d / 2 - 0.08, -d / 2 + 0.2, z + H + 1.0, z + H + 1.25, KAMEN);
  K.kriz(G, 0, -d / 2 + 0.06, z + H + 1.25, 0.75, '#3a3b3e');
}
