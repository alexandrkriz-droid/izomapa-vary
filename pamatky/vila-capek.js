// Vila Čapek (Křižíkova 1336), secesně-historizující vila s lomenou břidlicovou střechou. Modelář: modelar-p.
// Krémová omítka, bílé šambrány a kordonové římsy, kamenný sokl suterénu; suterén + 3 podlaží, lomená valbová střecha
// z kosočtverečné šedé krytiny (spodní strmá část s vikýři se stříškami, nahoře volská oka), dva vysoké bílé komíny.
// Na S (ulice) pravá část s lodžiemi a balkony, na SV nároží sloupový portik s terasou a schodištěm do zahrady (V),
// na V straně trojboký arkýř s balkonem. Podle fotek z Commons 01–06 (Zorka Sojka; 01, 05 severní průčelí z ulice,
// 02 severní strana od zahrady, 03, 04, 06 východní strana se schodištěm). Fotky 07–09 ukazují sousední Mánes, ne Čapka.
// Laser má nad vilou jen 10 bodů (díra v DMP 1G), data top−base 9,2 m jsou málo: výšky z fotek (3 podlaží po ~3,3 m
// nad suterénem, okap ~11,8 m, hřeben ~17,6 m, jako sousední vily Hess a Mimosa). Jižní a západní strana (pohled mapy)
// bez fotek: arkýře a rizalit podle půdorysu z dat, okna ve stylu severní a východní fasády.
// Rámec G = K.F pootočený na osu domu: +s = V, −s = Z, +t = S, −t = J.
export default function (M, K) {
  const G = K.F.sub(0, 0, 1.571);
  const ZED = '#ece2c4', DET = '#f4f1e7', SOKL = '#8f7f6c', SOKL2 = '#d3c9b0', BRID = '#59606a', BRID2 = '#646b74';
  const SKLO = '#3d4854', RAM = '#f7f5ef', KOV = '#2e3033';
  const SOK = 1.5, K1 = 5.0, K2 = 8.4, E = 11.8;                     // sokl, kordony, hlavní římsa (vršek)
  const R1 = [2.2, 4.3], R2 = [5.7, 7.8], R3 = [9.0, 11.0], RS = [0.45, 1.15];
  const RADY = [R1, R2, R3];

  // půdorys podle dat (zjednodušený na pravé úhly): JZ rizalit, dva arkýře na J, arkýř na V, zkosené SV nároží
  const P = [
    [-5.95, 8.36], [-5.95, -1.32], [-6.94, -1.32], [-6.94, -7.46],
    [-6.2, -8.35], [-2.95, -8.35], [-2.21, -7.5], [1.56, -7.5], [2.3, -8.35], [5.55, -8.35], [6.25, -7.45],
    [6.2, -1.32], [6.95, -0.6], [6.95, 1.7], [6.2, 2.41], [5.95, 2.41], [5.95, 7.35], [4.9, 8.35],
  ];
  const okno = (A, B, poz, rady, o = {}) => K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka: 1.15, rady, sklo: SKLO, ram: DET, ramS: 0.17, pricle: RAM, parapet: true, od: 0.05, ...o });

  // ===== 1) hmota, sokl, římsy =====
  K.hranol(G, P, K.dno, SOK, SOKL, { vicko: false });
  K.hranol(G, P, SOK, E, ZED, { vicko: false });
  K.rimsa(G, P, SOK - 0.12, 0.14, 0.08, DET);
  K.rimsa(G, P, K1, 0.22, 0.1, DET);
  K.rimsa(G, P, K2, 0.22, 0.1, DET);
  K.rimsa(G, P, E - 0.55, 0.55, 0.5, DET);
  K.deska(G, P, E, BRID, { buf: 'R' });                               // víko pod střechou (arkýře a rizalit)

  // ===== 2) okna po hranách =====
  for (const e of K.hrany(G, P)) {
    if (e.L < 0.9) continue;
    const sv = e.sv;
    // suterénní okénka v soklu (mřížované)
    if (e.L > 2.5) {
      const n = Math.max(1, Math.round(e.L / 3.2)), poz = Array.from({ length: n }, (_, i) => e.L / n * (i + 0.5));
      K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.9, rady: [RS], sklo: SKLO, ram: SOKL2, ramS: 0.12, parapet: false, od: 0.04 });
    }
    if (e.L < 1.6) { okno(e.A, e.B, [e.L / 2], RADY, { sirka: 0.7 }); continue; }   // šikmé boky arkýřů: úzká okna
    if (sv === 'S' && e.L > 10) {                                    // severní průčelí (fotka 01): 2 osy, schodišťová osa, lodžie, osa
      okno(e.A, e.B, [1.0, 2.6], RADY);
      okno(e.A, e.B, [4.0], [[4.9, 6.5], [8.3, 9.9]], { sirka: 1.0 });   // schodiště v mezipatrech
      okno(e.A, e.B, [5.6], RADY, { sirka: 0.8 });
      okno(e.A, e.B, [7.3, 8.3], RADY, { sirka: 0.9, ramS: 0.12 });                   // sdružená okna lodžie
      okno(e.A, e.B, [10.2], RADY);
      continue;
    }
    const n = Math.max(1, Math.round((e.L - 0.8) / 2.7)), poz = Array.from({ length: n }, (_, i) => 0.4 + (e.L - 0.8) / n * (i + 0.5));
    okno(e.A, e.B, poz, RADY, { sirka: e.L < 4 ? 1.0 : 1.15 });
  }

  // ===== 3) balkony a lodžie =====
  const balkon = (s, t, a, w, h, hl) => {
    const H = G.sub(s, t, a);
    K.box(H, -w / 2, w / 2, -hl, 0, h - 0.3, h, DET);
    for (const k of [-w / 2 + 0.3, w / 2 - 0.3]) K.box(H, k - 0.12, k + 0.12, -hl + 0.2, 0, h - 0.85, h - 0.3, DET);   // konzoly
    K.box(H, -w / 2, w / 2, -hl, -hl + 0.2, h, h + 0.95, DET);                             // plná poprsnice se zrcadly
    for (const k of [-w / 2, w / 2 - 0.2]) K.box(H, k, k + 0.2, -hl, 0, h, h + 0.95, DET);
  };
  // jih: mezi arkýři balkony ve 2. a 3. podlaží, na arkýřích balkon nad 2. podlažím (styl V arkýře, fotka 04)
  balkon(-0.33, -7.5, Math.PI, 3.0, R2[0] - 0.1, 0.9);
  balkon(-0.33, -7.5, Math.PI, 2.6, R3[0] - 0.1, 0.7);
  // sever: lodžie s balkony (fotka 01 vpravo) – desky před sdruženými okny
  balkon(-2.9, 8.36, 0, 2.6, R2[0] - 0.1, 0.6);
  balkon(-2.9, 8.36, 0, 2.6, R3[0] - 0.1, 0.6);
  // východní arkýř: balkon na konzolách nad 1. podlažím (fotka 04)
  K.box(G, 6.2, 7.25, -0.9, 2.0, K1 - 0.1, K1 + 0.25, DET);

  // ===== 4) portik na SV nároží: dva sloupy, terasa s kruhovou balustrádou, schodiště k J podél V fasády =====
  {
    const s0 = 5.95, s1 = 8.3, t0 = 4.4, t1 = 8.4, hp = R1[0] - 0.2;
    K.box(G, s0, s1, t0, t1, K.dno, hp, SOKL);                        // kamenná podnož
    K.box(G, s0, s1 + 0.1, t0, t1 + 0.1, hp - 0.15, hp, DET);
    K.valec(G, s1 - 0.35, t1 - 0.35, 0.22, hp, K1 - 0.3, 8, '#8f8d88');   // žulové sloupy
    K.valec(G, s1 - 0.35, t0 + 0.5, 0.22, hp, K1 - 0.3, 8, '#8f8d88');
    K.box(G, s0, s1 + 0.15, t0 - 0.1, t1 + 0.15, K1 - 0.3, K1 + 0.25, DET);   // kladí = podlaha terasy
    for (const [A, B] of [[[s1 + 0.1, t0], [s1 + 0.1, t1 + 0.1]], [[s0 + 0.1, t1 + 0.1], [s1 + 0.1, t1 + 0.1]]]) {
      const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]), H = G.sub(A[0], A[1], ang);
      K.box(H, 0, L, -0.12, 0.12, K1 + 0.25, K1 + 0.4, DET);
      K.box(H, 0, L, -0.12, 0.12, K1 + 1.1, K1 + 1.25, DET);
      for (let u = 0.35; u < L - 0.2; u += 0.55) K.box(H, u - 0.2, u + 0.2, -0.08, 0.08, K1 + 0.4, K1 + 1.1, DET);
    }
    K.dvere(G, [5.95, 7.35], [4.9, 8.35], 0.72, 1.0, R1[1] + 0.3, { h0: hp, ram: DET, ramS: 0.15 });
    K.schody(G.sub(s0 + 1.1, t0, -Math.PI / 2), 0, 3.6, -1.0, 1.0, 0, hp, 9, '#bdb5a3');   // schodiště dolů k J
    K.box(G, s1 - 0.25, s1 + 0.05, t0 - 3.6, t0, 0, hp + 0.9, DET);    // zídka zábradlí
  }

  // ===== 5) vstup na S ze dvora: dveře s trojúhelníkovým frontonem (fotka 01) =====
  {
    const A = [4.9, 8.36], B = [-5.95, 8.36];
    K.dvere(G, A, B, 4.0, 1.2, 3.7, { h0: SOK - 0.2, ram: DET, ramS: 0.2, barva: '#4d3a2e' });
    K.stit(G, [1.8, 8.36], [0.0, 8.36], 3.95, 0.6, DET, 'troj', { tl: 0.2, od: 0 });
  }

  // ===== 6) lomená valbová střecha =====
  const S0 = -5.95, S1 = 6.2, T0 = -7.5, T1 = 8.36, V1 = 3.0, KK = 1.3, V2 = 2.8;
  K.mansarda(G, S0, S1, T0, T1, E, V1, KK, V2, BRID, { presah: 0.35, horni: BRID2 });
  // nízké valbičky nad JZ rizalitem a arkýři (navazují na spodní strmou část)
  K.sedlo(G, -6.94, -5.0, -7.5, -1.32, E, 1.6, BRID, { osa: 's', valba: [0.9, 0], presah: 0.3 });
  K.sedlo(G, -6.6, -2.55, -8.35, -6.6, E, 1.4, BRID, { osa: 's', valba: [0.85, 0.85], presah: 0.3 });
  K.sedlo(G, 1.9, 5.9, -8.35, -6.6, E, 1.4, BRID, { osa: 's', valba: [0.85, 0.85], presah: 0.3 });
  K.sedlo(G, 5.6, 6.95, -0.6, 1.7, E, 1.2, BRID, { osa: 't', valba: [0, 0], presah: 0.25, stit: false });

  // vikýře spodní části: tmavé boky, bílá sdružená okna, stříška valbou (fotka 01)
  const vik = (s, t, a, w = 1.5) => {
    const H = G.sub(s, t, a);
    K.box(H, -w / 2, w / 2, -1.7, 0, E + 0.2, E + 2.4, '#4f555c');
    K.okna(H, [w / 2, 0.02], [-w / 2, 0.02], { pocet: 1, sirka: w * 0.62, rady: [[E + 0.55, E + 2.05]], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false, pricle: RAM });
    K.sedlo(H, -w / 2 - 0.15, w / 2 + 0.15, -1.9, 0.25, E + 2.4, 0.75, BRID, { osa: 't', presah: 0.1, valba: [0.6, 0.6], tasky: false });
  };
  for (const s of [-4.0, 0.0, 4.0]) vik(s, T0 + 0.15, Math.PI);          // jih
  for (const s of [-3.6, -0.3, 3.3]) vik(s, T1 - 0.15, 0);               // sever
  for (const t of [-4.4, 0.6, 4.6]) vik(S0 + 0.15, t, Math.PI / 2);      // západ
  for (const t of [-4.6, 4.6]) vik(S1 - 0.15, t, -Math.PI / 2);          // východ
  // volská oka v horní části
  const oko = (s, t, a) => {
    const H = G.sub(s, t, a), z = E + V1 + 0.1, r = 0.55, pr = [];
    for (let i = 0; i <= 8; i++) { const q = Math.PI * i / 8; pr.push([r + Math.cos(Math.PI - q) * r, z + Math.sin(q) * r * 0.95]); }
    K.profil(H, [r, 0], [-r, 0], pr.map(([u, h]) => [u, h]), 1.0, BRID2, { od: -1.0 });
    const sk = pr.map(([u, h]) => [u * 0.7 + r * 0.3, z + (h - z) * 0.7 + 0.05]);
    K.profil(H, [r, 0.03], [-r, 0.03], sk, 0.02, SKLO, { od: 0.01, bok: SKLO });
  };
  oko(0.2, T0 + KK + 0.05, Math.PI); oko(-1.2, T1 - KK - 0.05, 0); oko(2.2, T1 - KK - 0.05, 0);
  oko(S0 + KK + 0.05, -1.6, Math.PI / 2); oko(S0 + KK + 0.05, 2.6, Math.PI / 2); oko(S1 - KK - 0.05, 0.0, -Math.PI / 2);
  // komíny (bílé, vysoké, fotka 01)
  for (const [s, t] of [[-3.2, 3.6], [2.4, 3.2]]) {
    K.box(G.sub(s, t), -0.45, 0.45, -0.38, 0.38, E + 3.5, E + 7.4, DET, { top: '#5b5955' });
    K.box(G.sub(s, t), -0.55, 0.55, -0.48, 0.48, E + 7.0, E + 7.3, DET);
  }
  void KOV;
}
