// Nová louka 493, dům Napoleon: krémově žlutý řadový dům vedle schodiště u muzea (578) a nárožního č. p. 300. Průčelí k řece (SZ):
// parter se třemi segmentovými výlohami pod žlutým pásem, dvě patra se třemi dvojicemi oken, truhlíky s květinami, tmavá mansarda se
// třemi bohatými vikýři (střední s trojúhelníkovým štítem) a třemi malými vikýři nad nimi, bílý komín na hřebeni, vzadu plech.
// Podle Commons 079 (shora), 150 a dalších od řeky, ortofota a laseru (hřeben ~18,4 m nad nábřežím). SV bok ke schodišti hladký.
// Rámec G: s podél průčelí od SV rohu (u schodiště) k JZ (u 300), t dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const A0 = [1249.6 - OX, 663.28 - OY], B0 = [1243.66 - OX, 655.55 - OY], ANG = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]);
  const zs = 0.05 - M.g, G = K.svet.sub(A0[0], A0[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5), L = 9.75;
  const ZED = '#ebe5c6', ZLUTA = '#dfc27a', BILA = '#f1eddc', STUK = '#ddd5b2', SKLO = '#3b4552', SKLO2 = '#2a3038', STR = '#474b51', PLECH = '#6f8a83', TM = '#33363a';
  const E = 11.8, H1 = E + 3.0, H2 = E + 6.6, T1 = 0.95, T2 = 5.9, HZ = E + 5.4;
  const box = (s0, s1, t0, t1, h0, h1, col, o) => K.box(G, s0, s1, t0, t1, h0, h1, col, o);
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.45, TM, { vicko: false });
  K.hranol(G, P, 0.45, E, ZED, { vicko: STR });
  const zd = P.filter((p) => p[1] > 6), z0 = zd.reduce((a, b) => (a[0] < b[0] ? a : b)), z1 = zd.reduce((a, b) => (a[0] > b[0] ? a : b));
  const sL = (t) => z0[0] * t / z0[1], sR = (t) => L + (z1[0] - L) * t / z1[1];

  // ===== průčelí
  const A = [0, 0], B = [L, 0], OS = [1.8, 4.88, 7.95], DV = OS.flatMap((u) => [u - 0.6, u + 0.6]);
  box(0, L, -0.06, 0.02, 2.7, 4.0, ZLUTA);
  K.okna(G, A, B, { pozice: OS, pocet: 3, sirka: 2.1, rady: [[0.35, 2.75]], oblouk: 'seg', sklo: SKLO2, ram: ZLUTA, ramS: 0.12, parapet: false, sviti: 0.85, od: 0.08 });
  box(0, L, -0.3, 0.02, 4.0, 4.25, BILA); box(0, L, -0.32, 0.02, 4.25, 4.32, TM);
  K.okna(G, A, B, { pozice: DV, pocet: 6, sirka: 0.85, rady: [[4.95, 6.95], [8.65, 10.35]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: BILA });
  for (const u of OS) {
    box(u - 1.25, u + 1.25, -0.35, 0.02, 4.65, 4.85, TM);                          // truhlík
    if (u === OS[1]) box(u - 1.1, u + 1.1, -0.45, -0.1, 4.85, 5.1, '#a8423d');
    box(u - 1.25, u + 1.25, -0.22, 0.02, 7.3, 7.5, BILA);
    box(u - 1.2, u + 1.2, -0.05, 0.02, 7.65, 8.3, STUK);
  }
  box(0, L, -0.3, 0.02, E - 0.55, E - 0.2, BILA); box(-0.05, L, -0.5, 0.02, E - 0.2, E + 0.05, TM);

  // ===== mansarda a zadní plechová střecha
  const aw = [1, G.P(0, 0, H2)[1], G.P(0, 0, E)[1], 0];
  const pas = (ta, ha, tb, hb, col, w) => K.quad('R', G, [sL(ta), ta, ha], [sR(ta), ta, ha], [sR(tb), tb, hb], [sL(tb), tb, hb], col, w);
  pas(-0.15, E, T1, H1, STR, aw); pas(T1, H1, T2, H2, STR, aw); pas(T2, H2, z0[1] - 0.05, HZ, PLECH);
  const kon = [[0, E], [T1, H1], [T2, H2], [z0[1] - 0.05, HZ]];
  for (const f of [sL, sR]) for (let i = 0; i < 3; i++) K.quad('X', G, [f(kon[i][0]), kon[i][0], E], [f(kon[i + 1][0]), kon[i + 1][0], E], [f(kon[i + 1][0]), ...kon[i + 1]], [f(kon[i][0]), ...kon[i]], f === sL ? STR : ZED);
  K.quad('X', G, [...z1, E], [...z0, E], [...z0, HZ], [...z1, HZ], ZED);
  // spodní vikýře
  OS.forEach((u, i) => {
    box(u - 1.2, u + 1.2, 0.05, 1.9, E + 0.1, E + 2.55, BILA, { top: PLECH });
    K.okna(G, [0, 0.05], [L, 0.05], { pozice: [u - 0.55, u + 0.55], pocet: 2, sirka: 0.75, rady: [[E + 0.75, E + 2.0]], sklo: SKLO, ram: STUK, ramS: 0.08, parapet: false, pricle: BILA });
    if (i === 1) { K.profil(G, [u - 1.35, 0.05], [u + 1.35, 0.05], [[0, E + 2.5], [2.7, E + 2.5], [1.35, E + 3.25]], 0.25, BILA, { od: -0.05 }); K.sedlo(G, u - 1.35, u + 1.35, 0.1, 2.2, E + 2.55, 0.75, PLECH, { osa: 't', presah: 0.05, stit: false }); }
    else K.quad('R', G, [u - 1.35, -0.15, E + 2.5], [u + 1.35, -0.15, E + 2.5], [u + 1.35, 1.6, E + 3.3], [u - 1.35, 1.6, E + 3.3], PLECH);
  });
  // horní malé vikýře
  for (const u of [2.05, 5.0, 7.95]) {
    box(u - 0.55, u + 0.55, 2.1, 4.2, H1 + 0.7, H1 + 2.0, BILA);
    K.okna(G, [0, 2.1], [L, 2.1], { pozice: [u], pocet: 1, sirka: 0.65, rady: [[H1 + 0.95, H1 + 1.8]], sklo: SKLO, ram: null, parapet: false, pricle: BILA });
    K.sedlo(G, u - 0.6, u + 0.6, 2.0, 4.6, H1 + 2.0, 0.5, '#75706a', { osa: 't', presah: 0.15, stit: BILA });
  }
  box(6.0, 6.7, 5.6, 6.3, H2 - 0.6, H2 + 1.4, '#e8e4da', { top: '#6b6f72' });          // bílý komín
  // SV bok ke schodišti: hladký, jen pár malých oken
  K.okna(G, z0, A, { pozice: [2.6, 6.8], pocet: 2, sirka: 0.7, rady: [[5.4, 6.7], [9.0, 10.2]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
}
