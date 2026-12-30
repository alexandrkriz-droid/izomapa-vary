// Slovenská, mezinárodní škola – západní část areálu: krémové křídlo podél silnice (břidlicová střecha se štíty a vikýři
// k silnici, do dvora tři široké vikýře s plechovou střechou), krček s plochou střechou, krémový pavilon u řeky s francouzskými
// okny a štíty s tmavým dřevem a nízké křídlo na západě. Podle fotek 001, 003, 016, orta a laseru (hřeben 14 m, pavilon 13 m).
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
  const G = K.F.sub(0, 0, 0, zd);
  // ===== křídlo podél silnice
  const P = ring(G, 'dc68'), E = 9.4, s0 = -0.85, s1 = 21.4, t0 = 7.5, t1 = 16;
  K.hranol(G, P, DNO, 1.7, SOKL, { vicko: false }); K.hranol(G, P, 1.7, E, KREM, { vicko: STRECHA });
  K.rimsa(G, P, 1.6, 0.2, 0.1, LEM); K.rimsa(G, P, 5.0, 0.3, 0.14, LEM); K.rimsa(G, P, E - 0.4, 0.4, 0.28, LEM);
  for (const q of K.hrany(G, P)) {
    if (q.L < 5 || q.n[0] > 0.8) continue;
    const n = Math.round(q.L / 2.75), poz = Array.from({ length: n }, (_, i) => q.L * (i + 0.5) / n);
    if (q.divak > 0) K.pasy(G, q.A, q.B, 1.8, 4.9, 0.6, SPARA, { od: 0.02 });
    K.okna(G, q.A, q.B, { pozice: poz, pocet: n, sirka: 1.1, rady: [[2.4, 4.3], [5.9, 8.0]], sklo: SKLO, ram: LEM, ramS: 0.18, pricle: q.divak > 0 ? LEM : null });
  }
  K.sedlo(G, s0, s1, t0, t1, E, 4.5, STRECHA, { presah: 0.4, stit: KREM });
  stit(G, [6.2, t1], [s0, t1], E, 3.6, 4.5, KREM); stit(G, [s1, t1], [14.6, t1], E, 3.6, 4.5, KREM);
  for (let i = 0; i < 4; i++) K.vikyr(G, 7.6 + i * 1.9, t1 - 1.0, 0, 1.3, 2.2, E + 0.9, 1.3, STRECHA, STRECHA);
  for (const [a, b] of [[s0 + 0.5, 6.2], [6.9, 13.3], [14.0, 20.7]]) {                                       // široké plechové vikýře do dvora
    K.box(G, a, b, t0 + 0.35, t0 + 4.0, E, 12.5, BILA);
    K.quad('R', G, [a - 0.2, t0, 12.45], [b + 0.2, t0, 12.45], [b + 0.2, t0 + 4.2, 13.5], [a - 0.2, t0 + 4.2, 13.5], PLECH);
    for (const s of [a, b]) K.tri('X', G, [s, t0 + 0.35, 12.5], [s, t0 + 4, 12.5], [s, t0 + 4, 13.4], BILA);
    for (let s = a + 0.6; s < b; s += 0.9) K.tram(G, [s, t0, 12.49], [s, t0 + 4.2, 13.54], 0.06, 0.08, K.sv(PLECH, 0.82));
    K.okna(G, [a, t0 + 0.35], [b, t0 + 0.35], { pocet: 3, okraj: 0.7, sirka: 1.3, rady: [[10.2, 12.0]], sklo: SKLO, ram: LEM });
  }
  // ===== nízké západní křídlo ebd43100: západní část s plechovou střechou, východní plochá
  const N = ring(G, 'ebd4');
  K.hranol(G, N, DNO, 3.9, KREM, { vicko: '#77796f' }); K.rimsa(G, N, 3.6, 0.35, 0.15, LEM);
  const Z = [N.reduce((a, q) => (q[0] + q[1] < a[0] + a[1] ? q : a)), [-10.6, 6.03], [-10.6, 13.3], N.reduce((a, q) => (q[0] - q[1] * 0.6 < a[0] - a[1] * 0.6 ? q : a))];
  K.hranol(G, Z, 3.9, 5.3, KREM, { vicko: PLECH });
  K.quad('R', G, [...Z[0], 5.35], [...Z[1], 5.35], [...Z[2], 5.95], [...Z[3], 5.95], PLECH);
  for (let k = 1; k < 12; k++) { const f = k / 12, m = (A, B, h) => [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, h]; K.tram(G, m(Z[0], Z[1], 5.38), m(Z[3], Z[2], 5.98), 0.06, 0.08, K.sv(PLECH, 0.82)); }
  for (const q of K.hrany(G, N)) if (q.L > 5 && q.divak > 0) K.okna(G, q.A, q.B, { rozestup: 3.0, okraj: 1.0, sirka: 1.5, rady: [[1.0, 2.9]], sklo: SKLO, ram: LEM });

  // ===== pavilon 767cd56f u řeky + severní přístavek a krček s plochou střechou
  const E2 = 10.2, V = ring(G, '767c', 0.8);
  pavilon(G, V, E2, DNO, (q) => q.n[1] > 0.8);
  K.sedlo(G, 1.9, 18.3, -15.9, 0.1, E2, 3.0, STRECHA, { valba: [6, 6], presah: 0.55 });
  stit(G, [6.0, -15.95], [12.2, -15.95], E2, 2.7, 8, KREM);
  stit(G, [1.6, -4.6], [1.6, -10.4], E2, 2.6, 8, KREM); stit(G, [18.4, -10.4], [18.4, -4.2], E2, 2.6, 8, KREM);
  for (const u of [6.0, 12.2]) K.pilastry(G, [0, -15.95], [20, -15.95], [u], 0.55, 0.1, 0.6, E2 - 0.4, LEM);
  K.box(G, 3.7, 16.7, 0.1, 3.7, E2, 10.8, KREM, { top: PLECH }); K.box(G, 4.2, 16.2, 0.5, 3.8, 10.8, 10.86, '#737b74');
  const C = ring(G, '101b');
  K.hranol(G, C, DNO, 10.8, KREM, { vicko: PLECH }); K.box(G, 8.1, 12.4, 3.2, 7.4, 10.8, 10.86, '#737b74');
  for (const q of K.hrany(G, C)) if (Math.abs(q.n[0]) > 0.8) K.okna(G, q.A, q.B, { pocet: 2, okraj: 0.5, sirka: 1.1, rady: PRADY, sklo: SKLO, ram: LEM });
  for (const [s, t] of [[7.2, -5.0], [12.6, -5.2]]) K.box(G, s, s + 1.6, t, t + 0.8, E2 + 1.8, E2 + 3.5, BILA, { top: '#b9b5ad' });   // komíny
}
