// Stará louka 336, krémový řadový dům (podle Commons nejspíš Modrá štika, s obchodem v parteru) mezi Krásnou královnou 335 (JZ)
// a druhým krémovým domem 337 (SV). Světle meruňkově krémové průčelí o 4 osách k řece: parter s tmavě zeleným obchodním
// portálem, 1. patro s balkonem s kovaným zábradlím, ve 2. patře okna s trojúhelníkovými frontony, ve 3. patře s maskaronem
// a konzolami, konzolová korunní římsa ~17 m; tmavá břidlicová mansarda se čtyřmi vikýři k ulici a plochým vrškem (~20,8 m).
// Podle fotek z Commons (02 čelně, 01/03 s domem 337), ortofota (světlá plochá střecha vzadu) a laseru DMP 1G
// (chodník ~380,6 m n. m., vršek mansardy ~401,4). Nápisy vynechány.
// Rámec G: s podél ulice od JZ rohu (Krásná královna) k SV, t dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1288.5, 761.1), ANG = Math.atan2(766.2 - 761.1, 1294.7 - 1288.5);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 2, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 2);
  const zs = Math.min(0, Math.min(ul(1), ul(7)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 8.0, D = 13.9;

  const ZED = '#ecd8b6', BILA = '#f4eee0', SOKL = '#9d968b', SKLO = '#3c4550', SKLO2 = '#2e353d';
  const PORTAL = '#3e6450', BRIDL = '#4a5058', PLOCHA = '#6d6a66', KOV = '#3a3a3a';
  const E = 17.0, TOP = 20.8;

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: PLOCHA });
  const A = [0, 0], B = [L, 0], OSY = [1.15, 3.05, 4.95, 6.85];
  const pas = (h, v, k, col = BILA, u0 = 0.05, u1 = L - 0.05) => K.box(G, u0, u1, -k, 0, h, h + v, col);
  // parter: zelený obchodní portál
  K.box(G, 0.1, L - 0.1, -0.2, 0, 0.3, 3.9, PORTAL);
  K.okna(G, A, B, { pozice: [1.6, 4.0, 6.4], pocet: 3, sirka: 1.8, rady: [[0.5, 3.0]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.85, od: 0.22 });
  pas(3.9, 0.4, 0.22, '#ece8dc');
  pas(4.3, 0.3, 0.15);
  // patra
  const RADY = [[5.1, 7.1], [8.8, 10.7], [12.6, 14.5]];
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 0.95, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.17, parapet: true, pricle: '#f6f3ea' });
  K.box(G, 0.4, L - 0.4, -0.7, 0, 4.75, 4.95, BILA);                                   // balkon 1. patra
  for (let s = 0.5; s < L - 0.45; s += 0.22) K.box(G, s - 0.025, s + 0.025, -0.68, -0.64, 4.95, 5.75, KOV);
  K.box(G, 0.45, L - 0.45, -0.7, -0.62, 5.75, 5.85, KOV);
  for (const u of OSY) {
    K.profil(G, [u - 0.75, 0], [u + 0.75, 0], [[0, 11.0], [1.5, 11.0], [0.75, 11.6]], 0.16, BILA, { od: 0 });   // frontony 2. patra
    K.box(G, u - 0.2, u + 0.2, -0.12, 0, 14.75, 15.3, BILA);                                                    // maskarony 3. patra
    K.box(G, u - 0.7, u + 0.7, -0.15, 0, 12.15, 12.35, BILA);
  }
  pas(7.9, 0.25, 0.12); pas(11.9, 0.2, 0.1);
  for (let u = 0.35; u < L - 0.2; u += 0.7) K.box(G, u - 0.12, u + 0.12, -0.45, 0, 15.8, 16.4, BILA);              // konzoly
  pas(16.4, 0.6, 0.55, BILA, 0, L);
  // zadní strana do svahu
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.n[1] < 0.7) continue;
    K.okna(G, e.A, e.B, { pocet: 2, sirka: 0.9, rady: RADY, sklo: SKLO, ram: null, parapet: false, okraj: 1.0 });
  }
  // břidlicová mansarda se čtyřmi vikýři
  K.mansarda(G, 0.05, L - 0.05, 0.1, D - 0.3, E, TOP - E - 0.4, 1.3, 0.4, BRIDL, { presah: 0.2 });
  for (const s of OSY) K.vikyr(G, s, 0.45, Math.PI, 1.3, 1.5, E + 0.4, 1.6, '#3f454c', BRIDL, { ram: BILA });
  K.box(G, 1.8, 2.5, 7.5, 8.2, TOP - 0.2, TOP + 1.4, '#d8cdb4', { top: '#4e4a45' });   // komín
}
