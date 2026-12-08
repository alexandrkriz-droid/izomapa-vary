// Obchodní dům čp. 82 (Vřídelní 82/9, obchodní dům Baťa, funkcionalismus kolem 1930). Úzký bílý dům v řadě mezi nízkým domem
// čp. 81 (SZ) a domem Rubín čp. 83 (JV). Průčelí k řece: prosklený parter (výlohy a nad nimi druhý pás skla), nad ním vystouplý
// arkýř přes 4 patra s pásovými okny a bílými parapetními pásy, nahoře ustoupené patro s terasou a zábradlím a bílá atika s úzkým
// modrým pásem. Za uliční částí vyšší zadní hmota (laser ~26 m) s křídlem za domem čp. 81 (bílá stěna s okny, foto 01 a 06).
// Model podle fotek z Commons (04 čelně: výšky pater, 01, 06, 08, 03 detail atiky), ortofota a laseru DMP 1G (uliční část ~23 m,
// zadní ~26 m). Reklamní nápisy, polepy výloh a labuť na atice záměrně vynechány (holá fasáda).
// Rámec G: s podél ulice od SZ rohu (soused čp. 81) k JV (Rubín), t od uliční čáry dovnitř bloku (k SV), h nad M.g.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];                          // světové (json) -> místní
  const O = w(1421.29, 1297.39), ang = Math.atan2(1288.3 - 1297.39, 1428.97 - 1421.29);
  const G = K.svet.sub(O[0], O[1], ang);

  const BILA = '#e9e8e2', BILA2 = '#dedcd5', RAM = '#b9bcbf', SKLO = '#3d4a56', SKLO2 = '#2f3a45', SKLOP = '#4a5a66';
  const STRECHA = '#8d8c88', SOKL = '#8f8c86', MODRA = '#3a4f7a';
  const E1 = 23.0, E2 = 25.8, TP = 12;                           // atika uliční části, zadní hmota, hloubka uliční části

  // půdorys z dat v rámci G (oid 7073f2fb)
  const PU = [[0, 0], [11.9, 0], [12.45, TP], [0.56, TP]];
  const PZ = [[0.56, TP], [12.45, TP], [13.12, 26.52], [6.42, 27.27], [0.44, 27.42], [0, 23.29], [-3.83, 23.48], [-4.18, 16.05],
    [-0.59, 16.05], [-0.7, 13.77], [0.64, 13.71]];

  // ===== zadní vyšší hmota (s křídlem za čp. 81)
  K.hranol(G, PZ, K.dno, E2, BILA2, { vicko: STRECHA });
  K.rimsa(G, PZ, E2, 0.6, 0.05, BILA);
  for (const e of K.hrany(G, PZ)) {
    if (e.L < 2.5 || e.soused > 0.5) continue;
    const vid = e.divak > -0.1, n = Math.max(1, Math.round(e.L / 2.6));
    const poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    // SZ křídlo nad čp. 81 je vidět jen od ~15 m, níž ho kryjí sousedi
    const rady = Math.abs(e.A[1] - e.B[1]) < 0.3 && e.A[1] < 16.5 && e.A[1] > 15.5
      ? [[16.0, 17.5], [19.6, 21.1], [23.2, 24.6]] : [[1.6, 3.2], [5.6, 7.2], [9.2, 10.8], [12.8, 14.4], [16.4, 18.0], [20.0, 21.6], [23.2, 24.6]];
    if (e.A[1] > TP - 0.2 && e.B[1] > TP - 0.2 && Math.abs(e.A[1] - TP) < 0.2 && Math.abs(e.B[1] - TP) < 0.2) continue;   // schod nad uliční částí zvlášť
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.1, rady, sklo: SKLO, ram: vid ? RAM : null, ramS: 0.08, parapet: false });
  }
  // schod mezi uliční a zadní částí (h 23–25.8): nízký pás oken nad střechou uliční části
  K.okna(G, [0.56, TP], [12.45, TP], { pocet: 5, sirka: 1.4, rady: [[23.7, 25.0]], sklo: SKLO, ram: null, parapet: false, sviti: 0.2 });

  // ===== uliční část
  const S0 = 0.45, S1 = 11.45, V = 0.45, TU = 1.5;               // arkýř mezi bočními pilíři, předstup, ustoupení horního patra
  const tS = (t) => 11.9 + 0.55 * t / TP, tZ = (t) => 0.56 * t / TP;  // boční hrany uliční části v hloubce t
  K.hranol(G, [[tZ(TU), TU], [tS(TU), TU], PU[2], PU[3]], K.dno, E1, BILA, { vicko: STRECHA });   // průčelí hmoty ustoupené o TU
  K.box(G, 0.3, 11.6, 0, TU, K.dno, 4.75, BILA2, { top: BILA2 });  // parter za výlohami
  // parter: výlohy, vlys, horní pás skla, vstup vpravo
  K.box(G, S0, S1, -0.05, 0.02, K.dno, 0.35, SOKL);
  K.quad('X', G, [S0, -0.04, 0.35], [S1, -0.04, 0.35], [S1, -0.04, 2.6], [S0, -0.04, 2.6], SKLOP, [0.6, 1, 0, 0]);
  K.quad('X', G, [S0, -0.05, 2.6], [S1, -0.05, 2.6], [S1, -0.05, 3.1], [S0, -0.05, 3.1], '#c9c9c6');
  K.quad('X', G, [S0, -0.04, 3.1], [S1, -0.04, 3.1], [S1, -0.04, 4.75], [S0, -0.04, 4.75], SKLO2, [0.4, 1, 0, 0]);
  K.quad('X', G, [9.9, -0.06, 0.1], [11.1, -0.06, 0.1], [11.1, -0.06, 2.5], [9.9, -0.06, 2.5], '#2a3038');   // vstup
  for (let s = S0 + 1.6; s < S1 - 0.3; s += 1.6) K.box(G, s - 0.05, s + 0.05, -0.1, 0, 0.35, 4.75, RAM);   // sloupky výloh

  // arkýř s pásovými okny (4 patra) a bílými parapetními pásy
  K.box(G, S0, S1, -V, TU, 4.75, 19.7, BILA, { top: BILA2 });
  K.quad('X', G, [S0, -V, 4.75], [S0, 0, 4.75], [S1, 0, 4.75], [S1, -V, 4.75], K.sv(BILA, 0.8));   // podhled
  const pasy = [[6.4, 8.6], [9.9, 12.0], [13.3, 15.6], [16.5, 18.9]];
  for (const [h0, h1] of pasy) {
    K.quad('X', G, [S0 + 0.15, -V - 0.03, h0], [S1 - 0.15, -V - 0.03, h0], [S1 - 0.15, -V - 0.03, h1], [S0 + 0.15, -V - 0.03, h1], SKLO, [0.45, 1, 0, 0]);
    for (let s = S0 + 0.15 + 1.375; s < S1 - 0.3; s += 1.375) K.quad('X', G, [s - 0.06, -V - 0.05, h0], [s + 0.06, -V - 0.05, h0], [s + 0.06, -V - 0.05, h1], [s - 0.06, -V - 0.05, h1], RAM);
    K.quad('X', G, [S0 + 0.15, -V - 0.05, h1 - 0.06], [S1 - 0.15, -V - 0.05, h1 - 0.06], [S1 - 0.15, -V - 0.05, h1], [S0 + 0.15, -V - 0.05, h1], RAM);
    // boční čela arkýře prosklená stejně (vidět ze šikma)
    for (const [s, A, B] of [[S0, [S0, 0], [S0, -V]], [S1, [S1, -V], [S1, 0]]]) K.quad('X', G, [A[0] + (s === S0 ? -0.02 : 0.02), A[1], h0], [B[0] + (s === S0 ? -0.02 : 0.02), B[1], h0], [B[0] + (s === S0 ? -0.02 : 0.02), B[1], h1], [A[0] + (s === S0 ? -0.02 : 0.02), A[1], h1], SKLO);
  }
  // ustoupené patro: terasa nad arkýřem, prosklená stěna 1,5 m za čarou průčelí, zábradlí, bílá atika s modrým pásem
  K.box(G, S0, S1, -V, TU, 19.62, 19.72, BILA2);
  K.quad('X', G, [S0, TU - 0.02, 19.7], [S1, TU - 0.02, 19.7], [S1, TU - 0.02, 21.2], [S0, TU - 0.02, 21.2], SKLO, [0.5, 1, 0, 0]);
  for (let s = S0 + 1.375; s < S1 - 0.3; s += 1.375) K.box(G, s - 0.05, s + 0.05, TU - 0.08, TU, 19.7, 21.2, RAM);
  K.box(G, S0, S1, TU - 0.15, TU + 0.2, 21.2, E1, BILA, { top: BILA2 });   // atika nad ustoupeným patrem (čelo)
  K.quad('X', G, [S0 + 0.5, TU - 0.17, 21.95], [S1 - 0.5, TU - 0.17, 21.95], [S1 - 0.5, TU - 0.17, 22.3], [S0 + 0.5, TU - 0.17, 22.3], MODRA);
  K.quad('X', G, [S0, -0.01, 19.7], [S1, -0.01, 19.7], [S1, TU, 19.7], [S0, TU, 19.7], BILA2);
  // ustoupené čelo zakrývá krajní pilíře: boční pilíře průčelí v plné výšce
  K.box(G, 0, S0, -V - 0.05, TU, 0.35, E1, BILA, { top: BILA2 });
  K.box(G, S1, 11.95, -V - 0.05, TU, 0.35, E1, BILA, { top: BILA2 });
  K.box(G, 0, S0, -V - 0.05, 0.02, K.dno, 0.35, SOKL);
  K.box(G, S1, 11.95, -V - 0.05, 0.02, K.dno, 0.35, SOKL);
  // zábradlí terasy (trubkové)
  K.box(G, S0, S1, -V + 0.1, -V + 0.16, 20.65, 20.72, RAM);
  for (let s = S0 + 0.1; s < S1; s += 1.1) K.box(G, s - 0.03, s + 0.03, -V + 0.1, -V + 0.16, 19.7, 20.7, RAM);
  K.box(G, S0, S1, -V + 0.1, -V + 0.16, 20.15, 20.2, RAM);

  // ===== technika na střechách
  K.box(G, 5.2, 7.0, 6.0, 8.2, E1, E1 + 1.4, '#a9aaa7', { top: '#8f908d' });
  K.box(G, 3.0, 5.5, 18.5, 21.5, E2, E2 + 2.3, BILA2, { top: '#8f908d' });   // strojovna výtahu
}
