// Ondřejská 769: osamělý dům v lese ve svahu pod silnicí, severně od parku. ODHAD bez fotky: z ortofota velmi plochá střecha,
// západní polovina šedohnědá, východní tmavá s plechovými pláty, světlá jižní stěna; výška z laseru (440,5 m n. m., ~12 m nad
// středem terénu). Od údolí tři patra a suterén, od silnice dvě patra. Okna a barva fasády odhad podle stylu ulice.
// Rámec G: s podél západní stěny od S k J, t k silnici (V), h nad terénem u západní stěny.
export default function (M, K) {
  const w = (x, y) => [x - M.data.ram.x + M.ram.x, y - M.data.ram.y + M.ram.y];
  const [wA, wB, wC, wD] = [[1398.3, 1565.73], [1400.97, 1555.44], [1407.9, 1557.55], [1405.2, 1567.75]].map((q) => w(...q));       // nároží hlavní hmoty: A sever–ulice, B jih–ulice, C jih–dvůr, D sever–dvůr
  const ANG = Math.atan2(wB[1] - wA[1], wB[0] - wA[0]), ul = (k) => K.vyska(wA[0] + (wB[0] - wA[0]) * k + Math.sin(ANG) * 1.5, wA[1] + (wB[1] - wA[1]) * k - Math.cos(ANG) * 1.5);
  const Z = Math.min(ul(0.05), ul(0.95)), G = K.svet.sub(wA[0], wA[1], ANG, Z - M.g), DNO = Math.min(M.b - Z, 0) - 1.5;
  const [A, B, C, D] = [wA, wB, wC, wD].map((q) => G.st(...q)), L = B[0], P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  const lerp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], smer = (a, b) => G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0])), del = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  // střecha tažená mezi příčnými řezy ST = [[bod u ulice, bod u dvora], …]; prof = [[poloha 0–1, výška, barva pole k dalšímu bodu], …]
  const strecha = (ST, prof, stit, E) => {
    const pt = (i, [v, h]) => [...lerp(ST[i][0], ST[i][1], v), h], top = Math.max(...prof.map((q) => q[1]));
    for (let i = 0; i + 1 < ST.length; i++) for (let j = 0; j + 1 < prof.length; j++) K.quad('R', G, pt(i, prof[j]), pt(i + 1, prof[j]), pt(i + 1, prof[j + 1]), pt(i, prof[j + 1]), prof[j][2], [prof[j][3] ? 1 : 0, Z + top, Z + E, 0]);
    for (const i of [0, ST.length - 1]) for (let j = 1; j + 2 < prof.length + 1; j++) K.tri('X', G, pt(i, [0, E]), pt(i, prof[j]), pt(i, j + 2 < prof.length ? prof[j + 1] : [1, E]), stit);
  };
  const komin = (s, t, h0, h1, a = 0.45, b = 0.35, c = KOM) => { K.box(G, s - a, s + a, t - b, t + b, h0, h1, c); K.box(G, s - a - 0.08, s + a + 0.08, t - b - 0.08, t + b + 0.08, h1, h1 + 0.15, '#77736b'); };
  const BILA = '#f0ece2', SKLO = '#47525e', KOM = '#c6bfb2';
  const E = M.g + 10.4 - Z, H = E + 0.75, ZED = '#dfd5bd', SOKL = '#a59c8d';
  K.hranol(G, P, DNO, E, ZED, { vicko: '#6b665f' });
  strecha([[A, D], [B, C]], [[-0.05, E, '#8d8479'], [0.52, H, '#4b4e52'], [1.05, E]], ZED, E);
  K.rimsa(G, P, E - 0.3, 0.28, 0.25, BILA); K.rimsa(G, P, E - 6.35, 0.18, 0.1, BILA);
  K.box(G, -0.05, L + 0.05, -0.06, 0, DNO, E - 9.2, SOKL);
  const R = [[E - 2.3, E - 0.85], [E - 5.2, E - 3.7], [E - 8.2, E - 6.8]], o = { sirka: 1.0, sklo: SKLO, ram: BILA, ramS: 0.14, pricle: BILA };
  K.okna(G, A, B, { ...o, pocet: 4, okraj: 1.0, rady: R }); K.okna(G, B, C, { ...o, pocet: 2, okraj: 1.2, rady: R.slice(0, 2) });
  K.okna(G, C, D, { ...o, pocet: 4, okraj: 1.0, rady: R.slice(0, 2), vynech: [1] }); K.okna(G, D, A, { ...o, pocet: 2, okraj: 1.4, rady: R.slice(0, 1) });
  for (const s of [L * 0.3, L * 0.62]) K.box(G, s - 0.9, s + 0.9, 4.7, 6.0, E + 0.3, H - 0.1, '#a9b4b3');
  komin(L * 0.45, 3.9, H - 0.6, H + 0.9);
}
