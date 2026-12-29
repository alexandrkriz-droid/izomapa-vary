// Zahradní 839: okrový neorenesanční řadový dům, 6 os (2+2+2), střední rizalit, obchodní parter, 3 patra a podkroví.
// Od mapy je vidět zadní polovina střechy: za hřebenem bílá plochá nástavba po celé šířce, za ní snížená terasa s dřevěnou
// podlahou, pergolou a světlým plechem u kraje k č. p. 898, pod ní hladká krémová zadní stěna (okna odhad). Podle fotek 105, 107, 114,
// ortofota a laseru DMP 1G (celá zadní polovina rovně 21,8–21,9 m nad ulicí).
// Rámec G: s podél ulice od JV rohu (č. p. 898) k SZ (č. p. 532), t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(951.89, 1535.99), Q = w(940.7, 1545.91), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(ul(1), ul(13.9)) - M.g, G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.8);
  const L = 14.95, D = 14.2, A = [0, 0], B = [L, 0], ZA = [L, D], ZB = [0, D];
  // střecha z příčného řezu [[t, h], …] protažená podél s0..s1, boky (štítové zdi) od výšky e
  const rez = (s0, s1, prof, barvy, e, zed) => {
    for (let i = 0; i + 1 < prof.length; i++) {
      const [t0, h0] = prof[i], [t1, h1] = prof[i + 1];
      K.quad('R', G, [s0, t0, h0], [s1, t0, h0], [s1, t1, h1], [s0, t1, h1], barvy[i]);
      for (const s of [s0, s1]) K.quad('X', G, [s, t0, e], [s, t1, e], [s, t1, h1], [s, t0, h0], zed);
    }
  };
  const komin = (s, t, a, b, h0, h1, col) => { K.box(G, s - a / 2, s + a / 2, t - b / 2, t + b / 2, h0, h1, col); K.box(G, s - a / 2 - 0.08, s + a / 2 + 0.08, t - b / 2 - 0.08, t + b / 2 + 0.08, h1 - 0.25, h1, K.sv(col, 0.85), { top: '#4a4744' }); };
  const balkon = (u0, u1, h, k, deska, zab) => { K.box(G, u0, u1, -k, 0, h - 0.25, h, deska); for (const u of [u0 + 0.25, u1 - 0.25]) K.box(G, u - 0.12, u + 0.12, -k * 0.7, 0, h - 0.8, h - 0.25, deska); K.box(G, u0, u1, -k, -k + 0.06, h, h + 0.95, zab); for (const u of [u0, u1 - 0.06]) K.box(G, u, u + 0.06, -k, 0, h, h + 0.95, zab); };
  const ZED = '#dcc391', SVET = '#e8d5a9', ZAD = '#e9dfc8', SOKL = '#a39c90', BRID = '#54555a', SKLO = '#3b4552', SKLO2 = '#2c343e', BILA = '#f1ede3', VYL = '#7c4a30', ZAB = '#3a3b3e', DVERE = '#4a3426';
  const E = 16.8, H = 21.8, P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.35);
  const PO = [A, B, [L, D], [-1, D]];
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZAD, { vicko: BRID });
  K.box(G, 0, L, -0.02, 0.1, 0.5, E, ZED);                                             // okrové průčelí, zadní stěna světlejší
  // střecha: přední sedlová polovina, bílá plochá nástavba, zadní terasa s atikou
  rez(0, L, [[-0.45, E], [7.0, H + 0.1], [7.05, H]], [BRID, BRID], E, ZAD);
  K.hranol(G, [[-0.5, 7], [L, 7], [L, 10.9], [-0.8, 10.9]], E, H, ZAD, { vicko: '#f4f3ee' });
  K.hranol(G, [[-0.8, 10.9], [L, 10.9], [L, D], [-1, D]], E, H - 1.1, ZAD, { vicko: '#7f7267' });
  K.box(G, -1, L, D - 0.22, D, H - 1.1, H - 0.2, ZAD, { top: BILA });
  K.box(G, 0.25, 4.0, 10.95, D - 0.25, H - 1.1, H - 0.75, '#c3c6c6');                 // světlý plech u č. p. 898
  K.box(G, 0.3, 2.2, 11.0, 12.8, H - 0.8, H - 0.1, '#7a6256');
  K.okna(G, [L - 0.3, 10.9], [4.2, 10.9], { pocet: 4, sirka: 1.7, rady: [[H - 1.05, H - 0.2]], sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false });
  for (const s of [5.0, 7.4, 9.8, 12.2, 14.4]) { K.box(G, s - 0.07, s + 0.07, 10.9, D - 0.1, H + 0.15, H + 0.3, '#e9e6de'); K.box(G, s - 0.07, s + 0.07, D - 0.24, D - 0.1, H - 1.1, H + 0.2, '#e9e6de'); }
  K.box(G, 4.9, 14.5, D - 0.24, D - 0.1, H + 0.15, H + 0.3, '#e9e6de');
  for (const [s, t] of [[9.0, 12.7], [11.0, 12.3]]) K.box(G, s - 0.4, s + 0.4, t - 0.4, t + 0.4, H - 1.1, H - 0.4, '#d9d6ce');
  komin(2.6, 7.4, 1.3, 0.6, H - 1, H + 1.4, '#cfcac0'); komin(5.6, 7.3, 0.6, 0.6, H - 1, H + 1.1, '#cfcac0'); K.box(G, 1.6, 2.4, 9.3, 10.2, H, H + 0.5, '#86888a');
  // římsy
  K.rimsa(G, PO, E - 0.7, 0.35, 0.15, SVET); K.box(G, 0, L, -0.6, 0, E - 0.35, E, SVET);
  // zadní stěna: 5 os
  K.okna(G, ZA, ZB, { pozice: [1.6, 4.4, 7.4, 10.4, 13.3], pocet: 5, sirka: 1.05, rady: [[4.8, 6.7], [8.9, 10.7], [12.7, 14.4], [17.3, 18.9]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: true, od: 0.08 });
  K.okna(G, ZA, ZB, { pozice: [7.4], pocet: 1, sirka: 1.0, rady: [[2.7, 3.9]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, od: 0.08 });
  // průčelí
  const OSY = [1.7, 3.75, 6.6, 8.2, 11.1, 13.1];
  K.box(G, 4.9, 10.1, -0.18, 0, 0.5, E - 0.6, ZED);
  const okno = (pz, rady, o = {}) => K.okna(G, A, B, { pozice: pz, pocet: pz.length, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.14, pricle: BILA, parapet: false, ...o });
  okno([1.7, 3.75, 11.1, 13.1], [[4.7, 6.9], [8.9, 10.8], [12.7, 14.5]]); okno([6.6, 8.2], [[4.4, 6.9], [12.7, 14.5]], { od: 0.22 }); okno([6.6, 8.2], [[8.9, 10.5]], { od: 0.22, oblouk: 'pul' });
  okno([2.8, 12.2], [[0.7, 3.0]], { sirka: 2.8, sklo: SKLO2, ram: VYL, pricle: null, sviti: 0.8 });
  for (const u of [6.4, 9.0]) K.dvere(G, A, B, u, 1.1, 2.9, { barva: DVERE, ram: VYL, ramS: 0.15, od: 0.22 });
  for (const h of [3.7, 7.7, 11.5]) K.box(G, 0, L, -0.26, 0, h, h + 0.3, SVET);
  for (const u of [0.25, 5.1, 9.9, L - 0.25]) K.box(G, u - 0.25, u + 0.25, -0.28, 0, 3.9, E - 0.6, SVET);
  balkon(5.6, 9.4, 4.2, 1.1, SVET, ZAB);
  for (const u of OSY) K.vikyr(G, u, 0.35, Math.PI, 1.1, 3.6, E + 0.1, 1.9, BILA, BRID, { ram: null });
}
