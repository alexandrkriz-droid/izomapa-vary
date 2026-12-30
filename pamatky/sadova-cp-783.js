// Sadová 783: lázeňský hotel, dvojdům s 785 se stejnou fasádou (o něco nižší hřeben). Světle žluté průčelí s bílými šambránami
// a balkony, vstupní portikus na bílých sloupech; mírná antracitová střecha s řadou nízkých vikýřů a komíny, vzadu dvě malá
// křídla se sedlovými stříškami. Podle fotek z Commons (082), orta a laseru (okap ~408,4, hřeben 411,8 m n. m.). Zadní strana odhad.
// Rámec G: s podél Sadové od horního (JZ) rohu dolů k SV, t dovnitř bloku (SZ), h = m n. m. − 380 přímo podle laseru;
// posun VZ srovná dům s úrovní ulice v mapě (mapa má svah strmější než skutečnost).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const VZ = 6.3, G = K.ramec(1110.54 - OX, 1301.49 - OY, VZ, Math.atan2(9.12, 6.71)), L = 11.32, A = [0, 0], B = [L, 0];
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
  const ZED = '#efe3b8', BILA = '#f5f1e4', SOKL = '#b6ad9c', SKLO = '#3b4552', STR = '#454c55', ZAB = '#2f3336';
  const E = 28.3, D = 14.4;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  const HL = [[0, 0], [L, 0], [L, D], [0, D]];
  K.hranol(G, P, DNO, 6.6, SOKL, { vicko: false }); K.hranol(G, P, 6.6, 25.6, ZED, { vicko: STR }); K.hranol(G, HL, 25.6, E, ZED, { vicko: STR });
  const PR = [[-0.4, 28.15], [2.8, 30.1], [7.2, 31.8], [11.5, 30.2], [D + 0.3, 28.2]];
  plast(PR, 0, L, STR); bok(0, PR, E, ZED); bok(L, PR, E, ZED);
  // křídla do dvora: sedla kolmo k ulici nad skutečným obrysem
  const Z = P.filter(([, t]) => t > D + 0.6), z0 = Math.max(0, Math.min(...Z.map((p) => p[0]))), z1 = Math.max(...Z.map((p) => p[0])), zt = Math.max(...Z.map((p) => p[1]));
  K.sedlo(G, z0, z1, D - 3, zt, 25.6, 1.7, STR, { osa: 't', presah: 0.2, stit: ZED });
  for (const s of [1.5, 4.25, 7.05, 9.8]) pult(s - 0.8, s + 0.8, 1.3, 29.2, 30.45, 4.9, 30.95, BILA, STR, 1, [0.2, 0.2]);
  K.rimsa(G, [[0, 0], [L, 0], [L, 0.6], [0, 0.6]], E - 0.5, 0.45, 0.5, BILA);
  const RADY = [[12.9, 15.0], [17.0, 19.0], [21.0, 22.9], [25.0, 26.8]];
  okn(A, B, RADY, { poz: [1.3, 2.9, 5.66, 8.4, 10.0], k: { parapet: true, pricle: BILA } }); okn(A, B, [[7.9, 10.4]], { n: 4, k: { sirka: 1.3, sviti: 0.7 } });
  K.pilastry(G, A, B, [0.3, 4.2, 7.1, L - 0.3], 0.5, 0.14, 12.0, 27.7, BILA); for (const h of [11.7, 15.9, 24.0]) K.box(G, 0, L, -0.16, 0, h, h + 0.25, BILA);
  for (const h of [16.5, 20.5, 24.5]) balk(0.6, 3.7, h, 1.1, ZAB);
  // vstupní portikus na sloupech s balkonem
  K.box(G, 2.2, 9.2, -2.8, 0, DNO, 7.4, '#cfc8ba'); K.box(G, 2.2, 9.2, -2.8, 0, 11.0, 11.6, BILA, { dno: true });
  for (const s of [2.55, 4.6, 6.8, 8.85]) K.valec(G, s, -2.5, 0.2, 7.4, 11.0, 8, BILA); balk(2.2, 9.2, 11.7, 2.8, ZAB);
  zada(P, [[8.2, 10.0], ...RADY.slice(0, 3)]);
  komin(3.0, 8.0, 31.2, 33.2, 0.7); komin(8.4, 9.4, 30.8, 32.6);
}
