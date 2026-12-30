// Sadová 819: krémový dům, dvojice se sousedním 875. Silná konzolová římsa, strmá tmavá mansarda se světlými vikýři a řadou
// střešních oken, po stranách průčelí balkony nad sebou, v přízemí předsazená bílá prosklená kavárna. Vzadu křídlo do dvora.
// Podle fotek z Commons (082), orta a laseru (hřeben 409,8 m n. m., střecha kavárny 390 m n. m.). Zadní strana odhad.
// Rámec G: s podél Sadové od horního (JZ) rohu dolů k SV, t dovnitř bloku (SZ), h = m n. m. − 380 přímo podle laseru;
// posun VZ srovná dům s úrovní ulice v mapě (mapa má svah strmější než skutečnost).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const VZ = 4.2, G = K.ramec(1126.37 - OX, 1322.93 - OY, VZ, Math.atan2(13.64, 10.23)), L = 17.05, A = [0, 0], B = [L, 0];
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
  const okst = (s, t, h, dt, dh) => K.quad('X', G, [s - 0.4, t, h], [s + 0.4, t, h], [s + 0.4, t + dt, h + dh], [s - 0.4, t + dt, h + dh], '#93a3b0', [0, 1, 0, 0]);   // střešní okno
  const ZED = '#eee1bb', BILA = '#f4f0e2', SOKL = '#b6ad9c', SKLO = '#3b4552', STR = '#434a53', ZAB = '#2f3336';
  const E = 24.3, D = 14.46;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.35);
  K.hranol(G, P, DNO, 4.4, SOKL, { vicko: false }); K.hranol(G, P, 4.4, E, ZED, { vicko: STR });
  // mansarda k ulici, mírný hřeben, zadní okap výš; nad zadním křídlem samostatné sedlo
  const PR = [[-0.3, E], [1.7, 28.1], [7.0, 29.8], [D - 0.3, 28.0], [D + 0.1, 27.6]];
  plast(PR, 0, L, STR); bok(0, PR, E, ZED); bok(L, PR, E, ZED); K.box(G, 0, L, D - 0.25, D, E, 27.8, ZED);
  const Z = P.filter(([, t]) => t > D + 0.6), z0 = Math.min(...Z.map((p) => p[0])), z1 = Math.max(...Z.map((p) => p[0])), zt = Math.max(...Z.map((p) => p[1]));
  K.box(G, z0, z1, D - 0.5, zt, E, 26.6, ZED); K.sedlo(G, z0, z1, D - 5, zt, 26.6, 2.0, STR, { osa: 't', valba: [0, 0], presah: 0.25, stit: ZED });
  for (const s of [2.1, 5.3, 8.5, 11.7, 14.9]) {
    K.box(G, s - 0.75, s + 0.75, 0.15, 1.7, E, 26.4, BILA, { top: STR }); K.stit(G, [s - 0.75, 0.15], [s + 0.75, 0.15], 26.4, 0.45, BILA, 'troj', { tl: 0.15, od: 0, rimsa: false });
    for (const k of [-1, 1]) K.quad('R', G, [s + k * 0.9, 0, 26.35], [s, 0, 26.92], [s, 1.45, 26.92], [s + k * 0.9, 1.15, 26.35], STR);
    okn([s - 0.75, 0.15], [s + 0.75, 0.15], [[24.6, 26.2]], { n: 1, k: { sirka: 0.85, ramS: 0.1 } });
  }
  for (const s of [3.7, 6.9, 10.1, 13.3]) okst(s, 1.0, 26.75, 0.5, 0.95);
  const F0 = [[0, 0], [L, 0], [L, 0.6], [0, 0.6]];
  K.rimsa(G, F0, E - 0.5, 0.5, 0.65, BILA); for (let u = 0.4; u < L; u += 0.7) K.box(G, u - 0.12, u + 0.12, -0.45, 0, 23.3, 23.8, BILA);
  const RADY = [[11.0, 13.2], [15.1, 17.2], [19.2, 21.3]], OSY = [1.6, 3.4, 6.2, 8.5, 10.9, 13.7, 15.5];
  okn(A, B, RADY, { poz: OSY, k: { parapet: true, pricle: BILA } }); K.pilastry(G, A, B, [0.3, 4.8, 12.2, L - 0.3], 0.5, 0.14, 10.2, 23.2, BILA);
  for (const h of [14.0, 18.2, 22.2]) K.box(G, 0, L, -0.14, 0, h, h + 0.22, BILA);
  for (const h of [14.8, 18.9]) { balk(0.8, 4.3, h, 1.1, ZAB); balk(12.7, 16.3, h, 1.1, ZAB); }
  // kavárna před domem s obloukovými okny, na střeše zábradlí
  K.box(G, 0.4, L - 0.6, -3.4, 0, DNO, 9.9, BILA, { top: '#51575e' }); K.box(G, 0.2, L - 0.4, -3.6, 0, 9.55, 9.95, '#e2ddd0', { top: '#51575e' });
  okn([0.4, -3.4], [L - 0.6, -3.4], [[6.0, 8.2]], { n: 7, k: { sirka: 1.4, oblouk: 'pul', ram: '#dfe3e2', sviti: 0.8 } });
  balk(0.6, L - 0.8, 10.0, 1.1, ZAB);
  zada(P, [[5.3, 7.2], ...RADY]);
  komin(3.4, 8.2, 29.2, 31.0); komin(12.4, 8.2, 29.2, 31.0);
}
