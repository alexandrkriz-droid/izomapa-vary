// Zahradní 532: šedobéžový řadový dům mezi 839 a 598. Přízemí s vodorovnou bosáží a půlkruhovým vchodem, 3 patra, 6 os (2+2+2), nad
// okny 2. patra segmentové štítky a uprostřed trojúhelný přes dvě okna, dva balkony na krajích 1. patra, konzolová římsa. Podkroví
// se třemi zděnými štíty po dvou oknech (trojúhelný, segmentový, trojúhelný). Střecha vpředu tmavě šedá, vzadu hnědý plech.
// Rámec G: s podél ulice od 839 k 598, t do svahu, h nad chodníkem (laser: chodník 380,6; zadní část 399,8–400,8 m n. m.).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  // rohy domu (svět. m): JV roh průčelí, SZ roh průčelí, SZ roh vzadu, JV roh vzadu
  const ROHY = [[940.7,1545.91],[930.89,1554.83],[920.77,1545.55],[931.27,1535.62]].map(([x, y]) => w(x, y));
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
  const ZED = '#d3cbb7', STUK = '#e2dcca', SKLO = '#465261', STR = '#505156', STRP = '#7a6d66', HNEDA = '#6e4f45', ZAB = '#c9c6bc', ZADNI = '#ddd5c4';
  const E = 16.4, OSY = [1.45, 3.75, 5.95, 7.45, 9.6, 11.85];
  telo([[0, E], [0.1, 19.2], [0.46, 21.5], [0.64, 20.8], [1, 19.2]], [STR, STR, STRP, HNEDA], ZED, ZADNI, ZADNI);
  K.tram(G, [ZA[0], ZA[1] + 0.12, 19.05], [ZB[0], ZB[1] + 0.12, 19.05], 0.35, 0.3, '#c6bca8');
  zadni([0.08, 0.23, 0.38, 0.68, 0.8, 0.93], [[2.8, 4.5], [6.3, 8.0], [9.7, 11.4], [13.1, 14.8], [16.4, 18.0]], { od_h: -9 });
  zadni([0.53], [[4.6, 6.0], [8.1, 9.5], [11.5, 12.9], [14.9, 16.3]], { sirka: 0.8 });
  const hz = (t) => 20.8 - (t - 8.85) * 1.6 / 5;
  K.box(G, 4.4, 5.6, 8.6, 9.8, 20.4, 21.4, '#8a8f8e', { top: '#66757f' });                                        // světlík (orto)
  for (const [s, t] of [[2.2, 5.0], [6.4, 4.8], [11.0, 5.0]]) { const h = (q) => 19.2 + (q - 1.4) * 2.3 / 5; stresni(s, t, h(t), t + 0.9, h(t + 0.9), 0.7); }
  stresni(10.2, 9.6, hz(9.6), 10.5, hz(10.5), 0.7);
  komin(12.6, 7.0, 20.8, 22.9, 0.7, 1.1, '#d8d2c4'); komin(8.6, 8.0, 20.9, 22.5, 0.9, 0.6, '#d8d2c4');
  for (const [s, t] of [[9.0, 10.6], [7.2, 11.6], [3.0, 11.0]]) K.box(G, s - 0.12, s + 0.12, t - 0.12, t + 0.12, hz(t) - 0.1, hz(t) + 0.7, '#3f3b39');
  // ===== průčelí
  K.pasy(G, A, B, 0.3, 4.0, 0.42, K.sv(ZED, 0.86));
  K.okna(G, A, B, { pozice: [OSY[0], OSY[1], OSY[4], OSY[5]], pocet: 4, sirka: 1.05, rady: [[1.0, 2.9]], sklo: SKLO, ram: STUK, ramS: 0.12, pricle: STUK });
  K.dvere(G, A, B, 6.7, 1.5, 2.3, { oblouk: 'pul', barva: '#5b4335', ram: STUK, ramS: 0.35, od: 0.08 });
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 1.0, rady: [[4.9, 6.9], [8.9, 10.9], [12.7, 14.5]], sklo: SKLO, ram: STUK, ramS: 0.16, pricle: '#f0ede4' });
  nadokna([OSY[0], OSY[1], OSY[4], OSY[5]], 11.3, 1.8, 0.45, 'pul', STUK); nadokna([6.7], 11.3, 3.4, 0.6, 'troj', STUK);
  pas(4.1, 0.25, 0.2, STUK); pas(8.0, 0.25, 0.22, STUK); pas(12.2, 0.18, 0.15, STUK);
  for (let s = 0.4; s < L; s += 0.8) K.box(G, s - 0.13, s + 0.13, -0.42, 0, E - 0.85, E - 0.4, STUK);
  pas(E - 0.4, 0.4, 0.65, STUK);
  balkon(0.5, 4.8, 4.6, 1.1, ZAB); balkon(8.6, 12.9, 4.6, 1.1, ZAB);
  for (const [s, tvar, v] of [[2.45, 'troj', 1.3], [6.7, 'pul', 1.05], [10.95, 'troj', 1.3]]) {
    vikyr(s - 1.85, s + 1.85, 0.2, 5.6, E, E + 2.7, v, tvar, ZED, STR, STUK);
    K.box(G, s - 1.95, s + 1.95, -0.12, 0.2, E + 2.55, E + 2.75, STUK);
    K.okna(G, [s - 1.85, 0.1], [s + 1.85, 0.1], { pocet: 2, okraj: 0.45, sirka: 0.9, rady: [[E + 0.5, E + 2.1]], sklo: SKLO, ram: STUK, ramS: 0.14, pricle: '#f0ede4', parapet: false, od: 0.06 });
  }
}
