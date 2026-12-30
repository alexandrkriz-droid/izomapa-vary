// Sadová 844: nižší dům mezi vysokými sousedy 813 a 608. Šedozelená novorenesanční fasáda se světle žlutými plochami, 3 široké
// osy, silná konzolová římsa, v tmavé sedlové střeše dva velké žluté štítové vikýře a mezi nimi malý. Podle fotek z Commons
// (001, 039), orta a laseru (okap ~400, hřeben 403,4 m n. m.). Zadní strana a zadní vikýř jsou odhad.
// Rámec G: s podél Sadové od horního (JZ) rohu dolů k SV, t dovnitř bloku (SZ), h = m n. m. − 380 přímo podle laseru;
// posun VZ srovná dům s úrovní ulice v mapě (mapa má svah strmější než skutečnost).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const VZ = -0.3, G = K.ramec(1151.43 - OX, 1357.33 - OY, VZ, Math.atan2(10.49, 7.73)), L = 13.03, A = [0, 0], B = [L, 0];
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
  const ZED = '#dfdbb4', CLAN = '#a9b3a3', BILA = '#eceee2', SOKL = '#9aa094', SKLO = '#3b4552', STR = '#464d56', ZAB = '#2f3336';
  const E = 19.8, D = 13.3;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.4);
  K.hranol(G, P, DNO, 3.2, SOKL, { vicko: false }); K.hranol(G, P, 3.2, E, ZED, { vicko: STR });
  const PR = [[-0.45, 19.65], [7.0, 23.4], [D + 0.3, 19.65]];
  plast(PR, 0, L, STR); bok(0, PR, E, ZED); bok(L, PR, E, ZED);
  // dva velké štítové vikýře, malý mezi nimi, zadní vikýř do dvora
  const stv = (s, sir, t, h1, v, t2) => {
    K.box(G, s - sir / 2, s + sir / 2, t, t + 1.4, E, h1, ZED); K.profil(G, [s - sir / 2, t], [s + sir / 2, t], [[0, h1], [sir, h1], [sir / 2, h1 + v]], 0.12, ZED, { od: -0.12 });
    for (const k of [-1, 1]) { K.quad('R', G, [s + k * (sir / 2 + 0.2), t - 0.25, h1 - 0.12], [s, t - 0.25, h1 + v + 0.08], [s, t2, h1 + v + 0.08], [s + k * (sir / 2 + 0.2), t + (h1 - E) * 1.95, h1 - 0.12], STR); }
  };
  for (const s of [3.3, 9.7]) { stv(s, 3.0, 0.3, 21.9, 1.35, 6.8); okn([s - 1.5, 0.3], [s + 1.5, 0.3], [[20.4, 21.9]], { n: 2, k: { sirka: 0.75 } }); }
  stv(6.5, 1.3, 0.6, 21.2, 0.6, 5.0); okn([5.85, 0.6], [7.15, 0.6], [[20.3, 21.1]], { n: 1, k: { sirka: 0.6, ramS: 0.1 } });
  K.box(G, 4.4, 7.2, D - 1.6, D - 0.2, E, 21.7, ZED); okn([7.2, D - 0.2], [4.4, D - 0.2], [[20.2, 21.4]], { n: 2, k: { sirka: 0.7, ram: null } });
  for (const k of [-1, 1]) K.quad('R', G, [5.8 + k * 1.6, D, 21.6], [5.8, D, 22.7], [5.8, 7.6, 22.7], [5.8 + k * 1.6, 9.6, 21.6], STR);
  K.tri('X', G, [4.4, D - 0.2, 21.65], [7.2, D - 0.2, 21.65], [5.8, D - 0.2, 22.65], ZED);
  // římsa s konzolkami, členění průčelí
  const F0 = [[0, 0], [L, 0], [L, 0.6], [0, 0.6]];
  K.rimsa(G, F0, E - 0.45, 0.45, 0.55, CLAN); K.box(G, 0, L, -0.08, 0, 18.55, 19.35, CLAN);
  for (let u = 0.4; u < L; u += 0.75) K.box(G, u - 0.12, u + 0.12, -0.4, 0, 18.95, 19.35, BILA);
  K.pilastry(G, A, B, [0.3, 4.55, 8.5, L - 0.3], 0.55, 0.14, 3.2, 18.6, CLAN);
  for (const h of [7.1, 11.3, 15.4]) K.box(G, 0, L, -0.2, 0, h, h + 0.35, CLAN);
  const RADY = [[4.0, 6.2], [8.1, 10.3], [12.3, 14.4], [16.4, 18.2]];
  okn(A, B, RADY, { poz: [1.75, 3.15, 6.52, 9.9, 11.3], k: { sirka: 1.05, pricle: BILA, ramS: 0.16 } });
  for (const u of [2.45, 10.6]) K.profil(G, [u - 1.5, 0], [u + 1.5, 0], [[0, 14.75], [3, 14.75], [2.2, 15.15], [1.5, 15.28], [0.8, 15.15]], 0.25, CLAN);
  balk(5.2, 7.85, 12.0, 0.9, ZAB, CLAN); balk(1.0, 3.9, 7.8, 0.9, ZAB, CLAN); balk(9.1, 12.1, 7.8, 0.9, ZAB, CLAN);
  zada(P, RADY.map(([a, b]) => [a, b - 0.2]));
  komin(6.4, 7.6, 23.0, 24.6);
}
