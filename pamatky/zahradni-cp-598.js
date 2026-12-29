// Zahradní 598: růžový úzký řadový dům (dřív hotel). Krémové přízemí s výlohami, 3 patra, nad okny 1. patra segmentové štítky, přes
// celou šířku dlouhý balkon s růžovým zábradlím. Podkroví v původní podobě do roku 2019: bílé zděné vikýře s oblými čely, mezi nimi
// menší okna, tmavá střecha (v letech 2022/2023 přestavba, dnešní stav neznáme – odhad). Za domem a za 246 nízká novostavba
// s bílou plochou střechou podle orta (v datech chybí; výška odhad), stojí i na místě staré garáže 2068e9a6.
// Rámec G: s podél ulice od 532 k 246, t do svahu, h nad chodníkem (laser: chodník 380,2; hřeben 402,2; zadní okap 399,4 m n. m.).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  // rohy domu (svět. m): JV roh průčelí, SZ roh průčelí, SZ roh vzadu, JV roh vzadu
  const ROHY = [[930.89,1554.83],[923.17,1563.13],[912.97,1553.94],[920.77,1545.55]].map(([x, y]) => w(x, y));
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
  const ZED = '#dcb7a6', STUK = '#efe4da', SKLO = '#465261', STR = '#4b4c51', STR2 = '#5a5a5e', ZAB = '#c98f82', ZADNI = '#e2d2c6', BILA = '#e9e5da';
  const E = 16.4, C0 = L / 2, OSY = [1.15, 2.95, 4.76, 6.57, 8.38, 10.19];
  telo([[0, E], [0.09, 19.4], [0.5, 21.9], [1, 19.1]], [STR, STR, STR2], ZED, ZADNI, ZADNI);
  K.tram(G, [ZA[0], ZA[1] + 0.12, 18.95], [ZB[0], ZB[1] + 0.12, 18.95], 0.35, 0.3, '#cbbcb0');
  zadni([0.1, 0.3, 0.7, 0.9], [[9.5, 11.2], [12.9, 14.6], [16.3, 17.9]], { od_h: 8.4 });
  zadni([0.5], [[11.2, 12.6], [14.6, 16.0]], { sirka: 0.8, od_h: 8.4 });
  const hz = (t) => 21.9 - (t - 6.87) * 2.8 / 6.87;
  K.box(G, 1.4, 3.2, 8.6, 10.4, 20.2, 21.7, '#8f9592', { top: '#5f7280' });                                      // světlík (orto)
  for (const s of [6.0, 8.6]) stresni(s, 9.4, hz(9.4), 10.6, hz(10.6));
  komin(10.7, 7.6, 21.2, 23.4, 0.7, 1.2, '#e6e3da'); komin(0.7, 6.2, 21.2, 23.2, 0.7, 1.0, '#e6e3da');
  // ===== nízká stavba s bílou plochou střechou v zářezu za 598 a 246
  const HB = 8.0, BL = [[-6.9, 14.1], [0, 13.95], [11.6, 13.95], [11.7, 15.9], [14.2, 15.9], [14.2, 19.8], [23.2, 19.8], [23.4, 23.9], [6, 24.0], [-8.6, 23.7]];
  K.hranol(G, BL, DNO, HB, '#d9d3c5', { vicko: BILA });
  K.rimsa(G, BL, HB, 0.28, 0.12, '#cfcabd');
  K.box(G, 14.2, 24.8, 15.9, 17.4, DNO, 4.6, '#cdb89d');                                                       // světlá nízká římsa pod 246 a šachta
  for (const [s, t] of [[6.8, 18.5], [3.6, 18.6]]) K.box(G, s - 0.6, s + 0.6, t - 0.6, t + 0.6, HB, HB + 0.35, '#8d8b84', { top: '#4d5a64' });
  K.box(G, 9.5, 9.6, 14.0, 23.9, HB, HB + 0.1, '#cfcabd'); K.box(G, -0.1, 0, 14.0, 23.9, HB, HB + 0.1, '#cfcabd');
  for (const s of [-5, -1.5, 2, 5.5, 9, 12.5, 16, 19.5]) { const t = 23.95, tz = K.vyskaF(G, s, t + 1); if (HB - tz > 2.2) K.okna(G, [s + 1.2, t], [s - 1.2, t], { pocet: 1, sirka: 1.8, rady: [[Math.max(HB - 2.3, tz + 0.5), HB - 0.8]], sklo: SKLO, ram: '#b9b4a8', ramS: 0.1, parapet: false }); }
  // ===== průčelí
  K.box(G, 0.02, L - 0.02, -0.06, 0, DNO, 4.0, '#e6d9c2');
  K.okna(G, A, B, { pozice: [2.1, 9.2], pocet: 2, sirka: 2.8, rady: [[0.6, 2.9]], sklo: '#2f3740', ram: STUK, ramS: 0.15, parapet: false, sviti: 0.7, od: 0.1 });
  K.dvere(G, A, B, 5.67, 1.4, 3.0, { barva: '#5d4436', ram: STUK, ramS: 0.25, od: 0.1 });
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 0.95, rady: [[4.8, 6.8], [8.6, 10.5], [12.2, 14.0]], sklo: SKLO, ram: STUK, ramS: 0.16, pricle: STUK });
  nadokna(OSY, 7.2, 1.5, 0.45, 'pul', STUK);
  pas(4.0, 0.22, 0.2, STUK); pas(8.0, 0.2, 0.15, STUK); pas(11.4, 0.2, 0.15, STUK); pas(E - 0.45, 0.45, 0.6, STUK);
  balkon(0.1, L - 0.1, 4.45, 1.1, ZAB);
  for (const s of [2.15, L - 2.15]) {
    vikyr(s - 1.75, s + 1.75, 0.2, 5.0, E, E + 2.6, 1.15, 'pul', STUK, STR, '#f5efe6');
    K.okna(G, [s - 1.75, 0.1], [s + 1.75, 0.1], { pocet: 2, okraj: 0.45, sirka: 0.85, rady: [[E + 0.5, E + 2.1]], sklo: SKLO, ram: '#f7f2ea', ramS: 0.12, parapet: false, od: 0.06 });
  }
  vikyr(C0 - 0.7, C0 + 0.7, 0.3, 3.4, E, E + 2.2, 0.55, 'pul', STUK, STR);
  K.okna(G, [C0 - 0.7, 0.2], [C0 + 0.7, 0.2], { pocet: 1, sirka: 0.8, rady: [[E + 0.5, E + 2.0]], sklo: SKLO, ram: '#f7f2ea', ramS: 0.12, parapet: false, od: 0.06 });
}
