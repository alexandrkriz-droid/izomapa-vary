// Stará louka 352, velký hrázděný dům ve svahu za domy 371–372 (rešeršér: snad „Zlatý jelen“, přiřazení fotek nízké).
// Bílá omítka, zděné přízemí, dvě hrázděná patra s červenými trámy (sloupky, paždí, vzpěry) a červenými rámy oken,
// strmá sedlová střecha s hřebenem podél delší osy (SZ–JV), štíty na koncích s dalšími dvěma řadami oken.
// Jihovýchodní díl půdorysu jako nižší zděná přístavba s plochou střechou (podle ortofota a laseru).
// Podle fotek z Commons (01–02 nároží zespodu, 03 štít, 04 z uličky nad zdí), ortofota a laseru DMP 1G
// (medián 9,2, p90 11,2, max 12,0 m nad mediánem terénu). Výšky jsou nad mediánem terénu pod domem (M.g), zdi jdou do svahu.
// Rámec G: s podél JZ stěny od západního rohu k JV, t dovnitř (SV, k domu 353).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1405.28, 897.12), ANG = Math.atan2(890.32 - 897.12, 1412.91 - 1405.28);
  const G = K.svet.sub(O[0], O[1], ANG, 0), DNO = K.dno - 0.5;

  const BILA = '#f1eee6', TRAM = '#a8443a', SKLO = '#3b4552', STRECHA = '#6a5650', SOKL = '#9a948a', PLOCHA = '#5e6064';
  const H1 = 2.6, H2 = 5.0, E = 7.4, TOP = 12.6;                   // zděné přízemí, 2. podlaží, okap, hřeben
  const S1 = 12.0, T1 = 10.6;                                       // hlavní hrázděný dům s 0..S1, t 0..T1

  // přístavba ve zbytku půdorysu (nižší, zděná, plochá střecha)
  const P0 = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), P = [];
  for (let i = 0; i < P0.length; i++) {                             // ořez půdorysu na část za hlavním domem (s > S1 − 0.1)
    const a = P0[i], b = P0[(i + 1) % P0.length], ina = a[0] >= S1 - 0.1, inb = b[0] >= S1 - 0.1;
    if (ina) P.push(a);
    if (ina !== inb) { const k = (S1 - 0.1 - a[0]) / (b[0] - a[0]); P.push([S1 - 0.1, a[1] + (b[1] - a[1]) * k]); }
  }
  K.hranol(G, P, DNO, 5.6, BILA, { vicko: PLOCHA });
  for (const e of K.hrany(G, P)) if (e.L > 2.5 && e.divak > 0 && e.A[0] > S1 + 0.5) K.okna(G, e.A, e.B, { sirka: 0.9, rady: [[1.0, 2.4], [3.4, 4.8]], rozestup: 2.4, sklo: SKLO, ram: null, parapet: false });
  K.rimsa(G, P, 5.4, 0.25, 0.1, '#d8d3c8');
  K.box(G, 11.5, 16.5, 3.0, 9.5, 5.6, 6.0, PLOCHA, { top: '#8d9aa3' });   // prosklená část (ortofoto)

  // hlavní dům
  const Q = [[0, 0], [S1, 0], [S1, T1], [0, T1]];
  K.hranol(G, Q, DNO, H1, SOKL, { vicko: false, zed: BILA });
  K.hranol(G, Q, H1, E, BILA, { vicko: false });
  K.sedlo(G, 0, S1, 0, T1, E, TOP - E, STRECHA, { osa: 's', presah: 0.4, stit: BILA });

  // hrázdění na zdi A -> B (vnějšek vpravo) mezi výškami h0..h1, sloupky po ~1,3 m, vzpěry na koncích
  const hraz = (A, B, h0, h1) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const P3 = (u, h) => [A[0] + d[0] * u + n[0] * 0.05, A[1] + d[1] * u + n[1] * 0.05, h];
    const ang = Math.atan2(d[1], d[0]), F2 = G.sub(A[0], A[1], ang);
    for (const h of [h0, h1 - 0.18, (h0 + h1) / 2 - 0.4]) K.box(F2, 0, L, -0.08, 0, h, h + 0.18, TRAM);
    const m = Math.max(2, Math.round(L / 1.3));
    for (let i = 0; i <= m; i++) { const u = Math.min(L - 0.09, Math.max(0.09, L * i / m)); K.box(F2, u - 0.09, u + 0.09, -0.08, 0, h0, h1, TRAM); }
    K.tram(G, P3(0.2, h0 + 0.1), P3(L / m - 0.1, h1 - 0.2), 0.14, 0.1, TRAM);
    K.tram(G, P3(L - 0.2, h0 + 0.1), P3(L - L / m + 0.1, h1 - 0.2), 0.14, 0.1, TRAM);
  };
  const okna = (A, B, rady, n) => K.okna(G, A, B, { pocet: n, sirka: 0.85, rady, sklo: SKLO, ram: TRAM, ramS: 0.1, parapet: false, pricle: BILA, okraj: 0.9, od: 0.1 });
  // JZ dlouhá strana (k zahradě a uličce, z mapy vidět) a SV strana
  for (const [A, B] of [[[0, 0], [S1, 0]], [[S1, T1], [0, T1]]]) {
    hraz(A, B, H1, H2); hraz(A, B, H2, E);
    okna(A, B, [[H1 + 0.6, H2 - 0.6], [H2 + 0.6, E - 0.6]], 6);
    okna(A, B, [[0.6, 1.9]], 4);
  }
  // štíty na koncích (SZ a JV): hrázdění v patrech i ve štítu, okna 4 + 4 + 3 + 1
  for (const [A, B] of [[[0, T1], [0, 0]], [[S1, 0], [S1, T1]]]) {
    hraz(A, B, H1, H2); hraz(A, B, H2, E);
    okna(A, B, [[H1 + 0.6, H2 - 0.6], [H2 + 0.6, E - 0.6]], 4);
    const L = T1, d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], F2 = G.sub(A[0], A[1], Math.atan2(d[1], d[0]));
    K.box(F2, 1.2, L - 1.2, -0.08, 0, 9.4, 9.58, TRAM);
    K.box(F2, 3.0, L - 3.0, -0.08, 0, 11.2, 11.36, TRAM);
    for (const u of [L / 2 - 2.2, L / 2, L / 2 + 2.2]) K.box(F2, u - 0.08, u + 0.08, -0.08, 0, E, E + (TOP - E) * (1 - Math.abs(u - L / 2) / (L / 2)) - 0.1, TRAM);
    K.okna(F2, [0, 0], [L, 0], { pozice: [L / 2 - 3.2, L / 2 - 1.1, L / 2 + 1.1, L / 2 + 3.2], pocet: 4, sirka: 0.8, rady: [[E + 0.5, 9.2]], sklo: SKLO, ram: TRAM, ramS: 0.1, parapet: false, od: 0.1 });
    K.okna(F2, [0, 0], [L, 0], { pozice: [L / 2 - 1.3, L / 2 + 1.3], pocet: 2, sirka: 0.7, rady: [[9.9, 10.9]], sklo: SKLO, ram: TRAM, ramS: 0.1, parapet: false, od: 0.1 });
    K.okna(F2, [0, 0], [L, 0], { pozice: [L / 2], pocet: 1, sirka: 0.5, rady: [[11.6, 12.1]], sklo: SKLO, ram: TRAM, ramS: 0.08, parapet: false, od: 0.1 });
  }
  K.box(G, 6.5, 7.1, 6.5, 7.1, TOP - 1.0, TOP + 1.0, BILA, { top: '#4e4a45' });   // komín
}
