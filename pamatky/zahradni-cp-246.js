// Zahradní 246: světle broskvový dům s velkým trojúhelným štítem nad středem průčelí. Přízemí s výlohami, 3 patra, podkroví;
// v 1. a 2. patře 5 os (střední okno dvojité mezi pilastry s frontonem), ve 3. patře 6 oken, na krajích balkony s růžovým zábradlím.
// Podkroví: štít se 4 okny, po stranách dva malé vikýře. Tmavě šedá střecha, hřeben štítu běží do hlavního hřebene (laser 402,2).
// Rámec G: s podél ulice od 598 k 60, t do svahu, h nad chodníkem (laser: chodník 379,5; zadní okap 399,2 m n. m.).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  // rohy domu (svět. m): JV roh průčelí, SZ roh průčelí, SZ roh vzadu, JV roh vzadu
  const ROHY = [[923.17,1563.13],[914.17,1573.1],[902.46,1562.58],[911.6,1552.77]].map(([x, y]) => w(x, y));
  const O = ROHY[0], ANG = Math.atan2(ROHY[1][1] - O[1], ROHY[1][0] - O[0]), L = Math.hypot(ROHY[1][0] - O[0], ROHY[1][1] - O[1]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(ul(0.5), ul(L / 2), ul(L - 0.5)) - M.g, G = K.svet.sub(O[0], O[1], ANG, zs);
  const DNO = Math.min(K.dno - zs, -0.8);
  const R4 = ROHY.map(([x, y]) => G.st(x, y));                      // [průčelí vlevo, průčelí vpravo, vzadu vpravo, vzadu vlevo]
  const bod = (u, v) => [0, 1].map((i) => (R4[0][i] * (1 - u) + R4[1][i] * u) * (1 - v) + (R4[3][i] * (1 - u) + R4[2][i] * u) * v);
  const A = [0, 0], B = [L, 0], ZA = R4[2], ZB = R4[3];             // průčelí A -> B, zadní stěna ZA -> ZB
  // těleso domu: profil střechy prof = [[v (0 průčelí, 1 zadní stěna), h], ...], barvy pruhů střechy
  const telo = (prof, pruhy, zed, stit = zed, zadni = zed) => {
    const h0 = prof[0][1], hn = prof[prof.length - 1][1];
    K.quad('X', G, [...A, DNO], [...B, DNO], [...B, h0], [...A, h0], zed);
    K.quad('X', G, [...ZA, DNO], [...ZB, DNO], [...ZB, hn], [...ZA, hn], zadni);
    for (let i = 0; i + 1 < prof.length; i++) {
      const [v0, a] = prof[i], [v1, b] = prof[i + 1], o0 = i === 0 ? -0.02 : 0, o1 = i === prof.length - 2 ? 0.022 : 0;
      for (const u of [0, 1]) K.quad('X', G, [...bod(u, v0), DNO], [...bod(u, v1), DNO], [...bod(u, v1), b], [...bod(u, v0), a], stit);
      if (Math.abs(v1 - v0) > 1e-6) K.quad('R', G, [...bod(0, v0 + o0), a + 0.04], [...bod(1, v0 + o0), a + 0.04], [...bod(1, v1 + o1), b + 0.04], [...bod(0, v1 + o1), b + 0.04], pruhy[i]);
    }
  };
  // okna zadní stěny jen nad terénem za domem; osy = podíly délky zleva při pohledu ze svahu
  const zadni = (osy, rady, o = {}) => {
    const LZ = Math.hypot(ZB[0] - ZA[0], ZB[1] - ZA[1]);
    for (const k of osy) {
      const s = ZA[0] + (ZB[0] - ZA[0]) * k, t = ZA[1] + (ZB[1] - ZA[1]) * k, tz = Math.max(K.vyskaF(G, s, t + 1), o.od_h ?? -9);
      K.okna(G, ZA, ZB, { pozice: [LZ * k], pocet: 1, sirka: o.sirka ?? 1.05, rady: rady.filter(([a]) => a > tz + 0.5), sklo: SKLO, ram: o.ram || '#efece4', ramS: 0.12, pricle: '#efece4', parapet: true });
    }
  };
  const komin = (s, t, h0, h1, a, b, col, hl = '#5a4a42') => { K.box(G, s - a / 2, s + a / 2, t - b / 2, t + b / 2, h0, h1, col); K.box(G, s - a / 2 - 0.08, s + a / 2 + 0.08, t - b / 2 - 0.08, t + b / 2 + 0.08, h1, h1 + 0.18, hl); };
  // střešní okno ležící ve sklonu mezi (t0, h0) a (t1, h1)
  const stresni = (s, t0, h0, t1, h1, a = 0.8) => { K.quad('X', G, [s - a / 2 - 0.12, t0 - 0.1, h0 + 0.12], [s + a / 2 + 0.12, t0 - 0.1, h0 + 0.12], [s + a / 2 + 0.12, t1 + 0.1, h1 + 0.12], [s - a / 2 - 0.12, t1 + 0.1, h1 + 0.12], '#b9bcbc'); K.quad('X', G, [s - a / 2, t0, h0 + 0.16], [s + a / 2, t0, h0 + 0.16], [s + a / 2, t1, h1 + 0.16], [s - a / 2, t1, h1 + 0.16], '#55697a'); };
  // zděný vikýř / štít v průčelí: s0..s1, čelo v t0, hloubka do t1, patka h0, zeď do h1, štítek v ('troj' | 'pul')
  const vikyr = (s0, s1, t0, t1, h0, h1, v, tvar, zed, str, lem) => {
    const n = tvar === 'pul' ? 8 : 2, obl = Array.from({ length: n + 1 }, (_, i) => { const k = i / n; return [s0 + (s1 - s0) * k, h1 + (tvar === 'pul' ? Math.sin(Math.PI * k) : 1 - Math.abs(2 * k - 1)) * v]; });
    K.box(G, s0, s1, t0, t1, h0, h1, zed);
    K.profil(G, [s0, t0], [s1, t0], obl.map(([s, h]) => [s - s0, h]), 0.12, zed, { od: -0.1 });
    for (let i = 0; i < n; i++) K.quad('R', G, [obl[i][0], t0 - 0.2, obl[i][1] + 0.08], [obl[i + 1][0], t0 - 0.2, obl[i + 1][1] + 0.08], [obl[i + 1][0], t1, obl[i + 1][1] + 0.08], [obl[i][0], t1, obl[i][1] + 0.08], str);
    if (lem) K.lem(G, [s0, t0], [s1, t0], obl.map(([s, h]) => [s - s0, h - 0.1]), lem, 0.18, 0.28, 0);
  };
  const balkon = (s0, s1, h, hl, zab, plny) => {                    // deska na konzolách a zábradlí
    K.box(G, s0, s1, -hl, 0, h - 0.2, h, '#d9d2c4', { dno: true });
    for (const s of [s0 + 0.3, s1 - 0.3]) K.box(G, s - 0.15, s + 0.15, -hl * 0.7, 0, h - 0.65, h - 0.2, '#cfc7b8');
    if (plny) { K.balustrada(G, [s0, -hl + 0.14], [s1, -hl + 0.14], h, 0.95, zab, { krok: 0.5 }); return; }
    K.box(G, s0, s1, -hl, -hl + 0.05, h + 0.88, h + 0.96, zab);
    for (let s = s0; s <= s1 + 0.01; s += (s1 - s0) / Math.max(2, Math.round((s1 - s0) / 0.45))) K.box(G, s - 0.035, s + 0.035, -hl, -hl + 0.04, h, h + 0.9, zab);
    for (const s of [s0, s1 - 0.05]) K.box(G, s, s + 0.05, -hl, 0, h + 0.88, h + 0.96, zab);
  };
  const pas = (h, v, p, col) => K.box(G, 0.02, L - 0.02, -p, 0, h, h + v, col, { dno: true });       // římsa / kordon průčelí
  const nadokna = (osy, h, a, v, tvar, col) => { for (const u of osy) K.profil(G, [u - a / 2, 0], [u + a / 2, 0], tvar === 'pul' ? Array.from({ length: 7 }, (_, i) => [a * i / 6, h + Math.sin(Math.PI * i / 6) * v]) : [[0, h], [a, h], [a / 2, h + v]], 0.2, col, { od: 0 }); };
  const ZED = '#ecd5b6', STUK = '#f1e6d2', SKLO = '#465261', STR = '#54555a', STR2 = '#606166', ZAB = '#c98f82', ZADNI = '#e6dcc6';
  const E = 17.2, C = L / 2;
  telo([[0, E], [0.085, 19.9], [0.5, 22.6], [1, 19.6]], [STR, STR, STR2], ZED, ZADNI, ZADNI);
  K.tram(G, [ZA[0], ZA[1] + 0.12, 19.45], [ZB[0], ZB[1] + 0.12, 19.45], 0.35, 0.3, '#cdbfa6');
  zadni([0.09, 0.25, 0.41, 0.75, 0.91], [[2.6, 4.3], [6.4, 8.0], [9.9, 11.6], [13.4, 15.1], [16.8, 18.4]]);
  zadni([0.58], [[4.6, 6.0], [8.3, 9.7], [11.8, 13.2], [15.3, 16.7]], { sirka: 0.8 });
  // dlouhý úzký vikýř na zadní ploše u 60, větrací komínky, komíny u hranice s 60
  K.box(G, 10.6, 12.2, 10.0, 14.9, 19.0, 21.7, '#55565b', { top: '#4a4b50' });
  K.okna(G, [12.2, 14.9], [10.6, 14.9], { pocet: 1, sirka: 1.0, rady: [[20.2, 21.4]], sklo: SKLO, ram: '#d8d4ca', ramS: 0.1, parapet: false });
  K.okna(G, [10.6, 10.0], [10.6, 14.9], { pocet: 3, sirka: 0.8, okraj: 0.6, rady: [[20.7, 21.4]], sklo: SKLO, ram: null, parapet: false });
  K.box(G, 6.6, 7.0, 8.9, 9.3, 22.0, 22.7, '#3b3c40');
  komin(12.9, 6.6, 21.4, 23.6, 0.7, 1.2, '#e6e3da'); komin(0.7, 8.6, 21.9, 23.6, 0.7, 1.1, '#e6e3da');
  // ===== průčelí
  K.okna(G, A, B, { pozice: [2.6, 10.8], pocet: 2, sirka: 3.6, rady: [[0.6, 2.9]], sklo: '#2f3740', ram: '#e3d3b4', ramS: 0.15, parapet: false, sviti: 0.8 });
  K.dvere(G, A, B, C, 1.5, 3.0, { barva: '#5d4436', ram: STUK, ramS: 0.25 });
  K.box(G, 0.6, 5.0, -1.4, 0, 3.05, 3.2, '#4c6a63', { dno: true }); K.box(G, 8.4, 12.8, -1.4, 0, 3.05, 3.2, '#4c6a63', { dno: true });
  const KR = [0.135, 0.285, 0.715, 0.865].map((k) => k * L);
  K.okna(G, A, B, { pozice: KR, pocet: 4, sirka: 1.05, rady: [[5.0, 7.1], [9.0, 11.0]], sklo: SKLO, ram: STUK, ramS: 0.16, pricle: STUK });
  K.okna(G, A, B, { pozice: [C], pocet: 1, sirka: 1.9, rady: [[5.0, 7.1], [9.0, 11.0]], sklo: SKLO, ram: STUK, ramS: 0.2, pricle: STUK });
  K.pilastry(G, A, B, [C - 1.55, C + 1.55], 0.45, 0.18, 4.4, 11.8, STUK);
  K.profil(G, [C - 2.0, 0], [C + 2.0, 0], [[0, 11.95], [4, 11.95], [2, 12.6]], 0.3, STUK, { od: 0 });
  K.okna(G, A, B, { pozice: [0.11, 0.27, 0.425, 0.575, 0.73, 0.89].map((k) => k * L), pocet: 6, sirka: 1.0, rady: [[13.0, 14.8]], sklo: SKLO, ram: STUK, ramS: 0.15, pricle: STUK });
  for (const u of KR) K.box(G, u - 0.85, u + 0.85, -0.2, 0, 7.45, 7.65, STUK);
  pas(4.1, 0.25, 0.2, STUK); pas(8.0, 0.25, 0.2, STUK); pas(11.7, 0.22, 0.18, STUK); K.box(G, 0.05, L - 0.05, -0.05, 0, 15.4, E - 0.5, '#f3ece0'); pas(E - 0.45, 0.45, 0.6, STUK);
  balkon(0.1, 5.0, 4.6, 1.1, ZAB); balkon(L - 4.4, L - 0.2, 4.6, 1.1, ZAB);
  vikyr(C - 3.7, C + 3.7, 0.1, 7.9, E, 19.8, 2.8, 'troj', ZED, STR, STUK);
  K.okna(G, [C - 3.7, 0], [C + 3.7, 0], { pocet: 4, okraj: 0.75, sirka: 0.95, rady: [[E + 0.5, E + 2.1]], sklo: SKLO, ram: STUK, ramS: 0.2, pricle: STUK, parapet: false, od: 0.06 });
  K.okna(G, A, B, { pozice: [C], pocet: 1, sirka: 1.0, rady: [[20.5, 21.1]], sklo: SKLO, ram: STUK, ramS: 0.15, parapet: false, od: 0.06 });
  K.box(G, C - 3.8, C + 3.8, -0.15, 0.1, 19.6, 19.85, STUK);
  for (const s of [1.45, L - 1.45]) {
    vikyr(s - 0.85, s + 0.85, 0.2, 3.2, E, E + 2.2, 0.8, 'troj', ZED, STR, STUK);
    K.okna(G, [s - 0.85, 0.1], [s + 0.85, 0.1], { pocet: 1, sirka: 0.85, rady: [[E + 0.4, E + 1.9]], sklo: SKLO, ram: STUK, ramS: 0.12, pricle: STUK, parapet: false, od: 0.06 });
  }
}
