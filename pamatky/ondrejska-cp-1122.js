// Ondřejská 1122: dlouhý činžovní dům za kaplí sv. Ondřeje, severní konec východní řady (J soused čp. 1108, o ~4,5 m nižší
// hřeben), sever volný. Podle fotek 079, 124 a 03 (šikmo podél fasády): hladká světle krémová omítka, hustý rytmus prostých
// oken bez šambrán s červenohnědými ostěními, okrová korunní římsa; na 128/126 vysoký světlý jižní štít nad sousedem.
// Z ortofota: cihlově červená plechová sedlová střecha po celé délce, 13 os, světlíky a nízké komíny u jižního konce.
// Hřeben z laseru okolních bodů (~441,5 m n. m.). Ulice podél domu stoupá o ~3 m k severu.
// Rámec G: s podél ulice od S k J, t dovnitř, h nad nejnižším místem ulice v mapě (jih).
export default function (M, K) {
  const w = (x, y) => [x - M.data.ram.x + M.ram.x, y - M.data.ram.y + M.ram.y];
  const [wA, wB, wC, wD] = [[1418.56, 1493.74], [1427.34, 1461.69], [1439.16, 1464.21], [1429.42, 1497.81]].map((q) => w(...q));       // nároží hlavní hmoty: A sever–ulice, B jih–ulice, C jih–dvůr, D sever–dvůr
  const ANG = Math.atan2(wB[1] - wA[1], wB[0] - wA[0]), ul = (k) => K.vyska(wA[0] + (wB[0] - wA[0]) * k + Math.sin(ANG) * 1.5, wA[1] + (wB[1] - wA[1]) * k - Math.cos(ANG) * 1.5);
  const Z = Math.min(ul(0.05), ul(0.95)), G = K.svet.sub(wA[0], wA[1], ANG, Z - M.g), DNO = Math.min(M.b - Z, 0) - 1.5;
  const [A, B, C, D] = [wA, wB, wC, wD].map((q) => G.st(...q)), L = B[0], P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  const lerp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], smer = (a, b) => G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0])), del = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const zem = (s) => ul(s / L) - Z;                                // chodník před průčelím nad patou domu
  // střecha tažená mezi příčnými řezy ST = [[bod u ulice, bod u dvora], …]; prof = [[poloha 0–1, výška, barva pole k dalšímu bodu], …]
  const strecha = (ST, prof, stit, E) => {
    const pt = (i, [v, h]) => [...lerp(ST[i][0], ST[i][1], v), h], top = Math.max(...prof.map((q) => q[1]));
    for (let i = 0; i + 1 < ST.length; i++) for (let j = 0; j + 1 < prof.length; j++) K.quad('R', G, pt(i, prof[j]), pt(i + 1, prof[j]), pt(i + 1, prof[j + 1]), pt(i, prof[j + 1]), prof[j][2], [prof[j][3] ? 1 : 0, Z + top, Z + E, 0]);
    for (const i of [0, ST.length - 1]) for (let j = 1; j + 2 < prof.length + 1; j++) K.tri('X', G, pt(i, [0, E]), pt(i, prof[j]), pt(i, j + 2 < prof.length ? prof[j + 1] : [1, E]), stit);
  };
  const komin = (s, t, h0, h1, a = 0.45, b = 0.35, c = KOM) => { K.box(G, s - a, s + a, t - b, t + b, h0, h1, c); K.box(G, s - a - 0.08, s + a + 0.08, t - b - 0.08, t + b + 0.08, h1, h1 + 0.15, '#77736b'); };
  const BILA = '#f0ece2', SKLO = '#47525e', KOM = '#c6bfb2';
  const E = 18.2, H = 22.2, ZED = '#ece0c8', SOKL = '#cbbda2', OKR = '#d2a869', STR = '#a9513b', OST = '#a56a4c';
  K.hranol(G, P, DNO, E, ZED, { vicko: STR });
  strecha([[A, D], [B, C]], [[-0.04, E, STR], [0.47, H, '#9b4735'], [1.04, E]], ZED, E);
  K.box(G, 0, L, -0.5, 0, E - 0.45, E, OKR, { top: STR }); K.box(G, 0, L, -0.25, 0, E - 0.95, E - 0.45, OKR);
  // sokl stoupá s ulicí
  for (let i = 0; i < 8; i++) { const s0 = L * i / 8, s1 = L * (i + 1) / 8; K.box(G, s0, s1, -0.07, 0, DNO, zem((s0 + s1) / 2) + 0.8, SOKL); }
  const n = 13, os = Array.from({ length: n }, (_, i) => 1.6 + i * (L - 3.2) / (n - 1)), o = { sirka: 1.15, sklo: SKLO, ram: OST, ramS: 0.12, pricle: BILA, parapet: false };
  K.okna(G, A, B, { ...o, pocet: n, pozice: os, rady: [[5.3, 7.1], [8.5, 10.3], [11.7, 13.5], [14.8, 16.5]] });
  const pr = os.map((s, i) => i).filter((i) => zem(os[i]) < 2.4), vst = [os[4], os[10]];
  for (const i of pr) if (!vst.includes(os[i])) K.okna(G, A, B, { ...o, pocet: 1, pozice: [os[i]], rady: [[Math.max(2.0, zem(os[i]) + 0.9), 3.9]] });
  for (const s of vst) K.dvere(G, A, B, s, 1.4, zem(s) + 2.5, { h0: zem(s), barva: '#5a4433', ram: OKR, ramS: 0.2 });
  K.box(G, 0, L, -0.1, 0, 4.55, 4.75, OKR);
  // severní štít a dvůr
  K.okna(G, D, A, { ...o, pocet: 3, okraj: 1.8, rady: [[8.5, 10.3], [11.7, 13.5], [14.8, 16.5]] });
  const RZ = [[11.7, 13.3], [14.8, 16.3]];
  // dvůr a volné boky: prostá okna
  for (const e of K.hrany(G, P)) if (e.n[1] > 0.6 && e.L > 2.5) K.okna(G, e.A, e.B, { rozestup: 3, sirka: 1.0, okraj: 0.8, rady: RZ, sklo: SKLO, ram: null, pricle: BILA, parapet: false });
  for (const [k, t] of [[0.08, 2], [0.25, 3], [0.43, 2.6], [0.62, 2.6], [0.88, 2.2]]) K.box(G, L * k - 0.3, L * k + 0.3, t - 0.4, t + 0.4, E + t * 0.7 - 0.1, E + t * 0.7 + 0.42, '#d9dcd9');
  komin(L - 2.2, 5.6, H - 0.8, H + 1.2, 1.3, 0.35, '#e8e2d6'); komin(L - 1.0, 7.6, H - 1.5, H + 1.0, 0.4, 1.0, '#e8e2d6'); komin(L * 0.5, 6.0, H - 0.8, H + 1.0, 0.45, 0.35, '#e8e2d6'); komin(L * 0.2, 6.0, H - 0.8, H + 1.0, 0.45, 0.35, '#e8e2d6');
}
