// Zadní (východní) křídlo hotelu Central (Divadelní náměstí 253) ve svahu za předním traktem. Fotka chybí: odhad podle ortofota
// (stejná zelená měděná střecha jako Central, navazuje na jeho zadní zeď) a laseru DMP 1G (vršek ~410–411 m n. m., tj. zhruba
// ve výšce střechy Centralu, ~28 m nad ulicí před hotelem). Krémové zdi jako zadní strany Centralu, prostá okna, nízká valba z mědi.
// Rámec G je stejný jako u modelu Centralu (počátek v S rohu jeho průčelí, s k JZ podél ulice, t do svahu, h nad chodníkem).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1488.04, 791.4), C2 = w(1466.02, 766.39), ANG = Math.atan2(C2[1] - O[1], C2[0] - O[0]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(2), ul(16), ul(31)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);

  const ZED = '#e2dbc6', SOKL = '#a39b8c', MED = '#6a9b8b', TMAVA = '#56544f', SKLO = '#36474f', PLOCHA = '#8a8c88';
  const E = 23.6;

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.4);
  K.hranol(G, P, DNO, 0.6, SOKL, { vicko: false });
  K.hranol(G, P, 0.6, E, ZED, { vicko: PLOCHA });
  K.rimsa(G, P, E - 0.6, 0.6, 0.4, TMAVA);
  const ss = P.map((q) => q[0]), tt = P.map((q) => q[1]);
  const s0 = Math.min(...ss), s1 = Math.max(...ss), t0 = Math.min(...tt), t1 = Math.max(...tt);
  K.valba(G, s0 + 0.2, s1 - 0.2, t0 + 0.2, t1 - 0.2, E, 3.2, MED, { presah: 0.35 });

  const RADY = [[2.0, 3.8], [6.2, 8.0], [10.3, 12.1], [14.2, 16.0], [18.1, 19.9]];
  for (const e of K.hrany(G, P)) {
    if (e.L < 3 || e.n[1] < -0.8) continue;                                   // zeď ke Centralu
    const [mx, my] = G.xy((e.A[0] + e.B[0]) / 2 + e.n[0] * 2, (e.A[1] + e.B[1]) / 2 + e.n[1] * 2), tz = K.vyska(mx, my) - G.z;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: RADY.filter(([h0]) => h0 > tz + 0.6), sklo: SKLO, ram: null, parapet: false });
  }
  K.box(G, (s0 + s1) / 2 + 2, (s0 + s1) / 2 + 2.7, (t0 + t1) / 2, (t0 + t1) / 2 + 0.7, E + 1.2, E + 3.6, ZED, { top: '#4e4a45' });   // komín
}
