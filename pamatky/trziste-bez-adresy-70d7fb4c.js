// Dvorní budova bez čísla ve svahu za domy Tržiště 387/388 (Heluan, Ester), při ulici Zámecký vrch. Fotka chybí: odhad podle
// ortofota a laseru. Severní a západní část je garážová hmota zapuštěná do svahu, jejíž plochá střecha slouží jako parkoviště
// v úrovni ulice (na ortofotu auta); jižní pás (~17 × 6 m) je přízemní omítnutý dům se sedlovou šedou střechou s hřebenem
// východ–západ (laser max ~7,5 m na jižní hraně). Terén klesá od ulice na západě o ~4,5 m k východu, kde jsou vidět garážová vrata.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const G = K.svet, DNO = Math.min(K.dno, -3.2);
  const ZED = '#ddd3c1', BILA = '#efe9dd', BETON = '#a6a29a', ASFALT = '#5d5f62', STRECHA = '#62676c', SKLO = '#2c343e', VRATA = '#6f6a62';
  const DECK = 1.3, E = 4.0, V = 2.6;

  // garážová hmota s parkovací plochou na střeše
  const P = K.zjednodus(K.ccw(M.budovy[0].p), 0.3);
  K.hranol(G, P, DNO, DECK, BETON, { vicko: ASFALT });
  K.rimsa(G, P, DECK, 0.75, 0.04, K.sv(BETON, 1.08));                                   // zídka kolem parkoviště
  for (const e of K.hrany(G, P)) {
    if (e.L < 3 || !['V', 'JV', 'SV'].includes(e.sv)) continue;
    const n = Math.max(1, Math.floor(e.L / 3.2));
    K.okna(G, e.A, e.B, { pocet: n, sirka: 2.4, okraj: 0.8, rady: [[-2.4, -0.3]], sklo: VRATA, ram: null, parapet: false, sviti: 0 });   // vrata do svahu
  }

  // jižní pás: přízemní dům se sedlovou střechou
  const SW = w(1435.8, 1025.6), SE = w(1452.8, 1027.5), NW = w(1435.0, 1032.1);
  const ang = Math.atan2(SE[1] - SW[1], SE[0] - SW[0]), F = K.svet.sub(SW[0], SW[1], ang, 0);
  const L = Math.hypot(SE[0] - SW[0], SE[1] - SW[1]), D = F.st(NW[0], NW[1])[1] - 0.1;
  const R = [[0, 0], [L, 0], [L, D], [0, D]];
  K.hranol(F, R, DECK, E, ZED, { vicko: false });
  K.rimsa(F, R, E - 0.25, 0.25, 0.15, BILA);
  K.sedlo(F, 0, L, 0, D, E, V, STRECHA, { osa: 's', presah: 0.35, stit: ZED, tasky: false });
  K.okna(F, [L, D], [0, D], { pocet: 5, sirka: 1.1, okraj: 1.5, rady: [[DECK + 0.9, DECK + 2.2]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: true });   // do dvora
  K.okna(F, [0, D], [0, 0], { pocet: 2, sirka: 1.0, okraj: 1.4, rady: [[DECK + 0.9, DECK + 2.2]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: true });   // čelo k ulici
  K.okna(F, [0, D], [0, 0], { pocet: 1, sirka: 0.7, rady: [[E + 0.5, E + 1.4]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });                       // ve štítu
  K.okna(F, [L, 0], [L, D], { pocet: 2, sirka: 1.0, okraj: 1.4, rady: [[DECK + 0.9, DECK + 2.2]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: true });
  K.box(F, L * 0.62, L * 0.62 + 0.6, D * 0.55, D * 0.55 + 0.6, E + 1.2, E + V + 0.8, ZED, { top: '#4e4a45' });   // komín
}
