// Zahradní 556: bílošedý řadový dům mezi hotelem Romania (948) a č. p. 164. Obchodní přízemí, 3 patra, 5 os; nad okny 1. patra
// trojúhelné štítky, pod okny 3. patra štukové festony, přes 1. patro dlouhý kovaný balkon na konzolách. Tmavá střecha se třemi
// vikýři k ulici, světlou lávkou u hřebene, komíny a střešními okny (orto). Laser střechu nezachytil, výšky z fotek 019 a 108.
// Rámec G: s podél ulice od 164 k 948, t do svahu, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  // rohy domu (svět. m): JV roh průčelí, SZ roh průčelí, SZ roh vzadu, JV roh vzadu
  const ROHY = [[895.66,1595.91],[889.39,1605.17],[877.13,1596.98],[883.37,1587.71]].map(([x, y]) => w(x, y));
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
  const ZED = '#dfe0da', STUK = '#efefea', SKLO = '#465261', STR = '#46474b', STR2 = '#4d4e52', ZAB = '#33363a', ZADNI = '#d6d6cf', BILA = '#dcdad3';
  const E = 16.6, OSY = [1.35, 3.45, 5.59, 7.73, 9.83];
  telo([[0, E], [0.46, 20.6], [1, 18.6]], [STR, STR2], ZED, ZED, ZADNI);
  K.tram(G, [ZA[0], ZA[1] + 0.12, 18.5], [ZB[0], ZB[1] + 0.12, 18.5], 0.35, 0.25, '#7b7d80');
  zadni([0.12, 0.33, 0.67, 0.88], [[2.2, 3.9], [6.0, 7.7], [9.7, 11.4], [13.4, 15.1], [16.5, 17.8]]);
  zadni([0.5], [[4.2, 5.6], [7.9, 9.3], [11.6, 13.0], [15.2, 16.5]], { sirka: 0.8 });
  // lávka podél hřebene, komíny, střešní okna, vyzděné hlavy štítových zdí u 164
  K.box(G, 1.0, 10.8, 7.2, 7.6, 20.75, 20.9, '#b9bdc0');
  for (const s of [3.0, 6.2, 9.4]) K.box(G, s - 0.06, s + 0.06, 6.0, 8.6, 20.6, 20.85, '#b9bdc0');
  komin(9.6, 5.6, 19.4, 21.6, 1.1, 0.7, '#5b5552'); komin(4.0, 5.6, 19.4, 21.6, 1.3, 0.8, '#5b5552'); komin(6.4, 6.0, 19.8, 21.5, 0.6, 0.6, BILA);
  for (const [s, t, h] of [[0.45, 6.4, 21.6], [0.45, 10.8, 20.9]]) K.box(G, s - 0.4, s + 0.4, t - 1.1, t + 1.1, 18.4, h, BILA);
  const hz = (t) => 20.6 - (t - 6.8) * 2 / 7.95;
  for (const [s, t] of [[9.7, 12.8], [7.5, 12.9], [2.3, 12.9], [6.9, 9.0], [5.6, 9.0], [4.5, 9.0]]) stresni(s, t, hz(t), t + 1.0, hz(t + 1), 0.7);
  // ===== průčelí
  K.box(G, 0.02, L - 0.02, -0.06, 0, DNO, 0.6, '#a39f96');
  K.okna(G, A, B, { pozice: [2.0, 9.0], pocet: 2, sirka: 2.3, rady: [[0.7, 3.0]], sklo: '#2f3740', ram: '#6b4a3a', ramS: 0.14, parapet: false, sviti: 0.7 });
  K.dvere(G, A, B, 5.59, 1.4, 3.0, { barva: '#4a3a30', ram: STUK, ramS: 0.2 });
  K.pasy(G, A, B, 0.6, 3.9, 0.5, K.sv(ZED, 0.93));
  K.okna(G, A, B, { pozice: OSY, pocet: 5, sirka: 1.0, rady: [[5.0, 7.1], [9.1, 11.0], [12.9, 14.8]], sklo: SKLO, ram: STUK, ramS: 0.15, pricle: STUK });
  nadokna(OSY, 7.5, 1.7, 0.55, 'troj', STUK);
  for (const u of OSY) K.box(G, u - 0.6, u + 0.6, -0.12, 0, 11.6, 12.3, K.sv(ZED, 0.92));                       // festony mezi 2. a 3. patrem
  pas(4.0, 0.25, 0.2, STUK); pas(8.4, 0.2, 0.15, STUK); pas(11.35, 0.18, 0.15, STUK); pas(12.45, 0.15, 0.12, STUK); pas(15.4, 0.2, 0.15, STUK);
  for (let s = 0.4; s < L; s += 0.75) K.box(G, s - 0.12, s + 0.12, -0.4, 0, E - 0.75, E - 0.4, STUK);
  pas(E - 0.4, 0.4, 0.6, STUK);
  balkon(0.4, L - 0.4, 4.7, 1.1, ZAB);
  for (const [s, a, n] of [[1.9, 1.9, 2], [5.59, 1.1, 1], [9.28, 1.9, 2]]) {
    vikyr(s - a / 2, s + a / 2, 0.7, 4.6, E + 0.1, E + 1.9, 0.75, 'troj', '#3f4146', STR);
    K.okna(G, [s - a / 2, 0.7], [s + a / 2, 0.7], { pocet: n, sirka: 0.62, okraj: 0.25, rady: [[E + 0.45, E + 1.75]], sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false });
  }
}
