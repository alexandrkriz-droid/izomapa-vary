// Zámecký vrch 379: řadový dům v jižní frontě ulice mezi čp. 971 (Z) a Olympic Palace (618, V). Z mapy (JZ) je vidět střecha a zadní strana.
// Do ulice (SSV) smetanová fasáda s meruňkovými plochami, bílé bosované přízemí s obloukovými otvory a portálem, 3 patra s černými
// kovanými balkony a bílou balustrádou v 1. patře, nad římsou bílý sdružený štít a obloukové vikýře v břidlicové mansardě, za ní
// plochá šedá plechová střecha. Podle fotek z Commons (01 průčelí šikmo, 04 soused), ortofota a laseru DMP 1G (střecha 39,5 m mapy
// = ~20,5 m nad ulicí). Půdorys z dat končí dřív než dnešní stavba: ortofoto ukazuje dozadu až k zadní frontě sousedů ještě nižší
// zadní trakt, je doplněný jako odhad (výška i fasáda). Rámec G: s podél průčelí od V (618) k Z (971), t dovnitř (JJZ), h nad ulicí.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1322.85, 1176.75), ANG = Math.atan2(1182.5 - 1176.75, 1307.85 - 1322.85);
  const Z0 = 25.7, G = K.ramec(O[0], O[1], Z0, ANG), DNO = Math.min(M.b - Z0, -4), L = 16.06;
  const ZED = '#ecd3bb', BILA = '#f1eee6', ZADNI = '#e2d8c6', SKLO = '#46525f', TMA = '#3a2f2a', BRID = '#4b5059', PLECH = '#85898d', PLECH2 = '#797d82', ZAB = '#2e2f32', SOKL = '#b9b1a4';
  const EP = 4.7, E = 17.2, H = 20.5;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.25);
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false }); K.hranol(G, P, 0.5, E, ZADNI, { vicko: false });
  // střecha: mansarda k ulici, za ní plocho
  const Pt = P.filter(([, t]) => t > 3), HR = [[0, 2.6], [L, 2.6]], ps = [...HR, ...Pt.sort((a, b) => b[0] - a[0])];
  K.hranol(G, ps, E, H, ZADNI, { vicko: PLECH, vickoBuf: 'R' }); K.rimsa(G, ps, H - 0.2, 0.25, 0.3, PLECH2);
  K.quad('R', G, [0, -0.1, E], [L, -0.1, E], [L, 2.6, H], [0, 2.6, H], BRID, [1, Z0 + H, Z0 + E, 0]);
  for (const s of [0, L]) K.tri('X', G, [s, 0, E], [s, 2.6, E], [s, 2.6, H], ZADNI);
  // zadní trakt (odhad podle ortofota)
  {
    const S0 = w(1314.2, 1158.8), S1 = w(1303.0, 1163.2), a = G.st(...S0), b = G.st(...S1), HZ = 18.0;
    const q = [[a[0] + 0.05, 11.0], [b[0], 11.0], [b[0], b[1]], [a[0] + 0.05, a[1]]], A = q[3], B = q[2];
    K.hranol(G, q, DNO, HZ, ZADNI, { vicko: PLECH, vickoBuf: 'R' }); K.rimsa(G, q, HZ - 0.3, 0.35, 0.35, BILA, { top: PLECH2 });
    const e = K.hrany(G, q).filter((x) => x.n[1] > 0.7)[0], f = K.hrany(G, q).filter((x) => x.n[0] > 0.7)[0], R = [[1.0, 2.9], [4.9, 6.9], [8.2, 10.1], [11.4, 13.3], [14.5, 16.2]];
    if (e) { K.okna(G, e.A, e.B, { pocet: 5, okraj: 1.0, sirka: 1.1, rady: R, sklo: SKLO, ram: BILA, ramS: 0.14, pricle: BILA }); for (const h of [4.0, 7.4, 10.7, 13.9]) K.box(G.sub(...e.A, Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0])), 0, e.L, -0.08, 0, h, h + 0.15, BILA);
      const U = G.sub(...e.A, Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]));
      for (const h of [4.75, 8.0, 11.2]) { K.box(U, e.L / 2 - 2.4, e.L / 2 + 2.4, -1.2, 0, h - 0.18, h, BILA); K.box(U, e.L / 2 - 2.4, e.L / 2 + 2.4, -1.2, -1.14, h, h + 1.0, ZAB); } }
    if (f && f.L > 2) K.okna(G, f.A, f.B, { pocet: 2, okraj: 1.0, sirka: 0.95, rady: R, sklo: SKLO, ram: BILA, ramS: 0.12 });
    K.stromyPryc(G, (a[0] + b[0]) / 2, 14.5, 6.5);
  }
  // okna v odkryté části zadní stěny vedle traktu
  for (const e of K.hrany(G, P)) if (e.n[1] > 0.7 && e.L > 5) K.okna(G, e.A, e.B, { pozice: [1.6], pocet: 1, sirka: 1.0, rady: [[4.9, 6.9], [8.2, 10.1], [11.4, 13.3], [15.0, 16.9]], sklo: SKLO, ram: BILA, ramS: 0.12, pricle: BILA });
  for (const [s, t] of [[1.0, 7.5], [L - 1.2, 5.0], [L - 1.2, 9.0], [7.8, 9.6]]) K.box(G, s - 0.35, s + 0.35, t - 0.5, t + 0.5, H - 0.1, H + 1.1, '#cfc6b8', { top: '#6b665f' });
  K.box(G, 4.2, 5.2, 7.0, 8.0, H, H + 0.25, '#9fb0ba');

  // ===== průčelí do ulice (na fotce zleva doprava = s 0 → L)
  const A = [0, 0], B = [L, 0], OSY = [1.5, 3.5, 6.2, 8.9, 11.8, 14.4], R = [[5.6, 7.9], [9.7, 11.7], [13.4, 15.4]];
  K.box(G, 0.02, L - 0.02, -0.06, 0, 0.5, EP, BILA); K.box(G, 0.02, L - 0.02, -0.05, 0, EP, E - 0.6, ZED);
  K.pasy(G, [0, -0.05], [L, -0.05], 0.6, EP - 0.4, 0.5, '#d5d0c6');
  for (const [h, v, p] of [[EP - 0.35, 0.4, 0.25], [8.9, 0.2, 0.18], [12.6, 0.2, 0.18], [E - 1.0, 0.3, 0.2], [E - 0.45, 0.45, 0.65]]) K.box(G, 0.02, L - 0.02, -p, 0.05, h, h + v, BILA);
  const o = { sirka: 1.05, sklo: SKLO, ram: BILA, ramS: 0.2, pricle: BILA, od: 0.08, parapet: true };
  K.okna(G, A, B, { ...o, pozice: OSY, pocet: 6, rady: R });
  K.okna(G, A, B, { ...o, pozice: OSY.slice(1, 5), pocet: 4, rady: [[1.4, 3.2]], oblouk: 'pul', sklo: TMA, ramS: 0.12 });
  K.dvere(G, A, B, OSY[0], 1.1, 3.1, { h0: 0, oblouk: 'pul', barva: TMA, ram: BILA, ramS: 0.2, od: 0.08 });
  K.dvere(G, A, B, 14.0, 2.5, 2.7, { h0: 0, oblouk: 'pul', barva: '#4a332a', ram: BILA, ramS: 0.3, od: 0.08 });
  for (const u of OSY) { K.profil(G, [u - 0.85, 0], [u + 0.85, 0], [[0, 8.2], [1.7, 8.2], [0.85, 8.75]], 0.25, BILA, { od: 0 }); K.box(G, u - 0.75, u + 0.75, -0.2, 0, 12.0, 12.18, BILA); }
  K.pilastry(G, A, B, [0.3, 4.85, 10.4, L - 0.3], 0.5, 0.12, EP, E - 1.0, BILA);
  const balk = (u0, u1, h, bily) => {
    K.box(G, u0, u1, -1.2, 0, h - 0.25, h, BILA); for (const u of [u0 + 0.3, u1 - 0.6]) K.box(G, u, u + 0.3, -0.8, 0, h - 0.9, h - 0.25, BILA);
    if (bily) { K.balustrada(G, [u0, -1.1], [u1, -1.1], h, 0.95, BILA, { krok: 0.35 }); return; }
    K.box(G, u0, u1, -1.2, -1.15, h, h + 0.95, ZAB); for (const u of [u0, u1 - 0.05]) K.box(G, u, u + 0.05, -1.2, 0, h, h + 0.95, ZAB);
  };
  balk(0.5, 4.5, 5.3, true); balk(10.8, 15.6, 5.3, true); balk(5.2, 9.9, 9.45); balk(0.6, 4.4, 13.15); balk(10.8, 15.5, 13.15);
  for (let i = 0; i < 22; i++) K.box(G, 0.4 + i * 0.72, 0.62 + i * 0.72, -0.5, 0, E - 0.7, E - 0.45, BILA);
  // sdružený štít uprostřed a obloukové vikýře
  {
    const u0 = 4.8, W = 6.2, st = [[0, E], [W, E], [W, E + 2.7], [W - 1.1, E + 3.0], [W - 1.1, E + 4.6], [W / 2, E + 6.1], [1.1, E + 4.6], [1.1, E + 3.0], [0, E + 2.7]];
    K.profil(G, [u0, 0], [u0 + W, 0], st, 0.35, BILA, { od: -0.3 }); K.lem(G, [u0, 0], [u0 + W, 0], st.slice(2), BILA, 0.15, 0.5, -0.35);
    K.okna(G, [u0, 0], [u0 + W, 0], { ...o, pozice: [1.4, 3.1, 4.8], pocet: 3, sirka: 0.85, rady: [[E + 0.6, E + 1.9]], oblouk: 'pul', ram: ZED, ramS: 0.12, parapet: false });
    K.okna(G, [u0, 0], [u0 + W, 0], { ...o, pozice: [3.1], pocet: 1, sirka: 0.8, rady: [[E + 3.4, E + 4.4]], oblouk: 'pul', ram: ZED, ramS: 0.12, parapet: false });
    K.box(G, u0 + 0.1, u0 + W - 0.1, 0.2, 2.8, E, E + 2.6, BILA, { top: BRID });
    K.sedlo(G, u0 + 1.1, u0 + W - 1.1, 0.25, 5.2, E + 2.6, 3.2, BRID, { osa: 't', presah: 0.05, stit: false, valba: [0, 2.2] });
    for (const u of [1.5, 3.7, 12.3, 14.7]) {
      const p = [[0, E], [1.6, E], [1.6, E + 1.7]]; for (let i = 1; i < 8; i++) { const a = Math.PI * i / 8; p.push([0.8 + Math.cos(a) * 0.8, E + 1.7 + Math.sin(a) * 0.6]); } p.push([0, E + 1.7]);
      K.profil(G, [u - 0.8, 0.1], [u + 0.8, 0.1], p, 0.25, BILA, { od: 0 }); K.box(G, u - 0.75, u + 0.75, 0.1, 1.9, E, E + 2.0, BILA, { top: BRID });
      K.okna(G, [u - 0.8, -0.15], [u + 0.8, -0.15], { ...o, pocet: 1, sirka: 0.75, rady: [[E + 0.5, E + 1.5]], oblouk: 'pul', ram: null, parapet: false });
    }
  }
}
