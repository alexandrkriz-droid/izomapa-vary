// I. P. Pavlova 451: světle žlutý neorenesanční dům, první z trojice pastelových domů pod svahem naproti Thermalu.
// Přízemí, 3 patra a nízké podkroví nad konzolovou římsou, 5 os, ve 2. patře trojúhelníkové frontony, mírná plechová střecha.
// Podle fotek 015, 025, 114, zadní strana 049; výška z laseru. Skutečný dům začíná hned za červeným č. p. 568 (orto),
// obrys z dat je kratší: model proto sahá o 8,3 m dál k SZ až k 568 (v datech je tam mezera).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  // rámec: s podél průčelí k JV, t do svahu, h = absolutní výška mapy (společná pro řadu 451–56–456, aby římsy ladily)
  const A0 = [955.14, 1736.12], B0 = [969.99, 1723.83], C0 = [977.5, 1734.47], D0 = [961.6, 1747.9];
  const G = K.ramec(A0[0] - OX, A0[1] - OY, 0, Math.atan2(B0[1] - A0[1], B0[0] - A0[0]));
  const st = ([x, y]) => G.st(x - OX, y - OY), DNO = Math.min(M.b, -2.5);
  const ZED = '#eee2b0', BILA = '#f6f0dc', SOKL = '#b9b09a', ZADNI = '#d8bf82', SKLO = '#3c4754', PLECH = '#8d9399', TMAVY = '#5f5f62';
  const E = 19.3, HR = 20.4;                                     // okap a hřeben (laser ~396,5 / 397,1 m n. m.)
  const A = [0, 0], B = st(B0), C = st(C0), D = st(D0), L = B[0];
  const P = [A, B, C, D];

  // hmota: průčelí v barvě domu, zadní stěny hladké
  K.hranol(G, P, DNO, E, ZED, { vicko: TMAVY });

  // jedna reprezentativní stěna: osy = [[u, dvojokno], ...]
  const PRIZ = [1.7, 3.7], R1 = [5.6, 7.6], R2 = [9.3, 11.4], R3 = [13.0, 14.9], R4 = [17.3, 18.6];
  const stena = (a, b, osy, f1, f2, dvere) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), H = G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]));
    const pas = (h0, h1, p, c = BILA) => K.box(H, 0, len, -p, 0.02, h0, h1, c);
    pas(DNO, 1.0, 0.1, SOKL);
    K.pasy(H, [0, 0], [len, 0], 1.0, 4.2, 0.6, K.sv(ZED, 0.93));
    pas(4.3, 4.65, 0.2); pas(5.15, 5.3, 0.1); pas(8.35, 8.6, 0.16); pas(12.25, 12.45, 0.16);
    pas(15.6, 15.85, 0.15); pas(16.2, 16.6, 0.55); pas(E - 0.3, E, 0.35, K.sv(BILA, 0.93));
    for (let u = 0.45; u < len - 0.2; u += 0.95) K.box(H, u - 0.13, u + 0.13, -0.42, 0, 15.75, 16.2, BILA);   // konzoly římsy
    K.pilastry(H, [0, 0], [len, 0], [0.3, len - 0.3], 0.55, 0.12, 4.65, 15.6, BILA);
    const jed = [], dvo = [];
    for (const [u, d] of osy) (d ? dvo : jed).push(...(d ? [u - 0.62, u + 0.62] : [u]));
    const vse = [...jed, ...dvo], okna = (poz, w, rady, o = {}) => poz.length && K.okna(H, [0, 0], [len, 0], { pozice: poz, pocet: poz.length, sirka: w, rady, sklo: SKLO, ram: BILA, ramS: 0.15, pricle: BILA, ...o });
    const du = dvere == null ? -99 : dvere;
    okna(vse.filter((u) => Math.abs(u - du) > 1.2), 1.0, [PRIZ], { pricle: undefined });
    okna(jed, 1.1, [R1, R2, R3]); okna(dvo, 0.95, [R1, R2, R3]);
    okna(vse, 0.85, [R4], { ramS: 0.1, parapet: false, pricle: undefined });
    if (dvere != null) {
      K.dvere(H, [0, 0], [len, 0], du, 1.4, 3.7, { h0: DNO, barva: '#4a3a2e', ram: BILA, ramS: 0.2 });
      K.profil(H, [du - 1.2, 0], [du + 1.2, 0], [[0, 3.9], [2.4, 3.9], [1.2, 4.6]], 0.3, BILA);
    }
    for (const [u, d] of osy) for (const [h, f] of [[R1[1] + 0.3, f1], [R2[1] + 0.3, f2]]) {   // nadokenní frontony
      const w = d ? 1.5 : 0.88, t = f[d ? 1 : 0], x0 = [u - w, 0], x1 = [u + w, 0];
      if (t === 'T') K.profil(H, x0, x1, [[0, h], [2 * w, h], [w, h + (d ? 0.62 : 0.52)]], 0.22, BILA);
      else if (t === 'S') K.profil(H, x0, x1, [[0, h], [2 * w, h], [1.6 * w, h + 0.32], [w, h + 0.45], [0.4 * w, h + 0.32]], 0.22, BILA);
      else K.box(H, u - w, u + w, -0.24, 0, h, h + 0.17, BILA);
    }
    for (const [u, d] of osy) K.box(H, u - (d ? 1.3 : 0.7), u + (d ? 1.3 : 0.7), -0.09, 0, R2[0] - 0.62, R2[0] - 0.2, K.sv(BILA, 0.97));   // parapetní pole
  };
  stena(A, B, [[2.0], [5.85], [9.65], [13.45], [17.3]], ['R', 'R'], ['T', 'T'], null);

  // zadní strana do dvora: okrová, hladká, s nepravidelnými okny
  const Lz = Math.hypot(D[0] - C[0], D[1] - C[1]), Hz = G.sub(C[0], C[1], Math.atan2(D[1] - C[1], D[0] - C[0]));
  K.box(Hz, 0, Lz, -0.06, 0, DNO, E, ZADNI);
  const nz = Math.round(Lz / 2.9), pz = Array.from({ length: nz }, (_, i) => Lz * (i + 0.5) / nz + (i % 2 ? 0.25 : -0.2));
  K.okna(Hz, [0, 0], [Lz, 0], { pozice: pz, pocet: nz, sirka: 1.0, rady: [[6.0, 7.6], [9.6, 11.2], [13.1, 14.7], [16.6, 17.9]], od: 0.1, sklo: SKLO, ram: '#e9e5da', ramS: 0.1, parapet: false });

  // střecha: mírný šedý plech, hřeben za polovinou hloubky, vzadu tmavší pás s komíny
  const mez = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  const Ra = [...mez(A, D, 0.62), HR], Rb = [...mez(B, C, 0.62), HR], o = 0.45, e = E + 0.02;
  K.quad('R', G, [A[0], A[1] - o, e], [B[0], B[1] - o, e], Rb, Ra, PLECH);
  K.quad('R', G, [...C, e], [...D, e], Ra, Rb, TMAVY);
  K.tri('X', G, [...A, E], Ra, [...D, E], ZADNI); K.tri('X', G, [...B, E], [...C, E], Rb, ZADNI);
  for (let u = 1.2; u < L - 0.6; u += 1.6) {                         // drážky plechu
    const k = u / L, r = mez(Ra, Rb, k); K.tram(G, [u, -o, e + 0.04], [r[0], r[1], HR + 0.04], 0.1, 0.08, '#7e858b');
  }
  for (const k of [0.2, 0.42, 0.63, 0.86]) {                                        // řada komínů za hřebenem
    const r = mez(Ra, Rb, k); K.box(G, r[0] - 0.75, r[0] + 0.75, r[1] + 0.5, r[1] + 1.15, E, HR + 1.0, '#77706a', { top: '#4b4845' });
  }
}
