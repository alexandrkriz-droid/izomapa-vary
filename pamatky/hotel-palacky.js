// Dům (hotel) Palacký, dříve Rotes Herz, Stará louka 339/40, Karl Haybäck 1893–94, pozdní historismus v duchu německé renesance.
// Řadový dům mezi domem Petr Veliký 338 (JZ) a žlutým domem 340 (SV), hluboký do svahu, zelená plechová střecha (ortofoto).
// Průčelí do Staré louky (JV) pětiosé: v ose trojboký arkýř od 1. patra po korunní římsu (1. p. tři okna, střední obloukové,
// segmentový fronton; 2. p. tři obdélná okna; 3. p. lodžie se třemi oblouky na sloupcích; nahoře balkon s kovaným zábradlím),
// nad ním strmý štít se segmentovým oknem a tmavá osmiboká věžička s jehlou. Po stranách: 1. p. obloučková okna v pásované
// omítce, římsa na konzolách s balkony s kovaným zábradlím, 2. p. okna s trojúhelnými frontony, 3. p. obdélná okna,
// obloučkový vlys pod korunní římsou, v podkroví dva štítové vikýře s trojokny. Přízemí: obchody, v ose obloukový vstup se sloupy.
// Podle fotek z Commons (01 a 03 průčelí, 04–05 řada z druhého břehu), ortofota, laseru DMP 1G a sousedního modelu Petr Veliký.
// Napárování: oid 9f25221d (Stará louka 339). Rámec K.F: +s = JV (ulice), −s = SZ (svah), +t = SV (dům 340), −t = JZ (Petr Veliký).
// Výšky od chodníku Staré louky: chodník HS = −5,4 m pod M.g (stejná absolutní výška jako u modelu Petr Veliký).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e9d8c8', OKR = '#f3eee6', PRIZ = '#e2d6c8', SOKL = '#a59c8c', ROOF = '#80a597', ROOF2 = '#8aae9f';
  const VEZ = '#3f4d49', SKLO = '#45515f', SKLO2 = '#2e3640', KOV = '#2b2d30', DVERE = '#5a3e2c', KOMIN = '#ddd2c4';
  const HS = -5.4, z = (h) => HS + h;
  const E = z(16.6);                                             // korunní římsa (foto 03, 04: jako u souseda Petr Veliký)

  // ===== půdorys (oid 9f25221d, proti směru hodin): přední trakt u ulice a úzké zadní křídlo do svahu podél domu 340
  const FA = [12.12, -6.98], FB = [13.66, 6.98];                 // uliční čára (JZ roh -> SV roh)
  const JR = [-4.56, -5.29], SR = [-4.87, 6.98];                 // zadní rohy předního traktu
  const P = [[-5.17, -0.8], [-4.04, -0.91], JR, FA, FB, [-13.67, 6.98], [-13.49, 1.96], [-4.87, 2.3]];
  const FL = Math.hypot(FB[0] - FA[0], FB[1] - FA[1]), d = [(FB[0] - FA[0]) / FL, (FB[1] - FA[1]) / FL];
  const ang = Math.atan2(d[1], d[0]);
  const G0 = F.sub(FA[0], FA[1], ang);                           // rámec průčelí: s' = u podél ulice od JZ rohu, t' > 0 dovnitř, −t' ven
  const subU = (u, k = 0) => G0.sub(u, k);
  const lerp = (A, B, k) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
  const pas = (h, v, k, col = OKR, u0 = 0, u1 = FL) => K.box(G0, u0, u1, -k, 0.02, h, h + v, col);

  // ===== 1) hmota
  K.hranol(F, P, K.dno, z(0.4), SOKL, { vicko: false });
  K.hranol(F, P, z(0.4), E, ZED, { vicko: false });

  // ===== 2) průčelí: osy a patra
  const OSY = [1.5, 3.55, 10.5, 12.55], UC = 7.02, LA = [0, 0], LB = [FL, 0];
  const okna = (poz, rady, o = {}) => K.okna(G0, LA, LB, { pozice: poz, pocet: poz.length, sirka: 1.1, rady, sklo: SKLO, ram: OKR, ramS: 0.15, pricle: '#f2f0ea', parapet: true, ...o });
  const zabradli = (G, u0, u1, k, h, v = 0.95) => {              // kované zábradlí (tmavé) na desce
    K.box(G, u0, u1, -k, 0.02, h - 0.25, h, OKR);
    K.box(G, u0, u1, -k, -k + 0.06, h + v - 0.06, h + v, KOV);
    for (let u = u0 + 0.12; u < u1; u += 0.24) K.box(G, u - 0.025, u + 0.025, -k, -k + 0.05, h, h + v, KOV);
    for (const u of [u0, u1]) K.box(G, u - 0.03, u + 0.03, -k, 0.02, h, h + v, KOV);
  };

  // přízemí: dvě velké výlohy, rizalit se vstupem v ose a dvěma volnými sloupy
  K.box(G0, 0.2, FL - 0.2, -0.12, 0.02, z(0.4), z(4.1), PRIZ);
  K.okna(G0, LA, LB, { pozice: [2.6, 11.45], pocet: 2, sirka: 3.2, rady: [[z(0.5), z(3.4)]], sklo: SKLO2, ram: '#3b3a38', ramS: 0.1, parapet: false, sviti: 0.7, od: 0.14 });
  K.box(G0, 4.7, 9.35, -0.35, 0.02, K.dno, z(4.3), OKR);
  K.dvere(G0, LA, LB, UC, 1.5, z(3.0), { oblouk: 'pul', barva: DVERE, ram: K.sv(OKR, 0.95), h0: z(0), ramS: 0.25, od: 0.37 });
  for (const u of [5.75, 8.3]) { const G = subU(u, -0.75); K.box(G, -0.3, 0.3, -0.3, 0.3, z(0), z(0.9), OKR); K.valec(G, 0, 0, 0.17, z(0.9), z(3.5), 8, K.sv(OKR, 0.96)); K.box(G, -0.28, 0.28, -0.28, 0.28, z(3.5), z(3.8), OKR); }
  K.box(G0, 5.3, 8.75, -0.95, 0.02, z(3.8), z(4.3), OKR);         // kladí nad sloupy
  pas(z(4.1), 0.35, 0.3);

  // 1. patro: obloučková okna v pásované omítce, malá kovaná zábradlí
  for (const [u0, u1] of [[0, 4.7], [9.35, FL]]) K.pasy(G0, [u0, 0], [u1, 0], z(4.45), z(8.1), 0.42, K.sv(ZED, 0.92));
  okna(OSY, [[z(5.0), z(6.6)]], { oblouk: 'pul', parapet: false });
  for (const u of OSY) {                                          // kovaná zábradlíčka pod okny
    const G = subU(u); K.box(G, -0.65, 0.65, -0.28, 0.02, z(4.75), z(4.85), OKR); K.box(G, -0.65, 0.65, -0.28, -0.23, z(5.4), z(5.46), KOV);
    for (let x = -0.6; x < 0.65; x += 0.2) K.box(G, x - 0.02, x + 0.02, -0.27, -0.23, z(4.85), z(5.4), KOV);
  }

  // římsa na konzolách = balkony 2. patra s kovaným zábradlím
  pas(z(8.1), 0.3, 0.35);
  for (const [u0, u1] of [[0.25, 4.5], [9.55, FL - 0.25]]) {
    zabradli(G0, u0, u1, 0.95, z(8.65), 0.95);
    for (let u = u0 + 0.3; u < u1; u += 0.85) K.box(G0, u - 0.12, u + 0.12, -0.85, 0.02, z(7.75), z(8.4), OKR);   // konzoly
  }

  // 2. patro: obdélná okna s trojúhelnými frontony
  okna(OSY, [[z(9.5), z(11.2)]]);
  for (const u of OSY) { const G = subU(u); K.box(G, -0.8, 0.8, -0.22, 0.02, z(11.35), z(11.5), OKR); K.stit(G, [-0.8, -0.05], [0.8, -0.05], z(11.5), 0.6, OKR, 'troj', { tl: 0.2, od: 0, rimsa: false }); }
  pas(z(12.5), 0.3, 0.25);
  // 3. patro: obdélná okna, ploché segmentové pásy nad nimi
  okna(OSY, [[z(13.4), z(15.0)]]);
  for (const u of OSY) K.box(subU(u), -0.75, 0.75, -0.14, 0.02, z(15.15), z(15.35), OKR);
  // obloučkový vlys s konzolami pod korunní římsou
  pas(z(15.6), 0.12, 0.12, K.sv(OKR, 0.95));
  for (let u = 0.3; u < FL; u += 0.62) K.box(G0, u - 0.08, u + 0.08, -0.32, 0.02, z(15.7), z(16.25), OKR);
  pas(z(16.2), 0.22, 0.38); pas(z(16.42), 0.2, 0.6, K.sv(OKR, 0.97));

  // ===== 3) arkýř ve střední ose: tři strany osmiúhelníku, od 1. patra po korunní římsu
  const AK = 1.15, C0 = [4.7, 0], C1 = [4.7 + AK, -AK], C2 = [9.35 - AK, -AK], C3 = [9.35, 0];
  const PA = [C0, C1, C2, C3];
  K.hranol(G0, PA, z(4.4), E, ZED, { vicko: OKR });
  K.hranol(G0, [[5.0, -0.3], [5.75, -0.95], [8.3, -0.95], [9.05, -0.3]], z(3.9), z(4.4), OKR, { vicko: false });   // konzola arkýře
  const strany = [[C0, C1], [C1, C2], [C2, C3]];
  for (const [p, q] of strany) {                                    // 1. a 2. patro
    const st = p === C1;
    K.okna(G0, p, q, { pocet: 1, sirka: st ? 1.05 : 0.72, rady: [[z(5.0), st ? z(6.6) : z(6.9)]], oblouk: st ? 'pul' : 0, sklo: SKLO, ram: OKR, ramS: 0.14, parapet: true, pricle: '#f2f0ea' });
    K.okna(G0, p, q, { pocet: 1, sirka: st ? 1.05 : 0.72, rady: [[z(9.5), z(11.2)]], sklo: SKLO, ram: OKR, ramS: 0.14, parapet: true, pricle: '#f2f0ea' });
  }
  K.stit(G0, [C1[0] + 0.1, C1[1] - 0.05], [C2[0] - 0.1, C2[1] - 0.05], z(7.45), 0.75, OKR, 'pul', { tl: 0.22, od: 0, rimsa: false });
  K.rimsa(G0, PA, z(8.1), 0.3, 0.18, OKR);
  for (const [p, q] of strany) { const m = lerp(p, q, 0.5), a = Math.atan2(q[1] - p[1], q[0] - p[0]); K.box(G0.sub(m[0], m[1], a), -0.3, 0.3, -0.14, 0.02, z(11.4), z(11.9), OKR); }   // kartuše
  K.rimsa(G0, PA, z(12.3), 0.35, 0.2, OKR);
  // 3. patro arkýře: lodžie se třemi oblouky na sloupcích
  for (const [p, q] of strany) {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    K.okna(G0, p, q, { pocet: 1, sirka: L - 0.5, rady: [[z(12.75), z(15.1) - (L - 0.5) / 2]], oblouk: 'pul', sklo: '#4a4d50', ram: null, parapet: false, sviti: 0.2 });
  }
  for (const c of [C1, C2]) K.valec(G0, c[0] + (c === C1 ? 0.12 : -0.12), c[1] + 0.12, 0.13, z(12.75), z(14.6), 8, OKR);
  K.rimsa(G0, PA, E - 0.55, 0.55, 0.25, OKR);
  for (const [p, q] of strany) K.balustrada(G0, [p[0], p[1] - 0.15], [q[0], q[1] - 0.15], E, 0.95, KOV, { krok: 0.22, sokl: false });

  // ===== 4) střecha: zelený plech; strmá přední a zadní plocha, mezi nimi nízký hřeben, štítové zdi k sousedům
  const H2 = z(19.6), H3 = z(20.4), KF = 2.2, KR = 2.0;
  const jf = lerp(FA, JR, KF / Math.hypot(JR[0] - FA[0], JR[1] - FA[1])), sf = lerp(FB, SR, KF / Math.hypot(SR[0] - FB[0], SR[1] - FB[1]));
  const jr = lerp(JR, FA, KR / Math.hypot(JR[0] - FA[0], JR[1] - FA[1])), sr = [SR[0] + KR, SR[1]];
  const ven = [d[1], -d[0]], eA = [FA[0] + ven[0] * 0.35, FA[1] + ven[1] * 0.35], eB = [FB[0] + ven[0] * 0.35, FB[1] + ven[1] * 0.35];
  const aw = undefined;                                          // plech: bez řad tašek
  K.quad('R', F, [...eA, E + 0.05], [...eB, E + 0.05], [...sf, H2], [...jf, H2], ROOF, aw);          // přední strmá plocha
  K.quad('R', F, [...sr, H2], [...jr, H2], [...JR, E], [...SR, E], ROOF, aw);                         // zadní plocha
  const mf = lerp(jf, sf, 0.5), mr = lerp(jr, sr, 0.5);
  K.quad('R', F, [...jr, H2], [...jf, H2], [...mf, H3], [...mr, H3], ROOF2);
  K.quad('R', F, [...sf, H2], [...sr, H2], [...mr, H3], [...mf, H3], ROOF2);
  K.tri('R', F, [...jf, H2], [...sf, H2], [...mf, H3], ROOF2); K.tri('R', F, [...sr, H2], [...jr, H2], [...mr, H3], ROOF2);
  // štítové (požární) zdi k sousedům nad římsou
  const LJ = Math.hypot(FA[0] - JR[0], FA[1] - JR[1]), LS = Math.hypot(FB[0] - SR[0], FB[1] - SR[1]);
  K.profil(F, JR, FA, [[0, E], [KR, H2], [LJ - KF, H2], [LJ, E]], 0.3, K.sv(ZED, 0.95), { od: -0.3 });
  K.profil(F, FB, SR, [[0, E], [KF, H2], [LS - KR, H2], [LS, E]], 0.3, K.sv(ZED, 0.95), { od: -0.3 });
  // zadní křídlo do svahu: sedlo s valbou na konci, světlík
  K.sedlo(F, -13.6, -4.6, 2.05, 6.9, E, 2.4, ROOF, { osa: 's', valba: [2.4, 0], presah: 0.25, stit: false, tasky: false });
  K.box(F, -9.2, -7.4, 3.6, 5.4, E + 0.6, E + 1.7, '#9fb4b8', { top: '#7b9aa6' });
  // komíny (foto 01, 03)
  for (const [u, k, h] of [[1.25, 4.2, 20.4], [13.1, 4.0, 21.3], [4.6, 9.0, 21.0], [10.2, 10.5, 20.9]]) K.box(subU(u, k), -0.4, 0.4, -0.35, 0.35, E, z(h), KOMIN, { top: '#5a554e' });

  // ===== 5) štítové vikýře nad krajními osami: trojokno, římsa, trojúhelný fronton
  for (const [u0, u1] of [[0.85, 4.4], [9.65, 13.2]]) {
    const w = u1 - u0, h1 = z(18.95);
    K.box(G0, u0, u1, 0.05, 3.0, E - 0.2, h1, ZED);
    K.okna(G0, [u0, 0.05], [u1, 0.05], { pocet: 3, sirka: 0.78, okraj: 0.65, rady: [[z(17.15), z(18.6)]], sklo: SKLO, ram: OKR, ramS: 0.12, parapet: true, pricle: '#f2f0ea' });
    K.pilastry(G0, [u0, 0.05], [u1, 0.05], [0.12, w - 0.12], 0.25, 0.1, E, h1, OKR);
    K.box(G0, u0 - 0.12, u1 + 0.12, -0.25, 3.0, h1, h1 + 0.22, OKR);
    K.stit(G0, [u0 - 0.05, -0.05], [u1 + 0.05, -0.05], h1 + 0.22, 1.85, ZED, 'troj', { tl: 0.35, od: -0.1, lem: OKR });
    K.sedlo(G0, u0 - 0.05, u1 + 0.05, 0.1, 3.4, h1 + 0.22, 1.85, ROOF, { osa: 't', valba: [0, 1.6], presah: 0.12, stit: false, tasky: false });
  }

  // ===== 6) střední strmý štít nad arkýřem a osmiboká věžička s jehlou
  {
    const u0 = 5.1, u1 = 8.95, hS = E + 0.05, vS = z(21.1) - hS;
    K.box(G0, u0, u1, 0.0, 3.6, E - 0.2, hS, ZED);
    K.stit(G0, [u0, -0.02], [u1, -0.02], hS, vS, ZED, 'troj', { tl: 0.4, od: 0, lem: OKR });
    K.okna(G0, [u0, -0.42], [u1, -0.42], { pocet: 1, sirka: 1.05, rady: [[E + 0.35, E + 2.35]], oblouk: 'seg', sklo: SKLO, ram: OKR, ramS: 0.14, parapet: false, pricle: '#f2f0ea' });
    K.box(subU(UC, -0.42), -0.4, 0.4, -0.1, 0.02, E + 2.75, E + 3.35, OKR);                             // kartuše s letopočtem
    for (const u of [u0 + 0.25, u1 - 0.25]) K.box(subU(u, -0.42), -0.25, 0.25, -0.22, 0.02, E, E + 0.75, OKR);   // volutky u paty štítu
    K.sedlo(G0, u0, u1, 0.0, 4.6, hS, vS, ROOF, { osa: 't', valba: [0, 2.0], presah: 0.1, stit: false, tasky: false });
    // věžička: rozšířená pata, osmiboký tambur s otvory, římsa, báňka a jehla s makovicí (foto 01, 03)
    const c = G0.sub(UC, 0.7), r8 = Math.PI / 8 + ang;
    const cs = F.st(...c.xy(0, 0));
    K.rotace(F, cs[0], cs[1], z(20.5), [[1.05, 0], [0.95, 0.6], [0.86, 1.0]], 8, VEZ, { buf: 'X', rot: r8 });
    K.jehlan(F, cs[0], cs[1], 0.86, 0.86, z(21.5), z(22.9), 8, VEZ, { buf: 'X', rot: r8 });
    for (let i = 0; i < 4; i++) {
      const G = F.sub(cs[0], cs[1], ang + i * Math.PI / 2);
      K.okna(G, [0.8, -0.24], [0.8, 0.24], { pocet: 1, sirka: 0.3, rady: [[z(21.85), z(22.45)]], oblouk: 'pul', sklo: '#1d2224', ram: null, parapet: false, sviti: 0, od: 0.02 });
    }
    K.jehlan(F, cs[0], cs[1], 1.0, 1.0, z(22.9), z(23.15), 8, K.sv(VEZ, 1.15), { buf: 'X', rot: r8, vicko: true });
    K.rotace(F, cs[0], cs[1], z(23.15), [[0.9, 0], [0.7, 0.3], [0.42, 0.75], [0.26, 1.3], [0.03, 3.4]], 8, VEZ, { buf: 'X', rot: r8 });
    K.koule(F, cs[0], cs[1], z(25.2), 0.14, '#9d9a86');
    K.box(F.sub(cs[0], cs[1]), -0.03, 0.03, -0.03, 0.03, z(26.5), z(27.0), KOV);
  }

  // ===== 7) dvorní a zadní strany (do svahu): jednoduchá okna po patrech
  const OZ = { sklo: SKLO, ram: K.sv(OKR, 0.97), ramS: 0.1, parapet: false, sirka: 1.0 };
  K.okna(F, [-4.04, -0.91], JR, { ...OZ, pocet: 2, rady: [[z(9.6), z(11.2)], [z(13.4), z(15.0)]] });
  K.okna(F, [-13.49, 1.96], [-4.87, 2.3], { ...OZ, pocet: 3, rady: [[z(10.9), z(12.4)], [z(13.6), z(15.1)]] });
  K.okna(F, [-13.67, 6.98], [-13.49, 1.96], { ...OZ, pocet: 2, rady: [[z(13.6), z(15.1)]] });
}
