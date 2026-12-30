// Sadová 955, Karlovy Vary: samostatná vila ve svahu nad domy 958 a 956, od ulice skrytá. Fotka s jistotou není (možná je na
// jedné v pozadí kus šedé střechy a růžové stěny). Podle ortofota: členitá světle šedá valbová střecha s bílým čtvercem terasy
// uprostřed a třemi malými vikýři k jihu, terasa nad opěrnou zdí. Odhad podle vil Westendu: světle růžová omítka, bílé šambrány,
// dvě patra a podkroví. Kamenná podnož nahrazuje strmý svah, který je v terénu mapy vyhlazený.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1041.35, 1311.03), Q = w(1052.15, 1312.72), a = Math.atan2(Q[1] - O[1], Q[0] - O[0]), z = K.vyska(...O), G = K.ramec(O[0], O[1], z, a);
  const P = K.pudorys(0, G, 1.0), DNO = Math.min(M.b - z, -0.6), S = 3.6, E = S + 7.4;
  const ZED = '#e8cfc6', BILA = '#f4efe8', KAMEN = '#a39a8a', STR = '#a4abb1', SKLO = '#4b5763';
  K.hranol(G, P, DNO, S, KAMEN, { vicko: false });
  K.hranol(G, P, S, E, ZED, { vicko: STR, vickoBuf: 'R' });
  K.rimsa(G, P, S - 0.1, 0.25, 0.12, BILA); K.rimsa(G, P, S + 3.7, 0.2, 0.1, BILA); K.rimsa(G, P, E - 0.4, 0.4, 0.4, BILA);
  for (const e of K.hrany(G, P)) {
    if (e.L < 1.8) continue;
    const n = Math.max(1, Math.round(e.L / 2.7));
    K.okna(G, e.A, e.B, { pocet: n, okraj: n > 1 ? 0.9 : 0.4, sirka: 1.05, rady: [[S + 0.9, S + 2.8], [S + 4.6, S + 6.4]], sklo: SKLO, ram: BILA, ramS: 0.15, pricle: true });
  }
  // valbová střecha po obrysu, nahoře světlá terasa s nízkou atikou
  const A = K.ccw(K.odsad(P, 0.45)), I = K.odsad(P, -2.3), n = A.length, V = E + 3.2;
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; K.quad('R', G, [...A[i], E], [...A[j], E], [...I[j], V], [...I[i], V], STR, [1, G.P(0, 0, V)[1], G.P(0, 0, E)[1], 0]); }
  K.deska(G, I, V, '#d9dbda', { buf: 'R' });
  const jih = K.hrany(G, P).reduce((b, e) => (e.n[1] < -0.7 && e.L > b.L ? e : b), { L: 0 });
  if (jih.L) {                                                                   // tři malé vikýře k jihu
    const d = [(jih.B[0] - jih.A[0]) / jih.L, (jih.B[1] - jih.A[1]) / jih.L], H = G.sub(jih.A[0], jih.A[1], Math.atan2(d[1], d[0]));
    for (const k of [0.2, 0.5, 0.8]) {
      const u = jih.L * k;
      K.box(H, u - 0.55, u + 0.55, 0.5, 2.2, E + 0.4, E + 1.9, BILA);
      K.okna(H, [u - 0.55, 0.5], [u + 0.55, 0.5], { pocet: 1, sirka: 0.65, okraj: 0.1, rady: [[E + 0.7, E + 1.7]], sklo: SKLO, ram: null, parapet: false });
      K.sedlo(H, u - 0.55, u + 0.55, 0.45, 2.8, E + 1.9, 0.6, STR, { osa: 't', presah: 0.12, stit: BILA, tasky: false });
    }
  }
  const [cs, ct] = P.reduce((q, p) => [q[0] + p[0] / P.length, q[1] + p[1] / P.length], [0, 0]);
  K.box(G, cs - 2.2, cs - 1.6, ct - 0.4, ct + 0.4, V - 0.3, V + 1.4, '#cfc4b8', { top: '#4a4642' });
}
