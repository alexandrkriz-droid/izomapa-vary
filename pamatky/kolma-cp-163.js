// Kolmá 163: řadový dům o pěti podlažích mezi č. p. 996 a 597. Světle šedá fasáda, v nejvyšším patře růžové pole mezi okny, béžový parter,
// sedlová břidlicová střecha s hřebenem posunutým do dvora, čtyři vysoké špičaté bílé vikýře do ulice a krémový štít k Z se dvěma
// mřížkami, který vyčnívá nad č. p. 996. Podle fotky 020, orta a laseru.
// Rámec G: s podél ulice od č. p. 996 k 597, t do svahu, h = výška v mapě (m n. m. − 383).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1689.06, 988.54), G = K.ramec(O[0], O[1], 0, Math.atan2(4.04, 13.18)), D = M.b - 1.5;
  const ZED = '#d3d3d0', PARTER = '#d6ccb2', BILA = '#f1efe8', RUZ = '#c78f8f', STIT = '#efe8d3', SKLO = '#3b4552', STR = '#4a5058', ZAB = '#35363a', KORD = '#a5a5a4';
  const E = 44.0, HR = 48.9, TR = 7.6, EN = 46.6, L = 13.79;
  const P = K.ccw(K.doRamu(G, M.budovy[0].p));
  const plocha = (pts, col) => { for (let i = 1; i + 1 < pts.length; i++) K.tri('X', G, pts[0], pts[i], pts[i + 1], col); };
  const str = (B, col) => K.quad('R', G, ...B, col, [1, HR, E, 0]);
  const hN = (t) => HR - (t - TR) * (HR - EN) / (13.6 - TR);
  K.hranol(G, P, D, 28.9, PARTER, { vicko: false });
  K.hranol(G, P, 28.9, E, ZED, { vicko: false });
  plocha([[0, 0, E], [0.27, TR, HR - 0.1], [0.48, 13.7, hN(13.7) - 0.1], [0.48, 13.7, E]], STIT);
  for (const [t, h] of [[5.6, 46.3], [10.2, 45.7]]) K.box(G, 0.1, 0.34, t - 0.5, t + 0.5, h, h + 0.6, '#a9a79f');   // mřížky ve štítu
  plocha([[L, 0, E], [14.08, 5.93, 47.8], [14.08, 5.93, E]], STIT);
  plocha([[12.62, 5.93, E], [12.62, TR, HR - 0.1], [12.64, 13.6, hN(13.6) - 0.1], [12.64, 13.6, E]], STIT);
  plocha([[12.64, 13.6, E], [0.48, 13.7, E], [0.48, 13.7, hN(13.7) - 0.05], [12.64, 13.6, hN(13.6) - 0.05]], ZED);
  const h6 = E + (5.95 / TR) * (HR - E);
  str([[-0.15, -0.35, E - 0.2], [13.85, -0.35, E - 0.2], [14.0, 5.95, h6], [0.05, 5.95, h6]], STR);
  str([[0.05, 5.95, h6], [12.65, 5.95, h6], [12.65, TR, HR], [0.1, TR, HR]], STR);
  str([[0.3, 14.0, hN(14)], [12.65, 14.0, hN(14)], [12.65, TR, HR], [0.1, TR, HR]], K.sv(STR, 0.94));
  // ===== průčelí
  const A = [0, 0], B = [L, 0], OSY = [1.35, 3.5, 5.7, 8.1, 10.3, 12.45];
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 1.15, rady: [[40.7, 42.9], [37.0, 39.2], [33.3, 35.5], [29.6, 31.8]], sklo: SKLO, ram: BILA, ramS: 0.15, pricle: BILA });
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 1.2, rady: [[26.6, 28.2]], oblouk: 'seg', sklo: SKLO, ram: null, parapet: false, vynech: [2], sviti: 0.7 });
  K.dvere(G, A, B, OSY[2], 1.3, 28.2, { h0: 25.3, ram: BILA, ramS: 0.2 });
  for (const u of [2.42, 4.6, 9.2, 11.37]) K.box(G, u - 0.32, u + 0.32, -0.07, 0, 40.5, 43.1, RUZ);          // růžová pole
  for (const [h, v, p] of [[28.9, 0.35, 0.25], [32.6, 0.2, 0.12], [36.2, 0.2, 0.12], [40.0, 0.35, 0.28]]) K.box(G, 0.02, L - 0.02, -p, 0, h, h + v, KORD);
  K.box(G, 0.02, L - 0.02, -0.4, 0, E - 0.6, E - 0.15, BILA);
  for (const [s, h] of [[3.5, 36.8], [10.3, 36.8], [3.5, 33.1]]) { K.box(G, s - 1.0, s + 1.0, -0.85, 0, h - 0.18, h, BILA); K.box(G, s - 1.0, s + 1.0, -0.85, -0.77, h, h + 0.95, ZAB); }
  // čtyři špičaté vikýře
  for (const s of [1.9, 5.1, 8.4, 11.6]) {
    K.box(G, s - 0.75, s + 0.75, 0.4, 3.6, E, E + 2.0, BILA);
    K.okna(G, [s - 0.75, 0.4], [s + 0.75, 0.4], { pocet: 1, sirka: 0.9, rady: [[E + 0.4, E + 1.9]], sklo: SKLO, ram: null, parapet: false });
    K.sedlo(G, s - 0.75, s + 0.75, 0.3, 5.2, E + 2.0, 1.25, STR, { osa: 't', presah: 0.15, stit: BILA });
  }
  K.okna(G, [12.64, 13.59], [0.48, 13.71], { rozestup: 2.8, sirka: 1.1, rady: [[42.5, 44.5], [38.8, 40.8], [35.1, 37.1]], sklo: SKLO, ram: null, parapet: false });
  for (const [s, t, h] of [[4.5, 7.3, 1.1], [9.0, 9.0, 0.8]]) K.box(G, s, s + 0.45, t, t + 0.45, HR - 1, HR + h, '#8e9396');
}
