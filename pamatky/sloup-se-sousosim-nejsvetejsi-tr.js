// Sloup (sousoší) Nejsvětější Trojice na Tržišti, Karlovy Vary (1716). Modelář: modelar-a.
// Barokní morový sloup bez dříku: na vyvýšené terase (kvádrová zeď z šedé žuly, litinové zábradlí, schody k ulici)
// stojí žulový podstavec s nápisem a římsou, na ní čtyři sochy světců, nad ním užší podstavec s volutami a zlatou
// šesticípou hvězdou (medailon) na každé straně, andílci na římse, velká koule obtočená oblaky a nahoře sousoší
// Trojice (Otec a Syn na oblacích) se zlatou glorií s trojúhelníkem. Výška ~10 m nad terasou.
// Podle fotek z Commons (01, 07, 10) a ortofota; bod opraven na ortofotu (Wikidata ~14 m vedle, na kruhovém objektu).
// Rámec K.F: s = východ, t = sever; sloup natočen lícem k jihozápadu (k divákovi mapy).
export default function (M, K) {
  const F = K.F, G = F.sub(0, 0, -Math.PI / 4);
  const ZULA = '#8f8a82', ZULA2 = '#7c776f', ZULA3 = '#a29d93', SOCHY = '#7d776b', OBLAKY = '#857f73';
  const ZLATO = '#d0aa4a', ZELEZO = '#3a3b3e', ZED = '#8a8a88', SPARA = '#76777a';

  // ---------- terasa: pětiboká, s ostrým nárožím k jihu (podle ortofota), kvádrová zeď a zábradlí ----------
  const T = [[-3.1, 3.5], [-3.1, -1.2], [0, -3.3], [2.9, -1.2], [2.9, 3.5]];
  const zt = T.map(([s, t]) => K.vyskaF(F, s, t)), zmin = Math.min(...zt), z = Math.max(...zt, K.vyskaF(F, 0, 0)) + 0.5;
  K.stromyPryc(F, 0, 0, 3.4);
  K.hranol(F, T, zmin - 0.8, z, ZED, { vicko: '#b9b3a6' });
  for (let i = 0; i < T.length; i++) K.pasy(F, T[i], T[(i + 1) % T.length], zmin - 0.8, z - 0.15, 0.45, SPARA);
  K.rimsa(F, T, z - 0.15, 0.15, 0.08, ZULA3);
  for (let i = 1; i < T.length; i++) K.balustrada(F, T[i], T[(i + 1) % T.length], z, 0.85, ZELEZO, { krok: 0.25, sokl: false });
  K.balustrada(F, [-3.1, 3.5], [-3.1, 1.6], z, 0.85, ZELEZO, { krok: 0.25, sokl: false });
  K.schody(F.sub(-3.1, 0.25, Math.PI), -1.3, 0, -1.3, 1.3, z - 0.6, z, 3, ZULA3);        // schody od ulice (na západ)

  // ---------- spodní podstavec ----------
  K.box(G, -1.45, 1.45, -1.45, 1.45, z, z + 0.3, ZULA2);
  K.jehlan(G, 0, 0, 1.25 * Math.SQRT2, 1.12 * Math.SQRT2, z + 0.3, z + 2.2, 4, ZULA, { buf: 'X' });
  K.box(G, -0.7, 0.7, -1.2, -1.15, z + 0.8, z + 1.5, ZULA2);                                 // nápisová deska
  K.box(G, -1.5, 1.5, -1.5, 1.5, z + 2.2, z + 2.5, ZULA3);                                    // římsa
  for (const [s, t] of [[-1.1, -1.1], [1.1, -1.1], [1.1, 1.1], [-1.1, 1.1]]) K.socha(G, s, t, z + 2.5, 1.65, SOCHY, { a: 0, ruka: true });

  // ---------- horní podstavec s volutami a zlatou hvězdou ----------
  const h1 = z + 2.5;
  K.box(G, -0.85, 0.85, -0.85, 0.85, h1, h1 + 0.25, ZULA2);
  K.box(G, -0.72, 0.72, -0.72, 0.72, h1 + 0.25, h1 + 2.2, ZULA);
  for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) K.box(G, s * 0.72 - 0.14, s * 0.72 + 0.14, t * 0.72 - 0.14, t * 0.72 + 0.14, h1 + 1.75, h1 + 2.1, ZULA3);   // voluty
  const P4 = [[-0.72, -0.72], [0.72, -0.72], [0.72, 0.72], [-0.72, 0.72]];
  for (let i = 0; i < 4; i++) {                                                               // kartuše s hvězdou
    const A = P4[i], B = P4[(i + 1) % 4];
    K.okna(G, A, B, { pocet: 1, sirka: 0.8, rady: [[h1 + 0.75, h1 + 1.6]], sklo: '#6f695e', ram: null, parapet: false, sviti: 0, od: 0.03 });
    K.okna(G, A, B, { pocet: 1, sirka: 0.42, rady: [[h1 + 0.98, h1 + 1.38]], sklo: ZLATO, ram: null, parapet: false, sviti: 0, od: 0.07 });
  }
  K.box(G, -0.95, 0.95, -0.95, 0.95, h1 + 2.2, h1 + 2.45, ZULA3);
  K.box(G, -0.7, 0.7, -0.7, 0.7, h1 + 2.45, h1 + 2.65, ZULA2);
  for (const s of [-0.75, 0.75]) K.socha(G, s, -0.75, h1 + 2.45, 0.75, SOCHY, { a: 0 });    // andílci

  // ---------- koule, oblaka, sousoší Trojice a glorie ----------
  const h2 = h1 + 2.65;
  K.koule(G, 0, 0, h2, 0.72, ZULA2);
  for (const [s, t, h, r] of [[-0.45, -0.25, 1.25, 0.42], [0.45, -0.2, 1.35, 0.4], [0.0, 0.35, 1.3, 0.45], [-0.25, 0.1, 1.75, 0.38], [0.3, 0.15, 1.8, 0.36], [0.55, -0.4, 0.95, 0.3]])
    K.koule(G, s, t, h2 + h, r, OBLAKY);
  K.socha(G, -0.32, 0, h2 + 2.25, 1.35, SOCHY, { a: 0, ruka: true });                       // Bůh Otec
  K.socha(G, 0.36, 0.05, h2 + 2.2, 1.35, SOCHY, { a: 0, ruka: true });                       // Kristus
  const gc = h2 + 4.05;                                                                       // glorie: trojúhelník a paprsky
  K.profil(G, [-0.45, 0.1], [0.45, 0.1], [[0, gc - 0.4], [0.9, gc - 0.4], [0.45, gc + 0.38]], 0.06, ZLATO);
  for (let i = 0; i < 12; i++) {
    const a = Math.PI * 2 * i / 12 + 0.13, r0 = 0.5, r1 = i % 2 ? 1.0 : 1.3;
    K.tram(G, [Math.cos(a) * r0, 0.12, gc + Math.sin(a) * r0], [Math.cos(a) * r1, 0.12, gc + Math.sin(a) * r1], 0.09, 0.04, ZLATO);
  }
}
