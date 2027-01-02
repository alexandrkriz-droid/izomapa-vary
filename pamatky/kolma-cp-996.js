// Kolmá 996 (Schlosspark), nárožní dům na začátku dolní severní řady. Dvě hmoty: užší žluté nároží na Z se zkoseným JZ rohem,
// tmavou mansardou (tři vikýře s frontonky na Z, volutový štítek na zkosení) a nízkou plechovou střechou, a za ním o patro vyšší
// část se sedlovou břidlicovou střechou, krémovým štítem k Z, dvěma plochými a třemi špičatými vikýři do ulice. Mezi domem a č. p. 538
// bílý pavilon s terasou (není v datech, podle fotky a orta). Podle fotek 020 (stav po přestavbě), 184, orta a laseru.
// Rámec G: s podél ulice od JZ rohu k č. p. 163, t do svahu, h = výška v mapě (m n. m. − 383: o tolik sedí ulice v mapě na skutečné ulici).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1670.82, 983.3), G = K.ramec(O[0], O[1], 0, Math.atan2(5.24, 18.24)), D = M.b - 1.5;
  const ZED = '#ecd6a0', BILA = '#f3efe2', SOKL = '#e9e4d4', ZED2 = '#dcd5bf', STIT = '#efe8d3', SKLO = '#3b4552', DVERE = '#4a3426', ZAB = '#35363a';
  const MANS = '#40332f', PLECH = '#454a51', STR = '#4a5058', VIK = '#70767c';
  const EC = 38.2, BR = 42.3, AP = 45.0, E = 42.0, HR = 45.9, TR = 6.3, S0 = 4.4;
  const plocha = (pts, col) => { for (let i = 1; i + 1 < pts.length; i++) K.tri('X', G, pts[0], pts[i], pts[i + 1], col); };
  const str = (B, col) => K.quad('R', G, ...B, col, [1, Math.max(...B.map((q) => q[2])), Math.min(...B.map((q) => q[2])), 0]);

  // ===== vyšší východní část
  const PE = [[S0, 0], [18.98, 0], [19.21, 13.72], [7.09, 13.57], [6.32, 11.05], [S0, 11.0]];
  K.hranol(G, PE, D, E, ZED2, { vicko: false });
  const hN = (t) => HR - (t - TR) * (HR - 42.3) / (13.7 - TR);
  plocha([[S0, 0, E], [S0, TR, HR - 0.1], [S0, 11, hN(11) - 0.1], [S0, 11, E]], STIT);              // štít nad nárožím
  plocha([[S0, 11, E], [6.32, 11.05, E], [6.32, 11.05, hN(11) - 0.1], [S0, 11, hN(11) - 0.1]], ZED);
  plocha([[6.32, 11.05, E], [7.09, 13.57, E], [7.09, 13.57, hN(13.57) - 0.1], [6.32, 11.05, hN(11) - 0.1]], ZED);
  plocha([[19.1, 0, E], [19.1, TR, HR - 0.1], [19.1, 13.7, hN(13.7) - 0.1], [19.1, 13.7, E]], STIT);
  str([[S0 - 0.2, -0.35, E - 0.1], [19.05, -0.35, E - 0.1], [19.05, TR, HR], [S0 - 0.2, TR, HR]], STR);
  str([[S0 - 0.2, 11.2, hN(11.2)], [19.05, 11.2, hN(11.2)], [19.05, TR, HR], [S0 - 0.2, TR, HR]], K.sv(STR, 0.94));
  str([[6.3, 14.0, hN(14)], [19.2, 14.0, hN(14)], [19.05, 11.2, hN(11.2)], [6.3, 11.2, hN(11.2)]], K.sv(STR, 0.94));
  K.box(G, S0, 18.95, -0.3, 0, E - 0.55, E - 0.1, BILA);                                             // hlavní římsa
  const A = [0, 0], B = [18.98, 0], OSY = [5.7, 7.9, 10.1, 12.3, 14.9, 17.5];
  const RE = [[38.6, 40.8], [34.7, 36.9], [30.8, 33.0], [26.9, 29.1]];
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 1.15, rady: RE, sklo: SKLO, ram: BILA, ramS: 0.15, pricle: BILA });
  K.okna(G, A, B, { pozice: OSY.slice(0, 3), pocet: 3, sirka: 1.3, rady: [[23.0, 25.2]], oblouk: 'seg', sklo: SKLO, ram: BILA, ramS: 0.15, sviti: 0.7 });
  for (const h of [26.0, 33.9, 37.9]) K.box(G, S0, 18.95, -0.12, 0, h, h + 0.22, BILA);
  for (const [s, h] of [[7.9, 34.5], [14.9, 34.5], [7.9, 30.6], [14.9, 30.6]]) {                     // balkonky s tmavou mříží
    K.box(G, s - 0.95, s + 0.95, -0.8, 0, h - 0.18, h, BILA);
    K.box(G, s - 0.95, s + 0.95, -0.8, -0.72, h, h + 0.95, ZAB);
  }
  // vikýře do ulice: dva široké s plochou stříškou, mezi nimi tři špičaté
  for (const s of [6.1, 17.1]) {
    K.box(G, s - 1.4, s + 1.4, 0.5, 5.0, E, 44.7, VIK, { top: STR });
    K.box(G, s - 1.55, s + 1.55, 0.3, 5.0, 44.7, 44.9, STR);
    K.okna(G, [s - 1.4, 0.5], [s + 1.4, 0.5], { pozice: [0.75, 2.05], pocet: 2, sirka: 0.85, rady: [[42.6, 44.3]], sklo: SKLO, ram: BILA, ramS: 0.14, parapet: false });
  }
  for (const s of [9.1, 11.6, 14.1]) K.vikyr(G, s, 0.45, Math.PI, 1.3, 3.2, E, 1.7, BILA, STR, { ram: BILA });
  for (const s of [9.3, 12.4, 15.5]) K.box(G, s - 0.7, s + 0.7, 9.0, 13.3, 42.4, 44.7, VIK, { top: STR });      // vikýře do dvora
  K.box(G, 12.0, 12.7, 6.0, 6.7, HR - 0.5, HR + 1.0, '#c9c2b4', { top: '#4e4a45' });
  // dvorní a ustoupená západní stěna
  K.okna(G, [19.21, 13.72], [7.09, 13.57], { rozestup: 2.9, sirka: 1.1, rady: RE.slice(0, 3), sklo: SKLO, ram: null, parapet: false });
  K.okna(G, [7.09, 13.57], [6.32, 11.05], { pocet: 1, sirka: 1.1, rady: RE.slice(0, 3), sklo: SKLO, ram: BILA, ramS: 0.12 });

  // ===== nároží
  const PC = [[-1.51, 2.12], [0, 0], [S0, 0], [S0, 11.0], [2.31, 10.93]];
  K.hranol(G, PC, D, 25.0, SOKL, { vicko: false });
  K.hranol(G, PC, 25.0, EC, ZED, { vicko: PLECH });
  const Cz = [-1.51, 2.12], N = [2.31, 10.93];
  const pas = (h, v, p, col) => { const Q = K.odsad(PC, p); for (let i = 0; i < 5; i++) { if (i === 2) continue; const a = PC[i], b = PC[(i + 1) % 5], c = Q[i], d = Q[(i + 1) % 5];
    K.quad('X', G, [...c, h], [...d, h], [...d, h + v], [...c, h + v], col); K.quad('X', G, [...a, h + v], [...b, h + v], [...d, h + v], [...c, h + v], col); } };
  pas(25.0, 0.3, 0.18, BILA); pas(29.3, 0.22, 0.14, BILA); pas(33.3, 0.22, 0.14, BILA); pas(EC - 0.75, 0.75, 0.5, BILA);
  const RC = [[34.0, 36.2], [30.0, 32.2], [26.0, 28.2]], LW = Math.hypot(N[0] - Cz[0], N[1] - Cz[1]);
  const OW = [1.75, 4.8, 7.85];                                                                      // Z stěna (od S k J): tři osy
  K.okna(G, N, Cz, { pozice: OW, pocet: 3, sirka: 1.15, rady: RC, sklo: SKLO, ram: BILA, ramS: 0.28, pricle: BILA });
  K.okna(G, N, Cz, { pozice: OW, pocet: 3, sirka: 1.2, rady: [[21.9, 24.1]], sklo: SKLO, ram: BILA, ramS: 0.15, pricle: BILA });
  K.okna(G, Cz, [0, 0], { pocet: 1, sirka: 1.05, rady: RC, sklo: SKLO, ram: BILA, ramS: 0.28, pricle: BILA });
  K.dvere(G, Cz, [0, 0], 1.3, 1.2, 23.0, { h0: 20.2, barva: DVERE, ram: BILA, ramS: 0.2 });
  K.okna(G, [0, 0], [S0, 0], { pocet: 1, sirka: 1.15, rady: [...RC, [22.3, 24.3]], sklo: SKLO, ram: BILA, ramS: 0.2, pricle: BILA });
  // mansarda a nízká střecha
  const I = [[-0.3, 2.6], [0.65, 1.15], [S0, 1.15], [S0, 9.9], [3.05, 9.85]], V = K.odsad(PC, 0.35), a = [S0, 5.4, AP];
  for (const i of [0, 1, 3, 4]) { const j = (i + 1) % 5; str([[...V[i], EC], [...V[j], EC], [...I[j], BR], [...I[i], BR]], MANS); }
  const J = K.odsad(I, 0.28);
  for (const i of [0, 1, 3, 4]) { const j = (i + 1) % 5; K.tri('R', G, [...J[i], BR], [...J[j], BR], a, PLECH, [0, 0, 0, 0]); K.quad('X', G, [...J[i], BR - 0.2], [...J[j], BR - 0.2], [...J[j], BR], [...J[i], BR], MANS); }
  const d = [(Cz[0] - N[0]) / LW, (Cz[1] - N[1]) / LW], GW = G.sub(N[0], N[1], Math.atan2(d[1], d[0]));   // rámec Z stěny: s od S k J, t dovnitř
  for (const u of OW) {
    K.box(GW, u - 0.8, u + 0.8, -0.25, 1.9, EC, EC + 2.3, BILA, { top: MANS });
    K.profil(GW, [u - 0.95, -0.25], [u + 0.95, -0.25], [[0, EC + 2.3], [1.9, EC + 2.3], [0.95, EC + 3.0]], 0.2, BILA, { od: -0.05 });
    K.okna(GW, [u - 0.8, -0.25], [u + 0.8, -0.25], { pocet: 1, sirka: 0.8, rady: [[EC + 0.45, EC + 1.6]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false });
  }
  const st = [[0.1, EC], [2.5, EC], [2.45, EC + 0.9], [2.05, EC + 2.0], [1.9, EC + 3.3], [2.1, EC + 3.5], [1.9, EC + 4.1], [1.3, EC + 4.5], [0.7, EC + 4.1], [0.5, EC + 3.5], [0.7, EC + 3.3], [0.55, EC + 2.0], [0.15, EC + 0.9]];
  K.profil(G, Cz, [0, 0], st, 0.7, BILA, { od: -0.35 });
  K.okna(G, Cz, [0, 0], { pocet: 1, sirka: 0.8, rady: [[EC + 0.5, EC + 1.7]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, od: 0.38 });
  K.box(G, 1.6, 3.0, -0.25, 1.6, EC, EC + 2.3, BILA, { top: MANS });                                    // vikýř do ulice
  K.okna(G, [1.6, -0.25], [3.0, -0.25], { pocet: 1, sirka: 0.8, rady: [[EC + 0.45, EC + 1.9]], sklo: SKLO, ram: null, parapet: false });

  // ===== pavilon s terasou mezi domem a č. p. 538
  const W = (L) => K.doRamu(G, L.map(([x, y]) => w(x, y)));
  const T = W([[1667.6, 996.9], [1670.0, 994.8], [1673.7, 996.0], [1673.9, 998.6], [1671.0, 999.5], [1670.9, 1003.8], [1668.6, 1002.4]]);
  K.hranol(G, T, D, 28.0, '#efece0', { vicko: '#cfc5b0' });
  for (const e of K.hrany(G, T)) if (e.divak > 0.3) { K.balustrada(G, e.A, e.B, 28.0, 0.95, BILA, { krok: 1.1 }); K.okna(G, e.A, e.B, { pocet: 2, sirka: 0.9, rady: [[24.2, 25.6]], sklo: SKLO, ram: null, parapet: false }); }
  const PV = W([[1671.0, 999.5], [1673.9, 998.6], [1685.0, 1002.3], [1681.4, 1008.0], [1678.9, 1009.4], [1671.3, 1003.9]]);
  K.hranol(G, PV, D, 31.8, '#e9e2cc', { vicko: '#77775a' });
  K.rimsa(G, PV, 31.5, 0.4, 0.15, BILA);
  for (const e of K.hrany(G, PV)) if (e.sv === 'Z' || e.sv === 'SZ') K.okna(G, e.A, e.B, { pocet: 3, sirka: 1.0, rady: [[28.4, 30.9]], sklo: SKLO, ram: BILA, ramS: 0.15, parapet: false, sviti: 0.8 });
  const Sl = W([[1669.9, 999.6]])[0];
  K.box(G.sub(Sl[0], Sl[1]), -0.05, 0.05, -0.05, 0.05, 28, 30.2, '#6b4a32'); K.jehlan(G, Sl[0], Sl[1], 1.7, 0, 30.0, 30.9, 4, '#e8d9b4');
}
