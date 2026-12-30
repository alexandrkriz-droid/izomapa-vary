// Slovenská 2013 – přízemní restaurace s podkrovím u řeky: podélné křídlo a příčná loď se štíty k jihu a severu, červené tašky,
// na jižním svahu tmavší pultový vikýř, komín na západě, dlážděná zahrádka se slunečníkem. Podle orta a laseru (hřeben 7,7 m);
// barva fasády, dřevěné štíty a okna jsou odhad bez fotky.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  // půdorys z dat podle začátku oid v rámci G
  const ring = (G, o, tol = 0.3) => K.zjednodus(K.ccw(M.data.budovy.find((b) => b.oid.startsWith(o)).ring.map(([x, y]) => G.st(...w(x, y)))), tol);
  const F = K.F, P = ring(F, '4c5e'), ZED = '#e8dcc3', SOKL = '#978b7c', TASKY = '#a9553a', HNEDA = '#6f4a3e', DREVO = '#6d4a35', SKLO = '#39434f', BILA = '#f3efe5', E = 4.1;   // s k východu, t k severu
  K.hranol(F, P, K.dno, 0.5, SOKL, { vicko: false }); K.hranol(F, P, 0.5, E, ZED, { vicko: TASKY });
  K.sedlo(F, -12.2, 12.1, -5.3, 5.0, E, 3.6, TASKY, { presah: 0.7, stit: DREVO });
  K.sedlo(F, -9.55, -1.25, -8.8, 8.8, E, 3.1, TASKY, { osa: 't', presah: 0.7, stit: DREVO });
  const o = { sklo: SKLO, ram: BILA, ramS: 0.14, pricle: BILA };
  for (const q of K.hrany(F, P)) if (q.L > 2.4) K.okna(F, q.A, q.B, { rozestup: 2.6, okraj: 0.8, sirka: 1.4, rady: [[1.2, 2.9]], ...o });
  for (const [A, B] of [[[-9.6, -8.8], [-1.3, -8.8]], [[-1.2, 8.8], [-9.5, 8.8]], [[-12.2, 5], [-12.2, -5.3]], [[12.1, -5.3], [12.1, 4.9]]]) K.okna(F, A, B, { pocet: 1, sirka: 1.5, rady: [[4.6, 5.8]], ...o });
  // pultové vikýře: široký na jihu, menší na severu
  K.box(F, 0.4, 5.4, -4.6, -1.2, E, 5.9, ZED); K.quad('R', F, [0.1, -5.0, 5.85], [5.7, -5.0, 5.85], [5.7, -0.4, 7.45], [0.1, -0.4, 7.45], HNEDA);
  for (const s of [0.4, 5.4]) K.tri('X', F, [s, -4.6, 5.9], [s, -1.2, 5.9], [s, -1.2, 7.1], ZED);
  K.okna(F, [0.4, -4.6], [5.4, -4.6], { pocet: 3, okraj: 0.5, sirka: 1.1, rady: [[4.75, 5.65]], ...o });
  K.box(F, -0.4, 2.2, 1.2, 3.6, E, 6.1, ZED); K.quad('R', F, [-0.6, 0.2, 7.5], [2.4, 0.2, 7.5], [2.4, 4.0, 6.05], [-0.6, 4.0, 6.05], HNEDA);
  K.box(F, -11.4, -10.6, 1.0, 1.8, E + 1, 8.7, '#b0644c', { top: '#5a5450' }); K.box(F, 6.6, 7.8, -2.2, -0.6, 5.8, 7.4, '#c9cbcb');
  // zahrádka na západě
  const hz = (s, t) => K.vyskaF(F, s, t), hp = Math.max(hz(-13, 4), hz(-19, 4), hz(-13, -4), hz(-19, -4)) + 0.08;
  K.box(F, -19.5, -12.2, -4.5, 4.6, K.dno, hp, '#a99c8c');
  K.box(F, -15.55, -15.45, 2.45, 2.55, hp, hp + 2.4, DREVO); K.jehlan(F, -15.5, 2.5, 1.9, 0, hp + 2.0, hp + 2.8, 8, '#ece8dd', { buf: 'X' });
  for (const [s, t] of [[-15.5, -1.8], [-17.8, -0.2], [-14, -3.2]]) { K.box(F, s - 0.9, s + 0.9, t - 0.4, t + 0.4, hp + 0.65, hp + 0.75, DREVO); for (const d of [-0.8, 0.6]) K.box(F, s - 0.9, s + 0.9, t + d, t + d + 0.25, hp + 0.35, hp + 0.45, DREVO); }
}
