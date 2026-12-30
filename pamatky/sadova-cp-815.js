// Sadová 815: prostřední dům trojice 876 + 815 + 813 se společnou světle šedou plechovou střechou. Broskvová fasáda, uprostřed
// balkony nad sebou, v nejvyšším patře balkon přes celou šířku, před vstupem bílý portikus. Podle fotek z Commons (065, 112, 039),
// orta a laseru (hřeben 408,8 m n. m.). Zadní strana je odhad; podle laseru a orta je dům vzadu u 813 asi o 3 m hlubší než v datech.
// Rámec G: s podél Sadové od horního (JZ) rohu dolů k SV, t dovnitř bloku (SZ), h = m n. m. − 380 přímo podle laseru;
// posun VZ srovná dům s úrovní ulice v mapě (mapa má svah strmější než skutečnost).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const VZ = -2.8, G = K.ramec(1165.95 - OX, 1376.83 - OY, VZ, Math.atan2(9.81, 7.48)), L = 12.34, A = [0, 0], B = [L, 0];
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
  const ZED = '#ecc6a4', BILA = '#f4ece0', SOKL = '#b3a596', SKLO = '#3b4552', PLECH = '#b1b8bf', ZAB = '#8d9296';
  const E = 24.3, D = 13.38, DP = 16.6, SP = 4.2;                      // DP = zadní rozšíření v části s 0..SP
  const P = K.ccw([[0, 0], [L, 0], [L, D], [SP, D], [SP, DP], [0, DP]]);
  K.hranol(G, P, DNO, 1.6, SOKL, { vicko: false }); K.hranol(G, P, 1.6, E, ZED, { vicko: PLECH });
  const PR = [[-0.35, 24.1], [0.8, 25.2], [2.0, 26.3], [3.6, 27.5], [5.2, 28.35], [6.8, 28.8], [9.0, 28.3], [11.0, 27.6], [D + 0.25, 26.7]];
  const PZ = [...PR.slice(0, -1), [13.4, 27.5], [DP + 0.25, 27.1]];
  plast(PR, SP, L, PLECH); plast(PZ, 0, SP, PLECH); bok(0, PZ, E, ZED); bok(L, PR, E, ZED); bok(SP, PZ, E, ZED);
  K.box(G, SP, L, D - 0.1, D, E, 26.75, ZED); K.box(G, 0, SP, DP - 0.1, DP, E, 27.1, ZED);
  for (const s of [2.2, 6.17, 10.1]) pult(s - 1.35, s + 1.35, 1.0, 25.0, 26.9, 5.4, 28.4, BILA, PLECH, 3);
  K.rimsa(G, [[0, 0], [L, 0], [L, 0.6], [0, 0.6]], E - 0.5, 0.45, 0.35, BILA);
  const RADY = [[5.1, 7.1], [9.1, 11.1], [13.1, 15.0], [17.0, 18.9], [20.9, 22.6]];
  okn(A, B, RADY, { poz: [1.3, 2.7, 5.2, 6.2, 7.2, 9.7, 11.1], k: { sirka: 0.85, parapet: true } });
  okn(A, B, [[2.0, 3.7]], { poz: [1.8, 3.6, 8.8, 10.6], k: { sirka: 1.2, sviti: 0.7 } });
  K.box(G, 0, L, -0.15, 0, 4.2, 4.45, BILA); K.box(G, 0, L, -0.12, 0, 19.9, 20.1, BILA);
  for (const h of [8.8, 12.8, 16.7]) balk(4.2, 8.2, h, 1.1, ZAB);
  balk(0.3, L - 0.3, 20.6, 1.0, ZAB);
  // předsazený portikus se sloupy nad schody
  K.box(G, 3.6, 8.8, -2.2, 0, DNO, 1.2, SOKL); K.box(G, 3.6, 8.8, -2.2, 0, 4.1, 4.6, BILA, { dno: true });
  for (const s of [3.9, 5.4, 7.0, 8.5]) K.valec(G, s, -1.95, 0.16, 1.2, 4.1, 8, BILA);
  K.dvere(G, A, B, 6.2, 1.8, 3.6, { h0: 1.2, barva: '#54423a', ram: BILA, ramS: 0.15 });
  zada(P, RADY.map(([a, b]) => [a, b - 0.2]));
  K.box(G, 5.6, 7.4, 9.6, 11.6, 27.2, 28.9, '#a7adb3'); komin(2.4, 9.6, 27.9, 29.8);
}
