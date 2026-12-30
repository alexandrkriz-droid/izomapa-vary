// Sadová 785: vyšší dům lázeňského hotelu (dvojdům s 783 se stejnou fasádou). Světle krémové průčelí s bílými pilastry, po
// stranách sloupce balkonů v každém patře, bez mansardy; mírná antracitová střecha s řadou nízkých vikýřů, k 819 hladká
// béžová štítová zeď. Před domem přízemní pavilon s tmavou střechou. Podle fotek z Commons (082, 066), orta a laseru
// (okap ~409, hřeben 412,5 m n. m.). Zadní strana odhad.
// Rámec G: s podél Sadové od horního (JZ) rohu dolů k SV, t dovnitř bloku (SZ), h = m n. m. − 380 přímo podle laseru;
// posun VZ srovná dům s úrovní ulice v mapě (mapa má svah strmější než skutečnost).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const VZ = 6.3, G = K.ramec(1117.25 - OX, 1310.61 - OY, VZ, Math.atan2(12.32, 9.12)), L = 15.33, A = [0, 0], B = [L, 0];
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
  const ZED = '#efe5c4', STIT = '#ddcfb0', BILA = '#f5f1e4', SOKL = '#b6ad9c', SKLO = '#3b4552', STR = '#454c55', ZAB = '#2f3336';
  const E = 29.0, D = 14.5;
  const P = K.ccw(K.doRamu(G, M.budovy[0].p));
  K.hranol(G, P, DNO, 5.0, SOKL, { vicko: false }); K.hranol(G, P, 5.0, E, ZED, { vicko: STR });
  const PR = [[-0.4, 28.85], [2.6, 30.7], [7.4, 32.5], [11.5, 31.0], [D + 0.3, 29.0]];
  plast(PR, 0, L, STR); bok(0, PR, E, STIT); bok(L, PR, E, STIT);
  K.quad('X', G, [L + 0.03, 0, 20], [L + 0.03, D, 20], [L + 0.03, D, E], [L + 0.03, 0, E], STIT);
  for (const s of [1.9, 4.8, 7.67, 10.5, 13.4]) pult(s - 0.8, s + 0.8, 1.3, 29.9, 31.15, 4.9, 31.6, BILA, STR, 1, [0.2, 0.2]);
  K.rimsa(G, [[0, 0], [L, 0], [L, 0.6], [0, 0.6]], E - 0.5, 0.45, 0.5, BILA);
  const RADY = [[10.7, 12.8], [14.7, 16.7], [18.5, 20.5], [22.2, 24.1], [25.8, 27.5]];
  okn(A, B, RADY, { poz: [1.7, 3.3, 6.2, 9.1, 12.0, 13.6], k: { parapet: true, pricle: BILA } });
  K.pilastry(G, A, B, [0.3, 4.9, 7.67, 10.4, L - 0.3], 0.5, 0.14, 10.4, 28.3, BILA); for (const h of [13.6, 21.2]) K.box(G, 0, L, -0.16, 0, h, h + 0.25, BILA);
  for (const h of [14.3, 18.1, 21.8, 25.4]) { balk(0.8, 4.2, h, 1.15, ZAB); balk(11.1, 14.5, h, 1.15, ZAB); }
  K.box(G, 0.6, L, -3.8, 0, DNO, 9.9, BILA, { top: '#51575e' }); K.box(G, 0.4, L + 0.05, -4.0, 0, 9.6, 9.95, '#e2ddd0', { top: '#51575e' });
  okn([0.6, -3.8], [L, -3.8], [[6.2, 8.8]], { n: 6, k: { sirka: 1.6, ram: '#dfe3e2', sviti: 0.8 } });
  zada(P, RADY.map(([a, b]) => [a, b - 0.2]));
  komin(4.0, 8.4, 31.8, 33.6); komin(11.4, 8.4, 31.8, 33.6);
}
