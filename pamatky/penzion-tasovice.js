// Penzion Tašovice / Tašovická hospůdka (Sopečná 58). Modelář: modelar-27a.
// Podle Alexových fotek (průčelí k ulici Sopečná, fotky penzion-tasovice.png a 2.jpg), ortofota a laseru (hřeben ~8,6 m).
// Cihlový dům (režné oranžovočervené cihly): přízemí z cihel, patro v mansardě s tmavohnědými šablonami a dvěma cihlovými
// vikýři, uprostřed průčelí vysoký cihlový štít s oknem a vikýřovým okénkem; jihovýchodní ustoupená část s nižší mansardou
// a vstupem po schodech. Před průčelím červená dřevěná pergola s pultovou stříškou a vzpěrami. Severozápadní přízemní
// křídlo bílé s nízkou střechou. Nápisy, cedule a markýza s reklamou vynechány.
// Rámec K.F: s podél stavby (+s = SZ), t napříč (−t = SSV k ulici, průčelí; +t = JJZ do zahrady).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const CIHLA = '#b5643f', CIHLA2 = '#a65a39', STR1 = '#7a4535', STR = '#86503d', RAM = '#ecebe6', SKLO = '#36404b';
  const DREVO = '#a8452f', BILA = '#e6e4de', SOKL = '#7a6e64';
  const EH = 3.4;                                               // okap mansardy (nad přízemím)
  const T0 = -6.5, TB = 6.72, SL = -9.45, SR = 1.04, SE = -13.04, TL = -3.95;

  for (let s = -13; s <= 13; s += 3) for (let t = -10; t <= 7; t += 3) K.stromyPryc(F, s, t, 2);

  // ---------- přízemí (cihly) ----------
  const hl = [[SL, T0], [SR, T0], [SR, TB], [SL, TB]];          // hlavní část s průčelím
  const ub = [[SE, TL], [SL, TL], [SL, TB], [SE, TB]];          // ustoupená JV část
  for (const Q of [hl, ub]) { K.hranol(F, Q, D, 0.3, SOKL, { vicko: false }); K.hranol(F, Q, 0.3, EH, CIHLA, { vicko: false }); }
  const okno = (A, B, u, w, h0, h1) => K.okna(F, A, B, { pozice: [u], pocet: 1, rady: [[h0, h1]], sirka: w, sklo: SKLO, ram: RAM, ramS: 0.1, pricle: RAM, parapet: true, sviti: 0.35, od: 0.05 });
  { const A = [SL, T0], B = [SR, T0];                           // průčelí: okno, prosklené dveře, okno
    okno(A, B, 1.9, 1.1, 0.9, 2.4); okno(A, B, 8.5, 1.0, 0.9, 2.4);
    K.dvere(F, A, B, 5.1, 1.5, 2.5, { barva: '#9aa4ab', ram: RAM, ramS: 0.1, h0: 0.3 }); }
  { const A = [SE, TL], B = [SL, TL];                            // ustoupená část: vstup po schodech
    K.dvere(F, A, B, 1.8, 1.0, 2.3, { barva: '#5b4636', ram: CIHLA2, ramS: 0.1, h0: 0.6 });
    K.schody(F.sub(SE + 1.8, TL, -Math.PI / 2), -1.0, 0, -0.6, 0.6, Math.max(K.vyskaF(F, SE + 1.8, TL - 1), -0.3), 0.6, 3, '#6d6b68'); }
  for (const [A, B] of [[[SR, T0], [SR, TB]], [[SR, TB], [SL, TB]], [[SL, TB], [SE, TB]], [[SE, TB], [SE, TL]]]) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    K.okna(F, A, B, { rady: [[0.9, 2.3]], rozestup: 2.8, okraj: 1.2, sirka: 1.0, sklo: SKLO, ram: RAM, ramS: 0.1, pricle: RAM, sviti: 0.35, od: 0.05 });
  }
  K.rimsa(F, hl, EH - 0.15, 0.15, 0.15, CIHLA2); K.rimsa(F, ub, EH - 0.15, 0.15, 0.15, CIHLA2);

  // ---------- mansardová (lomená) střecha se štíty na JV a SZ, přes celou šířku včetně kryté předsíně vstupu ----------
  { const p = 0.35, k = 1.0, v1 = 2.7, v2 = 2.5, tm = (T0 + TB) / 2, a = SE - p, b = SR + p;
    const pr = [[T0 - p, 0], [T0 + k, EH + v1], [tm, EH + v1 + v2], [TB - k, EH + v1], [TB + p, EH - p * v1 / k]];
    pr[0][1] = EH - p * v1 / k;
    for (let i = 0; i < 4; i++) {
      const [t0, h0] = pr[i], [t1, h1] = pr[i + 1], col = i === 0 || i === 3 ? STR1 : STR;
      K.quad('R', F, [a, t0, h0], [b, t0, h0], [b, t1, h1], [a, t1, h1], col, [1, F.P(0, 0, EH + v1 + v2)[1], F.P(0, 0, EH)[1], 0]);
      K.quad('R', F, [b, t0, h0], [a, t0, h0], [a, t1, h1], [b, t1, h1], col, [1, F.P(0, 0, EH + v1 + v2)[1], F.P(0, 0, EH)[1], 0]);
    }
    // štíty: dole cihla, nahoře bílá omítka (JV štít podle fotky 3)
    for (const [A, B] of [[[SE, TB], [SE, T0]], [[SR, T0], [SR, TB]]]) {
      const L = TB - T0;
      K.profil(F, A, B, [[0, EH], [L, EH], [L - k, EH + v1], [k, EH + v1]], 0.02, CIHLA, { od: -0.01 });
      K.profil(F, A, B, [[k, EH + v1], [L - k, EH + v1], [L / 2, EH + v1 + v2]], 0.02, BILA, { od: -0.01 });
      K.okna(F, A, B, { pozice: [L / 2 - 1.3, L / 2 + 1.3], pocet: 2, rady: [[EH + 0.8, EH + 2.1]], sirka: 1.0, sklo: SKLO, ram: RAM, ramS: 0.1, pricle: RAM, sviti: 0.35, od: 0.04 });
      K.okna(F, A, B, { pozice: [L / 2], pocet: 1, rady: [[EH + v1 + 0.5, EH + v1 + 1.2]], sirka: 0.5, sklo: SKLO, ram: RAM, ramS: 0.06, parapet: false, sviti: 0.2, od: 0.04 });
    }
    // krytá předsíň pod přesahem střechy u vstupu (data: ustoupená část)
    K.box(F, SE + 0.05, SE + 0.3, T0, TL, D, EH, CIHLA); }
  // cihlové vikýře v mansardě průčelí
  for (const [s, t, a] of [[-7.5, T0 + 0.2, Math.PI], [-1.2, T0 + 0.2, Math.PI], [-9.0, TB - 0.2, 0], [-3.0, TB - 0.2, 0]]) {
    const G = F.sub(s, t, a);
    K.box(G, -1.0, 1.0, -2.2, 0, EH + 0.2, EH + 2.6, CIHLA);
    K.okna(G, [1.0, 0], [-1.0, 0], { pocet: 1, sirka: 1.0, rady: [[EH + 0.9, EH + 2.2]], sklo: SKLO, ram: RAM, ramS: 0.08, pricle: RAM, parapet: false, sviti: 0.35, od: 0.03 });
    K.box(G, -1.15, 1.15, -2.3, 0.15, EH + 2.6, EH + 2.78, STR);
  }
  // vysoký středový štít z cihel
  { const sc = -4.3, w = 3.8, top = 9.0;
    K.box(F, sc - w / 2, sc + w / 2, T0, T0 + 3.0, EH, 5.9, CIHLA);
    K.sedlo(F, sc - w / 2, sc + w / 2, T0, 1.0, 5.9, top - 5.9, STR, { osa: 't', presah: 0.25, stit: CIHLA, tasky: false });
    const A = [sc - w / 2, T0], B = [sc + w / 2, T0];
    okno(A, B, w / 2, 1.3, EH + 0.9, EH + 2.3);
    K.okna(F, A, B, { pozice: [w / 2], pocet: 1, rady: [[7.3, 7.9]], sirka: 0.45, oblouk: 'pul', sklo: SKLO, ram: RAM, ramS: 0.06, parapet: false, sviti: 0.2, od: 0.05 });
    K.lem(F, A, B, [[-0.25, 5.75], [w / 2, top - 0.05], [w + 0.25, 5.75]], DREVO, 0.2, 0.3, -0.25); }
  K.box(F, -11.0, -10.3, 2.0, 2.7, EH + 2.5, EH + 4.9, '#9a5238', { top: '#3f3a36' });

  // ---------- červená dřevěná pergola před průčelím ----------
  { const tf = T0 - 3.0, hz = 3.35, hp = 3.05, sl = [SL + 0.1, -5.5, -1.9, SR + 0.5];
    for (const s of sl) {
      const z = K.vyskaF(F, s, tf);
      K.box(F, s - 0.09, s + 0.09, tf - 0.09, tf + 0.09, z - 0.2, hp, DREVO);
      for (const d of [-0.8, 0.8]) K.tram(F, [s, tf, hp - 0.9], [s + d, tf, hp - 0.1], 0.1, 0.1, DREVO);
      K.tram(F, [s, tf, hp - 0.9], [s, tf + 0.8, hp - 0.05], 0.1, 0.1, DREVO);
    }
    K.box(F, sl[0] - 0.3, sl[3] + 0.3, tf - 0.12, tf + 0.12, hp - 0.2, hp, DREVO);
    for (let s = sl[0]; s <= sl[3] + 0.01; s += (sl[3] - sl[0]) / 8) K.tram(F, [s, tf - 0.3, hp], [s, T0, hz], 0.08, 0.14, K.sv(DREVO, 0.85));
    K.quad('X', F, [sl[0] - 0.3, tf - 0.35, hp + 0.08], [sl[3] + 0.3, tf - 0.35, hp + 0.08], [sl[3] + 0.3, T0, hz + 0.08], [sl[0] - 0.3, T0, hz + 0.08], '#8f8378');
    K.deska(F, [[sl[0], tf], [sl[3], tf], [sl[3], T0], [sl[0], T0]], Math.max(K.vyskaF(F, sl[0], tf), K.vyskaF(F, sl[3], tf)) + 0.04, '#9b8f83'); }

  // ---------- SZ přízemní křídlo: bílé, nízká střecha ----------
  { const Q = [[SR, 0.43], [12.51, -0.3], [13.04, 6.51], [10.29, 6.72], [SR, 6.72]];
    K.hranol(F, Q, D, 0.3, SOKL, { vicko: false });
    K.hranol(F, Q, 0.3, 3.0, BILA, { vicko: false });
    for (const e of K.hrany(F, Q)) if (e.L > 2.5 && e.soused < 0.5 && Math.abs(e.A[0] - SR) > 0.1)
      K.okna(F, e.A, e.B, { rady: [[1.0, 2.3]], rozestup: 2.6, okraj: 1.0, sirka: 1.0, sklo: SKLO, ram: RAM, ramS: 0.1, sviti: 0.3, od: 0.05 });
    K.sedlo(F, SR, 13.0, 0.1, 6.72, 3.0, 0.8, '#5a5e63', { presah: 0.3, stit: BILA, tasky: false }); }
}
