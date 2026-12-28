// Ondřejská 120, hotel Aphrodite: novorenesanční řadový dům mezi bledě zeleným čp. 119 (S) a nízkým čp. 2094 (J).
// Podle fotky 120.jpg (šikmo od chodníku): růžová fasáda, sdružená bílá okna mezi světlými pilastry s růžovou výplní,
// římsy s mušlemi, světlý bosovaný parter, tmavý sokl, vstup vlevo se schody. Horní patra, počet os (3) a vikýře
// úzký – široký – úzký z ortofota; hřeben z laseru (~411 m n. m., ~20,5 m nad ulicí). Reklamy a vlajky vynechány.
// Rámec G: s podél ulice od S k J, t dovnitř, h nad ulicí v mapě.
export default function (M, K) {
  const w = (x, y) => [x - M.data.ram.x + M.ram.x, y - M.data.ram.y + M.ram.y];
  const [wA, wB, wC, wD] = [[1511.08, 1237.69], [1515.52, 1226.54], [1526.48, 1230.62], [1522.86, 1243.47]].map((q) => w(...q));       // nároží hlavní hmoty: A sever–ulice, B jih–ulice, C jih–dvůr, D sever–dvůr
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
  const vik = (s, b, h0, v, zed, str, o = {}) => {                  // vikýř do ulice: střed s, šířka b, čelo t0, spodek h0, výška čela v
    const t0 = o.t0 ?? 0.35, d = o.d ?? 3.2;
    K.box(G, s - b / 2, s + b / 2, t0, t0 + d, h0, h0 + v, zed);
    K.okna(G, [s - b / 2, t0], [s + b / 2, t0], { pocet: 1, pozice: o.dvoj ? [b / 2 - 0.5, b / 2 + 0.5] : [b / 2], ...(o.dvoj ? { pocet: 2 } : {}), sirka: o.dvoj ? 0.75 : Math.min(0.9, b * 0.6), rady: [[h0 + 0.4, h0 + v - 0.25]], sklo: SKLO, ram: o.ram ?? null, ramS: 0.1, pricle: BILA, parapet: false });
    K.sedlo(G, s - b / 2, s + b / 2, t0, t0 + d + 1.0, h0 + v, o.sv ?? b * 0.4, str, { osa: 't', presah: 0.18, stit: o.stit ?? zed, tasky: false });
  };
  const komin = (s, t, h0, h1, a = 0.45, b = 0.35, c = KOM) => { K.box(G, s - a, s + a, t - b, t + b, h0, h1, c); K.box(G, s - a - 0.08, s + a + 0.08, t - b - 0.08, t + b + 0.08, h1, h1 + 0.15, '#77736b'); };
  const BILA = '#f0ece2', SKLO = '#47525e', KOM = '#c6bfb2';
  const E = 16.4, H = 20.2, ZED = '#dfb5a2', PIL = '#eee0d2', PARTER = '#e6cdbd', STR = '#949ca4', STR2 = '#7d868f';
  K.hranol(G, P, DNO, E - 0.6, ZED, { vicko: '#7d868f' }); K.hranol(G, [A, B, C, D], DNO, E, ZED, { vicko: false });
  strecha([[A, D], [B, C]], [[-0.03, E, STR], [0.5, H, STR2], [1.02, E]], '#dfb5a2', E);
  // průčelí: tři osy sdružených oken mezi pilastry, bosovaný parter se suterénem, vstup vlevo (sever) jako u čp. 120
  const U = smer(A, B), os = [0.18, 0.5, 0.82].map((k) => k * L), par = os.flatMap((s) => [s - 0.68, s + 0.68]);
  const o = { pocet: 6, pozice: par, sirka: 0.95, sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA, parapet: false };
  K.box(U, 0, L, -0.1, 0, DNO, 1.1, '#6f716c'); K.box(U, 0, L, -0.06, 0, 1.1, 5.2, PARTER); K.pasy(G, A, B, 1.1, 5.1, 0.6, K.sv(PARTER, 0.88), { od: 0.08 });
  K.okna(G, A, B, { ...o, od: 0.1, pocet: 5, pozice: [os[0] + 1.0, ...par.slice(2)], rady: [[2.2, 4.3]] });
  K.okna(G, A, B, { ...o, od: 0.1, pocet: 4, pozice: par.slice(2), rady: [[0.35, 1.5]], ram: null, pricle: false, sklo: '#2f3338' });
  K.dvere(G, A, B, 1.15, 1.25, 3.0, { h0: 0.5, od: 0.1, barva: '#3b2f28', ram: BILA, ramS: 0.18 }); K.box(U, 0.4, 1.9, -0.7, 0, DNO, 0.45, '#8a867d');
  K.rimsa(G, [A, B, C, D], 5.2, 0.3, 0.18, BILA); K.rimsa(G, [A, B, C, D], 8.95, 0.16, 0.1, BILA);
  K.okna(G, A, B, { ...o, rady: [[6.1, 8.0], [9.7, 11.5], [13.1, 14.7]] });
  for (const s of os) for (const [h, k] of [[8.25, 1.5], [11.75, 1.4], [5.85, 1.4], [9.45, 1.4], [12.85, 1.3]]) K.box(U, s - k, s + k, -0.2, 0, h, h + 0.16, BILA);
  for (const s of os) for (const h of [8.42, 11.92]) K.box(U, s - 0.28, s + 0.28, -0.16, 0, h, h + 0.4, '#e2d3bd');
  K.pilastry(G, A, B, [0.3, (os[0] + os[1]) / 2, (os[1] + os[2]) / 2, L - 0.3], 0.5, 0.09, 5.5, E - 0.7, PIL);
  K.box(U, 0, L, -0.12, 0, E - 0.95, E - 0.6, BILA); K.box(U, 0, L, -0.5, 0, E - 0.4, E, BILA, { top: STR }); K.box(U, 0, L, -0.3, 0, E - 0.6, E - 0.4, BILA);
  // vikýře
  for (const [s, b, v, dv] of [[os[0], 1.6, 1.7, false], [os[1], 3.0, 2.1, true], [os[2], 1.6, 1.7, false]]) vik(s, b, E + 0.1, v, '#ead0c2', '#7f8890', { dvoj: dv, sv: b * 0.42, d: dv ? 3.4 : 2.8 });
  const RZ = [[6, 7.7], [9.5, 11.1], [12.8, 14.2]];
  // dvůr a volné boky: prostá okna
  for (const e of K.hrany(G, P)) if (e.n[1] > 0.6 && e.L > 2.5) K.okna(G, e.A, e.B, { rozestup: 3, sirka: 1.0, okraj: 0.8, rady: RZ, sklo: SKLO, ram: null, pricle: BILA, parapet: false });
  K.okna(G, B, C, { pocet: 2, pozice: [3.2, 7.4], sirka: 0.95, rady: [[11.6, 13.2]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
  komin(4.8, 8.4, H - 2.2, H + 0.7); komin(L - 0.7, 6.8, H - 0.9, H + 0.8, 0.35, 0.7);
}
