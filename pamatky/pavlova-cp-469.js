// I. P. Pavlova 469: jižní, zalomená, žlutozelená část hotelového celku 2047 + 469 (společná mansarda a hlavní římsa).
// Kratší čelo k SZ (4 osy) a dlouhé průčelí k řece (4 + dvojosa + 4), parter s obloukovým vchodem uprostřed, 3 patra (nejvyšší
// nízké), světlé lizény, slepé oblouky a tmavé balkony ve 2. patře. V tmavé mansardě bílé obloukové vikýře na každé ose, uprostřed
// velký s prosklenou lunetou, výš střešní okna a u nároží malé oblé vikýře. Vzadu plochá střecha se světlíkem a nižší jižní křídlo.
// Podle: Commons 001, 164, 145 (ulice pavlova), 022 a 040 (Mlýnské nábřeží), ortofoto a laser (hřeben ~398,1 m n. m. = 22 m nad ulicí).
// Rámec G: s podél dlouhého průčelí od nároží k jihu (čp. 77), t dovnitř bloku, h nad chodníkem (stejná nula jako čp. 2047).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1349.25, 1419.79), ANG = Math.atan2(1393.06 - 1419.79, 1362.68 - 1349.25), L = Math.hypot(1393.06 - 1419.79, 1362.68 - 1349.25);
  const Z0 = 0.45, G = K.svet.sub(O[0], O[1], ANG, Z0 - M.g), DNO = Math.min(K.dno + M.g - Z0, -0.5);   // Z0 = chodník před průčelím ve výškách mapy
  const st = (x, y) => G.st(...w(x, y));
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => st(x, y)));
  const Q = [st(1343.91, 1450.8), st(1354.0, 1431.2), st(1349.25, 1419.79), st(1362.68, 1393.06)];   // společná uliční čára 2047 + 469
  const E = 14.9, HT = 21.3, PROF = [[-0.15, E], [1.25, E + 3.7], [7.6, E + 7.1], [8.6, HT]];           // římsa, zadní plochá střecha, mansarda
  const STRECHA = '#5b635f', PLOCHA = '#6b6a63', CELO = '#f1ede0', SKLO = '#3d4854', SKLO2 = '#2b333c', MODRA = '#3b4a86', ZABR = '#3c3f3e';
  const ZED = '#bfbd80', SVETLA = '#e9e5c3', SOKL = '#8f8b7c', PARTER = '#d9d5a8', DREVO = '#5a4334';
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

  // ===== hmota: uliční trakt, zadní plochá část, nižší jižní křídlo do svahu
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, 4.3, PARTER, { vicko: false });
  K.hranol(G, P, 4.3, E, ZED, { vicko: PLOCHA });
  const zad = [[1369.6, 1396.0], [1374.7, 1398.2], [1371.7, 1404.68], [1369.27, 1409.13], [1379.03, 1413.49], [1370.86, 1431.1], [1373.99, 1432.52], [1370.83, 1439.41], [1361.1, 1434.7], [1362.4, 1431.5], [1357.8, 1420.0]].map((q) => st(...q));
  K.hranol(G, zad, E, HT, PARTER, { vicko: PLOCHA });
  const krid = [[1374.7, 1398.0], [1376.97, 1398.88], [1377.06, 1398.31], [1387.84, 1402.6], [1384.3, 1410.32], [1371.7, 1404.68]].map((q) => st(...q));
  K.hranol(G, krid, E, 18.4, PARTER, { vicko: PLOCHA });
  plast(Q, 1, PROF, STRECHA, true); plast(Q, 2, PROF, STRECHA, true); konec(Q, 3, PROF, PARTER);
  const S = (x, y) => st(x, y);                                                           // světlík a strojovna na ploché střeše
  { const f = G.sub(...S(1365.9, 1418.6), 0); K.box(f, -2.7, 2.7, -1.5, 1.5, HT, HT + 0.6, '#d9d8d0', { top: '#8fa0aa' }); K.box(f, -5.6, -3.4, 0.6, 2.6, HT, HT + 1.5, '#b9b5a6', { top: '#77766f' }); }

  // ===== průčelí: společné pro čelo k SZ (úsek 1) a dlouhou stranu (úsek 2)
  const strana = (i, osy, lizeny) => {
    const a = Q[i], b = Q[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), f = G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0])), A = [0, 0], B = [l, 0];
    K.box(f, 0, l, -0.45, 0.1, E - 0.4, E, SVETLA); K.box(f, 0, l, -0.14, 0, E - 0.9, E - 0.4, SVETLA);
    K.box(f, 0, l, -0.2, 0, 4.2, 4.55, SVETLA); K.box(f, 0, l, -0.12, 0, 11.45, 11.7, SVETLA);
    K.pilastry(f, A, B, lizeny, 0.55, 0.14, 4.5, E - 0.9, SVETLA);
    K.okna(f, A, B, { pozice: osy, pocet: osy.length, sirka: 1.1, rady: [[5.1, 7.0], [8.5, 10.3], [12.2, 13.5]], sklo: SKLO, ram: '#f4f1e2', ramS: 0.13, parapet: false, pricle: '#f4f2ea' });
    return { f, A, B, l };
  };
  // čelo k SZ
  const O1 = [1.7, 3.8, 6.9, 10.0], c = strana(1, O1, [0.35, 5.35, 8.45, 11.75]);
  K.okna(c.f, c.A, c.B, { pozice: [7.4, 10.0], pocet: 2, sirka: 1.6, rady: [[1.0, 3.4]], sklo: SKLO2, ram: SVETLA, ramS: 0.12, parapet: false, sviti: 0.6 });
  K.box(c.f, 0.6, 5.2, -1.2, 0, 3.1, 3.3, '#8d8a86', { top: '#a09c98', dno: true });        // markýza pokračuje od 2047
  K.okna(c.f, c.A, c.B, { pozice: [2.9], pocet: 1, sirka: 4.0, rady: [[0.7, 3.0]], sklo: SKLO2, ram: DREVO, ramS: 0.12, parapet: false, sviti: 0.6 });
  balkon(c.f, 0.75, 4.75, 0.7, 8.15, 0.95, SVETLA, ZABR);
  for (const s of O1.slice(2)) balkon(c.f, s - 1.05, s + 1.05, 0.7, 8.15, 0.95, SVETLA, ZABR);
  // dlouhé průčelí
  const LD = [1.75, 4.75, 7.75, 10.75], D = strana(2, [...LD, L / 2 - 0.85, L / 2 + 0.85, ...LD.map((s) => L - s).reverse()], [0.3, 3.25, 6.25, 9.25, 12.3, L - 12.3, L - 9.25, L - 6.25, L - 3.25, L - 0.3]);
  const VIK = [...LD, ...LD.map((s) => L - s)];
  K.okna(D.f, D.A, D.B, { pozice: VIK, pocet: 8, sirka: 1.5, rady: [[1.3, 3.5]], sklo: SKLO2, ram: SVETLA, ramS: 0.12, parapet: false, sviti: 0.6 });
  K.box(D.f, L / 2 - 1.75, L / 2 + 1.75, -0.14, 0, 0.4, 4.2, SVETLA);
  K.dvere(D.f, D.A, D.B, L / 2, 2.0, 2.7, { barva: DREVO, ram: PARTER, ramS: 0.3, oblouk: 'pul', od: 0.18 });
  for (const s of VIK) balkon(D.f, s - 1.15, s + 1.15, 0.7, 8.15, 0.95, SVETLA, ZABR);
  balkon(D.f, L / 2 - 2.0, L / 2 + 2.0, 0.7, 8.15, 0.95, SVETLA, ZABR);
  // slepé oblouky nad okny 2. patra
  for (const [f, osy] of [[c.f, O1], [D.f, [...VIK, L / 2]]]) for (const s of osy) {
    const r = 0.95, p = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8; p.push([r + Math.cos(a) * r, 10.42 + Math.sin(a) * 0.85]); }
    K.lem(f, [s - r, 0], [s + r, 0], p.slice().reverse(), SVETLA, 0.13, 0.1, 0);
  }
  // vikýře v mansardě: na každé ose, uprostřed velký s lunetou
  for (const [f, osy] of [[c.f, O1], [D.f, VIK]]) for (const s of osy) {
    oblVikyr(f, s, 1.6, E, 2.6, 0.05, 2.6, [0.9, E + 0.3, E + 2.5, 0, true]);
    K.quad('X', f, [s - 0.16, -0.13, E + 2.7], [s + 0.16, -0.13, E + 2.7], [s + 0.16, -0.13, E + 3.2], [s - 0.16, -0.13, E + 3.2], MODRA);
    balkon(f, s - 0.8, s + 0.8, 0.5, E + 0.12, 0.85, SVETLA, ZABR);
  }
  oblVikyr(D.f, L / 2, 4.0, E, 2.6, -0.1, 5.0, [3.0, E + 2.55, E + 2.6, 'pul']);
  K.okna(D.f, [0, -0.22], [L, -0.22], { pozice: [L / 2 - 0.8, L / 2 + 0.8], pocet: 2, sirka: 1.0, rady: [[E + 0.4, E + 2.1]], sklo: SKLO, ram: '#f7f5ee', ramS: 0.1, parapet: false, pricle: '#f4f2ea', od: 0.03 });
  for (const s of [L / 2 - 2.3, L / 2 + 2.3]) K.koule(D.f, s, -0.1, E, 0.35, CELO);
  // druhá řada: malé oblé vikýře u nároží, na dlouhé straně střešní okna
  for (const s of [2.6, 5.4, 8.2]) oblVikyr(c.f, s, 1.0, E + 4.6, 0.95, 3.2, 6.4, [0.55, E + 4.85, E + 5.7, 'pul']);
  const sk = 3.4 / 6.35, H = (t) => E + 3.7 + (t - 1.25) * sk + 0.07;
  for (const s of [6.2, 8.4, 10.6, 12.8, 18.0, 20.2, 22.4, 24.6]) K.quad('X', D.f, [s - 0.45, 3.4, H(3.4)], [s + 0.45, 3.4, H(3.4)], [s + 0.45, 4.8, H(4.8)], [s - 0.45, 4.8, H(4.8)], '#b9c4c9');
  const ZR = [[5.1, 6.9], [8.4, 10.2], [12.0, 13.6]];
  // zadní stěny do svahu a dvorků: jen pár jednoduchých oken (z mapy nejsou vidět)
  for (const e of K.hrany(G, P)) {
    if (e.L < 5 || e.n[1] < 0.6) continue;
    const n = Math.round(e.L / 3);
    K.okna(G, e.A, e.B, { pocet: n, okraj: 1.2, sirka: 1.0, rady: ZR, sklo: SKLO, ram: null, parapet: false });
  }
}
