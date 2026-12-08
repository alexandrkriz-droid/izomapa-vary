// Vojenský lázeňský ústav (Mlýnské nábřeží 574), 1855, nástavba posledního patra 20. stol. Model podle fotek z Commons (dnešní stav
// od řeky, z nároží u mostu a z výšky, pohlednice 1906), ortofota a laseru DMP 1G.
// Rámec K.F: +s = k SZ (park), −s = k JV (most a Lázně III), −t = k SV (Teplá, hlavní vchod), +t = k JZ (k divákovi mapy).
// Hmota: čtyřkřídlý blok kolem dvora (vnější obrys ~56 × 50 m), 4 podlaží, valbová střecha po obvodu (plech, modrošedá),
// nárožní rizality s trojúhelníkovými frontony na obou stranách nároží, střední rizalit s frontonem na SV (vchod) a JZ straně,
// před JZ průčelím nízká přízemní přístavba s plochou střechou (ortofoto). Ve dvoře schodišťové výstupky (z dat).
// Výšky nad M.g: laser medián 21.8, p98 24.1 m → okap ~18.6 m, hřeben ~24 m.
export default function (M, K) {
  const F = K.F;
  const ZED = '#e9e0c7', RIMSA = '#f3eddd', CERV = '#b86a54', SOKL = '#ddcdbd', STRECHA = '#5f758b', STRECHA2 = '#566b80';
  const SKLO = '#4b5868', SKLO2 = '#33404e', DVERE = '#b58a42';
  const E = 18.6, V = 5.4, PR = 0.35;                         // okap, výška střechy, předstup rizalitů
  const s0 = -28.1, s1 = 28.05, t0 = -27.45, t1 = 22.7;        // vnější obrys
  const c0 = -15.5, c1 = 15.55, d0 = -13.3, d1 = 10.1;        // dvůr

  const quadZ = (G, A, B, h0, h1, col, k = 0) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    K.quad('X', G, [A[0] + n[0] * k, A[1] + n[1] * k, h0], [B[0] + n[0] * k, B[1] + n[1] * k, h0], [B[0] + n[0] * k, B[1] + n[1] * k, h1], [A[0] + n[0] * k, A[1] + n[1] * k, h1], col);
  };
  // vodorovný pás (kordon, římsa) na zdi A -> B, předstup od
  const pas = (A, B, h, v, od, col) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    const Q = (P, k, z) => [P[0] + n[0] * k, P[1] + n[1] * k, z];
    K.quad('X', F, Q(A, od, h), Q(B, od, h), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', F, Q(A, 0, h + v), Q(B, 0, h + v), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', F, Q(A, 0, h), Q(B, 0, h), Q(B, od, h), Q(A, od, h), K.sv(col, 0.8));
  };
  // fasáda jednoho úseku zdi A -> B (rizalit nebo mezilehlá část)
  const fasada = (A, B, vid, o = {}) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const zp = { sirka: 1.3, okraj: o.okraj ?? 1.3, sklo: SKLO, parapet: false, ramS: 0.13 };
    if (o.pocet) zp.pocet = o.pocet; else zp.rozestup = 3.25;
    const ram = vid ? RIMSA : null;
    // přízemí (bosáž), nad ním kordon s červenou linkou
    if (!o.bezPrizemi) K.okna(F, A, B, { ...zp, rady: [[1.5, 3.7]], oblouk: vid ? 'pul' : 0, ram, sklo: SKLO2, vynech: o.vynechP });
    if (vid) K.pasy(F, A, B, 0.9, 5.0, 0.55, K.sv(SOKL, 0.88));
    // 1. a 2. patro s půlkruhovými záklenky, 3. patro (nástavba) pravoúhlá okna
    K.okna(F, A, B, { ...zp, rady: [[6.7, 9.0]], oblouk: vid ? 'pul' : 0, ram });
    K.okna(F, A, B, { ...zp, rady: [[10.7, 12.6]], oblouk: vid ? 'seg' : 0, ram });
    K.okna(F, A, B, { ...zp, sirka: 1.15, rady: [[15.1, 16.9]], ram });
    if (vid && o.rizalit) {                                         // klenáky / frontonky nad okny piana nobile (červené oblouky)
      K.okna(F, A, B, { ...zp, sirka: 1.7, rady: [[9.85, 10.0]], oblouk: 'seg', sklo: CERV, ram: null, od: 0.08, sviti: 0 });
    }
    pas(A, B, 0, 0.9, 0.08, SOKL);
    pas(A, B, 5.0, 0.45, 0.18, RIMSA);
    pas(A, B, 4.85, 0.15, 0.06, CERV);
    pas(A, B, 6.35, 0.18, 0.1, RIMSA);
    pas(A, B, 13.7, 0.55, 0.3, RIMSA);
    pas(A, B, 13.55, 0.15, 0.08, CERV);
    pas(A, B, E - 0.85, 0.85, 0.6, RIMSA);
    pas(A, B, E - 1.05, 0.2, 0.12, CERV);
    if (o.rizalit && vid) K.pilastry(F, A, B, [0.45, L - 0.45], 0.7, 0.18, 5.45, 13.7, RIMSA);
  };

  // ===== 1) vnější fasády: úseky (nárožní rizality 9.8 m, střední rizality na SV a JZ) =====
  const RW = 9.8;
  const steny = [
    { A: [s0, t0], B: [s1, t0], stred: [-6.3, 6.2] },          // SV (Teplá, vchod)
    { A: [s1, t0], B: [s1, t1], stred: null },                 // SZ (park)
    { A: [s1, t1], B: [s0, t1], stred: [-5.5, 5.4] },          // JZ (k divákovi)
    { A: [s0, t1], B: [s0, t0], stred: null },                 // JV (most)
  ];
  const kd = F.kDivakovi;
  const rizality = [];
  for (const st of steny) {
    const { A, B } = st, L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const P = (u, k = 0) => [A[0] + d[0] * u + n[0] * k, A[1] + d[1] * u + n[1] * k];
    const vid = n[0] * kd[0] + n[1] * kd[1] > -0.1;
    // úseky podél stěny
    const us = [[0, RW, 'r']];
    if (st.stred) {
      // poloha středu rizalitu v u
      const uc = st.stred.map((q) => (Math.abs(d[0]) > 0.5 ? (q - A[0]) * d[0] : (q - A[1]) * d[1])).sort((a, b) => a - b);
      us.push([RW, uc[0], 'w'], [uc[0], uc[1], 'c'], [uc[1], L - RW, 'w']);
    } else us.push([RW, L - RW, 'w']);
    us.push([L - RW, L, 'r']);
    for (const [u0, u1, typ] of us) {
      const k = typ === 'w' ? 0 : PR, Aa = P(u0, k), Bb = P(u1, k);
      if (typ !== 'w') {
        K.hranol(F, [P(u0), P(u1), P(u1, PR), P(u0, PR)], K.dno, E, ZED, { vicko: false });
      }
      quadZ(F, P(u0), P(u1), K.dno, E, ZED);
      fasada(Aa, Bb, vid, { pocet: typ === 'w' ? 0 : typ === 'r' ? 2 : 3, rizalit: typ !== 'w', okraj: typ === 'w' ? 1.6 : typ === 'r' ? 2.2 : 1.5, vynechP: typ === 'c' && st.stred && st.stred[0] === -6.3 ? [0, 1, 2] : null, bezPrizemi: typ === 'c' && st.stred && st.stred[0] === -5.5 });
      if (typ !== 'w') rizality.push({ Aa, Bb, n, d, w: u1 - u0, P, uc: (u0 + u1) / 2 });
      if (typ === 'r') {                                              // nárožní rizalit: ve středové ose nika se sochou a reliéfní deska
        const um = (u1 - u0) / 2, Gm = F.sub(...P((u0 + u1) / 2, PR), Math.atan2(d[1], d[0]));
        K.okna(F, Aa, Bb, { pozice: [um], pocet: 1, sirka: 1.0, rady: [[6.6, 8.9]], oblouk: 'pul', sklo: K.sv(ZED, 0.82), ram: vid ? RIMSA : null, ramS: 0.12, parapet: false, sviti: 0 });
        if (vid) K.socha(Gm, 0, -0.25, 6.7, 1.9, '#f4f0e6', { a: Math.PI });
        K.box(Gm, -0.7, 0.7, -0.12, 0.02, 10.6, 12.6, RIMSA);
        K.box(Gm, -0.65, 0.65, -0.12, 0.02, 1.6, 3.6, RIMSA);
      }
    }
    // hlavní vchod: tři zlaté portály v půlkruhu (SV, foto 01, 07)
    if (st.stred && st.stred[0] === -6.3) {
      for (const du of [-3.1, 0, 3.1]) K.dvere(F, P(0, PR), P(L, PR), -s0 + du, 1.7, 4.2, { oblouk: 'pul', barva: DVERE, ram: RIMSA, ramS: 0.22 });
    }
  }
  // frontony nad rizality (trojúhelník s oculem) a sedlové střechy za nimi
  for (const r of rizality) {
    K.stit(F, r.Aa, r.Bb, E, 3.3, ZED, 'troj', { tl: 0.5, od: -0.2, lem: RIMSA });
    const c = r.P(r.uc, PR), G = F.sub(c[0], c[1], Math.atan2(r.n[1], r.n[0]));
    K.okna(G, [0.4, r.w * 0.2], [0.4, -r.w * 0.2], { pocet: 1, sirka: 0.8, rady: [[E + 0.9, E + 1.6]], oblouk: 'pul', sklo: SKLO2, ram: RIMSA, ramS: 0.12, parapet: false, od: 0.05 });
    K.sedlo(G, -7.0, 0.1, -r.w / 2, r.w / 2, E, 3.3, STRECHA, { osa: 's', presah: 0.35, stit: false, tasky: false });
  }

  // ===== 2) dvorní zdi (se schodišťovými výstupky z dat) =====
  const dvur = [[c0, d0], [c1, d0], [c1, -2.7], [12.0, -2.7], [12.0, 3.4], [c1, 3.4], [c1, d1], [c0, d1], [c0, 3.3], [-12.0, 3.3], [-12.0, -2.7], [c0, -2.7]];
  const dvurCW = dvur.slice().reverse();
  for (let i = 0; i < dvurCW.length; i++) {
    const A = dvurCW[i], B = dvurCW[(i + 1) % dvurCW.length];
    K.zed(F, A, B, K.dno, E, ZED, 11);
    pas(A, B, E - 0.6, 0.6, 0.35, RIMSA);
  }
  // sedlové stříšky schodišťových výstupků
  K.sedlo(F, 12.0, c1 + 1.5, -2.7, 3.4, E, 2.4, STRECHA, { osa: 's', presah: 0.3, stit: ZED, tasky: false });
  K.sedlo(F, c0 - 1.5, -12.0, -2.7, 3.3, E, 2.4, STRECHA, { osa: 's', presah: 0.3, stit: ZED, tasky: false });

  // ===== 3) valbová střecha kolem dvora (vnější i vnitřní valby v nárožích) =====
  {
    const p = 0.45, H = E + V;
    const O = [[s0 - p, t0 - p], [s1 + p, t0 - p], [s1 + p, t1 + p], [s0 - p, t1 + p]];
    const I = [[c0 + p, d0 + p], [c1 - p, d0 + p], [c1 - p, d1 - p], [c0 + p, d1 - p]];
    const Rr = [[(s0 + c0) / 2, (t0 + d0) / 2], [(s1 + c1) / 2, (t0 + d0) / 2], [(s1 + c1) / 2, (t1 + d1) / 2], [(s0 + c0) / 2, (t1 + d1) / 2]];
    const hO = E - 0.3, hI = E - 0.3;
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      K.quad('R', F, [...O[i], hO], [...O[j], hO], [...Rr[j], H], [...Rr[i], H], STRECHA);
      K.quad('R', F, [...Rr[i], H], [...Rr[j], H], [...I[j], hI], [...I[i], hI], STRECHA2);
    }
    // hřebenové lišty
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.tram(F, [...Rr[i], H + 0.05], [...Rr[j], H + 0.05], 0.25, 0.15, '#4d6073'); }
    // komíny a výlezy (ortofoto)
    for (const [s, t] of [[-21.8, -8], [-21.8, 8], [21.8, -8], [21.8, 8], [-8, -20.3], [8, -20.3], [-8, 16.4], [8, 16.4]]) {
      K.box(F.sub(s, t), -0.45, 0.45, -0.45, 0.45, H - 1.6, H + 1.1, '#d9cfbb', { top: '#5a554e' });
    }
  }

  // ===== 4) přízemní přístavba před JZ průčelím (plochá střecha, ortofoto) =====
  {
    const a0 = -5.5, a1 = 5.4, b0 = t1 + PR, b1 = 27.6, Hn = 4.6;
    const Pn = [[a0, b0], [a1, b0], [a1, b1], [a0, b1]];
    K.hranol(F, Pn, K.dno, Hn, ZED, { vicko: '#c9c4b8' });
    K.box(F, a0 - 0.15, a1 + 0.15, b0, b1 + 0.15, Hn - 0.5, Hn + 0.15, RIMSA, { top: '#bdb7aa' });
    pas([a1, b1], [a0, b1], 0, 0.8, 0.06, SOKL);
    K.okna(F, [a1, b1], [a0, b1], { rady: [[1.3, 3.5]], pocet: 3, sirka: 1.3, okraj: 1.6, oblouk: 'pul', sklo: SKLO2, ram: RIMSA, ramS: 0.13, parapet: false });
    K.okna(F, [a0, b1], [a0, b0], { rady: [[1.3, 3.5]], pocet: 1, sirka: 1.2, sklo: SKLO2, ram: RIMSA, parapet: false });
    K.okna(F, [a1, b0], [a1, b1], { rady: [[1.3, 3.5]], pocet: 1, sirka: 1.2, sklo: SKLO2, ram: RIMSA, parapet: false });
  }
}
