// Základní škola Dukelských hrdinů (Moskevská 1117), neorenesance se secesními prvky, F. Drobny 1902–04. Modelář: modelar-u.
// Půdorys U: dvě vysoká křídla (4 podlaží, oid 457f239e a 42f650aa) kolmo k Moskevské a nižší střední trakt (3 podlaží,
// oid 3070e474) mezi nimi u ulice. Podle fotek z Commons (01, 05, 09: z ulice od SZ a SV; 02, 03: pohlednice z let výstavby;
// 08, 10: portál a štít s reliéfem), ortofota ČÚZK a laseru DMP 1G (křídla okap ~19 m, hřeben ~28 m nad ulicí; střední trakt
// okap ~13 m, hřeben ~17 m). Terén stoupá od ulice k jihu o ~7 m, jižní konce křídel jsou zapuštěné do svahu.
// Krémová omítka, žulový sokl, lizény a kordonové římsy; čela křídel do ulice s volutovým štítem a nástavcem, na delších
// stranách vikýřové štíty, valbové taškové střechy s komíny; na středním traktu štít s reliéfem a hodinová věžička s měděnou
// bání. Dvorní strany bez fotek: zjednodušeně ve stylu uličních. Nápisy vynechány.
// Rámec: K.svet (s = východ, t = sever), světové souřadnice z jsonu přes posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const S = K.svet;
  const ZED = '#e4dbc4', DET = '#efe8d6', SOKL = '#8e8a83', TASKY = '#a5543a', SKLO = '#3e4a58', RAM = '#f4f1ea';
  const MED = K.C.med, KOMIN = '#b9a58e';

  const seg = (G, A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]), a = Math.atan2(B[1] - A[1], B[0] - A[0]); return { L, G: G.sub(A[0], A[1], a) }; };
  const okna = (G, A, B, o) => K.okna(G, A, B, { sklo: SKLO, ram: DET, ramS: 0.13, pricle: RAM, sviti: 0.3, sirka: 1.15, od: 0.06, ...o });

  // ---------- křídla ----------
  const E = 19.3, HR = 27.8;                                            // okap a hřeben křídel nad ulicí
  const RADY = [[2.4, 4.6], [6.6, 9.0], [10.8, 13.2], [15.0, 17.2]];
  const kridlo = (SE, NE, NW, SW, vnejsi) => {                          // vnejsi = 1: venkovní strana je západní (t > 0), -1 východní
    const a = Math.atan2(NE[1] - SE[1], NE[0] - SE[0]);
    const L = Math.hypot(NE[0] - SE[0], NE[1] - SE[1]), W2 = Math.hypot(NW[0] - NE[0], NW[1] - NE[1]) / 2;
    const c = [(SE[0] + NE[0] + NW[0] + SW[0]) / 4, (SE[1] + NE[1] + NW[1] + SW[1]) / 4];
    const G0 = S.sub(c[0], c[1], a), dh = K.vyskaF(G0, L / 2, 0), G = S.sub(c[0], c[1], a, dh);   // výšky od ulice (sever)
    const l = L / 2, D = K.dno - dh;
    const P = [[-l, -W2], [l, -W2], [l, W2], [-l, W2]];
    K.hranol(G, P, D, 1.5, SOKL, { vicko: false });
    K.hranol(G, P, 1.5, E, ZED, { vicko: false });
    for (const h of [5.6, 14.1]) K.rimsa(G, P, h, 0.3, 0.15, DET);
    K.rimsa(G, P, E - 0.7, 0.7, 0.55, DET);
    K.rimsa(G, P, 1.4, 0.25, 0.1, K.sv(SOKL, 1.1));
    // dlouhé strany: pravidelné osy, lizény po dvou osách
    const osy = []; for (let u = 2.6; u < L - 2.0; u += 3.25) osy.push(u);
    for (const [A, B] of [[[l, W2], [-l, W2]], [[-l, -W2], [l, -W2]]]) {
      okna(G, A, B, { pozice: osy, pocet: osy.length, rady: RADY });
      K.pilastry(G, A, B, osy.filter((_, i) => i % 2 === 1).map((u) => u + 1.62), 0.5, 0.12, 5.9, E - 0.7, DET);
      K.pasy(G, A, B, 1.5, 5.6, 0.6, K.sv(ZED, 0.93));
    }
    // jižní čelo (do svahu): 3 osy
    okna(G, [-l, W2], [-l, -W2], { pocet: 3, okraj: 2.2, rady: RADY });
    // severní čelo do ulice: 5 os, lizény, reliéfní pole, portál u středního traktu
    const NA = [l, -W2], NB = [l, W2], sev = seg(G, NA, NB);
    okna(G, NA, NB, { pocet: 5, okraj: 1.7, rady: RADY, sirka: 1.05 });
    K.pilastry(G, NA, NB, [0.35, 2 * W2 - 0.35], 0.7, 0.2, 1.5, E - 0.7, DET);
    for (const u of [2.75, 2 * W2 - 2.75]) K.box(sev.G, u - 0.6, u + 0.6, -0.08, 0.02, 9.3, 10.4, DET);
    K.pasy(G, NA, NB, 1.5, 5.6, 0.6, K.sv(ZED, 0.93));
    const up = vnejsi > 0 ? 2 * W2 - 2.2 : 2.2;                         // portál na vnitřním konci čela
    K.box(sev.G, up - 1.5, up + 1.5, -0.45, 0.02, 0.0, 4.9, DET);
    K.dvere(sev.G, [up - 1.5, -0.47], [up + 1.5, -0.47], 1.5, 1.5, 3.6, { barva: '#3e3027', ram: K.sv(DET, 0.95), ramS: 0.2 });
    K.stit(sev.G, [up - 1.7, -0.3], [up + 1.7, -0.3], 4.9, 1.0, DET, 'pul', { tl: 0.4, od: -0.2, lem: DET });
    K.schody(sev.G.sub(up, 0, -Math.PI / 2), -1.2, 0.6, -1.6, 1.6, -0.8, 0.0, 4, SOKL);
    // střecha: valba na jihu, na severu štít
    K.sedlo(G, -l, l, -W2, W2, E, HR - E, TASKY, { valba: [W2, 0], presah: 0.45, stit: false });
    // volutový štít čela s okny, nástavcem a sochařskou korunou
    K.stit(G, NA, NB, E, HR - E - 0.3, ZED, 'vlna', { tl: 0.6, od: -0.3, lem: DET });
    K.okna(G, NA, NB, { pocet: 3, okraj: 3.6, sirka: 1.0, rady: [[E + 1.0, E + 3.2]], sklo: SKLO, ram: DET, ramS: 0.13, pricle: RAM, od: 0.32, sviti: 0.25 });
    K.okna(G, NA, NB, { pocet: 2, okraj: 4.9, sirka: 0.8, rady: [[E + 4.4, E + 5.8]], oblouk: 'pul', sklo: SKLO, ram: DET, ramS: 0.12, od: 0.32, parapet: false, sviti: 0.2 });
    K.box(sev.G, W2 - 1.0, W2 + 1.0, -0.6, 0.3, HR - 0.4, HR + 1.1, DET);
    K.box(sev.G, W2 - 0.45, W2 + 0.45, -0.5, 0.2, HR + 1.1, HR + 2.0, K.sv(DET, 0.92));
    for (const u of [0.6, 2 * W2 - 0.6]) K.box(sev.G, u - 0.5, u + 0.5, -0.55, 0.3, E, E + 1.6, DET);   // nárožní nástavce
    // vikýřové štíty na venkovní dlouhé straně a menší vikýře
    const tv = vnejsi * W2, dir = vnejsi > 0 ? Math.PI : 0;
    for (const s0 of [l - 7.5, -l + 8.0]) {
      const H = G.sub(s0, tv, dir), A = [-2.0, 0], B = [2.0, 0];        // u H: venkovní normála −t (pravá strana A -> B)
      K.box(H, -2.0, 2.0, -0.25, 3.5, E - 0.7, E + 2.2, ZED);
      K.okna(H, [-2.0, -0.27], [2.0, -0.27], { pocet: 2, okraj: 1.1, sirka: 0.85, rady: [[E - 0.2, E + 1.8]], sklo: SKLO, ram: DET, ramS: 0.1, pricle: RAM, sviti: 0.25 });
      K.stit(H, [-2.0, -0.1], [2.0, -0.1], E + 2.2, 2.0, ZED, 'vlna', { tl: 0.45, od: -0.15, lem: DET });
      K.sedlo(H, -1.8, 1.8, 0.0, 4.6, E + 2.2, 1.9, TASKY, { osa: 't', presah: 0.1, stit: false });
    }
    for (const [s0, t0] of [[l - 4.5, 2.2], [l - 4.5, -2.2], [-l + 9, 0], [0, 1.5]]) K.box(G, s0 - 0.45, s0 + 0.45, t0 - 0.35, t0 + 0.35, HR - 4.5, HR + 1.0, KOMIN, { top: K.sv(KOMIN, 0.75) });
    return { G, l, W2, dh };
  };
  kridlo(w(200.14, 1496.27), w(190.74, 1541.25), w(178.98, 1538.83), w(188.38, 1493.84), 1);
  kridlo(w(233.58, 1503.23), w(224.17, 1548.22), w(212.57, 1545.84), w(221.98, 1500.84), -1);

  // ---------- střední trakt ----------
  {
    const E2 = 12.9, HR2 = 17.0;
    const P = [[193.01, 1541.71], [190.74, 1541.25], [193.09, 1529.98], [201.33, 1531.68], [201.83, 1529.32], [207.15, 1530.42], [206.64, 1532.83], [214.94, 1534.53], [212.57, 1545.84], [210.23, 1545.36], [209.8, 1547.43], [192.56, 1543.88]].map(([x, y]) => w(x, y));
    const fa = w(201.2, 1545.6), dh = K.vyskaF(S, fa[0], fa[1]), G = S.sub(0, 0, 0, dh), D = K.dno - dh;
    K.hranol(G, P, D, 1.5, SOKL, { vicko: false });
    K.hranol(G, P, 1.5, E2, ZED, { vicko: false });
    K.rimsa(G, P, 5.4, 0.3, 0.15, DET);
    K.rimsa(G, P, E2 - 0.6, 0.6, 0.5, DET);
    const R2 = [[2.2, 4.4], [6.3, 8.6], [9.6, 11.6]];
    const FN = [P[10], P[11]];                                          // čelo do ulice (od Z k V)
    okna(G, ...FN, { pocet: 5, okraj: 1.6, rady: R2 });
    K.pasy(G, ...FN, 1.5, 5.4, 0.6, K.sv(ZED, 0.93));
    okna(G, P[1], P[2], { pocet: 3, okraj: 1.4, rady: R2 });            // krátké boky do dvora
    okna(G, P[3], P[4], { pocet: 1, rady: R2 });
    okna(G, P[4], P[5], { pocet: 1, sirka: 1.6, rady: [[3.0, 5.0], [6.7, 8.9], [9.8, 11.4]] });   // schodiště
    okna(G, P[2], P[3], { pocet: 3, okraj: 1.4, rady: R2 });
    okna(G, P[5], P[6], { pocet: 1, rady: R2 });
    okna(G, P[6], P[7], { pocet: 3, okraj: 1.2, rady: R2 });
    // valbová střecha nad hlavním obdélníkem traktu, nízká valba nad schodištěm do dvora
    const c0 = w(202.3, 1539.0), a0 = Math.atan2(1547.43 - 1543.88, 209.8 - 192.56), H = G.sub(c0[0], c0[1], a0);
    K.sedlo(H, -10.9, 10.9, -6.8, 6.8, E2, HR2 - E2, TASKY, { valba: true, presah: 0.45 });
    const c1 = w(204.2, 1531.0), H1 = G.sub(c1[0], c1[1], a0);
    K.sedlo(H1, -2.6, 2.6, -1.6, 2.5, E2, 2.2, TASKY, { valba: [2.0, 2.0], osa: 't', presah: 0.3 });
    // štít s reliéfem nad středem čela
    const sN = seg(G, ...FN), uc = sN.L / 2;
    K.box(sN.G, uc - 2.4, uc + 2.4, -0.25, 0.02, 1.5, E2 - 0.6, K.sv(ZED, 1.02));
    K.okna(sN.G, [uc - 2.4, -0.27], [uc + 2.4, -0.27], { pocet: 1, sirka: 1.4, rady: [[6.3, 8.6], [9.6, 11.6]], sklo: SKLO, ram: DET, ramS: 0.13, pricle: RAM, sviti: 0.3 });
    K.pilastry(G, ...FN, [uc - 2.3, uc + 2.3], 0.5, 0.35, 1.5, E2 - 0.6, DET);
    K.box(sN.G, uc - 2.5, uc + 2.5, -0.3, 2.5, E2, E2 + 1.6, ZED);
    K.box(sN.G, uc - 1.6, uc + 1.6, -0.36, -0.28, E2 + 0.3, E2 + 1.3, K.sv(DET, 0.9));             // reliéf
    K.stit(sN.G, [uc - 2.5, -0.3], [uc + 2.5, -0.3], E2 + 1.6, 1.6, ZED, 'pul', { tl: 0.45, od: -0.15, lem: DET });
    K.box(sN.G, uc - 0.5, uc + 0.5, -0.4, 0.1, E2 + 3.0, E2 + 3.9, DET);                           // kartuš
    K.sedlo(sN.G, uc - 2.3, uc + 2.3, 0.0, 4.5, E2 + 1.6, 1.8, TASKY, { osa: 't', presah: 0.1, stit: false });
    // hodinová věžička s měděnou bání
    const T = H.sub(1.5, 1.2), r = 1.15;
    K.box(T, -r, r, -r, r, HR2 - 2.2, HR2 + 1.6, ZED);
    K.rimsa(T, [[-r, -r], [r, -r], [r, r], [-r, r]], HR2 + 1.4, 0.25, 0.15, DET);
    for (const [A, B] of [[[-r, -r], [r, -r]], [[r, -r], [r, r]], [[r, r], [-r, r]], [[-r, r], [-r, -r]]]) {
      const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
      K.hodiny(T, A, B, L / 2, HR2 + 0.4, 0.62);
    }
    K.rotace(T, 0, 0, HR2 + 1.65, [[r * 1.3, 0], [r * 1.2, 0.5], [r * 0.7, 1.1], [r * 0.35, 1.4], [0.3, 1.9], [0.25, 2.4], [0.05, 2.7]], 4, MED, { rot: Math.PI / 4 });
    K.valec(T, 0, 0, 0.04, HR2 + 4.3, HR2 + 5.0, 4, '#3a3b3e');
  }
}
