// Zámecký vrch 674: malý koncový dům jižní fronty ulice vedle čp. 871, za ním dvorní budova (4381e047). Na fotkách prakticky není
// vidět, fasáda (světle růžová s bílými šambránami, přízemí + 4 patra) je odhad podle růžové řady na fotce 01 a souseda čp. 871.
// Valbová červenohnědá střecha podle ortofota (skvrnitá krytina) a laseru DMP 1G (okap ~33,6 m, hřeben ~37,4 m mapy, tj. ~18 a ~22 m
// nad ulicí). Rámec G: s podél uličního průčelí (SV) od V k čp. 871 (Z), t dovnitř (JZ), h nad ulicí.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const O = [1367.2 - OX, 1157.7 - OY], ANG = Math.atan2(1164.1 - 1157.7, 1357.5 - 1367.2);
  const Z0 = 20.4, G = K.ramec(O[0], O[1], Z0, ANG), DNO = Math.min(M.b - Z0, -4), L = 11.62;
  const ZED = '#e0bfb3', BILA = '#efeae2', SOKL = '#b9aea4', SKLO = '#46525f', STR = '#8a5145', KOM = '#a8705a';
  const EP = 3.9, E = 17.9, V = 4.0;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.25);
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false }); K.hranol(G, P, 0.5, E, ZED, { vicko: STR });
  K.rimsa(G, P, EP - 0.3, 0.3, 0.12, BILA); K.rimsa(G, P, E - 0.4, 0.4, 0.3, BILA);
  const ts = P.map((p) => p[1]), D = Math.max(...ts);
  K.sedlo(G, 0, L, 0, D, E, V, STR, { valba: [3.4, 1.6], presah: 0.3 });
  for (const [s, t] of [[8.8, 4.6], [3.6, 2.8]]) K.box(G, s - 0.3, s + 0.3, t - 0.4, t + 0.4, E + 2.0, E + V + 0.8, KOM, { top: '#5b4a42' });
  const R = [[4.6, 6.5], [8.0, 9.9], [11.3, 13.1], [14.5, 16.2]], o = { sirka: 1.0, sklo: SKLO, ram: BILA, ramS: 0.17, pricle: BILA };
  const A = [0, 0], B = [L, 0], OSY = [1.5, 4.35, 7.2, 10.05];
  K.okna(G, A, B, { ...o, pozice: OSY, pocet: 4, rady: R }); K.okna(G, A, B, { ...o, pozice: OSY.slice(0, 3), pocet: 3, rady: [[1.3, 3.0]], oblouk: 'seg' });
  K.dvere(G, A, B, OSY[3], 1.2, 2.8, { h0: 0, barva: '#5a3a30', ram: BILA, ramS: 0.2 });
  for (const h of [7.3, 10.7, 13.9]) K.box(G, 0.05, L - 0.05, -0.1, 0, h, h + 0.15, BILA);
  for (const u of OSY) K.box(G, u - 0.75, u + 0.75, -0.18, 0, 6.8, 6.95, BILA);
  for (const e of K.hrany(G, P)) {                                   // volný JV štít; zadní stěnu celou kryje dvorní budova
    if (e.L < 3) continue;
    if (e.n[0] < -0.6) K.okna(G, e.A, e.B, { ...o, pocet: 2, okraj: 1.4, rady: R, ramS: 0.13 });
  }
}
