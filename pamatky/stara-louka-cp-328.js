// Stará Louka 328, hotel Ostende: široký nájemní dům/hotel mezi Savoyenem čp. 327 (jih) a domem čp. 330 (sever), o patro
// vyšší než sousedé. Fasáda k řece o 6 osách: tmavě šedý parter s výlohami, nad ním světlý pás, 4 patra se střídáním okrových
// pásů s okny a bílých vodorovných pásů mezi patry, bílé šambrány, uprostřed balkon ve 2. a ve 4. patře, ve 3. patře
// okrové pole (nápis vynechán). Hlavní římsa ~20,2 m, strmá šedá mansarda se dvěma vikýři po krajích a dvojitým vikýřem
// uprostřed, nahoře plochá střecha se zábradlím. Hladká okrová severní stěna nad nižším čp. 330 s balkony u zadního rohu.
// Model podle fotek z Commons (01 čelně z nábřeží, 04 s okrovým severním bokem), ortofota (tmavá mansarda) a výšek
// sousedů na fotkách (laser dům nezachytil).
// Rámec G: s podél ulice od jižního rohu (u 327) k severnímu (u 330), t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1232.37, 707.28), ANG = Math.atan2(717.95 - 707.28, 1241.79 - 1232.37);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(7), ul(13)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 14.23;

  const OKR = '#d9b083', BILA = '#efe9dc', SOKL = '#8e8a85', SKLO = '#3b4552', SKLO2 = '#2c343e', PARTER = '#55585c';
  const STRECHA = '#575b62', ZAB = '#2f3134', PLOCHA = '#5f5f5d';
  const EP = 4.0, E = 20.2;

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.4);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, OKR, { vicko: false });
  K.rimsa(G, P, E - 0.5, 0.5, 0.45, BILA);

  // mansarda nad půdorysem: strmá spodní část, nahoře plochá střecha se zábradlím
  const Q = [[0, 0], [L, 0], [15.72, 17.47], [-1.29, 17.66]], QI = K.odsad(Q, -0.9), H1 = E + 3.2;
  const aw = [1, G.P(0, 0, H1)[1], G.P(0, 0, E)[1], 0];
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', G, [...Q[i], E], [...Q[j], E], [...QI[j], H1], [...QI[i], H1], STRECHA, aw); }
  K.deska(G, QI, H1, PLOCHA, { buf: 'R' });
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, ang = Math.atan2(QI[j][1] - QI[i][1], QI[j][0] - QI[i][0]); K.box(G.sub(QI[i][0], QI[i][1], ang), 0, Math.hypot(QI[j][0] - QI[i][0], QI[j][1] - QI[i][1]), -0.03, 0.03, H1, H1 + 0.9, '#7a5a48'); }

  const RADY = [[5.6, 7.6], [9.6, 11.7], [13.5, 15.3], [17.2, 19.0]];
  const BANDY = [[4.6, 5.2], [8.1, 9.2], [12.1, 13.1], [15.8, 16.8], [19.3, 19.7]];
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.n[1] < -0.9) continue;
    const ang = Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]), S = G.sub(e.A[0], e.A[1], ang);
    if (e.sv === 'SV' || e.sv === 'V' || e.sv === 'S') {           // severní stěna nad nižším čp. 330: hladká, okna nahoře, balkony vzadu
      K.okna(G, e.A, e.B, { pozice: [e.L * 0.55, e.L * 0.75, e.L * 0.9], pocet: 3, sirka: 1.0, rady: [RADY[3]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
      for (const h of [16.8, 19.7 - 0.2]) {
        K.box(S, e.L * 0.82, e.L * 0.98, -1.1, 0, h - 0.2, h, BILA);
        K.box(S, e.L * 0.82, e.L * 0.98, -1.1, -1.05, h, h + 1.0, ZAB);
      }
      continue;
    }
    if (e.sv === 'JZ' || e.sv === 'J' || e.sv === 'Z' && e.L > 12) continue;   // jižní stěna nad 327: hladká štítová
    // zadní stěna do svahu: okna jen nad terénem za domem
    const [mx, my] = G.xy((e.A[0] + e.B[0]) / 2 + e.n[0] * 1.5, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.5), tz = K.vyska(mx, my) - G.z;
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.5, 3.2], ...RADY].filter(([h0]) => h0 > tz + 0.8), sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí: tmavý parter, bílé pásy mezi okrovými pásy s okny
  const A = [0, 0], B = [L, 0], OSY = [1.7, 3.9, 6.1, 8.3, 10.4, 12.6];
  K.box(G, 0.05, L - 0.05, -0.15, 0, 0.4, EP, PARTER);
  K.okna(G, A, B, { pozice: [2.6, 4.9, 10.9, 12.9], pocet: 4, sirka: 2.0, rady: [[0.5, 3.4]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.17 });
  K.dvere(G, A, B, 7.6, 1.6, 3.3, { barva: '#6b5a48', ram: PARTER, ramS: 0.1, od: 0.17 });
  K.box(G, 0.05, L - 0.05, -0.4, 0, EP, EP + 0.25, BILA);
  for (const [h0, h1] of BANDY) K.box(G, 0.05, L - 0.05, -0.06, 0, h0, h1, BILA);
  K.pilastry(G, A, B, [0.35, L - 0.35], 0.7, 0.06, EP, E - 0.5, BILA);
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 1.0, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.17, parapet: false, pricle: BILA });
  K.box(G, 4.9, 9.4, -0.12, 0, 12.2, 13.0, OKR);                  // okrové pole s nápisem (bez textu)
  for (const h of [9.2, 16.8]) {                                   // středové balkony ve 2. a 4. patře
    K.box(G, 4.8, 9.6, -1.1, 0, h - 0.3, h, BILA);
    K.box(G, 4.8, 9.6, -1.1, -1.05, h + 0.92, h + 1.0, ZAB);
    K.box(G, 4.8, 9.6, -1.08, -1.05, h, h + 0.92, K.mix(ZAB, BILA, 0.55));
  }
  // vikýře: dva jednoduché po krajích, dvojitý uprostřed
  const vik = (u0, u1, n) => {
    K.box(G, u0, u1, 0.35, 2.0, E, E + 2.7, BILA, { top: STRECHA });
    K.box(G, u0 - 0.1, u1 + 0.1, 0.25, 2.0, E + 2.7, E + 2.95, '#4c4f54');
    K.okna(G, [u0, 0.35], [u1, 0.35], { pocet: n, sirka: 0.95, okraj: 0.45, rady: [[E + 0.45, E + 2.3]], sklo: SKLO, ram: null, parapet: false, pricle: BILA });
  };
  vik(1.1, 2.6, 1); vik(11.7, 13.2, 1); vik(5.0, 9.3, 2);
  K.box(G, 1.8, 2.5, 12.0, 12.7, H1, H1 + 2.0, '#cfc6b8', { top: '#4e4a45' });   // komíny
  K.box(G, 12.0, 12.7, 13.0, 13.7, H1, H1 + 1.8, '#cfc6b8', { top: '#4e4a45' });
}
