// Kolmá 597: nejvyšší hřeben dolní severní řady. Světle šedolila fasáda s balkony uprostřed, oranžová tašková střecha – do ulice strmý
// mansardový spodek se čtyřmi vysokými šedými vikýři a nad ním mírný sklon, do dvora dlouhý svah. Vysoká bílá štítová zeď k Z nad
// č. p. 163 s dvěma tmavými komínky, na SV nižší dvorek. Podle fotek 020, 184, orta (světlíky) a laseru.
// Rámec G: s podél ulice od č. p. 163 k 661, t do svahu, h = výška v mapě (m n. m. − 383).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1702.24, 992.58), G = K.ramec(O[0], O[1], 0, Math.atan2(2.98, 10.07)), D = M.b - 1.5;
  const ZED = '#d2cfd3', BILA = '#f1efe8', STIT = '#eeebe2', SKLO = '#3b4552', STR = '#c2623c', SED = '#8b8f95', ZAB = '#35363a', SOKL = '#a8a49c', OKNO = '#39424c';
  const E = 45.3, B1 = 49.5, T1 = 2.3, HR = 51.3, TR = 6.0, L = 10.5, N1 = 11.5, N2 = 15.45, SX = 5.2;
  const hN = (t) => HR - (t - TR) * 0.53, aw = [1, HR, E, 0];
  const plocha = (pts, col) => { for (let i = 1; i + 1 < pts.length; i++) K.tri('X', G, pts[0], pts[i], pts[i + 1], col); };
  const str = (B, col) => K.quad('R', G, ...B, col, aw);
  const P = [[0, 0], [L, 0], [L, N1], [SX, N1], [SX, N2], [-1.31, N2], [-1.22, 5.92], [0.1, 5.94]];
  K.hranol(G, P, D, 28.6, SOKL, { vicko: false });
  K.hranol(G, P, 28.6, E, ZED, { vicko: false });
  K.box(G, SX, 10.45, N1, 15.4, D, 40.8, '#cfcabf', { top: '#8d8a84' });                                // nižší dvorní část
  // štítové zdi
  plocha([[0.05, 5.94, E], [0.05, 0, E], [0.05, T1, B1 - 0.1], [0.05, 5.94, HR - 0.15]], STIT);
  plocha([[-1.25, 5.92, E], [-1.25, TR, HR - 0.15], [-1.3, N2, hN(N2) - 0.1], [-1.3, N2, E]], STIT);
  plocha([[-1.25, 5.92, E], [0.05, 5.94, E], [0.05, 5.94, HR - 0.15], [-1.25, 5.92, HR - 0.15]], STIT);
  plocha([[L, TR, E], [L, 0, E], [L, T1, B1 - 0.1], [L, TR, HR - 0.15], [L, N1, hN(N1) - 0.1], [L, N1, E]], STIT);
  plocha([[L, N1, E], [SX, N1, E], [SX, N1, hN(N1) - 0.05], [L, N1, hN(N1) - 0.05]], ZED);
  plocha([[SX, N1, E], [SX, N2, E], [SX, N2, hN(N2) - 0.05], [SX, N1, hN(N1) - 0.05]], ZED);
  plocha([[SX, N2, E], [-1.31, N2, E], [-1.31, N2, hN(N2) - 0.05], [SX, N2, hN(N2) - 0.05]], ZED);
  // střecha
  str([[-0.1, -0.3, E - 0.1], [L + 0.05, -0.3, E - 0.1], [L + 0.05, T1, B1], [-0.1, T1, B1]], K.sv(STR, 0.93));
  str([[-0.1, T1 - 0.15, B1], [L + 0.05, T1 - 0.15, B1], [L + 0.05, TR, HR], [-0.1, TR, HR]], STR);
  str([[SX, N1 + 0.25, hN(N1 + 0.25)], [L + 0.05, N1 + 0.25, hN(N1 + 0.25)], [L + 0.05, TR, HR], [SX, TR, HR]], K.sv(STR, 0.92));
  str([[-1.4, N2 + 0.3, hN(N2 + 0.3)], [SX + 0.15, N2 + 0.3, hN(N2 + 0.3)], [SX + 0.15, TR, HR], [-1.4, TR, HR]], K.sv(STR, 0.92));
  const svetlik = (s, t, h, sk) => K.quad('X', G, [s - 0.35, t - 0.45, h - 0.45 * sk + 0.06], [s + 0.35, t - 0.45, h - 0.45 * sk + 0.06], [s + 0.35, t + 0.45, h + 0.45 * sk + 0.06], [s - 0.35, t + 0.45, h + 0.45 * sk + 0.06], OKNO, [0.3, 1, 0, 0]);
  const sk = (HR - B1) / (TR - T1); for (const s of [3.6, 5.4, 7.2, 9.0]) svetlik(s, 4.0, B1 + (4.0 - T1) * sk, sk);
  for (const s of [1.8, 2.9, 6.0, 8.6]) svetlik(s, 8.3, hN(8.3), -0.53);
  for (const s of [6.6, 9.0]) K.box(G, s - 0.8, s + 0.8, 9.6, N1 + 0.1, 48.3, 50.2, K.sv(STR, 0.9));          // vikýře do dvora
  // vysoké vikýře v mansardě: šedé boky, oranžové stříšky
  for (const s of [1.5, 4.0, 6.5, 9.0]) {
    K.box(G, s - 0.7, s + 0.7, -0.12, 2.6, E, E + 2.9, SED);
    K.okna(G, [s - 0.7, -0.12], [s + 0.7, -0.12], { pocet: 1, sirka: 0.9, rady: [[E + 0.5, E + 2.5]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
    K.sedlo(G, s - 0.7, s + 0.7, -0.12, 2.9, E + 2.9, 1.0, STR, { osa: 't', presah: 0.12, stit: SED });
  }
  // ===== průčelí
  const A = [0, 0], B = [L, 0], OSY = [1.3, 3.3, 5.25, 7.2, 9.2];
  K.okna(G, A, B, { pozice: OSY, pocet: 5, sirka: 1.15, rady: [[42.0, 44.1], [38.3, 40.4], [34.6, 36.7], [30.9, 33.0]], sklo: SKLO, ram: BILA, ramS: 0.15, pricle: BILA });
  K.dvere(G, A, B, 5.25, 1.3, 30.0, { h0: 27.4, ram: BILA, ramS: 0.18 });
  for (const h of [30.2, 37.5]) K.box(G, 0.02, L - 0.02, -0.14, 0, h, h + 0.24, BILA);
  K.box(G, 0.02, L - 0.02, -0.35, 0, E - 0.55, E - 0.08, BILA);
  for (const h of [41.8, 38.1, 34.4]) { K.box(G, 3.6, 6.9, -1.0, 0, h - 0.2, h, BILA); K.box(G, 3.6, 6.9, -1.0, -0.92, h, h + 1.0, ZAB); for (const s of [3.64, 6.86]) K.box(G, s - 0.04, s + 0.04, -1.0, 0, h, h + 1.0, ZAB); }
  K.okna(G, [SX, N2], [-1.31, N2], { pocet: 2, sirka: 1.1, rady: [[42.5, 44.4], [38.5, 40.5]], sklo: SKLO, ram: null, parapet: false });
  // komínky u štítu a na hřebeni
  for (const t of [6.6, 7.5]) K.box(G, -1.0, -0.6, t, t + 0.4, hN(t) - 0.5, hN(t) + 1.3, '#57342f');
  K.box(G, 9.3, 10.0, 6.4, 7.1, HR - 0.5, HR + 1.0, '#d8d2c6', { top: '#4e4a45' });
}
