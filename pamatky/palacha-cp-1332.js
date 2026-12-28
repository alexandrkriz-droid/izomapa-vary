// Nábřeží Jana Palacha 1332: nárožní činžák na severním konci řady (nábřeží u trati × Jateční), průčelí k severozápadu.
// ODHAD vzhledu fasády: opravená krémová omítka jako soused na rohu Foersterovy, přízemí + 4 patra, římsa nad přízemím a hlavní římsa,
// zkosené nároží s jednou osou. Střecha podle ortofota (jisté): nízká tmavě šedá plechová se 3 velkými hranatými nástavbami, komínem
// a prosklenou nástavbou u dvora. Výšky podle laseru (okap ~23,2 m, střecha do ~25,5 m nad ulicí).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ZU = -19.7;                                                // úroveň chodníku na nábřeží před severozápadním průčelím (ulice tu klesá)
  const G = K.ramec(-OX, -OY, ZU, 0);                              // s, t = světové souřadnice z dat, h nad chodníkem
  const DNO = Math.min(K.dno + M.g - ZU, -0.8), RING = M.data.budovy[0].ring;
  const A = [690.49, 2344.98], B = [673.09, 2333.35], N = [694.85, 2343.97], N2 = [696.62, 2341.0], Y = [680.97, 2320.19], Y2 = [686.31, 2323.79];
  const ZED = '#e4dac2', PRIZEMI = '#c9b9a4', STUK = '#f1ebdd', DVUR = '#d9cfb8', STRECHA = '#50555b', SKLO = '#46525f', BILA = '#f2efe8';
  const E0 = 23.2;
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

  K.hranol(G, RING, DNO, 5.7, PRIZEMI, { vicko: false });
  K.hranol(G, RING, 5.7, E0, ZED, { vicko: STRECHA });
  const RADY = [[7.1, 9.2], [11.1, 13.2], [15.1, 17.1], [18.9, 20.7]], VSE = [[2.9, 4.9], ...RADY];
  for (const [P, Q, n] of [[A, B, 7], [N, A, 1], [N2, N, 1]]) {
    const E = stena(P, Q), L = delka(P, Q);
    K.okna(G, P, Q, { pocet: n, sirka: 1.25, okraj: 0.9, rady: VSE, sklo: SKLO, ram: STUK, ramS: 0.16, pricle: BILA });
    K.box(E, 0, L, -0.1, 0.02, DNO, 1.9, '#8e857a');
    K.box(E, 0, L, -0.22, 0, 5.6, 5.95, STUK); K.box(E, 0, L, -0.3, 0, 22.0, 22.4, STUK); K.box(E, 0, L, -0.55, 0, 22.6, 23.05, STUK, { top: STRECHA });
  }
  K.dvere(G, N, A, delka(N, A) / 2, 1.6, 3.9, { h0: 0.2, barva: '#4a3426', ram: STUK, ramS: 0.25, od: 0.16 });
  zadni(Y, Y2, 2, RADY); zadni([685.34, 2325.23], [690.39, 2328.4], 1, RADY);
  // střecha: pultová plocha od průčelí k hřebeni a mírný spád ke dvoru
  const F = stena(A, B), LF = delka(A, B), bod = (u, t) => F.xy(u, t).map((q, i) => q + [OX, OY][i]);
  const h = 23.2, H = 25.0, aw = [1, G.P(0, 0, H)[1], G.P(0, 0, h)[1], 0], R1 = [...bod(1.5, 6.2), H], R0 = [...mezi(B, Y, 0.42), H];
  const v = (p) => [...p, h], pole = (...q) => {                  // vějíř trojúhelníků lícem nahoru
    for (let i = 1; i + 1 < q.length; i++) {
      const [a, b, c] = [q[0], q[i], q[i + 1]], pl = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      K.tri('R', G, a, pl > 0 ? b : c, pl > 0 ? c : b, STRECHA, aw);
    }
  };
  pole(R1, v(A), v(B), R0); pole(R1, v(N), v(A)); pole(R1, v(N2), v(N)); pole(R1, v([690.4, 2337.39]), v(N2)); pole(R1, v([692.37, 2334.04]), v([690.4, 2337.39]));
  pole(R1, R0, v([688.42, 2331.75]), v([692.37, 2334.04])); pole(R0, v([690.39, 2328.4]), v([688.42, 2331.75])); pole(R0, v([685.34, 2325.23]), v([690.39, 2328.4]));
  pole(R0, v(Y), v(Y2), v([685.34, 2325.23]));
  K.tri('X', G, v(B), v(Y), R0, DVUR);
  for (const u of [2.7, 7.5, 14.5]) K.box(F, LF - u - 1.8, LF - u + 1.8, 1.7, 5.1, 23.3, 25.5, '#6d7277', { top: '#858b90' });
  K.box(F, LF - 17.9, LF - 16.9, 2.4, 4.2, 23.4, 26.4, '#b3a78e', { top: '#5a5650' });
  K.box(F, LF - 4.6, LF - 0.6, 10.2, 13.8, 23.1, 24.7, '#9a958a', { top: '#c9c3b2' });   // prosklená nástavba u dvora
  for (let i = 0; i < 6; i++) K.box(F, LF - 4.5 + i * 0.68, LF - 4.35 + i * 0.68, 10.2, 13.8, 24.7, 24.78, '#7c776c');
}
