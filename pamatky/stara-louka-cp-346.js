// Stará louka 346, bílý nájemní dům mezi hotelem Halada (345, JZ) a Goethe's Beer House (2150, SV); jméno domu neznámé.
// Široké smetanově bílé průčelí o sedmi osách: parter s obchody a markýzami, tři vysoká patra oken s bílými šambránami
// a parapetními poli, balkon s kovovým zábradlím v 1. patře, hlavní římsa, nad ní tmavá břidlicová mansarda se čtyřmi
// vikýři se sdruženými okny. Podle fotek z Commons (01–02 z nábřeží, 03–04 z lávky, přiřazení střední), ortofota (tmavá
// střecha s řadou vikýřů k ulici i do dvora) a výšek z fotky vůči Haladě a Elefantu (laser DMP 1G tu má jen 4 body).
// Rámec G: s podél ulice od JZ rohu (Halada) k SV (2150), t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1378.33, 833.86), ANG = Math.atan2(847.27 - 833.86, 1391.05 - 1378.33);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(2), ul(9), ul(16)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 18.48;

  const ZED = '#efebe0', BILA = '#f8f6f0', SOKL = '#8c8a84', SKLO = '#3b4552', SKLO2 = '#2c343e', ZAB = '#5a3a36';
  const BRID = '#4b5259', PLOCHA = '#5a5d60', MARKYZA = '#6d5a4a';
  const EP = 4.6, E = 19.4, HM = 23.0;                             // parter, hlavní římsa, vršek mansardy

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: false });
  K.rimsa(G, P, E - 0.7, 0.7, 0.5, BILA);
  K.rimsa(G, P, EP - 0.35, 0.35, 0.2, BILA);
  const Pin = K.odsad(P, -1.8), Pout = K.odsad(P, 0.3), aw = [1, G.P(0, 0, HM)[1], G.P(0, 0, E)[1], 0];
  for (let i = 0; i < P.length; i++) { const j = (i + 1) % P.length; K.quad('R', G, [...Pout[i], E], [...Pout[j], E], [...Pin[j], HM], [...Pin[i], HM], BRID, aw); }
  K.deska(G, Pin, HM, PLOCHA, { buf: 'R' });

  const RADY = [[5.8, 8.2], [10.0, 12.4], [14.2, 16.6]];
  const vikyr = (s, t, a) => {                                      // vikýř se sdruženým oknem, čelo ve směru −t' (a = 0 ulice)
    const H = G.sub(s, t, a);
    K.box(H, -1.1, 1.1, 0, 1.6, E, E + 2.2, BRID);
    K.okna(H, [-1.1, 0], [1.1, 0], { pocet: 2, sirka: 0.7, rady: [[E + 0.4, E + 1.8]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, okraj: 0.35 });
    K.sedlo(H, -1.1, 1.1, -0.1, 1.6, E + 2.2, 0.6, BRID, { osa: 't', presah: 0.12, stit: BRID });
  };
  for (const e of K.hrany(G, P)) {                                  // zadní stěna do dvora (boční jsou štítové zdi k sousedům)
    if (e.L < 3 || e.sv !== 'SZ' && e.sv !== 'Z' && e.sv !== 'S') continue;
    const n = Math.max(1, Math.round(e.L / 2.7));
    K.okna(G, e.A, e.B, { pocet: n, sirka: 1.0, rady: RADY, sklo: SKLO, ram: null, parapet: false });
  }
  // průčelí: 7 os
  const A = [0, 0], B = [L, 0], OSY = Array.from({ length: 7 }, (_, i) => 1.6 + i * (L - 3.2) / 6);
  K.box(G, 0.1, L - 0.1, -0.08, 0, 0.3, EP - 0.35, '#3d3b39');
  K.okna(G, A, B, { pozice: [2.2, 6.0, 9.8, 13.6, 17.0], pocet: 5, sirka: 2.6, rady: [[0.5, 3.4]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.12 });
  K.box(G, 0.4, L - 0.4, -1.3, 0, 3.6, 3.75, MARKYZA);
  K.okna(G, A, B, { pozice: OSY, pocet: 7, sirka: 1.15, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.15, parapet: true, pricle: BILA });
  for (const [h0] of RADY) for (const u of OSY) K.box(G, u - 0.6, u + 0.6, -0.06, 0, h0 - 1.0, h0 - 0.25, K.sv(ZED, 1.03));   // parapetní pole
  for (const h of [9.2, 13.4]) K.box(G, 0.2, L - 0.2, -0.08, 0, h, h + 0.18, BILA);   // kordony
  K.box(G, 0.8, 4.2, -0.8, 0, 5.4, 5.6, BILA);                     // balkon v 1. patře
  K.box(G, 0.8, 4.2, -0.8, -0.74, 5.6, 6.5, ZAB);
  K.pilastry(G, A, B, [0.2, L - 0.2], 0.45, 0.12, EP, E - 0.7, BILA);
  for (const s of [3.2, 7.6, 11.2, 15.4]) vikyr(s, 0.1, 0);        // vikýře k ulici
  for (const s of [4.5, 9.0, 13.5]) vikyr(s, 13.3, Math.PI);       // vikýře do dvora (ortofoto)
  K.box(G, 6.0, 6.7, 9.0, 9.7, HM - 0.3, HM + 1.4, '#cfcac0', { top: '#4e4a45' });
  K.box(G, 12.5, 13.2, 9.0, 9.7, HM - 0.3, HM + 1.4, '#cfcac0', { top: '#4e4a45' });
}
