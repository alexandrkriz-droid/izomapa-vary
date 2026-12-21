// Stará louka 334, dům Maltézský kříž (hotel), řadový dům mezi Zlatým pelikánem 333 (JZ) a Krásnou královnou 335 (SV).
// Hořčicově žluté průčelí o 4 osách k řece: parter s výlohou a vstupem hotelu, 3 patra oken s tyrkysově zelenými okenicemi
// (v 1. patře s nadokenními římsami), kordony, korunní římsa ~16,2 m; sedlová střecha z oranžových tašek s hřebenem podél
// ulice, uprostřed průčelí štítový vikýř se dvěma okny a oculem s křížem (vrchol ~21 m), po stranách dva malé vikýře.
// Vzadu do svahu nižší přístavek. Podle fotek z Commons (01 čelně, 02 štít, 03–06 z nábřeží v řadě), ortofota (oranžová
// střecha) a laseru DMP 1G (chodník ~380,6 m n. m., okap u ulice ~397,0, hřeben ~399,6). Nápisy vynechány.
// Rámec G: s podél ulice od JZ rohu (Zlatý pelikán) k SV, t dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1270.0, 743.0), ANG = Math.atan2(749.4 - 743.0, 1277.7 - 1270.0);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 2, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 2);
  const zs = Math.min(0, Math.min(ul(1), ul(9)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 10.0, D = 12.8;

  const ZED = '#e2c45e', BILA = '#f1e9cf', SOKL = '#9f978a', SKLO = '#3f4b57', SKLO2 = '#2e353d', OKEN = '#3f8a80';
  const TASKY = '#b0603f', PLOCHA = '#6d6a66', DVERE = '#3a3430';
  const E = 16.2;
  const orez = (Q, d, vpred) => {
    const inn = (p) => (vpred ? p[1] <= d : p[1] >= d), out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length];
      if (inn(a)) out.push(a);
      if (inn(a) !== inn(b)) { const k = (d - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * k, d]); }
    }
    return out;
  };
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), PF = orez(P, D, true), PZ = orez(P, D, false);

  // přístavek vzadu do svahu
  K.hranol(G, PZ, DNO, 15.0, '#d8c070', { vicko: PLOCHA });
  K.sedlo(G, 5.4, 10.2, D, 17.6, 15.0, 1.6, TASKY, { osa: 't', presah: 0.2, stit: '#d8c070' });
  // hlavní dům
  K.hranol(G, PF, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, PF, 0.3, E, ZED, { vicko: false });
  const A = [0, 0], B = [L, 0], OSY = [1.5, 3.75, 6.0, 8.3];
  const pas = (h, v, k, col = BILA) => K.box(G, 0.05, L - 0.05, -k, 0, h, h + v, col);
  // parter
  K.okna(G, A, B, { pozice: [2.6, 6.3], pocet: 2, sirka: 2.8, rady: [[0.5, 3.2]], sklo: SKLO2, ram: '#d9d2c0', ramS: 0.15, parapet: false, sviti: 0.85 });
  K.dvere(G, A, B, 9.0, 1.1, 2.9, { barva: DVERE, ram: '#d9d2c0', ramS: 0.15 });
  pas(3.7, 0.5, 0.12, '#e8e0c8');
  // patra s okenicemi
  const RADY = [[5.2, 7.1], [8.6, 10.5], [12.0, 13.9]];
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 0.95, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.12, parapet: true, pricle: '#f4f2ea' });
  for (const u of OSY) for (const [h0, h1] of RADY) for (const x of [-0.85, 0.85]) K.box(G, u + x - 0.28, u + x + 0.28, -0.1, 0, h0 - 0.05, h1 + 0.05, OKEN);
  for (const u of OSY) K.box(G, u - 0.75, u + 0.75, -0.2, 0, 7.4, 7.6, BILA);                     // nadokenní římsy 1. patra
  pas(4.6, 0.2, 0.12); pas(11.2, 0.2, 0.12); pas(14.6, 0.3, 0.1);
  K.rimsa(G, PF, E - 0.5, 0.5, 0.4, BILA);
  // střecha: sedlo podél ulice, štítový vikýř uprostřed, dva malé vikýře
  K.sedlo(G, 0, L, 0, D, E, 3.4, TASKY, { presah: 0.3, stit: ZED });
  const g0 = 2.45, g1 = 7.35, gw = g1 - g0, HG = E + 4.8;
  K.box(G, g0, g1, 0, 3.6, E, E + 2.2, ZED);
  K.profil(G, [g0, 0], [g1, 0], [[0, E + 2.2], [gw, E + 2.2], [gw / 2, HG]], 0.3, ZED, { od: 0 });
  K.lem(G, [g0, 0], [g1, 0], [[0, E + 2.2], [gw / 2, HG], [gw, E + 2.2]], BILA, 0.14, 0.4, -0.08);
  K.sedlo(G, g0, g1, -0.2, 4.4, E + 2.2, HG - E - 2.2, TASKY, { osa: 't', presah: 0.25, stit: false });
  K.box(G, g0 - 0.1, g1 + 0.1, -0.2, 0, E + 2.05, E + 2.25, BILA);
  K.okna(G, [g0, 0], [g1, 0], { pozice: [1.5, 3.4], pocet: 2, sirka: 0.85, rady: [[E + 0.4, E + 1.9]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: '#f4f2ea' });
  for (const u of [1.5, 3.4]) for (const x of [-0.75, 0.75]) K.box(G, g0 + u + x - 0.25, g0 + u + x + 0.25, -0.1, 0, E + 0.35, E + 1.95, OKEN);
  {                                                                     // oculus s maltézským křížem
    const uc = gw / 2, hc = E + 3.3, kruh = Array.from({ length: 12 }, (_, i) => [uc + Math.cos(i / 12 * Math.PI * 2) * 0.45, hc + Math.sin(i / 12 * Math.PI * 2) * 0.45]);
    K.profil(G, [g0, 0], [g1, 0], kruh, 0.06, BILA, { od: 0.02 });
    K.box(G, g0 + uc - 0.05, g0 + uc + 0.05, -0.12, 0, hc - 0.3, hc + 0.3, '#a8433a');
    K.box(G, g0 + uc - 0.3, g0 + uc + 0.3, -0.12, 0, hc - 0.05, hc + 0.05, '#a8433a');
  }
  for (const s of [1.1, 8.8]) K.vikyr(G, s, 1.6, Math.PI, 0.9, 1.2, E + 0.9, 0.9, ZED, TASKY, { ram: BILA });
  K.box(G, 7.6, 8.3, 7.5, 8.2, E + 2.5, E + 4.6, '#e8e2d4', { top: '#4e4a45' });   // komín
}
