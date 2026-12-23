// Tržiště 28, dům Tři prsteny: úzký řadový dům mezi Černým orlem (S) a secesním domem Zawojski (J), zadní strana k Teplé.
// Šedohnědá (taupe) hladká omítka se světlejšími šambránami, přízemí s oranžovohnědým dřevěným portálem obchodu a vchodem,
// nad ním nápisový pás s kovanými panely, ve 2. patře dlouhý balkon na konzolách a obloukově zakončená okna, 3. a 4. patro
// s prostými okny (ve 4. patře balkonek v levé dvojici os), hlavní římsa ~17,6 m, nad ní ustoupené podkrovní patro s tmavou
// okapovou římsou a nízkou černou střechou se světlíkem (ortofoto). Čtyři osy po dvojicích.
// Podle fotek z Commons (01 celé průčelí šikmo vedle Zawojski, 02, 03 vedle Černého orla, 04 zadní strana z dálky), ortofota
// a výšek sousedních modelů (Zawojski římsa 19,5 m, Černý orel okap 11 m); laser dům skoro nezachytil (4 body, max 21,3 m).
// Rámec G: s podél ulice od SZ rohu (Černý orel) k JZ rohu (Zawojski), t dovnitř bloku k řece, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1551.43, 1042.41), ANG = Math.atan2(1035.17 - 1042.41, 1548.88 - 1551.43);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(6.5)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);

  const ZED = '#cdbfab', SVETLA = '#e2d9cb', SOKL = '#7d756c', SKLO = '#3b4552', SKLO2 = '#2c343e', PORTAL = '#94512f';
  const ZAB = '#4a3a30', CERNA = '#333538', STRECHA = '#3d4044', SVETLIK = '#9aa3a6', DVERE = '#6a3a22';
  const EP = 4.4, E = 17.6, A1 = 20.5;                              // parter, hlavní římsa, podkroví

  const P = K.ccw(K.doRamu(G, M.budovy[0].p));
  const [SZ, JZ, JV, SV] = K.doRamu(G, [w(1551.43, 1042.41), w(1548.88, 1035.17), w(1562.47, 1030.44), w(1566.2, 1039.69)]);
  const L = JZ[0];
  K.hranol(G, P, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: false });
  K.rimsa(G, P, EP - 0.35, 0.35, 0.2, SVETLA);
  K.rimsa(G, P, E - 0.45, 0.45, 0.45, SVETLA);
  const RADY = [[5.3, 7.3], [12.2, 14.1], [15.3, 16.9]];
  {                                                                  // zadní strana k řece (jednoduše)
    const Le = Math.hypot(SV[0] - JV[0], SV[1] - JV[1]), n = Math.max(1, Math.round(Le / 2.4)), poz = Array.from({ length: n }, (_, i) => Le * (i + 0.5) / n);
    K.okna(G, JV, SV, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.4, 3.4], ...RADY, [8.8, 10.8]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí do Tržiště
  const A = [0, 0], B = [L, 0], OSY = [1.0, 2.6, 5.0, 6.65];
  K.box(G, 2.7, L - 0.1, -0.15, 0, 0.3, EP - 0.3, PORTAL);                                           // dřevěný portál
  K.box(G, 2.6, L, -0.3, 0, EP - 0.75, EP - 0.3, K.sv(PORTAL, 1.15));
  K.okna(G, A, B, { pozice: [4.0, 6.3], pocet: 2, sirka: 1.8, rady: [[0.7, 3.3]], sklo: SKLO2, ram: K.sv(PORTAL, 0.8), ramS: 0.12, parapet: false, sviti: 0.8, od: 0.2 });
  K.dvere(G, A, B, 0.85, 1.0, 2.6, { barva: DVERE, ram: SVETLA, ramS: 0.12 });
  K.okna(G, A, B, { pozice: [2.0], pocet: 1, sirka: 0.8, rady: [[1.2, 2.8]], sklo: SKLO, ram: SVETLA, ramS: 0.1, parapet: true });
  K.box(G, 1.4, 6.3, -0.08, 0, EP - 0.25, EP + 0.55, SVETLA);                                       // nápisový pás (bez nápisu)
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.0, rady: RADY, sklo: SKLO, ram: SVETLA, ramS: 0.13, parapet: true, pricle: SVETLA });
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.0, rady: [[8.8, 10.6]], oblouk: 'pul', sklo: SKLO, ram: SVETLA, ramS: 0.13, parapet: false });
  for (const h of [8.2, 11.8, 15.0]) K.box(G, 0.1, L - 0.1, -0.08, 0, h, h + 0.15, SVETLA);           // kordony
  // dlouhý balkon ve 2. patře a balkonek ve 4. patře (levá dvojice os), tmavé kované zábradlí
  K.box(G, 0.2, L - 0.2, -1.0, 0, 8.25, 8.55, SVETLA);
  K.box(G, 0.2, L - 0.2, -1.0, -0.95, 8.55, 9.55, ZAB);
  K.box(G, 0.2, 0.26, -1.0, 0, 8.55, 9.55, ZAB); K.box(G, L - 0.26, L - 0.2, -1.0, 0, 8.55, 9.55, ZAB);
  K.box(G, 0.4, 3.2, -0.7, 0, 14.95, 15.2, SVETLA);
  K.box(G, 0.4, 3.2, -0.7, -0.65, 15.2, 16.1, ZAB);

  // ===== ustoupené podkroví s tmavou římsou a nízkou černou střechou se světlíkem
  const P1 = K.ccw(P.map(([s, t]) => [s, Math.max(t, 1.0)]));
  K.hranol(G, P1, E, A1, ZED, { vicko: false });
  K.okna(G, [0, 1.0], [L, 1.0], { pozice: OSY, pocet: 4, sirka: 0.9, rady: [[18.2, 19.8]], sklo: SKLO, ram: SVETLA, ramS: 0.11, parapet: false });
  K.rimsa(G, P1, A1 - 0.3, 0.35, 0.5, CERNA);
  K.deska(G, K.odsad(P1, 0.5), A1 + 0.05, CERNA, { buf: 'R' });
  const Pin = K.odsad(P1, -1.6);
  K.hranol(G, Pin, A1 + 0.05, A1 + 0.75, STRECHA, { vicko: STRECHA, vickoBuf: 'R' });
  K.box(G, 1.6, 5.4, 6.0, 10.5, A1 + 0.75, A1 + 0.95, SVETLIK, { top: K.sv(SVETLIK, 1.08) });         // světlík
  K.box(G, -0.6, 0.2, 10.5, 11.4, A1, A1 + 1.6, ZED, { top: '#4e4a45' });                             // komín
}
