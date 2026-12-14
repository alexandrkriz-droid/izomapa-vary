// Jeskynní vyhlídka u Hor nad Ohří: tmavý dřevěný kříž s kovovým štítkem na žulové skalce nad údolím Ohře. Modelář: modelar-c.
// Podle fotek z Commons (01–03, 07: štíhlý tmavě hnědý kříž ~3 m s kovovým štítkem a objímkami na křížení, kovová
// patka na plochém žulovém balvanu; 04–06: oblé žulové bloky vyhlídky, borovice) a ortofota (světlá skalka táhnoucí se
// od bodu ~20 m k jihu po svahu). Bod = OSM wayside_cross, sedí na vrcholu skalky. Terén mapy skalku nemá: skalka je
// z nakupených balvanů. Skalka ZÁMĚRNĚ ZVĚTŠENÁ 1,5×, kříž 1,8× kvůli čitelnosti; stromy kolem a v pruhu k divákovi (JZ) pryč.
// Rámec K.F: s = východ, t = sever (počátek v bodě kříže).
export default function (M, K) {
  const F = K.F, k = 1.5;
  const ZULA = ['#a69f92', '#988f82', '#b3ab9c', '#8c8478'], MOS = '#6f7457', DREVO = '#3d3027', KOV = '#c9c9c4', PATKA = '#4a4a4c';
  const rnd = (a, b) => K.hash(a * 1.91 + 0.3, b * 1.37 - 0.7);

  // ---------- stromy: kolem skalky a pruh k divákovi (JZ) ----------
  K.stromyPryc(F, 0, 0, 7);
  K.stromyPryc(F, -1, -9, 7);
  K.stromyPryc(F, 0, -17, 5);
  const jz = [-Math.SQRT1_2, -Math.SQRT1_2];
  for (const t0 of [0, -12, -22]) for (let d = 4; d <= 36; d += 4) K.stromyPryc(F, jz[0] * d, t0 + jz[1] * d, d <= 16 ? 6 : 4.5);
  K.stromyPryc(F, 0, -26, 5);

  // ---------- skalka: nakupené oblé žulové balvany, vrchol v bodě kříže, jazyk skal k jihu ----------
  const z0 = K.vyskaF(F, 0, 0), HV = 3.2 * k;                    // vrchol skalky nad terénem v bodě
  const BAL = [                                                   // [s, t, poloměr, výška vrchu nad z0 (bez k), …]
    [0, 0, 2.3, 1.0], [-2.2, 1.0, 1.6, 0.75], [2.0, 0.6, 1.7, 0.8], [0.8, 2.2, 1.4, 0.6], [-1.0, -2.2, 1.9, 0.85],
    [1.6, -2.6, 1.5, 0.7], [-0.6, -5.0, 2.0, 0.7], [1.8, -6.0, 1.6, 0.55], [-2.4, -6.5, 1.5, 0.5], [0.4, -8.6, 1.9, 0.55],
    [-1.6, -10.4, 1.6, 0.42], [1.2, -11.8, 1.7, 0.42], [-0.4, -14.2, 1.8, 0.33], [1.6, -16.0, 1.4, 0.28], [-1.4, -17.4, 1.5, 0.25],
  ];
  for (const [s0, t0, r0, hh] of BAL) {
    const s = s0 * k, t = t0 * k, r = r0 * k, zt = K.vyskaF(F, s, t), top = Math.max(zt + 1.2, Math.min(z0 + HV * hh, zt + 2.2 + 2.6 * hh));
    const n = 7, col = ZULA[Math.floor(rnd(s, t) * ZULA.length) % ZULA.length], rot = rnd(t, s) * 2;
    const hl = top - zt + 0.8;                                    // od pod terénu po vršek
    // oblý balvan: dolní svislá část, nahoře zaoblená čepice
    K.jehlan(F, s, t, r, r * 1.04, zt - 0.8, zt - 0.8 + hl * 0.55, n, K.sv(col, 0.92), { buf: 'X', rot });
    K.jehlan(F, s, t, r * 1.04, r * 0.8, zt - 0.8 + hl * 0.55, zt - 0.8 + hl * 0.85, n, col, { buf: 'X', rot });
    K.jehlan(F, s, t, r * 0.8, r * 0.35, zt - 0.8 + hl * 0.85, top, n, K.sv(col, 1.06), { buf: 'X', rot, vicko: rnd(s, 5) > 0.7 ? MOS : true });
  }
  // borovice na skalce (foto 05, 07)
  K.strom(F, -3.2 * k, -3.5 * k, 7, true);
  K.strom(F, 2.6 * k, -9.5 * k, 6, true);

  // ---------- kříž: tmavé dřevo, kovová objímka a štítek na křížení, kovová patka; líc k údolí a k divákovi ----------
  const hz = z0 + HV - 0.15;                                      // povrch vrcholového balvanu
  const G = F.sub(0, 0, -Math.PI / 4);
  const kk = 1.8, tl = 0.14 * kk, v = 3.0 * kk, hb = hz + v * 0.72, ra = 0.7 * kk;
  K.box(G, -tl * 1.3, tl * 1.3, -tl * 1.3, tl * 1.3, hz - 0.2, hz + 0.35 * kk, PATKA);                  // kovová patka
  K.box(G, -tl / 2, tl / 2, -tl / 2, tl / 2, hz, hz + v, DREVO);                                     // svislé rameno
  K.box(G, -ra, ra, -tl / 2, tl / 2, hb - tl / 2, hb + tl / 2, DREVO);                               // příčné rameno
  K.box(G, -0.17 * kk, 0.17 * kk, -tl / 2 - 0.04, -tl / 2, hb - 0.17 * kk, hb + 0.17 * kk, KOV);          // štítek na křížení
  K.box(G, -0.17 * kk, 0.17 * kk, tl / 2, tl / 2 + 0.04, hb - 0.17 * kk, hb + 0.17 * kk, KOV);
  for (const u of [-ra + 0.1, ra - 0.1]) K.box(G, u - 0.06, u + 0.06, -tl / 2 - 0.02, tl / 2 + 0.02, hb - tl / 2 - 0.02, hb + tl / 2 + 0.02, KOV);   // objímky
}
