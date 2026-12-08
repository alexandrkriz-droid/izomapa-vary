// Ústřední hřbitov, Karlovy Vary-Drahovice: budova u hlavní brány (Hřbitovní 721; podle Wikipedie je v památkové ochraně
// i „budova administrativy“). Modelář: modelar-z. Klasicistní přízemní stavba s vysokým přízemím: okrová omítka, šedý
// kamenný sokl, světlejší lizény a římsy, bosáž v dolní části průčelí, na jižním průčelí k parkovišti a bráně trojúhelníkový
// štít (fronton) s kamennou římsou, sedlová střecha z červených tašek, na severu valbová.
// Podle fotek z Commons (02 brána s nárožím budovy vlevo, 01 Mattoniho hrobka přiléhající k boční zdi), ortofota ČÚZK
// (červené tašky, hřeben podél delší strany) a dat (top − base 8,6 m). Laser DMP 1G na budově nemá body (stromy).
// Rámec K.F: +s ≈ JJV (průčelí k bráně a parkovišti), −t ≈ ZJZ (dlouhá boční zeď k divákovi mapy).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const ZED = '#d6bd7a', LEM = '#e3d8b6', RIMSA = '#cdc4a6', SOKL = '#958f84', TASKY = '#a2503a', SKLO = '#3d4651', DVERE = '#4a3a2c';
  const hl = M.ram.L / 2, hw = M.ram.W / 2;
  const S0 = -hl, S1 = hl, T0 = -hw, T1 = hw;
  const EH = 6.0, VR = 2.6, HS = 0.9;          // okap (nad terénem rámu), výška střechy (hřeben ~8,6 m), sokl
  // terén stoupá k jihu (parkoviště u brány): otvory zdí podle nejvyššího terénu před nimi
  const gT = (pts) => Math.max(0, ...pts.map(([s, t]) => K.vyskaF(F, s, t)));
  const gJ = gT([[S1 + 0.8, T0 + 1], [S1 + 0.8, 0], [S1 + 0.8, T1 - 1]]);
  const gZ = gT([[S0 + 1, T0 - 0.8], [S1 - 1, T0 - 0.8]]), gV = gT([[S0 + 1, T1 + 0.8], [S1 - 1, T1 + 0.8]]), gS = gT([[S0 - 0.8, T0 + 1], [S0 - 0.8, T1 - 1]]);

  // obecné stromy z půdorysu pryč
  {
    const PO = K.odsad(K.ccw(M.budovy[0].p), 1.0);
    for (let x = M.ram.x - 12; x <= M.ram.x + 12; x += 1.5) for (let y = M.ram.y - 12; y <= M.ram.y + 12; y += 1.5)
      if (K.vPolygonu(x, y, PO)) K.stromyPryc(K.svet, x, y, 1.1);
  }

  // ---------- hmota ----------
  const P = [[S0, T0], [S1, T0], [S1, T1], [S0, T1]];
  K.hranol(F, P, D, HS, SOKL, { vicko: false });
  K.hranol(F, P, HS, EH, ZED, { vicko: ZED });
  K.rimsa(F, P, HS - 0.12, 0.12, 0.06, RIMSA);                   // hrana soklu
  K.rimsa(F, P, EH - 0.55, 0.55, 0.38, RIMSA);                   // hlavní římsa
  K.rimsa(F, P, EH - 1.05, 0.18, 0.08, LEM);                     // kladí pod římsou
  // nárožní lizény
  for (const [s, t] of P) {
    const a = [s - 0.32 * Math.sign(s), s + 0.06 * Math.sign(s)].sort((x, y) => x - y), b = [t - 0.32 * Math.sign(t), t + 0.06 * Math.sign(t)].sort((x, y) => x - y);
    K.box(F, a[0], a[1], b[0], b[1], HS, EH - 1.05, LEM);
  }

  // ---------- jižní průčelí (A -> B, vnějšek +s) ----------
  const JA = [S1, T0], JB = [S1, T1], LJ = T1 - T0;
  const j = Math.min(gJ, 1.2);
  K.pasy(F, JA, JB, Math.max(HS, j), 3.2 + j * 0.5, 0.42, K.sv(ZED, 0.86));             // bosáž v dolní části
  K.pilastry(F, JA, JB, [LJ / 2 - 1.55, LJ / 2 + 1.55], 0.5, 0.1, HS, EH - 1.05, LEM);   // lizény u vstupu
  K.dvere(F, JA, JB, LJ / 2, 1.7, j + 2.8, { h0: j, oblouk: 'pul', barva: DVERE, ram: LEM, ramS: 0.28 });
  K.okna(F, JA, JB, { pozice: [1.9, LJ - 1.9], pocet: 2, sirka: 1.0, rady: [[j + 1.2, j + 3.2]], oblouk: 'seg', sklo: SKLO, ram: LEM, ramS: 0.16 });
  K.box(F.sub(S1, LJ / 2 + T0), 0.0, 0.25, -1.25, 1.25, j + 3.95, j + 4.2, RIMSA);   // stříška nad vstupem
  // štít (fronton) s římsou a okulem
  K.stit(F, JA, JB, EH, VR, ZED, 'troj', { tl: 0.4, od: -0.2, lem: RIMSA });
  {
    const u = LJ / 2, h = EH + 0.95, r = 0.42, Q = (x, z, k) => [S1 + k, T0 + u + x, h + z];
    for (let i = 0; i < 12; i++) {
      const a0 = i / 12 * Math.PI * 2, a1 = (i + 1) / 12 * Math.PI * 2;
      K.tri('X', F, Q(0, 0, 0.24), Q(Math.cos(a0) * r, Math.sin(a0) * r, 0.24), Q(Math.cos(a1) * r, Math.sin(a1) * r, 0.24), SKLO);
      K.quad('X', F, Q(Math.cos(a0) * r, Math.sin(a0) * r, 0.25), Q(Math.cos(a1) * r, Math.sin(a1) * r, 0.25), Q(Math.cos(a1) * r * 1.3, Math.sin(a1) * r * 1.3, 0.25), Q(Math.cos(a0) * r * 1.3, Math.sin(a0) * r * 1.3, 0.25), LEM);
    }
  }
  K.kriz(F, S1 + 0.1, 0, EH + VR, 1.0, '#7d7a72');

  // ---------- boční zdi a sever ----------
  const ZA = [S0, T0], ZB = [S1, T0];                            // západní (k divákovi)
  const VA = [S1, T1], VB = [S0, T1];                            // východní
  for (const [A, B] of [[ZA, ZB], [VA, VB]]) {
    K.okna(F, A, B, { pocet: 4, okraj: 2.2, sirka: 1.15, rady: [[Math.min(A === ZA ? gZ : gV, 0.9) + 1.5, Math.min(A === ZA ? gZ : gV, 0.9) + 3.9]], oblouk: 'seg', sklo: SKLO, ram: LEM, ramS: 0.16 });
    K.pilastry(F, A, B, [hl * 2 / 3, hl * 4 / 3], 0.45, 0.08, HS, EH - 1.05, LEM);
  }
  K.okna(F, [S0, T1], [S0, T0], { pocet: 2, okraj: 2.4, sirka: 1.0, rady: [[Math.min(gS, 0.9) + 1.5, Math.min(gS, 0.9) + 3.7]], oblouk: 'seg', sklo: SKLO, ram: LEM, ramS: 0.16 });

  // ---------- střecha: sedlo podél s, na jihu štít, na severu valba ----------
  K.sedlo(F, S0, S1, T0, T1, EH, VR, TASKY, { valba: [hw, 0], presah: 0.4, stit: ZED });
}
