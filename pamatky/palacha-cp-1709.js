// Nábřeží Jana Palacha 1709: šedobéžový funkcionalistický nárožní činžák na rohu Foersterovy, protějšek 1708.
// Přízemí + 5 pater, okap 19,8 m. Vpravo (k 1076) dvě osy užších oken, vlevo za odskokem svislá řada 5 balkonů s plnými červenými
// zábradlími a okno. Valbová oranžová střecha lomená kolem nároží (hřeben 22,4 m), u dvora světlá hranatá nástavba.
// Podle fotky 060 (2026), ortofota a laseru; strany do Foersterovy jsou odhad.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ZU = -17.3;                                                // úroveň chodníku na nábřeží (společná pro celou severní řadu)
  const G = K.ramec(-OX, -OY, ZU, 0);                              // s, t = světové souřadnice z dat, h nad chodníkem
  const DNO = Math.min(K.dno + M.g - ZU, -0.8), RING = M.data.budovy[0].ring;
  const N1 = [641.78, 2302.43], O1 = [636.24, 2293.11], O2 = [635.4, 2293.6], B = [631.95, 2287.72];   // severní roh, odskok, roh u 1076
  const ZED = '#c0b59e', PRIZEMI = '#927a6c', DVUR = '#cfc4a8', TASKY = '#c4663c', SKLO = '#46525f', BILA = '#f0ede5', CERVENA = '#a83a2e';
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

  K.hranol(G, RING, DNO, 4.2, PRIZEMI, { vicko: false });
  K.hranol(G, RING, 4.2, E0, ZED, { vicko: TASKY });
  const RADY = [[5.2, 6.85], [8.25, 9.9], [11.3, 12.95], [14.35, 16.0], [17.4, 19.0]], VSE = [[2.05, 3.7], ...RADY];
  okna3(O2, B, [1.7, 4.9], 1.35, VSE); okna3(N1, O1, [3.4], 1.5, VSE); okna3(N1, O1, [8.4], 1.6, [[2.05, 3.7]]);
  const V = stena(N1, O1), P = stena(O2, B);
  K.box(P, 0, delka(O2, B), -0.06, 0.02, DNO, 1.1, K.sv(PRIZEMI, 0.86)); K.box(V, 0, delka(N1, O1), -0.06, 0.02, DNO, 1.1, K.sv(PRIZEMI, 0.86));
  K.box(P, 0.05, 0.17, -0.14, -0.02, 0.3, E0, '#8a857c');          // svod u odskoku
  for (const p of [4.35, 7.4, 10.45, 13.5, 16.55]) {
    okna3(N1, O1, [8.4], 2.3, [[p + 0.1, p + 2.4]]);
    balkon(V, 8.4, 3.7, 1.15, p, CERVENA, { plne: true });
  }
  okap(O2, B, 19.85); okap(N1, O1, 19.85);
  // Foersterova a dvůr (odhad)
  const E1 = [648.95, 2298.3], E2 = [651.95, 2293.17], I = [643.63, 2288.23], I2 = [640.3, 2282.63], W1 = [650.16, 2284.41], W2 = [655.28, 2287.49];
  zadni(E1, N1, 3, VSE); zadni(E2, E1, 2, VSE); zadni(I, W1, 2, VSE); zadni(I2, I, 2, VSE);
  K.dvere(G, E1, N1, 4.15, 1.4, 3.2, { h0: 0.2, barva: '#33291f', ram: '#6d564e', ramS: 0.2, od: 0.1 });
  // valbová střecha z trojúhelníků: hřeben R0 (u 1076) – J (nároží) – R2 (k Foersterově)
  const h = 19.8, aw = [1, G.P(0, 0, 22.4)[1], G.P(0, 0, h)[1], 0], R0 = [...mezi(B, I2, 0.68), 22.4], J = [644.4, 2294.2, 22.4], R2 = [...mezi(W1, W2, 0.5), 22.4];
  const v = (p) => [...p, h], pole = (...q) => {                  // vějíř trojúhelníků lícem nahoru
    for (let i = 1; i + 1 < q.length; i++) {
      const [a, b, c] = [q[0], q[i], q[i + 1]], pl = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      K.tri('R', G, a, pl > 0 ? b : c, pl > 0 ? c : b, TASKY, aw);
    }
  };
  pole(J, v(N1), v(O1), v(O2), v(B), R0); pole(J, v(E1), v(N1)); pole(J, v(E2), v(E1)); pole(J, R2, v(W2), v([654.59, 2288.73]), v([650.68, 2291.06]), v(E2));
  pole(J, R0, v(I2), v(I)); pole(J, v(I), v(W1), R2);
  K.tri('X', G, v(B), v(I2), R0, DVUR); K.tri('X', G, v(W1), v(W2), R2, DVUR);
  const D = stena(I2, I);                                          // nástavba u dvora
  K.box(D, 1.2, 5.6, 0.1, 3.9, 19.6, 22.5, '#ddd8ca', { top: '#c9cbca' });
}
