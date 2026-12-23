// Zámecký vrch 1161, vila Livia (1907): volně stojící neobarokní vila naproti domům čp. 971 a 379, u kostela sv. Lukáše.
// Olivové plochy a bílé bosované lizény, rámy a římsa s konzolami, přízemí + 2 patra + tmavá břidlicová mansarda s bílými
// obloukovými vikýři, na SZ nároží věžová mansarda s křížkem. Západní vstupní průčelí s balkony, jižní do ulice se dvěma
// bílými arkýři a schodišťovým rizalitem, východ s pětiosým členěním; dům stojí ve svahu, od východu jsou vidět dvě podlaží suterénu.
// Podle fotek z Commons (01, 09 západ, 08 jih čelně, 07 jihovýchod), ortofota (tvar střechy, komíny) a laseru DMP 1G
// (hrana mansardy 35,8 m, střed 38,6 m, věž 37,6 m mapy). Rámec G: s k VJV (−8,9 západ .. 8,9 východ), t k SSV (−8 = ulice), h = 0 podlaha přízemí
// (terén mapy je tu vyhlazený, proti laseru o ~4 m výš, výšky jsou o tolik posunuté, aby průčelí sedělo na chodníku).
export default function (M, K) {
  const r = M.ram, Z0 = 23.3, G = K.ramec(r.x, r.y, Z0, r.a), DNO = Math.min(M.b - Z0, -7.0);
  const ZED = '#aca068', BILA = '#efede6', STIN = '#d6d3ca', SKLO = '#465260', BRID = '#474a51', BRID2 = '#50545b', SOKL = '#a39c8c', KOM = '#cfc6b2';
  const E = 13.0;
  const P = K.pudorys(0, G, 0.12);
  K.hranol(G, P, DNO, -0.6, BILA, { vicko: false });
  K.hranol(G, P, -0.6, E, ZED, { vicko: BRID });
  K.rimsa(G, P, -0.7, 0.35, 0.12, SOKL);
  K.rimsa(G, P, 7.3, 0.75, 0.1, BILA); K.rimsa(G, P, 8.0, 0.18, 0.3, BILA);
  K.rimsa(G, P, 11.3, 0.25, 0.12, BILA);
  K.rimsa(G, P, E - 0.45, 0.45, 0.75, BILA, { top: STIN });

  const R3 = [[1.0, 3.0], [5.0, 6.9], [9.0, 10.9]];
  const wo = { sirka: 0.95, sklo: SKLO, ram: BILA, ramS: 0.24, parapet: true, pricle: BILA };
  const roh = (A, B, poz, w = 0.9) => K.pilastry(G, A, B, poz, w, 0.1, -0.6, 11.3, BILA);
  for (const e of K.hrany(G, P)) {                                  // konzoly pod římsou
    if (e.L < 2.5) continue;
    const n = Math.round(e.L / 1.1), U = K.ramec(...G.xy(...e.A), G.z, G.a + Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]));
    for (let i = 0; i < n; i++) { const u = e.L * (i + 0.5) / n; K.box(U, u - 0.13, u + 0.13, -0.5, 0, E - 1.05, E - 0.45, BILA); }
  }
  // vikýř s obloukem: střed u na zdi v rámci U (t < 0 = ven), w celková šířka, wo šířka okna
  const vikyr = (U, u, w, od, siroky) => {
    const p = [[0, E], [w, E], [w, E + 1.9]], c = w / 2, ro = siroky ? 1.05 : 0.85;
    p.push([c + ro, E + 1.9]); for (let i = 1; i < 10; i++) { const a = Math.PI * i / 10; p.push([c + Math.cos(a) * ro, E + 1.9 + Math.sin(a) * ro]); } p.push([c - ro, E + 1.9], [0, E + 1.9]);
    K.profil(U, [u - c, od], [u + c, od], p, 0.25, BILA, { od: 0 });
    K.box(U, u - c + 0.05, u + c - 0.05, od, od + 1.9, E, E + 1.85, ZED, { top: BRID });
    K.box(U, u - ro * 0.8, u + ro * 0.8, od, od + 2.3, E + 1.8, E + 1.9 + ro * 0.75, BRID);
    K.box(U, u - c - 0.1, u + c + 0.1, od - 0.4, od, E + 1.75, E + 1.92, BILA);
    K.okna(U, [u - c, od - 0.25], [u + c, od - 0.25], { pocet: 1, sirka: siroky ? 1.15 : 0.95, rady: [[E + 0.35, E + 1.85]], oblouk: 'pul', sklo: SKLO, ram: null, pricle: BILA, parapet: false, od: 0.05 });
    if (siroky) K.okna(U, [u - c, od - 0.25], [u + c, od - 0.25], { pozice: [0.6, w - 0.6], pocet: 2, sirka: 0.5, rady: [[E + 0.35, E + 1.5]], sklo: SKLO, ram: null, parapet: false, od: 0.05 });
  };

  // ===== střecha: strmá mansarda, nahoře nízká valba, věž na SZ nároží, komíny
  K.mansarda(G, -8.1, 8.6, -7.9, 8.0, E, 3.2, 1.1, 2.7, BRID, { presah: 0.05, horni: BRID2 });
  K.rimsa(G, [[-7.0, -6.8], [7.5, -6.8], [7.5, 6.9], [-7.0, 6.9]], E + 3.1, 0.18, 0.12, BRID);
  K.box(G, -8.75, -3.35, 3.0, 8.3, E, E + 2.3, BILA);
  K.rimsa(G, [[-8.75, 3.0], [-3.35, 3.0], [-3.35, 8.3], [-8.75, 8.3]], E + 2.1, 0.25, 0.25, BILA);
  K.jehlan(G.sub(-6.05, 5.65), 0, 0, 2.95 * Math.SQRT2, 1.6 * Math.SQRT2, E + 2.35, E + 5.4, 4, BRID, { vicko: BRID2 });
  K.jehlan(G.sub(-6.05, 5.65), 0, 0, 1.75 * Math.SQRT2, 1.75 * Math.SQRT2, E + 5.35, E + 5.6, 4, BRID, { vicko: BRID2 });
  K.kriz(G, -6.05, 5.65, E + 5.6, 1.6, '#3a3b3e');
  for (const [s, t] of [[-1.7, 5.0], [2.6, 5.2], [-1.2, 0.6], [6.4, -1.8], [6.8, 4.2]]) {
    K.box(G, s - 0.5, s + 0.5, t - 0.32, t + 0.32, E + 3.0, E + 6.5, KOM); K.box(G, s - 0.6, s + 0.6, t - 0.42, t + 0.42, E + 6.5, E + 6.8, BRID);
  }

  // ===== jih (ulice): A na západě
  {
    const A = [-7.7, -8.0], B = [8.5, -8.0], U = G.sub(0, -8.0);
    roh(A, B, [0.45, 15.75]);
    K.okna(G, [-7.7, -8.0], [8.5, -8.0], { ...wo, pozice: [1.6, 2.9, 5.4, 12.6, 14.6], pocet: 5, rady: [R3[2]] });
    K.okna(G, A, B, { ...wo, pozice: [5.4], pocet: 1, rady: R3.slice(0, 2) });
    K.okna(G, A, B, { ...wo, pozice: [2.2, 13.6], pocet: 2, sirka: 1.6, rady: [[0.2, 2.9]], parapet: false });
    // schodišťový rizalit
    const A2 = [-0.8, -8.4], B2 = [2.8, -8.4];
    K.pilastry(G, A2, B2, [0.45, 3.15], 0.85, 0.08, -0.6, 11.3, BILA);
    K.okna(G, A2, B2, { ...wo, pocet: 1, sirka: 1.1, rady: [[1.6, 4.0], [5.0, 7.1]] });
    K.box(G, 0.2, 1.8, -8.5, -8.4, 9.6, 10.7, BILA);
    // dva bílé arkýře v 1. patře s balkonem nahoře
    for (const [s0, s1, n] of [[-7.55, -4.0, 2], [3.4, 8.3, 3]]) {
      const t0 = -9.5, w = s1 - s0;
      K.box(G, s0, s1, t0, -8.0, 4.0, 7.9, BILA);
      K.box(G, s0 - 0.2, s1 + 0.2, t0 - 0.2, -8.0, 3.8, 4.05, STIN); K.box(G, s0 - 0.25, s1 + 0.25, t0 - 0.25, -8.0, 7.75, 8.0, BILA);
      for (const s of [s0 + 0.35, s1 - 0.35]) { K.box(G, s - 0.25, s + 0.25, -9.0, -8.0, 3.1, 3.8, BILA); K.box(G, s - 0.25, s + 0.25, -8.5, -8.0, 2.4, 3.1, BILA); }
      K.okna(G, [s0, t0], [s1, t0], { pocet: n, sirka: 0.95, okraj: 0.65, rady: [[5.0, 6.9]], sklo: SKLO, ram: null, pricle: BILA, parapet: false });
      K.okna(G, [s0, -8.0], [s0, t0], { pocet: 1, sirka: 0.7, rady: [[5.0, 6.9]], sklo: SKLO, ram: null, parapet: false });
      K.okna(G, [s1, t0], [s1, -8.0], { pocet: 1, sirka: 0.7, rady: [[5.0, 6.9]], sklo: SKLO, ram: null, parapet: false });
      K.box(G, s0 + 0.6, s1 - 0.6, t0 - 0.05, t0, 4.4, 4.75, ZED);
      for (const [a, b, c, d] of [[s0, s1, t0, t0 + 0.15], [s0, s0 + 0.15, t0, -8.0], [s1 - 0.15, s1, t0, -8.0]]) K.box(G, a, b, c, d, 8.0, 8.85, BILA);
      for (let i = 0; i < n * 2; i++) K.box(G, s0 + w * (i + 0.7) / (n * 2 + 0.4) - 0.17, s0 + w * (i + 0.7) / (n * 2 + 0.4) + 0.17, t0 - 0.03, t0, 8.25, 8.6, ZED);
    }
    vikyr(U, -5.6, 2.0, 0.15); vikyr(U, 1.0, 3.6, -0.25); vikyr(U, 6.0, 2.0, 0.15);
  }
  // ===== západ (vstup): A na severu
  {
    const A = [-8.85, 8.4], B = [-8.6, -3.5];
    K.pilastry(G, A, B, [0.5, 5.2, 11.4], 0.9, 0.1, -0.6, 11.3, BILA);
    K.box(G, -8.92, -8.7, 3.6, 8.0, -0.6, 7.3, BILA); K.box(G, -8.9, -8.7, 3.6, 8.0, 8.9, 11.2, BILA);     // bílé pole pod věží
    K.okna(G, [-8.9, 8.4], [-8.9, 3.0], { ...wo, pozice: [1.45, 2.75, 4.05], pocet: 3, rady: R3, ram: null });
    K.okna(G, A, B, { ...wo, pozice: [6.85, 8.35, 9.85], pocet: 3, sirka: 0.95, rady: R3.slice(1) });
    K.okna(G, A, B, { ...wo, pozice: [6.85, 9.85], pocet: 2, rady: [[0.6, 2.9]] });
    K.dvere(G, A, B, 8.35, 1.5, 3.0, { h0: 0, barva: SKLO, ram: BILA, ramS: 0.2 });
    for (const h of [3.7, 7.9]) {                                    // dva balkony nad vchodem
      K.box(G, -10.2, -8.7, -2.6, 2.7, h, h + 0.22, BILA); K.box(G, -10.2, -10.05, -2.6, 2.7, h + 0.22, h + 1.0, ZED);
      for (const t of [-2.6, 2.55]) K.box(G, -10.2, -8.7, t, t + 0.15, h + 0.22, h + 1.0, ZED);
      K.box(G, -10.28, -10.0, -2.7, 2.8, h + 0.95, h + 1.08, BILA);
      for (let i = 0; i < 9; i++) K.box(G, -10.24, -10.2, -2.0 + i * 0.5 - 0.02, -1.65 + i * 0.5, h + 0.42, h + 0.8, BILA);
      for (const t of [-2.4, 2.1]) K.box(G, -9.7, -8.7, t, t + 0.35, h - 0.9, h, BILA);
    }
    K.box(G, -12.6, -8.7, -1.6, 2.0, -3.0, -0.05, '#c9bfa8', { top: '#d8d0c0' }); K.box(G, -12.6, -8.75, -0.5, 0.9, -0.1, 0.0, '#8a3a36');  // můstek s kobercem
    K.pilastry(G, [-7.7, -3.6], [-7.7, -7.9], [3.9], 0.9, 0.1, -0.6, 11.3, BILA);
    K.okna(G, [-7.7, -3.6], [-7.7, -7.9], { ...wo, pozice: [1.7], pocet: 1, rady: R3 });
    const U = G.sub(-8.6, 0, -Math.PI / 2);                          // u = −t, ven = −s
    K.okna(U, [-8.3, -0.15], [-3.0, -0.15], { pocet: 1, sirka: 1.0, rady: [[E + 0.3, E + 1.5]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.2, pricle: BILA, parapet: false, od: 0.05 });
    for (const u of [-7.3, -4.0]) K.box(U, u - 0.45, u + 0.45, -0.2, 0, E + 0.4, E + 1.8, ZED);
    vikyr(U, -0.1, 4.0, 0.1, true); vikyr(G.sub(-7.7, 0, -Math.PI / 2), 5.7, 2.0, 0.15);
  }
  // ===== východ a sever: pravidelné osy, na východě suterén ve svahu
  {
    const A = [8.6, -8.0], B = [8.6, 8.1], D = [...R3, [-3.0, -1.4], [-6.0, -4.4]];
    roh(A, B, [0.45, 15.65]); K.pilastry(G, [8.9, -3.6], [8.9, 3.7], [0.4, 6.9], 0.75, 0.08, -0.6, 11.3, BILA);
    K.okna(G, A, B, { ...wo, pozice: [2.4, 13.8], pocet: 2, rady: D });
    K.okna(G, [8.9, -3.6], [8.9, 3.7], { ...wo, pozice: [1.6, 3.65, 5.7], pocet: 3, rady: D });
    const U = G.sub(8.6, 0, Math.PI / 2); for (const u of [-5.6, -1.2, 1.2, 5.7]) vikyr(U, u, 1.9, 0.15);
    const C = [8.6, 8.1], F = [-3.4, 8.1];
    roh(C, F, [0.45]);
    K.okna(G, C, F, { ...wo, pozice: [1.9, 4.3, 6.7, 9.8], pocet: 4, rady: D });
    K.okna(G, [-3.3, 8.4], [-8.9, 8.4], { ...wo, pocet: 2, okraj: 1.0, rady: D });
    const V = G.sub(0, 8.1, Math.PI); for (const u of [-6.2, -1.8, 1.8]) vikyr(V, u, 1.9, 0.15);
  }
}
