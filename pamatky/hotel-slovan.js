// Hotel Slovan (Sadová 850), novorenesanční nárožní dům ze 2. pol. 19. st. Modelář: modelar-s.
// Krémová omítka se světlými šambránami; zkosené SV nároží s nárožním rizalitem (balkony s balustrádou v 1. a 2. patře,
// vstup se schody, nad hlavní římsou atika s obloukovým štítkem). Rustikované přízemí s půlkruhovými okny, 1. a 2. patro
// obdélná okna, 3. patro půlkruhová okna, nad hlavní římsou: k Sadové (sever) břidlicová mansarda s vikýři, k východu
// (k parkovišti) atikové patro s malými okny a nízkou hnědou střechou s komíny. Uvnitř bloku plochá střecha (ortofoto).
// Podle fotek z Commons 01 (2007, od SV) a 06 (2021, z ulice od SV; 02–05 dům jen v dálce), ortofota ČÚZK a laseru
// (medián 22,2 m, p90 23,6 m, max 23,8 m: plochá střecha ~23 m, římsa odhadnutá z fotek ~18,2 m). Nápis na nároží vynechán.
// Dvorní strany (J a Z, k divákovi mapy) bez fotek: hladká omítka a okna v rytmu pater, ve stylu uličních fasád zjednodušeně.
// Rámec: K.svet (s = východ, t = sever), světové souřadnice z jsonu přes posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const S = K.svet, D = K.dno;
  const ZED = '#e8dac2', DET = '#f2ebdb', DVUR = '#ddd2bd', SOKL = '#a39985', BRID = '#4f565f', HNEDA = '#6e5a4f';
  const PLOCHA = '#9e9a92', SKLO = '#3c4652', RAM = '#f4efe4', CIHLA = '#94563f', STIT = '#d9ccb4';
  const E = 18.2, EA = 21.6, TOP = 23.0, MK = 1.1, MH = 22.3;          // hlavní římsa, atika, plochá střecha, mansarda

  // ---------- půdorys (z dat, zjednodušený) ----------
  const Kk = w(1078.21, 1250.05), A = w(1086.4, 1249.6), B = w(1086.25, 1245.97), C = w(1097.02, 1245.07);
  const Hh = w(1098.26, 1260.16), I = w(1096.04, 1262.73), J = w(1079.01, 1263.82);
  const P = [Kk, A, B, C, Hh, I, J];                                   // proti směru hodin
  K.hranol(S, P, D, 0.9, SOKL, { vicko: false });
  K.hranol(S, P, 0.9, E, ZED, { vicko: false });

  // ---------- pomocné ----------
  const seg = (P0, P1) => { const L = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), a = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]); return { L, a, G: S.sub(P0[0], P0[1], a) }; };
  // vodorovná římsa po úseku A -> B (vnějšek vpravo = −t rámce úseku), přesah p, výška v
  const rimsaU = (P0, P1, h, v, p, col, ext = [0, 0]) => { const { L, G } = seg(P0, P1); K.box(G, -ext[0], L + ext[1], -p, 0.02, h, h + v, col, { top: K.sv(col, 1.04) }); };
  // svislá deska nad zdí (atika, štítová zeď) od h0 do h1, tloušťka dovnitř
  const deskaZ = (P0, P1, h0, h1, col) => { const L = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]); K.profil(S, P0, P1, [[0, h0], [L, h0], [L, h1], [0, h1]], 0.35, col, { od: -0.35 }); };
  const okna = (P0, P1, o) => K.okna(S, P0, P1, { sklo: SKLO, ram: DET, ramS: 0.14, pricle: RAM, sviti: 0.3, ...o });

  // ---------- uliční fasády: sever (Sadová), nároží, východ ----------
  const ULICE = [[I, J, 7], [C, Hh, 6]];
  for (const [P0, P1, n] of ULICE) {
    const okr = 1.3, q = { pocet: n, okraj: okr, sirka: 1.15 };
    K.pasy(S, P0, P1, 0.9, 5.0, 0.55, K.sv(ZED, 0.9));                // bosáž přízemí
    okna(P0, P1, { ...q, rady: [[1.5, 3.5]], oblouk: 'pul', ram: null, pricle: false });
    okna(P0, P1, { ...q, rady: [[6.1, 8.5]] });
    okna(P0, P1, { ...q, rady: [[9.9, 12.2]] });
    okna(P0, P1, { ...q, rady: [[13.5, 15.4]], oblouk: 'pul' });
    // nadokenní římsy (frontony) v 1. patře
    const { L, G } = seg(P0, P1), sp = (L - 2 * okr - 1.15) / (n - 1);
    for (let i = 0; i < n; i++) { const u = okr + 0.575 + i * sp; K.box(G, u - 0.85, u + 0.85, -0.3, 0.02, 8.75, 8.95, DET); }
    // lizény mezi osami (1.–3. patro)
    K.pilastry(S, P0, P1, Array.from({ length: n + 1 }, (_, i) => okr + 0.575 - sp / 2 + i * sp).filter((u) => u > 0.3 && u < L - 0.3), 0.32, 0.1, 5.3, 16.6, DET);
    rimsaU(P0, P1, 4.95, 0.35, 0.25, DET, [0.25, 0.25]);
    rimsaU(P0, P1, 9.2, 0.15, 0.12, DET);
    rimsaU(P0, P1, 12.9, 0.18, 0.15, DET);
    rimsaU(P0, P1, 16.6, 1.0, 0.12, K.sv(ZED, 1.03));                 // vlys
    rimsaU(P0, P1, E - 0.55, 0.55, 0.55, DET, [0.55, 0.55]);          // hlavní římsa
  }
  // balustrády pod okny 2. patra (balkonky) na uličních fasádách
  for (const [P0, P1, n] of ULICE) {
    const { L, G } = seg(P0, P1), sp = (L - 2 * 1.3 - 1.15) / (n - 1);
    for (let i = 0; i < n; i++) { const u = 1.3 + 0.575 + i * sp; K.box(G, u - 0.8, u + 0.8, -0.35, 0.02, 9.25, 9.45, DET); K.balustrada(G.sub(0, -0.22), [u - 0.75, 0], [u + 0.75, 0], 9.45, 0.4, DET, { krok: 0.22, sokl: false }); }
  }

  // nárožní rizalit na zkoseném rohu (Hh -> I)
  {
    const { L, G } = seg(Hh, I);
    K.box(G, -0.4, L + 0.4, -0.35, 0.02, D, E - 0.5, ZED);
    K.pasy(G, [-0.4, -0.35], [L + 0.4, -0.35], 0.9, 5.0, 0.55, K.sv(ZED, 0.9));
    const A2 = [-0.4, -0.37], B2 = [L + 0.4, -0.37], uc = L / 2 + 0.4;
    K.dvere(G, A2, B2, uc, 1.6, 3.4, { oblouk: 'pul', barva: '#4e3a2c', ram: DET, ramS: 0.22, h0: 0.5 });
    K.schody(G.sub(L / 2 + 0.4, -0.35, Math.PI / 2), -1.8, 0.0, -1.0, 1.0, -0.8, 0.5, 4, SOKL);
    K.okna(G, A2, B2, { pozice: [uc], pocet: 1, sirka: 1.3, rady: [[6.0, 8.6], [9.8, 12.3]], sklo: SKLO, ram: DET, ramS: 0.18, pricle: RAM, parapet: false });
    K.okna(G, A2, B2, { pozice: [uc], pocet: 1, sirka: 1.2, rady: [[13.5, 15.4]], oblouk: 'pul', sklo: SKLO, ram: DET, ramS: 0.16, pricle: RAM });
    for (const h of [5.6, 9.4]) {                                       // balkony s balustrádou
      K.box(G, -0.2, L + 0.2, -1.2, -0.3, h - 0.3, h, DET);
      K.balustrada(G, [-0.1, -1.1], [L + 0.1, -1.1], h, 0.9, DET, { krok: 0.25 });
      for (const u of [0.0, L]) K.box(G, u - 0.12, u + 0.12, -1.1, -0.3, h - 0.9, h - 0.3, DET);   // konzoly
    }
    rimsaU(Hh, I, E - 0.55, 0.55, 0.9, DET, [0.6, 0.6]);
    // atika nad nárožím s oknem a obloukovým štítkem (nápis vynechán)
    K.box(G, -0.3, L + 0.3, -0.3, 0.6, E, EA + 0.3, ZED);
    K.okna(G, [-0.3, -0.32], [L + 0.3, -0.32], { pozice: [uc - 0.1], pocet: 1, sirka: 1.0, rady: [[18.9, 20.7]], sklo: SKLO, ram: DET, ramS: 0.14, pricle: RAM });
    K.rimsa(G, [[-0.3, -0.3], [L + 0.3, -0.3], [L + 0.3, 0.6], [-0.3, 0.6]], EA + 0.1, 0.3, 0.15, DET);
    K.stit(G, [-0.2, -0.05], [L + 0.2, -0.05], EA + 0.4, 1.3, STIT, 'pul', { tl: 0.45, od: -0.2, lem: DET });
  }

  // ---------- dvorní strany (J, Z – k divákovi mapy) ----------
  const DVOR = [[Kk, A, 0], [A, B, 0], [B, C, 1]];             // B -> C přiléhá k sousedovi čp. 836 (17,8 m)
  for (const [P0, P1, soused] of DVOR) {
    K.zed(S, P0, P1, 0.9, E, DVUR, 5);
    const L = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), n = Math.max(1, Math.round(L / 2.7));
    const rady = soused ? [[19.0, 20.6]] : [[1.6, 3.6], [6.2, 8.2], [9.9, 11.9], [13.6, 15.5], [19.0, 20.6]];
    K.okna(S, P0, P1, { pocet: n, okraj: L < 5 ? L / 2 - 0.6 : 1.0, sirka: 1.0, rady, sklo: SKLO, ram: null, pricle: RAM, sviti: 0.3 });
    rimsaU(P0, P1, E - 0.3, 0.3, 0.2, DET);
  }

  // ---------- nad římsou: mansarda k Sadové, atikové patro jinde, plochá střecha ----------
  // mansardový pás po celém obvodu (vnější hrana na hlavní římse, vnitřní MK dovnitř na MH), pak nízký sklon k ploché střeše
  const Q1 = K.odsad(P, -MK), Q2 = K.odsad(P, -2.4), n = P.length;
  const awR = [1, S.P(0, 0, TOP)[1], S.P(0, 0, E)[1], 0];
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, ulice = i === 4 || i === 5;                 // 4 = nároží, 5 = sever
    K.quad('R', S, [...P[i], E], [...P[j], E], [...Q1[j], MH], [...Q1[i], MH], ulice ? BRID : HNEDA, awR);
    K.quad('R', S, [...Q1[i], MH], [...Q1[j], MH], [...Q2[j], TOP], [...Q2[i], TOP], ulice ? BRID : HNEDA, [0, 0, 0, 0]);
  }
  K.deska(S, Q2, TOP, PLOCHA, { buf: 'R' });
  // vikýře v mansardě k Sadové
  {
    const { L, G } = seg(J, I), sp = (L - 2 * 1.3 - 1.15) / 6;
    for (let i = 0; i < 7; i++) K.vikyr(G, 1.3 + 0.575 + i * sp, -0.55, 0, 1.15, 1.2, E + 0.4, 1.9, ZED, BRID, { ram: DET });
  }
  // atikové patro na východě a ve dvoře (zeď v líci fasády až do EA) s malými okny
  deskaZ(C, Hh, E, EA, ZED);
  okna(C, Hh, { pocet: 6, okraj: 1.3, sirka: 0.95, rady: [[18.9, 20.7]], ram: DET });
  rimsaU(C, Hh, EA - 0.3, 0.3, 0.3, DET, [0.3, 0.3]);
  for (const [P0, P1] of DVOR) { deskaZ(P0, P1, E, EA, DVUR); rimsaU(P0, P1, EA - 0.2, 0.2, 0.15, DET); }
  // západní štítová zeď k sousedovi (bez oken) až k ploché střeše
  deskaZ(J, Kk, E, TOP + 0.3, K.sv(DVUR, 0.95));
  K.zed(S, J, Kk, 0.9, E, K.sv(DVUR, 0.95), 5);

  // ---------- komíny ----------
  const komin = (x, y, h = TOP + 1.6) => { const [s, t] = w(x, y); K.box(S, s - 0.35, s + 0.35, t - 0.5, t + 0.5, TOP - 0.5, h, CIHLA); K.box(S, s - 0.45, s + 0.45, t - 0.6, t + 0.6, h, h + 0.15, '#7a4a38'); };
  for (const y of [1247.0, 1250.5, 1254.0, 1257.6]) komin(1095.6, y);
  for (const x of [1082.0, 1087.5, 1092.0]) komin(x, 1261.0, TOP + 1.3);
  komin(1080.0, 1252.0, TOP + 1.1);
}
