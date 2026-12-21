// Stará louka 335, dům Krásná královna (hotel), řadový dům mezi Maltézským křížem 334 (JZ) a krémovým domem 336 (SV).
// Světle šedobílé průčelí o 7 osách k řece: parter s obkladem z červenohnědé žuly (obchody, vstup hotelu), 3 patra oken
// v šedých šambránách s poparapetními poli, kordony, korunní římsa ~16,4 m. V podkroví uprostřed šedý atikový pavilon
// se třemi okny, po stranách terasy s kuželkovými balustrádami a ustoupenými vikýři, nad tím oranžová tašková valbová
// střecha (hřeben ~21,4 m) s volským okem nad pavilonem a střešními okny. Vzadu do svahu nižší dvorní trakt.
// Podle fotek z Commons (01–02 čelně, 03–05 v řadě), ortofota (oranžová střecha vpředu, šedá vzadu) a laseru DMP 1G
// (chodník ~380,6 m n. m., hřeben ~402,0). Nápisy vynechány. Rámec G: s podél ulice od JZ rohu (Maltézský kříž) k SV,
// t dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1277.7, 749.4), ANG = Math.atan2(761.1 - 749.4, 1288.5 - 1277.7);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 2, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 2);
  const zs = Math.min(0, Math.min(ul(1), ul(8), ul(15)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 15.9, D = 13.5;

  const ZED = '#e3e3dc', SEDA = '#c8c9c2', LEM = '#d2d3cc', ZULA = '#85574a', SOKL = '#77534a', SKLO = '#3c4a46', SKLO2 = '#2e353d';
  const TASKY = '#b5603f', PLOCHA = '#6d6a66', TMAVA = '#3a3f45';
  const E = 16.4;
  const orez = (Q, d, vpred) => {
    const inn = (p) => (vpred ? p[1] <= d : p[1] >= d), out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length];
      if (inn(a)) out.push(a);
      if (inn(a) !== inn(b)) { const k = (d - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * k, d]); }
    }
    return out;
  };
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), PF = orez(P, D, true), PZ = orez(P, D, false);

  // dvorní trakt vzadu do svahu
  K.hranol(G, PZ, DNO, 19.6, '#d6d6cf', { vicko: PLOCHA });
  K.sedlo(G, 11.2, 18.0, D, 18.5, 19.6, 1.2, '#5a5f66', { osa: 't', presah: 0.15, stit: '#d6d6cf' });
  for (const e of K.hrany(G, PZ)) {
    if (e.L < 2.5 || e.n[1] < 0.7) continue;
    K.okna(G, e.A, e.B, { pocet: 2, sirka: 0.9, rady: [[13.6, 15.2], [16.8, 18.4]], sklo: SKLO, ram: null, parapet: false, okraj: 1.0 });
  }
  // hlavní dům
  K.hranol(G, PF, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, PF, 0.3, E, ZED, { vicko: false });
  const A = [0, 0], B = [L, 0], OSY = [1.85, 3.85, 5.85, 7.95, 10.1, 12.3, 14.3];
  const pas = (h, v, k, col = LEM, u0 = 0.05, u1 = L - 0.05) => K.box(G, u0, u1, -k, 0, h, h + v, col);
  // parter z červenohnědé žuly
  K.box(G, 0, L, -0.12, 0, 0.3, 3.6, ZULA);
  K.okna(G, A, B, { pozice: [2.0, 5.0, 10.9, 13.9], pocet: 4, sirka: 2.2, rady: [[0.4, 2.9]], sklo: SKLO2, ram: '#4e3a33', ramS: 0.12, parapet: false, sviti: 0.85, od: 0.16 });
  K.dvere(G, A, B, 7.95, 1.6, 2.9, { barva: '#3a2b24', ram: '#4e3a33', ramS: 0.2, oblouk: 'seg', od: 0.16 });
  pas(3.6, 0.3, 0.15, '#eeeee8');
  // patra
  const RADY = [[4.6, 6.5], [8.8, 10.8], [12.9, 14.8]];
  K.okna(G, A, B, { pozice: OSY, pocet: 7, sirka: 1.0, rady: RADY, sklo: SKLO, ram: SEDA, ramS: 0.16, parapet: true, pricle: '#5c6862' });
  for (const u of OSY) for (const [h0] of RADY.slice(1)) K.box(G, u - 0.55, u + 0.55, -0.06, 0, h0 - 0.6, h0 - 0.2, LEM);   // poparapetní pole
  for (const u of OSY) K.box(G, u - 0.7, u + 0.7, -0.18, 0, 11.05, 11.25, LEM);                                        // nadokenní římsy 2. patra
  pas(7.6, 0.35, 0.12); pas(11.8, 0.25, 0.14);
  pas(15.4, 0.5, 0.06, '#dcdcd5');
  K.rimsa(G, PF, E - 0.5, 0.5, 0.45, LEM);

  // podkroví: střední pavilon, terasy s balustrádou, ustoupené vikýře
  const p0 = 4.9, p1 = 11.3, HP = 19.6;
  K.box(G, p0, p1, 0, 5.0, E, HP, SEDA, { top: PLOCHA });
  K.okna(G, [p0, 0], [p1, 0], { pozice: [1.3, 3.2, 5.1], pocet: 3, sirka: 0.95, rady: [[E + 0.6, E + 2.4]], sklo: SKLO, ram: LEM, ramS: 0.14, parapet: false, pricle: '#5c6862' });
  K.pilastry(G, [p0, 0], [p1, 0], [0.2, 2.25, 4.15, p1 - p0 - 0.2], 0.3, 0.08, E, HP - 0.4, LEM);
  K.box(G, p0 - 0.15, p1 + 0.15, -0.15, 5.0, HP - 0.4, HP, LEM);
  for (const [a, b] of [[0.15, p0], [p1, L - 0.15]]) K.balustrada(G, [a, 0.15], [b, 0.15], E, 1.0, '#e8e8e2', { krok: 0.45 });
  for (const [s0, s1] of [[1.0, 4.3], [11.9, 15.0]]) {
    K.box(G, s0, s1, 2.0, 3.6, E, E + 2.5, ZED, { top: TASKY });
    K.okna(G, [s0, 2.0], [s1, 2.0], { pocet: 2, okraj: 0.8, sirka: 0.9, rady: [[E + 0.3, E + 2.2]], sklo: SKLO, ram: LEM, ramS: 0.1, parapet: false });
  }
  K.sedlo(G, 0.05, L - 0.05, 1.8, D - 0.1, E, 5.0, TASKY, { valba: [3.0, 3.0], presah: 0.25 });
  K.sedlo(G, p0, p1, 0, 6.0, HP, 1.8, TASKY, { osa: 't', valba: [2.2, 0], presah: 0.2, stit: false });
  {                                                                     // volské oko nad pavilonem
    const s = (p0 + p1) / 2, t = 1.4, h = HP + 0.5;
    K.box(G, s - 0.6, s + 0.6, t, t + 1.0, h, h + 0.7, TASKY);
    K.okna(G, [s - 0.6, t], [s + 0.6, t], { pocet: 1, sirka: 0.55, rady: [[h + 0.1, h + 0.45]], oblouk: 'seg', sklo: SKLO, ram: '#eeeee8', ramS: 0.08, parapet: false });
    K.jehlan(G.sub(s, t + 0.5), 0, 0, 0.75, 0.2, h + 0.7, h + 1.1, 4, TASKY);
  }
  for (const s of [2.0, 3.3, 12.6, 13.9]) {                             // střešní okna
    const t = 4.6, h = E + (t - 1.8) * 5.0 / ((D - 1.9) / 2) + 0.05;
    K.box(G, s - 0.5, s + 0.5, t - 0.4, t + 0.4, h - 0.2, h + 0.08, TMAVA);
  }
  K.box(G, 3.0, 3.7, 9.5, 10.2, 20.0, 22.8, '#dcdcd5', { top: '#4e4a45' });   // komíny
  K.box(G, 12.6, 13.3, 9.0, 9.7, 20.0, 22.6, '#dcdcd5', { top: '#4e4a45' });
}
