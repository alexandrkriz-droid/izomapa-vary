// Výpravní budova železniční stanice Stará Role (Nádražní 260), trať Karlovy Vary – Johanngeorgenstadt. Modelář: modelar-s.
// Podle fotek z Commons (01 „Nádražní budova Stará Role“ a 04 „Stará Role, železniční stanice“, obě od kolejí ze severu),
// ortofota ČÚZK a laseru DMP 1G (patrová budova: okap ~9 m, hřeben ~12 m; přízemní křídla a přístřešek ~4–5 m).
// Dvoupodlažní střední budova se sedlovou střechou (šedé šablony, štíty na západ a východ, přesah s krokvemi), kolem ní přízemní
// křídla a podél kolejí pultová stříška nástupiště z červeného plechu na litinových sloupcích. Okrová omítka, kamenný sokl,
// hnědočervené okapy. Uliční (jižní) a západní strana bez fotek: dopočítané ve stylu severní strany. Nápisy vynechány.
// Rámec K.F: s podél budovy (−16,8 západ .. 16,8 východ), t napříč (−7,3 ulice na jihu .. 7,3 koleje na severu).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const ZED = '#c9ae76', SOKL = '#918b80', DET = '#ddcb9c', OKAP = '#7a3e30', BRID = '#5a5f66', PLECH = '#8e4b3a';
  const SKLO = '#3f4a57', RAM = '#eeeadf', DVERE = '#6b4a35', KOMIN = '#9a6a52';
  const okna = (A, B, o) => K.okna(F, A, B, { sklo: SKLO, ram: RAM, ramS: 0.09, pricle: RAM, sirka: 1.1, sviti: 0.3, ...o });
  const zed = (A, B, h0, h1, col) => K.quad('X', F, [...A, h0], [...B, h0], [...B, h1], [...A, h1], col);

  // ---------- patrová střední budova ----------
  const c0 = -9.1, c1 = 9.1, cS = -7.3, cN = 2.7, E = 8.8, HR = 12.0, tm = (cS + cN) / 2;
  const CP = [[c0, cS], [c1, cS], [c1, cN], [c0, cN]];
  K.hranol(F, CP, D, 0.8, SOKL, { vicko: false });
  K.hranol(F, CP, 0.8, E, ZED, { vicko: false });
  K.rimsa(F, CP, 0.75, 0.15, 0.06, K.sv(SOKL, 1.1));
  K.rimsa(F, CP, 4.3, 0.22, 0.08, DET);                                  // kordon mezi podlažími
  const RP = [[2.4, 4.6]], R1 = [[5.3, 7.4]];
  // jih (ulice): 7 os, uprostřed vchod do haly s nadsvětlíkem a stříškou
  okna([c0, cS], [c1, cS], { pocet: 7, okraj: 1.6, rady: R1 });
  okna([c0, cS], [c1, cS], { pocet: 7, okraj: 1.6, rady: [[1.6, 3.6]], vynech: [3] });
  K.dvere(F, [c0, cS], [c1, cS], 9.1, 1.6, 3.4, { barva: DVERE, ram: DET, ramS: 0.2 });
  K.box(F, -1.4, 1.4, cS - 1.1, cS, 3.75, 3.95, OKAP, { top: PLECH });
  K.schody(F.sub(0, cS, Math.PI / 2), -1.0, 0.0, -1.3, 1.3, -0.5, 0.05, 2, SOKL);
  // sever (pod stříškou nástupiště): 7 os v patře, v přízemí okna a dveře do čekárny
  okna([c1, cN], [c0, cN], { pocet: 7, okraj: 1.6, rady: R1 });
  okna([c1, cN], [c0, cN], { pocet: 4, okraj: 4.2, rady: RP, sirka: 1.2 });
  K.dvere(F, [c1, cN], [c0, cN], 3.0, 1.2, 2.6, { barva: DVERE, ram: DET, ramS: 0.12 });
  K.hodiny(F, [c1, cN], [c0, cN], 7.3, 3.45, 0.3, { cifernik: '#f2efe6', ram: '#2c2c2c' });
  // štíty: 2 osy v patře a okénko v podkroví
  for (const [A, B] of [[[c0, cN], [c0, cS]], [[c1, cS], [c1, cN]]]) {
    okna(A, B, { pocet: 2, okraj: 2.6, rady: R1 });
    okna(A, B, { pocet: 1, sirka: 0.8, rady: [[E + 0.6, E + 1.9]], pricle: false, sviti: 0.15 });
  }
  okna([c0, cN], [c0, cS], { pocet: 1, pozice: [7.45], rady: [[1.6, 3.6]] });   // přízemí štítů jen jižně od křídel
  okna([c1, cS], [c1, cN], { pocet: 1, pozice: [2.55], rady: [[1.6, 3.6]] });
  // střecha: sedlo podél s, přesah s krokvemi, hnědočervený okap
  K.sedlo(F, c0, c1, cS, cN, E, HR - E, BRID, { presah: 0.7, stit: ZED });
  for (const t of [cS - 0.62, cN + 0.62]) K.box(F, c0 - 0.7, c1 + 0.7, t - 0.1, t + 0.1, E - 0.62, E - 0.38, OKAP);
  for (const s of [c0 - 0.1, c1 + 0.1]) K.profil(F, [s, cS - 0.7], [s, cN + 0.7], [[0, E - 0.5], [5.7, HR - 0.15], [11.4, E - 0.5], [11.4, E - 0.3], [5.7, HR + 0.05], [0, E - 0.3]], 0.12, OKAP, { od: s < 0 ? 0 : -0.12 });
  for (let s = c0 + 0.4; s < c1; s += 1.1) { K.box(F, s - 0.06, s + 0.06, cS - 0.6, cS, E - 0.62, E - 0.48, '#6a4a36'); K.box(F, s - 0.06, s + 0.06, cN, cN + 0.6, E - 0.62, E - 0.48, '#6a4a36'); }   // konce krokví
  for (const [s, t] of [[-3.2, tm + 1.0], [4.0, tm - 1.0]]) K.box(F, s - 0.4, s + 0.4, t - 0.35, t + 0.35, HR - 1.6, HR + 0.9, KOMIN, { top: K.sv(KOMIN, 0.7) });

  // ---------- přízemní křídla (západ a východ) ----------
  const tK = -2.2, tN = 7.3, EK = 3.9;
  const kridlo = (s0, s1, zapad) => {
    const P = [[s0, tK], [s1, tK], [s1, tN], [s0, tN]];
    K.hranol(F, P, D, 0.8, SOKL, { vicko: false });
    K.hranol(F, P, 0.8, EK, ZED, { vicko: false });
    K.rimsa(F, P, 0.75, 0.15, 0.06, K.sv(SOKL, 1.1));
    const L = s1 - s0;
    okna([s0, tK], [s1, tK], { pocet: 2, okraj: 1.8, rady: RP });                       // jih
    if (zapad) {
      okna([s0, tN], [s0, tK], { pocet: 3, okraj: 1.6, rady: RP });                     // západní čelo
      okna([s1, tN], [s0, tN], { pocet: 2, okraj: 1.4, rady: RP, sirka: 1.3, ram: DET, ramS: 0.2, pricle: '#7d3a33' });   // sever: mřížovaná okna
      K.dvere(F, [s1, tN], [s0, tN], L - 1.2, 1.0, 2.4, { barva: '#a3382e', ram: DET, ramS: 0.1 });                    // červené dveře
    } else {
      okna([s1, tK], [s1, tN], { pocet: 3, okraj: 1.6, rady: RP });                     // východní čelo
      K.dvere(F, [s1, tN], [s0, tN], 1.8, 1.1, 2.4, { barva: '#d9d6cc', ram: null });
      K.dvere(F, [s1, tN], [s0, tN], 4.0, 1.1, 2.4, { barva: '#d9d6cc', ram: null });
      okna([s1, tN], [s0, tN], { pocet: 1, pozice: [6.3], rady: [[2.0, 3.0]], sirka: 0.6, pricle: false });
    }
    K.sedlo(F, s0, s1, tK, tN, EK, 1.3, PLECH, { osa: 't', valba: true, presah: 0.45, tasky: false });
  };
  kridlo(-16.8, c0, true);
  kridlo(c1, 16.8, false);

  // ---------- přední část u kolejí mezi křídly: západní polovina uzavřená, východní pod stříškou nástupiště ----------
  const sx = -1.0;                                                        // předěl uzavřené části a přístřešku
  { const P = [[c0, cN], [sx, cN], [sx, tN], [c0, tN]];
    K.hranol(F, P, D, 0.8, SOKL, { vicko: false });
    K.hranol(F, P, 0.8, EK, ZED, { vicko: false });
    okna([sx, tN], [c0, tN], { pocet: 1, pozice: [6.2], rady: RP, sirka: 1.2 });
    K.dvere(F, [sx, tN], [c0, tN], 3.6, 1.6, 2.6, { barva: '#dedbd2', ram: null });
    okna([sx, cN], [sx, tN], { pocet: 1, rady: RP, sirka: 1.0 }); }
  // pultová stříška z červeného plechu od patrové budovy ke kolejím (s − c0 .. c1), na sloupcích
  { const h0 = 5.0, h1 = 3.9, t0 = cN, t1 = tN + 0.5;
    K.quad('R', F, [c0, t1, h1], [c1, t1, h1], [c1, t0, h0], [c0, t0, h0], PLECH);
    K.quad('R', F, [c0, t0, h0 - 0.12], [c1, t0, h0 - 0.12], [c1, t1, h1 - 0.12], [c0, t1, h1 - 0.12], K.sv(PLECH, 0.6));
    K.box(F, c0, c1, t1 - 0.08, t1 + 0.05, h1 - 0.3, h1, OKAP);
    for (const s of [1.6, 5.4]) { K.valec(F, s, tN - 0.3, 0.09, 0, h1 - 0.1, 6, OKAP); K.box(F, s - 0.04, s + 0.04, t0, tN - 0.3, h1 + 0.35, h1 + 0.45, OKAP); }
    zed([c1, tN - 0.02], [c1, cN], 0.8, EK, ZED); }
  // dlažba nástupiště pod stříškou
  K.box(F, sx, c1, cN, tN + 0.4, -0.3, 0.08, '#8d8a84');
}
