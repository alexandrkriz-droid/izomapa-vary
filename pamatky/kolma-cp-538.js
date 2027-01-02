// Kolmá 538 (hotel Festival): dům ve svahu nad Stezkou Jeana de Carro, za řadou č. p. 153/154 a severně od č. p. 996. Lomené západní průčelí –
// severní polovina bílá, se dvěma širokými vikýři s trojúhelníkovým štítkem, jižní krémová s pěti obloučkovými vikýři a dvěma balkony
// ve střední ose. Mansardová střecha podle nejnovějšího orta vínová (na fotkách z let 2008–2011 ještě tmavě šedá). Spodek domu stojí
// na kamenné opěrné podezdívce. Podle fotky 020 (celek), 019, orta a 14 bodů laseru (hřeben ~432 m n. m.).
// Rámec G: s = východ, t = sever, h = výška v mapě (m n. m. − 384,3, celý rámec ještě o 0,8 m níž; dohromady o 2,1 m níž než řada 996–661, aby podezdívka nebyla moc vysoká).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const G = K.ramec(0, 0, -0.8, 0), D = M.b - 0.7;
  const BILA = '#f2efe6', KREM = '#ecd9ac', SAMB = '#f6f2e6', KAMEN = '#938b7e', SKLO = '#3b4552', STR = '#6f413f', ZAB = '#3a302c', LEM = '#54302f';
  const E = 42.6, BR = 45.0, HR = 47.7, SO = 24.6;
  const NW = w(1659.17, 1022.63), MI = w(1663.71, 1013.83), S = w(1670.7, 1004.81), SE = w(1678.4, 1010.33), EE = w(1671.9, 1018.9), N = w(1664.5, 1026.56);
  const Q = [NW, MI, S, SE, EE, N], lerp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  // hmota: celý půdorys z dat (i výstupek na SV), jižní polovina krémová
  const P = K.zjednodus(K.ccw(M.budovy[0].p), 0.25);
  K.hranol(G, P, D, SO, KAMEN, { vicko: false });
  K.hranol(G, P, SO, E, KREM, { vicko: STR });
  // bílá severní polovina: Z a S stěna
  for (const [a, b] of [[N, NW], [NW, MI]]) { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / d * 0.03, -(b[0] - a[0]) / d * 0.03]; K.quad('X', G, [a[0] + n[0], a[1] + n[1], SO], [b[0] + n[0], b[1] + n[1], SO], [b[0] + n[0], b[1] + n[1], E], [a[0] + n[0], a[1] + n[1], E], BILA); }
  // ===== okna (čtyři patra, dole malá sklepní okna)
  const RADY = [[39.1, 41.3], [35.6, 37.8], [32.1, 34.3], [28.6, 30.8]], dole = [[25.5, 26.5]];
  const L1 = Math.hypot(MI[0] - NW[0], MI[1] - NW[1]), L2 = Math.hypot(S[0] - MI[0], S[1] - MI[1]);
  const O1 = [1.0, 2.9, 4.75, 6.9, 8.75], O2 = [1.6, 3.65, 5.7, 7.75, 9.8];
  K.okna(G, NW, MI, { pozice: O1, pocet: 5, sirka: 0.95, rady: RADY, sklo: SKLO, ram: '#dedacd', ramS: 0.12, od: 0.07, pricle: SAMB });
  K.okna(G, MI, S, { pozice: O2, pocet: 5, sirka: 0.95, rady: RADY, sklo: SKLO, ram: SAMB, ramS: 0.22, pricle: SAMB });
  for (const [a, b, p] of [[NW, MI, [O1[1], O1[3]]], [MI, S, [O2[0], O2[2], O2[4]]]]) K.okna(G, a, b, { pozice: p, pocet: p.length, sirka: 0.9, rady: dole, sklo: SKLO, ram: null, parapet: false, od: 0.07 });
  K.okna(G, S, SE, { pocet: 4, okraj: 1.0, sirka: 0.95, rady: RADY, sklo: SKLO, ram: SAMB, ramS: 0.2, pricle: SAMB });
  K.okna(G, N, NW, { pocet: 3, okraj: 0.9, sirka: 0.95, rady: RADY.slice(0, 3), sklo: SKLO, ram: '#dedacd', ramS: 0.12, od: 0.07 });
  for (const e of K.hrany(G, P)) if (e.L > 3.5 && (e.sv === 'V' || e.sv === 'SV')) K.okna(G, e.A, e.B, { rozestup: 2.6, sirka: 0.95, rady: RADY.slice(0, 3), sklo: SKLO, ram: null, parapet: false });
  const a2 = Math.atan2(S[1] - MI[1], S[0] - MI[0]), G2 = G.sub(MI[0], MI[1], a2), a1 = Math.atan2(MI[1] - NW[1], MI[0] - NW[0]), G1 = G.sub(NW[0], NW[1], a1);
  const a3 = Math.atan2(SE[1] - S[1], SE[0] - S[0]), G3 = G.sub(S[0], S[1], a3);
  for (const [g, l] of [[G2, L2], [G3, 9.47]]) { K.box(g, 0, l, -0.12, 0, 31.2, 31.45, SAMB); for (let h = SO + 0.3; h < E - 1; h += 1.1) for (const u of [0.02, l - 0.62]) K.box(g, u, u + 0.6, -0.06, 0, h, h + 0.6, SAMB); }
  for (const [g, l, c] of [[G1, L1, BILA], [G2, L2, SAMB], [G3, 9.47, SAMB]]) K.box(g, 0, l, -0.35, 0, E - 0.4, E, c);
  for (const h of [38.9, 35.4]) {                                                                      // balkony střední osy
    K.box(G2, 4.5, 6.9, -0.95, 0, h - 0.22, h, SAMB); K.box(G2, 4.5, 6.9, -0.95, -0.87, h, h + 0.95, ZAB);
    for (const u of [4.54, 6.86]) K.box(G2, u - 0.04, u + 0.04, -0.95, 0, h, h + 0.95, ZAB);
  }
  // ===== mansarda: strmý spodek, nad ním valba s lomeným hřebenem
  const V = K.odsad(Q, 0.4), I = K.odsad(Q, -1.0), J = K.odsad(I, 0.25), aw = [1, HR, E, 0];
  for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; K.quad('R', G, [...V[i], E], [...V[j], E], [...I[j], BR], [...I[i], BR], K.sv(STR, 0.95), aw); K.quad('X', G, [...J[i], BR - 0.15], [...J[j], BR - 0.15], [...J[j], BR], [...J[i], BR], LEM); }
  const R1 = [...lerp(lerp(NW, N, 0.5), lerp(MI, EE, 0.5), 0.28), HR], RM = [...lerp(MI, EE, 0.5), HR], R2 = [...lerp(lerp(S, SE, 0.5), lerp(MI, EE, 0.5), 0.36), HR];
  const q = (...a) => a.length === 4 ? K.quad('R', G, ...a, STR, aw) : K.tri('R', G, ...a, STR, aw), j = J.map((p) => [...p, BR]);
  q(j[0], j[1], RM, R1); q(j[1], j[2], R2, RM); q(j[2], j[3], R2); q(j[3], j[4], RM, R2); q(j[4], j[5], R1, RM); q(j[5], j[0], R1);
  // výstupek na SV s valbičkou
  const VX = [w(1670.42, 1020.66), w(1673.75, 1016.3), w(1675.87, 1017.91), w(1676.09, 1019.25), w(1673.86, 1022.19), w(1672.49, 1022.26)], vx = [...w(1671.5, 1017.6), 46.6], VO = K.odsad(VX, 0.3);
  for (let i = 0; i < VO.length; i++) K.tri('R', G, [...VO[i], E + 0.1], [...VO[(i + 1) % VO.length], E + 0.1], vx, STR, aw);
  // vikýře: sever dva široké se štítkem, jih pět obloučkových
  for (const u of [3.85, 7.85]) {
    K.box(G1, u - 1.65, u + 1.65, -0.25, 2.0, E, E + 2.3, BILA, { top: STR });
    K.sedlo(G1, u - 1.0, u + 1.0, -0.25, 3.2, E + 2.3, 0.75, STR, { osa: 't', presah: 0.15, stit: BILA });
    K.box(G1, u - 1.8, u + 1.8, -0.4, 0.2, E + 2.2, E + 2.38, LEM);
    K.okna(G1, [u - 1.65, -0.25], [u + 1.65, -0.25], { pozice: [0.75, 2.55], pocet: 2, sirka: 0.8, rady: [[E + 0.45, E + 1.9]], sklo: SKLO, ram: '#dedacd', ramS: 0.1, parapet: false });
  }
  for (const u of O2) {
    K.box(G2, u - 0.78, u + 0.78, -0.25, 2.0, E, E + 2.2, KREM, { top: STR });
    const ob = [[0, E + 2.1], [1.56, E + 2.1]]; for (let i = 1; i < 8; i++) { const k = i / 8; ob.push([1.56 * (1 - k), E + 2.1 + Math.sin(Math.PI * k) * 0.75]); }
    K.profil(G2, [u - 0.78, -0.25], [u + 0.78, -0.25], ob, 1.5, KREM, { od: -1.45, bok: STR });
    K.box(G2, u - 0.85, u + 0.85, -0.4, 0.0, E + 2.02, E + 2.16, SAMB);
    K.okna(G2, [u - 0.78, -0.25], [u + 0.78, -0.25], { pocet: 1, sirka: 0.8, rady: [[E + 0.4, E + 1.8]], sklo: SKLO, ram: SAMB, ramS: 0.12, parapet: false });
  }
  for (const u of [2.6, 4.7, 6.8]) K.vikyr(G3, u, -0.25, Math.PI, 1.3, 1.9, E, 1.9, KREM, STR, { ram: SAMB });
  // komíny u lomu hřebene
  const k1 = G2.sub(0.6, 5.0, 0); K.box(k1, -0.9, -0.1, -0.4, 0.4, HR - 0.8, HR + 1.1, BILA, { top: '#4e4a45' }); K.box(k1, 3.6, 5.2, -0.35, 0.35, HR - 0.8, HR + 1.0, BILA, { top: '#4e4a45' });
}
