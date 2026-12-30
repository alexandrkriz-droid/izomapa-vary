// Sadová 813: horní dům trojice 876 + 815 + 813 se společnou světle šedou plechovou střechou. Lososově růžová novorenesanční
// fasáda (osy 2 + 2 + 2, uprostřed sdružená půlkruhová okna, po stranách trojúhelné frontony), k nižšímu 844 vysoká hladká
// broskvová štítová zeď (z mapy dobře vidět). Podle fotek z Commons (039, 065, 082), orta a laseru (hřeben 408,5 m n. m.).
// Zadní strana je odhad; podle laseru a orta je dům asi o 3 m hlubší než v datech.
// Rámec G: s podél Sadové od horního (JZ) rohu dolů k SV, t dovnitř bloku (SZ), h = m n. m. − 380 přímo podle laseru;
// posun VZ srovná dům s úrovní ulice v mapě (mapa má svah strmější než skutečnost).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const VZ = -2.8, G = K.ramec(1159.16 - OX, 1367.82 - OY, VZ, Math.atan2(9.01, 6.79)), L = 11.28, A = [0, 0], B = [L, 0];
  const DNO = Math.min(K.dno + M.g - VZ - 1, K.vyskaF(G, L, -1) - 1);
  const okn = (A, B, rady, o = {}) => {                              // okna rovnoměrně po zdi, nebo v osách o.poz
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), n = o.n || Math.max(1, Math.round(l / (o.roz || 2.6)));
    K.okna(G, A, B, { pozice: o.poz || Array.from({ length: n }, (_, i) => l * (i + 0.5) / n), pocet: o.poz ? o.poz.length : n, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.13, parapet: false, ...o.k });
  };
  const teren = (A, B) => Math.max(...[0.1, 0.5, 0.9].map((k) => K.vyskaF(G, A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k)));   // terén mapy u zdi
  const zada = (Q, rady, o = {}) => {                                 // okna zadních stěn (jen nad terénem, ne u sousedů)
    for (const e of K.hrany(G, Q)) { if (e.L < 2.2 || e.n[1] < 0.5) continue; const z = teren(e.A, e.B) + 0.7; okn(e.A, e.B, rady.filter(([a]) => a > z), { roz: 2.7, k: { ram: null }, ...o }); }
  };
  const plast = (prof, s0, s1, barva) => {                            // střecha podle profilu [[t, h], …], s0/s1 číslo nebo funkce t
    const f = (q, t) => (typeof q === 'function' ? q(t) : q), hs = prof.map((p) => p[1]);
    const aw = [1, G.P(0, 0, Math.max(...hs))[1], G.P(0, 0, Math.min(...hs))[1], 0];
    for (let i = 0; i + 1 < prof.length; i++) { const [a, ha] = prof[i], [b, hb] = prof[i + 1]; K.quad('R', G, [f(s0, a), a, ha], [f(s1, a), a, ha], [f(s1, b), b, hb], [f(s0, b), b, hb], barva, aw); }
  };
  const bok = (s, prof, h0, barva) => {                               // štítová zeď v rovině s = konst. pod profilem střechy
    for (let i = 0; i + 1 < prof.length; i++) { const [a, ha] = prof[i], [b, hb] = prof[i + 1]; K.quad('X', G, [s, a, h0], [s, b, h0], [s, b, hb - 0.08], [s, a, ha - 0.08], barva); }
  };
  const pult = (a, b, t, h0, h1, t2, h2, zed, str, n, r = [0.35, 0.3]) => {   // nízký vikýř s pultovou stříškou stoupající k hřebeni
    K.quad('X', G, [a, t, h0], [b, t, h0], [b, t, h1], [a, t, h1], zed);
    for (const s of [a, b]) K.tri('X', G, [s, t, h0], [s, t, h1], [s, t2, h2], K.sv(zed, 0.9));
    K.quad('R', G, [a - 0.12, t - 0.25, h1 - 0.04], [b + 0.12, t - 0.25, h1 - 0.04], [b + 0.12, t2, h2 + 0.05], [a - 0.12, t2, h2 + 0.05], str);
    K.quad('X', G, [a - 0.12, t - 0.25, h1 - 0.2], [b + 0.12, t - 0.25, h1 - 0.2], [b + 0.12, t - 0.25, h1 - 0.04], [a - 0.12, t - 0.25, h1 - 0.04], K.sv(str, 0.85));
    okn([a, t], [b, t], [[h0 + r[0], h1 - r[1]]], { n, k: { sirka: 0.7, ramS: 0.1 } });
  };
  const balk = (u0, u1, h, hl, zab, desk = BILA) => {                 // balkon s tyčovým zábradlím
    K.box(G, u0, u1, -hl, 0, h - 0.22, h, desk, { dno: true });
    for (const [a, b, c, d] of [[u0, u1, -hl, -hl + 0.05], [u0, u0 + 0.05, -hl, 0], [u1 - 0.05, u1, -hl, 0]]) { K.box(G, a, b, c, d, h + 0.92, h + 1.0, zab); K.box(G, a, b, c, d, h + 0.12, h + 0.18, zab); }
    for (let u = u0 + 0.15; u < u1; u += 0.32) K.box(G, u, u + 0.05, -hl, -hl + 0.05, h, h + 0.95, zab);
  };
  const komin = (s, t, h0, h1, a = 0.5, b = 0.35) => { K.box(G, s - a, s + a, t - b, t + b, h0, h1, '#bdb0a0', { top: '#4e4a45' }); K.box(G, s - a - 0.08, s + a + 0.08, t - b - 0.08, t + b + 0.08, h1 - 0.25, h1 - 0.1, '#8f867a'); };
  const ZED = '#e5b096', STIT = '#e8c3a2', BILA = '#f0dccb', SOKL = '#a8988b', SKLO = '#3b4552', PLECH = '#b1b8bf', ZAB = '#8d9296';
  const E = 24.2, D = 16.4;
  const P = K.ccw([[0, 0], [L, 0], [L, D], [0, D]]);
  K.hranol(G, P, DNO, 3.2, SOKL, { vicko: false }); K.hranol(G, P, 3.2, E, ZED, { vicko: PLECH });
  const PR = [[-0.35, 24.0], [0.8, 25.1], [2.0, 26.2], [3.6, 27.4], [5.2, 28.15], [7.0, 28.5], [9.5, 28.2], [13.0, 27.9], [D + 0.25, 27.3]];
  plast(PR, -0.15, L, PLECH); bok(0, PR.map(([t, h]) => [Math.min(D, Math.max(0, t)), h]), E, STIT); bok(L, PR, E, STIT);
  K.quad('X', G, [-0.03, 0, DNO], [-0.03, D, DNO], [-0.03, D, E], [-0.03, 0, E], STIT);
  K.box(G, 0, L, D - 0.1, D, E, 27.3, STIT);
  for (const s of [1.95, 5.64, 9.33]) pult(s - 1.3, s + 1.3, 1.0, 24.9, 26.8, 5.4, 28.2, BILA, PLECH, 3);
  K.rimsa(G, [[0, 0], [L, 0], [L, 0.6], [0, 0.6]], E - 0.5, 0.45, 0.4, BILA);
  const KR = [1.35, 2.75, 8.55, 9.95], ST = [5.1, 6.2], RADY = [[4.6, 6.6], [8.8, 10.9], [13.0, 15.0], [17.0, 18.8], [20.9, 22.6]];
  okn(A, B, RADY, { poz: KR, k: { sirka: 0.85, parapet: true } });
  okn(A, B, [[4.6, 6.3], [8.8, 10.6], [13.0, 14.7], [17.0, 18.5]], { poz: ST, k: { sirka: 0.75, oblouk: 'pul' } }); okn(A, B, [[20.9, 22.6]], { poz: ST, k: { sirka: 0.75 } });
  for (const h of [11.2, 15.3]) for (const u of [2.05, 9.25]) K.profil(G, [u - 1.35, 0], [u + 1.35, 0], [[0, h], [2.7, h], [2.7, h + 0.15], [1.35, h + 0.75], [0, h + 0.15]], 0.25, BILA);
  for (const h of [7.9, 12.2, 16.3, 19.9]) K.box(G, 0, L, -0.16, 0, h, h + 0.25, BILA);
  K.pasy(G, A, B, 3.4, 7.8, 0.5, K.sv(ZED, 0.9));
  balk(3.6, 7.7, 20.4, 0.95, ZAB); balk(3.9, 7.4, 8.3, 0.9, ZAB);
  zada(P, RADY.map(([a, b]) => [a, b - 0.2]));
  komin(3.0, 9.4, 27.8, 29.6);
}
