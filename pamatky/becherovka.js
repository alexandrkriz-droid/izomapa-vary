// Becherovka: historické sídlo a závod Jan Becher, dnes Muzeum Jana Bechera (T. G. Masaryka 282/57, u Dolního nádraží).
// Model podle fotek z Commons (05 hlavní pohled od křižovatky na půlkruhové přízemní křídlo a nárožní věžičky, 06 dlouhé
// průčelí do parku, 02 průčelí do T. G. Masaryka), ortofota (dnešní barva fasády cihlově červená s bílými šambránami,
// zelené plechové střechy) a mřížky laseru DMP 1G.
// Rámec K.F: +t = JJZ (průčelí do parku = hlavní pohled mapy), −t = SSV (T. G. Masaryka), +s = ZSZ (půlkruhové zakončení
// u křižovatky), −s = VJV (sousedé, štítové zdi).
// Hmoty: jihozápadní křídlo (4 podlaží, 30 × 12 m, laser 16–18.6 m) s dvojicí nárožních arkýřových věžiček na SZ čele,
// východní křídlo podél sousedů (4 podlaží, laser 16–19 m), přízemní půlkruhové křídlo s pilastry a výlohami (laser 4–5 m)
// a zastřešený dvůr (prosklené střechy, laser bez odrazů).
export default function (M, K) {
  const F = K.F;
  const ZED = '#b8715c', TRIM = '#ece6da', SOKL = '#8c8378', ROOF = '#6c8a79', ROOF2 = '#5f7b6c', DVUR = '#a9a7a0';
  const SKLO = '#46566a', SKLO2 = '#33404f', CAP = '#4b5157', PIL = '#e6dfd2';
  const E = 16.0;                                    // hlavní římsa křídel
  const P = K.pudorys(0, F, 0.3);

  // ---- rámec JZ křídla: s podél průčelí od Z nároží (0) k J nároží (29.8), t dovnitř (k SSV), průčelí na t = 0 (ven = −t)
  const A0 = [13.3, 9.0], A1 = [-14.8, 18.9];
  const LW = Math.hypot(A1[0] - A0[0], A1[1] - A0[1]), DW = 12.0;
  const GS = F.sub(A0[0], A0[1], Math.atan2(A1[1] - A0[1], A1[0] - A0[0]));
  const toG = (s, t) => { const [x, y] = F.xy(s, t); return GS.st(x, y); };

  // ===== 1) přízemní půlkruhové křídlo a dvůr (výška 4.8 m) =====
  const HR = 4.8;
  const vKridle = (q) => { const [u, v] = toG(q[0], q[1]); return u > -0.6 && u < LW + 1.0 && v > -0.6 && v < DW + 0.5; };
  const vVych = (q) => q[0] < -7.6 && q[1] < 8;
  const krivka = [];
  for (const e of K.hrany(F, P)) {
    const m = [(e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2];
    if (e.soused > 0.5 || vKridle(m) || vVych(m)) continue;
    krivka.push(e);
  }
  K.deska(F, P, HR, DVUR);
  for (const e of krivka) {
    K.zed(F, e.A, e.B, K.dno, 0.7, SOKL, 5);
    K.zed(F, e.A, e.B, 0.7, HR, ZED, 5);
    K.okna(F, e.A, e.B, { pocet: e.L > 4.2 ? Math.round(e.L / 3.4) : 1, sirka: Math.min(2.2, e.L * 0.55), okraj: 0.7, rady: [[0.9, 3.5]], sklo: SKLO2, ram: TRIM, ramS: 0.12, parapet: false, pricle: TRIM });
    K.pilastry(F, e.A, e.B, [0.15, e.L - 0.15], 0.5, 0.18, 0.7, HR, PIL);
  }
  // atika s pilíři a lampovými hlavicemi (foto 05), zelený pultový pás střechy podél oblouku (ortofoto)
  const Pin = K.odsad(P, -5.0), Pc = K.ccw(P);
  for (const e of krivka) {
    const i = e.i, j = (i + 1) % Pc.length;
    const AI = Pin[i], BI = Pin[j];
    K.quad('R', F, [...e.A, HR + 0.5], [...e.B, HR + 0.5], [...BI, HR + 1.1], [...AI, HR + 1.1], ROOF, [1, F.P(0, 0, HR + 1.1)[1], F.P(0, 0, HR + 0.5)[1], 0]);
    K.quad('X', F, [...AI, HR], [...BI, HR], [...BI, HR + 1.1], [...AI, HR + 1.1], ZED);
    K.profil(F, e.A, e.B, [[0, HR], [e.L, HR], [e.L, HR + 0.75], [0, HR + 0.75]], 0.25, TRIM, { od: -0.05 });
    const n = Math.max(1, Math.round(e.L / 3.4));
    for (let k = 0; k <= n; k++) {
      const u = k / n, s = e.A[0] + (e.B[0] - e.A[0]) * u - e.n[0] * 0.15, t = e.A[1] + (e.B[1] - e.A[1]) * u - e.n[1] * 0.15;
      K.box(F.sub(s, t), -0.3, 0.3, -0.3, 0.3, HR + 0.75, HR + 1.25, TRIM);
      K.jehlan(F, s, t, 0.42, 0.1, HR + 1.25, HR + 1.6, 8, CAP, { buf: 'X' });
    }
  }
  // prosklené střechy dvora (laser bez odrazů) a světlíky
  K.deska(F, [[8.5, -9.5], [-6.5, -9.5], [-6.5, -1.5], [8.5, -1.5]], HR + 0.35, SKLO, { buf: 'X' });
  for (let s = 7; s > -6; s -= 2.2) K.box(F, s - 0.15, s + 0.15, -9.4, -1.6, HR + 0.35, HR + 0.6, '#8d959b');
  for (const [s, t] of [[3, -13], [0, -13], [-3, -13], [6, -12.5]]) K.box(F, s - 0.8, s + 0.8, t - 0.6, t + 0.6, HR, HR + 0.5, '#d9dde0', { top: '#9fb0bd' });

  // ===== 2) JZ křídlo (průčelí do parku) =====
  const R = [[0, 0], [LW, 0], [LW, DW], [0, DW]];
  K.hranol(GS, R, K.dno, 0.9, SOKL, { vicko: false });
  K.hranol(GS, R, 0.9, E, ZED, { vicko: false });
  const okna = (G, A, B, o = {}) => {
    const zp = { rozestup: o.sp ?? 2.3, okraj: o.okraj ?? 1.2, sirka: 1.15, sklo: SKLO, ram: TRIM, ramS: 0.16, parapet: true };
    if (o.prizemi !== false) K.okna(G, A, B, { ...zp, rady: [[1.4, 3.4]] });
    K.okna(G, A, B, { ...zp, rady: [[5.4, 7.6], [9.2, 11.4]], pricle: TRIM });
    K.okna(G, A, B, { ...zp, rady: [[12.9, 14.7]], pricle: TRIM });
  };
  okna(GS, [0, 0], [LW, 0], { okraj: 4.2 });                                   // průčelí do parku (věžička v rohu)
  okna(GS, [LW, DW], [0, DW], { prizemi: false, okraj: 2.0 });                // do dvora (přízemí kryje dvůr)
  okna(GS, [0, DW], [0, 0], { prizemi: false, okraj: 4.0, sp: 2.6 });          // SZ čelo nad přízemním křídlem
  K.pilastry(GS, [0, 0], [LW, 0], [9.15, 16.05, 22.95], 0.6, 0.12, 0.9, E - 0.4, PIL);   // lizény člení průčelí do čtyř polí (foto 06)
  K.rimsa(GS, R, 4.3, 0.35, 0.18, TRIM);
  K.rimsa(GS, R, 12.0, 0.25, 0.12, TRIM);
  K.rimsa(GS, R, E - 0.45, 0.45, 0.45, TRIM);
  K.sedlo(GS, 0, LW, 0, DW, E, 2.6, ROOF, { valba: true, presah: 0.45 });
  for (const [s, t] of [[9, 4.5], [18, 7.5], [25, 4.5]]) K.box(GS, s - 0.5, s + 0.5, t - 0.4, t + 0.4, E + 0.8, E + 3.4, '#8e6a5a');   // komíny

  // nárožní arkýřové věžičky na SZ čele (foto 05, 06): o kus nad římsu, osmiboká tmavá stříška se špičkou
  const vezicka = (s, t) => {
    const w = 3.4, G = GS.sub(s, t);
    const Pk = [[-w / 2, -w / 2], [w / 2, -w / 2], [w / 2, w / 2], [-w / 2, w / 2]];
    K.hranol(G, Pk, K.dno, 0.9, SOKL, { vicko: false });
    K.hranol(G, Pk, 0.9, E + 1.4, ZED, { vicko: ZED });
    for (let i = 0; i < 4; i++) K.okna(G, Pk[i], Pk[(i + 1) % 4], { pocet: 1, sirka: 0.95, rady: [[5.4, 7.6], [9.2, 11.4], [12.9, 14.7]], sklo: SKLO, ram: TRIM, ramS: 0.14 });
    K.rimsa(G, Pk, E - 0.45, 0.45, 0.4, TRIM);
    K.rimsa(G, Pk, E + 1.0, 0.4, 0.3, TRIM);
    K.rotace(G, 0, 0, E + 1.4, [[2.25, 0], [2.0, 0.45], [1.3, 1.2], [0.55, 1.9], [0.25, 2.3], [0.05, 3.4]], 8, CAP, { rot: Math.PI / 8 });
  };
  vezicka(1.3, 1.3);
  vezicka(1.3, DW - 1.3);

  // ===== 3) východní křídlo podél sousedů (k T. G. Masaryka) =====
  const tIn = (s) => -2.3 + (9.3 - s) / 28.1 * 9.9;                          // vnitřní hrana JZ křídla
  const EP = [[-19.5, -18.9], [-8.0, -18.9], [-8.0, tIn(-8.0)], [-19.5, tIn(-19.5)]];
  K.hranol(F, EP, K.dno, 0.9, SOKL, { vicko: false });
  K.hranol(F, EP, 0.9, E, ZED, { vicko: false });
  for (const e of K.hrany(F, EP)) {
    if (e.soused > 0.5 || e.L < 3) continue;
    const ulice = e.n[1] < -0.7;                                               // průčelí do T. G. Masaryka
    okna(F, e.A, e.B, { prizemi: ulice, okraj: 1.4, sp: 2.4 });
  }
  K.rimsa(F, EP, 4.3, 0.35, 0.18, TRIM);
  K.rimsa(F, EP, E - 0.45, 0.45, 0.45, TRIM);
  K.sedlo(F, -19.5, -8.0, -18.9, tIn(-13.75) + 2, E, 2.9, ROOF2, { osa: 't', valba: [5.75, 0], stit: false, presah: 0.45 });
  K.box(F, -18.2, -17.2, -10.5, -9.7, E + 1, E + 3.8, '#8e6a5a');
}
