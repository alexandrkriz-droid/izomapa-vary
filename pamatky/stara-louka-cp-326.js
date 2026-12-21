// Stará Louka 326, dům Dalibor: nárožní nájemní dům na jižním začátku souvislé řady, jižně od něj nízký oblý pavilon čp. 2076.
// Světle krémová fasáda k řece se 7 osami: parter s tmavě vínovými rámy výloh a vstupem, 1. a 2. patro se segmentově
// zaklenutými okny v bílých šambránách (ve 2. patře s nadokenními římsami a dvěma kovanými balkonky), 3. patro obdélná okna
// v bílém rámu (bílý rám kolem pater 1–3 a nárožní lizény), nad zubořezovým kordonem nízké 4. patro, hlavní římsa ~17,4 m.
// Mansardová střecha z hnědé patinované mědi se 6 krémovými vikýři k ulici a 4 na jižním boku. Jižní boční stěna nad
// pavilonem 2076 je béžově šedá s okny (část slepých). Model podle fotek z Commons (01 = od jihu, nároží s bočním štítem;
// 02 = čelně), ortofota a laseru DMP 1G (vršek ~401 m n. m. = ~20 m nad ulicí; medián v podkladu je zkreslený svahem za domem).
// Rámec G: s podél ulice od jižního rohu (u 2076) k severnímu (u 327), t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1220.45, 684.95), ANG = Math.atan2(699.6 - 684.95, 1227.45 - 1220.45);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(8), ul(15)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 16.24;

  const ZED = '#ecdfb8', BOK = '#cbbfa6', BILA = '#f3efe4', SOKL = '#a29a8a', SKLO = '#3b4552', SKLO2 = '#2c343e';
  const STRECHA = '#5e5048', VINO = '#5e2a2a', ZAB = '#2f3134', KREM = '#efe2b6';
  const EP = 4.1, E = 17.4;                                        // parter, hlavní římsa

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.4);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: false });
  K.rimsa(G, P, E - 0.6, 0.6, 0.55, BILA);

  // mansarda nad půdorysem (spodní strmá část k odsazenému obrysu, nahoře nízká plocha)
  const Q = [[0, 0], [L, 0], [18.4, 14.0], [0.25, 14.8]], QI = K.odsad(Q, -1.15), H1 = E + 3.0, H2 = E + 3.9;
  const aw = [1, G.P(0, 0, H1)[1], G.P(0, 0, E)[1], 0];
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', G, [...Q[i], E], [...Q[j], E], [...QI[j], H1], [...QI[i], H1], STRECHA, aw); }
  const cI = QI.reduce((a, q) => [a[0] + q[0] / 4, a[1] + q[1] / 4], [0, 0]);
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.tri('R', G, [...QI[i], H1], [...QI[j], H1], [...cI, H2], K.sv(STRECHA, 0.92)); }

  const vikyr = (A, B, u, kd) => {                                  // vikýř na zdi A -> B (vnějšek vpravo), u od A
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), V = G.sub(A[0] + Math.cos(ang) * u, A[1] + Math.sin(ang) * u, ang);
    K.box(V, -0.75, 0.75, 0.35, 1.9, E, E + 2.5, KREM, { top: STRECHA });
    K.box(V, -0.85, 0.85, 0.25, 2.0, E + 2.5, E + 2.75, '#4c423b');
    K.okna(V, [-0.75, 0.35], [0.75, 0.35], { pocet: 1, sirka: 0.85, rady: [[E + 0.5, E + 2.1]], sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false });
  };

  const RADY_B = [[4.5, 6.3], [8.0, 9.8], [11.4, 13.2], [14.9, 16.4]];
  let jih = null;
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.n[1] < -0.9) continue;                      // průčelí zvlášť
    if (e.sv === 'SV' || e.sv === 'S' || e.sv === 'V') continue;   // štítová zeď k čp. 327
    if (e.sv === 'JZ' || e.sv === 'J' || e.sv === 'Z' && e.L > 10) {   // jižní boční stěna nad pavilonem 2076
      if (!jih || e.L > jih.L) jih = e;
      continue;
    }
    // zadní stěna do svahu: okna jen nad terénem za domem
    const [mx, my] = G.xy((e.A[0] + e.B[0]) / 2 + e.n[0] * 1.5, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.5), tz = K.vyska(mx, my) - G.z;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: RADY_B.filter(([h0]) => h0 > tz + 0.8), sklo: SKLO, ram: null, parapet: false });
  }
  if (jih) {                                                       // béžově šedá boční stěna, 5 os (krajní slepé), vikýře
    const { A, B, L: LJ } = jih, ang = Math.atan2(B[1] - A[1], B[0] - A[0]);
    K.box(G.sub(A[0], A[1], ang), 0, LJ, -0.03, 0, 0.4, E - 0.6, BOK);
    const poz = [0.14, 0.32, 0.5, 0.68, 0.86].map((k) => LJ * k);
    K.okna(G, A, B, { pozice: poz, pocet: 5, sirka: 1.0, rady: RADY_B.slice(0, 3), oblouk: 'seg', sklo: SKLO, ram: BILA, ramS: 0.12, parapet: true, vynech: [0] });
    K.okna(G, A, B, { pozice: poz, pocet: 5, sirka: 1.0, rady: RADY_B.slice(3), sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
    K.okna(G, A, B, { pozice: [poz[0]], pocet: 1, sirka: 1.0, rady: RADY_B.slice(0, 3), sklo: BOK, ram: BILA, ramS: 0.12, parapet: false, sviti: 0 });   // slepá okna
    for (const h of [7.2, 14.3]) K.box(G.sub(A[0], A[1], ang), 0, LJ, -0.08, 0, h, h + 0.22, BILA);
    for (const k of [0.2, 0.43, 0.66, 0.88]) vikyr(A, B, LJ * k);
  }

  // ===== průčelí k řece (7 os)
  const A = [0, 0], B = [L, 0], OSY = Array.from({ length: 7 }, (_, i) => 1.55 + i * 2.19);
  // parter: vínové rámy, výlohy, vstup u 4. osy
  K.box(G, 0.05, L - 0.05, -0.12, 0, 0.4, EP - 0.5, VINO);
  K.okna(G, A, B, { pozice: [2.0, 4.6, 11.0, 13.6], pocet: 4, sirka: 2.2, rady: [[0.5, 3.2]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.13 });
  K.dvere(G, A, B, 7.6, 1.2, 3.3, { barva: VINO, ram: BILA, ramS: 0.15, od: 0.12 });
  K.box(G, 0.05, L - 0.05, -0.2, 0, EP - 0.5, EP - 0.1, '#e9e2cf');    // pás s nápisy (bez textu)
  K.box(G, 0.05, L - 0.05, -0.3, 0, EP - 0.1, EP + 0.15, BILA);       // kordon nad parterem
  K.okna(G, A, B, { pozice: OSY, pocet: 7, sirka: 1.05, rady: RADY_B.slice(0, 2), oblouk: 'seg', sklo: SKLO, ram: BILA, ramS: 0.16, parapet: true, pricle: BILA });
  K.okna(G, A, B, { pozice: OSY, pocet: 7, sirka: 1.05, rady: [RADY_B[2]], sklo: SKLO, ram: BILA, ramS: 0.16, parapet: true, pricle: BILA });
  K.okna(G, A, B, { pozice: OSY, pocet: 7, sirka: 1.0, rady: [RADY_B[3]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: BILA });
  for (const u of OSY) K.box(G, u - 0.7, u + 0.7, -0.12, 0, 10.1, 10.3, BILA);      // nadokenní římsy 2. patra
  for (const h of [7.2, 14.3]) K.box(G, 0.1, L - 0.1, -0.1, 0, h, h + 0.25, BILA);    // kordony (balkonový, zubořezový)
  K.pilastry(G, A, B, [0.3, L - 0.3], 0.6, 0.1, EP, 14.3, BILA);                     // bílé nárožní lizény
  // dva kované balkonky ve 2. patře (2. a 6. osa)
  for (const u of [OSY[1] - 0.2, OSY[5] + 0.2]) {
    K.box(G, u - 1.2, u + 1.2, -0.85, 0, 7.45, 7.6, '#7a5a3e');
    K.box(G, u - 1.2, u + 1.2, -0.85, -0.8, 8.6, 8.68, ZAB);
    K.box(G, u - 1.2, u + 1.2, -0.83, -0.8, 7.6, 8.6, K.mix(ZAB, ZED, 0.5));
  }
  // šest vikýřů k ulici
  for (let i = 0; i < 6; i++) vikyr(A, B, 1.85 + i * 2.5);
  // komíny
  K.box(G, 4.0, 4.7, 9.0, 9.7, E + 1.5, E + 5.0, '#cdbfa8', { top: '#4e4a45' });
  K.box(G, 12.5, 13.2, 9.5, 10.2, E + 1.5, E + 4.8, '#cdbfa8', { top: '#4e4a45' });
}
