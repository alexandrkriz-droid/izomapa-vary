// Stará louka 372, dům Bratří Nastopilů: secesní nárožní dům mezi domem Mozart (371, JZ) a průchodem k Tržišti (SV).
// Lososově růžová fasáda s krémovým štukem, tmavě červená okna, červený parter s výlohami. Vlevo osa s balkony nad sebou,
// uprostřed čtyři okna v patrech, nahoře vysoký prohnutý štít se sochou mezi dvěma okny a pilíři s nástavci, na SV nároží
// kulatá věž od 1. patra s horní nástavbou a světle měděnou baňatou kopulí s hrotem. Za štítem nízká plochá střecha.
// Podle fotek z Commons (01 čelně, 02 detail štítu, 03 šikmo z JZ, 04 balkonová osa), ortofota (světlá plechová střecha,
// kruh věže na nároží) a laseru DMP 1G (medián 21,5 m, p90 21,9 m nad terénem = plochá střecha za štítem).
// Rámec G: s podél ulice od JZ rohu (Mozart) k SV nároží, t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1424.37, 875.37), ANG = Math.atan2(887.4 - 875.37, 1437.13 - 1424.37);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(2), ul(9), ul(16)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 17.5;

  const ZED = '#e8c8b4', STUK = '#f3e5d4', PARTER = '#94403a', SKLO = '#3b4552', SKLO2 = '#2c343e', RAM = '#7a3430';
  const STRECHA = '#8e9f99', BRID = '#596068', MED = '#8fb5a6', SOKL = '#8f8279', ZAB = '#3a3b3e', ZLATO = '#c9a24e';
  const EP = 5.4, E = 19.3, HP = 21.8;                              // parter, hlavní římsa, plochá střecha

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, HP - 0.2, ZED, { vicko: STRECHA, vickoBuf: 'R' });
  K.rimsa(G, P, HP - 0.35, 0.35, 0.15, STUK);
  K.rimsa(G, P, E - 0.5, 0.5, 0.35, STUK);
  K.rimsa(G, P, EP - 0.4, 0.4, 0.2, STUK);
  const RADY = [[6.9, 9.0], [10.7, 12.8], [14.5, 16.6]];
  for (const e of K.hrany(G, P)) {                                  // zadní a SV boční stěna (JZ štítová zeď k domu Mozart bez oken)
    if (e.L < 3 || e.A[1] < 0.3 && e.B[1] < 0.3 || e.sv === 'JZ' || e.sv === 'J') continue;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.6, 3.6], ...RADY, [19.9, 21.2]], sklo: SKLO, ram: e.divak > 0 ? STUK : null, ramS: 0.12, parapet: false });
  }

  // ===== průčelí
  const A = [0, 0], B = [L, 0];
  K.box(G, 0.1, L - 0.1, -0.08, 0, 0.3, EP - 0.4, PARTER);
  K.okna(G, A, B, { pozice: [1.6, 4.3, 7.2, 10.1, 13.0], pocet: 5, sirka: 2.3, rady: [[0.5, 3.0], [3.4, 4.6]], sklo: SKLO2, ram: RAM, ramS: 0.12, parapet: false, sviti: 0.8, od: 0.12 });
  const OSY = [5.3, 7.1, 9.2, 11.0];
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.15, rady: RADY, sklo: SKLO, ram: RAM, ramS: 0.12, parapet: true, pricle: '#c96a5e' });
  K.okna(G, A, B, { pozice: [2.2], pocet: 1, sirka: 1.4, rady: RADY, oblouk: 'seg', sklo: SKLO, ram: RAM, ramS: 0.12, parapet: false, pricle: '#c96a5e' });
  K.okna(G, A, B, { pozice: [2.2], pocet: 1, sirka: 1.4, rady: [[19.7, 21.2]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.12, parapet: false });
  for (const h of [EP + 0.4, 9.7, 13.5]) {                          // balkony v levé ose
    K.box(G, 1.1, 3.3, -0.8, 0, h - 0.2, h, STUK);
    K.box(G, 1.1, 3.3, -0.8, -0.74, h, h + 1.0, ZAB);
  }
  K.pilastry(G, A, B, [0.25, 3.7, 12.6], 0.45, 0.14, EP, E - 0.5, STUK);
  for (const [u0, u1, h] of [[4.4, 12.0, 9.6], [4.4, 12.0, 13.4], [4.4, 12.0, 17.2]]) K.box(G, u0, u1, -0.1, 0, h, h + 0.5, K.sv(STUK, 0.97));   // štukové pásy
  // vysoký prohnutý štít se sochou (u 3.7–12.6), pilíře s nástavci
  {
    const u0 = 3.7, u1 = 12.6, Wd = u1 - u0, p = [[0, E], [Wd, E], [Wd, 22.3]];
    for (let i = 1; i < 12; i++) { const k = 1 - i / 12; p.push([Wd * k, 22.3 + Math.pow(Math.sin(Math.PI * k), 0.6) * 1.4]); }
    p.push([0, 22.3]);
    K.profil(G, [u0, 0], [u1, 0], p, 0.45, ZED, { od: -0.35 });
    K.lem(G, [u0, 0], [u1, 0], p.slice(2, -1), STUK, 0.18, 0.4, -0.3);
    K.okna(G, [u0, 0], [u1, 0], { pozice: [2.6, 6.3], pocet: 2, sirka: 1.0, rady: [[19.9, 21.3]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.12, parapet: false, od: 0.13 });
    K.box(G, u0 + Wd / 2 - 0.45, u0 + Wd / 2 + 0.45, -0.45, 0.1, 19.7, 21.9, STUK);      // socha ve výklenku (náznak)
    for (const u of [u0, u1]) { K.box(G, u - 0.3, u + 0.3, -0.35, 0.3, E, 23.1, STUK); K.box(G, u - 0.18, u + 0.18, -0.25, 0.2, 23.1, 23.6, STUK); }
    K.box(G, u0, u1, 0.1, 2.6, E, 22.4, ZED, { top: STRECHA });
  }
  // vikýř v mansardě nad balkonovou osou a mezi štítem a věží
  K.box(G, 0.15, 3.65, 0.2, 2.6, E, HP, ZED, { top: BRID });
  K.sedlo(G, 0.1, 3.7, 0.3, 3.0, HP - 0.1, 0.6, BRID, { osa: 's', presah: 0.15 });

  // ===== nárožní kulatá věž
  const TS = 15.6, TT = 0.55, R = 1.85;
  K.valec(G, TS, TT, R, EP - 0.2, E, 12, ZED);
  K.jehlan(G, TS, TT, R * 0.55, R, EP - 1.2, EP - 0.2, 12, STUK, { buf: 'X' });           // konzola arkýře
  K.rimsa(G.sub(TS, TT), Array.from({ length: 12 }, (_, i) => [Math.cos(i / 12 * Math.PI * 2) * R, Math.sin(i / 12 * Math.PI * 2) * R]), E - 0.5, 0.5, 0.3, STUK);
  K.valec(G, TS, TT, R - 0.2, E, 22.9, 12, ZED);
  K.rimsa(G.sub(TS, TT), Array.from({ length: 12 }, (_, i) => [Math.cos(i / 12 * Math.PI * 2) * (R - 0.2), Math.sin(i / 12 * Math.PI * 2) * (R - 0.2)]), 22.6, 0.35, 0.25, STUK);
  for (const a of [-Math.PI / 2, -Math.PI / 4, 0, -3 * Math.PI / 4]) {                   // okna věže do ulice a k Tržišti
    const H = G.sub(TS + Math.cos(a) * R, TT + Math.sin(a) * R, a + Math.PI / 2);
    K.okna(H, [-0.5, 0], [0.5, 0], { pocet: 1, sirka: 0.7, rady: RADY.map(([x, y]) => [x + 0.2, y - 0.2]), sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false, od: 0.05 });
    const H2 = G.sub(TS + Math.cos(a) * (R - 0.2), TT + Math.sin(a) * (R - 0.2), a + Math.PI / 2);
    K.okna(H2, [-0.45, 0], [0.45, 0], { pocet: 1, sirka: 0.6, rady: [[20.0, 21.9]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.08, parapet: false, od: 0.05 });
  }
  K.rotace(G, TS, TT, 22.95, [[R - 0.05, 0], [R + 0.05, 0.5], [R * 0.95, 1.4], [R * 0.6, 2.3], [R * 0.25, 2.9], [0.15, 3.3]], 12, MED);
  K.valec(G, TS, TT, 0.12, 26.2, 27.2, 6, MED);
  K.koule(G, TS, TT, 27.2, 0.15, ZLATO);
  K.box(G.sub(TS, TT), -0.04, 0.04, -0.04, 0.04, 27.5, 28.6, ZAB);
}
