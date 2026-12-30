// Slovenská, dřevěná terasa mezi tenisovým kurtem a hotelem Gejzírpark: není to dům (v datech chybně budova 9 m), ale nízká
// prkenná plošina s vínovým zábradlím a dvěma stupni lavic ke kurtu. Podle fotky 002 a orta.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  // půdorys z dat podle začátku oid v rámci G
  const ring = (G, o, tol = 0.3) => K.zjednodus(K.ccw(M.data.budovy.find((b) => b.oid.startsWith(o)).ring.map(([x, y]) => G.st(...w(x, y)))), tol);
  const F = K.svet.sub(...w(1041.63, -32.82), 1.3233), P = ring(F, 'ee81'), VINO = '#5e2a31', PRKNO = '#8a6a54', BET = '#a59f95';      // s k severu, t ke kurtu (západ)
  const hs = [-15, -8, 0, 8, 15].map((s) => K.vyskaF(F, s, -0.5)), h = Math.max(...hs) + 0.3;
  K.hranol(F, P, K.dno - 0.5, h, BET, { vicko: PRKNO });
  for (let t = -0.8; t < 1.5; t += 0.45) K.box(F, -17.6, 17.2, t, t + 0.06, h, h + 0.02, K.sv(PRKNO, 0.8));
  K.box(F, -17.7, 17.3, 1.45, 1.57, h + 0.85, h + 0.98, VINO); K.box(F, -17.7, 17.3, 1.45, 1.55, h + 0.1, h + 0.2, VINO);
  for (let s = -17.6; s < 17.3; s += 0.5) K.box(F, s - 0.11, s + 0.11, 1.46, 1.54, h + 0.1, h + 0.9, VINO);
  for (const [i, t] of [[0, 1.6], [1, 2.3]]) K.box(F, -17.6, 15.5, t, t + 0.6, K.dno - 0.5, h - 0.45 - i * 0.4, PRKNO, { top: K.sv(PRKNO, 1.12) });
  // místa d57c4411 a afe33f6d: v datech domky, na ortu trávník a zpevněná plocha – zůstává terén, jen nízké zídky u kurtu
  const zidka = (A, B, v) => { const n = Math.ceil(Math.hypot(B[0] - A[0], B[1] - A[1]) / 4), b = (k) => [A[0] + (B[0] - A[0]) * k / n, A[1] + (B[1] - A[1]) * k / n];
    for (let k = 0; k < n; k++) { const p = b(k), q = b(k + 1); K.tram(F, [...p, K.vyskaF(F, ...p) + v / 2 - 0.3], [...q, K.vyskaF(F, ...q) + v / 2 - 0.3], 0.35, v + 0.6, BET); } };
  const hr = (o) => K.hrany(F, ring(F, o, 0.8)).filter((e) => e.L > 1.5), A0 = hr('afe3'), D0 = hr('d57c');
  for (const e of A0) if (e.n[1] < -0.8 || e.n[0] < -0.8) zidka(e.A, e.B, 0.6);                              // ke kurtu a na jižním konci
  for (const e of D0) if (e.n[0] < -0.8) zidka(e.A, e.B, 0.5);
}
