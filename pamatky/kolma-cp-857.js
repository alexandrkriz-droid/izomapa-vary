// Kolmá 857, vila pod č. p. 596: olivově okrové zdi s krémovými šambránami a lisenami, červená hlavní římsa, světlá plechová
// mansarda s dvojitým a jednoduchým vikýřem k západu a nízká valba s patinou. Západní průčelí má čtyři osy, jižní polovina ustupuje.
// Podle fotek 020 a 019, ortofota a mračna DMP 1G (zlom mansardy 421,5, vršek 422,3 m n. m.). Sever, jih a východ jsou odhad ve stejném stylu.
// Rámec G: s od SV rohu k SZ, t k jihu, h nad terénem mapy u severozápadního rohu.
export default function (M, K) {
  const O = [1659.62, 944.71], Q = [1652.47, 941.5], Z = 16.2, TOL = 0.1;
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]), L = Math.hypot(Q[0] - O[0], Q[1] - O[1]);
  const G = K.svet.sub(O[0] - OX, O[1] - OY, ANG, Z - M.g), DNO = K.dno - (Z - M.g) - 0.8;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), TOL), SKLO = '#3b4552', BILA = '#ece6d8';
  const E = 8.8, M1 = 11.7, TOP = 12.75, ZED = '#b5a152', KREM = '#eee5c9', CERV = '#8a3a34', PLECH = '#cfcbc0', KRYT = '#857c78';
  K.hranol(G, P, DNO, 0.9, '#b8b0a0', { vicko: false }); K.hranol(G, P, 0.9, E, ZED, { vicko: false });
  K.rimsa(G, P, 4.85, 0.22, 0.12, CERV); K.rimsa(G, P, 0.8, 0.2, 0.1, CERV); K.rimsa(G, P, E - 0.45, 0.45, 0.12, KREM); K.rimsa(G, P, E, 0.3, 0.38, CERV);
  // mansarda a nízká valba
  const A = K.odsad(P, 0.15), I = K.odsad(P, -0.75), n = A.length, aw = [0, 0, 0, 0], R0 = [3.9, 3.6, TOP], R1 = [3.2, 7.6, TOP], J = K.odsad(P, -0.55);
  K.deska(G, K.odsad(P, 0.3), E + 0.29, CERV);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; K.quad('R', G, [...A[i], E + 0.28], [...A[j], E + 0.28], [...I[j], M1], [...I[i], M1], PLECH, aw); }
  K.rimsa(G, I, M1 - 0.12, 0.14, 0.2, '#6f8273');
  const hr = (q) => (q[1] < 5.6 ? R0 : R1);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = hr(J[i]), b = hr(J[j]); K.tri('R', G, [...J[i], M1 + 0.03], [...J[j], M1 + 0.03], b, KRYT, aw); if (a !== b) K.tri('R', G, [...J[i], M1 + 0.03], b, a, KRYT, aw); }
  // průčelí: okna s krémovou šambránou (pilastry, nadokenní deska, parapet)
  const osy = (a, b, poz, o = {}) => {
    const W = G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]));
    for (const u of poz) for (const h of [1.7, 5.75]) {
      if (o.jen && h < 3) continue;
      K.box(W, u - 0.95, u - 0.62, -0.1, 0.02, h - 0.3, h + 2.15, KREM); K.box(W, u + 0.62, u + 0.95, -0.1, 0.02, h - 0.3, h + 2.15, KREM);
      K.box(W, u - 1.0, u + 1.0, -0.14, 0.02, h + 2.05, h + 2.5, KREM); K.box(W, u - 1.0, u + 1.0, -0.14, 0.02, h - 0.35, h - 0.2, CERV);
      K.okna(W, [0, 0], [99, 0], { pozice: [u], pocet: 1, sirka: 0.95, rady: [[h, h + 1.8]], sklo: SKLO, ram: '#fbf9f3', ramS: 0.1, parapet: false, pricle: '#fbf9f3' });
    }
  };
  for (const e of K.hrany(G, P)) {
    if (e.L < 2) continue;
    const k = e.L > 9 ? 3 : 2, poz = Array.from({ length: k }, (_, i) => e.L * (i + 0.5) / k);
    osy(e.A, e.B, poz);
  }
  // vikýře: k západu dvojitý a jednoduchý, na ostatních stranách po jednom
  const vik = (s, t, a, w, k) => {
    const F = G.sub(s, t, a); K.box(F, -w / 2, w / 2, 0, 1.1, E + 0.25, E + 2.35, '#c9b778', { top: '#8f8f8c' });
    K.quad('R', F, [-w / 2 - 0.12, -0.2, E + 2.38], [w / 2 + 0.12, -0.2, E + 2.38], [w / 2 - 0.1, 1.1, E + 2.75], [-w / 2 + 0.1, 1.1, E + 2.75], '#8f8f8c');
    K.okna(F, [-w / 2, 0], [w / 2, 0], { pozice: Array.from({ length: k }, (_, i) => w * (i + 0.5) / k), pocet: k, sirka: 0.7, rady: [[E + 0.6, E + 2.1]], sklo: SKLO, ram: '#fbf9f3', ramS: 0.09, parapet: false, pricle: '#fbf9f3' });
  };
  const HP = Math.PI / 2;
  vik(7.85, 2.9, HP, 2.5, 2); vik(7.25, 8.4, HP, 1.2, 1); vik(3.9, 0.0, 0, 1.3, 1); vik(4.4, 10.85, Math.PI, 1.3, 1); vik(0.7, 5.5, -HP, 1.3, 1);
  K.box(G, 3.0, 3.5, 5.3, 5.9, M1, 13.7, '#b9a98e'); K.box(G, 2.92, 3.58, 5.22, 5.98, 13.7, 13.85, '#8a8176');
}
