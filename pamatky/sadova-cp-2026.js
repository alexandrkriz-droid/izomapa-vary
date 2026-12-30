// Sadová 2026: velký hotel z doby socialismu na horním konci řady mezi čp. 817 (SV) a čp. 830 (JZ). Betonové průčelí se světlými
// svislými lamelami a řadami tmavých půlkruhových balkonků, bílý vodorovný pás nad ustoupeným proskleným přízemím, černá markýza,
// vyložené nejvyšší patro z černohnědého plechu se šikmým čelem. Zelená plechová střecha s vikýřky a skleněným polem, uprostřed
// vyšší šedá strojovna s anténami, k ní nižší blok a zelený přístavek, na JZ konci kratší křídlo do dvora se zelenou střechou.
// Podle fotek z Commons (066 a 082 průčelí šikmo z obou stran), ortofota (členění a barvy střech) a laseru DMP 1G (SV díl
// ~407,5, hlavní střecha 410–412, blok 415, strojovna 417 m n. m.; ulice ~384). Dvorní strany jsou odhad.
// Rámec G: s podél ulice od nároží 800/787 k JZ (dům s 63,2–107,8), t dovnitř bloku, h nad chodníkem (v mapě ulice stoupá strměji
// než ve skutečnosti: dolní roh stojí na soklu, horní je zapuštěný do svahu).
export default function (M, K) {
  const p = [1192.73 - (M.data.ram.x - M.ram.x), 1369.56 - (M.data.ram.y - M.ram.y)], AN = -2.20289;
  const zs = K.vyska(...K.svet.sub(p[0], p[1], AN).xy(64.2, -1.5)) + 1.3 - M.g, G = K.svet.sub(p[0], p[1], AN, zs), DNO = Math.min(K.dno - zs, -3);
  const BETON = '#c3bdb0', LAMELA = '#d3cdc0', BILA = '#e9e7e1', CERNA = '#3a3532', CERNA2 = '#2b2928', SKLO = '#2e3944', ZEL = '#7da696', ZEL2 = '#6b9485', SEDA = '#5f6165', STEN = '#d8d3c8', ZAB = '#d9dbda';
  const S0 = 63.2, SM = 70.6, S1 = 107.6, D = 10.8, HS = 23.4;             // SV díl s0..sm nižší, hlavní díl
  const hr = (t) => 26 + 2 * Math.min(1, (t - 0.9) / 9.1);                 // zelená plocha hlavní střechy (stoupá od ulice)

  // ===== hmoty
  K.box(G, S0, SM, 0.4, D, DNO, HS, STEN, { top: '#8c8078' });
  K.box(G, SM, S1, 0.4, D, DNO, 26, STEN);
  K.box(G, 94.4, S1, D, 17.7, DNO, 25.6, STEN);                            // jižní křídlo
  K.box(G, 69.3, 87.3, D, 17.7, DNO, 24.5, STEN, { top: '#8c8078' });      // jádro
  K.box(G, 70.6, 85.9, 17.7, 24.0, DNO, 23.4, STEN, { top: '#6a5a54' });   // napojení zadního traktu

  // ===== průčelí: přízemí, bílý pás, lamely, balkonky
  K.box(G, S0, S1, -0.1, 0.45, DNO, 0.5, '#8b8880');
  K.okna(G, [S0, 0.4], [S1, 0.4], { rozestup: 3.55, sirka: 2.9, okraj: 0.3, rady: [[0.5, 3.4]], sklo: SKLO, ram: '#4a4744', ramS: 0.12, parapet: false, sviti: 0.7 });
  for (let s = 71.4; s < S1; s += 3.62) K.box(G, s - 0.25, s + 0.25, -0.5, 0.2, DNO, 3.6, BETON);
  K.box(G, S0 + 0.1, SM, -1.9, 0.4, 3.5, 6.5, BILA, { dno: true }); K.box(G, SM, S1, -0.9, 0.4, 3.5, 6.3, BILA, { dno: true });
  for (let s = SM + 1.2; s < S1; s += 1.2) K.box(G, s - 0.04, s + 0.04, -0.93, -0.9, 3.5, 6.3, '#c9c7c1');
  const balkonek = (s, t, h) => {
    const n = 6, r = 1.12, P = [];
    for (let i = 0; i <= n; i++) { const f = Math.PI * (1 - i / n); P.push([s + Math.cos(f) * r, t - Math.sin(f) * r]); }
    K.hranol(G, P, h, h + 0.55, CERNA, { vicko: '#54504d' });
    for (let i = 0; i < n; i++) {
      const [a, b] = [P[i], P[i + 1]];
      for (const [x, y, c] of [[0.68, 0.76, ZAB], [0.88, 0.96, ZAB], [1.08, 1.32, CERNA]]) K.quad('X', G, [...a, h + x], [...b, h + x], [...b, h + y], [...a, h + y], c);
      K.tri('X', G, [s, t, h], [...b, h], [...a, h], CERNA2);
    }
  };
  const pole = (osy, sp, t, rad, top) => {                                 // osy balkonků, šířka pole, líc, počet řad, spodek plechového patra
    for (const s of osy) {
      K.box(G, s - sp / 2, s + sp / 2, t, 0.45, 6.2, top, BETON);
      K.okna(G, [s - 1.0, t], [s + 1.0, t], { pocet: 1, sirka: 1.95, rady: Array.from({ length: rad }, (_, i) => [6.75 + i * 2.85, 9.3 + i * 2.85]), sklo: SKLO, ram: null, parapet: false });
      for (const x of [-1, 1]) K.box(G, s + x * (sp / 2 - 0.22) - 0.26, s + x * (sp / 2 - 0.22) + 0.26, t - 0.75, t, 6.2, top, LAMELA);
      for (let i = 0; i < rad; i++) balkonek(s, t - 0.02, 6.6 + i * 2.85);
    }
  };
  pole([64.55, 66.95, 69.35], 2.42, -0.75, 4, 18.2);
  pole(Array.from({ length: 10 }, (_, i) => 72.5 + i * 3.62), 3.62, 0.1, 5, 21.0);
  K.box(G, S1 - 0.5, S1, -0.65, 0.4, 6.2, 21.0, LAMELA); K.box(G, SM - 0.15, SM + 0.15, -1.5, 0.4, 6.2, 18.2, LAMELA);

  // ===== vyložené plechové patro se šikmým čelem
  const plech = (a, b, t0, h0, h1, t2, h2) => {                            // svislé čelo h0..h1 v t0, pak šikmo do (t2, h2)
    K.box(G, a, b, t0, 0.5, h0, h1, CERNA, { dno: true });
    K.quad('X', G, [a, t0, h1], [b, t0, h1], [b, t2, h2], [a, t2, h2], '#46403c', [0, 1, 1, 0]);
    K.profil(G, [b, t0], [b, 1.2], [[0, h1], [1.2 - t0, h1], [1.2 - t0, h2], [t2 - t0, h2]], 0.03, CERNA, { od: -0.03 });
    K.profil(G, [a, 1.2], [a, t0], [[0, h1], [1.2 - t0, h1], [1.2 - t2, h2], [0, h2]], 0.03, CERNA, { od: -0.03 });
    for (let s = a + 0.6; s < b; s += 1.2) K.box(G, s - 0.05, s + 0.05, t0 - 0.05, t0, h0, h1, CERNA2);
  };
  plech(S0, SM, -2.0, 18.0, 21.6, -0.6, HS + 0.1);
  plech(SM, S1, -1.3, 20.9, 24.2, 0.2, 26.05);
  K.okna(G, [SM, -1.3], [S1, -1.3], { rozestup: 3.62, sirka: 2.2, okraj: 0.6, rady: [[22.2, 23.6]], sklo: '#465360', ram: null, parapet: false, od: 0.07 });
  K.okna(G, [S0, -2.0], [SM, -2.0], { pocet: 3, sirka: 1.6, okraj: 0.5, rady: [[19.3, 20.9]], sklo: '#465360', ram: null, parapet: false, od: 0.07 });
  // šikmé střešní prosklení na JZ konci čela
  for (let s = 92; s < S1 - 0.8; s += 1.55) K.quad('X', G, [s, -1.18, 24.45], [s + 1.3, -1.18, 24.45], [s + 1.3, 0.02, 25.95], [s, 0.02, 25.95], '#8fa7b0', [0.35, 1, 1, 0]);

  // ===== střechy
  K.box(G, S0, SM - 0.1, -0.6, 1.0, HS - 0.05, HS + 0.25, ZEL2);           // zelený lem nízkého dílu
  K.box(G, S0, S0 + 0.35, 1.0, D, HS, HS + 0.35, ZEL2); K.box(G, S0, SM, D - 0.35, D, HS, HS + 0.35, ZEL2);
  const zelen = (a, b, t0, t1, h0, h1, tl = 0) => {
    K.quad('R', G, [a, t0, h0], [b, t0, h0], [b, t1, h1], [a, t1, h1], ZEL);
    K.profil(G, [b, t0], [b, t1], [[0, h0 - 2.5], [t1 - t0, h1 - 3], [t1 - t0, h1 - 0.03], [0, h0 - 0.03]], 0.03, STEN, { od: tl });
    K.profil(G, [a, t1], [a, t0], [[0, h1 - 3], [t1 - t0, h0 - 2.5], [t1 - t0, h0 - 0.03], [0, h1 - 0.03]], 0.03, STEN, { od: 0 });
    for (let s = a + 1; s < b; s += 1.5) K.quad('R', G, [s - 0.07, t0, h0 + 0.05], [s + 0.07, t0, h0 + 0.05], [s + 0.07, t1, h1 + 0.05], [s - 0.07, t1, h1 + 0.05], ZEL2);
  };
  zelen(67.8, S1, 0.2, 10.0, 26, 28);                                      // hlavní plocha
  K.box(G, 67.8, SM, 0.6, 10.0, HS - 0.2, 25.9, STEN);
  K.quad('R', G, [67.8, 10.0, 28], [94.4, 10.0, 28], [94.4, D + 0.3, 27.5], [67.8, D + 0.3, 27.5], ZEL);
  K.box(G, 67.8, S1, D - 0.4, D, 25.5, 27.5, STEN);
  zelen(94.4, S1, 10.0, 18.0, 28, 26);                                     // jižní křídlo
  K.box(G, 94.4, S1, 17.4, 17.7, 25.4, 25.95, STEN);
  K.box(G, 67.9, S1, 0.1, 0.35, 25.9, 26.2, ZEL2);
  // skleněné pole a vikýřky
  K.quad('X', G, [73.6, 1.4, hr(1.4) + 0.12], [79.9, 1.4, hr(1.4) + 0.12], [79.9, 4.4, hr(4.4) + 0.12], [73.6, 4.4, hr(4.4) + 0.12], '#46535c', [0.2, 1, 1, 0]);
  for (let s = 73.6; s <= 80; s += 1.26) K.box(G, s - 0.06, s + 0.06, 1.4, 4.4, 26.1, hr(1.4) + 0.2, '#8c8078');
  for (const s of [71.4, 84.5, 88.3, 90.6, 93.4, 96.8, 100.6]) { K.box(G, s - 0.4, s + 0.4, 5.6, 7.0, hr(5.6) - 0.1, hr(7) + 0.4, ZEL2, { top: '#8fb3a4' }); K.okna(G, [s - 0.4, 5.6], [s + 0.4, 5.6], { pocet: 1, sirka: 0.6, rady: [[hr(5.6) + 0.1, hr(5.6) + 0.55]], sklo: SKLO, ram: null, parapet: false }); }
  K.box(G, 103.2, 104.8, 6.4, 7.5, 27, 27.9, '#4b4f50');
  // strojovna, nižší blok a zelený přístavek
  K.box(G, 72.0, 80.8, 9.1, 18.0, 23, 33, '#b9b5ad', { top: SEDA });
  K.rimsa(G, [[72, 9.1], [80.8, 9.1], [80.8, 18], [72, 18]], 32.6, 0.6, 0.15, '#9a9893', { top: '#77787a' });
  K.box(G, 75.0, 77.6, 12.0, 14.4, 33, 34.4, '#c4c2bc', { top: '#cfcdc8' });
  K.okna(G, [80.8, 9.1], [80.8, 18.0], { pocet: 3, sirka: 1.3, rady: [[31.2, 32.2]], sklo: SKLO, ram: null, parapet: false });
  for (const [s, t, v] of [[72.8, 9.9, 4.0], [80.0, 10.2, 2.8], [73.0, 17.2, 3.2]]) { K.box(G, s - 0.06, s + 0.06, t - 0.06, t + 0.06, 33, 33 + v, '#d5d6d6'); for (const k of [0.55, 0.8]) K.box(G, s - 0.6, s + 0.6, t - 0.04, t + 0.04, 33 + v * k, 33.1 + v * k, '#d5d6d6'); }
  K.box(G, 80.6, 87.0, 9.7, 17.3, 23, 30.8, '#ded9cd', { top: '#8f8379' });
  for (const q of [[80.8, 87.0, 9.7, 10.0], [80.8, 87.0, 17.0, 17.3], [86.7, 87.0, 10.0, 17.0]]) K.box(G, ...q, 30.8, 31.4, '#e8e4da');
  K.okna(G, [87.0, 9.9], [87.0, 17.3], { pocet: 2, sirka: 1.4, okraj: 1.2, rady: [[28.6, 29.9]], sklo: SKLO, ram: null, parapet: false });
  K.box(G, 67.8, 72.0, 9.4, 17.2, 23, 24.3, STEN);                          // přístavek s prosklenou zelenou pultovou střechou
  K.quad('R', G, [67.6, 9.2, 26.6], [67.6, 17.4, 24.3], [72.0, 17.4, 24.3], [72.0, 9.2, 26.6], ZEL2);
  K.profil(G, [67.8, 17.2], [67.8, 9.4], [[0, 24.2], [7.8, 24.2], [7.8, 26.4], [0, 24.35]], 0.03, STEN, { od: 0 });
  K.profil(G, [86.88, 17.3], [86.88, 20.4], [[0, 22], [3.1, 22], [3.1, 23.95], [0, 26.35]], 0.03, STEN, { od: 0 });
  K.quad('R', G, [80.8, 17.3, 26.4], [86.9, 17.3, 26.4], [86.9, 20.4, 24.0], [80.8, 20.4, 24.0], ZEL2);

  // ===== dvorní strany (odhad: hladký světlý beton, pravidelná okna)
  const RD = Array.from({ length: 8 }, (_, i) => [1.0 + i * 3.0, 2.7 + i * 3.0]).filter(([a]) => a > 3);
  const DO = { sklo: SKLO, ram: '#a9a59c', ramS: 0.08, parapet: false, sirka: 1.7 };
  K.okna(G, [S1, D], [S1, 17.7], { ...DO, pocet: 2, rady: RD });           // JZ konec křídla nad dvorem
  K.okna(G, [S1, 17.7], [94.4, 17.7], { ...DO, pocet: 4, rady: RD });
  K.okna(G, [94.4, 17.7], [94.4, D], { ...DO, pocet: 2, rady: RD });
  K.okna(G, [94.4, D], [87.3, D], { ...DO, pocet: 2, rady: RD });
  K.okna(G, [87.3, D], [87.3, 17.7], { ...DO, pocet: 2, rady: RD.slice(0, 6) });
  K.okna(G, [69.3, D], [S0, D], { ...DO, pocet: 2, sirka: 1.4, rady: RD.slice(0, 6) });
  for (let h = 3.3; h < 24; h += 3) { K.box(G, 94.38, S1, 17.7, 17.76, h, h + 0.2, '#c2bdb1'); K.box(G, S1, S1 + 0.05, D, 17.7, h, h + 0.2, '#c2bdb1'); }

  // ===== markýza a záhony před vstupem
  const Q = [[73.0, 0.0]]; for (let i = 0; i <= 10; i++) { const f = Math.PI * (1 - i / 10); Q.push([76.6 + Math.cos(f) * 3.6, -1.6 - Math.sin(f) * 4.0]); } Q.push([80.2, 0.0]);
  K.hranol(G, Q, 3.3, 4.3, CERNA2, { vicko: '#77857d' });
  for (const s of [74.4, 78.8]) K.valec(G, s, -4.2, 0.14, DNO, 3.4, 6, '#8d8f8f');
}
