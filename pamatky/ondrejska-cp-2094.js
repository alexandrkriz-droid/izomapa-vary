// Ondřejská 2094: nízký patrový dům na jižním konci řady 117–120, jih volný. ODHAD bez fotky. Z ortofota: severní část
// s hnědou sedlovou střechou, jižní část s oranžovou taškovou střechou, valbou k jihu a zaobleným nárožím do ulice se
// světlou korunní římsou. Výška: okap ~6,6 m, hřeben ~9,8 m nad ulicí (laser okolí 398–401 m n. m.). Fasáda světle okrová,
// bílé šambrány podle stylu ulice. Rámec G: s podél ulice od S k J, t dovnitř, h nad ulicí v mapě.
export default function (M, K) {
  const w = (x, y) => [x - M.data.ram.x + M.ram.x, y - M.data.ram.y + M.ram.y];
  const [wA, wB, wC, wD] = [[1515.7, 1226.61], [1522.6, 1209.5], [1529.02, 1211.74], [1525.81, 1230.37]].map((q) => w(...q));       // nároží hlavní hmoty: A sever–ulice, B jih–ulice, C jih–dvůr, D sever–dvůr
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
  const E = 6.7, H = 9.9, ZED = '#e4d3ae', SOKL = '#a39a8b', HNE = '#6a5a55', ORA = '#c0673f', S1 = 9.5;
  // půdorys se zaobleným jihozápadním nárožím
  const j = lerp(B, C, 0), R = 2.2, obl = Array.from({ length: 7 }, (_, i) => { const a = -Math.PI / 2 + Math.PI / 2 * i / 6; return [j[0] - R + Math.cos(a) * R, R + Math.sin(a) * R]; });
  const iC = P.reduce((b, q, i) => (del(q, C) < del(P[b], C) ? i : b), 0), zad = P.map((_, i) => P[(iC + i) % P.length]).filter((q) => q[1] > 4 && del(q, C) > 0.6);
  const Q = [...obl, C, ...zad, A];
  K.hranol(G, Q, DNO, E, ZED, { vicko: '#77706a' }); K.hranol(G, K.odsad(Q, 0.05), DNO, 0.6, SOKL, { vicko: false });
  K.rimsa(G, Q, 0.6, 0.12, 0.08, SOKL); K.rimsa(G, Q, 3.55, 0.2, 0.12, BILA); K.rimsa(G, Q, E - 0.45, 0.45, 0.35, BILA);
  // hnědá sedlová střecha severní části (delší k zahradě)
  const t2 = D[1], tr = 4.3; strecha([[[0, 0], [0, t2]], [[S1, 0], [S1, t2]]], [[-0.035, E, HNE], [tr / t2, H, '#5b4e4b'], [1.02, E]], ZED, E);
  // oranžová část: okapová čára kolem nároží k hřebeni a valbě
  const ok = [[S1, -0.35], ...K.odsad(Q, 0.35).filter((_, i) => i < 8), [S1, C[1] + 0.35]], h0 = [S1, tr], h1 = [L - 3.6, tr];
  const hr = (q) => (q[0] < h1[0] ? [q[0], tr] : h1);
  for (let i = 0; i + 1 < ok.length; i++) { const a = ok[i], b = ok[i + 1], p = hr(a), q = hr(b); K.tri('R', G, [...a, E], [...b, E], [...q, H], ORA, [1, Z + H, Z + E, 0]); if (del(p, q) > 0.05) K.tri('R', G, [...a, E], [...q, H], [...p, H], ORA, [1, Z + H, Z + E, 0]); }
  K.tri('X', G, [S1, 0, E], [S1, C[1], E], [S1, tr, H], ZED);
  // okna: 6 os v ulici, tři na oblém nároží, dvě k jihu
  const os = Array.from({ length: 6 }, (_, i) => 1.4 + i * (L - R - 2.4) / 5), o = { sirka: 1.0, sklo: SKLO, ram: BILA, ramS: 0.15, pricle: BILA };
  K.okna(G, A, [L - R, 0], { ...o, pocet: 6, pozice: os, rady: [[4.2, 5.8]] }); K.okna(G, A, [L - R, 0], { ...o, pocet: 6, pozice: os, rady: [[1.3, 2.9]], vynech: [2] });
  K.dvere(G, A, [L - R, 0], os[2], 1.2, 2.6, { h0: 0.1, barva: '#5a4433', ram: BILA, ramS: 0.2 });
  for (const i of [1, 4]) K.okna(G, obl[i], obl[i + 1], { ...o, pocet: 1, sirka: 0.5, ramS: 0.05, rady: [[1.3, 2.9], [4.2, 5.8]], pricle: false });
  K.okna(G, obl[6], C, { ...o, pocet: 2, okraj: 0.9, rady: [[1.3, 2.9], [4.2, 5.8]] });
  for (const [s, c] of [[2.6, HNE], [7.6, HNE], [12.6, ORA]]) K.box(G, s - 0.35, s + 0.35, 1.9, 2.7, E + 1.3, E + 2.15, '#aab4bb');
  komin(6.3, 5.9, H - 1.4, H + 0.8, 0.8, 0.35); komin(S1, 5.6, H - 1.2, H + 0.9);
}
