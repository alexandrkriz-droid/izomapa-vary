// Dům Monplaisir (Zámecký vrch 414/21), úzký okrový novorenesanční činžák ve svahu. Modelář: modelar-t.
// Podle vlastních fotek uživatele (monplaisir-01: průčelí do ulice, 02: šikmo zdola s jižním bokem, 03: arkýř zdola),
// ortofota ČÚZK a laseru DMP 1G. Průčelí je krátká východní strana do ulice (vpravo = sever = sousední zelený dům),
// dům jde 21 m do svahu k západu. Terén mapy: u průčelí ~2,3 m pod M.g, vzadu ~4 m nad M.g; výšky měřeny od ulice:
// bosované přízemí (2 půlkruhová okna, vchod v oblouku vpravo), 1. patro okna v edikulách se segmentovým nástavcem,
// 2. patro trojúhelníkové frontony, 3. patro sdružená okna, římsa s konzolami ~16,6 m nad ulicí (laser u průčelí 17–20 m).
// Nad vchodem konzolový arkýř (mušle) přes 1.–3. patro, nad římsou červená kupolka s vikýřem a nástavcem; vlevo malý
// vikýř s trojúhelníkovým štítem. Jižní bok (k divákovi mapy) podle fotky 02: bosáž a okna jako průčelí, ve svahu se spodní
// okna vynechávají. Zadní (západní) strana bez fotek: jednoduše. Severní strana = štítová zeď k sousedovi. Nápis vynechán.
// Rámec: K.svet (s = východ, t = sever), světové souřadnice z jsonu přes posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const S = K.svet, D = K.dno;
  const ZED = '#c6a671', DET = '#d8c194', BOS = '#b49566', SOKL = '#97866b', SKLO = '#3c4652', RAM = '#efeadf';
  const TASKY = '#9a4a33', KUP = '#a54b37', ZADNI = '#bfa173';
  const hF = -2.3, z = (h) => hF + h;                                   // výška ulice u průčelí (vůči M.g), výšky od ulice
  const CORN = z(16.6), MH = z(19.4), TOP = z(22.0);

  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k], dif = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const un = (v) => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l]; };
  const seg = (P0, P1) => { const L = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), a = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]); return { L, a, G: S.sub(P0[0], P0[1], a) }; };
  const pt = (A, B, u) => add(A, un(dif(B, A)), u);
  const rimsaU = (A, B, h, v, p, col, ext = [0, 0]) => { const { L, G } = seg(A, B); K.box(G, -ext[0], L + ext[1], -p, 0.02, h, h + v, col, { top: K.sv(col, 1.04) }); };
  const okno = (A, B, u, h0, h1, o = {}) => K.okna(S, A, B, { pozice: [u], pocet: 1, sirka: 1.2, rady: [[h0, h1]], sklo: SKLO, ram: DET, ramS: 0.14, pricle: RAM, sviti: 0.3, ...o });
  const teren = (A, B, u) => { const p = pt(A, B, u), d = un(dif(B, A)); return K.vyskaF(S, p[0] + d[1] * 0.5, p[1] - d[0] * 0.5); };

  // ---------- půdorys a hmota ----------
  const E1 = w(1419.0, 1090.1), E2 = w(1417.08, 1099.92), NW = w(1396.41, 1094.99), SW = w(1398.83, 1084.97), SEc = w(1418.7, 1089.67);
  const P = [E1, E2, NW, SW, SEc];                                      // proti směru hodin
  K.hranol(S, P, D, z(0.8), SOKL, { vicko: false });
  K.hranol(S, P, z(0.8), CORN, ZED, { vicko: false });
  K.zed(S, E2, NW, z(0.8), CORN, K.sv(ZED, 0.95), 5);                  // štítová zeď k sousedovi
  K.zed(S, NW, SW, z(0.8), CORN, ZADNI, 5);

  // ---------- římsy po obvodu (průčelí + jižní bok) ----------
  for (const [A, B] of [[E1, E2], [SW, SEc], [SEc, E1]]) {
    K.pasy(S, A, B, z(0.8), z(5.0), 0.55, BOS);                        // bosáž přízemí
    rimsaU(A, B, z(5.0), 0.55, 0.35, DET, [0.1, 0.1]);
    rimsaU(A, B, z(13.35), 0.22, 0.14, DET);
    rimsaU(A, B, z(15.95), 0.65, 0.6, DET, [0.6, 0.6]);               // hlavní římsa
    const { L, G } = seg(A, B);
    for (let u = 0.45; u < L - 0.3; u += 0.9) K.box(G, u - 0.12, u + 0.12, -0.4, 0.02, z(15.5), z(15.95), DET);   // konzoly
  }
  rimsaU(NW, SW, CORN - 0.4, 0.4, 0.3, DET);

  // výzdoba jedné osy (u na zdi A -> B): edikula v 1. patře, trojúhelníkový fronton ve 2., sdružená okna ve 3.
  const osa = (A, B, u, prizemi, tz = -99) => {
    const { G } = seg(A, B);
    if (prizemi && z(1.5) > tz + 0.4) okno(A, B, u, z(1.5), z(3.5), { oblouk: 'pul', sirka: 1.3, ram: K.sv(BOS, 1.1), ramS: 0.2 });
    if (z(6.6) > tz + 0.4) {
      okno(A, B, u, z(6.6), z(8.7), { ram: null });
      K.pilastry(S, A, B, [u - 0.85, u + 0.85], 0.24, 0.14, z(6.2), z(9.0), DET);
      K.box(G, u - 1.08, u + 1.08, -0.24, 0.02, z(6.05), z(6.3), DET);
      K.box(G, u - 1.08, u + 1.08, -0.24, 0.02, z(9.0), z(9.25), DET);
      K.stit(S, pt(A, B, u - 0.95), pt(A, B, u + 0.95), z(9.25), 0.6, DET, 'pul', { tl: 0.22, od: 0.0, rimsa: false });
    }
    if (z(10.4) > tz + 0.4) {
      okno(A, B, u, z(10.4), z(12.3), { ramS: 0.16 });
      K.stit(S, pt(A, B, u - 0.9), pt(A, B, u + 0.9), z(12.45), 0.6, DET, 'troj', { tl: 0.2, od: 0.0, rimsa: false });
    }
    okno(A, B, u - 0.42, z(13.9), z(15.35), { sirka: 0.62, ramS: 0.1 });
    okno(A, B, u + 0.42, z(13.9), z(15.35), { sirka: 0.62, ramS: 0.1 });
  };

  // ---------- průčelí do ulice (E1 -> E2, od jihu k severu) ----------
  {
    const { G } = seg(E1, E2);
    for (const u of [1.75, 4.0]) osa(E1, E2, u, true);
    // vchod v oblouku pod arkýřem, schody
    K.dvere(S, E1, E2, 7.65, 1.6, z(3.7), { oblouk: 'pul', h0: z(0.35), barva: '#4a3426', ram: K.sv(BOS, 0.9), ramS: 0.3 });
    K.box(G, 6.6, 8.7, -0.9, 0.02, D, z(0.35), SOKL);
    // arkýř: konzola (mušle), tělo přes 1.–3. patro, nad římsou tambur s kupolkou
    const a0 = 5.9, a1 = 9.4, ac = 7.65, f = -0.85;
    K.box(G, a0 - 0.1, a1 + 0.1, -0.95, 0.02, z(5.0), z(5.7), DET);
    K.box(G, a0 + 0.4, a1 - 0.4, -0.7, 0.02, z(4.4), z(5.0), DET);
    K.box(G, ac - 0.35, ac + 0.35, -0.35, 0.02, z(3.8), z(4.6), DET);   // kartuš nad vchodem
    K.box(G, a0, a1, f, 0.02, z(5.7), z(17.7), ZED);
    const A2 = [a0, f - 0.02], B2 = [a1, f - 0.02];
    K.pilastry(G, A2, B2, [0.3, 3.2], 0.3, 0.14, z(5.9), z(15.9), DET);
    K.okna(G, A2, B2, { pozice: [ac - a0], pocet: 1, sirka: 1.4, rady: [[z(6.6), z(8.4)]], oblouk: 'pul', sklo: SKLO, ram: DET, ramS: 0.16, pricle: RAM, sviti: 0.3 });
    K.okna(G, A2, B2, { pozice: [ac - a0], pocet: 1, sirka: 1.3, rady: [[z(10.4), z(12.3)]], sklo: SKLO, ram: DET, ramS: 0.16, pricle: RAM, sviti: 0.3 });
    K.stit(G, [ac - 1.0, f - 0.02], [ac + 1.0, f - 0.02], z(12.45), 0.75, DET, 'pul', { tl: 0.22, od: 0.0, rimsa: false });
    K.okna(G, A2, B2, { pozice: [ac - a0 - 0.45, ac - a0 + 0.45], pocet: 2, sirka: 0.65, rady: [[z(14.0), z(15.2)]], oblouk: 'pul', sklo: SKLO, ram: DET, ramS: 0.1, sviti: 0.3 });
    for (const [h, v] of [[z(9.6), 0.3], [z(13.35), 0.22], [z(15.95), 0.65], [z(17.4), 0.3]]) K.box(G, a0 - 0.25, a1 + 0.25, f - 0.4, 0.02, h, h + v, DET);
    for (const s of [a0, a1]) K.okna(G, ...(s === a0 ? [[a0, 0], [a0, f]] : [[a1, f], [a1, 0]]), { pocet: 1, sirka: 0.45, okraj: 0.2, rady: [[z(10.4), z(12.3)], [z(14.0), z(15.2)]], sklo: SKLO, ram: null, parapet: false, sviti: 0.2 });
    // kupolka s vikýřem (lucernou) a nástavcem
    const kc = [ac, 0.6];
    K.rotace(G, kc[0], kc[1], z(17.7), [[1.75, 0], [1.72, 0.35], [1.55, 1.2], [1.2, 1.9], [0.65, 2.3], [0.2, 2.45]], 8, KUP, { rot: Math.PI / 8 });
    K.box(G, ac - 0.6, ac + 0.6, -1.2, 0.6, z(17.8), z(19.9), ZED);
    K.okna(G, [ac - 0.6, -1.22], [ac + 0.6, -1.22], { pocet: 1, sirka: 0.7, rady: [[z(18.2), z(19.3)]], oblouk: 'pul', sklo: SKLO, ram: DET, ramS: 0.08, parapet: false, sviti: 0.25 });
    K.stit(G, [ac - 0.75, -1.2], [ac + 0.75, -1.2], z(19.9), 0.6, DET, 'troj', { tl: 0.3, od: -0.1 });
    K.sedlo(G, ac - 0.6, ac + 0.6, -0.95, 0.6, z(19.9), 0.55, KUP, { osa: 't', presah: 0.08, stit: false });
    K.valec(G, ac, kc[1], 0.1, z(20.05), z(20.8), 6, '#6b6e70');
    K.koule(G, ac, kc[1], z(20.8), 0.18, '#6b6e70');
    // malý vikýř s trojúhelníkovým štítem nad levou částí
    const u = 2.9;
    K.box(G, u - 0.7, u + 0.7, 0.2, 2.3, CORN, z(18.4), ZED);
    K.okna(G, [u - 0.7, 0.18], [u + 0.7, 0.18], { pocet: 1, sirka: 0.75, rady: [[z(16.9), z(18.1)]], sklo: SKLO, ram: DET, ramS: 0.08, parapet: false, sviti: 0.25 });
    K.stit(G, [u - 0.85, 0.2], [u + 0.85, 0.2], z(18.4), 0.65, DET, 'troj', { tl: 0.3, od: -0.1 });
    K.sedlo(G, u - 0.7, u + 0.7, 0.4, 2.3, z(18.4), 0.6, TASKY, { osa: 't', presah: 0.1, stit: false });
  }

  // ---------- jižní bok (SW -> SEc, k divákovi mapy) ----------
  {
    const { L } = seg(SW, SEc);
    for (let u = L - 1.8; u > 1.2; u -= 2.85) osa(SW, SEc, u, true, teren(SW, SEc, u));
  }
  // ---------- zadní strana do svahu (NW -> SW) ----------
  {

    K.okna(S, NW, SW, { pocet: 3, okraj: 1.6, sirka: 1.1, rady: [[z(10.4), z(12.3)], [z(13.9), z(15.3)]], sklo: SKLO, ram: K.sv(ZADNI, 1.08), ramS: 0.12, pricle: RAM, sviti: 0.3 });
  }

  // ---------- střecha: mansarda (tašky), štítová zeď k sousedovi svisle ----------
  {
    const F = K.F, Q = P.map(([x, y]) => F.st(x, y));
    const s0 = Math.min(...Q.map((q) => q[0])), s1 = Math.max(...Q.map((q) => q[0])), t0 = Math.min(...Q.map((q) => q[1])), t1 = Math.max(...Q.map((q) => q[1]));
    K.mansarda(F, s0 + 0.15, s1 - 0.15, t0 + 0.15, t1 - 0.05, CORN, MH - CORN, 1.0, TOP - MH, TASKY, { presah: 0.1 });
    // komíny
    for (const [s, t] of [[-4.5, 1.0], [2.0, -1.0], [-8.5, -0.8]]) K.box(F, s - 0.35, s + 0.35, t - 0.45, t + 0.45, MH, TOP + 0.8, '#94563f', { top: '#7a4a38' });
  }
}
