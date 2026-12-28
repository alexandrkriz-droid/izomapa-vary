// I. P. Pavlova 568: meziválečný cihlově červený činžák, severozápadní konec řady naproti Thermalu.
// Šest os do ulice: krajní okno, balkon, dvě okna v mělkém poli s vodorovným spárováním, balkon, krajní okno; přízemí + 5 pater.
// Oblá mansardová střecha z červeného plechu, uprostřed široký vikýř, po stranách volská oka, JV štít holý s komínem nad
// nižším žlutým 451. Zadní křídlo kolem dvorku. Podle fotek 015, 114, 049, orta a laseru (hřeben ~402,7 m n. m.).
// Hranice s 451 je vedená podle orta (obrys z dat zabíral klín jeho střechy).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  // rámec: s podél ulice k JV, t do dvora, h = absolutní výška mapy jako u sousedů 451–456
  const G = K.ramec(944.0 - OX, 1755.74 - OY, 0, Math.atan2(1736.12 - 1755.74, 955.14 - 944.0));
  const DNO = Math.min(M.b, -2.5), L = 22.56, T = 10.8, E = 21.5, V = 4.4, SK = 0.6;
  const ZED = '#b0675b', POLE = '#99574d', LEM = '#b9756a', BILA = '#ece7db', SKLO = '#3b4652', PLECH = '#a04f48', STIT = '#b7a78a', SEDY = '#74777a', SOKL = '#7d6a62';
  const konec = (t) => L - SK * t;                                  // šikmá hranice s 451

  // přední křídlo a zadní křídlo kolem dvorku
  K.hranol(G, [[0, 0], [L, 0], [konec(T), T], [0, T]], DNO, E, ZED, { vicko: SEDY });
  const Z = [[0.1, T], [6, T], [6, 13.7], [10.2, 15.5], [11.8, 22.6], [0.47, 18.3]];
  K.hranol(G, Z, DNO, E - 0.6, ZED, { vicko: SEDY, vickoBuf: 'R' });

  // ===== průčelí
  const A = [0, 0], B = [L, 0], patra = [4.0, 7.5, 11.0, 14.5, 18.0], OSY = [1.6, 5.0, 9.3, 13.2, 17.5, 20.9];
  K.box(G, 0, L, -0.1, 0, DNO, 0.7, SOKL);
  K.box(G, 0, L, -0.16, 0, 3.05, 3.3, LEM);
  K.box(G, 7.2, 15.3, -0.28, 0, 3.3, 17.6, POLE);
  K.pasy(G, [7.2, -0.28], [15.3, -0.28], 3.3, 17.6, 0.62, K.sv(POLE, 0.88));
  K.box(G, 7.0, 15.5, -0.4, 0, 17.4, 17.65, LEM);
  const okna = (poz, w, rady, o = {}) => K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka: w, rady, sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA, parapet: false, ...o });
  const r = patra.map((h) => [h + 0.6, h + 2.3]);
  okna([OSY[0], OSY[5]], 1.15, r);
  okna([OSY[2], OSY[3]], 1.75, r, { od: 0.32 });
  okna([OSY[1], OSY[4]], 1.7, patra.map((h) => [h + 0.1, h + 2.3]));
  okna([OSY[0], OSY[2], OSY[4], OSY[5]], 1.5, [[1.2, 2.7]], { od: 0.05, pricle: undefined });
  K.dvere(G, A, B, OSY[3], 1.5, 2.6, { h0: DNO, barva: '#4a3a30', ram: LEM, ramS: 0.2 });
  for (const u of [OSY[0], OSY[5]]) for (const h of patra) K.box(G, u - 0.8, u + 0.8, -0.14, 0, h + 0.35, h + 0.5, LEM);
  // balkony se zaoblenými konci a světlým vodorovným zábradlím
  for (const u of [OSY[1], OSY[4]]) for (const h of patra.slice(1)) {
    const b = [[u - 1.75, 0], [u - 1.7, -0.75], [u - 1.35, -1.1], [u + 1.35, -1.1], [u + 1.7, -0.75], [u + 1.75, 0]];
    K.hranol(G, b, h - 0.2, h, LEM);
    for (const z of [0.12, 0.42, 0.72]) for (let i = 0; i < 5; i++) K.quad('X', G, [...b[i], h + z], [...b[i + 1], h + z], [...b[i + 1], h + z + 0.2], [...b[i], h + z + 0.2], '#d9cfb8');
  }
  K.box(G, -0.1, L, -0.45, 0, E - 0.4, E, LEM);                     // hlavní římsa

  // ===== oblá mansarda: řez [t, výška], k SZ zvalbená stejnou křivkou, k JV holý štít
  const rez = [[-0.45, 0], [0.15, 1.45], [1.0, 2.7], [2.3, 3.7], [3.9, 4.25], [T / 2, V], [T - 3.9, 4.25], [T - 2.3, 3.7], [T - 1.0, 2.7], [T - 0.15, 1.45], [T + 0.2, 0]];
  const s0 = (i) => (i <= 5 ? rez[i][0] : rez[10 - i][0]);
  for (let i = 0; i + 1 < rez.length; i++) {
    const [t0, h0] = rez[i], [t1, h1] = rez[i + 1];
    K.quad('R', G, [s0(i), t0, E + h0], [konec(t0), t0, E + h0], [konec(t1), t1, E + h1], [s0(i + 1), t1, E + h1], PLECH);
  }
  for (let i = 0; i < 5; i++) {
    const a = rez[i], b = rez[i + 1], c = rez[10 - i], d = rez[9 - i];
    K.quad('R', G, [a[0], c[0], E + a[1]], [a[0], a[0], E + a[1]], [b[0], b[0], E + b[1]], [b[0], d[0], E + b[1]], PLECH);
  }
  const J = Math.hypot(1, SK), Aj = [L, 0], Bj = [konec(T), T];
  K.profil(G, Aj, Bj, [[0, E - 1.6], ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => [Math.max(0, Math.min(T, rez[i][0])) * J, E + rez[i][1] + 0.12]), [T * J, E - 1.6]], 0.16, STIT, { od: 0 });
  K.okna(G, Aj, Bj, { pozice: [4.2], pocet: 1, sirka: 0.9, rady: [[E + 0.7, E + 2.1]], od: 0.2, sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  K.box(G, konec(6.6) - 0.9, konec(6.6), 6.1, 7.0, E, E + 6.2, '#cfc3a8', { top: '#4b4845' });   // komín u štítu
  K.box(G, 6.0, 7.0, 6.0, 6.6, E + 3.6, E + 5.3, '#8d5a50', { top: '#4b4845' });

  // široký vikýř a dvě volská oka
  K.box(G, 7.6, 14.9, -0.15, 3.6, E, E + 2.75, '#a9574e', { top: PLECH });
  K.box(G, 7.35, 15.15, -0.4, 3.7, E + 2.75, E + 2.95, PLECH);
  K.okna(G, [0, -0.15], [L, -0.15], { pozice: [9.6, 12.9], pocet: 2, sirka: 1.7, rady: [[E + 0.7, E + 2.2]], sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA, parapet: false });
  for (const u of [4.4, 18.0]) {
    const o = Array.from({ length: 9 }, (_, i) => [1.15 + Math.cos(Math.PI * (1 - i / 8)) * 1.15, E + 0.75 + Math.sin(Math.PI * i / 8) * 1.25]);
    K.profil(G, [u - 1.15, -0.1], [u + 1.15, -0.1], [...o, [2.3, E + 0.4], [0, E + 0.4]], 0.12, BILA, { od: 0 });
    K.okna(G, [u - 1.15, -0.1], [u + 1.15, -0.1], { pocet: 1, sirka: 1.5, rady: [[E + 0.7, E + 0.85]], od: 0.16, oblouk: 'pul', sklo: SKLO, ram: null, parapet: false });
    for (let i = 0; i < 8; i++) K.quad('R', G, [u - 1.15 + o[i][0], -0.15, o[i][1]], [u - 1.15 + o[i + 1][0], -0.15, o[i + 1][1]], [u - 1.15 + o[i + 1][0], 3.0, o[i + 1][1] + 0.05], [u - 1.15 + o[i][0], 3.0, o[i][1] + 0.05], PLECH);
  }

  // ===== SZ bok, dvůr, zadní křídlo se sedlem
  const jina = (a, b, poz, w = 1.2) => K.okna(G, a, b, { pozice: poz, pocet: poz.length, sirka: w, rady: r, sklo: SKLO, ram: BILA, ramS: 0.12, pricle: BILA, parapet: false });
  jina([0, T], [0, 0], [2.4, 5.4, 8.4]);
  jina([0.47, 18.3], [0.1, T], [2.2, 5.2]);
  jina([11.8, 22.6], [0.47, 18.3], [2, 5, 8, 10.6]);
  jina([konec(T), T], [6, T], [2, 5, 8]);
  jina([10.2, 15.5], [11.8, 22.6], [2.2, 5.2]);
  const a = Math.atan2(22.6 - 18.3, 11.8 - 0.47), H = G.sub(0.47, 18.3, a), LH = Math.hypot(11.33, 4.3);
  K.sedlo(H, 0, LH, -6.6, 0, E - 0.6, 3.6, PLECH, { valba: [0, 2.2], presah: 0.25, stit: ZED, tasky: false });
  for (const u of [2.4, 5.4, 8.4]) K.vikyr(H, u, -0.4, 0, 1.4, 1.8, E - 0.5, 1.5, '#a9574e', PLECH, { ram: BILA });
}
