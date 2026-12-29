// Zahradní 2101: samostatný novější dům za linií ulice mezi 437 a 407. Hlavní znak je velká světle šedá plechová valba se
// zaobleným nárožím (orto, laser 404–406 m n. m.). Okrová fasáda s bílými svislými pásy, francouzská okna s balkony a šedá
// terasová římsa podle fotky z terasy Thermalu (2017); zadní a JV strana stejně, odhad. Krček k 437 je v modelu 437.
// Rámec G: s podél ulice od JV k SZ, t dozadu do svahu.
export default function (M, K) {
  const ZED = '#d3a068', PAS = '#f1ece0', BILA = '#f3eee4', SKLO = '#3f4a56', SOKL = '#a9a29a', PLECH = '#a3a8ad', SVETLY = '#b9bcbe', TMAVY = '#7d8287';
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  // h = m n. m. − 380 (přímo podle laseru); posun VZ srovná rámec s úrovní ulice v mapě (mapa má terén vyhlazený)
  const VZ = -8.7, O = [1152.55 - OX, 1403.39 - OY], G = K.ramec(O[0], O[1], VZ, Math.atan2(9.81, -12.54));
  const DNO = K.dno + M.g - VZ - 1;
  const okn = (A, B, rady, o = {}) => {                               // okna rovnoměrně po zdi
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), n = o.n || Math.max(1, Math.round(l / (o.roz || 2.6)));
    K.okna(G, A, B, { pozice: o.poz || Array.from({ length: n }, (_, i) => l * (i + 0.5) / n), pocet: o.poz ? o.poz.length : n, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, ...o.k });
  };
  const P = [[0.2, 0], [15.2, 0], [16.0, 0.8], [16.05, 15.6], [15.4, 16.2], [-0.4, 16.0], [-1.4, 14.8], [-1.75, 10.6], [-1.75, 6.6], [-1.1, 2.6]];
  K.hranol(G, P, DNO, 6.0, SOKL, { vicko: false }); K.hranol(G, P, 6.0, 23.7, ZED, { vicko: false });
  K.rimsa(G, P, 18.0, 0.35, 0.55, '#a9adb0'); K.rimsa(G, P, 23.35, 0.35, 0.35, BILA);
  // valba s oblými nárožími: okap po obvodu, hřeben rovnoběžný s ulicí
  const E = K.odsad(P, 0.7), H0 = [4.4, 7.4], H1 = [11.2, 7.4], HE = 23.7, HV = 26.1, n = E.length;
  for (let i = 0; i < n; i++) {
    const a = E[i], b = E[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dl = Math.abs(b[0] - a[0]) > 8;
    if (dl) { const [x, y] = a[0] < b[0] ? [H0, H1] : [H1, H0]; K.quad('R', G, [...a, HE], [...b, HE], [...y, HV], [...x, HV], m[1] > 7.4 ? SVETLY : PLECH); }
    else K.tri('R', G, [...a, HE], [...b, HE], [...(m[0] > 7.8 ? H1 : H0), HV], m[1] > 9 ? SVETLY : PLECH);
  }
  for (let s = 1.2; s < 15.6; s += 1.2) {                             // stojaté drážky plechu na dvou dlouhých plochách
    const k = Math.max(4.4, Math.min(11.2, s));
    K.tram(G, [s, 16.85, HE + 0.05], [k, 7.5, HV + 0.03], 0.08, 0.06, TMAVY); K.tram(G, [s, -0.65, HE + 0.05], [k, 7.3, HV + 0.03], 0.08, 0.06, TMAVY);
  }
  K.tram(G, [4.4, 7.4, HV + 0.05], [11.2, 7.4, HV + 0.05], 0.3, 0.16, '#d5d7d8');
  K.box(G, 9.4, 10.1, 8.3, 9.0, 25.4, 26.7, '#c4c6c6', { top: '#5d6165' }); K.box(G, 6.6, 6.95, 5.4, 5.75, 25, 26.3, '#c4c6c6');
  // fasády: bílé svislé pásy, francouzská okna s balkonky
  for (const e of K.hrany(G, P)) {
    if (e.L < 3.4) continue;
    const m = Math.max(1, Math.round(e.L / 3.1)), kr = e.L / m, zad = e.n[1] > 0.5;
    okn(e.A, e.B, [[7.4, 9.6], [11.0, 13.2], [14.6, 16.9], [18.7, 20.7], [21.3, 23.1]], { n: m, k: { sirka: 1.35, pricle: BILA } });
    K.pilastry(G, e.A, e.B, Array.from({ length: m + 1 }, (_, i) => Math.min(e.L - 0.2, Math.max(0.2, i * kr))), 0.4, 0.1, 6.0, 23.35, PAS);
    const Gz = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]));
    for (let i = 0; i < m; i++) for (const h of [14.6, 18.6, 21.2]) { const u = (i + 0.5) * kr; K.box(Gz, u - 1.0, u + 1.0, zad ? -0.5 : -0.8, 0, h - 0.15, h, '#b9bcbd'); K.box(Gz, u - 1.0, u + 1.0, zad ? -0.5 : -0.8, zad ? -0.44 : -0.74, h, h + 0.9, '#8f9599'); }
  }
}
