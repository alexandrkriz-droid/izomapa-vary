// Dům Olympie (Goldener Schild), Divadelní náměstí 43/5, Karlovy Vary – pozdní secese s barokizující tendencí, 1911–13.
// Nárožní dům na jižním konci řady (sever = žlutý dům č. p. 247 s báněmi, jih = ulička a oranžový hotel Central).
// Průčelí do Divadelního náměstí míří na západ: 8 os = krajní pole po 2 oknech s balkony (plné zábradlí, v 1. patře zaoblené)
// a střední rizalit 4 os mezi pilastry, který přerůstá korunní římsu o patro a končí mohutným segmentovým štítem s půlkruhovým
// oknem. Přízemí obložené tmavou žulou (restaurace uprostřed, vchod v jižním poli). Mansardová břidlicová střecha s vikýřem
// nad každým krajním polem. Zadní (východní) část nižší, plochá a valbová střecha křídla.
// Podle fotek z Commons 01–09, ortofota a laseru DMP 1G. Laser i terén mapy tu leží na svahu Hálkova vrchu, výšky proto podle fotek
// (patro ~3,6 m) od úrovně ulice před průčelím (Z0 ≈ −3 m pod M.g). Půdorys v rámci F0 (střed M.ram, osy na východ a sever).
export default function (M, K) {
  const F0 = K.ramec(M.ram.x, M.ram.y, M.g, 0);                       // s = východ, t = sever od středu rámu (svět 1512,75 / 817,17)
  const ZED = '#eed8cb', LOSOS = '#e3b597', BILA = '#f1ebe3', ZULA = '#5c5f64', ZULA2 = '#6c6f73', BRID = '#4c535c';
  const SKLO = '#3e4a57', DVERE = '#4a3127', ZEL = '#2f2f31', ZED2 = '#e4d2c4';
  const Z0 = -3.0, z = (h) => Z0 + h;                                  // ulice před průčelím
  const E = z(16.0);                                                   // korunní římsa krajních polí

  // ===== půdorys (F0): přední trakt a zadní část s dvorkem
  const PRED = [[-13.07, -8.70], [-3.0, -8.53], [-3.0, 6.03], [-3.7, 6.04], [-7.14, 7.6], [-13.58, 8.29]];
  const ZAD = [[-3.0, -8.53], [-0.03, -8.50], [0, -4.51], [1.36, -4.38], [1.17, -0.19], [6.62, -0.11], [6.75, -7.43], [13.57, -7.26],
    [13.46, -2.15], [12.21, 3.57], [8.98, 3.80], [9.0, 5.81], [-3.0, 6.03]];
  // rámec průčelí G: počátek v SZ rohu, s 0..17 k jihu podél průčelí, t dovnitř (východ); zeď [0,0] -> [17,0] má vnějšek na západě
  const NW = [-13.58, 8.29], SW = [-13.07, -8.70];
  const aG = Math.atan2(SW[1] - NW[1], SW[0] - NW[0]), LG = Math.hypot(SW[0] - NW[0], SW[1] - NW[1]);
  const G = F0.sub(NW[0], NW[1], aG);
  const toG = (P) => P.map(([s, t]) => G.st(...F0.xy(s, t)));
  const PG = toG(PRED);

  // ===== hmoty
  K.hranol(G, PG, K.dno, z(4.7), ZULA, { vicko: false });
  K.hranol(G, PG, z(4.7), E, ZED, { vicko: false });
  K.hranol(F0, ZAD, K.dno, z(15.6), ZED2, { st: 11, vicko: '#5f6266' });
  K.rimsa(F0, ZAD, z(15.3), 0.3, 0.25, BILA);

  const box = (s0, s1, t0, t1, h0, h1, col, o) => K.box(G, s0, s1, t0, t1, h0, h1, col, o);
  const A = [0, 0], B = [LG, 0];
  // přízemí: žulový sokl, výkladec restaurace, okno, vchod s markýzkou
  box(0, LG, -0.12, 0.02, z(-1), z(4.7), ZULA);
  K.okna(G, A, B, { pozice: [2.1, 8.5], pocet: 2, sirka: 2.0, rady: [[z(0.7), z(4.0)]], sklo: SKLO, ram: '#4e3a2f', ramS: 0.12, parapet: false, sviti: 0.8, od: 0.15, pricle: '#4e3a2f' });
  K.okna(G, A, B, { pozice: [8.5], pocet: 1, sirka: 3.8, rady: [[z(0.6), z(4.1)]], sklo: SKLO, ram: '#4e3a2f', ramS: 0.14, parapet: false, sviti: 0.9, od: 0.15, pricle: '#4e3a2f' });
  K.dvere(G, A, B, 14.9, 1.7, z(3.6), { h0: z(0.15), barva: DVERE, ram: '#4e3a2f', ramS: 0.15, od: 0.15 });
  box(14.0, 15.8, -0.9, 0.02, z(3.75), z(4.0), ZEL);                   // stříška s lucernami nad vchodem
  box(0, LG, -0.3, 0.02, z(4.7), z(5.0), BILA);                         // pás nad přízemím

  // ===== patra krajních polí (s 0..4,3 a 12,7..17): 2 okna, balkony s plným zábradlím
  const RADY = [[z(5.5), z(7.6)], [z(9.0), z(11.1)], [z(12.5), z(14.5)]];
  const BOKY = [[0.25, 4.3, [1.35, 3.05]], [12.7, LG - 0.25, [13.95, 15.65]]];
  for (const [s0, s1, poz] of BOKY) {
    K.okna(G, A, B, { pozice: poz, pocet: 2, sirka: 0.95, rady: RADY, sklo: SKLO, ram: LOSOS, ramS: 0.22, parapet: false, pricle: BILA });
    RADY.forEach(([h0], i) => {
      const k = i === 0 ? 1.15 : 0.95, hb = h0 - 0.55;
      box(s0 + 0.1, s1 - 0.1, -k, 0.02, hb - 0.3, hb, BILA);                // deska
      box(s0 + 0.15, s1 - 0.15, -k, -k + 0.15, hb, hb + 0.85, LOSOS);       // plné zábradlí
      box(s0 + 0.1, s0 + 0.25, -k, 0.02, hb, hb + 0.85, LOSOS); box(s1 - 0.25, s1 - 0.1, -k, 0.02, hb, hb + 0.85, LOSOS);
      box(s0 + 0.15, s1 - 0.15, -k - 0.02, -k + 0.17, hb + 0.85, hb + 0.95, BILA);
      box(s0 + 0.15, s1 - 0.15, -k + 0.02, -k + 0.08, hb + 0.95, hb + 1.25, ZEL);   // kovové madlo
      for (const u of [s0 + 0.5, s1 - 0.5]) box(u - 0.15, u + 0.15, -k + 0.2, 0.02, hb - 1.0, hb - 0.3, BILA);   // konzoly
    });
    box(s0, s1, -0.12, 0.02, z(14.8), z(15.5), LOSOS);                    // vlys s ovály
    for (let u = s0 + 0.55; u < s1 - 0.3; u += 0.9) box(u - 0.25, u + 0.25, -0.16, 0.02, z(14.95), z(15.35), BILA);
  }

  // ===== střední rizalit (s 4,3..12,7): pilastry, lososové parapety, 3 patra + patro nad římsou, segmentový štít
  const R0 = 4.3, R1 = 12.7, RV = 0.35, POZ = [5.35, 7.45, 9.55, 11.65], ER = z(18.6);
  box(R0, R1, -RV, 0.02, z(5.0), ER, ZED);
  const RA = [R0, -RV], RB = [R1, -RV];
  K.pilastry(G, RA, RB, [0.2, 2.1, 4.2, 6.3, 8.2], 0.4, 0.14, z(5.0), z(15.4), BILA);
  K.okna(G, RA, RB, { pozice: POZ.map((u) => u - R0), pocet: 4, sirka: 1.0, rady: [...RADY, [z(16.4), z(18.0)]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: BILA });
  for (const u of POZ) for (const [h0] of RADY) box(u - 0.6, u + 0.6, -RV - 0.08, -RV + 0.02, h0 - 1.35, h0 - 0.15, LOSOS);
  box(R0, R1, -RV - 0.1, -RV + 0.02, z(14.8), z(15.5), LOSOS);
  for (let u = R0 + 0.5; u < R1 - 0.3; u += 0.9) box(u - 0.25, u + 0.25, -RV - 0.14, -RV + 0.02, z(14.95), z(15.35), BILA);
  // korunní římsa kolem předního traktu, přes rizalit, a římsa rizalitu nad podkrovím
  box(0, LG, -0.55, 0.02, E - 0.5, E, BILA);
  box(R0 - 0.1, R1 + 0.1, -RV - 0.6, 0.02, E - 0.5, E, BILA);
  box(LG - 0.02, LG + 0.45, 0, 10.3, E - 0.45, E, BILA);
  box(R0 - 0.15, R1 + 0.15, -RV - 0.45, 0.02, ER - 0.35, ER, BILA);
  // podkroví rizalitu (hmota do hloubky) a sedlová střecha k mansardě
  box(R0, R1, -RV, 5.6, E, ER, ZED);
  K.sedlo(G, R0 - 0.05, R1 + 0.05, -RV, 5.8, ER, 3.4, BRID, { osa: 't', presah: 0.2, stit: false });
  // segmentový štít s rameny a půlkruhovým oknem, kovová stříška
  const W = R1 - R0, prof = [[0, ER], [0, ER + 0.7], [0.55, ER + 0.95], [0.9, ER + 1.6]];
  for (let i = 0; i <= 10; i++) { const a = Math.PI * (1 - i / 10); prof.push([W / 2 + Math.cos(a) * (W / 2 - 1.05), ER + 1.6 + Math.sin(a) * 1.85]); }
  prof.push([W - 0.9, ER + 1.6], [W - 0.55, ER + 0.95], [W, ER + 0.7], [W, ER]);
  const filt = prof.filter((q, i) => i === 0 || Math.hypot(q[0] - prof[i - 1][0], q[1] - prof[i - 1][1]) > 1e-3);
  K.profil(G, [R1, -RV], [R0, -RV], filt.map(([u, h]) => [u, h]), 0.45, ZED, { od: -0.05 });
  K.lem(G, [R1, -RV], [R0, -RV], filt.slice(3, -3), BILA, 0.2, 0.6, -0.15);
  K.okna(G, [R1, -RV - 0.05], [R0, -RV - 0.05], { pozice: [W / 2], pocet: 1, sirka: 2.6, rady: [[ER + 0.35, ER + 1.5]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.15, parapet: false, pricle: BILA });
  const GS = G.sub((R0 + R1) / 2, -RV - 0.5, 0);
  for (let i = 0; i < 7; i++) { const a0 = Math.PI * (0.15 + 0.7 * i / 7), a1 = Math.PI * (0.15 + 0.7 * (i + 1) / 7); K.tram(GS, [Math.cos(a0) * 1.9, -0.2, ER + 1.2 + Math.sin(a0) * 1.25], [Math.cos(a1) * 1.9, -0.2, ER + 1.2 + Math.sin(a1) * 1.25], 0.1, 0.35, ZEL); }

  // ===== mansarda předního traktu (s 0,9..17, t 0..8,2), vikýře nad krajními poli, požární zeď u souseda
  const M0 = 0.9, M1 = LG - 0.05, MT = 8.2;
  K.mansarda(G, M0, M1, 0.05, MT, E, 4.0, 1.9, 2.4, BRID, { presah: 0.1 });
  box(0, M0, 0, 10.0, E, E + 0.8, ZED2);
  K.deska(G, [[0, MT], [LG, MT], [LG, 10.3], [0, 10.3]], E - 0.2, '#5f6266', { buf: 'R' });
  for (const s of [2.4, 14.8]) K.vikyr(G, s, 1.2, Math.PI, 2.3, 2.6, E - 0.1, 2.5, ZED, BRID, { ram: BILA });
  // jižní boční stěna (do uličky): pár oken u nároží
  K.okna(G, [LG, 0], [LG, 10.3], { pozice: [1.3, 2.4], pocet: 2, sirka: 0.7, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  K.okna(G, [LG, 0], [LG, 10.3], { pozice: [5.6, 8.6], pocet: 2, sirka: 0.9, rady: RADY, sklo: SKLO, ram: null, parapet: false });
  // komíny, stožár
  for (const [s, t] of [[5.5, 6.5], [11.5, 6.8]]) box(s - 0.35, s + 0.35, t - 0.35, t + 0.35, E + 4.0, E + 7.0, '#9a6a55', { top: '#3d3936' });
  K.valec(G, 8.5, 4.0, 0.05, ER + 3.4, ER + 5.5, 4, ZEL);

  // ===== zadní křídlo na východě: valbová břidlicová střecha
  K.valba(F0, 6.8, 13.3, -7.2, 3.6, z(15.6), 2.8, '#5a6067', { presah: 0.25 });
}
