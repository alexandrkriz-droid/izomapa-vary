// Stará Louka, dům bez adresy (oid b69c65d9): nárožní dům na jižním konci řady, kde se ulice ohýbá k Mírovému náměstí,
// mezi nízkým pavilonem čp. 2076 (sever) a domem čp. 324 výš ve svahu (jih). ODHAD BEZ FOTKY: tvar podle půdorysu
// a ortofota (tmavá šedá valbová/mansardová střecha), výška podle laseru DMP 1G (vršek ~401,5 m n. m., tj. ~20 m nad ulicí),
// fasáda ve stylu sousedů v řadě: parter s výlohami, 4 patra o pravidelných osách oken v bílých šambránách, kordony,
// hlavní římsa ~16,8 m, šedá mansarda s vikýři. Barva (světle béžová) je odhad.
// Rámec G: s podél zaobleného průčelí od JZ rohu (u 324) k SV rohu (u 2076), t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1204.59, 659.14), ANG = Math.atan2(666.64 - 659.14, 1211.32 - 1204.59);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 2.0, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 2.0);
  const zs = Math.min(0, Math.min(ul(1), ul(5), ul(9)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);

  const ZED = '#e4d8bf', BILA = '#f3eee2', SOKL = '#9a928a', SKLO = '#3b4552', SKLO2 = '#2c343e', STRECHA = '#53575d', PARTER = '#5b4a40';
  const EP = 4.2, E = 16.8, H1 = E + 2.8, H2 = E + 3.5;
  const RADY = [[5.0, 6.9], [8.2, 10.1], [11.3, 13.2], [14.4, 15.9]];

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: false });
  K.rimsa(G, P, E - 0.6, 0.6, 0.5, BILA);
  K.rimsa(G, P, EP - 0.3, 0.3, 0.15, BILA);
  for (const h of [7.6, 13.9]) K.rimsa(G, P, h, 0.2, 0.08, BILA);

  // mansarda nad zjednodušeným půdorysem, nahoře nízký jehlan
  const Q = K.ccw(K.zjednodus(P, 0.9)), QI = K.odsad(Q, -1.1), n = Q.length;
  const aw = [1, G.P(0, 0, H1)[1], G.P(0, 0, E)[1], 0];
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; K.quad('R', G, [...Q[i], E], [...Q[j], E], [...QI[j], H1], [...QI[i], H1], STRECHA, aw); }
  const cI = QI.reduce((a, q) => [a[0] + q[0] / n, a[1] + q[1] / n], [0, 0]);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; K.tri('R', G, [...QI[i], H1], [...QI[j], H1], [...cI, H2], K.sv(STRECHA, 0.92)); }

  for (const e of K.hrany(G, P)) {
    if (e.L < 1.8) continue;
    const ang = Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]);
    const nOs = Math.max(1, Math.round(e.L / 2.5)), poz = Array.from({ length: nOs }, (_, i) => e.L * (i + 0.5) / nOs);
    if (e.sv === 'JV' || e.sv === 'J' || e.sv === 'V') {           // zaoblené průčelí k ulici a nároží
      K.box(G.sub(e.A[0], e.A[1], ang), 0, e.L, -0.1, 0, 0.4, EP - 0.3, PARTER);
      K.okna(G, e.A, e.B, { pozice: poz, pocet: nOs, sirka: Math.min(2.0, e.L / nOs - 0.5), rady: [[0.5, 3.2]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.12 });
      K.okna(G, e.A, e.B, { pozice: poz, pocet: nOs, sirka: 1.0, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.15, parapet: true, pricle: BILA });
      for (const u of poz) {                                         // vikýře
        const V = G.sub(e.A[0] + Math.cos(ang) * u, e.A[1] + Math.sin(ang) * u, ang);
        K.box(V, -0.7, 0.7, 0.45, 1.9, E, E + 2.2, BILA, { top: STRECHA });
        K.okna(V, [-0.7, 0.45], [0.7, 0.45], { pocet: 1, sirka: 0.8, rady: [[E + 0.4, E + 1.9]], sklo: SKLO, ram: null, parapet: false });
      }
      continue;
    }
    if (e.sv === 'JZ' || e.sv === 'Z' && e.L > 8) continue;        // štítová zeď k čp. 324
    // ostatní stěny (k 2076 a do svahu): okna nad terénem a nad nízkým pavilonem 2076
    const [mx, my] = G.xy((e.A[0] + e.B[0]) / 2 + e.n[0] * 1.5, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.5), tz = K.vyska(mx, my) - G.z;
    const dol = e.sv === 'SV' || e.sv === 'S' ? 8.0 : tz + 0.8;
    K.okna(G, e.A, e.B, { pozice: poz, pocet: nOs, sirka: 1.0, rady: RADY.filter(([h0]) => h0 > dol), sklo: SKLO, ram: e.divak > -0.3 ? BILA : null, ramS: 0.12, parapet: false });
  }
  K.box(G, 4.0, 4.7, 6.0, 6.7, H1 - 0.5, H2 + 1.6, '#cfc6b8', { top: '#4e4a45' });   // komín
}
