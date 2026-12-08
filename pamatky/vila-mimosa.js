// Vila Mimosa (Křižíkova 1319), secesní vila se dvěma nárožními věžemi. Modelář: modelar-p.
// Béžová omítka, kamenný sokl; uliční (jižní) průčelí mezi dvěma válcovými nárožními věžemi (3 podlaží, nad okapem
// červená sukně, nástavec s okny a vysoká kuželová střecha z tašek s makovicí), uprostřed nízký rizalit: v přízemí
// lodžie se vstupem, nad ní široká vyložená deska terasy, ve 2. patře balkon a v mansardě široký balkon s kovovým
// zábradlím s oblouky. Červená plechová mansarda s nízkou střechou a vikýři. Před domem vyvýšená terasa se
// zábradlím na opěrné zdi. Na V straně balkony nad sebou (fotka 05). Podle fotek z Commons 01–06 (Zorka Sojka;
// 01–04 uliční průčelí zpředu, 05 od JV, 06 od JZ) a laseru (střecha medián 14,1 m, p90 16,4 m, max 17,3 m; špice
// věží laser nezachytil, výška z fotek). Západní a severní strana bez fotek, dopočteny ve stylu východní.
// Rámec G = K.F pootočený: +s = V, −s = Z, +t = S, −t = J (ulice).
export default function (M, K) {
  const G = K.F.sub(0, 0, -1.585);
  const ZED = '#e6dcc3', DET = '#efe8d6', SOKL = '#a39a88', RED = '#9a4a42', RED2 = '#8c433c', TASKY = '#a0503f';
  const SKLO = '#3c4652', RAM = '#f4f1e8', KOV = '#5a3f33';
  const S0 = -7.6, S1 = 7.6, T0 = -6.4, T1 = 7.7;
  const SOK = 0.4, E = 11.0, VM = 3.3;
  const R0 = [0.9, 2.9], R1 = [4.4, 6.4], R2 = [7.7, 9.7], RM = [E + 0.6, E + 2.5];
  const RADY = [R0, R1, R2];
  const okno = (F, A, B, poz, rady, o = {}) => K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: 1.1, rady, sklo: SKLO, ram: DET, ramS: 0.1, pricle: RAM, parapet: true, od: 0.04, ...o });
  const kordony = (F, P) => { K.rimsa(F, P, 3.6, 0.14, 0.07, DET); K.rimsa(F, P, 7.0, 0.14, 0.07, DET); };
  // kovové zábradlí s oblouky: madlo, sloupky a obloučky (tmavé, rezavé)
  const zabradli = (A, B, h, v = 1.0) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ang = Math.atan2(B[1] - A[1], B[0] - A[0]), H = G.sub(A[0], A[1], ang);
    K.box(H, 0, L, -0.04, 0.04, h + v - 0.06, h + v, KOV);
    K.box(H, 0, L, -0.03, 0.03, h + 0.05, h + 0.1, KOV);
    for (let u = 0.1; u < L; u += 0.32) K.box(H, u - 0.02, u + 0.02, -0.02, 0.02, h, h + v, KOV);
  };
  const deska = (s0, s1, t0, t1, h, tl = 0.25) => K.box(G, s0, s1, t0, t1, h - tl, h, DET);

  // ===== 1) hlavní hmota =====
  const PM = [[S0, T0], [S1, T0], [S1, T1], [S0, T1]];
  K.hranol(G, PM, K.dno, SOK, SOKL, { vicko: false });
  K.hranol(G, PM, SOK, E, ZED, { vicko: false });
  kordony(G, PM);
  K.rimsa(G, PM, E - 0.45, 0.45, 0.45, DET);
  // jih mezi věžemi a rizalitem (úzké úseky)
  okno(G, [S0, T0], [S1, T0], [3.8, 11.4], [R1, R2], { sirka: 0.8 });
  // východ (fotka 05): osy oken, balkony s obloukovým zábradlím u jižní části
  okno(G, [S1, T0], [S1, T1], [4.2, 7.0, 10.0, 12.6], RADY, { sirka: 1.1 });
  // západ (bez fotek, zrcadlově k V)
  okno(G, [S0, T1], [S0, T0], [1.5, 4.1, 7.1, 9.9], RADY, { sirka: 1.1 });
  // sever (bez fotek, svah)
  okno(G, [S1, T1], [S0, T1], [2.0, 5.0, 7.6, 10.2, 13.2], [R1, R2], { sirka: 1.1 });
  okno(G, [S1, T1], [S0, T1], [3.5, 7.6, 11.7], [[1.8, 2.9]], { sirka: 1.0 });
  for (const [s, a] of [[S1, -Math.PI / 2], [S0, Math.PI / 2]]) {
    const t = -1.6;
    for (const h of [R0[0] - 0.1 + 0.3, R1[0] - 0.1, R2[0] - 0.1]) {
      const H = G.sub(s, t, a);
      K.box(H, -1.4, 1.4, 0, 1.0, h - 0.25, h, DET);                     // +t rámce H míří ven z fasády
      zabradli(G.st(...H.xy(-1.4, 1.0)), G.st(...H.xy(1.4, 1.0)), h, 1.0);
    }
  }

  // ===== 2) střední rizalit: lodžie, terasa, balkony =====
  {
    const r0 = -2.5, r1 = 2.7, t0 = -7.7, RP = [[r0, t0], [r1, t0], [r1, T0 + 0.3], [r0, T0 + 0.3]];
    K.hranol(G, RP, K.dno, SOK, SOKL, { vicko: false });
    K.hranol(G, RP, SOK, E + 2.7, ZED, { vicko: RED2, vickoBuf: 'R' });
    kordony(G, RP);
    K.rimsa(G, RP, E + 2.5, 0.25, 0.25, DET);
    const A = [r0, t0], B = [r1, t0];
    okno(G, A, B, [1.3, 3.9], [R1, R2, RM], { sirka: 1.6 });
    // lodžie v přízemí: tmavý výklenek, dveře a okna
    K.box(G, r0 + 0.3, r1 - 0.3, t0 - 0.02, t0 + 0.01, SOK, 3.3, '#8d8576');
    okno(G, A, B, [1.2, 2.8], [[0.8, 2.8]], { sirka: 1.0, od: 0.06 });
    K.dvere(G, A, B, 4.1, 1.1, 2.9, { h0: SOK, ram: DET, ramS: 0.1, barva: '#4a3628', od: 0.06 });
    // terasa nad přízemím (široká vyložená deska mezi věžemi), balkony ve 2. patře a v mansardě
    deska(-4.3, 4.4, -8.7, T0, 3.75, 0.45);
    deska(-2.9, 3.1, -8.75, t0, R2[0] - 0.15);
    zabradli([-2.9, -8.75], [3.1, -8.75], R2[0] - 0.15);
    zabradli([-2.9, -8.75], [-2.9, t0], R2[0] - 0.15); zabradli([3.1, t0], [3.1, -8.75], R2[0] - 0.15);
    deska(-3.1, 3.3, -8.9, t0, E + 0.15, 0.35);
    zabradli([-3.1, -8.9], [3.3, -8.9], E + 0.15);
    zabradli([-3.1, -8.9], [-3.1, t0], E + 0.15); zabradli([3.3, t0], [3.3, -8.9], E + 0.15);
  }

  // ===== 3) nárožní věže (JZ, JV) =====
  for (const [cs, ct] of [[-5.9, -5.0], [5.95, -4.9]]) {
    const r = 1.95, n = 14, VE = E - 0.3;
    const PV = Array.from({ length: n }, (_, i) => [cs + r * Math.cos(i * 2 * Math.PI / n), ct + r * Math.sin(i * 2 * Math.PI / n)]);
    K.hranol(G, PV, K.dno, SOK, SOKL, { vicko: false });
    K.hranol(G, PV, SOK, VE, ZED, { vicko: false });
    K.rimsa(G, PV, 3.6, 0.3, 0.12, DET); K.rimsa(G, PV, 7.0, 0.3, 0.12, DET);
    const vne = (a) => Math.cos(a) * Math.sign(cs) * 0.5 + Math.sin(a) * -1 > -0.3;   // okna jen na vnějších stranách
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) * 2 * Math.PI / n; if (i % 2 || !vne(a)) continue;
      okno(G, PV[i], PV[(i + 1) % n], [Math.hypot(PV[(i + 1) % n][0] - PV[i][0], PV[(i + 1) % n][1] - PV[i][1]) / 2], RADY, { sirka: 0.75, ram: null });
    }
    K.jehlan(G, cs, ct, r + 0.4, r * 0.82, VE, VE + 0.55, n, RED, { rot: 0 });          // červená sukně
    const r2 = r * 0.82, H0 = VE + 0.55, H1 = H0 + 2.8, PV2 = Array.from({ length: n }, (_, i) => [cs + r2 * Math.cos(i * 2 * Math.PI / n), ct + r2 * Math.sin(i * 2 * Math.PI / n)]);
    K.hranol(G, PV2, H0, H1, ZED, { vicko: false });
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) * 2 * Math.PI / n; if (i % 2 || !vne(a)) continue;
      okno(G, PV2[i], PV2[(i + 1) % n], [Math.hypot(PV2[(i + 1) % n][0] - PV2[i][0], PV2[(i + 1) % n][1] - PV2[i][1]) / 2], [[H0 + 0.5, H0 + 2.2]], { sirka: 0.6, ram: null, parapet: false });
    }
    K.rimsa(G, PV2, H1 - 0.3, 0.3, 0.25, DET);
    K.jehlan(G, cs, ct, r2 + 0.45, 0.05, H1, H1 + 3.6, n, TASKY, { rot: 0 });           // kuželová střecha z tašek
    K.koule(G, cs, ct, H1 + 3.5, 0.12, '#6d6a66');
    K.box(G.sub(cs, ct), -0.03, 0.03, -0.03, 0.03, H1 + 3.7, H1 + 4.4, '#6d6a66');
  }

  // ===== 4) mansarda =====
  K.mansarda(G, S0, S1, T0, T1, E, VM, 1.3, 0.8, RED, { presah: 0.4, horni: RED2 });
  const vik = (s, t, a, w) => {
    const H = G.sub(s, t, a);
    K.box(H, -w / 2, w / 2, -1.5, 0, E, E + 2.6, DET);
    K.okna(H, [w / 2, 0], [-w / 2, 0], { pocet: 1, sirka: w - 0.6, rady: [[E + 0.6, E + 2.25]], sklo: SKLO, ram: RAM, ramS: 0.08, pricle: RAM, parapet: false });
    K.box(H, -w / 2 - 0.12, w / 2 + 0.12, -1.6, 0.12, E + 2.6, E + 2.82, RED2);
  };
  vik(S1 - 0.1, 0.5, -Math.PI / 2, 2.0); vik(S1 - 0.1, 4.4, -Math.PI / 2, 2.0);
  vik(S0 + 0.1, 0.5, Math.PI / 2, 2.0); vik(S0 + 0.1, 4.4, Math.PI / 2, 2.0);
  vik(-3.6, T1 - 0.1, 0, 2.0); vik(0.4, T1 - 0.1, 0, 2.0); vik(4.2, T1 - 0.1, 0, 2.0);
  // malé vikýřky v horní střeše (fotka 02)
  for (const s of [-1.2, 1.6]) K.box(G.sub(s, T0 + 1.6), -0.5, 0.5, -0.3, 0.3, E + VM - 0.1, E + VM + 0.6, DET, { top: RED2 });
  for (const [s, t] of [[-2.0, 3.0], [3.0, 2.0]]) K.box(G.sub(s, t), -0.4, 0.4, -0.35, 0.35, E + VM - 0.5, E + VM + 1.9, DET, { top: '#55524e' });

  // ===== 5) vyvýšená terasa před domem na opěrné zdi se zábradlím =====
  {
    const t0 = -9.9, h = SOK, zMin = Math.min(...[[-7.6, t0], [0, t0], [7.6, t0]].map(([s, t]) => K.vyskaF(G, s, t)));
    K.box(G, S0, S1, t0, T0, Math.min(K.dno, zMin - 0.3), h, '#b9b2a2', { top: '#a8a092' });
    zabradli([S0 + 0.1, t0 + 0.1], [S1 - 0.1, t0 + 0.1], h, 1.0);
    zabradli([S0 + 0.1, T0], [S0 + 0.1, t0 + 0.1], h, 1.0);
  }
}
