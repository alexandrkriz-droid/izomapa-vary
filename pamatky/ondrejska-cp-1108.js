// Ondřejská 1108: úzký řadový dům proti kapli sv. Ondřeje, mezi dlouhým vyšším čp. 1122 (S) a nižším čp. 2029 (J).
// Podle fotek 079 a 03 (šikmo z ulice): sytě žlutá fasáda se štukovými šambránami a nadokenními římsami, světlejší kordony;
// z ortofota tmavá břidlicová střecha se čtyřmi vikýři do ulice a velkým vikýřem do dvora, světlé štítové zdi. Hřeben
// z laseru (~437 m n. m., ~18,5 m nad ulicí). Počet os (4) podle vikýřů, patra odhad.
// Rámec G: s podél ulice od S k J, t dovnitř, h nad ulicí v mapě.
export default function (M, K) {
  const w = (x, y) => [x - M.data.ram.x + M.ram.x, y - M.data.ram.y + M.ram.y];
  const [wA, wB, wC, wD] = [[1427.34, 1461.69], [1429.4, 1452.29], [1440.02, 1454.45], [1438.59, 1464.09]].map((q) => w(...q));       // nároží hlavní hmoty: A sever–ulice, B jih–ulice, C jih–dvůr, D sever–dvůr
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
  const E = 14.2, H = 18.2, ZED = '#dcb765', SVE = '#ecd9a4', STR = '#454850', STIT = '#e6dcc4';
  K.hranol(G, P, DNO, E, ZED, { vicko: STR });
  K.quad('X', G, [B[0] + 0.03, B[1], DNO], [C[0] + 0.03, C[1], DNO], [C[0] + 0.03, C[1], E], [B[0] + 0.03, B[1], E], STIT);
  strecha([[A, D], [B, C]], [[-0.03, E, STR, 1], [0.5, H, STR, 1], [1.03, E]], STIT, E);
  const os = [0.13, 0.38, 0.62, 0.87].map((k) => k * L), o = { pocet: 4, pozice: os, sirka: 1.0, sklo: SKLO, ram: SVE, ramS: 0.18, pricle: BILA };
  K.box(G, 0, L, -0.08, 0, DNO, 0.9, '#9a9184'); K.pasy(G, A, B, 0.9, 4.0, 0.55, '#c7a254');
  K.okna(G, A, B, { ...o, rady: [[1.7, 3.4]], vynech: [1] }); K.dvere(G, A, B, os[1], 1.25, 2.8, { h0: 0, barva: '#54412f', ram: SVE, ramS: 0.22 });
  K.okna(G, A, B, { ...o, rady: [[5.0, 6.9], [8.2, 10.0], [11.3, 12.9]] });
  for (const s of os) for (const h of [7.2, 10.25, 13.1]) K.box(G, s - 0.8, s + 0.8, -0.22, 0, h, h + 0.17, SVE);
  K.rimsa(G, P, 4.1, 0.28, 0.16, SVE); K.rimsa(G, P, 7.65, 0.14, 0.08, SVE);
  K.box(G, 0, L, -0.45, 0, E - 0.4, E, SVE, { top: STR }); K.box(G, 0, L, -0.22, 0, E - 0.75, E - 0.4, SVE);
  K.pilastry(G, A, B, [0.25, L - 0.25], 0.45, 0.07, 4.4, E - 0.75, SVE);
  for (const s of os) vik(s, 1.4, E + 0.1, 1.6, '#5a5e66', '#6b727b', { ram: BILA, sv: 0.6, d: 2.4 });
  const RZ = [[5, 6.6], [8.2, 9.8], [11.3, 12.7]];
  // dvůr a volné boky: prostá okna
  for (const e of K.hrany(G, P)) if (e.n[1] > 0.6 && e.L > 2.5) K.okna(G, e.A, e.B, { rozestup: 3, sirka: 1.0, okraj: 0.8, rady: RZ, sklo: SKLO, ram: null, pricle: BILA, parapet: false });
  // velký vikýř do dvora
  { const V = G.sub(L * 0.5, D[1] - 0.4, Math.PI); K.box(V, -1.6, 1.6, 0, 3, E + 0.1, E + 1.9, '#5a5e66'); K.okna(V, [-1.6, 0], [1.6, 0], { pocet: 2, sirka: 0.9, okraj: 0.4, rady: [[E + 0.5, E + 1.6]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false }); K.sedlo(V, -1.6, 1.6, 0, 3.6, E + 1.9, 1.2, '#6b727b', { osa: 't', presah: 0.2, stit: '#5a5e66', tasky: false }); }
  K.box(G, L - 0.3, L, 0.2, C[1] - 0.2, E, E + 0.3, STIT); komin(L - 0.5, 6.6, H - 1.2, H + 0.9, 0.35, 0.9);
}
