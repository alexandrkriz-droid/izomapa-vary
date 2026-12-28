// Nábřeží Jana Palacha 1101: starší žlutý činžák mezi šedým nárožím 1708 (vlevo) a domem 1139 (vpravo).
// Hnědočervené přízemí, 3 patra o 5 osách s bílými okny do kříže, sytě žlutý pás a široká hlavní římsa, nad ní nízké podkrovní patro
// (okap 19,8 m jako 1708), vpředu světlý plechový pás střechy, za ním hnědá sedlová střecha (hřeben 22,7 m). Podle fotky 060, orta a laseru.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ZU = -17.3;                                                // úroveň chodníku na nábřeží (společná pro celou severní řadu)
  const G = K.ramec(-OX, -OY, ZU, 0);                              // s, t = světové souřadnice z dat, h nad chodníkem
  const DNO = Math.min(K.dno + M.g - ZU, -0.8), RING = M.data.budovy[0].ring;
  const A = [614.99, 2220.65], B = [622.52, 2207.6], C = [634.18, 2214.35], D = [627.3, 2227.7];   // průčelí A (sever) -> B (jih), dvůr C, D
  const ZED = '#e6d6a2', PAS = '#dcb968', RIMSA = '#efe6cc', PRIZEMI = '#8d6c5f', DVUR = '#d6c9a6', STRECHA = '#6e5c54', PLECH = '#a5a7a8', SKLO = '#46525f', BILA = '#f1eee6';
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

  // v datech končí obrys 3 m před domem 1139, na ortofotu ale střecha i průčelí pokračují až k němu: dům je dotažený k rohu 1139
  K.hranol(G, RING, DNO, E0, DVUR, { vicko: STRECHA });
  K.hranol(G, [[621.01, 2210.23], B, C, [632.82, 2217.05]], DNO, E0, DVUR, { vicko: STRECHA });
  const E = stena(A, B), L = delka(A, B), OSY = [1.55, 4.5, 7.5, 10.5, 13.5];
  K.box(E, 0, L, -0.06, 0.02, 4.9, E0, ZED);
  K.box(E, 0, L, -0.12, 0.02, DNO, 4.9, PRIZEMI);
  K.box(E, 0, L, -0.18, 0.02, DNO, 1.1, K.sv(PRIZEMI, 0.84));
  K.box(E, 0, L, -0.24, 0, 4.8, 5.05, RIMSA);                      // kordon nad přízemím
  K.box(E, 0, L, -0.12, 0, 16.8, 17.55, PAS);                      // sytě žlutý pás
  K.box(E, 0, L, -0.45, 0, 17.55, 17.8, RIMSA); K.box(E, 0, L, -0.75, 0, 17.8, 18.05, RIMSA, { top: '#8c8a86' });   // hlavní římsa
  const RADY = [[6.15, 8.1], [10.05, 12.0], [13.95, 15.9]];
  K.okna(G, A, B, { pozice: OSY, pocet: 5, sirka: 1.4, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA, od: 0.08 });
  K.okna(G, A, B, { pozice: [OSY[0], OSY[1], OSY[3], OSY[4]], pocet: 4, sirka: 1.4, rady: [[2.2, 4.1]], sklo: SKLO, ram: BILA, ramS: 0.12, pricle: BILA, parapet: false, od: 0.14 });
  K.dvere(G, A, B, OSY[2], 1.5, 3.7, { h0: 0.2, barva: '#4a3426', ram: RIMSA, ramS: 0.2, od: 0.2 });
  okna3(A, B, [2.4, 5.8, 9.2, 12.6], 1.5, [[18.35, 19.4]], { od: 0.08 });
  okap(A, B, 19.85);
  strecha(A, B, C, D, [[-0.03, 19.8], [0.24, 20.35], [0.5, 22.7], [1.02, 19.75]], [PLECH, STRECHA, STRECHA], '#cabd9c');
  const k = stena(mezi(A, D, 0.55), mezi(B, C, 0.55));
  K.box(k, 9.2, 10.4, -0.3, 0.4, 21.5, 23.5, '#a48e78', { top: '#5a5650' });
  zadni(C, [631.95, 2218.55], 1, RADY);
  zadni([630.12, 2221.66], [627.18, 2226.75], 2, [[2.4, 4.0], ...RADY]);
}
