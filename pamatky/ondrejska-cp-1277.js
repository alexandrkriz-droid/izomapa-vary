// Ondřejská 1277: malý úzký dům u uliční zdi mezi volnou parcelou (S) a zarostlou zahradou (J). ODHAD bez fotky: z ortofota
// jasně červená plechová střecha ve dvou polích (jižní o kousek níž) a dva komínky, světlá uliční stěna; výška z laseru
// (střecha ~405 m n. m., ~11 m nad ulicí, zadní strana je zapuštěná ve svahu). Garáž v přízemí a dvě patra jsou odhad.
// Rámec G: s podél ulice od S k J, t dovnitř, h nad ulicí v mapě.
export default function (M, K) {
  const w = (x, y) => [x - M.data.ram.x + M.ram.x, y - M.data.ram.y + M.ram.y];
  const [wA, wB, wC, wD] = [[1479.56, 1296.82], [1485.2, 1286.06], [1490.29, 1288.76], [1484.91, 1299.23]].map((q) => w(...q));       // nároží hlavní hmoty: A sever–ulice, B jih–ulice, C jih–dvůr, D sever–dvůr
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
  const E = 9.2, H = 10.9, ZED = '#e6dfcf', SOKL = '#9f978a', CER = '#a1423c', S1 = L * 0.52;
  K.hranol(G, P, DNO, E - 0.4, ZED, { vicko: false }); K.hranol(G, K.odsad(P, 0.05), DNO, 3.1, '#c3b9a8', { vicko: false });
  K.box(G, 0, S1, 0.02, D[1] - 0.02, E - 0.5, E, ZED); K.rimsa(G, P, 3.1, 0.2, 0.12, BILA);
  // mírná střecha, vyšší severní a nižší jižní pole
  strecha([[A, D], [[S1, 0], [S1, D[1]]]], [[-0.07, E, CER], [0.5, H, '#93393a'], [1.06, E]], ZED, E);
  strecha([[[S1, 0], [S1, D[1]]], [B, C]], [[-0.07, E - 0.4, CER], [0.5, H - 0.4, '#93393a'], [1.06, E - 0.4]], ZED, E - 0.4);
  const os = [0.14, 0.38, 0.62, 0.86].map((k) => k * L), o = { sirka: 1.0, sklo: SKLO, ram: BILA, ramS: 0.14, pricle: BILA, od: 0.07 };
  K.okna(G, A, B, { ...o, pocet: 4, pozice: os, rady: [[4.0, 5.4], [6.7, 8.0]] });
  K.dvere(G, A, B, L * 0.26, 2.5, 2.4, { h0: 0, od: 0.08, barva: '#6d5f52', ram: BILA, ramS: 0.15 }); K.dvere(G, A, B, L * 0.62, 1.0, 2.2, { h0: 0, od: 0.08, barva: '#54412f', ram: BILA, ramS: 0.15 });
  K.okna(G, A, B, { ...o, pocet: 1, pozice: [L * 0.86], rady: [[1.2, 2.3]] });
  const jz = K.hrany(G, P).filter((e) => e.n[0] > 0.6).reduce((a, b) => (b.L > a.L ? b : a));
  K.okna(G, jz.A, jz.B, { ...o, pocet: 1, rady: [[4.0, 5.4], [6.7, 8.0]] }); K.okna(G, D, A, { ...o, pocet: 1, rady: [[6.7, 8.0]] });
  komin(S1 - 1.6, 3.9, H - 1, H + 0.8, 0.35, 0.35, '#9c5a4a'); komin(S1 + 2.2, 3.8, H - 1.2, H + 0.5, 0.35, 0.35, '#9c5a4a');
}
