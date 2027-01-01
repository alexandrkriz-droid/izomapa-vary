// Nižší křídlo hotelu Savoy Westend (bez adresy, Petra Velikého): přízemní až dvoupodlažní stavba na skoro čtvercovém půdorysu
// přilepená k severní straně vily Savoy. Plochá valbová střecha z šedého falcovaného plechu s krátkým hřebenem, malý vikýř na VSV,
// zaoblené nároží u kulaté věžičky Savoye, na VSV dvě bílé markýzy nad terasou.
// Tvar střechy, výšky a markýzy podle ortofota a laseru (okap ~7,2 m, hřeben ~9 m nad dvorem na ZJZ, na VSV je terén o ~2 m výš).
// Fasády bez fotky: odhad ve stylu Savoye (světle zelená s bílými pásy, obloukové otvory v přízemí).
export default function (M, K) {
  const G = K.svet, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const ZEL = '#b3c4a6', BILA = '#efede4', SOKL = '#8d9188', PLECH = '#6a7376', SKLO = '#3e4a58';
  const P = K.pudorys(0, G, 0.5), E = 7.2, V = 1.9;
  const Q = K.ccw([w(1015.8, 1178.0), w(1029.2, 1157.9), w(1047.11, 1167.6), w(1035.96, 1188.1)]);
  K.hranol(G, P, K.dno, 0.9, SOKL, { vicko: false });
  K.hranol(G, P, 0.9, E, ZEL, { vicko: false });
  for (const e of K.hrany(G, P)) {
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], X = (u, h) => [e.A[0] + d[0] * u + e.n[0] * 0.03, e.A[1] + d[1] * u + e.n[1] * 0.03, h];
    for (let h = 1.3; h < E - 0.8; h += 0.8) K.quad('X', G, X(0, h), X(e.L, h), X(e.L, h + 0.28), X(0, h + 0.28), BILA);
    if (e.L < 4 || e.sv === 'JV' || (e.n[0] > 0.2 && e.n[1] < -0.5)) continue;           // ke zdi Savoye bez oken
    K.okna(G, e.A, e.B, { rozestup: 3.3, sirka: 1.6, rady: [[1.2, 2.9]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.22, okraj: 1.2, od: 0.06 });
    K.okna(G, e.A, e.B, { rozestup: 3.3, sirka: 1.2, rady: [[4.7, 6.1]], sklo: SKLO, ram: BILA, ramS: 0.18, okraj: 1.2, od: 0.06 });
  }
  K.rimsa(G, P, 4.0, 0.28, 0.14, BILA);
  K.rimsa(G, P, E - 0.45, 0.45, 0.4, BILA);
  // valbová střecha nad čtyřúhelníkem s krátkým hřebenem
  const O = K.odsad(Q, 0.5), H1 = w(1029.9, 1177.4), H2 = w(1033.3, 1170.3), T = G.P(0, 0, E + V)[1], D = G.P(0, 0, E)[1], aw = [0, T, D, 0];
  const bliz = (p) => (Math.hypot(p[0] - H1[0], p[1] - H1[1]) < Math.hypot(p[0] - H2[0], p[1] - H2[1]) ? H1 : H2);
  for (let i = 0; i < 4; i++) {
    const A = O[i], B = O[(i + 1) % 4], a = bliz(A), b = bliz(B);
    if (a === b) K.tri('R', G, [...A, E], [...B, E], [...a, E + V], PLECH, aw); else K.quad('R', G, [...A, E], [...B, E], [...b, E + V], [...a, E + V], PLECH, aw);
    K.tram(G, [...A, E + 0.04], [...a, E + V + 0.04], 0.16, 0.1, '#535c5f');                // nároží
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = Math.round(L / 1.5);              // drážky plechu
    for (let k = 1; k < n; k++) {
      const u = k / n, z = [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u], o = a === b ? [a[0], a[1]] : [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
      K.tram(G, [...z, E + 0.02], [z[0] + (o[0] - z[0]) * 0.97, z[1] + (o[1] - z[1]) * 0.97, E + V * 0.97 + 0.02], 0.06, 0.05, '#5d6669');
    }
  }
  K.tram(G, [...H1, E + V + 0.05], [...H2, E + V + 0.05], 0.2, 0.12, '#535c5f');
  // malý vikýř a bílé markýzy na VSV straně
  const a = Math.atan2(20.5, -11.15), N = G.sub(...w(1047.11, 1167.6), a);                   // s podél VSV hrany k S, ven = −t
  K.box(N, 5.2, 7.4, 1.9, 3.6, E + 0.3, E + 1.35, '#59646a', { top: '#7c868a' });
  for (const [s0, s1] of [[9.2, 14.2], [16.2, 22.2]]) {
    const g = Math.max(...[s0, s1].map((s) => K.vyskaF(N, s, -1.5)));
    K.quad('X', N, [s0, -0.05, g + 3.4], [s1, -0.05, g + 3.4], [s1, -2.9, g + 2.7], [s0, -2.9, g + 2.7], '#eceae2');
    K.box(N, s0, s1, -2.95, -2.85, g + 2.4, g + 2.72, '#dedbd0');
    for (const s of [s0 + 0.1, s1 - 0.1]) K.box(N, s - 0.05, s + 0.05, -2.9, -2.8, g - 0.5, g + 2.5, '#7d8389');
  }
}
