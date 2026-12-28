// Nábřeží Jana Palacha 1079: jeden ze čtyř stejných šedých funkcionalistických činžáků 1076–1079 (první zprava, vedle průjezdu 1708).
// Zvýšené hnědočervené přízemí s vchodem uprostřed, 4 patra o 3 osách, uprostřed francouzská okna s balkonky mezi dvěma světlými
// lizénami, tenký okap ve stejné výšce jako celá řada (19,8 m), nízká sedlová střecha (hřeben 22,4 m). Podle fotky 060 (2026),
// ortofota a laseru. Kód domů 1076–1079 je stejný, liší se jen rohy A–D a barvy.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ZU = -17.3;                                                // úroveň chodníku na nábřeží (společná pro celou severní řadu)
  const G = K.ramec(-OX, -OY, ZU, 0);                              // s, t = světové souřadnice z dat, h nad chodníkem
  const DNO = Math.min(K.dno + M.g - ZU, -0.8), RING = M.data.budovy[0].ring;
  const A = [615.9,2255.8], B = [611.96,2244.71], C = [626.12,2240.62], D = [629.55,2250.53];   // průčelí A (sever) -> B (jih), dvůr C, D
  const ZED = '#bdb39d', PRIZEMI = '#8f7168', LIZENA = '#cdc4b0', DVUR = '#d8cdb0', STRECHA = '#77736d', SKLO = '#46525f', BILA = '#eeebe2', ZAB = '#7b5a50';
  const E0 = 19.7;
  // ----- pomocné funkce společné severní řadě (průčelí A -> B, vnějšek vpravo; u podél, t dovnitř domu)
  const stena = (A, B) => G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const mezi = (A, B, f) => [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f];
  const okna3 = (A, B, pozice, sirka, rady, o = {}) => {           // bílá trojdílná okna
    K.okna(G, A, B, { pozice, pocet: pozice.length, sirka, rady, sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, ...o });
    const E = stena(A, B);
    for (const u of pozice) for (const [h0, h1] of rady) for (const k of [-1, 1]) {
      const x = u + k * sirka / 6; K.quad('X', E, [x - 0.05, -0.08, h0], [x + 0.05, -0.08, h0], [x + 0.05, -0.08, h1], [x - 0.05, -0.08, h1], BILA);
    }
  };
  const balkon = (E, u, w, hl, h, barva, o = {}) => {              // deska a tyčové zábradlí (o.plne = plná výplň)
    K.box(E, u - w / 2, u + w / 2, -hl, 0, h - 0.16, h, '#a39a8a', { dno: true });
    const zab = (a, b, c, d) => K.box(E, a, b, c, d, h + (o.plne ? 0.05 : 0.9), h + 1.0, barva);
    zab(u - w / 2, u + w / 2, -hl, -hl + 0.06); zab(u - w / 2, u - w / 2 + 0.06, -hl, 0); zab(u + w / 2 - 0.06, u + w / 2, -hl, 0);
    if (!o.plne) for (let x = u - w / 2 + 0.03; x <= u + w / 2; x += 0.27) K.box(E, x - 0.03, x + 0.03, -hl, -hl + 0.05, h, h + 0.92, barva);
  };
  // střecha mezi bočními zdmi A–D a B–C: profil [[podíl hloubky, výška], ...] odpředu dozadu, barvy polí, barva štítů
  const strecha = (A, B, C, D, prof, barvy, stit) => {
    const L = prof.map(([f, h]) => [...mezi(A, D, f), h]), R = prof.map(([f, h]) => [...mezi(B, C, f), h]), aw = [1, G.P(0, 0, 23)[1], G.P(0, 0, 19)[1], 0];
    for (let i = 0; i + 1 < prof.length; i++) K.quad('R', G, L[i], R[i], R[i + 1], L[i + 1], barvy[i] || barvy[0], aw);
    for (const Q of [L, R]) for (let i = 1; i + 1 < Q.length; i++) K.tri('X', G, Q[0], Q[i], Q[i + 1], stit);
  };
  const okap = (A, B, h, barva = '#8f8b84') => K.box(stena(A, B), 0, delka(A, B), -0.3, 0.05, h - 0.22, h, barva);
  const zadni = (A, B, n, rady) => K.okna(G, A, B, { pocet: n, sirka: 1.2, okraj: 1.4, rady, sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });

  K.hranol(G, RING, DNO, E0, DVUR, { vicko: STRECHA });
  const E = stena(A, B), L = delka(A, B), S = L / 2, OSY = [S - 3.65, S + 3.65];
  K.box(E, 0, L, -0.06, 0.02, 4.95, E0, ZED);
  K.box(E, 0, L, -0.1, 0.02, DNO, 4.95, PRIZEMI);
  K.box(E, 0, L, -0.14, 0.02, DNO, 1.15, K.sv(PRIZEMI, 0.84));     // sokl
  for (const u of [S - 1.75, S + 1.75]) K.box(E, u - 0.16, u + 0.16, -0.14, 0, 4.95, E0, LIZENA);
  K.box(E, L - 0.06, L + 0.06, -0.2, -0.08, 0.3, E0, '#8a857c');   // okapový svod
  const RADY = [[6.1, 8.05], [9.95, 11.9], [13.75, 15.6], [17.55, 19.0]];
  okna3(A, B, OSY, 1.75, [[2.15, 4.15], ...RADY], { od: 0.13 });
  K.okna(G, A, B, { pozice: [OSY[0] - 0.75, OSY[0] + 0.75, OSY[1] - 0.75, OSY[1] + 0.75], pocet: 4, sirka: 0.7, rady: [[0.35, 0.9]], sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false, od: 0.16 });
  RADY.forEach(([h0, h1], i) => {
    const p = [5.2, 9.05, 12.85, 16.55][i];                       // podlaha balkonku
    K.okna(G, A, B, { pozice: [S], pocet: 1, sirka: 1.15, rady: [[p + 0.05, h1]], sklo: SKLO, ram: BILA, ramS: 0.12, pricle: BILA, parapet: false, od: 0.08 });
    balkon(E, S, 1.8, 0.55, p, ZAB);
  });
  K.dvere(G, A, B, S, 1.3, 3.7, { h0: 0.3, barva: '#33291f', ram: '#6f5750', ramS: 0.15, od: 0.16 });
  K.box(E, S - 0.9, S + 0.9, -0.6, 0, DNO, 0.3, '#8f8a80');
  okap(A, B, 19.85);
  strecha(A, B, C, D, [[-0.025, 19.75], [0.5, 22.4], [1.02, 19.75]], [STRECHA], DVUR);
  const k = stena(mezi(A, D, 0.55), mezi(B, C, 0.55));             // komín u hřebene
  K.box(k, L * 0.93 - 0.8, L * 0.93 + 0.4, -0.3, 0.4, 21.5, 23.1, '#a89c86', { top: '#5a5650' });
  zadni(C, D, 3, [[2.4, 4.0], ...RADY]);
}
