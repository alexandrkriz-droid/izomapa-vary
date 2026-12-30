// Sadová 360: východní pokračování sanatoria Kriváň (800) ke Dvořákovým sadům. Světle růžová fasáda s bílým štukem, tři patra
// v osmi osách (3 + 2 + 3), v 1. patře trojúhelné frontony, uprostřed balkony nad sebou, konzolová římsa; strmá červenohnědá
// mansarda s okny na severní a východní straně (valbový konec), za hřebenem světlá plochá střecha. Před domem stojí přízemní
// restaurace (model sadova-bez-adresy-84681878). Podle fotek z Commons (113, 106, 01 u čp. 800; 05 od SV), ortofota a laseru
// DMP 1G (římsa ~399,3, hřeben ~404,5, zadní okap ~401 m n. m.). Jižní strana do svahu (z mapy vidět) je odhad.
// ---- společný základ (stejný v modelech 800, 360 a přízemní restaurace 84681878), aby stavby výškově navazovaly
// Rámec N: s podél severního průčelí od SV rohu 360 k nároží 800 (k SZ), t dovnitř bloku; rámec R: s podél Sadové od hranice
// 800/787 k JZ (nároží s −24,6), t dovnitř. h = 0 je úroveň terasy sanatoria (380 m n. m.), ukotvená nad chodníkem u nároží.
function krivan(M, K) {
  const w = (x, y) => [x - (M.data.ram.x - M.ram.x), y - (M.data.ram.y - M.ram.y)], n = w(1253.19, 1375.74), r = w(1192.73, 1369.56);
  const zs = K.vyska(...K.svet.sub(r[0], r[1], -2.20289).xy(-26, -1)) + 1.6 - M.g;
  return { N: K.svet.sub(n[0], n[1], 2.8471, zs), R: K.svet.sub(r[0], r[1], -2.20289, zs), DNO: Math.min(K.dno - zs, -4) };
}
function balkon(K, G, s0, s1, h, v, o = {}) {
  const Z = o.zab || '#2c2d30', B = o.deska || '#f3ead8', t0 = o.t || 0;
  K.box(G, s0, s1, t0 - v, t0, h - 0.24, h, B, { dno: true });
  for (let i = 0, n = Math.max(2, Math.round((s1 - s0) / 1.9)); i < n; i++) { const s = s0 + 0.3 + (s1 - s0 - 0.6) * i / (n - 1); K.box(G, s - 0.16, s + 0.16, t0 - v * 0.75, t0, h - 0.75, h - 0.24, B, { dno: true }); }
  K.box(G, s0, s1, t0 - v, t0 - v + 0.06, h + 0.92, h + 1.0, Z);
  for (const s of [s0, s1 - 0.06]) K.box(G, s, s + 0.06, t0 - v, t0, h + 0.92, h + 1.0, Z);
  for (let s = s0; s <= s1 - 0.05; s += 0.3) K.box(G, s, s + 0.05, t0 - v, t0 - v + 0.05, h, h + 0.95, Z);
}
const fronton = (K, G, s, t, w, h, v, col) => K.profil(G, [s - w / 2, t], [s + w / 2, t], [[0, h], [w, h], [w / 2, h + v]], 0.18, col, { od: 0 });
// okna a štuk jednoho průčelí: osy v rámci G, líc t, patra RADY
function osyOken(K, G, osy, t, o) {
  const A = [osy[0] - 1.5, t], B = [osy[osy.length - 1] + 1.5, t], poz = osy.map((s) => s - A[0]), { STUK, ZED, RADY } = o, sirka = o.sirka || 1.15;
  K.okna(G, A, B, { pozice: poz, pocet: osy.length, sirka, rady: RADY, sklo: '#3b4552', ram: STUK, ramS: 0.2, parapet: true, pricle: STUK });
  for (const s of osy) {
    if (o.front !== undefined) fronton(K, G, s, t, sirka + 0.85, RADY[o.front][1] + 0.28, 0.55, STUK);
    RADY.forEach(([h0, h1], i) => { K.box(G, s - sirka / 2, s + sirka / 2, t - 0.07, t, h0 - 0.75, h0 - 0.25, K.sv(ZED, 1.06)); if (i !== o.front) K.box(G, s - sirka / 2 - 0.35, s + sirka / 2 + 0.35, t - 0.18, t, h1 + 0.25, h1 + 0.42, STUK); });
  }
}
function rimsy(K, G, s0, s1, t, E, STUK, ZED) {
  K.box(G, s0, s1, t - 0.25, t, 4.6, 5.0, STUK); K.box(G, s0, s1, t - 0.16, t, 9.0, 9.25, STUK); K.box(G, s0, s1, t - 0.1, t, 9.25, 9.7, K.sv(STUK, 0.96)); K.box(G, s0, s1, t - 0.12, t, 13.2, 13.35, STUK);
  K.box(G, s0, s1, t - 0.1, t, 17.6, 18.4, K.sv(ZED, 1.07)); K.box(G, s0, s1, t - 0.6, t, E - 0.75, E, STUK, { dno: true });
  for (let s = s0 + 0.45; s < s1; s += 0.92) K.box(G, s - 0.13, s + 0.13, t - 0.45, t, E - 1.3, E - 0.75, STUK, { dno: true });
}
const mansOkno = (K, G, s, t, E) => { K.box(G, s - 0.75, s + 0.75, t, t + 1.4, E + 0.55, E + 2.5, '#38302d', { top: '#38302d' }); K.okna(G, [s - 0.75, t], [s + 0.75, t], { pocet: 1, sirka: 1.0, rady: [[E + 0.8, E + 2.15]], sklo: '#55636f', ram: '#e8e2d4', ramS: 0.1, parapet: false }); };
export default function (M, K) {
  const { N, DNO } = krivan(M, K);
  const ZED = '#e8cdc6', STUK = '#f8f0ea', PAR = '#dfc0b8', SOKL = '#b9a59d', CER = '#643a36', CER2 = '#704742', SVE = '#dad0c4', DV = '#eee4d8', SKLO = '#3b4552', E = 19.3, HB = 21.1, HR = 24.6, D = 14.85;
  K.box(N, 0, 22.42, 0, D, DNO, 0.2, SOKL); K.box(N, 0, 22.42, 0, D, 0.2, E, ZED);
  K.box(N, 0, 22.42, D - 0.02, D + 0.04, DNO, HB - 0.05, DV); K.box(N, 8.5, 13.2, D, 15.7, DNO, 20.4, DV, { top: '#a89f95' });
  // střecha: mansarda na S a V, světlá plocha za hřebenem
  const a = [[22.42, -0.3], [-0.3, -0.3], [-0.3, D + 0.1]], b = [[22.42, 0.75], [0.75, 0.75], [0.75, D + 0.1]], c = [[22.42, 7.3], [6.4, 7.3]];
  for (let i = 0; i < 2; i++) K.quad('R', N, [...a[i], E], [...a[i + 1], E], [...b[i + 1], E + 2.7 - (i ? 0.9 : 0)], [...b[i], E + 2.7], CER);
  K.quad('R', N, [...b[0], E + 2.7], [...b[1], E + 2.7], [...c[1], HR], [...c[0], HR], CER2);
  K.tri('R', N, [...b[1], E + 2.7], [...b[2], HB], [...c[1], HR], K.sv(CER2, 0.94));
  K.quad('R', N, [...c[0], HR], [...c[1], HR], [0.75, D + 0.1, HB], [22.42, D + 0.1, HB], SVE);
  K.profil(N, [0.75, D + 0.04], [-0.3, D + 0.04], [[0, E], [1.0, E], [0, HB]], 0.03, DV);
  K.tram(N, [6.4, 7.3, HR], [0.75, 0.75, E + 2.7], 0.3, 0.15, '#8c5a52'); K.tram(N, [6.4, 7.3, HR], [0.75, D, HB], 0.3, 0.15, '#8c5a52');
  K.box(N, 0, 22.42, D - 0.25, D, E, HB - 0.02, DV);
  for (const [s, t] of [[9.5, 8.3], [16.5, 8.3], [21.4, 8.2]]) { K.box(N, s - 0.8, s + 0.8, t - 0.35, t + 0.35, 23, 26.1, '#a98f80', { top: '#4e4a45' }); }
  // průčelí k S
  const RADY = [[5.8, 8.2], [10.2, 12.5], [14.5, 16.6]], o = { STUK, ZED, RADY, front: 0, sirka: 1.1 };
  const OSY = [1.9, 4.4, 6.9, 10.2, 12.2, 15.6, 18.1, 20.6];
  osyOken(K, N, OSY, 0, o); rimsy(K, N, 0, 22.42, 0, E, STUK, ZED);
  for (const s of OSY) mansOkno(K, N, s, -0.05, E);
  K.box(N, 0, 22.42, -0.08, 0, 0.2, 4.6, PAR); K.pasy(N, [0, -0.08], [22.42, -0.08], 0.2, 4.6, 0.6, K.sv(PAR, 0.9));
  balkon(K, N, 9.1, 13.3, 5.1, 1.2); balkon(K, N, 9.3, 13.1, 9.8, 1.1); balkon(K, N, 16.2, 20.0, 5.1, 1.0);
  K.pilastry(N, [0, 0], [22.42, 0], [0.25, 8.6, 13.8, 22.1], 0.42, 0.14, 5.0, 17.6, STUK);
  // východní konec: užší štuk, čtyři osy
  const V = N.sub(0, D, -Math.PI / 2), OV = [2.2, 5.4, 9.2, 12.6];
  osyOken(K, V, OV, 0, { ...o, front: undefined }); rimsy(K, V, 0, D, 0, E, STUK, ZED); for (const s of OV.slice(1)) mansOkno(K, V, s, -0.05, E - 0.1);
  // jižní strana: hladká světlá omítka, řady obdélných oken, nízký výstupek (odhad)
  const RD = [[2.4, 4.3], [6.4, 8.4], [10.5, 12.5], [14.6, 16.5], [18.3, 19.9]], DO = { sirka: 1.15, rady: RD, sklo: SKLO, ram: '#fbf5ec', ramS: 0.13, parapet: true };
  K.okna(N, [22.42, D + 0.04], [13.2, D + 0.04], { ...DO, pocet: 4, okraj: 0.9 }); K.okna(N, [8.5, D + 0.04], [0, D + 0.04], { ...DO, pocet: 3, okraj: 1.1 });
  K.okna(N, [13.2, 15.7], [8.5, 15.7], { ...DO, pocet: 2, okraj: 0.8, sirka: 0.95 });
  K.box(N, 0, 22.42, D + 0.04, D + 0.25, E + 1.15, E + 1.45, STUK);
  K.stromyPryc(N, 11, 17, 5); K.stromyPryc(N, 2, 17, 4);
}
