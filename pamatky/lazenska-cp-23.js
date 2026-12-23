// Lázeňská 23, dům Raphael (1888): úzký novorenesanční řadový dům mezi Paderewskim č. p. 480 (S) a Galexem č. p. 693 (J).
// Tmavě červené režné cihly s krémovým štukem (šambrány, kvádrová nároží, kordony), 4 osy do Lázeňské: tmavě hnědý dřevěný
// parter s bohatým portálem vpravo, 3 patra, balkon ve 2. patře, balustráda nad římsou (~17,2 m) a vysoký volutový štít
// s letopočtem a nástavcem s erbem (~23 m). K řece stejný štít, žulový sokl a dvoupatrový arkýř s lodžiemi.
// Podle fotek z Commons (05–08 ulice, 01–04 řeka), ortofota (šedozelený plech) a laseru (medián 19,3, max 22,6 m).
// Rámec G: s podél Lázeňské od SZ (č. p. 480) k jihu (č. p. 693), t dovnitř (k řece), h nad chodníkem.
export default function (M, K) {
  const ROHY = [[1525.96, 1111.67], [1530.54, 1105.24]];
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = ([x, y]) => [x - OX, y - OY];
  const O = w(ROHY[0]), O1 = w(ROHY[1]), ANG = Math.atan2(O1[1] - O[1], O1[0] - O[0]), LU = Math.hypot(O1[0] - O[0], O1[1] - O[1]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(LU / 2), ul(LU - 1)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  // rámec stěny A -> B: s podél stěny, −t ven, +t dovnitř; .L = délka
  const stena = (A, B, od = 0) => { const a = Math.atan2(B[1] - A[1], B[0] - A[0]), W = G.sub(A[0] - Math.sin(a) * od, A[1] + Math.cos(a) * od, a); W.L = Math.hypot(B[0] - A[0], B[1] - A[1]); return W; };
  const okna = (W, pozice, sirka, rady, o = {}) => K.okna(W, [0, 0], [W.L, 0], { pozice, pocet: pozice.length, sirka, rady, sklo: SKLO, ram: STUK, ramS: 0.14, parapet: true, pricle: PRICLE, ...o });
  const pas = (W, h0, h1, k, col = STUK, a = 0, b = W.L) => K.box(W, a, b, -k, 0.02, h0, h1, col);
  // nadokenní fronton: 'troj' | 'seg'
  const fronton = (W, u, s, h, v, typ, col = STUK) => K.profil(W, [u - s / 2, 0], [u + s / 2, 0], typ === 'troj' ? [[0, h], [s, h], [s / 2, h + v]] : [[0, h], [s, h], [s * 0.82, h + v * 0.7], [s / 2, h + v], [s * 0.18, h + v * 0.7]], 0.24, col, { od: 0 });
  const zabradli = (W, a, b, k, h, col) => { K.box(W, a, b, -k, -k + 0.06, h + 0.9, h + 1.0, col); for (let u = a; u <= b + 0.01; u += (b - a) / Math.round((b - a) / 0.35)) K.box(W, u - 0.03, u + 0.03, -k, -k + 0.05, h, h + 0.9, col); };
  const CIHLA = '#8f4038', STUK = '#efe4cb', SOKL = '#8f8b84', SKLO = '#3f4853', SKLO2 = '#262b33', PRICLE = '#f1ede2', DREVO = '#5e2f25';
  const PLECH = '#6d807d', ZAB = '#33363a', PORTAL = '#d9bf8b';
  const E = 16.4, EB = 17.2, HR = 20.9;
  const [A, B, C, D] = K.doRamu(G, [[1525.96, 1111.67], [1530.54, 1105.24], [1546.12, 1114.29], [1540.18, 1122.13]].map(w));   // SZ, JZ, JV (řeka), SV (řeka)
  const P = [A, B, C, D];
  K.hranol(G, P, DNO, 0.8, SOKL, { vicko: false });
  K.hranol(G, P, 0.8, E, K.sv(STUK, 0.86), { vicko: false });
  const U = stena(A, B), R = stena(C, D);
  const RADY = [[6.3, 8.2], [10.2, 12.2], [13.9, 15.3]];

  // cihelné pole v daném patře, kvádrová nároží a šambrány se střídavými kameny
  const pole = (W, h0, h1) => K.box(W, 0.1, W.L - 0.1, -0.05, 0.02, h0, h1, CIHLA);
  const kvadry = (W, h0, h1) => { for (let h = h0, i = 0; h < h1 - 0.2; h += 0.42, i++) for (const z of [0, 1]) { const k = i % 2 ? 0.55 : 0.32; K.box(W, z ? W.L - k : 0, z ? W.L : k, -0.12, 0.02, h, Math.min(h1, h + 0.42), STUK); } };
  const kameny = (W, u, s, h0, h1) => { for (let h = h0; h < h1; h += 0.8) for (const z of [-1, 1]) K.box(W, u + z * (s / 2 + 0.25) - 0.16, u + z * (s / 2 + 0.25) + 0.16, -0.1, 0.02, h, h + 0.36, STUK); };
  const patra = (W, os) => {
    for (const [a, b] of [[5.75, 8.9], [9.9, 13.05], [13.55, 15.75]]) { pole(W, a, b); kvadry(W, a, b); }
    for (const [h0, h1, k] of [[5.2, 5.75, 0.2], [8.9, 9.2, 0.25], [9.2, 9.9, 0.1], [13.05, 13.55, 0.18], [15.7, 16.0, 0.2], [16.0, E, 0.5]]) pas(W, h0, h1, k);
    for (let u = 0.35; u < W.L - 0.1; u += 0.65) K.box(W, u - 0.1, u + 0.1, -0.4, 0.02, 15.7, 16.0, STUK);
    okna(W, os, 0.95, RADY.slice(0, 2), { ramS: 0.18, od: 0.08 });
    okna(W, os, 0.95, [RADY[2]], { ramS: 0.18, oblouk: 'seg', od: 0.08 });
    for (const u of os) { for (const [h0, h1] of RADY) kameny(W, u, 0.95, h0, h1); fronton(W, u, 1.3, 8.35, 0.4, 'seg'); fronton(W, u, 1.35, 12.35, 0.5, 'seg'); }
  };
  // volutový štít: štuková deska, v ní cihelné pole, spirály, římsa a nástavec s erbem
  const stit = (W, kk, H) => {
    const c = W.L / 2, F2 = [[c, 0], [c + 1, 0]], z = (q) => [...q.map(([u, h]) => [u * kk, H + h]), ...q.slice().reverse().map(([u, h]) => [-u * kk, H + h])];
    K.profil(W, ...F2, z([[3.3, 0], [3.3, 0.4], [2.75, 1.7], [2.35, 1.85], [2.35, 2.35], [1.75, 2.8], [1.35, 3.5], [1.25, 4.1]]), 0.5, STUK, { od: -0.45 });
    for (const [a, h0, h1] of [[2.0, 0.15, 1.75], [1.75, 1.75, 2.35], [1.2, 2.35, 2.95], [0.9, 2.95, 3.75]]) for (const s of [-1, 1]) K.box(W, c + Math.min(s * a * kk, s * 0.05), c + Math.max(s * a * kk, s * 0.05), -0.11, 0, H + h0, H + h1, CIHLA);
    for (const s of [-1, 1]) {                                              // voluty
      const u = c + s * 2.75 * kk, kr = (r) => Array.from({ length: 10 }, (_, i) => [Math.cos(i * Math.PI / 5) * r, H + 0.85 + Math.sin(i * Math.PI / 5) * r]);
      K.profil(W, [u, 0], [u + 1, 0], kr(0.85), 0.45, STUK, { od: -0.25 }); K.profil(W, [u, 0], [u + 1, 0], kr(0.45), 0.1, K.sv(STUK, 0.84), { od: 0.2 }); K.profil(W, [u, 0], [u + 1, 0], kr(0.22), 0.1, STUK, { od: 0.28 });
      K.koule(W, c + s * 1.75 * kk, -0.1, H + 0.1, 0.22, STUK);
    }
    K.box(W, c - 1.25, c + 1.25, -0.2, 0, H + 0.1, H + 2.15, STUK);
    K.okna(W, [0, 0], [W.L, 0], { pozice: [c - 0.55, c + 0.55], pocet: 2, sirka: 0.72, rady: [[H + 0.2, H + 1.85]], sklo: SKLO, ram: null, parapet: false, pricle: PRICLE, od: 0.22 });
    K.box(W, c - 1.4, c + 1.4, -0.35, 0, H + 2.1, H + 2.25, STUK); fronton(W, c, 1.7, H + 2.25, 0.6, 'troj');
    K.box(W, c - 1.5 * kk, c + 1.5 * kk, -0.3, 0.6, H + 4.05, H + 4.3, STUK);                      // římsa
    K.box(W, c - 0.85, c + 0.85, -0.05, 0.45, H + 4.3, H + 5.5, STUK); K.box(W, c - 0.3, c + 0.3, -0.12, 0, H + 4.5, H + 5.25, K.sv(STUK, 0.78));
    for (const s of [-1, 1]) K.profil(W, [c, 0], [c + 1, 0], [[s * 0.85, H + 4.3], [s * 1.35, H + 4.3], [s * 0.85, H + 5.2]], 0.3, STUK, { od: -0.35 });
    K.profil(W, [c, 0], [c + 1, 0], [[-1.0, H + 5.5], [1.0, H + 5.5], [0.8, H + 5.8], [0.3, H + 6.1], [-0.3, H + 6.1], [-0.8, H + 5.8]], 0.65, STUK, { od: -0.55 });
    K.jehlan(W, c, 0.2, 0.22, 0.03, H + 6.1, H + 7.2, 6, STUK, { buf: 'X' });
  };

  // ===== průčelí do Lázeňské
  const L = U.L, OSY = [1.05, 3.0, 4.9, 6.85];
  patra(U, OSY);
  K.box(U, 0.05, 5.65, -0.16, 0, 0.7, 5.0, DREVO); K.box(U, 0, 5.75, -0.35, 0, 4.85, 5.2, K.sv(DREVO, 1.15));   // dřevěný parter
  K.okna(U, [0, 0], [L, 0], { pozice: [1.35, 4.35], pocet: 2, sirka: 1.35, rady: [[1.0, 3.6]], sklo: '#55636f', ram: '#7a4433', ramS: 0.12, parapet: false, sviti: 0.8, od: 0.18 });
  K.dvere(U, [0, 0], [L, 0], 2.85, 1.0, 3.5, { barva: '#3a211b', ram: '#7a4433', ramS: 0.12, od: 0.18 });
  K.box(U, 5.8, L, -0.3, 0, DNO, 4.3, PORTAL);                              // portál
  K.dvere(U, [0, 0], [L, 0], 6.85, 1.15, 2.7, { oblouk: 'pul', barva: '#3a241c', ram: STUK, ramS: 0.16, od: 0.33 });
  K.box(U, 5.7, L, -0.55, 0, 4.2, 4.45, PORTAL);
  for (const [a, b] of [[5.75, 6.6], [7.05, 7.85]]) K.profil(U, [a, 0], [b, 0], a < 6 ? [[0, 4.45], [0.85, 5.2], [0.85, 5.5], [0.35, 5.2]] : [[0, 5.2], [0.8, 4.45], [0.45, 5.2], [0, 5.5]], 0.45, PORTAL, { od: 0 });
  K.koule(U, 6.82, -0.25, 4.45, 0.38, PORTAL);
  K.box(U, 1.9, 6.0, -0.85, 0, 9.0, 9.25, '#a9685a'); zabradli(U, 1.9, 6.0, 0.85, 9.25, ZAB);   // balkon 2. patra
  for (const u of [2.1, 4.0, 5.8]) K.box(U, u - 0.13, u + 0.13, -0.6, 0, 8.5, 9.0, STUK);
  // atika s balustrádou a štít
  K.box(U, 0, L, -0.1, 0.35, E, EB, STUK); K.box(U, 0, L, -0.25, 0.4, EB - 0.12, EB + 0.05, STUK);
  for (let u = 2.4; u < 5.7; u += 0.28) K.box(U, u - 0.07, u + 0.07, -0.13, -0.09, E + 0.15, EB - 0.18, K.sv(STUK, 0.68));
  stit(U, 1, EB);

  // ===== strana k řece: 1 – arkýř – 1
  const LR = R.L, cr = LR / 2;
  patra(R, [1.45, LR - 1.45]);
  K.box(R, 0, LR, -0.12, 0, DNO, 1.3, SOKL);
  okna(R, [1.45, cr, LR - 1.45], 1.15, [[2.0, 4.0]], { ramS: 0.2 }); K.pasy(R, [0, 0], [LR, 0], 1.3, 5.2, 0.55, K.sv(STUK, 0.72));
  K.box(R, cr - 1.95, cr + 1.95, -1.2, 0, 5.2, 13.6, STUK); K.box(R, cr - 2.15, cr + 2.15, -1.4, 0, 5.2, 5.5, STUK);
  for (const u of [cr - 1.5, cr + 1.5]) K.box(R, u - 0.2, u + 0.2, -1.0, 0, 4.4, 5.2, STUK);
  K.okna(R, [0, -1.2], [LR, -1.2], { pozice: [cr - 0.85, cr + 0.85], pocet: 2, sirka: 1.3, rady: [[6.4, 8.4]], sklo: SKLO, ram: STUK, ramS: 0.12, parapet: false, pricle: PRICLE });
  K.okna(R, [0, -1.2], [LR, -1.2], { pozice: [cr - 0.85, cr + 0.85], pocet: 2, sirka: 1.3, rady: [[10.1, 11.5]], oblouk: 'pul', sklo: SKLO2, ram: STUK, ramS: 0.12, parapet: false });
  for (const h of [9.0, 12.7]) K.box(R, cr - 2.15, cr + 2.15, -1.4, 0, h, h + 0.25, STUK);
  okna(R, [cr - 0.65, cr + 0.65], 0.75, [[14.0, 15.3]], { ramS: 0.12 });
  K.box(R, 0, LR, -0.1, 0.35, E, EB, STUK); K.box(R, 0, LR, -0.25, 0.4, EB - 0.12, EB + 0.05, STUK);
  stit(R, 1.2, EB);

  // ===== plechová sedlová střecha od štítu ke štítu
  const m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], r0 = m(A, B), r1 = m(C, D), aw = [0, 0, 0, 0];
  const a0 = [A[0], 0.3], b0 = [B[0], 0.3], rr0 = [r0[0], 0.3];
  K.quad('R', G, [...a0, E], [...rr0, HR], [...r1, HR], [...D, E], PLECH, aw); K.quad('R', G, [...b0, E], [...C, E], [...r1, HR], [...rr0, HR], PLECH, aw);
  for (let k = 1; k < 12; k++) for (const [p, q] of [[a0, D], [b0, C]]) { const f = k / 12, x = [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f], y = [rr0[0] + (r1[0] - rr0[0]) * f, rr0[1] + (r1[1] - rr0[1]) * f]; K.tram(G, [...x, E + 0.05], [...y, HR + 0.05], 0.06, 0.06, K.sv(PLECH, 0.84)); }
  K.box(G, 0.6, 1.3, 7.0, 8.0, E, HR + 0.9, '#9a5a4a', { top: '#4e4a45' });
}
