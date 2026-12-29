// Zahradní 60: šedobéžový dům, v přízemí restaurace s prosklenou předzahrádkou. 3 patra a nad hlavní římsou nízké růžové patro,
// 6 pravidelných os, nad okny 2. patra trojúhelné štítky, na krajích 1. patra balkonky s kuželkami. Střecha téměř plochá (laser
// 399,2 m n. m.) ve třech pruzích podle orta: světle šedomodrý plech, hnědá plocha se skupinou bílých komínů, světle šedý plech.
// Rámec G: s podél ulice od 246 k 164, t do svahu, h nad chodníkem (laser: chodník 378,9 m n. m.).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  // rohy domu (svět. m): JV roh průčelí, SZ roh průčelí, SZ roh vzadu, JV roh vzadu
  const ROHY = [[914.17,1573.1],[903.65,1584.65],[892.06,1574.23],[902.46,1562.58]].map(([x, y]) => w(x, y));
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
  const ZED = '#cfc6b6', STUK = '#ded7c8', RUZ = '#e2cbc6', SKLO = '#465261', PLECH = '#9aa4ab', HNEDA = '#67514a', PLECH2 = '#a4a9ad', ZADNI = '#dad4c6', BILA = '#e8e6df';
  const E = 20.3, RIM = 16.9, OSY = [1.55, 4.05, 6.55, 9.07, 11.57, 14.07];
  telo([[0, E - 0.1], [0.32, 20.5], [0.7, 20.6], [1, 20.2]], [PLECH, HNEDA, PLECH2], ZED, ZADNI, ZADNI);
  for (const [v0, v1, h0, h1, c] of [[0.0, 0.32, 20.2, 20.5, '#87929a'], [0.7, 1, 20.6, 20.2, '#91979b']]) for (let i = 1; i < 14; i++) { const u = i / 14; K.tram(G, [...bod(u, v0), h0 + 0.06], [...bod(u, v1), h1 + 0.06], 0.08, 0.1, c); }
  K.tram(G, [ZA[0], ZA[1] + 0.12, 20.0], [ZB[0], ZB[1] + 0.12, 20.0], 0.4, 0.3, '#c9c4b6');
  zadni([0.08, 0.22, 0.52, 0.66, 0.8, 0.93], [[2.6, 4.3], [6.8, 8.5], [10.6, 12.3], [14.3, 16.0], [17.7, 19.2]]);
  zadni([0.37], [[4.6, 6.0], [8.6, 10.0], [12.4, 13.8], [16.1, 17.4]], { sirka: 0.8 });
  for (const [s, t, a, b] of [[10.8, 7.0, 0.7, 1.1], [10.8, 9.4, 0.7, 1.3], [7.7, 9.5, 0.7, 1.1], [6.0, 9.3, 0.6, 0.8], [3.9, 7.0, 0.7, 0.9], [6.3, 7.1, 0.7, 1.3], [1.5, 7.3, 0.7, 0.9]]) komin(s, t, 20.4, 22.1, a, b, BILA);
  komin(4.0, 2.5, 20.2, 21.5, 0.8, 0.8, '#8b8a86');
  K.box(G, 8.4, 8.5, 7.6, 7.7, 20.5, 24.0, '#8a8f93'); K.box(G, 7.9, 9.0, 7.62, 7.68, 23.2, 23.28, '#8a8f93');    // anténa
  // nízká zadní přístavba a úzké křídlo v zářezu svahu (laser 383,5–384,4 m n. m.)
  const ZAD = [[892.06, 1574.23], [888.82, 1570.69], [886.47, 1569.11], [893.68, 1561.21], [892.84, 1560.45], [896.03, 1556.96], [898.21, 1558.92], [895.73, 1561.65], [899.89, 1565.39]].map(([x, y]) => G.st(...w(x, y)));
  K.hranol(G, ZAD, DNO, 6.6, '#b9b2a4', { vicko: '#6f7072' });
  K.rimsa(G, ZAD, 6.6, 0.25, 0.1, '#8c8d8d');
  // ===== průčelí
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 1.4, rady: [[1.0, 2.3]], oblouk: 'pul', sklo: '#2f3740', ram: STUK, ramS: 0.18, parapet: false, sviti: 0.7 });
  K.pasy(G, A, B, 0.4, 7.9, 0.55, K.sv(ZED, 0.94));
  K.box(G, 0.02, L - 0.02, -0.05, 0, RIM, E - 0.2, RUZ);
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 1.05, rady: [[5.1, 7.2], [9.2, 11.3], [13.1, 15.1]], sklo: SKLO, ram: STUK, ramS: 0.16, pricle: '#efece4' });
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 1.0, rady: [[17.6, 19.3]], sklo: SKLO, ram: '#efe6e0', ramS: 0.12, pricle: '#efece4', parapet: false, od: 0.09 });
  nadokna(OSY, 11.7, 1.8, 0.6, 'troj', STUK);
  pas(4.2, 0.25, 0.2, STUK); pas(8.2, 0.25, 0.2, STUK); pas(12.6, 0.18, 0.15, STUK); pas(RIM - 0.45, 0.45, 0.6, STUK); pas(E - 0.3, 0.25, 0.4, '#77797a');
  balkon(0.4, 2.8, 4.7, 1.0, STUK, true); balkon(12.8, 15.2, 4.7, 1.0, STUK, true);
  // prosklená předzahrádka restaurace: tmavý rám, šedá plochá stříška, sahá kousek před 164
  const z0 = Math.min(K.vyskaF(G, 1, -5), K.vyskaF(G, L, -5)) - 0.3, S0 = 0.8, S1 = L + 0.6;
  K.box(G, S0, S1, -5.2, -0.6, z0, 3.2, '#46525c', { top: '#7f8a90' });
  for (let s = S0; s <= S1 + 0.01; s += (S1 - S0) / 7) K.box(G, s - 0.1, s + 0.1, -5.32, -5.12, z0, 3.3, '#2b2f33');
  K.box(G, S0 - 0.3, S1 + 0.3, -5.6, -0.4, 3.2, 3.45, '#2f3438', { top: '#87929a' });
  K.box(G, S0, S1, -5.28, -5.18, z0, 1.0, '#2b2f33');
}
