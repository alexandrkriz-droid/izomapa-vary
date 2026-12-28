// I. P. Pavlova 456: světle růžový neorenesanční dům, jihovýchodní konec řady naproti Thermalu, JV bok volný.
// Přízemí (zčásti za zídkou), 3 patra a nízké podkroví nad konzolovou římsou; krajní dvojokna a 4 samostatná okna, frontony,
// šedá plechová valba s červenou taškou uprostřed. Podle fotek 025, 114, 013, orta a laseru; počet os na boku je odhad.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  // rámec: s podél průčelí k JV, t do svahu, h = absolutní výška mapy (společná pro řadu 451–56–456, aby římsy ladily)
  const A0 = [990.88, 1715.06], B0 = [1007.03, 1704.86], C0 = [1013.65, 1715.41], D0 = [995.8, 1726.66];
  const G = K.ramec(A0[0] - OX, A0[1] - OY, 0, Math.atan2(B0[1] - A0[1], B0[0] - A0[0]));
  const st = ([x, y]) => G.st(x - OX, y - OY), DNO = Math.min(M.b, -2.5);
  const ZED = '#ecc8bf', BILA = '#f7e6df', SOKL = '#b5a49d', ZADNI = '#dcbfa9', SKLO = '#3c4754', PLECH = '#8d9399', TMAVY = '#5f5f62';
  const E = 19.3, HR = 21.4;                                     // okap a hřeben (laser ~396,5 / 398,2 m n. m.)
  const A = [0, 0], B = st(B0), C = st(C0), D = st(D0), L = B[0];
  const P = [A, B, C, D];

  // hmota: průčelí v barvě domu, zadní stěny hladké
  K.hranol(G, P, DNO, E, ZED, { vicko: TMAVY });

  // jedna reprezentativní stěna: osy = [[u, dvojokno], ...]
  const PRIZ = [3.0, 3.95], R1 = [5.6, 7.6], R2 = [9.3, 11.4], R3 = [13.0, 14.9], R4 = [17.3, 18.6];
  const stena = (a, b, osy, f1, f2, dvere) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), H = G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]));
    const pas = (h0, h1, p, c = BILA) => K.box(H, 0, len, -p, 0.02, h0, h1, c);
    pas(DNO, 2.6, 0.1, SOKL);
    K.pasy(H, [0, 0], [len, 0], 2.6, 4.2, 0.6, K.sv(ZED, 0.93));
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
  stena(A, B, [[2.3, 1], [6.0], [8.37], [10.73], [13.1], [16.8, 1]], ['T', 'R'], ['R', 'T'], null);
  stena(B, C, [[2.3], [6.2], [10.1]], ['T', 'R'], ['R', 'T'], null);        // volný JV bok (3 osy = odhad)
  // zadní strana do dvora: okrová, hladká, s nepravidelnými okny
  const Lz = Math.hypot(D[0] - C[0], D[1] - C[1]), Hz = G.sub(C[0], C[1], Math.atan2(D[1] - C[1], D[0] - C[0]));
  K.box(Hz, 0, Lz, -0.06, 0, DNO, E, ZADNI);
  const nz = Math.round(Lz / 2.9), pz = Array.from({ length: nz }, (_, i) => Lz * (i + 0.5) / nz + (i % 2 ? 0.25 : -0.2));
  K.okna(Hz, [0, 0], [Lz, 0], { pozice: pz, pocet: nz, sirka: 1.0, rady: [[6.0, 7.6], [9.6, 11.2], [13.1, 14.7], [16.6, 17.9]], od: 0.1, sklo: SKLO, ram: '#e9e5da', ramS: 0.1, parapet: false });

  // střecha: mírný šedý plech, hřeben za polovinou hloubky, vzadu tmavší pás s komíny
  const mez = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  const Q = [[A[0], A[1] - 0.45], [B[0] + 0.45, B[1] - 0.45], [C[0] + 0.45, C[1]], D], e = E + 0.02;
  const Ra = [...mez(A, D, 0.52), HR], Rb = [...mez(mez(A, D, 0.52), mez(B, C, 0.52), 0.66), HR], k = 0.52;   // hřeben s valbou k JV
  const do_ = (q, r) => [...mez(q, r, k), e + (HR - e) * k], a = do_(Q[0], Ra), b = do_(Q[1], Rb), c = do_(Q[2], Rb), d = do_(Q[3], Ra);
  const q = (i, j, u, v) => K.quad('R', G, [...Q[i], e], [...Q[j], e], u, v, PLECH);
  q(0, 1, b, a); q(1, 2, c, b); q(2, 3, d, c);
  const TAS = '#a5563f', aw = [1, HR, E, 0];
  K.quad('R', G, a, b, Rb, Ra, TAS, aw); K.tri('R', G, b, c, Rb, TAS, aw); K.quad('R', G, c, d, Ra, Rb, TAS, aw);
  K.tri('X', G, [...A, E], Ra, [...D, E], ZADNI);
  for (const s of [3.0, 6.0, 9.0]) K.box(G, s - 0.35, s + 0.35, 3.9, 4.6, HR - 1.0, HR - 0.45, '#6a7077', { top: '#4d6077' });   // střešní okna
  for (const s of [1.2, 8.2, 12.0]) K.box(G, s - 0.6, s + 0.6, Ra[1] + 1.0, Ra[1] + 1.6, E, HR + 0.9, '#8a6a5c', { top: '#4b4845' });
}
