// Ondřejská 2159: novostavba bytového domu (po r. 2010) nad domky Vřídelní 100 a 127. Podle fotky 026 (vpravo nahoře, jen výřez):
// světle krémová hladká fasáda, francouzské balkony s tmavým zábradlím, hnědé okenice; z ortofota oranžová tašková sedlová
// střecha se šesti vikýři do ulice a dvě zadní křídla s plochou šedou plechovou střechou. Laser je starší než dům, výška
// (garáž v přízemí + 4 patra, okap 14 m, hřeben 18 m) je ODHAD podle fotky 026 a dat mapy.
// Rámec G: s podél ulice od S k J, t dovnitř, h nad ulicí v mapě.
export default function (M, K) {
  const w = (x, y) => [x - M.data.ram.x + M.ram.x, y - M.data.ram.y + M.ram.y];
  const [wA, wB, wC, wD] = [[1525.85, 1198.43], [1535.63, 1179.29], [1543.2, 1184.8], [1534.16, 1202.05]].map((q) => w(...q));       // nároží hlavní hmoty: A sever–ulice, B jih–ulice, C jih–dvůr, D sever–dvůr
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
  const E = 14.0, H = 18.0, ZED = '#ebe2cc', SOKL = '#c9bfab', STR = '#bd653f', SED = '#8f969d', ZAB = '#4d4a47', OKE = '#7a5a44';
  const M0 = G.st(...w(1529.09, 1190.92)), Mz = lerp(D, C, M0[0] / L);
  K.hranol(G, P, DNO, E - 0.7, ZED, { vicko: SED }); K.rimsa(G, P, E - 0.95, 0.25, 0.15, BILA);
  const HL = [A, M0, B, C, D]; K.hranol(G, HL, DNO, E, ZED, { vicko: false });
  strecha([[A, D], [M0, Mz], [B, C]], [[-0.06, E, STR, 1], [0.5, H, '#a95636', 1], [1.05, E]], ZED, E);
  K.rimsa(G, HL, E - 0.35, 0.3, 0.3, BILA); K.rimsa(G, HL, 3.1, 0.2, 0.12, BILA);
  // průčelí po dvou úsecích: garáž, 3 patra a francouzské balkony
  for (const [a, b, n, bal] of [[A, M0, 3, [1]], [M0, B, 5, [0, 2, 4]]]) {
    const U = smer(a, b), l = del(a, b), os = Array.from({ length: n }, (_, i) => l * (i + 0.5) / n), R = [[4.2, 6.2], [7.5, 9.5], [10.8, 12.7]];
    K.box(U, 0, l, -0.05, 0, DNO, 3.1, SOKL);
    for (const [i, s] of os.entries()) if (i % 2 === 0) K.dvere(G, a, b, s, 2.2, 2.4, { h0: 0, barva: '#7d766b', ram: BILA, ramS: 0.12, od: 0.07 });
    K.okna(G, a, b, { pocet: n, pozice: os, sirka: 1.1, rady: R, sklo: SKLO, ram: BILA, ramS: 0.14, pricle: BILA });
    for (const [i, s] of os.entries()) for (const [h0, h1] of R) {
      if (bal.includes(i)) { K.box(U, s - 1.1, s + 1.1, -0.9, 0, h0 - 0.35, h0 - 0.2, BILA); K.box(U, s - 1.1, s + 1.1, -0.9, -0.84, h0 + 0.7, h0 + 0.8, ZAB); for (let k = 0; k <= 6; k++) K.box(U, s - 1.1 + k * 0.36, s - 1.05 + k * 0.36, -0.9, -0.85, h0 - 0.2, h0 + 0.7, ZAB); for (const x of [-1.1, 1.05]) K.box(U, s + x, s + x + 0.05, -0.9, 0, h0 + 0.7, h0 + 0.8, ZAB); }
      else for (const x of [-0.98, 0.72]) K.box(U, s + x, s + x + 0.26, -0.1, 0, h0, h1, OKE);
    }
  }
  for (let i = 0; i < 6; i++) vik(L * (i + 0.5) / 6, 1.7, E + 0.1, 1.5, ZED, STR, { t0: 0.6, sv: 0.65, d: 2.4, ram: BILA });
  // jižní štít nad čp. 127 a dvůr
  K.okna(G, B, C, { pocet: 2, okraj: 1.6, sirka: 1.05, rady: [[7.5, 9.3], [10.8, 12.6]], sklo: SKLO, ram: BILA, ramS: 0.14, pricle: BILA });
  K.okna(G, D, A, { pocet: 2, okraj: 1.6, sirka: 1.05, rady: [[7.5, 9.3], [10.8, 12.6]], sklo: SKLO, ram: BILA, ramS: 0.14, pricle: BILA });
  const RZ = [[7.5, 9.3], [10.8, 12.4]];
  // dvůr a volné boky: prostá okna
  for (const e of K.hrany(G, P)) if (e.n[1] > 0.6 && e.L > 2.5) K.okna(G, e.A, e.B, { rozestup: 3, sirka: 1.0, okraj: 0.8, rady: RZ, sklo: SKLO, ram: null, pricle: BILA, parapet: false });
  komin(L * 0.42, 5.3, H - 0.8, H + 1.0, 0.8, 0.4, '#e4dccb'); komin(L * 0.62, 5.6, H - 0.8, H + 1.0, 0.7, 0.4, '#e4dccb');
}
