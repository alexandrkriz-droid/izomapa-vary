// Malá dvorní budova bez adresy za domem Petr Veliký 338 (Stará louka), vsazená do dvora pod svahem mezi zadními křídly
// domů 337–339. Fotka chybí – jednoduchý odhad podle stylu sousedních zadních traktů: světle omítnuté dvoupodlažní stavení
// s tmavou sedlovou střechou (hřeben podél svahu), okna jen na volných stranách (k JZ a k SZ do svahu).
// Výška podle laseru DMP 1G: dvůr ~385 m n. m., střecha ~392 m (ortofoto: tmavá střecha). Rámec G: s podél svahu
// (rovnoběžně s ulicí, k SV), t do svahu (SZ), h nad nejnižším terénem u budovy.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1291.8, 786.6), ANG = 40 * Math.PI / 180;
  const ring = M.budovy[0].p;
  const zmin = Math.min(...ring.map(([x, y]) => K.vyska(x, y)));
  const zs = zmin - M.g, G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);

  const ZED = '#ddd4c4', SOKL = '#9d968b', SKLO = '#3c4550', STRECHA = '#4f555c';
  const E = 6.0;
  const P = K.zjednodus(K.ccw(K.doRamu(G, ring)), 0.4);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: false });
  K.rimsa(G, P, E - 0.3, 0.3, 0.2, '#ebe5d8');
  for (const e of K.hrany(G, P)) {                                 // volné strany: k JZ (vidět z mapy) a k SZ do svahu
    if (e.L < 2.5 || !(e.sv === 'JZ' || e.sv === 'Z' || e.sv === 'SZ')) continue;
    const terenH = Math.max(K.vyskaF(G, ...e.A), K.vyskaF(G, ...e.B));
    const rady = [[1.0, 2.4], [3.8, 5.2]].filter(([h0]) => h0 > terenH + 0.3);
    if (!rady.length) continue;
    K.okna(G, e.A, e.B, { rozestup: 2.6, sirka: 0.9, okraj: 0.9, rady, sklo: SKLO, ram: '#efe9dc', ramS: 0.1, parapet: false });
  }
  K.sedlo(G, 0.0, 9.5, -0.6, 5.8, E, 1.7, STRECHA, { presah: 0.25, stit: ZED });
  K.box(G, 6.8, 7.4, 3.2, 3.8, E + 0.8, E + 2.4, '#cfc6b4', { top: '#4e4a45' });   // komín
}
