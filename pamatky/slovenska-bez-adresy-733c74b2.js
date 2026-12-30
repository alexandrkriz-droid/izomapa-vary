// Slovenská, mezinárodní škola (dříve Toscana) – východní část areálu: bílá historická budova podél silnice (dvě podlaží na
// béžovém soklu, štíty s tmavým dřevem na obou koncích i uprostřed k silnici, břidlicová střecha se 7 vikýřky do dvora),
// prosklený krček a krémový třípodlažní pavilon s francouzskými okny. Podle fotek 001, 003, 016, orta a laseru (hřeben 14 m).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  // půdorys z dat podle začátku oid v rámci G
  const ring = (G, o, tol = 0.3) => K.zjednodus(K.ccw(M.data.budovy.find((b) => b.oid.startsWith(o)).ring.map(([x, y]) => G.st(...w(x, y)))), tol);
  const BILA = '#f1eee6', KREM = '#e6d0a4', SPARA = '#cdb688', LEM = '#f3efe4', SOKL = '#c0a283', DREVO = '#55302a', STRECHA = '#565b64', PLECH = '#8b949c';
  const SKLO = '#39434f', MRIZ = '#4a4640';
  // příčný štít nad hranou A -> B (vnějšek vpravo): sedlová střecha hloubky d a tmavý dřevěný trojúhelník ve vrcholu
  const stit = (G, A, B, e, v, d, zed) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), a = Math.atan2(B[1] - A[1], B[0] - A[0]), Q = G.sub((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, a), k = 0.42, x = L / 2 * (1 - k);
    K.sedlo(Q, -L / 2, L / 2, 0, d, e, v, STRECHA, { osa: 't', presah: 0.55, stit: zed });
    K.profil(Q, [-L / 2, 0], [L / 2, 0], [[L / 2 - x, e + v * k], [L / 2 + x, e + v * k], [L / 2, e + v - 0.12]], 0.22, DREVO, { od: 0 });
    K.box(Q, -x - 0.1, x + 0.1, -0.3, 0, e + v * k - 0.15, e + v * k + 0.08, K.sv(DREVO, 1.3));
  };
  // francouzská okna s kovovým zábradlím a nadokenní římsou
  const franc = (G, A, B, poz, rady) => {
    const a = Math.atan2(B[1] - A[1], B[0] - A[0]), Q = G.sub(A[0], A[1], a);
    K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka: 1.05, rady, sklo: SKLO, ram: LEM, ramS: 0.2, parapet: false, pricle: LEM });
    for (const u of poz) for (const [h0, h1] of rady) {
      K.box(Q, u - 0.85, u + 0.85, -0.26, 0, h1 + 0.24, h1 + 0.42, LEM);
      K.box(Q, u - 0.72, u + 0.72, -0.3, -0.22, h0 + 0.82, h0 + 0.92, MRIZ);
      K.box(Q, u - 0.72, u + 0.72, -0.3, 0, h0 - 0.05, h0 + 0.05, MRIZ);
      for (const x of [-0.7, -0.35, 0, 0.35, 0.7]) K.box(Q, u + x - 0.03, u + x + 0.03, -0.3, -0.24, h0, h0 + 0.85, MRIZ);
    }
  };
  // krémový třípodlažní pavilon na půdorysu P: spáry, kordony, okna na všech delších hranách
  const PRADY = [[0.9, 3.0], [4.4, 6.5], [7.9, 9.8]];
  const pavilon = (G, P, e, dno, vyn = () => false) => {
    K.hranol(G, P, dno, 0.6, SOKL, { vicko: false }); K.hranol(G, P, 0.6, e, KREM, { vicko: STRECHA });
    for (const [h, v] of [[3.65, 0.3], [7.1, 0.3], [e - 0.35, 0.35]]) K.rimsa(G, P, h, v, 0.12, LEM);
    for (const q of K.hrany(G, P)) {
      if (q.L < 2.4 || vyn(q)) continue;
      if (q.divak > -0.3) K.pasy(G, q.A, q.B, 0.6, e - 0.4, 0.62, SPARA, { od: 0.02 });
      const n = Math.max(1, Math.round(q.L / 2.9)), poz = Array.from({ length: n }, (_, i) => q.L * (i + 0.5) / n);
      if (q.divak > -0.3) franc(G, q.A, q.B, poz, PRADY);
      else K.okna(G, q.A, q.B, { pozice: poz, pocet: n, sirka: 1.05, rady: PRADY, sklo: SKLO, ram: LEM, parapet: false });
    }
  };
  // společná výšková úroveň celého areálu = dvůr mezi pavilony (všechny tři modely školy na ni navazují stejnými římsami)
  const zd = K.vyska(...w(1326, -59)) - M.g, DNO = K.dno - zd - 0.5;
  const F = K.F.sub(0, 0, 0, zd);
  // ===== bílá budova: rámec od JZ rohu (dvůr), s podél silnice k východu, t k silnici
  const O = w(1328.05, -55.18), G = K.svet.sub(O[0], O[1], Math.atan2(-9.62, 29.42), zd), P = ring(G, '733c', 0.35), L = 31, D = 10.5, E = 9.8;
  K.hranol(G, P, DNO, 1.9, SOKL, { vicko: false }); K.hranol(G, P, 1.9, E, BILA, { vicko: STRECHA });
  K.rimsa(G, P, 1.75, 0.2, 0.12, LEM); K.rimsa(G, P, 5.35, 0.3, 0.16, LEM); K.rimsa(G, P, E - 0.95, 0.4, 0.3, LEM);
  const RADY = [[2.5, 4.6], [6.2, 8.2]];
  const osy = (A, B, poz) => {
    K.pasy(G, A, B, 1.9, 5.3, 0.6, '#d5d2ca', { od: 0.02 });
    K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka: 1.1, rady: RADY, sklo: SKLO, ram: LEM, ramS: 0.18, pricle: LEM });
    const Q = G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));
    for (const u of poz) K.box(Q, u - 0.85, u + 0.85, -0.24, 0, 4.85, 5.05, LEM);
  };
  const S0 = [0, 0], S1 = [L, 0];
  osy(S0, S1, [1.7, 4.7, 8.2, 10.9, 13.6, 16.3, 19.0, 21.7, 26.2, 29.2]);                                  // do dvora
  osy([L, 0.05], [L, D], [2.0, 5.25, 8.5]);                                                                  // východní štít
  for (const q of K.hrany(G, P)) if (q.L > 4 && q.n[1] > 0.8) osy(q.A, q.B, q.L > 9 ? [1.6, 4.6, 7.6, 10.2] : [q.L * 0.27, q.L * 0.73]);   // k silnici
  K.sedlo(G, 0, L, 0, D, E, 4.3, STRECHA, { presah: 0.6, stit: BILA });
  const dr = (A, B) => { const Q = G.sub((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, Math.atan2(B[1] - A[1], B[0] - A[0])), k = 0.55, x = D / 2 * (1 - k);
    K.profil(Q, [-D / 2, 0], [D / 2, 0], [[D / 2 - x, E + 4.3 * k], [D / 2 + x, E + 4.3 * k], [D / 2, E + 4.15]], 0.25, DREVO, { od: 0 }); };
  dr([L, 0], [L, D]); dr([0, D], [0, 0]);
  K.okna(G, [L, 0], [L, D], { pozice: [4.4, 6.1], pocet: 2, sirka: 1.0, rady: [[10.1, 11.9]], sklo: SKLO, ram: LEM });
  for (const [A, B] of [[S0, [6.5, 0]], [[24.5, 0], S1], [[6.2, D + 0.1], [0, D]], [[19.3, 11.3], [11.7, 11.3]], [[L, D], [24.6, D - 0.2]]]) {
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]);
    stit(G, A, B, E + 0.6, 3.5, 5.2, BILA);
    K.quad('X', G, [...A, E - 0.3], [...B, E - 0.3], [...B, E + 0.6], [...A, E + 0.6], BILA);
    K.okna(G, A, B, { pozice: [l / 2 - 0.75, l / 2 + 0.75], pocet: 2, sirka: 0.95, rady: [[9.85, 11.4]], sklo: SKLO, ram: LEM });
  }
  for (let i = 0; i < 7; i++) K.vikyr(G, 8.6 + i * 2.3, 1.2, Math.PI, 1.25, 2.2, E + 0.7, 1.0, '#6a6f77', STRECHA);
  for (const [s, t] of [[7.6, 7.4], [22.4, 7.2]]) K.box(G, s, s + 0.9, t, t + 0.7, E + 1.5, E + 4.8, BILA, { top: '#6d6a66' });
  K.box(G, 1.2, 5.4, -2.0, 0, DNO, 0.9, SOKL, { top: '#cbb9a2' });                                       // schodiště s terasou do dvora

  // ===== pavilon 29553a3b (rámec K.F: s k severu, t k západu)
  const E2 = 10.4, V = ring(F, '29553', 0.8);
  pavilon(F, V, E2, DNO);
  K.sedlo(F, -18.6, 4.0, -16.9, -2.2, E2, 3.2, STRECHA, { valba: [5, 5], presah: 0.55 });
  stit(F, [-13.6, -17.4], [-8.4, -17.4], E2, 2.7, 7.5, KREM); stit(F, [-4.4, -17.2], [2.0, -17.7], E2, 2.8, 7.5, KREM);
  stit(F, [4.1, -2.0], [-2.1, -1.4], E2, 2.7, 7.5, KREM); stit(F, [-8.4, -1.9], [-14.6, -1.4], E2, 2.7, 7.5, KREM);
  stit(F, [-19.3, -6.6], [-19.3, -12.6], E2, 2.7, 7.5, KREM);
  for (const h of [3.7, 7.1]) {                                                                              // balkony mezi východními rizality
    K.box(F, -8.4, -4.4, -17.5, -16, h, h + 0.25, LEM); K.box(F, -8.4, -4.4, -17.5, -17.42, h + 1.05, h + 1.15, MRIZ);
    for (let s = -8.2; s < -4.4; s += 0.42) K.box(F, s - 0.03, s + 0.03, -17.5, -17.43, h + 0.25, h + 1.05, MRIZ);
  }
  for (let i = 0; i < 5; i++) K.valec(F, -9 + i * 1.6, -8.2, 0.16, E2 + 2.4, E2 + 4.0, 6, '#9aa0a5');        // komínky vzduchotechniky
  K.box(F, -3.2, -2.0, -6.4, -5.7, E2 + 1.2, E2 + 4.0, BILA);

  // ===== prosklený krček 5da6dd45 v patře nad průchodem
  const C = ring(F, '5da6');
  K.hranol(F, C, DNO, 3.5, KREM, { vicko: false }); K.hranol(F, C, 3.5, 7.6, '#7f93a0', { vicko: '#767c82' });
  for (const h of [3.5, 5.5, 7.4]) K.rimsa(F, C, h, 0.22, 0.08, LEM);
  for (const q of K.hrany(F, C)) if (q.L > 3) K.pilastry(F, q.A, q.B, [0.1, q.L / 3, q.L * 2 / 3, q.L - 0.1], 0.12, 0.1, 3.5, 7.6, LEM);
}
