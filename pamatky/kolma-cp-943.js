// Kolmá 943: samostatný činžovní dům na severní straně horní části ulice. Čtyři podlaží, západní průčelí členěné na okrový jižní rizalit
// a světlejší severní pole, sdružená okna v bílých rámech, výrazné kordony. Cihlově červená střecha: západní trakt s mansardou a plochým
// vrškem (vikýře s obloučkem), východní díl se sedlem a třemi obloučkovými vikýři do ulice, na V straně světlá štítová zeď s atikou.
// Podle fotek 019 a 184_horni (pohled od Z), orta a laseru. Jižní průčelí není na žádné fotce čelně – odhad podle západního.
// Rámec G: s podél ulice od JZ rohu na V, t do svahu, h = výška v mapě (m n. m. − 389, tak sedí ulice v mapě).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1856.36, 1016.57), G = K.ramec(O[0], O[1], 0, Math.atan2(1.24, 14.09)), D = M.b - 1.5;
  const OKR = '#cba36f', SVE = '#dfcda6', BILA = '#f2eee2', KORD = '#a07a54', SOKL = '#8f7f6a', STIT = '#d8d2c4', SKLO = '#3b4552', STR = '#98453d', STR2 = '#8a4740';
  const E = 63.5, TOP = 67.4, L = 14.14, W = 11.9, SX = 4.3, TR = 6.0;
  const plocha = (pts, col) => { for (let i = 1; i + 1 < pts.length; i++) K.tri('X', G, pts[0], pts[i], pts[i + 1], col); };
  const str = (B, col) => K.quad('R', G, ...B, col, [1, TOP, E, 0]);
  const P = [[0, 0], [L, 0], [L, W], [0, W]];
  K.hranol(G, P, D, 50.3, SOKL, { vicko: false });
  K.hranol(G, P, 50.3, E, OKR, { vicko: STR2 });
  plocha([[-0.03, 5.3, 48], [-0.03, 5.3, E], [-0.03, W, E], [-0.03, W, 48]], SVE);
  plocha([[L + 0.03, 0, 50], [L + 0.03, W, 50], [L + 0.03, W, E], [L + 0.03, 0, E]], STIT);
  K.box(G, -0.25, 0, 0, 5.3, D, E - 0.5, OKR);                                                         // jižní rizalit Z průčelí
  const pas = (h, v, p, col) => { K.box(G, -0.25 - p, L, -p, 0, h, h + v, col); K.box(G, -0.25 - p, 0, -p, 5.3 + p, h, h + v, col); K.box(G, -p, 0, 5.3, W, h, h + v, col); };
  pas(52.3, 0.3, 0.16, KORD); pas(55.9, 0.3, 0.16, KORD); pas(59.5, 0.3, 0.2, KORD); pas(E - 0.5, 0.5, 0.4, BILA);
  // okna
  const RADY = [[60.4, 62.5], [56.8, 58.9], [53.2, 55.3]], o = { sirka: 1.0, sklo: SKLO, ram: BILA, ramS: 0.2, pricle: BILA };
  K.okna(G, [-0.25, 5.3], [-0.25, 0], { ...o, pozice: [2.05, 3.25], pocet: 2, rady: [...RADY, [49.6, 51.5]] });
  K.okna(G, [0, W], [0, 5.3], { ...o, pozice: [1.1, 2.3, 4.5, 5.7], pocet: 4, rady: [...RADY, [49.6, 51.5]], od: 0.07 });
  const OS = [1.4, 2.6, 5.5, 7.6, 9.7, 11.4, 12.6];
  K.okna(G, [0, 0], [L, 0], { ...o, pozice: OS, pocet: 7, rady: RADY });
  K.dvere(G, [0, 0], [L, 0], 7.6, 1.3, 52.2, { h0: 49.6, ram: BILA, ramS: 0.2 });
  for (const [s, h] of [[7.6, 56.6], [7.6, 60.2]]) { K.box(G, s - 1.1, s + 1.1, -0.9, 0, h - 0.2, h, BILA); K.box(G, s - 1.1, s + 1.1, -0.9, -0.82, h, h + 0.95, '#35363a'); }
  K.okna(G, [L, W], [0, W], { rozestup: 2.8, sirka: 1.0, rady: RADY, sklo: SKLO, ram: null, parapet: false });
  // střecha západního traktu: mansarda na tři strany, plochý vršek
  const A0 = [[-0.45, -0.35], [SX, -0.35], [SX, W + 0.3], [-0.45, W + 0.3]], I0 = [[1.0, 1.1], [SX, 1.1], [SX, W - 1.0], [1.0, W - 1.0]], T = 66.9;
  for (const i of [0, 2, 3]) { const j = (i + 1) % 4; str([[...A0[i], E], [...A0[j], E], [...I0[j], T], [...I0[i], T]], STR); }
  str([[0.85, 0.95, T], [SX + 0.1, 0.95, TOP], [SX + 0.1, W - 0.85, TOP], [0.85, W - 0.85, T]], K.sv(STR, 1.06));
  plocha([[SX, 1.1, E], [SX, W - 1, E], [SX, W - 1, TOP], [SX, 1.1, TOP]], STR2); plocha([[SX, -0.3, E], [SX, 1.1, E], [SX, 1.1, T]], STR2);
  // střecha východního dílu
  const hr = 67.1, hk = (t) => t < TR ? E + (hr - E) * t / TR : E + (hr - E) * (W - t) / (W - TR);
  str([[SX, -0.35, hk(-0.35)], [L, -0.35, hk(-0.35)], [L, TR, hr], [SX, TR, hr]], STR2);
  str([[SX, W + 0.3, hk(W + 0.3)], [L, W + 0.3, hk(W + 0.3)], [L, TR, hr], [SX, TR, hr]], K.sv(STR2, 0.92));
  K.profil(G, [L, 0], [L, W], [[0, E - 0.2], [W, E - 0.2], [W, E + 0.5], [TR, hr + 0.5], [0, E + 0.5]], 0.4, STIT, { od: -0.38 });   // V štít s atikou
  // vikýře s obloučkem
  const vik = (g, u, t0, wd, d) => {
    const v = 1.75, ob = [[0, E], [wd, E], [wd, E + v]]; for (let i = 1; i < 8; i++) { const k = i / 8; ob.push([wd * (1 - k), E + v + Math.sin(Math.PI * k) * 0.55]); } ob.push([0, E + v]);
    K.profil(g, [u - wd / 2, t0], [u + wd / 2, t0], ob, d, BILA, { od: -d, bok: STR });
    K.okna(g, [u - wd / 2, t0], [u + wd / 2, t0], { pocet: 1, sirka: wd * 0.58, rady: [[E + 0.35, E + 1.6]], oblouk: 'seg', sklo: SKLO, ram: null, parapet: false });
  };
  const GW = G.sub(0, W, -Math.PI / 2);                                                                // Z stěna: s od S k J, t dovnitř
  for (const u of [1.9, 4.2, 6.4, 9.4]) vik(GW, u, -0.3, 1.45, 1.9);
  for (const s of [7.0, 9.4, 11.8]) vik(G, s, 0.3, 1.4, 2.8);
  vik(G, 2.1, -0.2, 1.45, 1.8);
  for (const s of [7.0, 11.6]) K.box(G, s - 0.7, s + 0.7, 8.6, W - 0.3, E + 0.5, E + 2.4, '#c9b7ab', { top: STR2 });
  K.box(G, 5.0, 6.4, 5.6, 6.2, hr - 0.5, hr + 1.1, '#cfc4b4', { top: '#4e4a45' });
}
