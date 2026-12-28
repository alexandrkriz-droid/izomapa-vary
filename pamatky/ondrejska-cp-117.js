// Ondřejská 117: severní dům horní řady 117–120 (JV soused čp. 118), sever volný nad zarostlou parcelou.
// ODHAD: fotka domu není (132.jpg ukazuje jinou ulici, viz model.md). Z ortofota: světlá krémová fasáda, střecha s pásem
// šedého plechu k ulici, tmavým plochým hřebenem a šedou zadní plochou, dvě střešní okna, tři velké komínové bloky.
// Výšky z laseru (hřeben 412 m n. m., ~20,5 m nad ulicí). Osy, patra a šambrány podle stylu sousedního čp. 120.
// Rámec G: s podél ulice od S k J, t dovnitř, h nad ulicí v mapě.
export default function (M, K) {
  const w = (x, y) => [x - M.data.ram.x + M.ram.x, y - M.data.ram.y + M.ram.y];
  const [wA, wB, wC, wD] = [[1492.53, 1271.76], [1499.17, 1258.46], [1509.48, 1263.35], [1502.78, 1276.63]].map((q) => w(...q));       // nároží hlavní hmoty: A sever–ulice, B jih–ulice, C jih–dvůr, D sever–dvůr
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
  const E = 16.4, H = 20.4, ZED = '#e6dcc6', SOKL = '#b5ab9b', PLECH = '#8b929a', TMA = '#454951';
  K.hranol(G, P, DNO, E, ZED, { vicko: PLECH }); K.rimsa(G, P, 1.1, 0.12, 0.07, SOKL);
  K.rimsa(G, P, 5.0, 0.28, 0.16, BILA); K.rimsa(G, P, 8.75, 0.16, 0.1, BILA); K.rimsa(G, P, E - 0.6, 0.6, 0.45, BILA, { top: PLECH });
  strecha([[A, D], [B, C]], [[-0.03, E, PLECH], [0.32, H - 0.35, TMA], [0.6, H, PLECH], [1.03, E]], ZED, E);
  // průčelí: 5 os, parter pásovaný, vstup uprostřed
  const os = [0.1, 0.3, 0.5, 0.7, 0.9].map((k) => k * L), o = { pocet: 5, pozice: os, sirka: 1.15, sklo: SKLO, ram: BILA, ramS: 0.17, pricle: BILA };
  K.pasy(G, A, B, 0.2, 4.9, 0.6, '#cfc4ae');
  K.okna(G, A, B, { ...o, rady: [[2.1, 4.1]], vynech: [2] }); K.dvere(G, A, B, os[2], 1.5, 3.4, { h0: 0, barva: '#54412f', ram: BILA, ramS: 0.25 });
  K.okna(G, A, B, { ...o, rady: [[5.95, 7.95], [9.5, 11.4], [13.0, 14.8]] });
  for (const s of os) { K.box(G, s - 0.85, s + 0.85, -0.2, 0, 8.25, 8.42, BILA); K.box(G, s - 0.8, s + 0.8, -0.15, 0, 11.7, 11.84, BILA); }
  K.pilastry(G, A, B, [0.3, L - 0.3], 0.6, 0.08, 5.3, E - 0.6, BILA);
  // severní volný štít s několika okny
  K.okna(G, D, A, { pocet: 2, pozice: [del(D, A) * 0.35, del(D, A) * 0.7], sirka: 0.95, rady: [[6.0, 7.8], [9.5, 11.2], [13.0, 14.6]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
  const RZ = [[6, 7.8], [9.5, 11.2], [13, 14.6]];
  // dvůr a volné boky: prostá okna
  for (const e of K.hrany(G, P)) if (e.n[1] > 0.6 && e.L > 2.5) K.okna(G, e.A, e.B, { rozestup: 3, sirka: 1.0, okraj: 0.8, rady: RZ, sklo: SKLO, ram: null, pricle: BILA, parapet: false });
  for (const s of [L * 0.3, L * 0.73]) K.box(G, s - 0.4, s + 0.4, 2.2, 3.1, H - 1.5, H - 0.7, '#b9c2c9');
  komin(3.0, 5.7, H - 0.8, H + 1.3, 0.7, 0.45); komin(7.2, 6.6, H - 0.8, H + 1.5, 0.5, 1.1); komin(11.6, 6.8, H - 0.8, H + 1.3, 0.6, 1.0);
}
