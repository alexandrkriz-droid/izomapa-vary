// Sadová 876: nejnižší dům řady na JZ straně ulice, konec trojice 876 + 815 + 813 se společnou světle šedou plechovou střechou.
// Žlutá fasáda se 6 osami a balkony, vypouklá střecha se 3 širokými vikýři k ulici, k Zahradní 616 vysoká holá štítová zeď
// s obloukovým vrškem. Podle fotek z Commons (065, 112), orta a laseru (okap ~404, hřeben 408,3 m n. m.). Zadní strana odhad.
// Rámec G: s podél Sadové od horního (JZ) rohu dolů k SV, t dovnitř bloku (SZ), h = m n. m. − 380 přímo podle laseru;
// posun VZ srovná dům s úrovní ulice v mapě (mapa má svah strmější než skutečnost).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const VZ = -2.8, G = K.ramec(1173.43 - OX, 1386.64 - OY, VZ, Math.atan2(9.59, 7.31)), L = 12.06, A = [0, 0], B = [L, 0];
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
  const ZED = '#ecd9a4', STIT = '#e6cf98', BILA = '#f4efe2', SOKL = '#b3aa9b', SKLO = '#3b4552', PLECH = '#aeb5bc', ZAB = '#8d9296';
  const E = 23.9, D = 13.37;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);       // vzadu u Zahradní 616 seříznutý roh
  const s1 = (t) => (t < 7.1 ? L + 0.15 : t < 10.8 ? L + 0.15 - (t - 7.1) * 0.7 : 9.5);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false }); K.hranol(G, P, 0.4, E, ZED, { vicko: PLECH });
  // vypouklá plechová střecha
  const PR = [[-0.35, 23.75], [0.8, 24.9], [2.0, 26.0], [3.6, 27.1], [5.2, 27.9], [6.7, 28.35], [8.4, 28.1], [10.1, 27.4], [11.5, 26.4], [12.6, 25.1], [D + 0.3, 23.75]];
  plast(PR, 0, s1, PLECH);
  for (const [k, c] of [[0, STIT], [1, STIT]]) for (let i = 0; i + 1 < PR.length; i++) {
    const [a, ha] = PR[i], [b, hb] = PR[i + 1], f = k ? (t) => s1(t) - 0.15 : () => 0;
    K.quad('X', G, [f(a), Math.max(0, a), E], [f(b), Math.min(D, b), E], [f(b), Math.min(D, b), hb - 0.08], [f(a), Math.max(0, a), ha - 0.08], c);
  }
  for (const s of [2.2, 6.03, 9.86]) pult(s - 1.35, s + 1.35, 1.0, 24.7, 26.5, 5.4, 28.0, BILA, PLECH, 3);
  K.rimsa(G, [[0, 0], [L, 0], [L, 0.6], [0, 0.6]], E - 0.5, 0.45, 0.35, BILA);
  // průčelí: vyšší parter, 5 pater, 6 os
  const OSY = [1.15, 3.1, 5.05, 7.0, 8.95, 10.9];
  okn(A, B, [[4.9, 6.9], [8.9, 10.9], [12.8, 14.8], [16.7, 18.6], [20.6, 22.3]], { poz: OSY, k: { parapet: true, pricle: BILA } });
  okn(A, B, [[0.8, 3.2]], { n: 5, k: { sirka: 1.3, sviti: 0.7 } });
  K.box(G, 0, L, -0.18, 0, 4.0, 4.3, BILA); K.box(G, 0, L, -0.1, 0, 8.0, 8.2, BILA); K.box(G, 0, L, -0.14, 0, 15.7, 16.0, BILA);
  balk(0.3, L - 0.3, 16.3, 1.0, ZAB); balk(4.0, 8.05, 20.3, 0.9, ZAB); balk(4.0, 8.05, 8.6, 0.9, ZAB);
  zada(P, [[4.9, 6.7], [8.9, 10.7], [12.8, 14.6], [16.7, 18.4], [20.6, 22.2]]);
  komin(9.0, 8.4, 27.4, 29.4);
}
