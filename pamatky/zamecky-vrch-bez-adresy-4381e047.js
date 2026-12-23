// Dvorní budova bez adresy za čp. 674 a 871 (Zámecký vrch): bez fotky, celý model je odhad podle ortofota a laseru DMP 1G.
// Jižní část má sedlovou střechu (hřeben Z–V, ~37,3 m mapy) se dvěma malými vikýři k JZ, severní část k čp. 674 je nižší s plochou
// terasou (~33,3 m mapy) a drobnými nástavbami. Fasáda světle smetanová s jednoduchými okny jako zadní stěny sousedů.
// Rámec G: s podél JZ stěny od Z k V, t dovnitř (k čp. 674), h nad úzkým dvorem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const O = [1350.0 - OX, 1145.5 - OY], ANG = Math.atan2(1141.5 - 1145.5, 1356.0 - 1350.0);
  const Z0 = 24.3, G = K.ramec(O[0], O[1], Z0, ANG), DNO = Math.min(M.b - Z0, -4), L = 7.21, D = 5.8;
  const ZED = '#e2d5c0', BILA = '#efeae0', SKLO = '#46525f', STR = '#a06f5e', TER = '#a39a90', SOKL = '#b5ab9d';
  const E = 14.9, V = 3.0, HT = 13.9;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false }); K.hranol(G, P, 0.4, HT, ZED, { vicko: TER });
  K.rimsa(G, P, HT - 0.1, 0.35, 0.08, BILA, { top: TER });
  K.box(G, 0, L, 0, D, HT - 0.1, E, ZED);
  K.sedlo(G, 0, L, 0, D, E, V, STR, { presah: 0.3, stit: ZED });
  for (const s of [2.1, 5.1]) K.vikyr(G, s, 0.7, Math.PI, 1.2, 1.8, E + 0.35, 1.15, BILA, STR, { ram: BILA });
  K.box(G, 3.3, 3.9, 3.4, 4.0, E + 2.0, E + V + 1.0, '#a8705a', { top: '#5b4a42' });
  K.box(G, 0.6, 2.8, 7.4, 9.4, HT, HT + 1.6, ZED, { top: TER }); K.box(G, 4.4, 5.4, 6.8, 7.6, HT, HT + 0.9, '#c9c4ba');
  const R = [[1.4, 3.1], [4.7, 6.4], [8.0, 9.7], [11.4, 13.0]], o = { sirka: 0.95, sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA };
  for (const e of K.hrany(G, P)) {
    if (e.L < 3 || e.n[1] > 0.5) continue;                           // k čp. 674 bez oken
    if (e.n[1] < -0.6) { K.okna(G, e.A, e.B, { ...o, pocet: 3, okraj: 0.9, rady: R }); continue; }
    K.okna(G, e.A, e.B, { ...o, pocet: Math.max(1, Math.round(e.L / 3.4)), okraj: 1.3, rady: e.n[0] > 0 ? R : R.slice(2) });
  }
}
