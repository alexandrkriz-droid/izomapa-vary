// Vila Dieterle (Krále Jiřího 1268/18), historizující vila. Modelář: modelar-y.
// Bílá omítka, světle okrové lizény, šambrány a římsy; zvýšené přízemí, dvě patra (2. patro v mansardě), červená
// tašková mansardová střecha. Na jižním nároží osmiboký rizalit přes všechna patra se zvonovitou střechou, vikýřem
// a korouhví; balkony s kovovým zábradlím v 1. patře (uprostřed JZ průčelí a vedle rizalitu na JV); na JZ průčelí
// trojboký arkýř s vlastní střechou a vysoké vstupní schodiště; štítové vikýře. Podle vlastní fotky uživatele
// (od-ulice: z Krále Jiřího přes bránu, pohled k SV na JZ průčelí a jižní nároží), ortofota (tři polygonální střechy:
// J nároží, JZ arkýř, V nároží; trojboký rizalit uprostřed JV strany) a laseru (medián 15,1 m, max 18,7 m).
// Strany SV a SZ bez fotek: odhad ve stylu viditelných. Rámec K.F: +s = SV, −s = JZ (ulice), +t = SZ, −t = JV.
export default function (M, K) {
  const F = K.F;
  const BILA = '#efeee8', OKR = '#d9c69c', OKR2 = '#cdb88b', SOKL = '#bfae8a', TASKY = '#9e4b31', SKLO = '#3c4652', RAM = '#f6f5f0', KOV = '#2c2e31', KOMIN = '#d3c8b4', PLECH = '#7f868c';
  const SOK = 1.8, E = 10.0, E2 = 13.6;                      // podlaha přízemí, hlavní římsa, římsa nárožních rizalitů
  const R1 = [2.4, 4.6], R2 = [6.5, 8.7], R3 = [10.7, 12.6];   // řady oken: přízemí, 1. patro, 2. patro
  const S0 = -7.9, S1 = 9.75, T0 = -6.05, T1 = 7.35;          // hlavní hmota
  const okna = (A, B, poz, rady, o = {}) => K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: o.w ?? 1.15, rady, oblouk: o.oblouk, sklo: SKLO, ram: o.ram === undefined ? OKR : o.ram, ramS: 0.15, pricle: RAM, parapet: true, od: 0.05 });
  const balkon = (A, B, u, w, h, hl = 0.9) => {
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const H = F.sub(A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L, ang);
    K.box(H, -w / 2, w / 2, -hl, 0, h - 0.25, h, BILA);
    for (const k of [-w / 2 + 0.25, w / 2 - 0.25]) K.box(H, k - 0.1, k + 0.1, -hl + 0.15, 0, h - 0.85, h - 0.25, OKR);   // konzoly
    K.balustrada(H, [-w / 2 + 0.05, -hl + 0.06], [w / 2 - 0.05, -hl + 0.06], h, 0.95, KOV, { krok: 0.2, sokl: false });
  };
  const rimsy = (P) => {
    K.rimsa(F, P, SOK, 0.2, 0.1, OKR2);
    K.rimsa(F, P, 5.6, 0.25, 0.12, OKR);                    // kordon nad přízemím
    K.rimsa(F, P, E - 0.45, 0.45, 0.45, OKR);                // hlavní římsa
  };
  // střecha nad mnohoúhelníkem: od okapu (P odsazené o presah) do vrcholu
  const jehlanP = (P, h, vrchol, col) => { const Q = K.odsad(P, 0.3); for (let i = 0; i < Q.length; i++) { const j = (i + 1) % Q.length; K.tri('R', F, [...Q[i], h], [...Q[j], h], vrchol, col, [1, 0, 0, 0]); } };

  // ===== 1) hlavní hmota s trojbokým rizalitem na JV =====
  const P = [[S0, T0], [-3.3, T0], [-1.1, -7.34], [3.2, -7.34], [5.4, T0], [8.1, T0], [S1, -4.5], [S1, T1], [S0, T1]];
  K.hranol(F, P, K.dno, SOK, SOKL, { vicko: false });
  K.hranol(F, P, SOK, E, BILA, { vicko: false });
  rimsy(P);
  // trojboký arkýř na JZ (podle dat), vlastní jehlanová střecha
  const PA = [[S0, -0.27], [-8.58, -0.27], [-9.8, 0.39], [-9.8, 2.35], [-8.63, 3.1], [S0, 3.1]];
  K.hranol(F, PA, K.dno, SOK, SOKL, { vicko: false });
  K.hranol(F, PA, SOK, E, BILA, { vicko: false });
  rimsy(PA.slice(0, 6));
  jehlanP(PA.slice(1, 5).concat([[-8.0, 3.1], [-8.0, -0.27]]), E, [-7.6, 1.4, E + 3.2], TASKY);

  // ===== 2) okna, lizény, balkony =====
  // JZ průčelí (k ulici)
  const pas = (A, B, us) => K.pilastry(F, A, B, us, 0.5, 0.08, SOK, E - 0.45, OKR);
  { const A = [S0, -0.27], B = [S0, -3.95]; okna(A, B, [1.85], [R1, R2]); pas(A, B, [0.25, 3.45]); balkon(A, B, 1.85, 2.4, R2[0] - 0.1); }
  { const A = [S0, T1], B = [S0, 3.1]; okna(A, B, [1.2], [R2]); pas(A, B, [0.25]);
    K.dvere(F, A, B, 1.5, 1.3, R1[1] + 0.3, { h0: SOK, oblouk: 'pul', barva: '#4a3a2e', ram: OKR });
    okna(A, B, [3.2], [R1, R2], { w: 0.9 });
    // vysoké vstupní schodiště se zábradlím
    const h0 = K.vyskaF(F, S0 - 3.4, 5.9) - 0.3;
    K.schody(F, S0 - 3.2, S0, 5.0, 6.9, h0, SOK, 8, '#c9c3b6');
    for (const t of [5.05, 6.85]) {
      K.tram(F, [S0 - 3.1, t, h0 + 1.2], [S0, t, SOK + 0.95], 0.06, 0.06, KOV);
      for (const k of [0, 0.5, 1]) { const s = S0 - 3.1 + 3.1 * k, h = h0 + 0.3 + (SOK - h0 - 0.3) * k; K.box(F, s - 0.03, s + 0.03, t - 0.03, t + 0.03, h, h + 0.9, KOV); }
    }
  }
  { const A = [-9.8, 2.35], B = [-9.8, 0.39]; okna(A, B, [0.98], [R1, R2]); }
  okna([-8.63, 3.1], [-9.8, 2.35], [0.7], [R1, R2], { w: 0.7 });
  okna([-9.8, 0.39], [-8.58, -0.27], [0.7], [R1, R2], { w: 0.7 });
  // JV strana
  { const A = [-5.3, T0], B = [-3.3, T0]; okna(A, B, [1.0], [R1, R2], { w: 1.05 }); balkon(A, B, 1.0, 1.9, R2[0] - 0.1, 0.8); }
  { const A = [-1.1, -7.34], B = [3.2, -7.34]; okna(A, B, [1.1, 3.2], [R1, R2]); pas(A, B, [0.25, 2.15, 4.05]); }
  okna([-3.3, T0], [-1.1, -7.34], [1.28], [R1, R2], { w: 0.8 });
  okna([3.2, -7.34], [5.4, T0], [1.28], [R1, R2], { w: 0.8 });
  // terasa na JV rizalitu
  K.deska(F, [[-3.2, -6.0], [-1.05, -7.28], [3.15, -7.28], [5.3, -6.0]], E + 0.02, PLECH);
  K.balustrada(F, [-1.0, -7.2], [3.1, -7.2], E, 1.0, KOV, { krok: 0.22, sokl: false });
  // SV a SZ (odvrácené, odhad)
  okna([S1, -4.5], [S1, T1], [3.0, 6.6, 10.2], [R1, R2], { ram: null });
  okna([S1, T1], [S0, T1], [2.0, 5.4, 8.8, 12.2, 15.6], [R1, R2], { ram: null });

  // ===== 3) nárožní osmiboké rizality (J se zvonovitou střechou, V s jehlanem) =====
  const ROT = Math.PI / 8, RR = 2.0, AP = RR * Math.cos(ROT);
  const osmibok = (cs, ct, uhly) => {
    K.valec(F, cs, ct, RR, K.dno, SOK, 8, SOKL, { rot: ROT });
    K.valec(F, cs, ct, RR, SOK, E2, 8, BILA, { rot: ROT });
    for (const [h, v, p, c] of [[SOK, 0.2, 0.1, OKR2], [5.6, 0.25, 0.12, OKR], [E - 0.45, 0.45, 0.3, OKR], [E2 - 0.4, 0.4, 0.35, OKR]])
      K.rotace(F, cs, ct, h, [[RR + p, 0], [RR + p, v]], 8, c, { buf: 'X', rot: ROT });
    for (const a of uhly) {
      const H = F.sub(cs + Math.cos(a) * AP, ct + Math.sin(a) * AP, a - Math.PI / 2);
      for (const r of [R1, R2, R3]) K.okna(H, [0.5, 0], [-0.5, 0], { pocet: 1, sirka: 0.85, rady: [r], sklo: SKLO, ram: OKR, ramS: 0.13, pricle: RAM, parapet: true, od: 0.03 });
    }
  };
  const JS = -6.6, JT = -4.75, VS = 7.9, VT = -4.35;
  osmibok(JS, JT, [Math.PI, 1.25 * Math.PI, 1.5 * Math.PI]);
  osmibok(VS, VT, [1.5 * Math.PI, 1.75 * Math.PI, 0]);
  // J: zvonovitá střecha, vikýř k ulici, korouhev
  K.rotace(F, JS, JT, E2, [[RR + 0.35, 0], [RR, 0.25], [1.7, 0.7], [1.55, 1.3], [1.45, 2.0], [1.2, 2.8], [0.7, 3.5], [0.25, 4.0], [0.05, 4.4]], 8, TASKY, { rot: ROT });
  K.vikyr(F, JS - AP - 0.05, JT, Math.PI / 2, 0.8, 1.2, E2 + 0.1, 1.1, BILA, TASKY, { ram: RAM });
  K.box(F.sub(JS, JT), -0.03, 0.03, -0.03, 0.03, E2 + 4.3, E2 + 5.5, KOV);
  K.koule(F, JS, JT, E2 + 4.9, 0.08, PLECH);
  K.box(F.sub(JS, JT), -0.02, 0.02, 0.03, 0.55, E2 + 5.05, E2 + 5.4, KOV);
  // V: osmiboký jehlan
  K.rotace(F, VS, VT, E2, [[RR + 0.35, 0], [RR * 0.6, 1.4], [0.05, 3.2]], 8, TASKY, { rot: ROT });

  // ===== 4) mansarda s vikýři, komíny =====
  K.mansarda(F, S0, S1, T0, T1, E, 3.8, 1.25, 3.4, TASKY, { presah: 0.35 });
  const vik = (s, t, a, w = 1.4) => K.vikyr(F, s, t, a, w, 1.6, E + 0.3, 2.3, BILA, TASKY, { ram: RAM });
  vik(S0 - 0.1, -2.1, Math.PI / 2, 1.6);                        // JZ nad balkonem (štítový vikýř)
  vik(S0 - 0.1, 5.2, Math.PI / 2);
  for (const s of [-3.6, 1.05]) vik(s, T0 - 0.1, Math.PI);       // JV
  for (const s of [-4.5, 0.5, 5.2]) vik(s, T1 + 0.1, 0, 1.6);    // SZ štítové vikýře
  for (const t of [-1.0, 3.6]) vik(S1 + 0.1, t, -Math.PI / 2);   // SV
  for (const [s, t] of [[-3.5, 3.4], [3.2, -0.4], [6.0, 4.6]]) K.box(F.sub(s, t), -0.4, 0.4, -0.35, 0.35, E + 4.5, 18.7, KOMIN, { top: '#55524e' });
}
