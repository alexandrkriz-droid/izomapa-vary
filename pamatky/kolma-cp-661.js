// Kolmá 661: krémový řadový dům na konci dolní severní řady, za ním nízké dvorní křídlo. Oranžová sedlová střecha (do dvora zašlá), pod ní do
// ulice pás podkrovních okének a strmá tašková zástěra, na východní straně průčelí balkony se zelení. Křídlo ve svahu: žluté zdi, zašlá
// valbová střecha. Podle fotky 020 (střecha, pás oken, balkony, křídlo), orta a laseru.
// Rámec G: s podél ulice od č. p. 597 na V, t do svahu, h = výška v mapě (m n. m. − 383).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1712.31, 995.56), G = K.ramec(O[0], O[1], 0, Math.atan2(2.61, 9.0)), D = M.b - 1.5;
  const ZED = '#e6dab4', BILA = '#f2eee0', SOKL = '#a59d8c', SKLO = '#3b4552', STR = '#c5663f', STRN = '#96543f', ZAST = '#a8442f', ZAB = '#35363a', ZEL = '#5f7d45', ZLUTA = '#ead79a';
  const E = 44.0, TR = 6.8, HR = 49.2, NN = 13.5, EN = 45.6, L = 9.37, HB = 46.4, SV = 10.03;
  const plocha = (pts, col) => { for (let i = 1; i + 1 < pts.length; i++) K.tri('X', G, pts[0], pts[i], pts[i + 1], col); };
  const str = (B, col) => K.quad('R', G, ...B, col, [1, HR, E, 0]);
  const P = [[0, 0], [L, 0], [SV, 11.95], [SV, NN], [0, NN]];
  K.hranol(G, P, D, 29.9, SOKL, { vicko: false });
  K.hranol(G, P, 29.9, E, ZED, { vicko: false });
  for (const [s0, s1] of [[0, 0], [L, SV]]) plocha([[s0, 0.55, E], [s0, 0.55, HB], [(s0 + s1) / 2, TR, HR - 0.1], [s1, NN, EN - 0.1], [s1, NN, E]], ZED);
  plocha([[SV, NN, E], [0, NN, E], [0, NN, EN], [SV, NN, EN]], ZED);
  str([[-0.05, -0.4, E - 0.15], [L + 0.15, -0.4, E - 0.15], [L + 0.1, 0.55, 45.35], [-0.05, 0.55, 45.35]], ZAST);          // tašková zástěra
  plocha([[0, 0.55, 45.3], [L, 0.55, 45.3], [L, 0.55, HB], [0, 0.55, HB]], BILA);
  K.okna(G, [0, 0.55], [L, 0.55], { pocet: 7, okraj: 0.5, sirka: 0.85, rady: [[45.5, 46.25]], sklo: SKLO, ram: null, parapet: false });
  str([[-0.05, 0.0, HB - 0.05], [L + 0.25, 0.0, HB - 0.05], [9.95, TR, HR], [-0.05, TR, HR]], STR);
  str([[-0.05, NN + 0.35, EN - 0.15], [SV + 0.25, NN + 0.35, EN - 0.15], [9.95, TR, HR], [-0.05, TR, HR]], STRN);
  for (const s of [2.2, 4.6]) K.box(G, s - 0.8, s + 0.8, 10.6, NN - 0.2, 46.0, 47.9, STRN);                               // vikýře do dvora
  K.box(G, 3.4, 4.2, 6.9, 7.5, HR - 0.5, HR + 1.1, '#c9b9a2', { top: '#4e4a45' }); K.box(G, 5.4, 6.3, 6.9, 7.5, HR - 0.5, HR + 1.1, '#c9b9a2', { top: '#4e4a45' });
  // ===== průčelí
  const A = [0, 0], B = [L, 0];
  K.okna(G, A, B, { pozice: [1.2, 3.2, 5.2, 7.6], pocet: 4, sirka: 1.15, rady: [[41.0, 43.1], [37.3, 39.4], [33.6, 35.7]], sklo: SKLO, ram: BILA, ramS: 0.16, pricle: BILA });
  K.okna(G, A, B, { pozice: [1.2, 3.2, 7.6], pocet: 3, sirka: 1.15, rady: [[30.5, 32.1]], sklo: SKLO, ram: BILA, ramS: 0.14, parapet: false });
  K.dvere(G, A, B, 5.2, 1.2, 31.8, { h0: 29.1, ram: BILA, ramS: 0.18 });
  for (const h of [32.7, 40.2]) K.box(G, 0.02, L - 0.02, -0.14, 0, h, h + 0.24, BILA);
  K.box(G, 0.02, L - 0.02, -0.3, 0, E - 0.6, E - 0.15, BILA);
  for (const h of [40.8, 37.1, 33.4]) {
    K.box(G, 6.2, 9.1, -1.1, 0, h - 0.2, h, BILA); K.box(G, 6.2, 9.1, -1.1, -1.02, h, h + 0.95, ZAB);
    K.box(G, 6.4, 8.9, -1.25, -1.02, h + 0.55, h + 1.1, ZEL);
  }
  K.okna(G, [L, 0], [SV, 11.95], { pocet: 3, sirka: 1.0, rady: [[41.0, 43.0], [37.3, 39.3]], sklo: SKLO, ram: null, parapet: false });
  // ===== dvorní křídlo
  K.box(G, 0, 1.52, NN, 15.4, D, 40.8, '#cfcabf', { top: '#8d8a84' });
  K.hranol(G, [[1.52, NN], [9.98, NN], [9.98, 15.38], [8.33, 15.37], [8.27, 23.12], [1.52, 23.07]], D, 43.9, ZLUTA, { vicko: STRN });
  K.sedlo(G, 1.52, 8.3, NN, 23.1, 43.9, 2.0, STRN, { osa: 't', valba: [0, 3.2], presah: 0.35, stit: ZLUTA });
  K.okna(G, [1.52, 23.07], [1.52, 15.4], { pocet: 2, sirka: 1.3, rady: [[40.6, 42.3], [37.2, 38.8]], sklo: SKLO, ram: '#c98a3c', ramS: 0.2 });
}
