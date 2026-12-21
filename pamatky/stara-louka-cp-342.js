// Stará louka 342, dům Dobrý pastýř (Guter Hirt), řadový dům mezi domem Madrid 341 (JZ) a lázeňským domem Elefant 343 (SV).
// Světle mátové průčelí o 4 osách k řece: parter s prosklenou kavárnou a světlou markýzou, nad ním 4 patra oken s bílými
// šambránami (1. a 2. patro s nadokenními římsami, nad 1. patrem pás s nápisem – nápis vynechán), konzolová korunní římsa
// se zubořezem ve stejné výšce jako u Madridu (~19,3 m), tmavě šedá valbová střecha se třemi plechovými vikýři k ulici.
// Podle fotek z Commons (03 čelně s Madridem, 01–02 čelně, 05 řada), ortofota (šedá valba, hřeben do hloubky) a laseru DMP 1G
// (vrchol ~402,5 m n. m., chodník ~380,4). Rámec G: s podél ulice od JZ rohu (Madrid) k SV, t dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1352.6, 810.1), ANG = Math.atan2(815.6 - 810.1, 1359.2 - 1352.6);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 2, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 2);
  const zs = Math.min(0, Math.min(ul(1), ul(7)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 8.6, D = 13.7;

  const ZED = '#dfe5cd', BILA = '#f2efe4', BILA2 = '#e8e6d8', SOKL = '#a39d90', SKLO = '#3f4b57', SKLO2 = '#2e353d';
  const STRECHA = '#4f555c', PLECH = '#3a4047', MARK = '#e6e3da', RAM = '#2f3236';
  const E = 19.3;

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: false });

  const A = [0, 0], B = [L, 0], OSY = [1.5, 3.35, 5.2, 7.05];
  const pas = (h, v, k, col = BILA, u0 = 0.1, u1 = L - 0.1) => K.box(G, u0, u1, -k, 0, h, h + v, col);
  // parter: prosklená kavárna, světlá markýza
  K.okna(G, A, B, { pozice: [2.6, 6.4], pocet: 2, sirka: 3.3, rady: [[0.4, 3.0]], sklo: SKLO2, ram: RAM, ramS: 0.12, parapet: false, sviti: 0.9 });
  K.quad('X', G, [0.6, -0.1, 3.7], [L - 0.6, -0.1, 3.7], [L - 0.6, -1.5, 3.2], [0.6, -1.5, 3.2], MARK);
  pas(3.9, 0.3, 0.12);
  // patra
  const RADY = [[5.0, 6.65], [8.65, 10.25], [12.3, 13.95], [15.65, 17.3]];
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 0.95, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.2, parapet: true, pricle: '#f4f2ea' });
  for (const u of OSY) for (const h of [6.85, 10.45]) K.box(G, u - 0.75, u + 0.75, -0.22, 0, h, h + 0.22, BILA);   // nadokenní římsy
  K.box(G, 2.5, 4.3, -0.6, 0, 4.6, 4.75, BILA2);                                                                   // balkonek 1. patra
  K.box(G, 2.5, 4.3, -0.6, -0.55, 4.75, 5.55, '#8a8c8a');
  pas(7.3, 0.9, 0.05, BILA2); pas(8.2, 0.15, 0.15);                                                                // pás s nápisem (bez nápisu)
  pas(11.0, 0.2, 0.2); pas(14.5, 0.2, 0.18);
  pas(17.8, 0.55, 0.06, BILA2);                                                                                    // vlys s ornamentem
  for (let u = 0.3; u < L - 0.2; u += 0.42) K.box(G, u - 0.07, u + 0.07, -0.4, 0, 18.4, 18.9, BILA);               // konzoly
  pas(18.9, 0.4, 0.55, BILA, 0, L);

  // zadní strana do svahu: okna po patrech
  for (const e of K.hrany(G, P)) {
    if (e.L < 3 || e.n[1] < 0.7) continue;
    K.okna(G, e.A, e.B, { pocet: 3, sirka: 0.9, rady: RADY, sklo: SKLO, ram: null, parapet: false, okraj: 1.0 });
  }

  // tmavá valba s hřebenem do hloubky, tři plechové vikýře k ulici
  K.sedlo(G, 0, L, 0, D - 0.2, E + 0.1, 3.0, STRECHA, { osa: 't', valba: [3.2, 0], presah: 0.25, stit: ZED });
  for (const s of [1.7, 4.3, 6.9]) {
    K.box(G, s - 0.6, s + 0.6, 0.9, 2.3, E + 0.3, E + 1.9, PLECH);
    K.okna(G, [s - 0.6, 0.9], [s + 0.6, 0.9], { pocet: 1, sirka: 0.65, rady: [[E + 0.55, E + 1.6]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
    K.sedlo(G, s - 0.6, s + 0.6, 0.75, 2.3, E + 1.9, 0.55, PLECH, { osa: 't', presah: 0.08, stit: PLECH });
  }
  K.box(G, 5.4, 6.2, 6.2, 7.0, E + 1.8, E + 3.6, '#e2ddd0', { top: '#4e4a45' });   // komín
}
