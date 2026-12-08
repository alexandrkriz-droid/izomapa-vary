// Poštovní dvůr, Karlovy Vary (Slovenská 309; klasicistní poštovní dvorec 1791, empírová přestavba 1810). Modelář: modelar-v.
// Dvoupatrová budova do L: severní křídlo podél údolí (s hospodářským rizalitem do zahrady na severu) a západní křídlo k jihu,
// nádvoří v rohu otevřené k silnici a parkovišti, ohrazené bílou zdí s pilíři a kovaným plotem. Světle růžovo-krémová omítka,
// kordonová římsa, okna s křížem. Vysoké mansardové střechy z červenohnědého šindele: na západním křídle řady „volských ok“
// (na jižním konci valba, odtud dojem pavilonu), na severním křídle sedlové vikýře, západní konec severního křídla jako
// mansardový štít se střešním oknem. Podle fotek z Commons (01, 02 od jihu, 03 západní fasáda, 06 nádvoří), ortofota ČÚZK
// a laseru (medián 9,3 m, p98 15,1 m nad terénem: okap ~8 m, hřeben ~15 m).
// Rámec G: s ≈ východ (podél severního křídla), t ≈ sever (podél západního křídla).
export default function (M, K) {
  const G = K.ramec(M.ram.x, M.ram.y, M.g, M.ram.a - Math.PI / 2), D = K.dno;
  const ZED = '#ebd8cc', ZED2 = '#e4d0c4', LEM = '#f1ebe2', SOKL = '#b8ad9e', STR = '#8a4136', STR2 = '#7e392f';
  const SKLO = '#3f4955', RAM = '#f3efe8', BILA = '#ece8e0', ZELEZO = '#2f3134';
  const E = 8.0, HK = 4.2, K1 = 1.2, V1 = 3.2;                      // okap, kordon, mansarda: odsazení a výška spodní části

  // ---------- půdorys (podle dat) ----------
  const W0 = -15.57, W1 = -5.42, WT0 = -17.7;                       // západní křídlo s0..s1, jižní čelo
  const N0 = 1.45, N1 = 13.35, NE = 15.56;                          // severní křídlo t0..t1, východní čelo
  const R0 = -5.75, R1 = 5.75, RT = 17.6;                           // severní rizalit
  const P = [[W0, WT0], [W1, WT0], [W1, N0], [NE, N0], [NE, N1], [R1, N1], [R1, RT], [R0, RT], [R0, N1], [W0, N1]];
  K.hranol(G, P, D, 0.6, SOKL, { vicko: false });
  K.hranol(G, P, 0.6, E, ZED, { vicko: false });
  K.rimsa(G, P, HK, 0.22, 0.1, LEM);
  K.rimsa(G, P, E - 0.4, 0.4, 0.3, LEM);

  // ---------- okna ----------
  const okna = (A, B, o) => {
    const q = { sirka: 1.1, sklo: SKLO, ram: RAM, ramS: 0.13, pricle: RAM, sviti: 0.25, ...o };
    K.okna(G, A, B, { ...q, rady: [[1.3, 2.9]] });
    K.okna(G, A, B, { ...q, rady: [[5.0, 6.8]], parapet: false });
  };
  okna([W0, N1], [W0, WT0], { pocet: 10, okraj: 1.6 });            // západní fasáda (k divákovi mapy)
  okna([W0, WT0], [W1, WT0], { pocet: 3, okraj: 2.0 });             // jižní čelo „pavilonu“
  okna([W1, WT0], [W1, N0], { pocet: 6, okraj: 1.6, vynech: [] });  // nádvorní fasáda západního křídla
  okna([W1, N0], [NE, N0], { pocet: 7, okraj: 1.8, vynech: [3] });  // nádvorní fasáda severního křídla
  okna([NE, N0], [NE, N1], { pocet: 2, okraj: 2.8 });
  okna([NE, N1], [R1, N1], { pocet: 3, okraj: 1.3 });
  okna([R1, RT], [R0, RT], { pocet: 3, okraj: 2.0 });
  okna([R0, N1], [W0, N1], { pocet: 3, okraj: 1.4 });
  K.dvere(G, [W1, N0], [NE, N0], 10.5, 1.6, 3.0, { oblouk: 'seg', barva: '#5a4634', ram: LEM, ramS: 0.2 });
  K.dvere(G, [W1, WT0], [W1, N0], 3.2, 1.3, 2.6, { barva: '#5a4634', ram: LEM, ramS: 0.15 });

  // ---------- mansardové střechy ----------
  // obdélník s0..s1 × t0..t1 (hřeben podél s), okap h; konce 'valba' | 'stit' | 'nic' (zasunuto do jiné střechy)
  const awR = [1, G.P(0, 0, E + 7.2)[1], G.P(0, 0, E - 0.6)[1], 0];
  function mansarda(F, s0, s1, t0, t1, h, k, v1, v2, col, kon = ['valba', 'valba']) {
    const p = 0.3, dz = p * v1 / k, tm = (t0 + t1) / 2, hw = (t1 - t0) / 2 - k;
    const hip = kon.map((x) => x === 'valba');
    const oS0 = s0 - (hip[0] ? p : 0), oS1 = s1 + (hip[1] ? p : 0), iS0 = s0 + (hip[0] ? k : 0), iS1 = s1 - (hip[1] ? k : 0);
    const rS0 = iS0 + (hip[0] ? hw : 0), rS1 = iS1 - (hip[1] ? hw : 0), hE = h - dz, hI = h + v1, top = hI + v2;
    const Q = (a, b, c, d, cc = col) => K.quad('R', F, a, b, c, d, cc, awR);
    Q([oS0, t0 - p, hE], [oS1, t0 - p, hE], [iS1, t0 + k, hI], [iS0, t0 + k, hI]);
    Q([oS1, t1 + p, hE], [oS0, t1 + p, hE], [iS0, t1 - k, hI], [iS1, t1 - k, hI]);
    Q([iS0, t0 + k, hI], [iS1, t0 + k, hI], [rS1, tm, top], [rS0, tm, top]);
    Q([iS1, t1 - k, hI], [iS0, t1 - k, hI], [rS0, tm, top], [rS1, tm, top]);
    [[0, oS0, iS0, rS0, s0], [1, oS1, iS1, rS1, s1]].forEach(([i, oS, iS, rS, sS]) => {
      if (hip[i]) {
        Q([oS, t0 - p, hE], [oS, t1 + p, hE], [iS, t1 - k, hI], [iS, t0 + k, hI]);
        K.tri('R', F, [iS, t0 + k, hI], [iS, t1 - k, hI], [rS, tm, top], col, awR);
      } else if (kon[i] === 'stit') {                                 // mansardový štít (zeď v líci fasády)
        const A = i === 0 ? [sS, t1] : [sS, t0], B = i === 0 ? [sS, t0] : [sS, t1], L = t1 - t0;
        K.profil(F, A, B, [[0, h - 0.05], [k, hI], [L / 2, top - 0.1], [L - k, hI], [L, h - 0.05]], 0.3, ZED, { od: -0.3 });
        K.okna(F, A, B, { pozice: [L / 2], pocet: 1, sirka: 0.9, rady: [[h + 1.2, h + 2.7]], sklo: SKLO, ram: RAM, ramS: 0.12, pricle: RAM, parapet: false, sviti: 0.2 });
        K.lem(F, A, B, [[-0.1, h - 0.1], [k, hI - 0.05], [L / 2, top - 0.15], [L - k, hI - 0.05], [L + 0.1, h - 0.1]], STR2, 0.15, 0.45, -0.1);
      }
    });
    return { hE, hI, top, tm };
  }
  // „volské oko“ ve spodní části mansardy: Fd = rámec u líce zdi (s podél zdi, t dovnitř), střed u
  function oko(Fd, u, h) {
    const r = 0.72, hb = h + 0.35, hz = 0.62, n = 8, hl = (z) => (z - h) * K1 / V1;   // hl = hloubka svahu ve výšce z
    const y0 = hl(hb) - 0.22, S = K.c(SKLO), RM = K.c(RAM);
    for (let i = 0; i < n; i++) {
      const a0 = Math.PI * i / n, a1 = Math.PI * (i + 1) / n;
      const p0 = [u + Math.cos(a0) * r, hb + Math.sin(a0) * r * hz], p1 = [u + Math.cos(a1) * r, hb + Math.sin(a1) * r * hz];
      const q0 = [u + Math.cos(a0) * (r + 0.12), hb + Math.sin(a0) * (r + 0.12) * hz + 0.05], q1 = [u + Math.cos(a1) * (r + 0.12), hb + Math.sin(a1) * (r + 0.12) * hz + 0.05];
      K.quad('R', Fd, [q0[0], y0 - 0.08, q0[1]], [q1[0], y0 - 0.08, q1[1]], [q1[0], hl(q1[1]) + 0.05, q1[1]], [q0[0], hl(q0[1]) + 0.05, q0[1]], STR, awR);   // stříška
      K.tri('X', Fd, [u, y0, hb], [p0[0], y0, p0[1]], [p1[0], y0, p1[1]], S, [0.35, 1, 0, 0]);
      K.quad('X', Fd, [p0[0], y0 - 0.02, p0[1]], [p1[0], y0 - 0.02, p1[1]], [u + (p1[0] - u) * 0.82, y0 - 0.02, hb + (p1[1] - hb) * 0.82], [u + (p0[0] - u) * 0.82, y0 - 0.02, hb + (p0[1] - hb) * 0.82], RM);
    }
    K.quad('X', Fd, [u - r, y0 - 0.02, hb - 0.08], [u + r, y0 - 0.02, hb - 0.08], [u + r, y0 - 0.02, hb], [u - r, y0 - 0.02, hb], RM);
  }

  // západní křídlo: hřeben podél t, jižní konec valba, severní konec zasunutý do střechy severního křídla
  const GW = G.sub((W0 + W1) / 2, 0, Math.PI / 2);                  // s' = t, t' = −s
  const hwW = (W1 - W0) / 2;
  mansarda(GW, WT0, 7.4, -hwW, hwW, E, K1, V1, 2.9, STR, ['valba', 'nic']);
  // severní křídlo: západní konec štít, východní valba
  mansarda(G, W0, NE, N0, N1, E, K1, V1, 3.6, STR, ['stit', 'valba']);
  // severní rizalit (do zahrady): menší mansarda s valbou na severu
  {
    const GR = G.sub(0, (N1 + RT) / 2, Math.PI / 2);                 // s' = t, t' = −s
    mansarda(GR, -(RT - N1) / 2 - 3.5, (RT - N1) / 2, -R1, R1, E, K1, V1, 3.2, STR2, ['nic', 'valba']);
  }
  // volská oka: západní fasáda (mimo štít), nádvorní strana západního křídla, jižní čelo
  for (let i = 0; i < 6; i++) oko(G.sub(W0, N0 - 2.4 - i * 3.0, -Math.PI / 2), 0, E);
  for (let i = 0; i < 5; i++) oko(G.sub(W1, -14.5 + i * 3.1, Math.PI / 2), 0, E);
  for (const s of [-13.0, -10.5, -8.0]) oko(G.sub(s, WT0, 0), 0, E);
  // sedlové vikýře na nádvorní straně severního křídla
  for (const s of [-1.5, 3.5, 8.5, 13.0]) K.vikyr(G, s, N0 + 0.3, Math.PI, 1.3, 1.6, E + 0.6, 1.7, ZED, STR2, { ram: RAM });
  for (const s of [-12.5, -9.0]) K.vikyr(G, s, N1 - 0.3, 0, 1.1, 1.4, E + 0.6, 1.4, ZED, STR2, { ram: RAM });
  // komíny
  for (const [s, t, v] of [[-7.6, 6.2, 15.6], [8.0, 9.6, 15.4], [-11.5, -12.0, 14.0]]) {
    K.box(G, s - 0.45, s + 0.45, t - 0.6, t + 0.6, E + 2, v, '#ddd3c6');
    K.box(G, s - 0.55, s + 0.55, t - 0.7, t + 0.7, v, v + 0.25, '#8b8580');
  }

  // ---------- ohradní zeď s pilíři a kovaným plotem (jih a východ k silnici, západ podél fasády) ----------
  const plot = (A, B, pilire = true) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ang = Math.atan2(B[1] - A[1], B[0] - A[0]);
    const n = Math.max(1, Math.round(L / 3.4)), Z = G.sub(A[0], A[1], ang);
    for (let i = 0; i < n; i++) {
      const u0 = L * i / n, u1 = L * (i + 1) / n, z0 = Math.min(K.vyskaF(Z, u0, 0), K.vyskaF(Z, u1, 0));
      K.box(Z, u0, u1, -0.15, 0.15, z0 - 0.5, z0 + 0.6, BILA);
      K.box(Z, u0, u1, -0.03, 0.03, z0 + 1.65, z0 + 1.75, ZELEZO);
      for (let u = u0 + 0.25; u < u1 - 0.1; u += 0.45) K.box(Z, u - 0.02, u + 0.02, -0.02, 0.02, z0 + 0.6, z0 + 1.75, ZELEZO);
    }
    if (pilire) for (let i = 0; i <= n; i++) {
      const u = L * i / n, z0 = K.vyskaF(Z, u, 0);
      K.box(Z, u - 0.25, u + 0.25, -0.25, 0.25, z0 - 0.5, z0 + 1.95, BILA);
      K.box(Z, u - 0.3, u + 0.3, -0.3, 0.3, z0 + 1.95, z0 + 2.1, LEM);
    }
  };
  plot([-17.3, -25.8], [14.1, -25.3]);
  plot([14.1, -25.3], [15.3, N0 - 0.2]);
  plot([-18.8, 18.3], [-17.3, -25.8], false);
}
