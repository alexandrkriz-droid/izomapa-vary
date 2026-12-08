// Vila Hess (Křižíkova 1334), secesní vila. Modelář: modelar-p.
// Světle šedobílá hladká omítka s tenkými kordony, kamenný sokl, červená plechová mansarda. Uliční (jižní) průčelí:
// v JZ nároží polygonální věž (3 podlaží, nad okapem užší nástavec s oknem v každé stěně a zvonovou střechou s makovicí),
// mezi věží a středním rizalitem lodžie s balkony, střední rizalit s oblým balkonem v podkroví a volutovým štítem
// s volským okem, vpravo osa s trojdílnými okny a velkým vikýřem v mansardě. Na Z straně vyšší schodišťová věž
// s nízkou valbou a vchodem pod stříškou. Podle fotek z Commons 01–06 (Zorka Sojka; 05 uliční průčelí zpředu,
// 02 a 04 od JZ se schodišťovou věží, 01, 03, 06 detaily) a laseru (střecha medián 15 m, p90 16,6 m, max 17,6 m).
// Severní a východní strana bez fotek, dopočteny ve stejném stylu. Rámec G = K.F: +s = V, −s = Z, +t = S, −t = J (ulice).
export default function (M, K) {
  const G = K.F;
  const ZED = '#e3e1d9', DET = '#eeede7', LINKA = '#c9c4b8', SOKL = '#8b8378', RED = '#984a43', RED2 = '#8a433d';
  const SKLO = '#3c4652', RAM = '#f6f5f1';
  const S0 = -5.9, S1 = 7.5, T0 = -6.0, T1 = 6.6;                 // hlavní hmota
  const SOK = 1.0, E = 11.6, VM = 3.6;                              // sokl, okap, výška mansardy
  const R0 = [1.4, 3.2], R1 = [4.8, 6.6], R2 = [8.2, 10.0], RM = [E + 0.6, E + 2.3];
  const RADY = [R0, R1, R2];
  const okno = (F, A, B, poz, rady, o = {}) => K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: 1.0, rady, sklo: SKLO, ram: DET, ramS: 0.1, pricle: RAM, parapet: true, od: 0.04, ...o });
  const kordony = (F, P) => { for (const h of [SOK, 4.15, 7.55]) K.rimsa(F, P, h, 0.12, 0.06, LINKA); };

  // ===== 1) hlavní hmota =====
  const PM = [[S0, T0], [S1, T0], [S1, T1], [S0, T1]];
  K.hranol(G, PM, K.dno, SOK, SOKL, { vicko: false });
  K.hranol(G, PM, SOK, E, ZED, { vicko: false });
  kordony(G, PM);
  K.rimsa(G, PM, E - 0.4, 0.4, 0.45, DET);
  // jižní průčelí (ulice, fotka 05): osy – u věže lodžie, rizalit, vpravo trojdílná okna
  const RS0 = -2.6, RS1 = 2.1;                                      // střední rizalit
  const J = [[S0, T0], [S1, T0]];
  okno(G, ...J, [S1 - 2.4 - S0], RADY, { sirka: 2.0, pricle: RAM });
    // východ (bez fotek): osy po ~3 m, u jižního nároží balkony (fotka 05 vpravo)
  okno(G, [S1, T0], [S1, T1], [2.0, 5.2, 8.4, 11.2], RADY, { sirka: 1.1 });
  // sever (bez fotek, svah): okna v horních podlažích
  okno(G, [S1, T1], [S0, T1], [1.8, 4.6, 7.4, 10.2, 12.4], [R1, R2], { sirka: 1.1 });
  okno(G, [S1, T1], [S0, T1], [2.2, 6.0, 10.0], [[2.4, 3.2]], { sirka: 1.0 });
  // západ mezi věží a schodišťovou věží a za ní
  okno(G, [S0, T1], [S0, T0], [1.8], [R0, R1, R2], { sirka: 1.0 });
  okno(G, [S0, T1], [S0, T0], [8.0], [R1, R2], { sirka: 1.0 });
  // balkony na V straně u J nároží
  for (const h of [R1[0] - 0.1, R2[0] - 0.1]) {
    const H = G.sub(S1, T0 + 1.5, -Math.PI / 2);
    K.box(H, -1.0, 1.0, -0.9, 0, h - 0.25, h, DET);
    K.box(H, -1.0, 1.0, -0.9, -0.75, h, h + 0.95, DET);
  }

  // ===== 2) střední rizalit: oblý balkon v podkroví, volutový štít s volským okem =====
  {
    const t0 = T0 - 0.3, A = [RS0, t0], B = [RS1, t0], RP = [[RS0, t0], [RS1, t0], [RS1, T0 + 0.5], [RS0, T0 + 0.5]];
    K.hranol(G, RP, K.dno, SOK, SOKL, { vicko: false });
    K.hranol(G, RP, SOK, E + 1.3, ZED, { vicko: false });
    kordony(G, RP);
    const u = (RS1 - RS0) / 2;
    okno(G, A, B, [u], RADY, { sirka: 1.8 });
    okno(G, A, B, [u], [[E + 0.5, E + 1.15]], { sirka: 1.6, parapet: false });
    // štukové zrcadlo mezi okny 1. a 2. patra
    K.box(G.sub(RS0 + u, t0), -0.75, 0.75, -0.05, 0, R1[1] + 0.3, R2[0] - 0.3, DET);
    // konzoly pod rizalitem (nad přízemím, fotka 05)
    for (const s of [RS0 + 0.3, RS1 - 0.3]) K.box(G.sub(s, t0), -0.2, 0.2, -0.45, 0, 3.4, 4.2, DET);
    // oblý balkon nad 2. patrem
    const G2 = G.sub(RS0 + u, t0, 0), pr = [];
    for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8; pr.push([Math.cos(a) * 1.35, -Math.sin(a) * 0.55]); }
    K.hranol(G2, [...pr.map(([x, y]) => [x, y]), [-1.35, 0.05], [1.35, 0.05]].reverse(), E - 0.25, E + 0.75, DET);
    // štít
    K.rimsa(G, RP, E + 1.3, 0.2, 0.15, DET);
    K.stit(G, A, B, E + 1.5, 2.4, ZED, 'vlna', { tl: 0.45, od: -0.45, lem: DET });
    const G3 = G.sub(RS0 + u, t0, 0);
    K.okna(G3, [-0.4, 0], [0.4, 0], { pocet: 1, sirka: 0.45, rady: [[E + 2.3, E + 2.7]], oblouk: 'pul', sklo: SKLO, ram: DET, ramS: 0.1, parapet: false });
  }

  // ===== 3) lodžie mezi věží a rizalitem: balkony (fotka 05) =====
  for (const h of [R1[0] - 0.15, R2[0] - 0.15]) {
    K.box(G, -3.6, RS0, T0 - 0.8, T0, h - 0.3, h, DET);
    K.box(G, -3.6, RS0, T0 - 0.8, T0 - 0.55, h, h + 0.95, DET);              // plná poprsnice
  }

  // ===== 4) polygonální věž v JZ nároží =====
  {
    const cs = -5.0, ct = -4.9, r = 1.82, n = 8, rot = Math.PI / 8, VE = E - 0.5;
    const PV = Array.from({ length: n }, (_, i) => [cs + r * Math.cos(rot + i * 2 * Math.PI / n), ct + r * Math.sin(rot + i * 2 * Math.PI / n)]);
    K.hranol(G, PV, K.dno, SOK, SOKL, { vicko: false });
    K.hranol(G, PV, SOK, VE, ZED, { vicko: false });
    kordony(G, PV);
    for (const e of K.hrany(G, PV)) {
      const mx = (e.A[0] + e.B[0]) / 2, my = (e.A[1] + e.B[1]) / 2;
      if (mx > cs + 0.6 && my > ct + 0.6) continue;                // stěny uvnitř hlavní hmoty
      okno(G, e.A, e.B, [e.L / 2], RADY, { sirka: 0.62 });
    }
    // červená plechová sukně nad okapem věže
    K.jehlan(G, cs, ct, r + 0.45, r * 0.72, VE - 0.05, VE + 0.75, n, RED, { rot });
    // užší nástavec s okny
    const r2 = r * 0.72, H0 = VE + 0.75, H1 = H0 + 2.6;
    const PV2 = Array.from({ length: n }, (_, i) => [cs + r2 * Math.cos(rot + i * 2 * Math.PI / n), ct + r2 * Math.sin(rot + i * 2 * Math.PI / n)]);
    K.hranol(G, PV2, H0, H1, ZED, { vicko: false });
    K.rimsa(G, PV2, H1 - 0.3, 0.3, 0.2, DET);
    for (const e of K.hrany(G, PV2)) okno(G, e.A, e.B, [e.L / 2], [[H0 + 0.5, H0 + 1.9]], { sirka: 0.5, parapet: false });
    // zvonová střecha s makovicí
    K.rotace(G, cs, ct, H1, [[r2 + 0.3, 0], [r2 + 0.2, 0.25], [r2 * 0.85, 0.75], [r2 * 0.55, 1.25], [r2 * 0.3, 1.55], [0.05, 1.7]], n, RED, { rot });
    K.koule(G, cs, ct, H1 + 1.65, 0.12, '#5b5d60');
    K.box(G.sub(cs, ct), -0.03, 0.03, -0.03, 0.03, H1 + 1.85, H1 + 2.5, '#5b5d60');
  }

  // ===== 5) schodišťová věž na Z (vyšší, nízká valba, vchod pod stříškou) =====
  {
    const s0 = -7.5, t0 = -0.45, t1 = 3.09, HE = E + 2.4;
    const PS = [[s0, t0], [S0 + 0.3, t0], [S0 + 0.3, t1], [s0, t1]];
    K.hranol(G, PS, K.dno, SOK, SOKL, { vicko: false });
    K.hranol(G, PS, SOK, HE, ZED, { vicko: false });
    kordony(G, PS);
    K.rimsa(G, PS, HE - 0.35, 0.35, 0.4, DET);
    // okna v mezipatrech na J a Z
    okno(G, [s0, t0], [S0, t0], [0.8], [[3.0, 4.4], [6.4, 7.8], [9.8, 11.2], [12.0, 13.3]], { sirka: 0.7 });
    okno(G, [s0, t1], [s0, t0], [1.0, 2.6], [[3.0, 4.4], [6.4, 7.8], [9.8, 11.2], [12.0, 13.3]], { sirka: 0.75 });
    K.valba(G, s0, S0 + 0.6, t0, t1, HE, 1.1, RED, { presah: 0.45 });
    // vchod na J straně schodišťové věže pod stříškou
    K.dvere(G, [s0, t0], [S0, t0], 0.8, 1.0, 2.4, { h0: 0.1, ram: DET, ramS: 0.12, barva: '#5a4330' });
    K.sedlo(G.sub(-6.7, t0 - 0.6, 0), -1.0, 1.0, -0.6, 0.6, 2.8, 0.4, RED, { osa: 't', presah: 0.1, stit: DET });
  }

  // ===== 6) mansarda s vikýři =====
  K.mansarda(G, S0, S1, T0, T1, E, VM, 1.25, 0.9, RED, { presah: 0.4, horni: RED2 });
  // velký vikýř vpravo na J (fotka 05) a vikýře na ostatních stranách
  const vik = (s, t, a, w) => {
    const H = G.sub(s, t, a);
    K.box(H, -w / 2, w / 2, -1.5, 0, E, E + 2.7, DET);
    K.okna(H, [w / 2, 0], [-w / 2, 0], { pocet: 1, sirka: w - 0.7, rady: [[E + 0.7, E + 2.3]], sklo: SKLO, ram: RAM, ramS: 0.08, pricle: RAM, parapet: false });
    K.box(H, -w / 2 - 0.15, w / 2 + 0.15, -1.6, 0.15, E + 2.7, E + 2.95, RED2);
  };
  vik(S1 - 2.4, T0 + 0.1, Math.PI, 2.7);
  vik(S1 - 0.1, -1.0, -Math.PI / 2, 2.2); vik(S1 - 0.1, 3.4, -Math.PI / 2, 2.2);
  vik(-1.0, T1 - 0.1, 0, 2.2); vik(3.6, T1 - 0.1, 0, 2.2);
  vik(S0 + 0.1, 5.0, Math.PI / 2, 1.8);
  // komíny
  for (const [s, t] of [[0.6, 1.5], [4.4, 3.2]]) K.box(G.sub(s, t), -0.4, 0.4, -0.35, 0.35, E + VM - 0.5, E + VM + 2.1, DET, { top: '#55524e' });
}
