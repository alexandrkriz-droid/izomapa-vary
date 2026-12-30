// Sadová 608: krémový dům mezi nižším 844 a dvojdomem 875/819. Osy 2 + 1 + 2, nad 1. patrem trojúhelné frontony, nahoře ustoupené
// patro se třemi štítky a dlouhým balkonem se zeleným zábradlím, nízká šedá střecha. Podle fotek z Commons (001 dnešní barva,
// 011, 039, 082), orta a laseru (okap ~406, hřeben 408,1 m n. m.). Zadní strana je odhad; podle laseru a orta je dům asi o 3,5 m
// hlubší než v datech.
// Rámec G: s podél Sadové od horního (JZ) rohu dolů k SV, t dovnitř bloku (SZ), h = m n. m. − 380 přímo podle laseru;
// posun VZ srovná dům s úrovní ulice v mapě (mapa má svah strmější než skutečnost).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const VZ = 1.6, G = K.ramec(1145.41 - OX, 1348.85 - OY, VZ, Math.atan2(8.39, 5.96)), L = 10.29, A = [0, 0], B = [L, 0];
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
  const balk = (u0, u1, h, hl, zab, desk = BILA) => {                 // balkon s tyčovým zábradlím
    K.box(G, u0, u1, -hl, 0, h - 0.22, h, desk, { dno: true });
    for (const [a, b, c, d] of [[u0, u1, -hl, -hl + 0.05], [u0, u0 + 0.05, -hl, 0], [u1 - 0.05, u1, -hl, 0]]) { K.box(G, a, b, c, d, h + 0.92, h + 1.0, zab); K.box(G, a, b, c, d, h + 0.12, h + 0.18, zab); }
    for (let u = u0 + 0.15; u < u1; u += 0.32) K.box(G, u, u + 0.05, -hl, -hl + 0.05, h, h + 0.95, zab);
  };
  const komin = (s, t, h0, h1, a = 0.5, b = 0.35) => { K.box(G, s - a, s + a, t - b, t + b, h0, h1, '#bdb0a0', { top: '#4e4a45' }); K.box(G, s - a - 0.08, s + a + 0.08, t - b - 0.08, t + b + 0.08, h1 - 0.25, h1 - 0.1, '#8f867a'); };
  const ZED = '#e9dfcc', BILA = '#f3eee2', STIT = '#c9c5bc', SOKL = '#a9a297', SKLO = '#3b4552', STR = '#6d7070', ZEL = '#4f8a72';
  const E = 21.9, E2 = 25.9, D = 17.6;
  const P0 = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.4), P = K.ccw(P0.map(([s, t]) => [s, t > 7 ? D : t]));
  K.hranol(G, P, DNO, 3.0, SOKL, { vicko: false }); K.hranol(G, P, 3.0, E2, ZED, { vicko: STR });
  const PR = [[0.1, 26.0], [9.0, 28.0], [D + 0.25, 25.95]];
  plast(PR, 0, L, STR); bok(0.02, PR, E2 - 0.1, STIT); bok(L - 0.02, PR, E2 - 0.1, STIT);
  K.quad('X', G, [L + 0.03, 0, 17], [L + 0.03, D, 17], [L + 0.03, D, E2], [L + 0.03, 0, E2], STIT);
  // horní patro: tři štítky, široká okna, dlouhý balkon se zeleným zábradlím
  K.profil(G, A, B, [[0, E2 - 0.4], [L, E2 - 0.4], [L, 26.5], [8.55, 27.7], [6.85, 26.5], [5.15, 27.7], [3.45, 26.5], [1.75, 27.7], [0, 26.5]], 0.3, BILA, { od: -0.2 });
  okn(A, B, [[22.6, 25.1]], { poz: [1.75, 5.15, 8.55], k: { sirka: 1.9, pricle: BILA } });
  K.rimsa(G, [[0, 0], [L, 0], [L, 0.6], [0, 0.6]], E - 0.45, 0.45, 0.3, BILA);
  balk(0.1, L - 0.1, 22.2, 1.15, ZEL); for (let u = 0.5; u < L; u += 1.55) K.box(G, u - 0.1, u + 0.1, -0.9, 0, 21.5, 22.0, BILA);
  const OSY = [1.15, 2.55, 5.15, 7.75, 9.15], RADY = [[7.4, 9.5], [11.4, 13.4], [15.1, 17.0], [18.7, 20.5]];
  okn(A, B, RADY, { poz: OSY, k: { parapet: true, pricle: BILA } }); okn(A, B, [[3.6, 5.7]], { poz: [1.15, 2.55, 7.75, 9.15] });
  K.dvere(G, A, B, 5.15, 1.4, 5.6, { h0: 3.0, barva: '#5a4436', ram: BILA, ramS: 0.2 });
  for (const u of [1.85, 8.45]) K.profil(G, [u - 1.5, 0], [u + 1.5, 0], [[0, 9.9], [3, 9.9], [3, 10.05], [1.5, 10.75], [0, 10.05]], 0.28, BILA);
  for (const h of [6.4, 10.75, 14.3]) K.box(G, 0, L, -0.14, 0, h, h + 0.22, BILA);
  K.pasy(G, A, B, 3.2, 21.3, 0.55, K.sv(ZED, 0.94), { od: 0.02 }); balk(0.4, L - 0.4, 7.0, 1.0, ZEL);
  // přístřešek s hnědou stříškou před vstupem
  K.box(G, 1.4, 8.9, -3.4, -0.9, 5.5, 5.75, '#80695a', { dno: true, top: '#8b7264' }); for (const s of [1.6, 5.15, 8.7]) K.box(G, s - 0.08, s + 0.08, -3.3, -3.14, DNO, 5.5, '#6a5a4e');
  zada(P, [[3.8, 5.6], ...RADY, [22.8, 24.6]]);
  komin(5.0, 9.6, 27.6, 29.6, 0.8); K.box(G, 6.4, 7.6, 11.2, 12.2, 27.2, 27.75, '#aeb6bb'); K.box(G, 2.4, 3.6, 11.2, 12.2, 27.2, 27.75, '#aeb6bb');
}
