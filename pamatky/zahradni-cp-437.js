// Zahradní 437: světle oranžový nárožní dům s oblou věží na SV nároží (zvonovitá červená střecha, lucerna, cibulka) a spojovacím
// krčkem k domu 2101 (v datech chybí, na ortu červený klínek). Průčelí a věž podle fotky z terasy Thermalu (2017); výšky věže
// odměřené z fotky podle laseru sousedů (špička ~413 m n. m.). Střecha podle orta a laseru: červený plech, vyvýšená plošina
// (409 m n. m.) s řadou komínů. Zadní krémové stěny podle orta, okna odhad.
// Rámec G: s podél ulice od JV nároží k SZ (654), t dozadu do svahu.
export default function (M, K) {
  const ZED = '#dfa066', PLET = '#e6b98e', KREM = '#efdfb4', DVUR = '#ecdcb0', BILA = '#f3ede0', SKLO = '#3b4552', SOKL = '#a59a8c';
  const VIN = '#5f3134', RUZ = '#a8595a', CERV = '#b04a44', VEZ = '#8d3636';
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  // h = m n. m. − 380 (přímo podle laseru); posun VZ srovná rámec s úrovní ulice v mapě (mapa má terén vyhlazený)
  const VZ = -8.7, O = [1134.05 - OX, 1420.93 - OY], G = K.ramec(O[0], O[1], VZ, Math.atan2(4.76, -7.09));
  const DNO = K.dno + M.g - VZ - 1;
  const okn = (A, B, rady, o = {}) => {                               // okna rovnoměrně po zdi
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), n = o.n || Math.max(1, Math.round(l / (o.roz || 2.6)));
    K.okna(G, A, B, { pozice: o.poz || Array.from({ length: n }, (_, i) => l * (i + 0.5) / n), pocet: o.poz ? o.poz.length : n, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, ...o.k });
  };
  // hmota protažená podél s: řez [[t, h]…], barvy střešních ploch po úsecích, boky (štíty) barvou zdi
  const rez = (s0, s1, r, barvy, bok, od) => {
    for (let i = 0; i + 1 < r.length; i++) K.quad('R', G, [s0, ...r[i]], [s1, ...r[i]], [s1, ...r[i + 1]], [s0, ...r[i + 1]], barvy[i]);
    const t0 = r[0][0], t1 = r[r.length - 1][0], p = [[0, od], ...r.map(([t, h]) => [t - t0, h]), [t1 - t0, od]];
    for (const s of [s0, s1]) K.profil(G, [s, t0], [s, t1], p, 0.04, bok);
  };
  const S0 = -4.3, L = 8.54, D = 21.25;
  const P = [[S0, 0.05], [L, 0.05], [L, D], [S0 + 0.6, D]];
  K.hranol(G, P, DNO, 7.0, SOKL, { vicko: false }); K.hranol(G, P, 7.0, 22.2, ZED, { vicko: CERV });
  // podkroví: vínový pás do ulice a na JV, vzadu a na SZ svislá krémová zeď
  const Q = [[S0 + 0.45, 0.35], [L, 0.35], [L, D], [S0 + 1.0, D]];
  Q.forEach((a, i) => { const b = Q[(i + 1) % 4], c = i === 0 || i === 3 ? VIN : DVUR; K.quad('X', G, [...a, 22.2], [...b, 22.2], [...b, 25.0], [...a, 25.0], c); });
  K.quad('X', G, [L + 0.02, 14.6, 7], [L + 0.02, D + 0.02, 7], [L + 0.02, D + 0.02, 25], [L + 0.02, 14.6, 25], DVUR);
  K.quad('X', G, [L, D + 0.02, 7], [S0 + 0.6, D + 0.02, 7], [S0 + 0.6, D + 0.02, 25], [L, D + 0.02, 25], DVUR);
  // střecha: spád od všech volných stran k ploše 27,2
  const E = [[S0 + 0.2, 0.05], [L, 0.05], [L, D + 0.25], [S0 + 0.75, D + 0.25]], I = [[S0 + 4.4, 4.4], [L, 4.4], [L, D - 3.4], [S0 + 4.6, D - 3.4]], BS = [RUZ, CERV, CERV, CERV];
  E.forEach((a, i) => { const j = (i + 1) % 4; K.quad('R', G, [...a, 25.0], [...E[j], 25.0], [...I[j], 27.2], [...I[i], 27.2], BS[i]); });
  K.deska(G, I, 27.2, K.sv(CERV, 1.06), { buf: 'R' });
  K.tri('X', G, [L + 0.02, 0.05, 25], [L + 0.02, 4.4, 25], [L + 0.02, 4.4, 27.2], DVUR); K.tri('X', G, [L + 0.02, D + 0.2, 25], [L + 0.02, D - 3.4, 27.2], [L + 0.02, D - 3.4, 25], DVUR);
  K.quad('X', G, [L + 0.02, 4.4, 25], [L + 0.02, D - 3.4, 25], [L + 0.02, D - 3.4, 27.2], [L + 0.02, 4.4, 27.2], DVUR);
  K.tram(G, [S0 + 2.3, 2.6, 26.2], [S0 + 2.6, D - 2, 26.2], 0.18, 0.12, '#d98e84');                // světlá lišta na JV ploše
  // plošina s komíny a šedým světlíkem na JZ
  K.box(G, 2.6, 8.3, 8.4, 14.2, 27.1, 29.2, '#a84f49', { top: '#b8605a' });
  K.quad('R', G, [2.6, 14.2, 29.2], [8.3, 14.2, 29.2], [8.3, 15.7, 27.3], [2.6, 15.7, 27.3], '#86706c');
  for (const s of [2.6, 8.3]) K.tri('X', G, [s, 14.2, 27.2], [s, 15.7, 27.2], [s, 14.2, 29.2], '#a84f49');
  for (const [s, t] of [[1.4, 8.8], [1.4, 10.3], [1.4, 11.8], [1.4, 13.3], [3.4, 7.3], [5.0, 7.3], [6.6, 7.3], [8.0, 7.3]]) K.box(G, s - 0.4, s + 0.4, t - 0.4, t + 0.4, 27.1, 29.6, '#5b5552', { top: '#33302e' });
  K.valec(G, 4.2, 6.2, 0.5, 27.1, 28.2, 8, '#dcdad4');
  // zadní a SZ okna (nad terénem), římsy
  const R = [[12.0, 13.7], [15.6, 17.3], [19.2, 20.9], [22.8, 24.2]];
  okn([L, D + 0.02], [S0 + 0.6, D + 0.02], R, { n: 5 }); okn([L + 0.02, 14.8], [L + 0.02, D], R, { n: 2 });
  K.box(G, S0 + 0.6, L, D, D + 0.14, 21.9, 22.2, BILA);
  // JV boční průčelí
  const JA = [S0 + 0.6, D], JB = [S0, 1.8], FR = [[8.4, 10.1], [12.0, 13.8], [15.6, 17.4], [19.2, 20.9]];
  okn(JA, JB, FR, { n: 7, k: { ram: KREM, ramS: 0.2 } }); okn([S0 + 1.0, D], [S0 + 0.45, 2.4], [[22.6, 23.9]], { n: 7 });
  // ===== průčelí do ulice
  const A = [0.4, 0.05], B = [L, 0.05], OSY = [1.4, 3.1, 5.0, 6.9];
  okn(A, B, FR, { poz: OSY, k: { ram: KREM, ramS: 0.2 } }); okn([0.4, 0.33], [L, 0.33], [[22.6, 23.9]], { poz: OSY });
  for (const h of [10.8, 14.5, 18.2]) K.rimsa(G, P, h, 0.28, 0.12, KREM); K.rimsa(G, P, 21.8, 0.4, 0.45, KREM);
  for (const h of [11.8, 15.4, 19.0]) { K.box(G, 2.6, 6.4, -1.0, 0.05, h - 0.2, h, KREM); K.balustrada(G, [2.6, -0.95], [6.4, -0.95], h, 0.95, '#6b4a44', { krok: 0.5, sokl: false }); }
  // ===== věž
  const vs = -2.3, vt = -0.75, r = 2.4, n = 10, ob = Array.from({ length: n }, (_, i) => [vs + Math.cos((i + 0.5) / n * 2 * Math.PI) * r, vt + Math.sin((i + 0.5) / n * 2 * Math.PI) * r]);
  K.hranol(G, ob, DNO, 7.2, SOKL, { vicko: false }); K.hranol(G, ob, 7.2, 24.6, PLET, { vicko: false });
  for (const h of [10.8, 14.5, 18.2]) K.rimsa(G, ob, h, 0.28, 0.12, KREM); K.rimsa(G, ob, 21.9, 0.35, 0.3, KREM); K.rimsa(G, ob, 24.35, 0.35, 0.35, KREM);
  for (let i = 0; i < n; i++) { const a = ob[i], b = ob[(i + 1) % n]; if ((a[1] + b[1]) / 2 > 0.3) continue; if (i % 2 === 0) okn(a, b, [...FR, [22.5, 23.8]], { n: 1, k: { sirka: 0.85, ramS: 0.1 } }); }
  K.rotace(G, vs, vt, 24.65, [[2.75, 0], [2.5, 0.5], [2.55, 0.9], [2.3, 1.4], [1.45, 1.9], [1.0, 2.6], [0.95, 3.3]], 10, VEZ);
  K.valec(G, vs, vt, 0.55, 27.9, 29.4, 8, '#5a2526'); for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * Math.PI; K.box(G.sub(vs + Math.cos(a) * 0.75, vt + Math.sin(a) * 0.75, a), -0.1, 0.1, -0.1, 0.1, 27.9, 29.4, '#a5524c'); }
  K.rotace(G, vs, vt, 29.4, [[1.0, 0], [0.85, 0.2], [1.0, 0.65], [0.75, 1.1], [0.25, 1.6], [0.1, 2.0], [0.02, 3.8]], 10, VEZ);
  // ===== krček k 2101: oranžový, dvě patra oken nad průjezdem, červená stříška
  const kp = [[S0 + 0.1, 5.4], [S0 + 0.2, 8.9], [-8.9, 9.6], [-8.4, 6.2]].reverse();
  K.hranol(G, kp, 18.0, 23.4, ZED, { vicko: false }); K.deska(G, kp, 18.0, '#8a6a4c');
  for (const e of K.hrany(G, kp)) if (Math.abs(e.n[1]) > 0.7) { okn(e.A, e.B, [[19.3, 20.7], [21.7, 22.9]], { n: 2, k: { sirka: 0.8 } }); }
  const kr = [[S0, 7.2, 25.0], [-9.2, 7.9, 25.0]];
  K.quad('R', G, [S0, 5.1, 23.4], [-8.9, 5.9, 23.4], kr[1], kr[0], CERV); K.quad('R', G, [S0, 9.2, 23.4], [-9.3, 9.9, 23.4], kr[1], kr[0], CERV);
}
