// Zahradní 2125: hotelový komplex ve svahu nad řadou 653–2101 (v roce 2017 hotel, nápisy vynechány). Dvě budovy na společné podnoži:
// SZ pavilon se zaoblenou SV stranou (bílá podnož, cihlová horní patra, zelená střecha s béžovými chodníčky) a větší JV budova
// (vypouklá bílá zeď s cihlovými konzolkami, zimní zahrada pod šikmým sklem, cihlové hranoly, modrozelený prosklený světlík na JZ,
// JV křídlo s oblou světlou střechou a béžovou terasou), mezi nimi parkoviště. Podle fotky z terasy Thermalu (2017), orta a laseru
// (střechy 411–418 m n. m.). JZ strany k vilám odhad ve stejném stylu. Rámec G: s = východ, t = sever (světové osy), h = m n. m. − 380.
// Svah je v mapě vyhlazený, komplex je proto oproti skutečnosti usazený asi o 6 m níž vůči řadě než podle nadmořských výšek.
export default function (M, K) {
  const BILA = '#ece8de', BIL2 = '#f6f3ea', CIHLA = '#96493b', CIHT = '#7d3b31', SKLO = '#35414d', LEM = '#8b9094', BET = '#a49d93';
  const TRAVA = '#5f7a4f', TRAV2 = '#6f8a5c', BEZ = '#d6c6a4', MODRO = '#5f9aa0', MODR2 = '#7fb4b6', RAMY = '#2f5a55', ASF = '#85837f';
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  // h = m n. m. − 380 (přímo podle laseru); posun VZ srovná rámec s úrovní ulice v mapě (mapa má terén vyhlazený)
  const VZ = -15.1, O = [1100 - OX, 1390 - OY], G = K.ramec(O[0], O[1], VZ, Math.atan2(0, 1));
  const DNO = K.dno + M.g - VZ - 1;
  const okn = (A, B, rady, o = {}) => {                               // okna rovnoměrně po zdi
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), n = o.n || Math.max(1, Math.round(l / (o.roz || 2.6)));
    K.okna(G, A, B, { pozice: o.poz || Array.from({ length: n }, (_, i) => l * (i + 0.5) / n), pocet: o.poz ? o.poz.length : n, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, ...o.k });
  };
  const q = (...a) => a.map(([x, y]) => [x - 1100, y - 1390]);
  const zdi = (P, h0, h1, col, o = {}) => K.hranol(G, P, h0, h1, col, { vicko: false, ...o });
  // zeď s okny po hranách; f(e) vrátí řady oken nebo null
  const okf = (P, f, o = {}) => { for (const e of K.hrany(G, P)) { const r = f(e); if (r && e.L > 1.6) okn(e.A, e.B, r, o); } };
  const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const plocha = (R4, a0, a1, b0, b1, h, col) => {                    // obdélník v souřadnicích čtyřúhelníku (0–1)
    const b = (u, v) => mix(mix(R4[0], R4[1], u), mix(R4[3], R4[2], u), v);
    K.deska(G, K.ccw([b(a0, b0), b(a1, b0), b(a1, b1), b(a0, b1)]), h, col, { buf: 'R' });
  };
  const zubo = (P, h, col, krok, f) => { for (const e of K.hrany(G, P)) { if (f && !f(e)) continue; const Z = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0])); for (let u = krok / 2; u < e.L; u += krok) K.box(Z, u - 0.14, u + 0.14, -0.28, 0, h - 0.55, h, col); } };

  // ===== podnož: parkoviště (404 m n. m.) a snížená zahradní terasa
  const PARK = q([1075.67, 1398.29], [1100.69, 1377.35], [1102.6, 1379.59], [1102.9, 1384.14], [1099.5, 1391], [1103, 1395], [1099.2, 1400.5], [1092.2, 1396.8], [1081.24, 1402.6], [1079.17, 1400.2], [1078.18, 1401.08]);
  zdi(PARK, DNO, 24.0, BET); K.deska(G, K.ccw(PARK), 24.0, ASF);
  K.rimsa(G, PARK, 24.0, 0.45, 0.02, '#c9c4b8');
  const TER = q([1099.2, 1400.5], [1106.8, 1396], [1111, 1402], [1109.92, 1404.67], [1107.68, 1401.03], [1099.17, 1408.24]);
  zdi(TER, DNO, 19.6, BET); K.deska(G, K.ccw(TER), 19.6, '#77736c', { buf: 'R' }); K.rimsa(G, TER, 19.6, 0.5, 0.05, '#c4beb2');
  // zaparkovaná auta
  [['#c9a13f', 1094.6, 1395.2], ['#dfe0e0', 1096.6, 1393.7], ['#4a4d5a', 1098.6, 1392.0], ['#a8332e', 1086.6, 1396.2], ['#e6e6e2', 1082.4, 1399.4]].forEach(([c, x, y], i) => {
    const Z = G.sub(x - 1100, y - 1390, i > 2 ? -0.7 : 0.9); K.box(Z, -2, 2, -0.85, 0.85, 24.15, 24.95, c); K.box(Z, -1.1, 1.0, -0.75, 0.75, 24.95, 25.5, SKLO, { top: c });
  });
  // nízký bílý domek u svahu (laser 408 m n. m.)
  const DOM = q([1095.2, 1383.2], [1100.2, 1379.0], [1102.6, 1383.6], [1098.0, 1387.4]);
  zdi(DOM, 24, 27.4, BILA); K.deska(G, K.ccw(DOM), 27.4, '#8d8378', { buf: 'R' }); K.rimsa(G, DOM, 27.3, 0.3, 0.2, LEM); okf(DOM, () => [[25.2, 26.6]], { roz: 2.8 });

  // ===== SZ pavilon: čtyřúhelník se zaoblenou SV stranou
  const pN = [1087.2, 1418.5], pE = [1100.7, 1410.4], pS = [1092.2, 1396.8], pW = [1079.4, 1406.2], nx = 0.514, ny = 0.857, obl = [];
  for (let i = 1; i < 9; i++) { const k = i / 9, v = Math.sin(Math.PI * k) * 2.3; obl.push([pN[0] + (pE[0] - pN[0]) * k + nx * v, pN[1] + (pE[1] - pN[1]) * k + ny * v]); }
  const PAV = K.ccw(q(pW, pS, pE, ...obl.reverse(), pN)), P4 = q(pW, pS, pE, pN);
  zdi(PAV, DNO, 29.4, BILA); zdi(PAV, 29.4, 36.0, CIHLA); K.rimsa(G, PAV, 29.3, 0.3, 0.2, BIL2);
  zubo(PAV, 35.4, BIL2, 1.0); K.rimsa(G, PAV, 35.4, 0.75, 0.4, CIHT, { top: LEM });
  K.deska(G, PAV, 36.02, LEM, { buf: 'R' }); K.deska(G, K.odsad(PAV, -0.9), 36.1, TRAVA, { buf: 'R' });
  plocha(P4, 0.05, 0.36, 0.06, 0.46, 36.16, BEZ); plocha(P4, 0.36, 0.52, 0.04, 0.3, 36.16, BEZ); plocha(P4, 0.8, 0.94, 0.2, 0.95, 36.16, BEZ); plocha(P4, 0.3, 0.6, 0.76, 0.97, 36.16, BEZ);
  plocha(P4, 0.4, 0.74, 0.34, 0.62, 36.17, TRAV2); plocha(P4, 0.62, 0.86, 0.05, 0.24, 36.2, '#6d7478');
  { const c = [1088.6 - 1100, 1407.4 - 1390]; const Z = G.sub(c[0], c[1], 0.95); K.box(Z, -1, 1, -0.5, 0.5, 36.1, 36.9, '#d5d9da'); const Y = G.sub(-8.2, 12.2, 0.95); K.box(Y, -0.6, 0.6, -0.5, 0.5, 36.1, 37.1, '#c9c6bd', { top: '#5a5d60' }); }
  okf(PAV, (e) => e.n[1] > 0.3 && e.L < 3 ? [[18.6, 20.4], [22.0, 23.8], [26.2, 27.8]] : [[25.4, 27.4]], { roz: 2.5, k: { ram: null, sirka: 1.1 } });
  okf(PAV, () => [[30.4, 32.0], [33.2, 34.8]], { roz: 1.9, k: { ram: null, sirka: 0.9 } });
  { // ustoupená bílá lodžie s terasou uprostřed SV i JZ strany
    const Z = G.sub(pW[0] - 1100, pW[1] - 1390, Math.atan2(pS[1] - pW[1], pS[0] - pW[0]));
    K.box(Z, 4.0, 11.8, -0.7, 0, 29.5, 32.4, BILA); K.box(Z, 3.9, 11.9, -0.85, 0, 32.4, 32.6, BIL2); K.box(Z, 3.9, 11.9, -0.85, -0.78, 32.6, 33.5, '#c8cfd0');
    K.okna(Z, [4.0, -0.7], [11.8, -0.7], { pocet: 2, okraj: 1.2, sirka: 2.0, rady: [[29.9, 31.9]], sklo: SKLO, ram: null, parapet: false });
    const Y = G.sub(pE[0] - 1100, pE[1] - 1390, Math.atan2(pN[1] - pE[1], pN[0] - pE[0]));
    K.box(Y, 3.6, 12.0, -2.9, 0, 29.5, 32.4, BILA); K.box(Y, 3.5, 12.1, -3.0, 0, 32.4, 32.6, BIL2); K.box(Y, 3.5, 12.1, -3.0, -2.93, 32.6, 33.5, '#c8cfd0');
    K.okna(Y, [3.6, -2.9], [12.0, -2.9], { pocet: 2, okraj: 1.2, sirka: 2.0, rady: [[29.9, 31.9]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== JV budova: tělo po terasu 411 m n. m., vypouklá bílá zeď k SV
  const OBL = q([1131.96, 1377.12], [1131.1, 1380.2], [1129.4, 1384.0], [1127.0, 1387.8], [1123.9, 1391.6], [1120.0, 1395.4], [1115.4, 1399.4]);
  const TEL = K.ccw([...q([1113.07, 1371.59], [1118.49, 1366.29]), ...OBL, ...q([1111.4, 1401.4], [1106.8, 1400], [1102.7, 1393.4], [1099.2, 1390.4], [1102.9, 1384.14])]);
  zdi(TEL, DNO, 31.0, BILA); K.deska(G, TEL, 31.0, BEZ);
  const obla = (e) => e.n[1] > 0.1 && e.n[0] > 0.3, jv = (e) => e.n[0] > 0.3 && e.n[1] < -0.3, jz = (e) => e.n[0] < 0 && e.n[1] < 0;
  for (const e of K.hrany(G, TEL)) {
    const Z = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]));
    if (obla(e) || jv(e)) { K.box(Z, 0, e.L, 0, 0.5, 31.0, 32.0, BIL2); for (let u = 0.5; u < e.L; u += 1.0) K.box(Z, u - 0.14, u + 0.14, -0.22, 0, 30.6, 31.3, CIHLA); K.box(Z, 0, e.L, -0.25, 0.5, 31.9, 32.1, BIL2); }
    if (obla(e)) okn(e.A, e.B, [[17.6, 19.9], [21.2, 23.6], [24.9, 26.3], [28.1, 29.6]], { roz: 2.5, k: { ram: null, sirka: 1.0 } });
    if (jv(e)) { okn(e.A, e.B, [[20.8, 22.6], [24.2, 26.0], [27.6, 29.4]], { roz: 2.6, k: { ram: null, sirka: 1.2 } }); }
    if (jz(e)) okn(e.A, e.B, [[24.4, 26.2], [27.6, 29.4]], { roz: 2.6, k: { ram: null, sirka: 1.4 } });
  }
  // vyšší část s vegetační střechou (417) a modrozeleným proskleným světlíkem podél JZ hrany
  const ST = q([1102.9, 1384.14], [1112.2, 1372.9], [1121.6, 1382.6], [1110.8, 1394.8]);   // JZ hrana 0 -> 1
  zdi(ST, 31, 36.0, CIHLA); okf(ST, (e) => (jz(e) ? [[31.8, 33.9]] : null), { roz: 2.2, k: { ram: null, sirka: 1.6 } });
  K.box(G.sub(ST[0][0], ST[0][1], Math.atan2(ST[1][1] - ST[0][1], ST[1][0] - ST[0][0])), 0, 14.5, -0.2, 0.1, 30.8, 31.15, BIL2);
  const bod = (u, v) => mix(mix(ST[0], ST[1], u), mix(ST[3], ST[2], u), v);
  K.deska(G, K.ccw([bod(0, 0.28), bod(1, 0.28), bod(1, 1), bod(0, 1)]), 37.0, LEM, { buf: 'R' });
  zdi(K.ccw([bod(0, 0.28), bod(1, 0.28), bod(1, 1), bod(0, 1)]), 36, 37.0, CIHT);
  plocha(ST, 0.03, 0.97, 0.36, 0.96, 37.06, TRAVA); plocha(ST, 0.02, 0.2, 0.36, 0.96, 37.12, BEZ); plocha(ST, 0.42, 0.7, 0.42, 0.96, 37.12, BEZ); plocha(ST, 0.24, 0.38, 0.5, 0.8, 37.12, TRAV2); plocha(ST, 0.52, 0.62, 0.52, 0.7, 37.15, TRAV2);
  { // světlík: pultové sklo s příčlemi, spodní hrana na JZ
    const g = (u, v) => [...bod(u, 0.01 + v * 0.29), 34.9 + v * 2.2], nU = 9, nV = 4;
    for (let i = 0; i < nU; i++) for (let j = 0; j < nV; j++) K.quad('X', G, g(i / nU, j / nV), g((i + 1) / nU, j / nV), g((i + 1) / nU, (j + 1) / nV), g(i / nU, (j + 1) / nV), (i + j) % 2 ? MODRO : MODR2, [0.15, 1, 0, 0]);
    for (let i = 0; i <= nU; i++) { const a = g(i / nU, 0), b = g(i / nU, 1); K.tram(G, [a[0], a[1], a[2] + 0.06], [b[0], b[1], b[2] + 0.06], 0.14, 0.12, '#b5d2d0'); }
    for (let j = 0; j <= nV; j++) { const a = g(0, j / nV), b = g(1, j / nV); K.tram(G, [a[0], a[1], a[2] + 0.06], [b[0], b[1], b[2] + 0.06], 0.14, 0.12, '#b5d2d0'); }
    for (const u of [0, 1]) K.quad('X', G, [...bod(u, 0.01), 34.9], [...bod(u, 0.3), 34.9], [...bod(u, 0.3), 37.1], [...bod(u, 0.01), 34.9], MODRO);
  }
  // zimní zahrada na SV terase: tmavozelené rámy, svislé sklo a šikmá skleněná střecha
  const ZZ = q([1111.8, 1394.0], [1121.0, 1383.6], [1124.0, 1386.4], [1114.2, 1396.6]);      // 0 -> 1 vnitřní hrana, 3 -> 2 vnější
  const zb = (u, v) => mix(mix(ZZ[0], ZZ[1], u), mix(ZZ[3], ZZ[2], u), v);
  zdi(ZZ, 31, 33.4, SKLO);
  for (let i = 0; i < 10; i++) K.quad('X', G, [...zb(i / 10, 0), 35.6], [...zb((i + 1) / 10, 0), 35.6], [...zb((i + 1) / 10, 1.06), 33.4], [...zb(i / 10, 1.06), 33.4], i % 2 ? '#6f938a' : '#5d8079', [0.2, 1, 0, 0]);
  for (let i = 0; i <= 10; i++) { const a = zb(i / 10, 0), b = zb(i / 10, 1.06); K.tram(G, [...a, 35.66], [...b, 33.46], 0.14, 0.12, RAMY); K.box(G.sub(b[0], b[1], 0.8), -0.07, 0.07, -0.07, 0.07, 31, 33.4, RAMY); }
  // cihlové hranoly: věžová SZ část s okénky (418), nižší hranol u parkoviště (417), strojovna přes celou hloubku (418)
  const hran = (P, h0, h1, strecha) => { zdi(P, h0, h1, CIHLA); K.rimsa(G, P, h1 - 0.1, 0.4, 0.15, CIHT, { top: LEM }); K.deska(G, K.ccw(P), h1 + 0.02, strecha, { buf: 'R' }); };
  const VEZ = q([1102.7, 1393.2], [1105.6, 1390.4], [1111.4, 1395.6], [1106.8, 1400.0]); hran(VEZ, 24, 38.0, '#8f8a83');
  okf(VEZ, () => [[26.0, 27.0], [29.4, 30.4], [32.8, 33.8], [35.6, 36.6]], { n: 2, k: { ram: null, sirka: 0.8 } });
  for (const e of K.hrany(G, VEZ)) if (e.n[0] < 0) { const Z = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0])); for (const h of [27.8, 31.2, 34.4]) K.box(Z, 0, 1.2, -0.05, 0, h, h + 0.5, BIL2); }
  const NIZ = q([1099.2, 1390.4], [1102.7, 1386.0], [1106.0, 1389.4], [1102.7, 1393.4]); hran(NIZ, 24, 37.0, '#8a857e'); okf(NIZ, (e) => (e.n[0] < 0 ? [[25.0, 27.0], [29.4, 30.8], [33.0, 34.4]] : null), { n: 2, k: { ram: null } });
  const STR = q([1111.5, 1373.7], [1113.5, 1371.8], [1125.2, 1383.2], [1123.0, 1385.6]); hran(STR, 31, 38.0, '#9b958c');
  okf(STR, (e) => (e.L < 4 ? [[32.4, 34.0], [35.4, 36.8]] : null), { n: 1, k: { ram: null } });
  { const Z = G.sub(STR[1][0], STR[1][1], Math.atan2(11.4, 11.7)); K.box(Z, 0.8, 2.2, 0.8, 2.0, 38, 39.0, '#cfd0cc', { top: '#4d5054' }); K.box(Z, 8.0, 8.6, 1.0, 1.6, 38, 39.4, '#b9b7b0', { top: '#4d5054' }); }
  // JV křídlo: ustoupené podlaží s oblou světlou střechou, kolem béžová terasa
  const KR = q([1114.6, 1371.0], [1118.0, 1368.6], [1129.3, 1379.4], [1126.0, 1383.0]), kb = (u, v) => mix(mix(KR[1], KR[2], u), mix(KR[0], KR[3], u), v);   // u podél, v od JV kraje ke strojovně
  zdi(KR, 31, 34.0, BILA); okf(KR, (e) => (jv(e) || e.n[1] > 0.3 || jz(e) ? [[31.3, 33.5]] : null), { roz: 2.2, k: { ram: null, sirka: 1.5 } });
  for (let i = 0; i < 5; i++) {
    const f = (v) => 34.0 + Math.sin(Math.min(1, v) * Math.PI * 0.5) * 1.6, a = i / 5, b = (i + 1) / 5, x0 = -0.03, x1 = 1.03;
    K.quad('R', G, [...kb(x0, a), f(a)], [...kb(x1, a), f(a)], [...kb(x1, b), f(b)], [...kb(x0, b), f(b)], i % 2 ? '#d3d0ca' : '#dcd9d2');
    for (const u of [0, 1]) K.quad('X', G, [...kb(u, a), 34], [...kb(u, b), 34], [...kb(u, b), f(b)], [...kb(u, a), f(a)], BILA);
  }

  // ===== nízká přístavba na JV (terasa a šikmá světlá střecha) u 2101
  const PR = K.ccw([...OBL.slice(0, 5), ...q([1131.4, 1396.6], [1132.15, 1398.35], [1142.53, 1390.78])]);
  zdi(PR, DNO, 19.4, BET); K.deska(G, PR, 19.4, '#6f7276', { buf: 'R' }); K.rimsa(G, PR, 19.4, 0.4, 0.05, '#c4beb2');
  const PV = q([1133.2, 1380.0], [1141.2, 1390.4], [1136.8, 1393.6], [1130.4, 1386.0]); zdi(PV, 19.4, 21.4, BILA);
  K.quad('R', G, [...PV[0], 21.4], [...PV[1], 21.4], [...PV[2], 22.6], [...PV[3], 22.6], '#b7b9ba'); zdi(PV.slice(2).concat([mix(PV[3], PV[0], 0.05), mix(PV[2], PV[1], 0.05)]), 21.4, 22.55, BILA);
  okf(PV, (e) => (jv(e) ? [[19.7, 21.0]] : null), { roz: 2.4, k: { ram: null, sirka: 1.7 } });
}
