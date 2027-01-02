// Velký okrový dům bez adresy na východním konci dolní severní řady (Kolmá). Čtyři podlaží, hladký žlutý západní štít bez oken s nárožními
// kvádry, zašlé okrové průčelí do ulice s kordony a mělkým rizalitem, červená plechová valbová střecha se dvěma špičatými
// nástavci nad okapem do ulice, k východu nižší přístavek s pultovou střechou. Podle fotky 020 (Z stěna, střecha, průčelí ve stínu),
// orta a laseru. Nejnovější ortofoto ukazuje střechu zchátralou (na Z straně velký tmavý otvor) – v modelu je střecha celá.
// Rámec G: s podél ulice od JZ rohu na V, t do svahu, h = výška v mapě (m n. m. − 383).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1724.04, 998.52), G = K.ramec(O[0], O[1], 0, Math.atan2(9.95, 34.28)), D = M.b - 1.5;
  const ZED = '#bd9a62', ZAPAD = '#e3cd8c', RIM = '#ab8a58', SVETLA = '#d3bc8c', SOKL = '#8d8068', SKLO = '#39404a', STR = '#a3483a', STR2 = '#8f4438', DVERE = '#4a3426';
  const E = 47.9, HR = 51.4, SE = 28.65, W2 = 14.2;
  const plocha = (pts, col) => { for (let i = 1; i + 1 < pts.length; i++) K.tri('X', G, pts[0], pts[i], pts[i + 1], col); };
  // hlavní hmota
  const PM = [[0, 0], [SE, 0], [SE, W2], [0, W2]];
  K.hranol(G, PM, D, 32.8, SOKL, { vicko: false });
  K.hranol(G, PM, 32.8, E, ZED, { vicko: STR2 });
  plocha([[-0.03, 0, D], [-0.03, 0, E], [-0.03, W2, E], [-0.03, W2, D]], ZAPAD);
  K.rimsa(G, PM, E - 0.45, 0.45, 0.35, SVETLA);
  K.valba(G, 0, SE, 0, W2, E, HR - E, STR, { valba: [7.6, 7.6], presah: 0.55 });
  // severní a východní přístavky
  K.hranol(G, [[SE, 4.4], [35.66, 4.4], [35.63, 10.25], [31.21, 10.33], [31.24, 12.13], [SE, 12.14]], D, 47.3, ZED, { vicko: STR2 });
  K.valba(G, SE - 3, 35.65, 4.4, 10.3, 47.3, 1.6, STR2, { valba: [0, 2.9], presah: 0.4, stit: false });
  K.box(G, SE, 35.68, 0, 4.4, D, 44.4, ZED);
  K.quad('R', G, [SE, -0.35, 44.4], [36.0, -0.35, 44.4], [36.0, 4.4, 45.2], [SE, 4.4, 45.2], '#a8594c', [0, 0, 0, 0]);
  plocha([[35.68, 0, 44.3], [35.68, 4.4, 44.3], [35.68, 4.4, 45.1]], ZED);
  // ===== průčelí: mělké rizality s nástavcem střechy
  const A = [0, 0], B = [35.69, 0];
  for (const [s0, s1] of [[11.9, 16.8], [22.05, 25.2]]) {
    K.box(G, s0, s1, -0.3, 0, D, E - 0.45, K.sv(ZED, 1.05));
    K.sedlo(G, s0 - 0.1, s1 + 0.1, -0.45, 6.0, E, 2.2, STR, { osa: 't', valba: [1.0, 0], presah: 0.3, stit: false });
  }
  const pas = (h, v, p, col) => { K.box(G, 0, 35.68, -p, 0, h, h + v, col); for (const [s0, s1] of [[11.9, 16.8], [22.05, 25.2]]) K.box(G, s0 - 0.05, s1 + 0.05, -0.3 - p, -0.3, h, h + v, col); };
  pas(36.3, 0.3, 0.16, RIM); pas(40.1, 0.35, 0.2, SVETLA); pas(43.9, 0.22, 0.12, RIM);
  K.pasy(G, A, [11.9, 0], 33.0, 40.0, 0.6, RIM); K.pasy(G, [16.8, 0], [22.05, 0], 33.0, 40.0, 0.6, RIM);      // bosáž dvou spodních podlaží
  const RADY = [[44.6, 46.5], [41.0, 43.2], [37.2, 39.4]], W = { sirka: 1.15, sklo: SKLO, ram: SVETLA, ramS: 0.18, sviti: 0.12, pricle: '#cfc3a4' };
  const SA = [1.5, 3.75, 6.0, 8.25, 10.5], SB = [18.15, 20.7], SC = [26.7];
  K.okna(G, A, B, { ...W, pozice: [...SA, ...SB, ...SC], pocet: 8, rady: RADY });
  K.okna(G, A, B, { ...W, pozice: [13.2, 15.5, 23.6], pocet: 3, rady: RADY, od: 0.35 });
  K.okna(G, A, B, { ...W, pozice: [30.2, 32.2, 34.2], pocet: 3, rady: [[41.2, 43.1], [37.2, 39.2]] });
  K.okna(G, A, B, { ...W, pozice: [1.5, 3.75, 6.0, 8.25, 10.5], pocet: 5, rady: [[33.7, 35.5]], parapet: false });
  K.dvere(G, A, B, 14.35, 1.6, 36.0, { h0: 32.4, barva: DVERE, ram: SVETLA, ramS: 0.25, od: 0.35, oblouk: 'seg' });
  // západní stěna: nároží s kvádry, jinak hladká; kordony
  for (let h = 33.2; h < E - 1; h += 1.1) for (const t of [0.0, W2 - 0.8]) K.box(G, -0.12, 0, t, t + 0.8, h, h + 0.6, SVETLA);
  for (const [h, v] of [[40.1, 0.35], [36.3, 0.3]]) K.box(G, -0.14, 0, 0, W2, h, h + v, SVETLA);
  // zadní strana
  K.okna(G, [SE, W2], [0, W2], { rozestup: 3.0, sirka: 1.1, rady: RADY, sklo: SKLO, ram: null, parapet: false, sviti: 0.12 });
  K.box(G, 24.0, 24.9, 7.7, 8.6, HR - 2.5, HR + 1.3, '#c9beac', { top: '#4e4a45' });
  for (const s of [4.5, 11, 18]) K.box(G, s, s + 0.35, 3.6, 3.95, 49, 50.3, '#5d3b35');
}
