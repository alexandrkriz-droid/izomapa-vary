// Karlovarské muzeum, Nová louka 578/23 (dům čp. 578), klasicistní třípodlažní budova s valbovou střechou krytou plechem (patina).
// Dlouhé průčelí do Nové louky a k Teplé (SZ) má dvě mírně předstupující křídla (po 3 osách) a ustupující střed (5 os + úzká osa)
// se vstupem; přízemí v pásové bosáži s půlkruhově zaklenutými okny, nad ním světlý pás (nápis MUZEUM vynechán), dvě patra
// s obdélnými okny v šambránách (v 1. patře s římsami), korunní římsa, světle růžová omítka a bílé články. Čelo k JZ (k zákrutu
// ulice a penzionu Astra, k divákovi mapy) a dvorní strana se středním rizalitem jsou členěné stejně, jen střídměji.
// Podle fotek z Commons (01, 04, 06, 07 průčelí a JZ čelo; 08 letecky), ortofota a laseru DMP 1G (medián 17,4, max 20,0 m).
// Rámec K.F: +s = k SV (dům Embassy), −s = JZ čelo, +t = k SZ (ulice, řeka), −t = dvůr.
export default function (M, K) {
  const F = K.F;
  const ZED = '#e3c7bd', BOS = '#d9b3a2', SPARA = '#c79f8f', BILA = '#eee9df', SOKL = '#a39d95', SKLO = '#3e4954', DVERE = '#5a3826';
  const CU = '#79a493', KOMIN = '#c9ada3';
  const E = 14.3, RH = 19.9;                       // korunní římsa, hřeben (laser p98 19,9)

  const P = K.pudorys(0, F);
  K.hranol(F, P, K.dno, 0.6, SOKL, { vicko: false });
  K.hranol(F, P, 0.6, 5.2, BOS, { vicko: false });
  K.hranol(F, P, 5.2, E, ZED, { vicko: CU });

  const dirOf = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return { L, d: [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ang: Math.atan2(B[1] - A[1], B[0] - A[0]) }; };
  const subOn = (A, B, u) => { const { d, ang } = dirOf(A, B); return F.sub(A[0] + d[0] * u, A[1] + d[1] * u, ang); };
  const pas = (A, B, h, v, k, col = BILA) => { const { L } = dirOf(A, B); K.box(subOn(A, B, 0), -0.02, L + 0.02, -k, 0.02, h, h + v, col); };

  // ===== fasády po hranách půdorysu
  for (const e of K.hrany(F, P)) {
    if (e.L < 1.2) continue;
    const { A, B, L } = e;
    const front = e.n[1] > 0.8, stred = front && Math.abs(A[1] - 7.85) < 0.4, vid = e.divak > -0.3 || front;
    const n = e.L < 2.5 ? 0 : stred ? 6 : Math.max(1, Math.round(L / 3.3));
    const okr = stred ? 1.0 : Math.min(1.6, L * 0.18);
    // přízemí: bosáž, půlkruhová okna
    K.pasy(F, A, B, 0.6, 5.2, 0.5, SPARA);
    if (n) {
      const vyn = stred ? [3] : [];
      K.okna(F, A, B, { pocet: n, okraj: okr, sirka: 1.15, rady: [[1.5, 3.7]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.12, parapet: true, pricle: '#f2efe6', vynech: vyn });
      if (stred) {
        const sp = (L - 2 * okr - 1.15) / (n - 1), u = (L - sp * (n - 1)) / 2 + 3 * sp;
        K.dvere(F, A, B, u, 1.5, 3.9, { h0: 0.0, oblouk: 'pul', barva: DVERE, ram: BILA, ramS: 0.2 });
        K.box(subOn(A, B, u), -1.0, 1.0, -0.9, 0.02, K.dno, 0.15, SOKL);                // podesta se schody
      }
      // 1. a 2. patro
      K.okna(F, A, B, { pocet: n, okraj: okr, sirka: 1.15, rady: [[6.6, 9.0]], sklo: SKLO, ram: BILA, ramS: 0.15, parapet: true, pricle: '#f2efe6' });
      K.okna(F, A, B, { pocet: n, okraj: okr, sirka: 1.15, rady: [[10.3, 12.5]], sklo: SKLO, ram: BILA, ramS: 0.15, parapet: true, pricle: '#f2efe6' });
      if (vid) {                                   // nadokenní římsy v 1. patře
        const sp = n > 1 ? (L - 2 * okr - 1.15) / (n - 1) : 0, u0 = n > 1 ? (L - sp * (n - 1)) / 2 : L / 2;
        for (let i = 0; i < n; i++) K.box(subOn(A, B, u0 + i * sp), -0.85, 0.85, -0.22, 0.02, 9.25, 9.5, BILA);
      }
    }
    pas(A, B, 5.2, 0.85, 0.12);                    // světlý pás nad přízemím
    pas(A, B, 6.05, 0.2, 0.22);
    pas(A, B, 13.5, 0.35, 0.2);                    // korunní římsa
    pas(A, B, 13.85, 0.45, 0.5);
    // nárožní lizény (rohy křídel)
    if (vid && L > 3) K.pilastry(F, A, B, [0.3, L - 0.3], 0.6, 0.08, 6.05, 13.5, K.sv(ZED, 1.03));
  }

  // ===== valbová střecha (lichoběžník: SV čelo šikmo), na dvorní straně valbička nad rizalitem
  const C4 = [[-16.07, -6.87], [14.17, -6.45], [16.42, 9.41], [-16.42, 9.4]];
  const O = K.odsad(C4, 0.45), hE = E - 0.3;
  const tm = 1.3, R0 = [-16.2 + 7.9, tm], R1 = [15.3 - 7.9, tm];
  const aw = [1, F.P(0, 0, RH)[1], F.P(0, 0, hE)[1], 0];
  K.quad('R', F, [...O[0], hE], [...O[1], hE], [...R1, RH], [...R0, RH], CU, aw);
  K.quad('R', F, [...O[2], hE], [...O[3], hE], [...R0, RH], [...R1, RH], CU, aw);
  K.tri('R', F, [...O[3], hE], [...O[0], hE], [...R0, RH], CU, aw);
  K.tri('R', F, [...O[1], hE], [...O[2], hE], [...R1, RH], CU, aw);
  K.sedlo(F, -4.6, 4.8, -9.5, -2.8, E, 3.0, CU, { osa: 't', valba: [4.7, 0], stit: false, presah: 0.4, tasky: false });
  // ustupující střed průčelí: podhled pod přesahem střechy
  K.box(F, -6.61, 6.26, 7.85, 9.5, E - 0.05, E + 0.05, BILA);
  // komíny
  for (const [s, t] of [[-11.5, 4.5], [-4.0, -2.5], [3.5, 4.8], [10.5, -2.0]]) K.box(F, s - 0.3, s + 0.3, t - 0.4, t + 0.4, RH - 3.2, RH - 1.2, KOMIN, { top: '#3d3936' });
}
