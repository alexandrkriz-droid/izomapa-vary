// Sadová 875: světle žlutý dům, dvojice se sousedním 819. Hlavním znakem jsou balkony: v 1. a 2. patře dlouhé se zděnými pilířky,
// výš střední a nahoře dlouhý přes celé průčelí, za ním ustoupené podkroví. Mírná antracitová střecha má hřeben blízko ulice
// a klesá do dvora (laser 409,2 -> 407,9 m n. m.). Podle fotek z Commons (011, 082), orta a laseru. Zadní strana odhad.
// Rámec G: s podél Sadové od horního (JZ) rohu dolů k SV, t dovnitř bloku (SZ), h = m n. m. − 380 přímo podle laseru;
// posun VZ srovná dům s úrovní ulice v mapě (mapa má svah strmější než skutečnost).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const VZ = 4.2, G = K.ramec(1136.6 - OX, 1336.57 - OY, VZ, Math.atan2(12.28, 8.81)), L = 15.11, A = [0, 0], B = [L, 0];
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
  const okst = (s, t, h, dt, dh) => K.quad('X', G, [s - 0.4, t, h], [s + 0.4, t, h], [s + 0.4, t + dt, h + dh], [s - 0.4, t + dt, h + dh], '#93a3b0', [0, 1, 0, 0]);   // střešní okno
  const ZED = '#eee0b6', BILA = '#f4efe0', SOKL = '#b6ad9c', SKLO = '#3b4552', STR = '#454c55', ZAB = '#2f3336';
  const E = 24.4, D = 14.62;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.4);
  K.hranol(G, P, DNO, 3.0, SOKL, { vicko: false }); K.hranol(G, P, 3.0, E, ZED, { vicko: STR });
  // ustoupené podkroví a mírná střecha
  const T = 1.3, PR = [[T - 0.35, 27.75], [4.6, 29.2], [D + 0.25, 27.85]];
  K.box(G, 0, L, T, D, E, 27.8, ZED, { top: STR }); plast(PR, 0, L, STR); bok(0, PR, 27.7, ZED); bok(L, PR, 27.7, ZED);
  okn([0, T], [L, T], [[24.9, 26.9]], { n: 6, k: { sirka: 1.1 } });
  for (const s of [2.0, 5.0, 8.0, 11.0, 13.6]) pult(s - 0.6, s + 0.6, T + 0.5, 27.9, 28.9, 4.4, 29.2, BILA, STR, 1, [0.15, 0.15]);
  for (const s of [3.2, 7.6, 11.8]) okst(s, 6.4, 29.05, 0.9, -0.12);
  K.rimsa(G, [[0, 0], [L, 0], [L, 0.6], [0, 0.6]], E - 0.5, 0.5, 0.5, BILA);
  const OSY = [1.5, 3.9, 6.35, 8.75, 11.2, 13.6], RADY = [[4.5, 6.6], [8.8, 11.0], [13.0, 15.1], [17.1, 19.2], [21.1, 23.0]];
  okn(A, B, RADY, { poz: OSY, k: { parapet: true, pricle: BILA } });
  for (const h of [7.6, 11.8, 20.0]) K.box(G, 0, L, -0.16, 0, h, h + 0.25, BILA);
  K.pilastry(G, A, B, [0.3, 5.1, 10.0, L - 0.3], 0.5, 0.12, 8.0, 23.8, BILA);
  for (const h of [8.4, 12.5]) { balk(0.4, L - 0.4, h, 1.2, ZAB); for (const u of [0.55, 2.7, 5.1, 7.55, 10.0, 12.4, L - 0.55]) K.box(G, u - 0.17, u + 0.17, -1.25, -0.9, h, h + 1.1, BILA); }
  balk(4.0, 11.1, 16.6, 1.1, ZAB); balk(0.4, L - 0.4, E + 0.02, 0.9, ZAB);
  // terasa s kuželkovou balustrádou před domem
  const TR = Math.max(3.6, K.vyskaF(G, L / 2, -2) + 1.2);
  K.box(G, 3.0, L - 0.6, -3.2, 0, DNO, TR, '#cfc8ba', { top: '#dad5ca' }); K.balustrada(G, [3.0, -3.1], [L - 0.6, -3.1], TR, 0.95, BILA, { krok: 0.5 });
  zada(P, RADY.map(([a, b]) => [a, b - 0.2]));
  komin(4.2, 7.4, 28.6, 30.4); komin(11.6, 9.6, 28.3, 30.0);
}
