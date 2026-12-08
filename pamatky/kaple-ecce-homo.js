// Kaple Ecce homo (1897, dříve kaple sv. Vavřince), ulice I. P. Pavlova pod obchodní akademií, Karlovy Vary. Modelář: modelar-w.
// Drobná novoklasicistní kaplička bez oken, půdorys ~3,4 × 2,4 m (Wikipedie): okrově omítnutá, nárožní pilastry na soklu,
// architráv a římsa, ve vstupním průčelí obdélný portál s tmavými dveřmi a trojúhelníkový štít s reliéfem věnce,
// na vrcholu železný kříž, sedlová střecha z šedomodrého plechu, před vchodem tři kamenné stupně k chodníku.
// Stojí u chodníku na úpatí svahu (mulč s kládami) a průčelím hledí přes ulici k severovýchodu – mapa ji vidí zezadu
// (střecha, zadní štít, bok). Podle fotek z Commons 01–07 a ortofota ČÚZK (šedá plechová střecha u silnice).
// Bod z Wikidat ležel ~54 m severně u Bezručovy ulice; opraven v json podle ortofota a polohy fotky 01 (50.2311, 12.8734).
export default function (M, K) {
  const G = K.F.sub(0, 0, 2.398);                                    // −t = průčelí k SV (do ulice I. P. Pavlova)
  const ZED = '#ddcd94', PIL = '#e0d29e', SOKL = '#c3b27c', RIMSA = '#e5d9ac', STR = '#5e6773';
  const DVERE = '#4b4642', KAMEN = '#a39e94', RELIEF = '#c4b47c', ZELEZO = '#3a3b3e';

  K.stromyPryc(G, 0, 0, 2.4);                                        // obecný strom mapy nesmí stát v kapli
  const W = 1.62, D = 1.22;                                          // polovina šířky (s) a hloubky (t)
  const zf = K.vyskaF(G, 0, -D - 1.0);                               // chodník před kaplí
  const zmin = Math.min(zf, ...[[-W, -D], [W, -D], [W, D], [-W, D]].map(([s, t]) => K.vyskaF(G, s, t)));
  const z = Math.max(zf, K.vyskaF(G, 0, 0)) + 0.4;                   // podlaha (práh) nad chodníkem
  const HA = z + 2.75, HR = z + 3.15, HV = 0.95;                     // spodek architrávu, římsa (okap), výška štítu

  // ---------- hmota, sokl, pilastry ----------
  K.box(G, -W, W, -D, D, zmin - 0.5, HR, ZED);
  K.box(G, -W - 0.06, W + 0.06, -D - 0.06, D + 0.06, zmin - 0.5, z + 0.05, SOKL);
  for (const a of [-1, 1]) for (const b of [-1, 1]) {                // nárožní pilastry (vystupují 5 cm na obě strany rohu)
    const s0 = Math.min(a * (W - 0.4), a * (W + 0.05)), s1 = Math.max(a * (W - 0.4), a * (W + 0.05));
    const t0 = Math.min(b * (D - 0.36), b * (D + 0.05)), t1 = Math.max(b * (D - 0.36), b * (D + 0.05));
    K.box(G, s0, s1, t0, t1, z + 0.05, HA, PIL);
    K.box(G, s0 - 0.03, s1 + 0.03, t0 - 0.03, t1 + 0.03, z + 0.05, z + 0.28, RIMSA);   // patka
  }
  // architráv a hlavní římsa kolem dokola
  K.box(G, -W - 0.07, W + 0.07, -D - 0.07, D + 0.07, HA, HA + 0.22, RIMSA);
  K.box(G, -W - 0.14, W + 0.14, -D - 0.14, D + 0.14, HR - 0.14, HR, RIMSA);

  // ---------- portál s dveřmi (průčelí −t) ----------
  const A = [-W, -D - 0.05], B = [W, -D - 0.05];                    // zeď průčelí, vnějšek vpravo = −t
  K.box(G, -0.62, 0.62, -D - 0.1, -D, z, z + 2.35, PIL);             // šambrána
  K.box(G, -0.44, 0.44, -D - 0.12, -D - 0.09, z, z + 2.15, DVERE);   // dveře (dvoukřídlé, kované mřížky jen tónem)
  K.box(G, -0.36, -0.06, -D - 0.13, -D - 0.11, z + 1.25, z + 1.95, '#5b5752');
  K.box(G, 0.06, 0.36, -D - 0.13, -D - 0.11, z + 1.25, z + 1.95, '#5b5752');
  K.box(G, -0.7, 0.7, -D - 0.14, -D, z + 2.35, z + 2.5, RIMSA);      // nadpraží s římskou

  // ---------- štíty a střecha (hřeben napříč, ve směru t) ----------
  const hE = HR, top = hE + HV;
  K.profil(G, A, B, [[0, hE], [W * 2, hE], [W, top]], 0.1, ZED, { od: -0.05 });                                  // přední štít
  K.profil(G, [-W, D + 0.05], [W, D + 0.05], [[0, hE], [W * 2, hE], [W, top]], 0.1, ZED, { od: -0.1 });     // zadní štít
  K.profil(G, A, B, [[W - 0.55, hE + 0.12], [W + 0.55, hE + 0.12], [W + 0.4, hE + 0.42], [W, hE + 0.5], [W - 0.4, hE + 0.42]], 0.06, RELIEF, { od: 0.05 });   // reliéf věnce s ratolestmi
  K.lem(G, [-W - 0.14, -D - 0.14], [W + 0.14, -D - 0.14], [[0, hE - 0.02], [W + 0.14, top + 0.04], [W * 2 + 0.28, hE - 0.02]], RIMSA, 0.13, 0.22, -0.09);
  K.sedlo(G, -W, W, -D - 0.05, D + 0.05, hE, HV, STR, { osa: 't', presah: 0.16, stit: false, tasky: false });
  K.kriz(G, 0, -D - 0.08, top + 0.02, 0.75, ZELEZO);

  // ---------- stupně k chodníku ----------
  for (let i = 0; i < 3; i++) {
    const t1 = -D - 0.12 - i * 0.28, w = 0.95 + i * 0.12;
    K.box(G, -w, w, t1 - 0.3, t1, zmin - 0.4, z - i * 0.15, KAMEN);
  }
}
