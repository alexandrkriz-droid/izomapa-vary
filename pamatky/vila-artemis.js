// Vila Artemis (Petra Velikého 853/8), Karlovy Vary – neorenesanční vila Konráda Eckla z roku 1875, lodžie s balkonem z roku 1909.
// Modelář: modelar-w. Italská vila: krémová omítka, rustikované přízemí na kamenném soklu, dvoupatrová křídla a vyšší třípatrový
// střední trakt (sever–jih) s nízkými valbami a hlubokými hnědými podbitími na konzolách. Na jihu před středním traktem lodžie
// se čtyřmi sloupy a balkonem s kuželkovou balustrádou, na západě přízemní půlkruhový prosklený arkýř, na východě terasa
// na sloupech nad vstupním schodištěm. Podle fotek z Commons (01, 02 jižní průčelí s lodžií, 03 jihovýchod, 04 východní nároží),
// ortofota (půdorys kříže, světlá plocha balkonu nad lodžií, terasa na východě mimo data) a laseru (medián 14,7 m, max 16,0 m).
// Nápis VILLA ARTEMIS na střeše vynechán (velký nápis). Rámec F: +s ≈ východ, +t ≈ sever (K.F otočený o 180°).
export default function (M, K) {
  const F = K.F.sub(0, 0, Math.PI);
  const ZED = '#ecdfb4', ZED2 = '#e4d6aa', BILA = '#f4eedc', SOKL = '#c2b79c', DREVO = '#7b4b34', STR = '#4f565e', STR2 = '#585f67';
  const SKLO = '#45515f', SKLO2 = '#323c48', ZULA = '#6f6d69';
  const SOK = 1.8, KR = 5.7, EW = 11.8, EC = 14.1;               // sokl (zvýšené přízemí), kordon nad přízemím, okap křídel, okap středu
  const R0 = [2.5, 4.8], R1 = [6.8, 9.1], R2 = [10.4, 12.2];
  const S0 = -6.46, S1 = 9.06, T0 = -6.65, T1 = 5.6;              // hlavní blok
  const C0 = -1.3, C1 = 3.95, CT0 = -7.25, CT1 = 8.9;             // střední trakt
  const L0 = -8.9;                                                // lodžie (jižní předsazená část)

  const okno = (A, B, u, r, o = {}) => K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: o.w ?? 1.2, rady: [r], sklo: o.sklo || SKLO, ram: BILA, ramS: 0.17, pricle: BILA, parapet: true, od: 0.05, oblouk: o.oblouk });
  // nadokenní římsa na zdi A -> B (vnějšek vpravo)
  const rimsicka = (A, B, u, h, w) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    const G = F.sub(A[0] + d[0] * u, A[1] + d[1] * u, Math.atan2(d[1], d[0]));
    K.box(G, -w / 2 - 0.25, w / 2 + 0.25, -0.25, 0.02, h, h + 0.2, BILA);
  };
  // konzoly pod podbitím podél zdi A -> B ve výšce h
  const konzoly = (A, B, h) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], a = Math.atan2(d[1], d[0]);
    const n = Math.max(2, Math.round(L / 0.9));
    for (let i = 0; i <= n; i++) { const u = 0.15 + (L - 0.3) * i / n; K.box(F.sub(A[0] + d[0] * u, A[1] + d[1] * u, a), -0.09, 0.09, -0.75, 0.02, h - 0.55, h - 0.05, DREVO); }
    K.box(F.sub((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, a), -L / 2 - 0.3, L / 2 + 0.3, -0.85, -0.02, h - 0.12, h, DREVO);   // podbití (čelo)
  };
  const obd = (s0, s1, t0, t1) => [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];

  // ===== 1) hlavní blok (křídla), dvě podlaží nad zvýšeným soklem =====
  const PB = obd(S0, S1, T0, T1);
  K.hranol(F, PB, K.dno, SOK, SOKL, { vicko: false });
  K.hranol(F, PB, SOK, EW, ZED, { vicko: false });
  K.rimsa(F, PB, SOK - 0.1, 0.2, 0.12, BILA);
  K.rimsa(F, PB, KR, 0.4, 0.22, BILA);
  K.rimsa(F, PB, 9.75, 0.2, 0.12, BILA);
  for (const [A, B] of [[[S0, T0], [S1, T0]], [[S1, T0], [S1, T1]], [[S1, T1], [S0, T1]], [[S0, T1], [S0, T0]]]) K.pasy(F, A, B, SOK, KR, 0.38, K.sv(ZED, 0.9));
  // jižní fasády křídel (po jedné ose, 1. patro s nadokenní římsou)
  {
    const A = [S0, T0], B = [S1, T0];
    for (const s of [(S0 + C0) / 2, (C1 + S1) / 2]) {
      const u = s - S0;
      okno(A, B, u, R0); okno(A, B, u, R1, { w: 1.3 }); rimsicka(A, B, u, R1[1] + 0.25, 1.3);
      K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: 1.6, rady: [[10.25, 11.0]], sklo: '#d9ccaa', ram: null, parapet: false, sviti: 0 });   // reliéfní deska ve vlysu
    }
    K.pilastry(F, A, B, [0.25, S1 - S0 - 0.25], 0.5, 0.08, SOK, EW - 0.3, BILA);
  }
  // západní fasáda (dva úseky kolem arkýře, okna nad sebou)
  {
    const A = [S0, T1], B = [S0, T0];
    for (const t of [3.7, -4.7]) { const u = T1 - t; okno(A, B, u, R0); okno(A, B, u, R1, { w: 1.3 }); rimsicka(A, B, u, R1[1] + 0.25, 1.3); }
    K.okna(F, A, B, { pozice: [T1 + 0.5], pocet: 1, sirka: 1.6, rady: [[10.25, 11.0]], sklo: '#d9ccaa', ram: null, parapet: false, sviti: 0 });
    K.pilastry(F, A, B, [0.25, T1 - T0 - 0.25], 0.5, 0.08, SOK, EW - 0.3, BILA);
  }
  // východní a severní fasáda (odvrácené, jednodušeji)
  for (const [A, B] of [[[S1, T0], [S1, T1]], [[S1, T1], [C1, T1]], [[C0, T1], [S0, T1]]]) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    K.okna(F, A, B, { rady: [R0, R1], rozestup: 3.0, sirka: 1.15, okraj: 1.0, pocet: L > 8 ? 3 : 1, sklo: SKLO, ram: BILA, ramS: 0.14, parapet: true });
  }
  K.valba(F, S0, S1, T0, T1, EW, 1.8, STR, { presah: 0.9, tasky: false });
  for (const [A, B] of [[[S0, T0], [S1, T0]], [[S1, T0], [S1, T1]], [[S1, T1], [S0, T1]], [[S0, T1], [S0, T0]]]) konzoly(A, B, EW);

  // ===== 2) střední trakt, tři podlaží (sever–jih) =====
  {
    const PC = obd(C0, C1, CT0, CT1);
    K.hranol(F, PC, K.dno, SOK, SOKL, { vicko: false });
    K.hranol(F, PC, SOK, EC, ZED2, { vicko: false });
    K.rimsa(F, PC, KR, 0.4, 0.22, BILA);
    K.rimsa(F, PC, 9.75, 0.25, 0.14, BILA);
    K.rimsa(F, PC, EC - 1.1, 0.2, 0.1, BILA);
    const J = [[C0, CT0], [C1, CT0]], W = C1 - C0;
    K.pilastry(F, ...J, [0.25, W - 0.25], 0.5, 0.1, SOK, EC - 0.3, BILA);
    // za lodžií: tři okna v přízemí, tři vysoká okna (balkonové dveře) v 1. patře s pilastry, tři menší s francouzskými zábradlími ve 2. patře
    for (const u of [1.0, W / 2, W - 1.0]) {
      okno(...J, u, R0, { w: 1.05, sklo: SKLO2 });
      okno(...J, u, [R1[0] - 0.9, R1[1]], { w: 1.1 });
      okno(...J, u, R2, { w: 1.0 });
      const G = F.sub(C0 + u, CT0, 0); K.balustrada(G, [-0.55, -0.15], [0.55, -0.15], R2[0], 0.75, '#3a3c3e', { krok: 0.3, sokl: false });
    }
    K.pilastry(F, ...J, [W / 2 - 1.25, W / 2 + 1.25], 0.3, 0.08, KR + 0.4, 9.75, BILA);
    // boky a sever středního traktu nad křídly: okna 2. patra
    for (const [A, B] of [[[C1, CT0], [C1, CT1]], [[C0, CT1], [C0, CT0]]]) K.okna(F, A, B, { rady: [R2], rozestup: 3.2, sirka: 1.0, okraj: 1.5, sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
    K.okna(F, [C1, CT1], [C0, CT1], { rady: [R0, R1, R2], pocet: 2, sirka: 1.1, okraj: 1.2, sklo: SKLO, ram: BILA, ramS: 0.14 });
    K.valba(F, C0, C1, CT0, CT1, EC, 1.75, STR2, { presah: 0.9, tasky: false });
    for (const [A, B] of [[[C0, CT0], [C1, CT0]], [[C1, CT0], [C1, CT1]], [[C1, CT1], [C0, CT1]], [[C0, CT1], [C0, CT0]]]) konzoly(A, B, EC);
  }

  // ===== 3) jižní lodžie se čtyřmi sloupy a balkonem =====
  {
    const HB = KR + 0.1;                                          // podlaha balkonu
    K.box(F, C0, C1, L0, CT0, K.dno, SOK, SOKL, { top: '#cdc4ae' });                  // podezdívka lodžie
    K.box(F, C0 - 0.1, C1 + 0.1, L0 - 0.1, CT0, HB - 0.45, HB, BILA, { top: '#d8cfb8' });   // deska balkonu (kladí)
    K.sloupy(F, [C0 + 0.35, L0 + 0.35], [C1 - 0.35, L0 + 0.35], 4, SOK, HB - 0.45, 0.2, BILA);
    K.sloupy(F, [C0 + 0.35, CT0 - 0.4], [C0 + 0.35, L0 + 1.2], 2, SOK, HB - 0.45, 0.2, BILA);
    K.sloupy(F, [C1 - 0.35, CT0 - 0.4], [C1 - 0.35, L0 + 1.2], 2, SOK, HB - 0.45, 0.2, BILA);
    K.balustrada(F, [C0 + 0.05, L0 + 0.12], [C1 - 0.05, L0 + 0.12], HB, 0.95, BILA, { krok: 0.32 });
    K.balustrada(F, [C0 + 0.12, CT0], [C0 + 0.12, L0 + 0.12], HB, 0.95, BILA, { krok: 0.32 });
    K.balustrada(F, [C1 - 0.12, L0 + 0.12], [C1 - 0.12, CT0], HB, 0.95, BILA, { krok: 0.32 });
    // terasa s kamennou opěrnou zdí a schodištěm k zahradě (fotka 01)
    K.box(F, S0 - 0.2, S1 - 0.5, L0 - 2.2, T0, K.dno, SOK - 0.3, ZULA, { top: '#c9c0aa' });
    K.schody(F.sub(-3.6, L0 - 2.2, Math.PI / 2), -2.6, 0, -0.8, 0.8, K.dno, SOK - 0.3, 8, '#8f8c86');
    K.box(F, C0, C1, L0 - 2.2, L0, K.dno, SOK - 0.3, ZULA, { top: '#c9c0aa' });
  }

  // ===== 4) západní půlkruhový prosklený arkýř (přízemí) =====
  {
    const cs = S0, ct = -0.5, r = 2.45, n = 10;
    const A = Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI / 2 + i / n * Math.PI; return [cs + Math.cos(a) * r, ct + Math.sin(a) * r]; });
    K.hranol(F, A, K.dno, SOK, SOKL, { vicko: false });
    K.hranol(F, A, SOK, KR + 0.4, ZED, { vicko: false });
    for (let i = 0; i < n; i++) K.okna(F, A[i], A[i + 1], { pocet: 1, sirka: 0.55, okraj: 0.05, rady: [[SOK + 0.4, KR - 0.4]], sklo: SKLO2, ram: BILA, ramS: 0.06, parapet: false, od: 0.03 });
    K.rimsa(F, A, KR, 0.4, 0.25, BILA);
    K.deska(F, A, KR + 0.4, '#d8cfb8');
    for (let i = 0; i < n; i++) K.balustrada(F, A[i], A[i + 1], KR + 0.4, 0.85, BILA, { krok: 0.35, sokl: false });
  }

  // ===== 5) východní terasa na sloupech nad vstupním schodištěm (mimo data, ortofoto + fotky 01, 03) =====
  {
    const e0 = S1, e1 = S1 + 2.2, t0 = -5.0, t1 = 3.6, HB = KR + 0.1;
    K.box(F, e0, e1, t0, t1, HB - 0.4, HB, BILA, { top: '#d8cfb8' });
    K.sloupy(F, [e1 - 0.3, t0 + 0.3], [e1 - 0.3, t1 - 0.3], 4, 0, HB - 0.4, 0.2, BILA);
    K.balustrada(F, [e1 - 0.1, t0 + 0.1], [e1 - 0.1, t1 - 0.1], HB, 0.95, BILA, { krok: 0.32 });
    K.balustrada(F, [e0, t0 + 0.1], [e1 - 0.1, t0 + 0.1], HB, 0.95, BILA, { krok: 0.32 });
    K.balustrada(F, [e1 - 0.1, t1 - 0.1], [e0, t1 - 0.1], HB, 0.95, BILA, { krok: 0.32 });
    K.schody(F.sub(e0 + 1.0, t0, -Math.PI / 2), -3.0, 0, -0.75, 0.75, K.dno, SOK, 9, '#8f8c86');
    K.dvere(F, [S1, T0], [S1, T1], -1.0 - T0, 1.5, 4.6, { h0: SOK, oblouk: 'seg', barva: '#3a2e24', ram: BILA, ramS: 0.25 });
  }

  // komíny
  for (const [s, t] of [[-4.0, 2.5], [6.5, -3.0], [1.3, 4.0]]) K.box(F.sub(s, t), -0.35, 0.35, -0.35, 0.35, s > C0 && s < C1 ? EC + 0.6 : EW + 0.6, s > C0 && s < C1 ? EC + 2.6 : EW + 2.4, ZED2, { top: '#3d3a36' });
}
