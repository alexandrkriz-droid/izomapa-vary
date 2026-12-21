// Stará louka 374 – část bez lázeňského domu Kladno (Bursa, ten má vlastní model): dům Esplanade mezi nárožním domem 373
// (JZ) a Bursou/Kladnem (SV). Úzké krémové průčelí o čtyřech osách: hnědý kamenný parter s obchody a pásem s nápisem,
// mírně vystupující střední rizalit se dvěma okny, krajní osy s balkony v 2. a 3. patře, tři patra oken se světlými rámy,
// strmá červená taškové mansarda se čtyřmi vikýři. Dům je hluboký (~30 m do svahu), jeho dlouhá JZ stěna nad nižším
// domem 373 a zahradou je z mapy dobře vidět; střecha je po celé délce plochá v jedné výšce (laser).
// Podle fotek z Commons (08 a 06–07, 09 zepředu, 10 z nábřeží), ortofota (dlouhá červená střecha se světlíkem) a laseru
// DMP 1G (rovně ~12,1–12,7 m nad mediánem terénu svahu, tj. ~23 m nad ulicí). Rámec G: s podél ulice od JZ (373) k SV
// (Kladno), t dovnitř bloku do svahu, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1445.71, 904.71), ANG = Math.atan2(913.58 - 904.71, 1450.38 - 1445.71);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(5), ul(9)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 10.02;

  const ZED = '#ebe3d2', RAM = '#f3eee2', PARTER = '#7a6452', SKLO = '#3b4552', SKLO2 = '#2c343e', ZAB = '#4a4c4e';
  const TASKY = '#b45a42', PLOCHA = '#8a4a3a', SOKL = '#8f8a82';
  const EP = 5.8, E = 18.0, HM = 22.2;                              // parter s pásem nápisu, hlavní římsa, vršek mansardy

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: false });
  K.rimsa(G, P, E - 0.5, 0.5, 0.35, RAM);
  // mansarda nad celým hlubokým půdorysem (plochý vršek se světlíkem)
  const Pin = K.odsad(P, -1.6), Pout = K.odsad(P, 0.3), aw = [1, G.P(0, 0, HM)[1], G.P(0, 0, E)[1], 0];
  for (let i = 0; i < P.length; i++) { const j = (i + 1) % P.length; K.quad('R', G, [...Pout[i], E], [...Pout[j], E], [...Pin[j], HM], [...Pin[i], HM], TASKY, aw); }
  K.deska(G, Pin, HM, PLOCHA, { buf: 'R' });
  K.box(G, 3.5, 7.5, 12.0, 15.0, HM, HM + 0.4, '#7f878d', { top: '#a9b3b8' });

  const RADY = [[7.4, 9.3], [11.0, 12.9], [14.6, 16.5]];
  for (const e of K.hrany(G, P)) {                                  // dlouhá JZ stěna a zadní stěna do svahu
    if (e.L < 3 || Math.abs(e.A[1]) < 0.1 && Math.abs(e.B[1]) < 0.1) continue;
    if (e.sv === 'SV' || e.sv === 'V') continue;                     // štítová zeď ke Kladnu
    const n = Math.max(1, Math.round(e.L / 3.0)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    // spodní okna jen tam, kde zeď stojí nad terénem (nad domem 373 a v zahradě)
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: RADY, sklo: SKLO, ram: e.divak > 0 ? RAM : null, ramS: 0.1, parapet: false });
    for (const [i, u] of poz.entries()) if (i % 2 === 1) {           // vikýře v mansardě nad touto stěnou
      const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], a = Math.atan2(-e.n[0], e.n[1]);
      const H = G.sub(e.A[0] + d[0] * u - e.n[0] * 0.2, e.A[1] + d[1] * u - e.n[1] * 0.2, a);
      K.box(H, -0.7, 0.7, -1.4, 0, E, E + 2.0, RAM);
      K.okna(H, [0.7, 0], [-0.7, 0], { pocet: 1, sirka: 0.8, rady: [[E + 0.3, E + 1.7]], sklo: SKLO, ram: RAM, ramS: 0.08, parapet: false });
      K.box(H, -0.8, 0.8, -1.5, 0.1, E + 2.0, E + 2.2, TASKY);
    }
  }

  // ===== průčelí
  const A = [0, 0], B = [L, 0];
  K.box(G, 0.05, L - 0.05, -0.1, 0, 0.3, EP - 1.2, PARTER);
  K.okna(G, A, B, { pozice: [1.5, 5.0, 8.4], pocet: 3, sirka: 2.2, rady: [[0.4, 4.2]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.14 });
  K.box(G, 0.6, L - 0.6, -0.55, 0, EP - 1.2, EP, RAM);              // pás s nápisem (nápis vynechán)
  K.box(G, 2.8, 7.3, -0.3, 0, EP, E - 0.5, ZED);                    // střední rizalit
  K.okna(G, [2.8, -0.3], [7.3, -0.3], { pozice: [1.4, 3.1], pocet: 2, sirka: 1.05, rady: RADY, sklo: SKLO, ram: '#d9cfae', ramS: 0.1, parapet: true, pricle: '#d9cfae' });
  K.okna(G, A, B, { pozice: [1.7, 8.2], pocet: 2, sirka: 1.05, rady: RADY, sklo: SKLO, ram: '#d9cfae', ramS: 0.1, parapet: true, pricle: '#d9cfae' });
  for (const h of [10.6, 14.2]) for (const s of [1.7, 8.2]) {       // balkony v krajních osách
    K.box(G, s - 1.0, s + 1.0, -0.8, 0, h - 0.2, h, RAM);
    K.box(G, s - 1.0, s + 1.0, -0.8, -0.75, h, h + 0.95, ZAB);
  }
  K.box(G, 2.8, 7.3, -0.4, 0, E - 0.6, E - 0.4, RAM);
  // čtyři vikýře k ulici (střední dva jako sdružené okno)
  for (const [s, wd] of [[1.7, 1.5], [4.2, 1.5], [5.9, 1.5], [8.2, 1.5]]) {
    K.box(G, s - wd / 2, s + wd / 2, 0.1, 1.7, E, E + 2.2, RAM);
    K.okna(G, [s - wd / 2, 0.1], [s + wd / 2, 0.1], { pocet: 1, sirka: 0.9, rady: [[E + 0.3, E + 1.9]], sklo: SKLO, ram: '#d9cfae', ramS: 0.08, parapet: false, pricle: '#d9cfae' });
    K.box(G, s - wd / 2 - 0.1, s + wd / 2 + 0.1, 0.0, 1.8, E + 2.2, E + 2.4, TASKY);
  }
  K.box(G, 9.2, 9.9, 3.0, 3.7, HM - 0.3, HM + 1.6, '#d6cfc2', { top: '#4e4a45' });   // komín u Kladna
}
