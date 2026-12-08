// Spa Hotel Marttel (Lidická 447), Karlovy Vary – bílý 7podlažní hotelový hranol u fotbalového stadionu.
// Podle vlastních fotek Alexe (marttel-7..11), ortofota a laseru DMP 1G.
// Rámec F = rám z json (s podél delší strany: +s = sever, t napříč: +t = západ k parkovišti a k divákovi mapy).
// Hmoty (laser nad terénem): hlavní hranol s −10,5..17,7 × t −4..10,9, atika ~20 m; jižní modrá věž s −15..−9,6 × t −2,5..8,8
// ~23,4 m; technická nástavba na střeše ~23 m; východní přízemní přístavba (podnož) ~4,2 m; severní přízemní blok s terasou
// ~3,3 m; jižní nízká bílá přístavba (druhý oid) ~4,6 m.
// Západní průčelí: přízemí obložené světlým kamenem, prosklená markýza nad vstupem, pás oken; 6 pater oken s šedými rámy,
// u severního konce šedý pás s balkony a skleněným zábradlím. Severní čelo: šedý pás s balkony uprostřed.
// Východ (odvrácený): lodžie v bílém rastru se skleněným zábradlím a modrými výplněmi, šedý pás schodiště.
export default function (M, K) {
  const F = K.ramec(M.ram.x, M.ram.y, M.g, M.data.ram.a), D = K.dno;
  const BILA = '#ecebe6', BILA2 = '#dcdad4', SEDA = '#8d9196', SEDA2 = '#9fa3a7', MODRA = '#3c5d92', MODRA2 = '#334f7d';
  const KAMEN = '#b9ae9d', SKLO = '#3e4a58', SKLO2 = '#2e3845', RAM = '#7f858c', ZABR = '#a9c3c6', ZABRM = '#3f5c99';
  const STR = '#b4b3ae', STR2 = '#a3a29d', TMAVA = '#3c4148';
  const HP = 4.2, KP = 2.65, NP = 6, HA = 20.1;          // přízemí, výška patra, počet pater, atika
  const fb = (i) => HP + KP * i;                          // podlaha i-tého patra (0 = 1. NP nad přízemím)
  const RADY = Array.from({ length: NP }, (_, i) => [fb(i) + 0.85, fb(i) + 2.25]);

  // ---------- hlavní hranol ----------
  const S0 = -10.5, S1 = 17.7, T0 = -4.0, T1 = 10.9;
  // přízemí: na západě a severu kamenný obklad, jinak bílé
  K.box(F, S0, S1, T0, T1, D, HP, BILA, { top: STR });
  K.box(F, S0 + 0.2, S1, T1 - 0.1, T1 + 0.08, D, HP, KAMEN);                       // obklad západ
  K.box(F, S1 - 0.1, S1 + 0.08, 2.0, T1 + 0.08, D, HP, KAMEN);                      // obklad sever (k terase)
  K.box(F, S0, S1, T0, T1, HP, HA, BILA, { top: STR });
  K.rimsa(F, [[S0, T0], [S1, T0], [S1, T1], [S0, T1]], HA, 0.25, 0.08, BILA2);
  // stropní linka nad přízemím (lehký předstup)
  K.box(F, S0, S1, T1, T1 + 0.25, HP - 0.3, HP, BILA2);

  // ---------- západní průčelí (k divákovi) ----------
  // zeď A -> B má vnějšek vpravo: západní (+t) strana jde od S1 k S0
  const ZA = [S1, T1], ZB = [S0, T1];
  const u = (s) => S1 - s;                                // poloha na západní zdi (od severního rohu)
  // šedý pás s balkony u severního konce
  const GB0 = 11.2, GB1 = 14.6;
  K.box(F, GB0, GB1, T1, T1 + 0.06, HP, HA - 0.4, SEDA);
  for (let i = 0; i < NP; i++) {
    const z = fb(i);
    K.okna(F, ZA, ZB, { pozice: [u((GB0 + GB1) / 2)], pocet: 1, sirka: 2.0, rady: [[z + 0.1, z + 2.3]], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false, od: 0.08 });
    K.box(F, GB0 + 0.1, GB1 - 0.1, T1, T1 + 1.3, z - 0.22, z, SEDA2);                         // deska balkonu
    K.box(F, GB0 + 0.15, GB1 - 0.15, T1 + 1.2, T1 + 1.3, z, z + 1.05, ZABR);                  // sklo zábradlí
    K.box(F, GB0 + 0.15, GB0 + 0.25, T1, T1 + 1.3, z, z + 1.05, ZABR);
    K.box(F, GB1 - 0.25, GB1 - 0.15, T1, T1 + 1.3, z, z + 1.05, ZABR);
    K.box(F, GB0 + 0.15, GB1 - 0.15, T1 + 1.18, T1 + 1.32, z + 1.0, z + 1.08, RAM);           // madlo
  }
  // okna pater: 5 dvojic jižně od balkonového pásu (šedé rámy), u severního rohu úzká okna
  K.okna(F, ZA, ZB, { pozice: Array.from({ length: 10 }, (_, k) => u(8.6 - Math.floor(k / 2) * 4.0 + (k % 2 ? -0.8 : 0.8))), pocet: 10, sirka: 1.25, rady: RADY, sklo: SKLO, ram: RAM, ramS: 0.14, parapet: false });
  K.okna(F, ZA, ZB, { pozice: [u(16.3)], pocet: 1, sirka: 0.7, rady: RADY, sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false });
  // přízemí: vstup pod markýzou, dlouhý pás oken jižně od něj
  K.okna(F, ZA, ZB, { pozice: [u(8.6)], pocet: 1, sirka: 3.0, rady: [[0.15, 3.2]], sklo: SKLO2, ram: KAMEN, ramS: 0.2, parapet: false, sviti: 1, od: 0.12 });
  K.okna(F, ZA, ZB, { pozice: [u(-1.5)], pocet: 1, sirka: 13.0, rady: [[0.7, 3.2]], sklo: '#56636c', ram: RAM, ramS: 0.12, parapet: false, sviti: 0.5, od: 0.12 });
  K.pilastry(F, ZA, ZB, Array.from({ length: 12 }, (_, k) => u(-7.5 + k * 1.1)), 0.08, 0.06, 0.7, 3.2, RAM);
  K.okna(F, ZA, ZB, { pozice: [u(13.5), u(15.6)], pocet: 2, sirka: 1.4, rady: [[0.9, 3.0]], sklo: SKLO2, ram: RAM, ramS: 0.1, parapet: false, od: 0.12 });
  // skleněná markýza nad vstupem (na nosnících)
  K.box(F, 5.8, 11.4, T1 + 0.1, T1 + 2.6, 3.55, 3.7, '#8fb1b0');
  for (const s of [6.2, 8.6, 11.0]) K.tram(F, [s, T1 + 0.1, 4.3], [s, T1 + 2.5, 3.7], 0.08, 0.08, RAM);
  // schody před vstupem
  K.schody(F, 7.2, 10.0, T1 + 2.4, T1 + 0.1, D, 0.15, 1, KAMEN);

  // ---------- severní čelo ----------
  const NA = [S1, T0], NB = [S1, T1];                     // vnějšek vpravo = +s (sever)
  const nu = (t) => t - T0;
  const NG0 = 2.2, NG1 = 5.4;
  K.box(F, S1, S1 + 0.06, NG0, NG1, HP, HA - 0.4, SEDA);
  for (let i = 0; i < NP; i++) {
    const z = fb(i);
    K.okna(F, NA, NB, { pozice: [nu((NG0 + NG1) / 2)], pocet: 1, sirka: 1.9, rady: [[z + 0.1, z + 2.3]], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false, od: 0.08 });
    K.box(F, S1, S1 + 1.2, NG0 + 0.1, NG1 - 0.1, z - 0.22, z, SEDA2);
    K.box(F, S1 + 1.1, S1 + 1.2, NG0 + 0.15, NG1 - 0.15, z, z + 1.05, ZABR);
    K.box(F, S1 + 1.1, S1 + 1.2, NG0 + 0.15, NG0 + 1.4, z, z + 1.05, ZABRM);
  }
  K.okna(F, NA, NB, { pozice: [nu(-2.6), nu(-1.4), nu(-0.2), nu(6.8), nu(8.0), nu(9.2)], pocet: 6, sirka: 0.6, rady: RADY.map(([a, b]) => [a + 0.2, b]), sklo: SKLO, ram: RAM, ramS: 0.08, parapet: false });

  // ---------- východní (odvrácená) strana: lodžie v bílém rastru, šedý pás, okna ----------
  const EA = [S0, T0], EB = [S1, T0];                     // vnějšek vpravo = −t
  const L0 = S0 + 0.3, L1 = 4.0;                          // úsek lodžií
  K.box(F, L0, L1, T0 - 0.02, T0 + 1.2, HP, HA - 0.5, SKLO2, { top: STR });                // zapuštěná stěna (tmavá)
  for (let k = 0; k <= 4; k++) { const s = L0 + (L1 - L0) * k / 4; K.box(F, s - 0.2, s + 0.2, T0 - 0.15, T0 + 1.2, HP, HA - 0.4, BILA); }
  for (let i = 0; i < NP; i++) {
    const z = fb(i);
    K.box(F, L0, L1, T0 - 0.15, T0 + 1.2, z - 0.2, z, BILA);                                 // stropní deska
    K.box(F, L0, L1, T0 - 0.15, T0 - 0.05, z, z + 1.0, ZABR);
    for (let k = 0; k < 4; k++) { const s = L0 + (L1 - L0) * (k + 0.62) / 4; K.box(F, s, s + 1.0, T0 - 0.17, T0 - 0.13, z + 0.05, z + 0.95, ZABRM); }
  }
  K.box(F, L0, L1, T0 - 0.15, T0 + 1.2, HA - 0.6, HA, BILA);
  K.box(F, 4.0, 7.6, T0 - 0.06, T0, HP, 23.0, SEDA);                                        // šedý pás schodiště
  K.okna(F, EA, EB, { pozice: [5.8 - S0], pocet: 1, sirka: 1.6, rady: RADY, sklo: SKLO, ram: null, parapet: false });
  K.okna(F, EA, EB, { pozice: [8.6, 9.6, 10.6, 12.0, 13.0, 14.0, 15.4, 16.2, 17.0].map((q) => q - S0), pocet: 9, sirka: 0.6, rady: RADY.map(([a, b]) => [a + 0.2, b]), sklo: SKLO, ram: RAM, ramS: 0.08, parapet: false });

  // ---------- podnož na východě (přízemní přístavba) ----------
  const vychod = [[-4.4, -9.7], [17.7, -9.2], [17.7, T0], [-9.1, T0], [-9.1, -12.7], [-4.3, -12.6]];
  K.hranol(F, vychod, D, 4.2, BILA, { vicko: STR });
  K.okna(F, [-4.4, -9.7], [17.7, -9.2], { rady: [[1.0, 2.8]], rozestup: 2.6, sirka: 1.4, sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false });
  K.box(F, -10.5, 17.7, T0 - 0.1, T0, 4.2, 4.6, BILA2);

  // ---------- severní přízemní blok s terasou ----------
  const NS0 = S1, NS1 = 22.6, NT0 = 2.0, NT1 = 10.9;
  K.box(F, NS0, NS1, NT0, NT1, D, 3.3, KAMEN, { top: STR2 });
  K.okna(F, [NS1, NT0], [NS1, NT1], { pozice: [2.2, 4.5, 6.8], pocet: 3, sirka: 1.8, rady: [[0.6, 2.6]], sklo: SKLO2, ram: RAM, ramS: 0.1, parapet: false });
  K.okna(F, [NS1, NT1], [NS0, NT1], { pozice: [1.5, 3.5], pocet: 2, sirka: 1.6, rady: [[0.6, 2.6]], sklo: SKLO2, ram: RAM, ramS: 0.1, parapet: false });
  for (const [A, B] of [[[NS0, NT1], [NS1, NT1]], [[NS1, NT1], [NS1, NT0]], [[NS1, NT0], [NS0, NT0]]]) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), G = F.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));
    K.box(G, 0, L, -0.05, 0.05, 3.3, 4.35, ZABR);
    K.box(G, 0, L, -0.07, 0.07, 4.3, 4.4, RAM);
    for (let x = 1.6; x < L - 0.5; x += 3.2) K.box(G, x, x + 1.4, -0.07, -0.05, 3.35, 4.3, ZABRM);
  }

  // ---------- jižní modrá věž ----------
  const VS0 = -15.0, VS1 = -9.6, VT0 = -2.5, VT1 = 8.8, HV = 23.4;
  K.box(F, VS0, VS1, VT0, VT1, D, HV, MODRA, { top: STR2 });
  K.box(F, VS0 - 0.1, VS1, VT0 - 0.1, VT1 + 0.1, HV - 0.35, HV, MODRA2);
  for (let i = 0; i < NP + 1; i++) K.box(F, VS0 - 0.03, VS1, VT1, VT1 + 0.03, fb(i) - 0.05, fb(i) + 0.05, MODRA2);   // spáry panelů
  // západní čelo věže: svislý pás oken, nahoře prosklené
  K.okna(F, [VS1, VT1], [VS0, VT1], { pozice: [3.6], pocet: 1, sirka: 1.0, rady: [...RADY, [fb(6) + 0.3, HV - 0.6]], sklo: SKLO, ram: null, parapet: false });
  // jižní čelo věže: sloupec oken s francouzskými skleněnými balkonky, u kraje úzký prosklený pás
  const JA = [VS0, VT1], JB = [VS0, VT0];
  K.okna(F, JA, JB, { pozice: [4.2, 6.4], pocet: 2, sirka: 1.5, rady: RADY.slice(1), sklo: SKLO, ram: null, parapet: false });
  for (let i = 1; i < NP; i++) for (const t of [VT1 - 4.2, VT1 - 6.4]) K.box(F, VS0 - 0.35, VS0, t - 0.8, t + 0.8, fb(i) + 0.1, fb(i) + 1.05, '#7f9fb6');
  K.okna(F, JA, JB, { pozice: [1.0], pocet: 1, sirka: 0.6, rady: [[5.0, HV - 1.0]], sklo: SKLO, ram: null, parapet: false });
  // východní čelo věže
  K.okna(F, [VS0, VT0], [VS1, VT0], { pozice: [2.7], pocet: 1, sirka: 1.0, rady: RADY, sklo: SKLO, ram: null, parapet: false });

  // ---------- jižní nízká bílá přístavba (druhá budova z dat) ----------
  if (M.budovy[1]) {
    const Q = K.pudorys(1, F, 0.3);
    K.hranol(F, Q, D, 4.6, BILA, { vicko: STR });
    for (const e of K.hrany(F, Q)) {
      if (e.L < 4 || e.soused > 0.5) continue;
      K.okna(F, e.A, e.B, { rady: [[0.5, 3.4]], rozestup: 3.2, sirka: 2.2, sklo: SKLO2, ram: RAM, ramS: 0.08, parapet: false, sviti: 0.4 });
    }
    K.rimsa(F, Q, 4.6, 0.3, 0.06, BILA2);
    K.box(F, -20.5, -17.5, -6.0, -3.0, 4.6, 5.8, '#9ea4a9');                                 // vzduchotechnika
  }

  // ---------- střecha hlavního hranolu ----------
  K.box(F, 4.0, 11.0, -3.6, 5.0, HA, 23.0, SEDA2, { top: STR2 });                          // technická nástavba / schodiště
  K.box(F, 3.3, 11.7, -4.2, 5.6, 23.0, 23.3, TMAVA);                                         // přesahující tmavá stříška
  K.okna(F, [11.0, -3.6], [11.0, 5.0], { pozice: [4.3], pocet: 1, sirka: 4.0, rady: [[HA + 0.5, 22.4]], sklo: SKLO, ram: null, parapet: false });
  for (const [s, t, w, d, h] of [[-3, 2, 2.2, 1.6, 1.9], [0.5, 3.5, 1.4, 1.4, 1.5], [-7.5, 5.5, 1.8, 1.2, 1.3], [14, 7, 1.2, 1.2, 1.2]])
    K.box(F, s - w / 2, s + w / 2, t - d / 2, t + d / 2, HA, HA + h, '#a7aaad', { top: '#bdbfc0' });
  // zábradlí po obvodu střechy
  for (const [A, B] of [[[S0, T1 - 0.3], [S1, T1 - 0.3]], [[S1 - 0.3, T0], [S1 - 0.3, T1]]]) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), G = F.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));
    K.box(G, 0, L, -0.04, 0.04, HA + 0.95, HA + 1.03, RAM);
    for (let x = 0; x <= L; x += 2.5) K.box(G, x - 0.04, x + 0.04, -0.04, 0.04, HA, HA + 1.0, RAM);
  }
}
