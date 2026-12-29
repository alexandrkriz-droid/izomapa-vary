// Zahradní 164: narůžověle béžový dům s ornamentálním štukem mezi č. p. 60 a 556. Obchodní přízemí, 3 patra a nízké plné patro nad
// hlavní římsou, 6 os; kuželková balustráda mezi 1. a 2. patrem, štukové výplně a vlys ve 3. patře. Střecha podle orta ve třech
// pruzích: vpředu světlá plochá s rámy, uprostřed červený plech s komíny (hřeben), vzadu tmavě šedá rovina ke svahu.
// Rámec G: s podél ulice od 60 k 556, t do svahu, h nad chodníkem (laser: chodník 379,0; okap 398,5; hřeben 400,8; vzadu 398,3).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  // rohy domu (svět. m): JV roh průčelí, SZ roh průčelí, SZ roh vzadu, JV roh vzadu
  const ROHY = [[903.65,1584.65],[895.66,1595.91],[882.89,1587.26],[892.06,1574.23]].map(([x, y]) => w(x, y));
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
  const ZED = '#dccabb', STUK = '#e9dccf', ORN = '#c9b6a4', SKLO = '#465261', SVETLA = '#d6d1c6', CERV = '#a9594c', CERV2 = '#96493f', SEDA = '#55565a', ZADNI = '#e0d6c8';
  const E = 19.5, RIM = 16.3, OSY = [1.4, 3.6, 5.8, 8.0, 10.2, 12.4];
  telo([[0, E], [0.25, 19.8], [0.54, 21.7], [0.66, 21.3], [1, 19.3]], [SVETLA, CERV2, CERV, SEDA], ZED, ZADNI, ZADNI);
  K.tram(G, [ZA[0], ZA[1] + 0.12, 19.2], [ZB[0], ZB[1] + 0.12, 19.2], 0.35, 0.25, '#7b7d80');
  zadni([0.09, 0.24, 0.55, 0.72, 0.89], [[2.4, 4.1], [6.0, 7.7], [9.8, 11.5], [13.6, 15.3], [17.0, 18.5]]);
  zadni([0.4], [[4.2, 5.6], [7.9, 9.3], [11.7, 13.1], [15.4, 16.8]], { sirka: 0.8 });
  // světlá plocha vpředu: rámy světlíků; hnědá část u 60 (orto)
  for (const [a, b] of [[5.0, 7.6], [8.4, 10.0], [10.8, 13.0]]) { K.box(G, a, b, 1.0, 3.1, 19.5, 19.95, '#8d887e', { top: '#e4e0d6' }); }
  K.box(G, 1.0, 3.6, 1.2, 3.0, 19.5, 19.9, '#8d887e', { top: '#e4e0d6' });
  for (const [s, t] of [[10.0, 6.3], [5.8, 6.4], [1.5, 6.3], [5.3, 9.0], [1.3, 9.3]]) komin(s, t, 20.4, 22.7, 0.95, 0.75, '#8b4a3e', '#3d3937');
  K.box(G, 13.3, 13.7, 5.6, 8.4, 19, 22.3, '#e6e3da');                                                         // bílá hlava zdi u 556
  // ===== průčelí
  K.okna(G, A, B, { pozice: [3.0, 10.6], pocet: 2, sirka: 3.9, rady: [[0.5, 2.8]], sklo: '#2f3740', ram: '#5d3f30', ramS: 0.14, parapet: false, sviti: 0.8 });
  K.dvere(G, A, B, 6.9, 1.3, 2.9, { barva: '#5d3f30', ram: STUK, ramS: 0.2 });
  K.box(G, 8.4, 12.8, -1.1, 0, 2.95, 3.1, '#cfc4b0', { dno: true });                                              // markýza
  K.box(G, 0.02, L - 0.02, -0.08, 0, 3.3, 4.1, '#e6dcc6');
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 1.05, rady: [[4.9, 7.0], [9.0, 11.1], [12.8, 14.6]], sklo: SKLO, ram: STUK, ramS: 0.15, pricle: STUK });
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 0.95, rady: [[17.1, 18.7]], sklo: SKLO, ram: STUK, ramS: 0.1, pricle: STUK, parapet: false });
  for (let i = 0; i <= 6; i++) { const u = i === 0 ? 0.45 : i === 6 ? L - 0.45 : (OSY[i - 1] + OSY[i]) / 2; K.box(G, u - 0.28, u + 0.28, -0.07, 0, 12.8, 14.6, ORN); }
  K.box(G, 0.05, L - 0.05, -0.08, 0, 15.1, 15.75, ORN); for (const u of OSY) K.box(G, u - 0.4, u + 0.4, -0.14, 0, 15.2, 15.65, STUK);
  pas(4.1, 0.25, 0.25, STUK); pas(7.6, 0.25, 0.4, STUK); pas(11.6, 0.2, 0.25, STUK); pas(12.3, 0.15, 0.12, STUK); pas(RIM - 0.45, 0.45, 0.65, STUK); pas(E - 0.25, 0.25, 0.35, '#6a655f');
  K.balustrada(G, [0.2, -0.3], [L - 0.2, -0.3], 7.85, 0.8, STUK, { krok: 0.5 });
  for (const u of [0.2, 4.7, 9.1, L - 0.2]) K.box(G, u - 0.2, u + 0.2, -0.45, -0.1, 7.85, 8.75, STUK);
  for (const u of [OSY[0], OSY[5]]) K.profil(G, [u - 0.9, 0], [u + 0.9, 0], [[0, 11.7], [1.8, 11.7], [1.2, 12.25], [0.6, 12.25]], 0.2, STUK, { od: 0 });
  balkon(11.4, 13.4, 4.6, 0.95, STUK, true);
}
