// Památník Friedricha Schillera u Goethovy stezky, Karlovy Vary (1909, arch. Friedrich Ohmann, reliéf Max Hiller). Modelář: modelar-g.
// Kruhový pískovcový tempietto (monopteros): nízký kruhový podium-sokl, osm toskánských sloupů s kovanou mříží mezi nimi,
// prstencové kladí s nápisem SCHILLER (jen tmavší pás), uvnitř vzadu stéla s bílým mramorovým reliéfem básníkova profilu.
// Vpředu nízké schody. Stojí v hustém lese ve svahu nad údolím Teplé: herní cíl → odebrány obecné stromy mapy kolem
// a v úzkém průseku k divákovi (k JZ, do ~46 m; od JZ průsek není vidět, z jiných stran ano).
// Podle fotek z Commons (01, 02, 06–08 celek; 04, 05 stéla s reliéfem; 03 pilíř s maskaronem u lavice) a Wikipedie.
// Ortofoto polohu neověří (koruny stromů), bod je z Wikidat; natočení (líc k JZ) je odhad.
export default function (M, K) {
  const G = K.F.sub(0, 0, -Math.PI / 4);                                      // −t = líc k JZ
  const PIS = '#b3a68a', PIS2 = '#9c9077', PIS3 = '#c2b699', MRAMOR = '#e6e3da', MRIZ = '#33383a';

  const R = 2.6, n = 8;
  const zz = [];
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; zz.push(K.vyskaF(G, Math.cos(a) * (R + 1.2), Math.sin(a) * (R + 1.2))); }
  const zmin = Math.min(...zz), z = zmin + 0.1;
  K.stromyPryc(G, 0, 0, 8.5);
  const kd = K.F.kDivakovi;
  for (let d = 10; d <= 46; d += 4) K.stromyPryc(K.F, kd[0] * d, kd[1] * d, 5.5);

  // ---------- schody vpředu ----------
  const S = G.sub(0, 0, Math.PI / 2);                                         // s' = t
  K.schody(S, -R - 1.3, -R + 0.1, -1.3, 1.3, z - 0.3, z + 1.0, 4, PIS2);

  // ---------- kruhové podium ----------
  K.jehlan(G, 0, 0, R + 0.45, R + 0.45, zmin - 0.6, z + 0.9, 16, PIS2, { buf: 'X', vicko: false });
  K.jehlan(G, 0, 0, R + 0.55, R + 0.55, z + 0.88, z + 1.0, 16, PIS3, { buf: 'X', vicko: PIS3 });
  const h = z + 1.0;

  // ---------- sloupy, mříže, kladí ----------
  const H = 2.7, sl = [];
  for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * Math.PI * 2; sl.push([Math.cos(a) * R, Math.sin(a) * R]); }
  for (const [s, t] of sl) {
    K.box(G.sub(s, t), -0.3, 0.3, -0.3, 0.3, h, h + 0.22, PIS3);
    K.jehlan(G, s, t, 0.24, 0.2, h + 0.22, h + H - 0.25, 10, PIS, { buf: 'X' });
    K.rotace(G, s, t, h + H - 0.25, [[0.21, 0], [0.3, 0.12], [0.3, 0.25]], 10, PIS3, { buf: 'X' });
  }
  for (let i = 0; i < n; i++) {                                               // mříž mezi sloupy (kromě vstupu vpředu)
    const A = sl[i], B = sl[(i + 1) % n], am = ((i + 1) / n) * Math.PI * 2;
    if (Math.abs(Math.sin(am) + 1) < 0.2) continue;                         // vstup v ose (−t)
    K.balustrada(G, A, B, h, 0.95, MRIZ, { krok: 0.18, sokl: false });
  }
  K.jehlan(G, 0, 0, R + 0.42, R + 0.42, h + H, h + H + 0.45, 16, PIS, { buf: 'X', vicko: false });           // architráv + vlys
  K.jehlan(G, 0, 0, R + 0.43, R + 0.43, h + H + 0.15, h + H + 0.35, 16, PIS2, { buf: 'X', vicko: false });   // pás nápisu
  K.jehlan(G, 0, 0, R + 0.55, R + 0.55, h + H + 0.45, h + H + 0.65, 16, PIS3, { buf: 'X', vicko: false });   // římsa
  K.jehlan(G, 0, 0, R - 0.45, R - 0.45, h + H, h + H + 0.65, 16, PIS2, { buf: 'X', vicko: false });          // vnitřní líc prstence
  const P = [];
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; P.push([Math.cos(a) * (R + 0.55), Math.sin(a) * (R + 0.55)]); }
  for (let i = 0; i < 16; i++) {                                              // horní plocha prstence (mezikruží)
    const a0 = i / 16 * Math.PI * 2, a1 = (i + 1) / 16 * Math.PI * 2, ro = R + 0.55, ri = R - 0.45, hh = h + H + 0.65;
    K.quad('X', G, [Math.cos(a0) * ri, Math.sin(a0) * ri, hh], [Math.cos(a0) * ro, Math.sin(a0) * ro, hh], [Math.cos(a1) * ro, Math.sin(a1) * ro, hh], [Math.cos(a1) * ri, Math.sin(a1) * ri, hh], PIS3, [0, 1, 1, 0]);
  }

  // ---------- stéla s mramorovým reliéfem uvnitř vzadu ----------
  K.box(G, -0.8, 0.8, 1.2, 1.7, h, h + 1.9, PIS);
  K.profil(G, [-0.8, 1.2], [0.8, 1.2], [[0, 1.9], [1.6, 1.9], [1.3, 2.2], [0.8, 2.35], [0.3, 2.2]].map(([u, v]) => [u, h + v]), 0.5, PIS, { od: -0.5 });
  K.okna(G, [-0.8, 1.2], [0.8, 1.2], { pocet: 1, sirka: 0.95, rady: [[h + 0.5, h + 1.85]], oblouk: 'pul', sklo: MRAMOR, ram: null, parapet: false, sviti: 0, od: 0.03 });
}
