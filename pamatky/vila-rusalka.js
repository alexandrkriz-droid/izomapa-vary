// Vila Rusalka (Petra Velikého 1020), historizující vila. Modelář: modelar-x.
// Světle růžová omítka s tmavší růžovou bosáží, šambránami a rámováním polí, bílá okna, kovové balkony, břidlicová valbová
// střecha s polovalbovými štíty (k S nad rizalitem, k ulici nad arkýřem), na Z nároží osmiboká věž s vysokou jehlancovou
// střechou. K ulici (JJV) arkýř se třemi okny a balkonem ve štítu, vstupní portikus s žulovým sloupem a schodištěm.
// Podle fotek z Commons 01–03 (Zorka Sojka; 01 od ulice, 02–03 od S z příjezdu hotelu), ortofota; laser bez dat.
// Rámec K.F: +s = ZJZ (k divákovi), −s = VSV, +t = JJV (ulice), −t = SSZ.
export default function (M, K) {
  const F = K.F;
  const ZED = '#ecd0cc', DET = '#d9a8a3', BOS = '#d29d98', SOKL = '#a99791', BRID = '#4a4e55', SKLO = '#3e4853', RAM = '#f5f1ee', KOV = '#2b2c30';
  const E = 12.6;
  const R0 = [0.5, 1.5], R1 = [2.6, 4.8], R2 = [6.0, 8.2], R3 = [9.4, 11.4];
  const lic = (str, x, c0, c1) => (str === '-s' ? [[x, c1], [x, c0]] : str === '+s' ? [[x, c0], [x, c1]] : str === '-t' ? [[c0, x], [c1, x]] : [[c1, x], [c0, x]]);
  const uNa = (str, c0, c1, c) => (str === '-s' || str === '+t' ? c1 - c : c - c0);
  const okna = (AB, us, r, o = {}) => K.okna(F, AB[0], AB[1], { pozice: us, pocet: us.length, sirka: o.w ?? 1.1, rady: [r], oblouk: o.oblouk, sklo: SKLO, ram: DET, ramS: 0.16, pricle: RAM, od: 0.05, parapet: true });
  const osy = (str, x, c0, c1, cs, o = {}) => {                  // okna ve všech patrech na ose c (souřadnice podél líce)
    const AB = lic(str, x, c0, c1), us = cs.map((c) => uNa(str, c0, c1, c));
    if (o.sut !== false) okna(AB, us, R0, { w: 0.8 });
    okna(AB, us, R1, o); okna(AB, us, R2, o); okna(AB, us, R3, { ...o, w: (o.w ?? 1.1) * 0.95 });
    return AB;
  };
  const balkon = (AB, u, w, h, hl = 0.8) => {
    const [A, B] = AB, ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const H = F.sub(A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L, ang);
    K.box(H, -w / 2, w / 2, -hl, 0, h - 0.25, h, DET);
    for (const k of [-w / 2 + 0.3, w / 2 - 0.3]) K.box(H, k - 0.12, k + 0.12, -hl + 0.15, 0, h - 0.9, h - 0.25, DET);
    K.balustrada(H, [-w / 2 + 0.05, -hl + 0.06], [w / 2 - 0.05, -hl + 0.06], h, 1.0, KOV, { krok: 0.2, sokl: false });
  };
  const hmota = (P, h1) => {
    K.hranol(F, P, K.dno, 1.9, SOKL, { vicko: false });
    K.hranol(F, P, 1.9, h1, ZED, { vicko: DET });
    K.rimsa(F, P, 1.9, 0.2, 0.1, DET);
    K.rimsa(F, P, 5.35, 0.3, 0.14, DET);
    K.rimsa(F, P, 8.75, 0.22, 0.1, DET);
    K.rimsa(F, P, h1 - 0.45, 0.45, 0.5, DET);
    for (const e of K.hrany(F, P)) K.pasy(F, e.A, e.B, 1.9, 5.35, 0.45, BOS);       // bosáž přízemí
  };
  // polovalbová střecha nad rizalitem: v rámci G štít v lokálním t = tg (líc ven do −t), hřeben k tb, šířka w
  const polovalba = (G, w, tg, tb, h, v, col = BRID) => {
    const p = 0.5, hj = h + v * 0.62, sx = (w / 2) * (h + v - hj) / v;
    K.sedlo(G, -w / 2, w / 2, tg, tb, h, v, col, { osa: 't', presah: p, stit: false });
    const A = [-w / 2, tg], B = [w / 2, tg];
    K.profil(G, A, B, [[0, h], [w / 2 - sx, hj], [w / 2 + sx, hj], [w, h]], 0.35, ZED, { od: -0.35 });
    K.lem(G, A, B, [[0, h], [w / 2 - sx, hj], [w / 2 + sx, hj], [w, h]], DET, 0.18, 0.7, 0.0);
    const a = [-sx - 0.25, tg - p, hj - 0.15], b = [sx + 0.25, tg - p, hj - 0.15], c = [0, tg + 1.6, h + v];
    K.tri('R', G, a, b, c, col); K.tri('R', G, b, a, c, col);
    return [A, B];
  };

  // ===== 1) hmoty =====
  const S0 = -6.2, S1 = 8.2, T0 = -5.0, T1 = 7.4;
  hmota([[S0, T0], [S1, T0], [S1, 6.2], [4.9, 6.2], [4.9, T1], [S0, T1]], E);
  hmota([[0.2, -7.4], [S1, -7.4], [S1, T0 + 0.3], [0.2, T0 + 0.3]], E);              // S rizalit se štítem
  hmota([[-8.4, -5.2], [S0 + 0.3, -5.2], [S0 + 0.3, -1.0], [-8.4, -1.0]], E);        // V přístavek
  hmota([[0.6, T1 - 0.3], [4.9, T1 - 0.3], [4.9, 8.1], [0.6, 8.1]], E);              // arkýř k ulici

  // ===== 2) okna a balkony =====
  // ZJZ (+s, nejvíc vidět): tři osy, kovové balkony u věže (fotka 02)
  {
    const AB = osy('+s', S1, -4.9, 6.2, [-2.6, 0.9, 4.4], { w: 1.15 });
    for (const h of [R2[0], R3[0]]) balkon(AB, uNa('+s', -4.9, 6.2, -2.6), 2.2, h, 0.85);
  }
  // JJV k ulici (fotka 01): arkýř se třemi okny, osa mezi arkýřem a portikem, zapuštěná část u nároží se sdruženými okny
  {
    const AB = osy('+t', 8.1, 0.6, 4.9, [1.55, 2.75, 3.95], { w: 0.85 });
    balkon(AB, uNa('+t', 0.6, 4.9, 2.75), 3.6, E + 0.1, 0.5);
    osy('+t', T1, -2.8, 0.6, [-1.1]);
    osy('+t', 6.2, 4.9, S1, [6.0, 7.1], { w: 0.85 });
    const AP = lic('+t', T1, S0, -2.8);
    okna(AP, [uNa('+t', S0, -2.8, -4.5)], R2); okna(AP, [uNa('+t', S0, -2.8, -4.5)], R3);
  }
  // SSZ (fotka 02, odvrácená): štítový rizalit se sdruženými okny, vlevo osa
  osy('-t', -7.4, 0.2, S1 - 1.8, [1.8, 4.2], { w: 0.85, sut: false });
  osy('-t', T0, S0, 0.2, [-3.0], { sut: false });
  osy('-s', -8.4, -5.2, -1.0, [-3.1], { sut: false });
  osy('-s', S0, -1.0, T1, [1.4, 4.8], { sut: false });

  // vstupní portikus s žulovým sloupem a terasou, schodiště podél fasády (fotka 01)
  {
    const s0 = S0, s1 = -2.8, t0 = T1, t1 = 9.0, hp = 2.3, ht = R1[1] + 0.9;
    K.box(F, s0, s1, t0, t1, K.dno, hp, SOKL);                                       // podesta
    K.sloupy(F, [s1 - 0.35, t1 - 0.35], [s0 + 0.35, t1 - 0.35], 2, hp, ht - 0.5, 0.25, '#a8a39b', { patka: DET, hlavice: DET });
    K.box(F, s0, s1, t0, t1, ht - 0.5, ht, DET);                                     // kladí
    K.balustrada(F, [s1, t1 - 0.1], [s0, t1 - 0.1], ht, 0.95, KOV, { krok: 0.22, sokl: false });
    K.dvere(F, ...lic('+t', T1, s0, s1), 1.7, 1.4, R1[1], { h0: hp, oblouk: 'pul', barva: '#4a2f27', ram: DET });
    K.schody(F.sub(s1, 8.2, 0), 3.4, 0, -0.8, 0.8, K.vyskaF(F, 0.6, 8.2), hp, 9, '#8f4b46');
  }

  // ===== 3) střechy =====
  K.sedlo(F, S0, S1, T0, T1, E, 5.2, BRID, { valba: true, presah: 0.6 });
  K.valba(F, -8.4, S0 + 0.3, -5.2, -1.0, E, 2.0, BRID, { presah: 0.5 });
  {
    const cs = 3.0, G = F.sub(cs, 0, 0);                                           // S štít (fotka 02)
    const [A, B] = polovalba(G, 6.0, -7.4, -1.0, E, 4.6);
    K.okna(G, A, B, { pozice: [3.0], pocet: 1, sirka: 1.3, rady: [[E + 0.3, E + 2.1]], oblouk: 'seg', sklo: SKLO, ram: DET, ramS: 0.15, pricle: RAM, parapet: true, od: 0.05 });
  }
  {
    const cs = 2.75, G = F.sub(cs, 0, Math.PI);                                    // štít nad arkýřem k ulici (fotka 01)
    const [A, B] = polovalba(G, 4.3, -8.1, -3.0, E, 4.4);
    K.okna(G, A, B, { pozice: [2.15], pocet: 1, sirka: 1.5, rady: [[E + 0.3, E + 2.4]], oblouk: 'pul', sklo: SKLO, ram: DET, ramS: 0.15, pricle: RAM, parapet: false, od: 0.05 });
  }
  K.vikyr(F, S1 - 0.6, 2.4, -Math.PI / 2, 1.3, 1.4, E + 0.5, 1.8, ZED, BRID, { ram: RAM });
  K.vikyr(F, -2.5, T0 + 0.6, Math.PI, 1.3, 1.4, E + 0.5, 1.8, ZED, BRID, { ram: RAM });
  for (const [s, t] of [[-1.0, 2.5], [2.6, -1.5]]) K.box(F.sub(s, t), -0.45, 0.45, -0.4, 0.4, E + 3.0, E + 5.8, ZED, { top: '#6a5552' });

  // ===== 4) věž na Z nároží =====
  {
    const cs = 7.7, ct = -6.6, r = 2.0, n = 8, rot = Math.PI / 8, VE = E + 2.8;
    const P8 = Array.from({ length: n }, (_, i) => [cs + r * Math.cos(rot + i * 2 * Math.PI / n), ct + r * Math.sin(rot + i * 2 * Math.PI / n)]);
    hmota(P8, VE);
    for (const e of K.hrany(F, P8)) {
      if (e.divak < -0.2 && e.n[1] > -0.5) continue;
      for (const [rr, ob] of [[R0, 0], [R1, 0], [R2, 0], [R3, 0], [[E + 0.4, E + 1.9], 'pul']]) K.okna(F, e.A, e.B, { pocet: 1, sirka: rr === R0 ? 0.6 : 0.7, rady: [rr], oblouk: ob, sklo: SKLO, ram: DET, ramS: 0.12, pricle: RAM, od: 0.05 });
    }
    K.jehlan(F, cs, ct, r + 0.55, r * 0.75, VE, VE + 0.6, n, BRID, { rot });
    K.jehlan(F, cs, ct, r * 0.75, 0.05, VE + 0.6, VE + 7.6, n, BRID, { rot });
    K.box(F.sub(cs, ct), -0.05, 0.05, -0.05, 0.05, VE + 7.5, VE + 8.8, KOV);
    K.koule(F, cs, ct, VE + 7.9, 0.12, KOV);
  }
}
