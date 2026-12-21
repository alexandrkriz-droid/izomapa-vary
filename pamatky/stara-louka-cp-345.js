// Stará louka 345, hotel Halada: úzký vysoký dům o dvou osách sdružených oken mezi lázeňským domem Elefant (343, JZ) a bílým domem 346 (SV).
// Světle mátově zelenošedá omítka s bílými lemy, parter s obchodem a markýzou, pět pater oken, výstupek nad 1. patrem
// a balkon s kovovým zábradlím přes celou šíři v nejvyšším patře, nad hlavní římsou tmavá břidlicová mansarda se dvěma vikýři. Svislý nápis
// vynechán. Nad nižším Elefantem vyčnívá hladká JZ štítová zeď. Podle fotek z Commons (01–05, nejlépe 02 a 04 z nábřeží
// a mostu), ortofota (tmavá střecha s vikýři) a laseru DMP 1G (medián 17,9, p90 19,4 m nad terénem svahu).
// Rámec G: s podél ulice od JZ rohu (Elefant) k SV (346), t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1372.29, 828.18), ANG = Math.atan2(833.86 - 828.18, 1378.33 - 1372.29);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(4), ul(7)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 8.29;

  const ZED = '#cddbcd', BILA = '#f2f2ec', SOKL = '#8c8f88', SKLO = '#3b4552', SKLO2 = '#2c343e', ZAB = '#33363a';
  const BRID = '#4f565e', PLOCHA = '#5a5d60', MARKYZA = '#3f6a94';
  const EP = 4.3, E = 21.6, HM = 24.6;                             // parter, hlavní římsa, vršek mansardy

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: false });
  K.rimsa(G, P, E - 0.6, 0.6, 0.45, BILA);
  K.rimsa(G, P, EP - 0.35, 0.35, 0.18, BILA);
  // mansarda nad celým půdorysem
  const Pin = K.odsad(P, -1.4), Pout = K.odsad(P, 0.3), aw = [1, G.P(0, 0, HM)[1], G.P(0, 0, E)[1], 0];
  for (let i = 0; i < P.length; i++) { const j = (i + 1) % P.length; K.quad('R', G, [...Pout[i], E], [...Pout[j], E], [...Pin[j], HM], [...Pin[i], HM], BRID, aw); }
  K.deska(G, Pin, HM, PLOCHA, { buf: 'R' });

  const RADY = [[5.3, 7.2], [8.6, 10.5], [11.9, 13.8], [15.2, 17.1], [18.5, 20.4]];
  for (const e of K.hrany(G, P)) {                                  // zadní stěna do dvora (boční jsou štítové zdi k sousedům)
    if (e.L < 3 || e.sv !== 'SZ' && e.sv !== 'Z' && e.sv !== 'S') continue;
    K.okna(G, e.A, e.B, { pocet: 3, sirka: 1.0, rady: RADY, sklo: SKLO, ram: null, parapet: false });
  }
  // průčelí: 2 osy sdružených oken, balkony
  const A = [0, 0], B = [L, 0], OSY = [2.25, 6.05];
  K.box(G, 0.1, L - 0.1, -0.08, 0, 0.3, EP - 0.35, '#3a3c3f');
  K.okna(G, A, B, { pozice: [2.0, 6.3], pocet: 2, sirka: 2.6, rady: [[0.5, 3.3]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.12 });
  K.box(G, 0.3, L - 0.3, -1.4, 0, 3.4, 3.55, MARKYZA);
  K.okna(G, A, B, { pozice: OSY, pocet: 2, sirka: 2.3, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.14, parapet: true, pricle: BILA });
  K.box(G, 0.6, 7.7, -0.6, 0, 7.6, 8.0, BILA);                    // římsa nad 1. patrem (výstupek na fotkách)
  K.box(G, 0.6, 7.7, -0.9, 0, 18.1, 18.3, BILA);                  // balkon přes celou šíři v nejvyšším patře
  K.box(G, 0.6, 7.7, -0.9, -0.84, 18.3, 19.3, K.mix(ZAB, ZED, 0.35));
  K.pilastry(G, A, B, [0.2, L - 0.2], 0.4, 0.1, EP, E - 0.6, BILA);
  for (const h of [EP + 0.6, 14.9]) K.box(G, 0.2, L - 0.2, -0.08, 0, h, h + 0.18, BILA);
  // dva vikýře v mansardě, čelem do ulice
  for (const s of [2.2, 6.1]) {
    K.box(G, s - 0.8, s + 0.8, 0.0, 1.6, E, E + 2.3, BRID);
    K.okna(G, [s - 0.8, 0.0], [s + 0.8, 0.0], { pocet: 1, sirka: 0.9, rady: [[E + 0.4, E + 1.9]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
    K.sedlo(G, s - 0.8, s + 0.8, -0.1, 1.6, E + 2.3, 0.7, BRID, { osa: 't', presah: 0.12, stit: BRID });
  }
  K.box(G, 1.0, 1.7, 9.0, 9.7, HM - 0.3, HM + 1.4, '#c9c6bc', { top: '#4e4a45' });   // komín
}
