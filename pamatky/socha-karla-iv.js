// Jubilejní sloup se sochou Karla IV. v sadech Jeana de Carro, Karlovy Vary (1858, sochař Josef Max). Modelář: modelar-g.
// Na vyvýšeném místě parku: dva žulové stupně, hranolový žulový podstavec s profilovanými deskami a nápisovou deskou,
// kovový kanelovaný sloup (~6 m) s korintskou hlavicí a na něm socha císaře s korunou, pláštěm, listinou a mečem.
// Sloup i socha jsou z litiny/zinkalu natřené grafitovou barvou (rekonstrukce 2004). Celkem ~11 m.
// Herní cíl („Najdi Karla IV.“): socha je zvětšená asi 1,3× a sloup o něco silnější, aby byl v pixelech čitelný.
// Podle fotek z Commons (01, 03–06, 08 celek; 02, 09 socha a hlavice; 10 deska) a ortofota (bod posunut ~3 m na jih na podstavec).
export default function (M, K) {
  const F = K.F, G = F.sub(0, 0, -Math.PI / 4);                    // G: líc (−t) k jihozápadu
  const ZULA = '#9b968c', ZULA2 = '#878279', ZULA3 = '#aaa59a', DLAZBA = '#a29c90';
  const KOV = '#55595c', KOV2 = '#4a4e51', KOV3 = '#62676a';

  // ---------- dlažba a stupně (terén ve svahu: spodek pod nejnižším rohem) ----------
  const rohy = [[-2, -2], [2, -2], [2, 2], [-2, 2]].map(([s, t]) => K.vyskaF(G, s, t));
  const zmin = Math.min(...rohy), z = (Math.max(...rohy) + zmin) / 2 + 0.1;
  K.stromyPryc(F, 0, 0, 4.5);
  const kd = F.kDivakovi;                                                    // průhled k divákovi mapy (od JZ) bez stromů
  for (const d of [5, 9, 13, 17, 21]) K.stromyPryc(F, kd[0] * d, kd[1] * d, 3.5);
  K.box(G, -2.0, 2.0, -2.0, 2.0, zmin - 0.6, z, DLAZBA);
  K.box(G, -1.6, 1.6, -1.6, 1.6, z, z + 0.2, ZULA2);
  K.box(G, -1.3, 1.3, -1.3, 1.3, z + 0.2, z + 0.4, ZULA);

  // ---------- podstavec ----------
  let h = z + 0.4;
  K.box(G, -1.0, 1.0, -1.0, 1.0, h, h + 0.22, ZULA3);                     // spodní profilovaná deska
  K.box(G, -0.85, 0.85, -0.85, 0.85, h + 0.22, h + 1.55, ZULA);            // dřík podstavce
  K.box(G, -0.45, 0.45, -0.89, -0.85, h + 0.6, h + 1.2, '#c8c2b4');        // nápisová deska (líc)
  K.box(G, -0.95, 0.95, -0.95, 0.95, h + 1.55, h + 1.7, ZULA3);            // horní deska
  K.box(G, -1.05, 1.05, -1.05, 1.05, h + 1.7, h + 1.82, ZULA2);
  h += 1.82;

  // ---------- sloup: patka, kanelovaný dřík, korintská hlavice ----------
  K.box(G, -0.6, 0.6, -0.6, 0.6, h, h + 0.22, KOV2);                      // plinta
  K.rotace(G, 0, 0, h + 0.22, [[0.56, 0], [0.56, 0.1], [0.47, 0.22], [0.5, 0.3], [0.43, 0.38]], 16, KOV, { buf: 'X' });   // patka s torusy
  const d0 = h + 0.6, d1 = h + 5.35;
  K.jehlan(G, 0, 0, 0.42, 0.36, d0, d1, 16, KOV, { buf: 'X' });
  for (let i = 0; i < 16; i += 2) {                                         // kanelury: tmavší proužky
    const a = (i + 0.5) / 16 * Math.PI * 2;
    K.tram(G, [Math.cos(a) * 0.415, Math.sin(a) * 0.415, d0 + 0.15], [Math.cos(a) * 0.355, Math.sin(a) * 0.355, d1 - 0.1], 0.09, 0.04, KOV2);
  }
  K.rotace(G, 0, 0, d1, [[0.4, 0], [0.4, 0.08], [0.42, 0.15], [0.5, 0.45], [0.62, 0.72]], 12, KOV3, { buf: 'X' });     // kalich hlavice
  for (let i = 0; i < 8; i++) {                                             // akantové listy / voluty
    const a = (i + 0.5) / 8 * Math.PI * 2;
    K.tram(G, [Math.cos(a) * 0.38, Math.sin(a) * 0.38, d1 + 0.1], [Math.cos(a) * 0.62, Math.sin(a) * 0.62, d1 + 0.62], 0.16, 0.08, KOV);
  }
  K.box(G, -0.7, 0.7, -0.7, 0.7, d1 + 0.72, d1 + 0.9, KOV2);                 // abakus
  h = d1 + 0.9;
  K.box(G, -0.48, 0.48, -0.48, 0.48, h, h + 0.12, KOV3);                    // plinta sochy

  // ---------- socha Karla IV. (~2,4 m, zvětšená) ----------
  const k = 2.4 / 1.8, B = h + 0.12;
  const P = (s, t, v) => [s * k, t * k, B + v * k];
  const T = (a, b, w, d, c = KOV) => K.tram(G, P(...a), P(...b), w * k, d * k, c);
  K.jehlan(G, 0, 0, 0.36 * k, 0.24 * k, B, B + 0.95 * k, 8, KOV, { buf: 'X', rot: Math.PI / 8 });   // řasený šat
  K.box(G, -0.3 * k, 0.3 * k, 0.04 * k, 0.2 * k, B + 0.05 * k, B + 1.42 * k, KOV2);                  // plášť vzadu
  K.box(G, -0.2 * k, 0.2 * k, -0.13 * k, 0.13 * k, B + 0.92 * k, B + 1.42 * k, KOV);                 // trup
  K.box(G, -0.27 * k, 0.27 * k, -0.12 * k, 0.16 * k, B + 1.32 * k, B + 1.46 * k, KOV3);             // ramena, plášť
  K.box(G, -0.04 * k, 0.04 * k, -0.15 * k, -0.12 * k, B + 1.36 * k, B + 1.42 * k, KOV3);            // spona u krku
  K.box(G, -0.1 * k, 0.1 * k, -0.1 * k, 0.1 * k, B + 1.46 * k, B + 1.72 * k, KOV3);                 // hlava
  K.box(G, -0.07 * k, 0.07 * k, -0.14 * k, -0.08 * k, B + 1.42 * k, B + 1.56 * k, KOV2);            // vous
  K.jehlan(G, 0, 0, 0.12 * k, 0.135 * k, B + 1.7 * k, B + 1.84 * k, 8, KOV3, { buf: 'X' });         // koruna
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; T([Math.cos(a) * 0.12, Math.sin(a) * 0.12, 1.83], [Math.cos(a) * 0.12, Math.sin(a) * 0.12, 1.92], 0.04, 0.04, KOV3); }
  T([0, 0, 1.84], [0, 0, 1.97], 0.035, 0.035, KOV3);                                                // křížek
  T([0.24, 0, 1.4], [0.27, -0.12, 1.1], 0.1, 0.1);                         // pravá paže
  T([0.27, -0.12, 1.1], [0.12, -0.24, 1.15], 0.09, 0.09);                  // předloktí k hrudi
  T([0.18, -0.28, 0.95], [0.12, -0.24, 1.35], 0.07, 0.07, KOV3);           // stočená listina
  T([-0.24, 0, 1.4], [-0.26, -0.08, 1.02], 0.1, 0.1);                      // levá paže k jílci
  T([-0.2, -0.16, 1.05], [-0.14, -0.22, 0.12], 0.05, 0.03, KOV2);          // meč u boku
  T([-0.3, -0.15, 1.03], [-0.1, -0.17, 1.07], 0.04, 0.04, KOV2);           // záštita
}
