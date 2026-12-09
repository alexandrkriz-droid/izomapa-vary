// Lidový dům ve Staré Roli (Školní 358). Modelář: modelar-s.
// Podle fotek z Commons „Stará Role Lidový dům leden 2024 (1)/(2)“ (uliční fasáda a severozápadní čelo s terasou, z křižovatky
// na severozápadě), ortofota ČÚZK a laseru DMP 1G (uliční křídlo: římsa ~12 m nad ulicí, mansarda do ~15,5 m; sál na jihu
// hřeben ~19 m nad dvorem). Terén stoupá od ulice k jihu o ~3,5 m.
// - uliční křídlo (s −22,8..19,5, t 2,8..21): tři podlaží, bílá omítka s lizénami a slepými poli na čele, mohutná římsa,
//   mansardová střecha z vínového plechu s řadou vikýřů; před severozápadním čelem terasa se schodištěm;
// - střední trakt za uličním křídlem (s 3..19,3) s valbou, nízká plochá spojovací přístavba, na jihu sál s vysokou valbou
//   a nižšími přístavky. Dvorní a jižní strany bez fotek: dopočítané ve stylu uliční fasády. Nápisy vynechány.
// Rámec K.F: s podél ulice (−22,8 = severozápad, 21,8 = jihovýchod), t napříč (21 = ulice na severu, −21 = jih).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const ZED = '#e3dfd5', DET = '#efece4', SOKL = '#b3ada1', MANS = '#82403a', STR = '#94493a', RIM = '#7a3d35';
  const SKLO = '#45515d', RAM = '#f3f1ec', SLEPE = '#d9d4c8', KOMIN = '#b3a089', PLOCHA = '#8f8f8c';
  const okna = (A, B, o) => K.okna(F, A, B, { sklo: SKLO, ram: RAM, ramS: 0.1, pricle: RAM, sirka: 1.2, sviti: 0.3, ...o });
  const RADY = [[-0.4, 2.1], [3.6, 6.1], [7.3, 9.7]], CORN = 10.8;

  // ---------- uliční křídlo ----------
  const u0 = -22.8, u1 = 19.5, uS = 2.8, uN = 21;
  const UP = [[u0, uS], [u1, uS], [u1, uN], [u0, uN]];
  K.hranol(F, UP, D, -0.6, SOKL, { vicko: false });
  K.hranol(F, UP, -0.6, CORN, ZED, { vicko: false });
  K.rimsa(F, UP, 2.9, 0.3, 0.12, DET);                                    // kordon nad přízemím
  K.rimsa(F, UP, CORN - 0.75, 0.45, 0.35, DET);                           // hlavní římsa
  K.rimsa(F, UP, CORN - 0.3, 0.3, 0.5, RIM, { top: K.sv(RIM, 1.1) });     // plechové oplechování římsy
  // ulice (sever): 20 os, lizény po dvou osách, vchod s markýzou na jihovýchodním konci
  const osyU = Array.from({ length: 20 }, (_, i) => 1.6 + i * 2.05);
  okna([u1, uN], [u0, uN], { pozice: osyU, pocet: 20, rady: RADY, sirka: 1.1 });
  K.pilastry(F, [u1, uN], [u0, uN], [0.25, ...osyU.filter((_, i) => i % 2 === 1).map((u) => u + 1.02)], 0.45, 0.1, -0.6, CORN - 0.75, DET);
  K.box(F, u1 - 4.5, u1 - 0.8, uN, uN + 1.6, 2.6, 2.8, '#5f6468');
  // dvůr (jih, t = uS): jen západní část je vidět nad plochou přístavbou
  okna([u0, uS], [3.0, uS], { pocet: 12, okraj: 1.4, rady: RADY.slice(1) });
  okna([u0, uS], [-9.4, uS], { pocet: 6, okraj: 1.4, rady: [[0.3, 2.1]] });
  K.pilastry(F, [u0, uS], [3.0, uS], [0.25, 7.2, 13.6, 20.0], 0.45, 0.1, -0.6, CORN - 0.75, DET);
  // severozápadní čelo: vlevo (u ulice) slepá pole, vpravo okna; v přízemí nad terasou dveře
  { const A = [u0, uN], B = [u0, uS];
    const slepa = { sklo: SLEPE, ram: null, pricle: false, parapet: false, sviti: 0 };
    okna(A, B, { pozice: [2.6, 5.2, 7.8], pocet: 3, rady: RADY.slice(1), sirka: 1.6, ...slepa });
    okna(A, B, { pozice: [2.6, 5.2], pocet: 2, rady: [[1.4, 3.2]], sirka: 1.6, ...slepa });
    okna(A, B, { pozice: [10.6, 12.8, 15.6], pocet: 3, rady: RADY.slice(1) });
    okna(A, B, { pozice: [12.8, 15.6], pocet: 2, rady: [[1.4, 3.3]] });
    K.dvere(F, A, B, 9.0, 1.4, 3.0, { barva: '#4f5a63', ram: DET, ramS: 0.12, h0: 0.9 });
    K.box(F, u0 - 1.4, u0, uN - 10.2, uN - 7.8, 3.3, 3.4, '#9fb0b8');                   // prosklená stříška nad dveřmi
    K.pilastry(F, A, B, [0.25, 9.1, 18.0], 0.5, 0.1, -0.6, CORN - 0.75, DET); }
  // jihovýchodní čelo
  okna([u1, uS], [u1, uN], { pocet: 5, okraj: 2.0, rady: RADY });
  // mansarda a vikýře
  const MK = 1.0, MV = 3.4, MT = 1.3, HV = CORN + 0.35, vik = (s, t, a) => K.vikyr(F, s, t, a, 1.35, 1.1, HV, 1.85, MANS, MANS, { ram: RAM });
  K.mansarda(F, u0, u1, uS, uN, CORN, MV, MK, MT, MANS, { presah: 0.25, horni: K.sv(MANS, 0.95), hornio: { tasky: false } });
  for (const u of osyU.filter((_, i) => i % 2 === 0)) vik(u1 - u, uN - 0.15, 0);
  for (let i = 0; i < 7; i++) vik(u0 + 2.6 + i * 3.6, uS + 0.15, Math.PI);
  for (const u of [2.6, 5.6, 9.0, 12.8, 15.6]) vik(u0 + 0.15, uN - u, Math.PI / 2);
  for (const u of [4.5, 9.1, 13.7]) vik(u1 - 0.15, uS + u, -Math.PI / 2);
  for (const [s, t] of [[-15, 9], [-4, 15], [7, 9], [14, 15]]) K.box(F, s - 0.4, s + 0.4, t - 0.4, t + 0.4, CORN + 3.0, CORN + MV + MT + 0.8, KOMIN, { top: K.sv(KOMIN, 0.7) });
  // rizalit na jihovýchodním konci (podle půdorysu)
  K.box(F, u1, 22.8, 6.0, 14.5, D, CORN - 0.4, ZED);
  okna([22.8, 6.0], [22.8, 14.5], { pocet: 3, okraj: 1.6, rady: RADY });
  K.sedlo(F, u1 - 0.5, 22.8, 6.0, 14.5, CORN - 0.4, 1.8, MANS, { osa: 't', valba: [0, 0], presah: 0.25, stit: false, tasky: false });

  // ---------- terasa před severozápadním čelem ----------
  { const s0 = u0 - 6.8, tA = 3.6, tB = 20.4, HT = 0.9, TER = '#d6d1c6';
    K.box(F, s0, u0, tA, tB, D - 0.5, HT, TER, { top: '#a9a49a' });
    K.box(F, s0 - 0.05, u0, tA - 0.05, tB + 0.05, HT - 0.05, HT + 0.12, '#c9c4b8');
    { const hd = K.vyskaF(F, s0, tB - 3); K.dvere(F, [s0, tB], [s0, tA], 3.0, 1.1, Math.min(HT - 0.3, hd + 2.1), { barva: '#9a9c9c', ram: null, h0: hd }); }
    for (const [a, b] of [[[s0, tB], [s0, 9.8]], [[s0, 6.0], [s0, tA]], [[s0, tA], [u0, tA]], [[u0, tB], [s0, tB]]]) K.balustrada(F, a, b, HT + 0.12, 1.0, '#55595d', { krok: 1.6, sokl: false });
    const G = F.sub(s0, 7.9, 0), zs = K.vyskaF(F, s0 - 3.6, 7.9);
    K.schody(G, -3.6, 0, -1.9, 1.9, zs - 0.3, HT, 9, '#a7a297');
    for (const t of [-2.0, 2.0]) K.box(G, -3.6, 0, t - 0.15, t + 0.15, zs - 0.3, HT + 0.4, TER); }

  // ---------- plochá spojovací přístavba ve dvoře ----------
  { const P = [[-9.4, -4.0], [-4.5, -3.9], [-3.3, -2.9], [-3.3, uS], [-9.4, uS]];
    K.hranol(F, P, D, 5.4, ZED, { vicko: PLOCHA });
    K.rimsa(F, P, 5.1, 0.35, 0.1, DET);
    okna([-9.4, uS], [-9.4, -4.0], { pocet: 2, okraj: 1.5, rady: [[1.6, 3.9]] });
    okna([-9.4, -4.0], [-4.5, -3.9], { pocet: 2, okraj: 1.2, rady: [[1.6, 3.9]] }); }

  // ---------- střední trakt ----------
  { const s0 = 3.0, s1 = 19.3, t0 = -8.9, P = [[s0, t0], [s1, t0], [s1, uS], [s0, uS]];
    K.hranol(F, P, D, CORN, ZED, { vicko: false });
    K.rimsa(F, P, CORN - 0.75, 0.45, 0.35, DET);
    K.rimsa(F, P, CORN - 0.3, 0.3, 0.5, RIM, { top: K.sv(RIM, 1.1) });
    okna([s0, uS], [s0, t0], { pocet: 4, okraj: 1.6, rady: RADY });
    K.pilastry(F, [s0, uS], [s0, t0], [0.25, 5.9, 11.45], 0.45, 0.1, -0.6, CORN - 0.75, DET);
    okna([s1, t0], [s1, uS], { pocet: 4, okraj: 1.6, rady: RADY });
    K.sedlo(F, s0, s1, t0, uS + 1.0, CORN, 3.3, STR, { osa: 't', valba: [4.0, 0], presah: 0.35, stit: false });
    for (const t of [-5.5, -1.0]) K.box(F, 10.6, 11.4, t - 0.4, t + 0.4, CORN + 1.5, CORN + 4.3, KOMIN, { top: K.sv(KOMIN, 0.7) }); }

  // ---------- sál na jihu a jeho přístavky ----------
  { const t0 = -21.0, t1 = -8.9, a = 3.5, b = 15.5, HS = 15.0, P = [[a, t0], [b, t0], [b, t1], [a, t1]];
    K.hranol(F, P, D, 1.4, SOKL, { vicko: false });
    K.hranol(F, P, 1.4, HS, ZED, { vicko: false });
    K.rimsa(F, P, HS - 0.6, 0.6, 0.4, DET);
    K.rimsa(F, P, 5.6, 0.3, 0.12, DET);
    okna([a, t0], [b, t0], { pocet: 4, okraj: 1.8, rady: [[2.4, 4.6]] });
    okna([a, t0], [b, t0], { pocet: 4, okraj: 1.8, rady: [[7.4, 13.2]], sirka: 1.5, oblouk: 'seg', pricle: RAM });
    K.pilastry(F, [a, t0], [b, t0], [0.3, 3.0, 6.0, 9.0, 11.7], 0.55, 0.12, 1.4, HS - 0.6, DET);
    okna([a, t1], [a, t0], { pocet: 2, okraj: 3.0, rady: [[11.0, 13.4]] });
    K.sedlo(F, a, b, t0, t1, HS, 4.5, STR, { valba: true, presah: 0.45 });
    // západní přístavek
    const W = [[0.4, t0], [a, t0], [a, -9.2], [0.6, -9.2], [0.2, -11.4]];
    K.hranol(F, W, D, 9.6, ZED, { vicko: false });
    K.rimsa(F, W, 9.2, 0.4, 0.25, DET);
    okna([0.2, -11.4], [0.4, t0], { pocet: 3, okraj: 1.3, rady: [[2.4, 4.6], [6.2, 8.4]] });
    okna([0.4, t0], [a, t0], { pocet: 1, rady: [[2.4, 4.6], [6.2, 8.4]] });
    K.sedlo(F, 0.3, a, t0, -9.2, 9.6, 1.3, STR, { osa: 't', valba: true, presah: 0.35 });
    // východní přístavek
    const E = [[b, t0], [21.8, -20.9], [21.7, t1], [b, t1]];
    K.hranol(F, E, D, 10.4, ZED, { vicko: false });
    K.rimsa(F, E, 10.0, 0.4, 0.25, DET);
    okna([b, t0], [21.8, -20.9], { pocet: 2, okraj: 1.5, rady: [[2.4, 4.6], [6.4, 8.6]] });
    okna([21.8, -20.9], [21.7, t1], { pocet: 3, okraj: 1.6, rady: [[2.4, 4.6], [6.4, 8.6]] });
    K.sedlo(F, b, 21.8, t0, t1, 10.4, 2.2, STR, { osa: 't', valba: true, presah: 0.35 }); }
}
