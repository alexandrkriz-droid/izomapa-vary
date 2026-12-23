// Lázeňská 10/16: nejširší dům řady, lososová fasáda se sedmi osami a tmavým dřevěným parterem. Střední část má o patro víc a rovnou
// atiku, krajní křídla (jedna osa vlevo, dvě vpravo) končí předsazenou krémovou římsou a tmavou mansardou s vikýřem.
// Nad atikou řada pěti tmavých vikýřů, za nimi nízká šedozelená plechová střecha ke svahu.
// Podle fotek z Commons (01, 02), ortofota (rytmus vikýřů, atika) a laseru (hřebenový pás ~20,6 m, zadní střecha 19,1–19,6 m).
// Rámec G: s podél průčelí od jižního rohu k severnímu, t od ulice ke svahu, h nad chodníkem. Výšky z laseru DMP 1G v m n. m.
// (ulice 378,1): souvislá řada má okap ~17,6 m a hřeben ~20,4 m nad ulicí. Zadní strana ke svahu nemá fotky = odhad.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1496.69, 1122.71), ANG = Math.atan2(1138.12 - 1122.71, 1485.01 - 1496.69), L = 19.34;
  // rámec na úrovni chodníku před průčelím (M.g je na svahu výš než ulice)
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(L - 1)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);

  const ZED = '#d99a7c', BOK = '#d6a489', ZAD = '#d8ab91', BILA = '#efe3cb', KAMEN = '#a39a88', ZLAB = '#5d6162', SKLO = '#3b4552', SKLO2 = '#2c343e', DREVO = '#4f3126', TMAVA = '#484c52';
  const KN = [[0, 14.6], [2.5, 20.5], [4.9, 20.6], [5.3, 19.6], [9.7, 19.1]], STR = [TMAVA, '#5a5d61', '#5a5d61', '#7d8683'], ZRADY = [[5.6, 7.3], [8.9, 10.6], [12.2, 13.9], [15.6, 17.2]];

  // hmota se střechou podle laserového profilu: KN = [vzdálenost od ulice, výška nad chodníkem]
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), nk = KN.length;
  const z = (t) => { let i = 0; while (i < nk - 2 && t > KN[i + 1][0]) i++; const [a, b] = [KN[i], KN[i + 1]]; return b[1] + (a[1] - b[1]) * Math.min(1, (b[0] - t) / (b[0] - a[0])); };
  const orez = (Q, f) => { const o = []; Q.forEach((a, i) => { const b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b); if (fa <= 0) o.push(a); if ((fa <= 0) !== (fb <= 0)) { const k = fa / (fa - fb); o.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); } }); return o; };
  const S = { ...G, P: (s, t, h) => G.P(s, t, z(t) + h) };           // rámec „na střeše“: h = výška nad střešní rovinou
  for (let i = 0; i < nk - 1; i++) {
    let Q = P; if (i > 0) Q = orez(Q, ([, t]) => KN[i][0] - t); if (i < nk - 2) Q = orez(Q, ([, t]) => t - KN[i + 1][0]);
    if (Q.length > 2) K.deska(S, Q, 0, STR[i], { buf: 'R' });
  }
  for (const e of K.hrany(G, P)) {                                    // stěny až po střešní rovinu (lomy podle KN)
    const us = [0, 1], dt = e.B[1] - e.A[1], zada = e.n[1] > 0.45;
    if (Math.abs(dt) > 0.1) for (const [t] of KN) { const u = (t - e.A[1]) / dt; if (u > 0.01 && u < 0.99) us.push(u); }
    us.sort((a, b) => a - b);
    const p = (u) => [e.A[0] + (e.B[0] - e.A[0]) * u, e.A[1] + dt * u], col = e.n[1] < -0.9 ? ZED : zada ? ZAD : BOK;
    for (let i = 0; i + 1 < us.length; i++) { const a = p(us[i]), b = p(us[i + 1]); K.quad('X', G, [...a, DNO], [...b, DNO], [...b, z(b[1])], [...a, z(a[1])], col); }
    if (!zada) continue;                                              // zadní strana ke svahu: kamenný sokl, okna, žlab
    const v = (q, k) => [q[0] + e.n[0] * k, q[1] + e.n[1] * k], a = v(e.A, 0.06), b = v(e.B, 0.06), h = Math.min(z(e.A[1]), z(e.B[1]));
    K.quad('X', G, [...a, DNO], [...b, DNO], [...b, 4.4], [...a, 4.4], KAMEN);
    K.tram(G, [...v(e.A, 0.15), z(e.A[1]) - 0.1], [...v(e.B, 0.15), z(e.B[1]) - 0.1], 0.4, 0.3, ZLAB);
    if (e.L < 2.2) continue;
    const n = Math.max(1, Math.round(e.L / 2.7)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: ZRADY.filter((r) => r[1] < h - 0.5), sklo: SKLO, ram: BILA, ramS: 0.12, parapet: true, pricle: BILA });
    K.okna(G, e.A, e.B, { pozice: [poz[n - 1]], pocet: 1, sirka: 0.8, rady: [[2.0, 3.2]], sklo: SKLO, ram: null, parapet: false, od: 0.1 });
  }
  const komin = (s, t, b, d, v, col) => { const h = z(t); K.box(G, s - b / 2, s + b / 2, t - d / 2, t + d / 2, h - 0.8, h + v, col, { top: '#4b4844' }); K.box(G, s - b / 2 - 0.08, s + b / 2 + 0.08, t - d / 2 - 0.08, t + d / 2 + 0.08, h + v - 0.3, h + v - 0.12, K.sv(col, 0.85)); };

  // ===== průčelí do ulice
  const A = [0, 0], B = [L, 0];
  const pas = (h, v, k, col, a = 0, b = L) => K.box(G, a, b, -k, 0.02, h, h + v, col);   // římsa / kordon na průčelí
  const OSY = [1.45, 4.4, 6.2, 9.6, 11.4, 15.0, 17.4], S0 = 2.9, S1 = 13.0, HA = 17.9;
  // dřevěný parter s výlohami a markýzou nad vchodem
  K.box(G, 0.05, L - 0.05, -0.16, 0.02, 0, 0.8, '#b9a68c'); K.box(G, 0.05, L - 0.05, -0.18, 0.02, 0.8, 4.9, DREVO);
  K.okna(G, A, B, { pozice: [1.9, 4.6, 7.3, 12.2, 14.9, 17.5], pocet: 6, sirka: 1.9, rady: [[1.1, 3.4]], sklo: SKLO2, ram: '#6b4534', ramS: 0.12, parapet: false, pricle: '#6b4534', sviti: 0.8, od: 0.22 });
  K.dvere(G, A, B, 9.75, 1.6, 3.3, { barva: '#2f1e18', ram: '#6b4534', ramS: 0.14, od: 0.22 });
  K.box(G, 8.2, 11.3, -1.5, 0, 3.75, 3.95, '#3a2720');
  pas(4.9, 0.35, 0.4, BILA);
  K.okna(G, A, B, { pozice: OSY, pocet: 7, sirka: 1.15, rady: [[6.3, 8.5], [10.0, 12.1]], sklo: SKLO, ram: BILA, ramS: 0.2, parapet: true, pricle: BILA });
  // křídla: předsazená římsa, v mansardě vikýř
  for (const [a, b] of [[0, S0], [S1, L]]) { pas(13.5, 0.4, 0.4, BILA, a, b); pas(13.9, 0.7, 0.75, BILA, a, b); }
  for (const s of [1.45, 16.2]) {
    K.box(G, s - 0.75, s + 0.75, 0.25, 2.4, 14.5, 17.0, BILA);
    K.okna(G, [s - 0.75, 0.25], [s + 0.75, 0.25], { pocet: 1, sirka: 0.95, rady: [[14.95, 16.6]], sklo: SKLO, ram: '#d9ccb2', ramS: 0.1, parapet: false, pricle: BILA });
    K.box(G, s - 0.95, s + 0.95, 0, 2.5, 17.0, 17.25, TMAVA);
  }
  // střed: zvýšené patro s rovnou atikou
  K.box(G, S0, S1, 0, 2.4, 14.0, HA, ZED, { top: '#6a6d6f' });
  pas(13.75, 0.22, 0.14, BILA, S0, S1); pas(16.95, 0.3, 0.3, BILA, S0, S1); pas(HA - 0.15, 0.2, 0.12, BILA, S0, S1);
  K.okna(G, A, B, { pozice: OSY.slice(1, 5), pocet: 4, sirka: 1.15, rady: [[14.5, 16.3]], sklo: SKLO, ram: BILA, ramS: 0.2, parapet: true, pricle: BILA });
  // tmavé vikýře v hřebenovém pásu (ortofoto: pravidelná řada)
  for (const s of [3.0, 6.1, 9.2, 12.3, 18.0]) {
    K.box(G, s - 0.95, s + 0.95, 1.5, 4.0, 17.6, 20.5, TMAVA);
    K.okna(G, [s - 0.95, 1.5], [s + 0.95, 1.5], { pocet: 1, sirka: 1.3, rady: [[18.7, 20.0]], sklo: SKLO, ram: '#6b7076', ramS: 0.1, parapet: false });
    K.box(G, s - 1.1, s + 1.1, 1.3, 4.4, 20.5, 20.75, '#5a5d61');
  }
  for (let s = 0.9; s < L; s += 1.3) K.box(S, s - 0.04, s + 0.04, 5.4, 9.0, 0, 0.09, '#6d7674');   // stojaté drážky zadní střechy
  // požární zídka nad jižní boční stěnou (vede přesně po hraně půdorysu)
  const j = K.hrany(G, P).filter((q) => q.n[0] < -0.7).sort((a, b) => b.L - a.L)[0];
  if (j) {
    const [a, b] = j.A[1] < j.B[1] ? [j.A, j.B] : [j.B, j.A], q = (t) => [a[0] + (b[0] - a[0]) * (t - a[1]) / (b[1] - a[1]) + 0.16, t];
    const ts = [Math.max(5.4, a[1]), ...KN.map((k) => k[0]).filter((t) => t > 5.4 && t < b[1] - 0.4), b[1] - 0.3];
    for (let i = 0; i + 1 < ts.length; i++) K.tram(S, [...q(ts[i]), 0.15], [...q(ts[i + 1]), 0.15], 0.28, 0.45, '#d9d5cc');
  }
  komin(8.6, 5.2, 1.4, 0.8, 1.5, '#d5cabb'); komin(2.4, 5.4, 0.9, 0.7, 1.3, '#b9aea0'); komin(15.6, 5.2, 0.9, 0.7, 1.3, '#b9aea0');
}
