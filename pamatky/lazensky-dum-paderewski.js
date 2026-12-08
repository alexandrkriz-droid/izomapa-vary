// Lázeňský dům Paderewski (Kaiser von Österreich), Lázeňská 480/5, 1867–68 (J. Voigt), pozdní klasicismus / romantický historismus.
// Řadový čtyřpodlažní dům mezi Lázeňskou (JZ) a řekou Teplou (SV): celoplošná rustika (vodorovné spáry), okna v edikulách s římsami,
// ve 3. patře segmentově zaklenutá, obloučková římsa (arkatura) se zubořezem; přízemí do ulice s obchody a portálem uprostřed.
// Mansardová střecha (břidlice, plechové boky) se třemi nástavbami do ulice (krajní 2 okna a trojúhelný tympanon, střední 3 okna
// a segmentový tympanon) a třemi štítovými nástavbami se 4 okénky do řeky; prosklený světlík na střeše.
// Podle fotek z Commons (01–07 průčelí do Lázeňské, 08–10 strana k řece), ortofota a laseru DMP 1G (okap ~17,9 m nad ulicí,
// vrchol mansardy ~22 m). Rámec K.F: +s = k JV, +t = k SV (řeka), −t = Lázeňská.
export default function (M, K) {
  const F = K.F;
  const ZED = '#dcc6a1', SPARA = '#ccb48d', RAM = '#d3ab78', PAS = '#e5d3ad', SOKL = '#8a857b', SKLO = '#3f4b57', SKLO2 = '#2e353d';
  const BRID = '#4e555e', PLECH = '#7f878e', PORTAL = '#47312a', KOMIN = '#9a6a55';
  const HS = -0.57;                  // Lázeňská před domem
  const E = 17.3, V1 = 3.0, KM = 2.0, V2 = 1.3;

  // půdorys (lichoběžník: ulice 18,4 m, řeka 21,8 m), proti směru hodin
  const W = [-8.95, -9.26], S = [9.45, -8.34], E_ = [10.9, 9.25], N = [-10.9, 9.26];
  const P = [W, S, E_, N];
  K.hranol(F, P, K.dno, 0.3, SOKL, { vicko: false });
  K.hranol(F, P, 0.3, E, ZED, { vicko: false });

  const dirOf = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return { L, d: [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ang: Math.atan2(B[1] - A[1], B[0] - A[0]) }; };
  const subOn = (A, B, u) => { const { d, ang } = dirOf(A, B); return F.sub(A[0] + d[0] * u, A[1] + d[1] * u, ang); };   // s' podél zdi, −t' ven
  const pas = (A, B, h, v, k, col = PAS) => { const { L } = dirOf(A, B); K.box(subOn(A, B, 0), 0, L, -k, 0.02, h, h + v, col); };
  // římsy nad okny (edikuly) a pilastříky po stranách
  const edikuly = (A, B, poz, w, h0, h1, kap) => {
    for (const u of poz) {
      const G = subOn(A, B, u);
      K.box(G, -w / 2 - 0.3, w / 2 + 0.3, -0.22, 0.02, h1 + 0.25, h1 + 0.5, PAS);
      if (kap) for (const z of [-1, 1]) K.box(G, z * (w / 2 + 0.22) - 0.1, z * (w / 2 + 0.22) + 0.1, -0.12, 0.02, h0 - 0.1, h1 + 0.25, RAM);
      K.box(G, -w / 2 - 0.2, w / 2 + 0.2, -0.1, 0.02, h0 - 0.75, h0 - 0.2, SPARA);   // parapetní výplň (šachování)
    }
  };
  // obloučková římsa (arkatura) a zubořez pod okapem
  const arkatura = (A, B) => {
    const { L } = dirOf(A, B), G = subOn(A, B, 0);
    K.box(G, 0, L, -0.25, 0.02, E - 1.35, E - 1.05, PAS);
    for (let u = 0.45; u < L - 0.3; u += 0.9) K.box(G, u - 0.08, u + 0.08, -0.22, 0.02, E - 1.05, E - 0.7, RAM);
    K.box(G, 0, L, -0.4, 0.02, E - 0.7, E - 0.35, PAS);
    K.box(G, 0, L, -0.7, 0.02, E - 0.35, E, K.sv(PAS, 1.04));
  };

  // ===== průčelí do Lázeňské (W -> S, vnějšek −t), 7 os
  {
    const A = W, B = S, POZ = [1.55, 4.1, 6.65, 9.2, 11.75, 14.3, 16.85];
    K.pasy(F, A, B, 4.8, E - 1.4, 0.62, SPARA);
    // přízemí: obchody v tmavém obložení, portál uprostřed
    const G0 = subOn(A, B, 0), { L } = dirOf(A, B);
    K.box(G0, 0, L, -0.18, 0.02, HS, 4.35, PORTAL);
    K.okna(F, A, B, { pozice: [1.4, 3.9, 6.3, 12.1, 14.6, 17.0], pocet: 6, sirka: 2.0, rady: [[HS + 0.5, 3.2]], sklo: SKLO2, ram: '#5a4034', ramS: 0.1, parapet: false, sviti: 0.7, od: 0.2 });
    K.dvere(F, A, B, 9.2, 1.7, 3.0, { h0: HS, oblouk: 'pul', barva: '#2c221d', ram: '#6a5040', ramS: 0.2, od: 0.2 });
    K.box(G0, 0, L, -0.3, 0.02, 4.35, 4.8, PAS);
    // patra
    K.okna(F, A, B, { pozice: POZ, pocet: 7, sirka: 1.05, rady: [[5.5, 7.7], [9.6, 11.8]], sklo: SKLO, ram: RAM, ramS: 0.14, parapet: true, pricle: '#f2efe6' });
    edikuly(A, B, POZ, 1.05, 5.5, 7.7, true); edikuly(A, B, POZ, 1.05, 9.6, 11.8, true);
    K.okna(F, A, B, { pozice: POZ, pocet: 7, sirka: 1.0, rady: [[13.5, 15.1]], oblouk: 'seg', sklo: SKLO, ram: RAM, ramS: 0.14, parapet: true, pricle: '#f2efe6' });
    pas(A, B, 8.85, 0.3, 0.16); pas(A, B, 12.75, 0.35, 0.22);
    arkatura(A, B);
  }
  // ===== strana k řece (E -> N, vnějšek +t), 6 os, kamenný sokl nad vodou
  {
    const A = E_, B = N, POZ = [2.2, 5.7, 9.2, 12.6, 16.1, 19.6];
    K.pasy(F, A, B, 0.6, E - 1.4, 0.62, SPARA);
    const G0 = subOn(A, B, 0), { L } = dirOf(A, B);
    K.box(G0, 0, L, -0.1, 0.02, K.dno, 0.6, SOKL);
    K.okna(F, A, B, { pozice: POZ, pocet: 6, sirka: 1.05, rady: [[1.4, 3.5]], oblouk: 'seg', sklo: SKLO, ram: RAM, ramS: 0.14, parapet: true, pricle: '#f2efe6' });
    pas(A, B, 4.35, 0.4, 0.2);
    K.okna(F, A, B, { pozice: POZ, pocet: 6, sirka: 1.05, rady: [[5.5, 7.7], [9.6, 11.8]], sklo: SKLO, ram: RAM, ramS: 0.14, parapet: true, pricle: '#f2efe6' });
    edikuly(A, B, POZ, 1.05, 5.5, 7.7, true); edikuly(A, B, POZ, 1.05, 9.6, 11.8, false);
    K.okna(F, A, B, { pozice: POZ, pocet: 6, sirka: 1.0, rady: [[13.5, 15.1]], oblouk: 'seg', sklo: SKLO, ram: RAM, ramS: 0.14, parapet: true, pricle: '#f2efe6' });
    pas(A, B, 8.85, 0.3, 0.16); pas(A, B, 12.75, 0.35, 0.22);
    arkatura(A, B);
  }

  // ===== mansardová střecha: strmé spodní plochy do ulice a k řece, k sousedům požární štíty
  const toward = (X, Y, k) => { const L = Math.hypot(Y[0] - X[0], Y[1] - X[1]); return [X[0] + (Y[0] - X[0]) * k / L, X[1] + (Y[1] - X[1]) * k / L]; };
  const W2 = toward(W, N, KM), N2 = toward(N, W, KM), S2 = toward(S, E_, KM), E2 = toward(E_, S, KM);
  const out = (X, dt) => [X[0], X[1] + dt];
  const aw = [1, F.P(0, 0, E + V1)[1], F.P(0, 0, E)[1], 0];
  K.quad('R', F, [...out(W, -0.3), E - 0.15], [...out(S, -0.3), E - 0.15], [...S2, E + V1], [...W2, E + V1], PLECH, aw);
  K.quad('R', F, [...out(E_, 0.3), E - 0.15], [...out(N, 0.3), E - 0.15], [...N2, E + V1], [...E2, E + V1], PLECH, aw);
  K.quad('X', F, [...N, E], [...W, E], [...W2, E + V1], [...N2, E + V1], K.sv(ZED, 0.94));
  K.quad('X', F, [...S, E], [...E_, E], [...E2, E + V1], [...S2, E + V1], K.sv(ZED, 0.94));
  // horní nízká valba z břidlice
  const T = [W2, S2, E2, N2], cS = T.reduce((a, q) => a + q[0], 0) / 4, cT = T.reduce((a, q) => a + q[1], 0) / 4;
  const H1 = E + V1, H2 = H1 + V2, R0 = [cS - 6.5, cT], R1 = [cS + 6.5, cT];
  const aw2 = [1, F.P(0, 0, H2)[1], F.P(0, 0, H1)[1], 0];
  K.quad('R', F, [...W2, H1], [...S2, H1], [...R1, H2], [...R0, H2], BRID, aw2);
  K.quad('R', F, [...E2, H1], [...N2, H1], [...R0, H2], [...R1, H2], BRID, aw2);
  K.tri('R', F, [...S2, H1], [...E2, H1], [...R1, H2], BRID, aw2);
  K.tri('R', F, [...N2, H1], [...W2, H1], [...R0, H2], BRID, aw2);
  // prosklený světlík (ortofoto, foto 05)
  K.box(F, -5.2, -0.8, 2.0, 5.6, H1 + 0.2, H1 + 1.05, '#6d757b');
  K.sedlo(F, -5.2, -0.8, 2.0, 5.6, H1 + 1.05, 0.7, '#7d93a3', { osa: 's', presah: 0.05, stit: '#6d757b', tasky: false });
  // komíny
  for (const [s, t] of [[-7.6, 1.2], [3.4, -1.0], [7.8, 2.6]]) K.box(F, s - 0.3, s + 0.3, t - 0.45, t + 0.45, H1, H2 + 1.1, KOMIN, { top: '#3d3936' });

  // ===== nástavby v mansardě
  const nastavba = (A, B, u, w, okna, tvar, vv) => {
    const G = subOn(A, B, u), h1 = E + 2.7, d0 = 0.35, d1 = 3.3;
    K.box(G, -w / 2, w / 2, d0, d1, E - 0.2, h1, ZED);
    K.okna(G, [-w / 2, d0], [w / 2, d0], { pozice: okna.map((x) => x + w / 2), pocet: okna.length, sirka: okna.length > 3 ? 0.55 : 0.85, rady: [[E + 0.45, E + 2.0]], sklo: SKLO, ram: RAM, ramS: 0.12, parapet: false, pricle: '#f2efe6' });
    K.box(G, -w / 2 - 0.15, w / 2 + 0.15, d0 - 0.2, d1, h1 - 0.3, h1, PAS);
    K.stit(G, [-w / 2, d0], [w / 2, d0], h1, vv, ZED, tvar, { tl: 0.35, od: -0.05, lem: PAS });
    K.sedlo(G, -w / 2, w / 2, d0, d1, h1, vv, PLECH, { osa: 't', presah: 0.15, stit: false, tasky: false });
  };
  nastavba(W, S, 2.5, 3.9, [-0.85, 0.85], 'troj', 1.05);
  nastavba(W, S, 9.2, 6.0, [-1.75, 0, 1.75], 'pul', 0.95);
  nastavba(W, S, 15.9, 3.9, [-0.85, 0.85], 'troj', 1.05);
  for (const u of [4.8, 10.9, 17.0]) nastavba(E_, N, u, 4.6, [-1.5, -0.5, 0.5, 1.5], 'troj', 1.25);
}
