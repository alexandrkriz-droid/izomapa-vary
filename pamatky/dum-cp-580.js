// Dům čp. 580 (Mariánskolázeňská 580/31), světle zelený klasicistní nájemní dům o pěti osách. Modelář: modelar-v.
// Podle fotky z Commons (01: čelně z ulice), ortofota ČÚZK a výšek sousedů (laser DMP 1G na domě body nemá).
// Průčelí do ulice (jihozápad, k divákovi mapy): žulový sokl, bosované přízemí se dvěma okny v obloukových šambránách,
// kamenný portál s dvoukřídlými vraty, druhý vchod v oblouku a okno vpravo; kordonová římsa a vlysový pás, v 1. patře okna
// v šambránách s rovnou římsou, segmentovým nástavcem a ornamentem, kordonová římsa pod 2. patrem, okna 2. patra
// v šambránách se segmentovým záklenkem, okapová římsa; mansarda z plechu se třemi vikýři (prostřední dvojitý).
// Boční zdi u vyšších sousedů bez oken, zadní strana a schodišťový výstupek bez fotek: jednoduše. Nápis vynechán.
// Rámec G: s podél ulice od severozápadního rohu, t dovnitř domu; světové souřadnice přes posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const S = K.svet, D = K.dno;
  const ZED = '#c5c99d', DET = '#dfdec8', RUST = '#adb18b', SOKL = '#8d8a84', SKLO = '#3c4550', STRECHA = '#5c6168', VIK = '#4f545a', VRATA = '#3e3128';
  const p0 = w(1464.08, 495.42), p1 = w(1473.42, 488.76);
  const G = S.sub(p0[0], p0[1], Math.atan2(p1[1] - p0[1], p1[0] - p0[0]));
  const L = 11.47, hS = K.vyskaF(G, L / 2, -1.5), z = (h) => hS + h;     // výšky od chodníku před průčelím
  const OKAP = z(12.0), M1 = z(14.7), TOP = z(15.5);
  const Q = [[0, 0], [L, 0], [11.25, 10.73], [1.51, 10.75]];             // hlavní hmota (proti směru hodin)
  const plna = (A, B, h0, h1, c) => K.quad('X', G, [...A, h0], [...B, h0], [...B, h1], [...A, h1], c);

  // ---------- hmota ----------
  K.hranol(G, Q, D, z(0.6), SOKL, { vicko: false });
  plna(Q[0], Q[1], z(0.6), OKAP, ZED);
  plna(Q[1], Q[2], z(0.6), OKAP, K.sv(ZED, 0.93));                         // k domu čp. 308
  plna(Q[2], Q[3], z(0.6), OKAP, K.sv(ZED, 0.9));
  plna(Q[3], Q[0], z(0.6), OKAP, K.sv(ZED, 0.93));                         // k Horníku
  K.box(G, 6.97, 9.15, 10.73, 12.3, D, z(10.5), K.sv(ZED, 0.9), { top: STRECHA });   // schodišťový výstupek
  K.rimsa(G, Q, OKAP - 0.45, 0.45, 0.4, DET, { top: '#9aa08a' });

  // ---------- průčelí ----------
  K.pasy(G, [0, 0], [L, 0], z(0.6), z(4.2), 0.45, RUST);
  const okno = (u, h0, h1, o = {}) => K.okna(G, [0, 0], [L, 0], { pozice: [u], pocet: 1, sirka: 1.05, rady: [[h0, h1]], sklo: SKLO, ram: DET, ramS: 0.2, pricle: '#e9e7dc', sviti: 0.3, ...o });
  // přízemí
  for (const u of [0.15 * L, 0.355 * L, 0.905 * L]) okno(u, z(0.95), z(3.0), { oblouk: 'pul', ramS: 0.22 });
  K.dvere(G, [0, 0], [L, 0], 0.55 * L, 1.55, z(2.9), { oblouk: 'seg', barva: VRATA, ram: '#b9b4a5', ramS: 0.22 });
  K.dvere(G, [0, 0], [L, 0], 0.735 * L, 1.1, z(2.85), { oblouk: 'pul', barva: VRATA, ram: DET, ramS: 0.2 });
  // kordon, vlys, kordon
  K.box(G, -0.05, L + 0.05, -0.22, 0.02, z(4.2), z(4.45), DET);
  K.box(G, 0, L, -0.06, 0.02, z(4.45), z(5.0), K.sv(ZED, 1.03));
  K.box(G, -0.05, L + 0.05, -0.25, 0.02, z(5.0), z(5.25), DET);
  // 1. patro: okna v šambránách s římsou, segmentovým nástavcem a ornamentem
  const osy = [0.17, 0.355, 0.535, 0.71, 0.865].map((f) => f * L);
  for (const u of osy) {
    okno(u, z(5.7), z(7.6));
    K.box(G, u - 0.85, u + 0.85, -0.22, 0.02, z(7.8), z(8.0), DET);
    K.stit(G, [u - 0.8, -0.02], [u + 0.8, -0.02], z(8.0), 0.35, DET, 'pul', { tl: 0.18, od: 0.0, rimsa: false });
    K.box(G, u - 0.18, u + 0.18, -0.24, -0.06, z(8.15), z(8.55), '#c9a99a');
  }
  // kordon pod 2. patrem, 2. patro, okapová římsa
  K.box(G, -0.05, L + 0.05, -0.28, 0.02, z(8.9), z(9.2), DET);
  for (const u of osy) okno(u, z(9.45), z(11.0), { oblouk: 'seg', ramS: 0.18 });

  // ---------- mansarda ----------
  {
    const I = K.odsad(Q, -1.1), aw = [1, G.P(0, 0, M1)[1], G.P(0, 0, OKAP)[1], 0];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', G, [...Q[i], OKAP], [...Q[j], OKAP], [...I[j], M1], [...I[i], M1], STRECHA, aw); }
    const C = I.reduce((a, q) => [a[0] + q[0] / 4, a[1] + q[1] / 4], [0, 0]);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.tri('R', G, [...I[i], M1], [...I[j], M1], [...C, TOP], K.sv(STRECHA, 0.92)); }
    for (const [u, sw] of [[0.26 * L, 0.95], [0.47 * L, 1.75], [0.69 * L, 0.95]]) K.vikyr(G, u, 0.1, Math.PI, sw, 1.3, OKAP + 0.1, 1.35, VIK, STRECHA, { ram: '#e9e7dc' });
    K.box(G, 4.0, 4.6, 6.0, 6.6, M1 - 1.0, TOP + 0.6, '#9a6a52', { top: '#5d4a40' });
  }

  // ---------- zadní strana (bez fotek) ----------
  {
    const tz = K.vyskaF(G, 5, 12.0), rady = [[z(5.7), z(7.4)], [z(9.45), z(11.0)]];
    if (z(1.0) > tz + 0.5) rady.unshift([z(1.0), z(2.8)]);
    K.okna(G, Q[2], Q[3], { pocet: 4, okraj: 1.2, sirka: 1.0, rady, sklo: SKLO, ram: DET, ramS: 0.14, pricle: '#e9e7dc', sviti: 0.3, vynech: [2] });
  }
}
