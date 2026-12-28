// I. P. Pavlova 2047: severní, okrové křídlo hotelového celku 2047 + 469 (společná mansarda a hlavní římsa, liší se barvou).
// 9 os; vlevo hnědá vrata, dál předsazená prosklená zóna s tmavou stříškou a pruhovanou markýzou, 3 patra (nejvyšší nízké),
// balkonky ve 2. patře a truhlíky, v tmavé mansardě 9 bílých obloukových vikýřů s modrým klínem a nad nimi malé oblé vikýře.
// Podle: Commons 164, 001, 082, 151 (ulice pavlova), 022 (Mlýnské nábřeží), ortofoto a laser (hřeben ~398,2 m n. m. = 22 m nad ulicí).
// Rámec G: s podél průčelí od severu (čp. 75) k jihu (čp. 469), t dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1343.91, 1450.8), ANG = Math.atan2(1431.39 - 1450.8, 1354.35 - 1343.91), L = Math.hypot(1431.39 - 1450.8, 1354.35 - 1343.91);
  const Z0 = 0.45, G = K.svet.sub(O[0], O[1], ANG, Z0 - M.g), DNO = Math.min(K.dno + M.g - Z0, -0.5);   // Z0 = chodník před průčelím ve výškách mapy
  const st = (x, y) => G.st(...w(x, y));
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => st(x, y)));
  const Q = [st(1343.91, 1450.8), st(1354.0, 1431.2), st(1349.25, 1419.79), st(1362.68, 1393.06)];   // společná uliční čára 2047 + 469
  const E = 14.9, HT = 21.3, PROF = [[-0.15, E], [1.25, E + 3.7], [7.6, E + 7.1], [8.6, HT]];           // římsa, zadní plochá střecha, mansarda
  const STRECHA = '#5b635f', PLOCHA = '#6b6a63', CELO = '#f1ede0', SKLO = '#3d4854', SKLO2 = '#2b333c', MODRA = '#3b4a86', ZABR = '#3c3f3e';
  const ZED = '#d2a765', SVETLA = '#ece2c2', SOKL = '#8d8578', HNEDA = '#5a4334', TMAVA = '#45413c';
  // plášť střechy podél lomené čáry Q (vnitřek vlevo): prof = [[hloubka, výška], ...], úsek i; rohy na pokos
  const odsun = (Q, d) => Q.map((q, i) => {
    const nn = [];
    if (i > 0) nn.push([Q[i - 1], q]); if (i < Q.length - 1) nn.push([q, Q[i + 1]]);
    const N = nn.map(([a, b]) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
    if (N.length === 1) return [q[0] + N[0][0] * d, q[1] + N[0][1] * d];
    const k = d / (1 + N[0][0] * N[1][0] + N[0][1] * N[1][1]);
    return [q[0] + (N[0][0] + N[1][0]) * k, q[1] + (N[0][1] + N[1][1]) * k];
  });
  const plast = (Q, i, prof, col, tasky) => {
    const top = Math.max(...prof.map((p) => p[1])), aw = tasky ? [1, G.P(0, 0, top)[1], G.P(0, 0, prof[0][1])[1], 0] : undefined;
    for (let k = 0; k + 1 < prof.length; k++) {
      const a = odsun(Q, prof[k][0]), b = odsun(Q, prof[k + 1][0]);
      K.quad('R', G, [...a[i], prof[k][1]], [...a[i + 1], prof[k][1]], [...b[i + 1], prof[k + 1][1]], [...b[i], prof[k + 1][1]], Array.isArray(col) ? col[k] : col, aw);
    }
  };
  // uzavření konce střechy (štít v profilu) v bodě j čáry Q
  const konec = (Q, j, prof, col) => {
    const b = prof.map(([d, h]) => [...odsun(Q, d)[j], h]), z = [...b[b.length - 1].slice(0, 2), prof[0][1]];
    for (let k = 0; k + 1 < b.length; k++) K.tri('X', G, z, b[k], b[k + 1], col);
  };
  // obloukový vikýř: bílé čelo na t = t0, oblý plášť dozadu do t1
  const oblVikyr = (f, s, sir, h0, hr, t0, t1, okno) => {
    const r = sir / 2, p = [[0, h0], [sir, h0], [sir, h0 + hr]], n = 6;
    for (let i = 1; i < n; i++) { const a = Math.PI * i / n; p.push([r + Math.cos(a) * r, h0 + hr + Math.sin(a) * r]); }
    p.push([0, h0 + hr]);
    K.profil(f, [s - r, t0], [s + r, t0], p, 0.12, CELO, { od: 0 });
    for (let i = 1; i + 1 < p.length + 1; i++) { const a = p[i], b = p[(i + 1) % p.length]; K.quad('R', f, [s - r + a[0], t0, a[1]], [s - r + b[0], t0, b[1]], [s - r + b[0], t1, b[1]], [s - r + a[0], t1, a[1]], K.sv(STRECHA, 0.92)); }
    K.okna(f, [s - r, t0 - 0.12], [s + r, t0 - 0.12], { pocet: 1, sirka: okno[0], rady: [[okno[1], okno[2]]], oblouk: okno[3], sklo: SKLO, ram: null, parapet: false, pricle: okno[4] ? '#f4f2ea' : null });
  };
  // balkonek / pásový balkon s tmavým zábradlím (deska a mřížka z plochých prutů)
  const balkon = (f, s0, s1, t, h, v, deska, zab, krok = 0.36) => {
    K.box(f, s0, s1, -t, 0, h - 0.18, h, deska, { dno: true });
    K.box(f, s0, s1, -t, -t + 0.08, h + v - 0.09, h + v, zab);
    for (const s of [s0, s1 - 0.08]) K.box(f, s, s + 0.08, -t, 0, h + v - 0.09, h + v, zab);
    for (let s = s0; s <= s1 + 0.01; s += krok) K.quad('X', f, [s - 0.05, -t, h], [s + 0.05, -t, h], [s + 0.05, -t, h + v], [s - 0.05, -t, h + v], zab);
  };
  // část polygonu za hloubkou t0
  const zaT = (Q, t0) => { const o = []; Q.forEach((a, i) => { const b = Q[(i + 1) % Q.length]; if (a[1] >= t0) o.push(a); if ((a[1] >= t0) !== (b[1] >= t0)) { const k = (t0 - a[1]) / (b[1] - a[1]); o.push([a[0] + (b[0] - a[0]) * k, t0]); } }); return o; };

  // ===== hmota a střecha
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: PLOCHA });
  K.hranol(G, zaT(P, 7.8), E, HT, ZED, { vicko: PLOCHA });
  plast(Q, 0, PROF, STRECHA, true); konec(Q, 0, PROF, ZED);
  K.box(G, 0, L, -0.45, 0.1, E - 0.4, E, SVETLA); K.box(G, 0, L, -0.2, 0, E - 0.95, E - 0.4, SVETLA);   // hlavní římsa

  // ===== průčelí: 9 os
  const A = [0, 0], B = [L, 0], OSY = Array.from({ length: 9 }, (_, i) => 1.45 + i * (L - 2.9) / 8);
  K.box(G, 0, L, -0.07, 0, 11.0, 12.15, SVETLA);                                         // světlá parapetní pole pod 3. patrem
  K.box(G, 0, L, -0.12, 0, 4.35, 4.65, SVETLA);
  for (const s of OSY) for (const [h0, h1] of [[4.65, 7.3], [7.9, 11.0], [12.15, 13.9]]) K.box(G, s - 0.74, s + 0.74, -0.05, 0, h0, h1, SVETLA);   // světlá pole os
  K.okna(G, A, B, { pozice: OSY, pocet: 9, sirka: 1.15, rady: [[5.1, 7.0], [8.15, 10.6], [12.4, 13.6]], sklo: SKLO, ram: '#f7f5ee', ramS: 0.12, parapet: false, pricle: '#f4f2ea', od: 0.07 });
  for (const s of OSY) {
    balkon(G, s - 0.95, s + 0.95, 0.75, 8.1, 0.95, SVETLA, ZABR);
    for (const h of [4.75, 12.05]) { K.box(G, s - 0.8, s + 0.8, -0.32, -0.05, h, h + 0.25, ZABR, { top: K.sezona === 'winter' ? '#6a6f60' : '#8e5550' }); }   // truhlíky
    oblVikyr(G, s, 1.7, E, 2.55, 0.05, 2.6, [0.95, E + 0.3, E + 2.45, 0, true]);
    K.tri('X', G, [s - 0.42, -0.13, E + 3.15], [s + 0.42, -0.13, E + 3.15], [s, -0.13, E + 2.6], MODRA);
    balkon(G, s - 0.8, s + 0.8, 0.5, E + 0.12, 0.85, SVETLA, ZABR);
  }
  for (let i = 0; i < 6; i++) oblVikyr(G, 2.4 + i * 3.45, 1.0, E + 4.6, 0.95, 3.2, 6.6, [0.55, E + 4.85, E + 5.7, 'pul']);   // malé oblé vikýře ve druhé řadě

  // ===== parter: vrata a předsazená prosklená zóna s markýzou
  K.dvere(G, A, B, 2.6, 3.6, 3.7, { barva: HNEDA, ram: SVETLA, ramS: 0.15 });
  const S0 = 6.0, PR = 1.5;
  K.box(G, S0, L, -PR, 0, DNO, 3.5, TMAVA);
  K.quad('R', G, [S0 - 0.1, -PR - 0.25, 3.5], [L, -PR - 0.25, 3.5], [L, 0, 4.35], [S0 - 0.1, 0, 4.35], '#55514b');
  K.tri('X', G, [S0, -PR, 3.5], [S0, 0, 4.35], [S0, 0, 3.5], TMAVA);
  K.okna(G, [S0, -PR], [L, -PR], { pocet: 7, okraj: 0.3, sirka: 1.9, rady: [[0.6, 2.9]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8 });
  const nm = 22, dm = (L - S0) / nm;                                                      // pruhovaná markýza
  for (let i = 0; i < nm; i++) K.quad('R', G, [S0 + i * dm, -PR - 1.1, 2.85], [S0 + (i + 1) * dm, -PR - 1.1, 2.85], [S0 + (i + 1) * dm, -PR, 3.4], [S0 + i * dm, -PR, 3.4], i % 2 ? '#5f7f72' : '#ece9df');
  const ZR = [[5.1, 6.9], [8.4, 10.2], [12.0, 13.6]];
  // zadní stěny do svahu a dvorků: jen pár jednoduchých oken (z mapy nejsou vidět)
  for (const e of K.hrany(G, P)) {
    if (e.L < 5 || e.n[1] < 0.6) continue;
    const n = Math.round(e.L / 3);
    K.okna(G, e.A, e.B, { pocet: n, okraj: 1.2, sirka: 1.0, rady: ZR, sklo: SKLO, ram: null, parapet: false });
  }
}
