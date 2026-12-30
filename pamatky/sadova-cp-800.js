// Sadová 800, sanatorium Kriváň: velký nárožní dům do L na začátku řady, severní křídlo ke Dvořákovým sadům, západní do Sadové.
// Teple žlutá fasáda s bílým štukem, nárožní bosáž, parter s půlkruhovými okny, tři patra (trojúhelné frontony, vlysy), balkony
// nad sebou, konzolová římsa, tmavě hnědá mansarda s okny, za hřebenem velká světlá plochá střecha se světlíkem. Vysoká terasa
// s balustrádou, osmiboký prosklený altán na nároží, druhý menší u hranice s čp. 787, stříška nad vstupem, bílý dvorní trakt.
// Podle fotek z Commons (01 celé nároží, 065 Sadová, 05 střechy od SV), ortofota a laseru DMP 1G (římsa ~399,3, hřeben ~404,8,
// zadní okap ~401 m n. m., terasa 380). Dvorní strany jsou odhad.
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
  const { N, R, DNO } = krivan(M, K);
  const ZED = '#ecc985', STUK = '#f6edd8', PAR = '#e6c07c', SOKL = '#d9bd8b', TMA = '#4a3b37', TMA2 = '#574742', SVE = '#d9cfc2', DV = '#efe5cf', SKLO = '#3b4552', E = 19.3, HB = 21.1, HR = 24.8;
  const nr = (s, t) => R.st(...N.xy(s, t));                                // rámec N -> R
  // ===== hmota (půdorys z dat) a střecha po rovnoběžných pásech kolem nároží
  const P = [[0, 0], [0.4, 16.25], [-15.2, 16.5], nr(22.5, 14.7), nr(22.4, 0.2), [-24.6, 0]];
  K.hranol(R, P, DNO, 0.2, SOKL, { vicko: false }); K.hranol(R, P, 0.2, E, ZED, { vicko: false });
  K.box(R, -16.6, -7.7, -1.25, 0.1, DNO, E, ZED);                          // rizalit do Sadové
  const roh = (d) => { const a = nr(0, 0.2 + d), b = nr(40, 0.2 + d), k = (d - a[1]) / (b[1] - a[1]); return [a[0] + (b[0] - a[0]) * k, d]; };
  const pas = (d, h) => [[0.05, d, h], [...roh(d), h], [...nr(22.4, 0.2 + d), h]];
  const q3 = (A, B, col) => { for (let i = 0; i < 2; i++) K.quad('R', R, A[i], A[i + 1], B[i + 1], B[i], col); };
  const p0 = pas(-0.3, E), p1 = pas(0.75, E + 2.7), p2 = pas(7.3, HR);
  const zad = [[0.4, 16.4, HB], [-15.3, 16.65, HB], [...nr(22.5, 14.85), HB]];
  q3(p0, p1, TMA); q3(p1, p2, TMA2); q3(p2, zad, SVE);
  for (let i = 0; i < 2; i++) K.quad('X', R, [zad[i][0], zad[i][1] - 0.15, E - 0.2], [zad[i + 1][0], zad[i + 1][1] - 0.15, E - 0.2], [zad[i + 1][0], zad[i + 1][1] - 0.15, HB - 0.05], [zad[i][0], zad[i][1] - 0.15, HB - 0.05], DV);
  for (const [G, s, z] of [[R, 0.02, 1], [N, 22.45, -1]]) {                // štítové zdi k 787 a 360
    const D = z > 0 ? 16.3 : 14.7, zl = [[0, E], [0.75, E + 2.7], [7.3, HR], [D, HB], [D, E]].map(([t, h]) => [t, h - 0.05]);
    if (z > 0) K.profil(G, [s, 0], [s, D], zl, 0.03, DV); else K.profil(G, [s, D], [s, 0], zl.map(([t, h]) => [D - t, h]), 0.03, DV);
  }
  // mansarda nad rizalitem
  K.quad('R', R, [-16.75, -1.55, E], [-7.55, -1.55, E], [-7.55, -0.5, E + 2.7], [-16.75, -0.5, E + 2.7], TMA); K.quad('R', R, [-16.75, -0.5, E + 2.7], [-7.55, -0.5, E + 2.7], [-7.55, 1.2, E + 2.95], [-16.75, 1.2, E + 2.95], TMA2);
  for (const s of [-16.75, -7.55]) { K.tri('X', R, [s, -1.55, E], [s, 0.8, E], [s, -0.5, E + 2.7], TMA); K.tri('X', R, [s, 0.8, E], [s, 0.8, E + 2.75], [s, -0.5, E + 2.7], TMA); }
  // hřebenové lišty, komínky, světlík
  K.tram(R, [...p2[1]], [zad[1][0], zad[1][1], HB], 0.5, 0.2, '#8a7a6c');
  K.box(N, 30.0, 34.0, 8.0, 12.2, 22.0, 24.9, '#a59c97', { top: '#b9b2ad' });
  for (const [G, s, t] of [[R, -4.2, 11.5], [R, -10.5, 13.2], [N, 25.5, 9.5], [N, 37.2, 11.0]]) K.box(G, s - 0.35, s + 0.35, t - 0.3, t + 0.3, 21.5, 24.6, '#8d6a58', { top: '#4e4a45' });

  // ===== průčelí
  const RADY = [[5.8, 8.2], [10.2, 12.5], [14.5, 16.6]], o = { STUK, ZED, RADY, front: 1 };
  const zap = [[[-22.9, -20.6, -18.3], 0], [[-14.7, -12.15, -9.6], -1.25], [[-6.1, -3.8, -1.5], 0]];
  const sev = [[46.0], [42.6, 40.2, 37.8], [34.6, 32.2, 29.8], [24.0]];
  for (const [osy, t] of zap) { osyOken(K, R, osy, t, o); for (const s of osy) mansOkno(K, R, s, t - 0.05, E); }
  for (const osy of sev) { osyOken(K, N, osy.slice().reverse(), 0.2, o); for (const s of osy) mansOkno(K, N, s, 0.15, E); }
  osyOken(K, N, [27.0], 0.2, { ...o, sirka: 2.4 }); mansOkno(K, N, 27.0, 0.15, E);
  for (const [a, b, t] of [[-24.6, -16.6, 0], [-16.6, -7.7, -1.25], [-7.7, 0, 0]]) rimsy(K, R, a, b, t, E, STUK, ZED);
  rimsy(K, N, 22.4, 48.0, 0.2, E, STUK, ZED);
  // parter s půlkruhovými okny a bosáží, sloupový portikus v Sadové, nárožní bosáž
  const pasyP = (G, a, b, t) => { K.box(G, a, b, t - 0.08, t, 0.2, 4.6, PAR); K.pasy(G, [a, t - 0.08], [b, t - 0.08], 0.2, 4.6, 0.6, K.sv(PAR, 0.88)); };
  pasyP(R, -24.6, -16.6, 0); pasyP(R, -7.7, 0, 0); pasyP(N, 22.4, 48.0, 0.2); pasyP(R, -16.6, -7.7, -1.25);
  const ob = (G, osy, t) => K.okna(G, [osy[0] - 1.5, t], [osy[osy.length - 1] + 1.5, t], { pozice: osy.map((s) => s - osy[0] + 1.5), pocet: osy.length, sirka: 1.4, rady: [[0.9, 3.1]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.16, parapet: false, od: 0.13, sviti: 0.6 });
  for (const [osy, t] of zap) ob(R, osy, t); for (const osy of sev) ob(N, osy.slice().reverse(), 0.2); ob(N, [27.0], 0.2);
  K.sloupy(R, [-16.0, -2.5], [-8.3, -2.5], 5, 0, 4.6, 0.24, STUK); K.box(R, -16.5, -7.8, -2.9, -1.2, 4.6, 5.05, STUK, { dno: true });
  balkon(K, R, -16.4, -7.9, 5.1, 1.6, { t: -1.25 }); balkon(K, R, -15.4, -8.9, 9.8, 1.3, { t: -1.25 });
  balkon(K, N, 36.6, 43.8, 5.1, 1.4, { t: 0.2 }); balkon(K, N, 38.8, 41.6, 9.8, 1.2, { t: 0.2 }); balkon(K, N, 25.0, 29.0, 5.1, 1.2, { t: 0.2 }); balkon(K, N, 25.2, 28.8, 9.8, 1.1, { t: 0.2 });
  for (let h = 0.4; h < 17.4; h += 0.95) { K.box(R, -24.72, -23.95, -0.13, 0.4, h, h + 0.55, STUK); K.box(N, 47.35, 48.1, 0.07, 0.6, h, h + 0.55, STUK); for (const s of [-16.6, -8.3]) K.box(R, s, s + 0.6, -1.36, -1.2, h, h + 0.55, STUK); }
  for (const s of [22.6, 28.9, 36.2, 44.4]) K.box(N, s - 0.08, s + 0.08, 0.0, 0.2, 0.2, E - 0.7, '#3a3533');   // svody
  for (const s of [-16.85, -7.4]) K.box(R, s - 0.08, s + 0.08, -0.2, 0, 0.2, E - 0.7, '#3a3533');

  // ===== dvorní strany: hladká krémová omítka, řady oken; bílý nízký dvorní trakt (orto)
  const RD = [[6.6, 8.6], [10.6, 12.6], [14.6, 16.5], [18.3, 20.0]];
  for (const [a, b] of [[[0.4, 16.25], [-15.2, 16.5]], [[-15.2, 16.5], nr(22.5, 14.7)]]) K.profil(R, a, b, [[0, DNO], [Math.hypot(a[0] - b[0], a[1] - b[1]), DNO], [Math.hypot(a[0] - b[0], a[1] - b[1]), E], [0, E]], 0.03, DV);
  K.okna(R, [-15.2, 16.5], nr(22.5, 14.7), { od: 0.08, pocet: 5, okraj: 1.2, sirka: 1.15, rady: RD, sklo: SKLO, ram: '#faf4e6', ramS: 0.12, parapet: true });
  K.okna(R, [0.4, 16.25], [-15.2, 16.5], { od: 0.08, pocet: 6, okraj: 1.2, sirka: 1.15, rady: RD, sklo: SKLO, ram: '#faf4e6', ramS: 0.12, parapet: true });
  const Q = [nr(35.4, 14.65), nr(13.5, 14.95), nr(12.4, 21.5), nr(35.3, 29.0), nr(40.8, 29.2)];
  K.hranol(R, Q, DNO, 4.9, '#dcd6ca', { vicko: '#dddddb' }); K.rimsa(R, Q, 4.7, 0.3, 0.12, '#eeece6', { top: '#dddddb' });
  for (const [s, t] of [[20, 17.5], [25, 17.8], [30, 17.3], [28, 22.5], [34, 21.5], [36, 26]]) K.box(N, s - 0.35, s + 0.35, t - 0.35, t + 0.35, 4.9, 5.3, '#b5b5b3');
  for (const [s, t] of [[18, 18], [26, 20], [34, 23]]) K.stromyPryc(N, s, t, 6);

  // ===== terasa, altány, stříška nad vstupem
  const teren = (G, s, t) => K.vyskaF(G, s, t);
  K.box(R, -29.6, -11.5, -5.0, 0.0, DNO, 0.12, SOKL, { top: '#c9beb0' }); K.box(N, 37.6, 51.0, -6.6, 0.2, DNO, 0.1, SOKL, { top: '#c9beb0' });
  K.box(R, -29.6, -11.5, -5.12, -5.0, -0.1, 0.14, STUK);
  for (let s = -27.4; s <= -11.4; s += 2.25) { K.box(R, s - 0.2, s + 0.2, -5.1, -4.7, 0.1, 1.25, STUK); if (s < -12) { K.box(R, s + 0.2, s + 2.05, -4.95, -4.88, 1.0, 1.1, '#2c2d30'); for (let u = 0.45; u < 2.0; u += 0.3) K.box(R, s + u, s + u + 0.05, -4.94, -4.89, 0.12, 1.0, '#2c2d30'); } }
  for (const s of [-25.1, -20.6, -16.1]) { K.box(R, s - 0.05, s + 0.05, -4.95, -4.85, 1.25, 3.0, '#2c2d30'); K.jehlan(R, s, -4.9, 0.13, 0.24, 3.0, 3.5, 6, '#e8e0c4', { buf: 'X', vicko: '#2c2d30' }); }
  K.box(R, -20.8, -13.6, -4.2, -1.4, 2.7, 2.8, '#d08a3e', { dno: true }); for (const s of [-20.6, -17.2, -13.8]) K.box(R, s - 0.04, s + 0.04, -4.15, -4.07, 0.1, 2.7, '#8d8f8f');   // oranžová markýza (orto)
  const altan = (G, s, t, r, h, v, dno) => {
    const P8 = (q) => Array.from({ length: 8 }, (_, i) => [s + Math.cos((i + 0.5) / 8 * 2 * Math.PI) * q, t + Math.sin((i + 0.5) / 8 * 2 * Math.PI) * q]), A8 = P8(r);
    K.hranol(G, A8, dno, h, SOKL, { vicko: false }); K.hranol(G, A8, h, h + v, '#f0e6cb', { vicko: false }); K.rimsa(G, A8, h + 1.05, 0.12, 0.08, STUK);
    for (let i = 0; i < 8; i++) { const a = A8[i], b = A8[(i + 1) % 8], L = Math.hypot(b[0] - a[0], b[1] - a[1]); K.okna(G, a, b, { pocet: 1, sirka: L * 0.72, rady: [[h + 1.3, h + v - 0.75]], oblouk: 'seg', sklo: '#6d7f88', ram: null, parapet: false, sviti: 0.8 }); }
    K.jehlan(G, s, t, r + 0.7, 0.35, h + v, h + v + r * 0.62, 8, '#3a3b3f', { rot: Math.PI / 8 }); K.box(G, s - r * 0.6, s + r * 0.6, t - r * 0.6, t + r * 0.6, h + v - 0.1, h + v + 0.05, '#3a3b3f');
    K.jehlan(G, s, t, 0.35, 0.05, h + v + r * 0.62, h + v + r * 0.62 + 1.2, 6, '#3a3b3f'); K.koule(G, s, t, h + v + r * 0.62 + 0.35, 0.28, '#3a3b3f');
  };
  altan(N, 49.6, -5.4, 2.6, 0.1, 3.5, DNO);
  altan(R, 0.6, -4.2, 2.0, Math.max(0.1, teren(R, 0.6, -4.2) + 0.25), 2.7, DNO);
  K.box(N, 38.4, 44.0, -8.8, -4.4, 3.3, 3.6, '#4d5257', { dno: true, top: '#5d666d' }); K.box(N, 39.6, 42.8, -4.4, 0.1, 3.3, 3.5, '#5d666d', { dno: true });
  for (const [s, t] of [[38.7, -8.5], [43.7, -8.5], [38.7, -4.7], [43.7, -4.7]]) K.box(N, s - 0.09, s + 0.09, t - 0.09, t + 0.09, DNO, 3.3, '#55585b');
  K.schody(N.sub(41.2, -6.6, -Math.PI / 2), 3.4, 0, -1.8, 1.8, DNO, 0.05, 8, '#b7b0a4');
  K.dvere(N, [39.0, 0.2], [43.4, 0.2], 2.2, 2.0, 3.0, { h0: 0.1, barva: '#6b4a32', ram: STUK, ramS: 0.15, od: 0.16 });
}
