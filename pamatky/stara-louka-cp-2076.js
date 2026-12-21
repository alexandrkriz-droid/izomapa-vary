// Stará Louka 2076: nízký obchodní pavilon jižně od nárožního domu Dalibor čp. 326. Přízemní pás obchodů obložený krémovým
// kamenem s výlohami, roletami a světlou markýzou k ulici; u čp. 326 dvoupodlažní hmota se zaobleným jižním čelem
// (oblá fasáda s reklamními plochami, nápisy vynechány) a plochou střechou s terasou a zábradlím (na ortofotu světlý
// půlkruh). Jižní nízká část navazuje na dům bez adresy (b69c65d9).
// Podle levého okraje fotky z Commons 01 u čp. 326 (oblá hmota zhruba do výšky parapetů 1. patra Daliboru), ortofota a laseru
// DMP 1G (medián 6 m; p90 19 m patří okraji sousedního 326). Detaily parteru jsou odhad, jistota přiřazení fotky nízká.
// Rámec G: s podél ulice od jižního rohu (u b69c65d9) k severnímu (u 326), t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1211.32, 666.64), ANG = Math.atan2(684.08 - 666.64, 1220.08 - 1211.32);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(2), ul(10), ul(18)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 19.52;

  const KAMEN = '#e2d8c4', KAMEN2 = '#d3c8b2', SKLO2 = '#2c343e', ROLETA = '#6b6862', STRECHA = '#9a968c', ZAB = '#3a3c3f';
  const H0 = 4.3, H1 = 7.6;

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, H0, KAMEN, { vicko: STRECHA });
  K.rimsa(G, P, H0 - 0.35, 0.35, 0.2, KAMEN2);

  // parter k ulici: výlohy a rolety, světlá markýza
  const A = [0, 0], B = [L, 0];
  K.okna(G, A, B, { pozice: [1.6, 4.1, 6.6, 9.1], pocet: 4, sirka: 2.0, rady: [[0.3, 3.2]], sklo: ROLETA, ram: KAMEN2, ramS: 0.15, parapet: false, sviti: 0 });
  K.okna(G, A, B, { pozice: [12.4, 15.2, 18.0], pocet: 3, sirka: 2.2, rady: [[0.3, 3.2]], sklo: SKLO2, ram: KAMEN2, ramS: 0.15, parapet: false, sviti: 0.8 });
  K.box(G, 10.8, 19.3, -1.4, 0, 3.3, 3.55, '#e8e2d2');

  // dvoupodlažní hmota u čp. 326 se zaobleným jižním čelem
  const R = 3.3, sc = 14.0, tc = 3.45, obr = [];
  for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 - i / 10 * Math.PI; obr.push([sc + Math.cos(a) * R, tc + Math.sin(a) * R]); }
  obr.reverse();
  const Q = [[sc, tc - R], [L - 0.05, tc - R], [L - 0.05, tc + R], ...obr.slice(0, -1)];
  K.hranol(G, Q, H0, H1, KAMEN, { vicko: STRECHA });
  K.rimsa(G, Q, H1 - 0.3, 0.3, 0.15, KAMEN2);
  for (const e of K.hrany(G, Q)) if (e.divak > -0.2 && e.L < 1.5) K.okna(G, e.A, e.B, { pocet: 1, sirka: e.L * 0.6, rady: [[H0 + 0.5, H1 - 0.7]], sklo: '#5a6470', ram: null, parapet: false, sviti: 0.3 });
  K.okna(G, [sc, tc - R], [L, tc - R], { pocet: 2, sirka: 1.6, rady: [[H0 + 0.6, H1 - 0.7]], sklo: '#5a6470', ram: KAMEN2, ramS: 0.1, parapet: false });
  // zábradlí terasy na nízké střeše jižní části
  K.box(G, 0.4, sc - R - 0.2, 0.3, 0.36, H0, H0 + 1.0, ZAB);
}
