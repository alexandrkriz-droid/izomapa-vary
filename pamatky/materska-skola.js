// Mateřská škola (dnes kanceláře), Na Vyhlídce 93, Karlovy Vary – neorenesanční dvoupatrová vila na zvýšeném soklu.
// Modelář: modelar-y. Krémová omítka, rustikované přízemí, bílé lizény na nárožích, kordon nad přízemím, vlys pod hlavní
// římsou, valbová taškové střecha. Tři rizality (jižní, severní, východní) s trojúhelníkovým štítem s reliéfem v tympanonu;
// ve východním (k ulici) vchod s půlkruhovým nadsvětlíkem a balkon s kuželkovou balustrádou. Podle fotek z Commons
// (01 východní průčelí, 02 boční průčelí 4 + rizalit + 1 osa), ortofota (půdorys, valba s rizality) a laseru (medián 14,6 m,
// max 18 m). Nápis nad vchodem vynechán. Rámec F = K.F: +s ≈ VSV (k ulici), +t ≈ SSZ.
export default function (M, K) {
  const F = K.F;
  const ZED = '#e6dbbd', BILA = '#f0ebdd', SOKL = '#a39d90', STR = '#97503a', SKLO = '#47525f', RELIEF = '#d9cfb4';
  const SOK = 1.1, KOR = 5.0, EAVE = 11.2;                        // sokl, kordon nad přízemím, okap
  const R0 = [1.8, 4.0], R1 = [6.3, 8.8];                          // okna přízemí / patra
  const S0 = -11.98, S1 = 10.05, T0 = -8.02, T1 = 8.05;            // hlavní blok
  const RS0 = 0.45, RS1 = 5.4, RT = 10.4;                          // boční rizality (s, vysunutí v t)
  const ET0 = -2.27, ET1 = 2.23, ES = 12.0;                        // východní rizalit
  const obd = (s0, s1, t0, t1) => [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];

  const okno = (A, B, u, r, w = 1.3) => K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [r], sklo: SKLO, ram: BILA, ramS: 0.17, pricle: BILA, parapet: true, od: 0.05 });
  // nadokenní římsa a reliéfní deska pod oknem patra (zeď A -> B, vnějšek vpravo)
  const ozdoby = (A, B, u, w = 1.3) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    const G = F.sub(A[0] + d[0] * u, A[1] + d[1] * u, Math.atan2(d[1], d[0]));
    K.box(G, -w / 2 - 0.3, w / 2 + 0.3, -0.3, 0.02, R1[1] + 0.25, R1[1] + 0.45, BILA);
    K.box(G, -w / 2 - 0.1, w / 2 + 0.1, -0.08, 0.02, R1[0] - 0.75, R1[0] - 0.2, RELIEF);
  };
  // okénko suterénu tam, kde terén pod zdí klesá (západ a jih na svahu)
  const suteren = (A, B, u) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    const g = K.vyskaF(F, A[0] + d[0] * u + d[1] * 0.8, A[1] + d[1] * u - d[0] * 0.8);
    if (g < -1.3) K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: 0.9, rady: [[Math.max(g + 0.3, -1.6), 0.5]], sklo: '#3a4049', ram: '#c4bdae', ramS: 0.12, parapet: false, sviti: 0.15 });
  };
  const osa = (A, B, u, w) => { okno(A, B, u, R0, w); okno(A, B, u, R1, w); ozdoby(A, B, u, w); suteren(A, B, u); };
  // hmota s rustikou v přízemí, kordonem a vlysem
  const hmota = (P) => {
    K.hranol(F, P, K.dno, SOK, SOKL, { vicko: false });
    K.hranol(F, P, SOK, EAVE, ZED, { vicko: false });
    K.rimsa(F, P, SOK - 0.1, 0.2, 0.1, BILA);
    K.rimsa(F, P, KOR, 0.4, 0.18, BILA);
    K.rimsa(F, P, 9.9, 0.15, 0.06, BILA);
    K.rimsa(F, P, EAVE - 0.55, 0.55, 0.55, BILA);
    const Q = K.ccw(P);
    for (let i = 0; i < Q.length; i++) K.pasy(F, Q[i], Q[(i + 1) % Q.length], SOK, KOR, 0.42, K.sv(ZED, 0.9));
  };
  // nárožní lizény (rustikované, bílé)
  const lizeny = (A, B, pos) => K.pilastry(F, A, B, pos, 0.75, 0.1, SOK, EAVE - 0.55, BILA);

  // ===== hlavní blok =====
  hmota(obd(S0, S1, T0, T1));
  // boční průčelí (jih a sever): 4 osy, rizalit, 1 osa (fotka 02)
  for (const jih of [true, false]) {
    const t = jih ? T0 : T1, A = jih ? [S0, t] : [S1, t], B = jih ? [S1, t] : [S0, t];
    const u = (s) => (jih ? s - S0 : S1 - s);
    for (const s of [-10.2, -7.3, -4.4, -1.5, 7.75]) osa(A, B, u(s));
    lizeny(A, B, [0.38, S1 - S0 - 0.38]);
  }
  // západní průčelí: 4 osy (odvozeno, fotku nemáme)
  {
    const A = [S0, T1], B = [S0, T0];
    for (const t of [5.7, 1.9, -1.9, -5.7]) osa(A, B, T1 - t);
    lizeny(A, B, [0.38, T1 - T0 - 0.38]);
  }
  // východní průčelí: po jedné ose vedle rizalitu (fotka 01)
  {
    const A = [S1, T0], B = [S1, T1];
    for (const t of [-5.2, 5.2]) osa(A, B, t - T0, 1.4);
    lizeny(A, B, [0.38, T1 - T0 - 0.38]);
  }
  K.valba(F, S0, S1, T0, T1, EAVE, 6.0, STR, { presah: 0.55 });

  // ===== rizality se štíty =====
  const stit = (A, B) => {
    K.stit(F, A, B, EAVE, 2.1, ZED, 'troj', { tl: 0.35, od: -0.05, lem: BILA });
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    K.profil(F, A, B, [[L / 2 - 1.1, EAVE + 0.35], [L / 2 + 1.1, EAVE + 0.35], [L / 2 + 0.6, EAVE + 1.1], [L / 2, EAVE + 1.3], [L / 2 - 0.6, EAVE + 1.1]], 0.12, RELIEF, { od: 0.3 });   // reliéf (kartuš s putti)
  };
  // jižní a severní rizalit: jedna široká osa
  for (const jih of [true, false]) {
    const t0 = jih ? -RT : T1 - 0.3, t1 = jih ? T0 + 0.3 : RT, to = jih ? -RT : RT;
    hmota(obd(RS0, RS1, t0, t1));
    const A = jih ? [RS0, to] : [RS1, to], B = jih ? [RS1, to] : [RS0, to], W = RS1 - RS0;
    osa(A, B, W / 2, 1.4);
    lizeny(A, B, [0.38, W - 0.38]);
    K.sedlo(F, RS0, RS1, jih ? -RT : 2, jih ? -2 : RT, EAVE, 2.1, STR, { osa: 't', presah: 0.3, stit: false });
    stit(A, B);
  }
  // východní rizalit: vchod, balkon, okno, štít
  {
    hmota(obd(S1 - 0.3, ES, ET0, ET1));
    const A = [ES, ET0], B = [ES, ET1], W = ET1 - ET0;
    K.dvere(F, A, B, W / 2, 1.7, 3.6, { h0: 0.2, oblouk: 'pul', barva: '#dedad0', ram: BILA, ramS: 0.3 });
    K.okna(F, A, B, { pozice: [W / 2], pocet: 1, sirka: 1.2, rady: [[3.0, 3.6]], oblouk: 'pul', sklo: '#2c333c', ram: null, parapet: false, od: 0.08, sviti: 0 });
    K.pilastry(F, A, B, [0.5, W - 0.5], 0.6, 0.35, 0.2, KOR, BILA);        // sloupky portiku
    okno(A, B, W / 2, R1, 1.4);
    K.box(F.sub(ES, 0), -0.1, 0.25, -0.9, 0.9, R1[1] + 0.25, R1[1] + 0.45, BILA);
    lizeny(A, B, [0.38, W - 0.38]);
    // balkon nad vchodem
    K.box(F, ES - 0.05, ES + 0.45, ET0 + 0.3, ET1 - 0.3, KOR + 0.3, KOR + 0.55, BILA);
    K.balustrada(F, [ES + 0.35, ET0 + 0.4], [ES + 0.35, ET1 - 0.4], KOR + 0.55, 0.85, BILA, { krok: 0.3 });
    K.schody(F.sub(ES, 0, 0), 1.0, 0, -1.2, 1.2, K.dno, 0.2, 2, '#8f8c86');
    K.sedlo(F, S1 - 4, ES, ET0, ET1, EAVE, 2.1, STR, { osa: 's', presah: 0.3, stit: false });
    stit(A, B);
  }

  // komíny (ortofoto, fotka 02)
  for (const [s, t] of [[-4.6, -1.2], [-0.2, 1.4], [3.4, -0.6]]) K.box(F.sub(s, t), -0.35, 0.35, -0.35, 0.35, EAVE + 3.5, EAVE + 6.6, '#c9bfa6', { top: '#3d3a36' });
}
