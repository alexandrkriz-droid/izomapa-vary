// Slovenská 477 – nižší spojovací křídlo školy: krémová dvoupodlažní fasáda na načervenalém soklu, atika a na ploché střeše
// trávník v kamenném lemu (zelená terasa). Podle fotek 003 a 016, orta a laseru (atika 9,4 m nad dvorem).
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
  const F = K.F.sub(0, 0, 0, zd), P = ring(F, '0fcb'), E = 8.7;
  K.hranol(F, P, DNO, 1.7, SOKL, { vicko: false }); K.hranol(F, P, 1.7, E, KREM, { vicko: '#c3baa8' });
  K.rimsa(F, P, 1.6, 0.2, 0.1, LEM); K.rimsa(F, P, 5.0, 0.35, 0.14, LEM); K.rimsa(F, P, 8.0, 0.35, 0.28, LEM);
  for (const q of K.hrany(F, P)) {                                                                            // atika
    const Q = F.sub(q.A[0], q.A[1], Math.atan2(q.B[1] - q.A[1], q.B[0] - q.A[0]));
    K.box(Q, 0, q.L, 0, 0.4, E, 9.4, KREM, { top: '#d9d0bd' });
    if (q.L < 12) continue;
    const jih = ['J', 'JZ', 'JV'].includes(q.sv), n = jih ? 4 : 9, poz = Array.from({ length: n }, (_, i) => q.L * (i + 0.5) / n);
    if (jih) K.pasy(F, q.A, q.B, 1.8, 4.9, 0.6, SPARA, { od: 0.02 });
    K.okna(F, q.A, q.B, { pozice: poz, pocet: n, sirka: jih ? 1.1 : 0.75, rady: jih ? [[2.4, 4.3], [5.9, 7.7]] : [[2.7, 3.8], [6.0, 7.4]], sklo: SKLO, ram: LEM, ramS: 0.18, pricle: jih ? LEM : null });
    if (jih) for (const u of poz) for (const h of [4.55, 7.88]) K.box(Q, u - 0.8, u + 0.8, -0.22, 0, h, h + 0.16, LEM);
  }
  const c = K.odsad(P, -1.6).map(([s, t]) => [s * 0.92, t]);
  K.deska(F, c, E + 0.12, '#6f8a4c');
  K.rimsa(F, c, E, 0.13, 0.12, '#d9d0bd');
}
