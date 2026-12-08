// Dům Petr (Vřídelní 85/13), řadový dům mezi domem Rubín (SZ) a domem čp. 86 (JV). Krémová fasáda s vínově červenými prvky:
// přízemí s obchody v obloukových červených rámech a vstupem uprostřed, v 1. patře 7 oken v obloučkové arkádě se soustruženými
// sloupky a ornamentálním vlysem, ve 2. patře 7 oken v hrázděném rastru, nad nimi strmá šedá šindelová střecha s hřebenem podél
// ulice, uprostřed průčelí štítový vikýř (vínový s ornamenty, dvě okna, kulaté okénko), po stranách malé vikýře.
// Za předním domem (hloubka ~11 m) nízká zadní hmota hotelu se skleněným jehlanovým světlíkem (ortofoto) a dvorem pod svahem.
// Model podle fotek z Commons (02 čelně: výšky pater, 03 přízemí, 04 a 05 se sousedy), ortofota a laseru DMP 1G (přední dům
// hřeben ~16 m, zadní hmota ~9–10 m; max 23 m v laseru patří na hraně vysokému sousedovi za domem čp. 86). Nápisy vynechány.
// Rámec G: s podél ulice od SZ rohu (soused Rubín) k JV, t od uliční čáry dovnitř bloku (k SV), h nad M.g.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1436.26, 1280.26), G = K.svet.sub(O[0], O[1], Math.atan2(1270.89 - 1280.26, 1444.66 - 1436.26));

  const KREM = '#ebe1c6', CERV = '#7a302b', CERV2 = '#8a4540', STRECHA = '#67625c', SKLO = '#3b4450', SKLO2 = '#2c333c';
  const SOKL = '#9a8f80', ZADNI = '#ddd5c0', PLOCHA = '#5b5853', DVERE = '#4b2c25';
  const L = 12.58, D = 11.0, E = 10.0, HR = 15.6;                 // šířka průčelí, hloubka předního domu, okap, hřeben

  // ===== zadní nízká hmota (zbytek půdorysu z dat za předním domem a za domem čp. 86)
  const PZ = [[L, 0], [17.09, 5.06], [21.47, 11.96], [21.48, 16.66], [18.98, 17.03], [19.5, 19.46], [2.05, 27.47], [2.05 * D / 27.47, D], [L, D]];
  const HZ = 9.0;
  K.hranol(G, PZ, K.dno, HZ, ZADNI, { vicko: PLOCHA });
  K.rimsa(G, PZ, HZ, 0.4, 0.05, '#cfc6b0');
  for (const e of K.hrany(G, PZ)) {
    if (e.L < 3 || e.soused > 0.4) continue;
    const n = Math.max(1, Math.round(e.L / 3)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.5, 3.2], [5.2, 6.9]], sklo: SKLO, ram: null, parapet: false });
  }
  // skleněný jehlanový světlík nad halou (ortofoto)
  K.box(G, 4.6, 10.2, 18.4, 24.0, HZ, HZ + 0.4, '#8c8a85');
  K.jehlan(G, 7.4, 21.2, 3.6, 0, HZ + 0.4, HZ + 2.6, 4, '#7d8d99', { buf: 'X' });

  // ===== přední dům
  const PF = [[0, 0], [L, 0], [L, D], [2.05 * D / 27.47, D]];
  K.hranol(G, PF, K.dno, 0.3, SOKL, { vicko: false });
  K.hranol(G, PF, 0.3, E, KREM, { vicko: false });
  K.sedlo(G, -0.05, L + 0.05, 0, D, E, HR - E, STRECHA, { presah: 0.35, stit: KREM });

  const A = [0, 0], B = [L, 0];                                     // průčelí, vnějšek vpravo = −t
  const pas = (h0, h1, col, k = 0.06, s0 = 0, s1 = L) => K.box(G, s0, s1, -k, 0, h0, h1, col);
  // přízemí: obchody v červených obloukových rámech, vstup uprostřed
  K.okna(G, A, B, { pozice: [2.5, 10.9], pocet: 2, sirka: 3.6, rady: [[0.5, 3.0]], oblouk: 'seg', sklo: SKLO2, ram: CERV, ramS: 0.22, parapet: false, sviti: 0.8 });
  K.okna(G, A, B, { pozice: [2.5, 10.9], pocet: 2, sirka: 3.6, rady: [[0.5, 3.0]], oblouk: 0, sklo: SKLO2, ram: null, parapet: false, pricle: CERV, sviti: 0 });
  K.dvere(G, A, B, 7.2, 1.7, 3.0, { oblouk: 'pul', barva: DVERE, ram: CERV, ramS: 0.2 });
  pas(3.95, 4.4, CERV, 0.1);                                        // trám nad přízemím
  // 1. patro: arkáda – okna v krémových obloucích, mezi nimi červené sloupky, nahoře ornamentální vlys
  const POZ = [0.87, 2.48, 4.16, 5.84, 7.64, 9.44, 11.24];
  pas(6.5, 7.05, CERV2, 0.05);
  pas(7.05, 7.4, CERV, 0.1);
  K.okna(G, A, B, { pozice: POZ, pocet: 7, sirka: 0.95, rady: [[4.75, 6.2]], oblouk: 'seg', sklo: SKLO, ram: '#f4efe2', ramS: 0.22, parapet: false, pricle: '#f4efe2' });
  for (let i = 0; i <= 7; i++) {
    const s = i === 0 ? 0.12 : i === 7 ? L - 0.12 : (POZ[i - 1] + POZ[i]) / 2;
    K.box(G, s - 0.1, s + 0.1, -0.16, 0, 4.4, 6.5, CERV);
    K.box(G, s - 0.17, s + 0.17, -0.2, 0, 6.3, 6.5, CERV);          // hlavice
  }
  // 2. patro: hrázděný rastr s okny v červených rámech
  pas(7.4, 7.55, KREM, 0.04);
  K.okna(G, A, B, { pozice: POZ, pocet: 7, sirka: 0.95, rady: [[7.95, 9.2]], sklo: SKLO, ram: CERV, ramS: 0.13, parapet: true, pricle: '#f4efe2' });
  for (let i = 0; i <= 7; i++) {
    const s = i === 0 ? 0.1 : i === 7 ? L - 0.1 : (POZ[i - 1] + POZ[i]) / 2;
    K.box(G, s - 0.08, s + 0.08, -0.08, 0, 7.4, 9.6, CERV);
  }
  pas(9.55, 10.0, CERV, 0.15);                                      // okapový trám

  // ===== štítový vikýř uprostřed průčelí (vínový, ornamenty, dvě okna, kulaté okénko)
  {
    const s0 = 3.3, s1 = 9.5, W = s1 - s0, HS = 12.25, HV = 15.9;
    K.box(G, s0, s1, 0, 5.2, E - 0.2, HS, CERV2);
    K.profil(G, [s0, 0], [s1, 0], [[0, E], [W, E], [W, HS], [W / 2, HV - 0.25], [0, HS]], 0.3, CERV2, { od: -0.25 });
    K.okna(G, [s0, 0], [s1, 0], { pozice: [2.1, 4.1], pocet: 2, sirka: 0.85, rady: [[10.6, 11.85]], sklo: SKLO, ram: '#efe6d6', ramS: 0.1, parapet: true, pricle: '#efe6d6', od: 0.1 });
    pas(12.15, 12.4, CERV, 0.25, s0 - 0.1, s1 + 0.1);               // římsa štítu
    // světlejší ornamenty (náznak) a kulaté okénko
    for (const [u, h] of [[0.9, 11.2], [W - 0.9, 11.2], [1.6, 13.0], [W - 1.6, 13.0], [W / 2, 14.6]]) K.box(G, s0 + u - 0.3, s0 + u + 0.3, -0.13, 0, h - 0.3, h + 0.3, '#934f48');
    K.quad('X', G, [s0 + W / 2 - 0.3, -0.15, 13.2], [s0 + W / 2 + 0.3, -0.15, 13.2], [s0 + W / 2 + 0.3, -0.15, 13.8], [s0 + W / 2 - 0.3, -0.15, 13.8], SKLO2);
    K.sedlo(G, s0, s1, -0.25, 5.2, HS, HV - HS, STRECHA, { osa: 't', presah: 0.35, stit: false });
  }
  // malé vikýře na přední ploše střechy a komín u souseda Rubín
  for (const s of [1.55, 11.2]) K.vikyr(G, s, 1.6, 0, 1.0, 1.4, 11.3, 0.9, '#4f4a45', STRECHA, { ram: null });
  K.vikyr(G, 2.3, 4.0, 0, 0.7, 1.0, 13.6, 0.6, '#4f4a45', STRECHA, { ram: null });
  K.box(G, 1.0, 1.6, 6.8, 7.4, HR - 1.5, HR + 1.1, '#d9d2c2', { top: '#4e4a45' });
}
