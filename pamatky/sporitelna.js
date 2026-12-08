// Spořitelna (Divadelní náměstí 243), secesně-historizující budova s kupolí, kolem 1905. Model podle fotek z Commons
// (průčelí 01, 08, šikmo 07, pohlednice 03), ortofota a laseru DMP 1G.
// Rámec K.svet (s = východ, t = sever, souřadnice čtverce). Hlavní průčelí míří k SZ (k mostu přes Teplou): levé křídlo
// 3 osy, střední rizalit s portálem, balkonem, velkým obloukovým oknem s hodinami a půlkruhovým štítem „SPARKASSE“,
// pravé křídlo 2 osy, zkosené nároží a boční fasáda k Z (parkoviště). Za štítem měděná kupole s lucernou.
// Mansardová břidlicová střecha s vikýři, plochý vršek, vzadu prosklený světlík nad halou (ortofoto).
// Výšky nad M.g: římsa ~17 m (poměr k šířce průčelí na fotkách 01 a 08), mansarda ~21,3 m (laser medián 21,8),
// kupole s lucernou ~27 m (laser max 26,9 m nad místem kupole), hrot ~28,5 m.
export default function (M, K) {
  const F = K.svet;
  const ZED = '#e5d6ac', OKR = '#f1e8cf', PRIZ = '#dccda4', SOKL = '#9d947f', BRID = '#4e5763', BRID2 = '#5b6470';
  const MED = '#7ea595', MED2 = '#6c9283', SKLO = '#3f4b59', SKLO2 = '#2d3540', DREVO = '#6a4a30', NAPIS = '#3a4048';
  const E = 17.0, HM = 21.3, H0 = 5.0;

  const P = K.pudorys(0, F, 0.35);
  const H = K.hrany(F, P);
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];   // světové (json) -> místní
  const len = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const bodNa = (A, B, u) => { const L = len(A, B); return [A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L]; };

  // hlavní průčelí (z dat): od SV souseda k nároží, vnějšek vpravo = SZ
  // průčelí je v datech lomené: levé křídlo (E1) je o ~1 m zapuštěné za čarou pravé části (E2); osa průčelí = přímka E2
  const E1A = w(1515.86, 869.37), E1B = w(1507.79, 860.62), FB = w(1498.69, 853.83), E2A = w(1505.36, 861.06);
  const FL = 23.2, d2 = [(FB[0] - E2A[0]) / len(E2A, FB), (FB[1] - E2A[1]) / len(E2A, FB)];
  const FA = [FB[0] - d2[0] * FL, FB[1] - d2[1] * FL];
  const nF = [d2[1], -d2[0]];
  const R0 = 9.6, R1 = 16.6, RV = 0.45;                       // rizalit (u od SV konce), předstup

  // ===== 1) hmota =====
  K.hranol(F, P, K.dno, 0.8, SOKL, { vicko: false });
  K.hranol(F, P, 0.8, H0, PRIZ, { vicko: false });
  K.hranol(F, P, H0, E, ZED, { vicko: false });
  K.rimsa(F, P, H0 - 0.35, 0.45, 0.25, OKR);
  K.rimsa(F, P, E - 0.75, 0.75, 0.6, OKR);
  K.rimsa(F, P, 8.9, 0.15, 0.1, OKR);

  // fasády: okna po osách (u = pozice os)
  const fasada = (A, B, poz, vid) => {
    const ram = vid ? OKR : null, z = { pozice: poz, pocet: poz.length, sklo: SKLO, parapet: false, ramS: 0.17 };
    K.okna(F, A, B, { ...z, sirka: 1.7, rady: [[0.9, 4.0]], sklo: SKLO2, ram: vid ? '#7a5636' : null, ramS: 0.12 });   // výlohy v dřevěných rámech
    K.okna(F, A, B, { ...z, sirka: 1.25, rady: [[6.0, 8.4]], ram });
    K.okna(F, A, B, { ...z, sirka: 1.3, rady: [[9.7, 11.6]], oblouk: vid ? 'pul' : 0, ram, pricle: vid ? '#e9e0c8' : false });
    K.okna(F, A, B, { ...z, sirka: 1.25, rady: [[13.0, 15.1]], ram });
    if (vid) {
      K.pasy(F, A, B, 0.8, H0 - 0.4, 0.55, K.sv(PRIZ, 0.88));
      const L = len(A, B), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ang = Math.atan2(d[1], d[0]);
      for (const u of poz) {                                   // kuželková zábradlí pod obloukovými okny
        const a = bodNa(A, B, u - 0.8), b = bodNa(A, B, u + 0.8);
        K.box(F.sub(a[0], a[1], ang), 0, 1.6, -0.3, 0.02, 9.0, 9.15, OKR);
        K.balustrada(F.sub(a[0], a[1], ang), [0, -0.2], [1.6, -0.2], 9.15, 0.55, OKR, { krok: 0.3, sokl: false });
      }
      // pilastry mezi osami (lizény přes patra)
      const pil = [];
      for (let i = 0; i + 1 < poz.length; i++) pil.push((poz[i] + poz[i + 1]) / 2);
      pil.push(Math.max(0.3, poz[0] - 1.5), Math.min(L - 0.3, poz[poz.length - 1] + 1.5));
      K.pilastry(F, A, B, pil, 0.55, 0.18, H0 + 0.1, E - 0.75, OKR);
    }
  };

  for (const e of H) {
    if (e.L < 2.2) continue;
    if (e.soused > 0.5) continue;                              // štítové zdi u sousedů bez oken
    const naPrucel = Math.abs(e.n[0] - nF[0]) + Math.abs(e.n[1] - nF[1]) < 0.45 && e.L > 6;
    if (naPrucel) continue;                                    // průčelí zvlášť
    const vid = e.divak > -0.2;
    const n = Math.max(1, Math.round((e.L - 1.0) / 3.2)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    if (vid) fasada(e.A, e.B, poz, true);
    else K.okna(F, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.2, rady: [[1.4, 3.6], [6.0, 8.2], [9.7, 11.7], [13.0, 15.0]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== 2) hlavní průčelí k SZ =====
  {
    const kridlaL = [1.7, 4.7, 7.7], kridlaP = [18.5, 21.4];
    const o = (P, k) => [P[0] + nF[0] * k, P[1] + nF[1] * k];
    fasada(o(E1A, 0.02), o(E1B, 0.02), kridlaL, true);
    fasada(o(FA, 0.02), o(FB, 0.02), kridlaP, true);

    // rizalit
    const ra = bodNa(FA, FB, R0), rb = bodNa(FA, FB, R1);
    const RA = [ra[0] + nF[0] * RV, ra[1] + nF[1] * RV], RB = [rb[0] + nF[0] * RV, rb[1] + nF[1] * RV];
    const Pr = [RA, ra, rb, RB].reverse();
    const Prc = K.ccw([[ra[0] - nF[0] * 1.5, ra[1] - nF[1] * 1.5], [rb[0] - nF[0] * 1.5, rb[1] - nF[1] * 1.5], RB, RA]);
    K.hranol(F, Prc, K.dno, 0.8, SOKL, { vicko: false });
    K.hranol(F, Prc, 0.8, H0, PRIZ, { vicko: false });
    K.hranol(F, Prc, H0, E, ZED, { vicko: false });
    K.rimsa(F, Prc, H0 - 0.35, 0.45, 0.3, OKR);
    K.rimsa(F, Prc, 8.9, 0.15, 0.12, OKR);
    const RW = R1 - R0;
    K.pasy(F, RA, RB, 0.8, H0 - 0.4, 0.55, K.sv(PRIZ, 0.88));
    // portál: velký oblouk se třemi dveřmi
    K.okna(F, RA, RB, { pozice: [RW / 2], pocet: 1, sirka: 4.6, rady: [[0.2, 2.9]], oblouk: 'pul', sklo: '#5a4330', ram: OKR, ramS: 0.4, parapet: false, sviti: 0 });
    K.okna(F, RA, RB, { pozice: [RW / 2 - 1.5, RW / 2, RW / 2 + 1.5], pocet: 3, sirka: 1.15, rady: [[0.2, 3.3]], oblouk: 'pul', sklo: DREVO, ram: null, parapet: false, sviti: 0, od: 0.08 });
    // patra: tři okna, balkon s balustrádou
    const tri = [RW / 2 - 1.75, RW / 2, RW / 2 + 1.75];
    K.okna(F, RA, RB, { pozice: tri, pocet: 3, sirka: 1.25, rady: [[6.0, 8.4], [9.7, 12.0]], sklo: SKLO, ram: OKR, ramS: 0.15, parapet: false, pricle: '#e9e0c8' });
    {
      const L = len(RA, RB), d = [(RB[0] - RA[0]) / L, (RB[1] - RA[1]) / L], ang = Math.atan2(d[1], d[0]);
      const G = F.sub(RA[0], RA[1], ang);
      K.box(G, RW / 2 - 2.6, RW / 2 + 2.6, -0.85, 0, 9.0, 9.25, OKR);                      // deska balkonu
      K.balustrada(G, [RW / 2 - 2.5, -0.75], [RW / 2 + 2.5, -0.75], 9.25, 0.9, OKR, { krok: 0.35 });
      // pilastry rizalitu se sochami (hermovky) a sochy andělů na nárožích štítu
      K.pilastry(F, RA, RB, [0.45, RW - 0.45], 0.9, 0.3, 0.8, E - 0.75, OKR);
      for (const u of [0.45, RW - 0.45]) {
        const S = bodNa(RA, RB, u);
        K.socha(F, S[0] + nF[0] * 0.1, S[1] + nF[1] * 0.1, 4.6, 1.6, '#d6ccb4', { a: ang });
        K.box(F.sub(S[0] - nF[0] * 0.3, S[1] - nF[1] * 0.3, ang), -0.6, 0.6, -0.6, 0.6, E, E + 0.8, OKR);
        K.socha(F, S[0] - nF[0] * 0.3, S[1] - nF[1] * 0.3, E + 0.8, 2.3, '#d8d0bd', { a: ang, ruka: true });
      }
    }
    // velké obloukové okno s hodinami, přesahuje do štítu
    K.okna(F, RA, RB, { pozice: [RW / 2], pocet: 1, sirka: 4.4, rady: [[13.0, 14.9]], oblouk: 'pul', sklo: SKLO, ram: OKR, ramS: 0.3, parapet: false });
    K.okna(F, RA, RB, { pozice: [RW / 2 - 1.45, RW / 2 + 1.45], pocet: 2, sirka: 0.18, rady: [[13.0, 16.6]], sklo: OKR, ram: null, parapet: false, sviti: 0, od: 0.08 });
    K.hodiny(F, RA, RB, RW / 2, 15.6, 0.55, { od: 0.12, cifernik: '#f3eedf', ram: OKR });
    // půlkruhový štít nad rizalitem s nápisovou deskou
    K.hranol(F, Prc, E, E + 0.6, ZED, { vicko: ZED });
    K.stit(F, RA, RB, E - 0.1, 3.6, ZED, 'pul', { tl: 0.6, od: -0.3, lem: OKR });
    K.profil(F, RA, RB, [[RW / 2 - 1.9, E + 1.6], [RW / 2 + 1.9, E + 1.6], [RW / 2 + 1.9, E + 2.25], [RW / 2 - 1.9, E + 2.25]], 0.1, NAPIS, { od: 0.32 });
  }

  // ===== 3) mansardová střecha =====
  const Pm = K.pudorys(0, F, 1.1), Pi = K.odsad(Pm, -1.9);
  {
    const A = K.ccw(Pm), n = A.length, aw = [1, F.P(0, 0, HM)[1], F.P(0, 0, E)[1], 0];
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; K.quad('R', F, [...A[i], E - 0.05], [...A[j], E - 0.05], [...Pi[j], HM], [...Pi[i], HM], BRID, aw); }
    K.deska(F, Pi, HM, BRID2, { buf: 'R' });
    K.rimsa(F, Pi, HM - 0.1, 0.18, 0.08, '#878e94');
  }
  // prosklený světlík nad pokladní halou (ortofoto: vzadu uprostřed)
  {
    const G = F.sub(...w(1511.0, 846.0), Math.atan2(nF[1], nF[0]));
    K.sedlo(G, -2.4, 2.4, -3.2, 3.2, HM, 1.1, '#8ea2b0', { osa: 's', presah: 0, stit: '#6f7a84', tasky: false });
  }
  // vikýře s oválnými okny (oeil-de-boeuf) v mansardě průčelí
  {
    const ang = Math.atan2(nF[1], nF[0]) - Math.PI / 2;                       // +t vikýře = ven (k SZ)
    for (const u of [1.7, 4.7, 7.7, 18.5, 21.4]) {
      const S = bodNa(FA, FB, u), k = u < R0 ? 1.9 : 0.9, G = F.sub(S[0] - nF[0] * k, S[1] - nF[1] * k, ang + Math.PI);
      K.box(G, -0.8, 0.8, -1.2, 0.05, E + 0.2, E + 2.0, OKR);
      K.okna(G, [-0.8, -1.2], [0.8, -1.2], { pocet: 1, sirka: 0.8, rady: [[E + 0.7, E + 1.4]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false });
      K.rotace(G, 0, -0.6, E + 2.0, [[0.95, 0], [0.6, 0.4], [0.05, 0.6]], 6, BRID2, { buf: 'R' });
    }
  }
  // komíny
  for (const [x, y] of [[1503.5, 843.0], [1518.0, 857.5], [1514.0, 845.0]]) K.box(F.sub(...w(x, y)), -0.4, 0.4, -0.4, 0.4, HM - 0.3, HM + 1.3, '#d9cfba', { top: '#5a554e' });

  // ===== 4) kupole za štítem =====
  {
    const c = bodNa(FA, FB, (R0 + R1) / 2), D = 4.9;
    const cx = c[0] - nF[0] * D, cy = c[1] - nF[1] * D, r = 3.7;
    const rot = Math.atan2(nF[1], nF[0]) + Math.PI / 8;
    K.jehlan(F, cx, cy, r, r, E - 0.5, HM + 0.4, 8, ZED, { buf: 'X', rot, vicko: false });   // tambur
    K.rimsa(F.sub(cx, cy), Array.from({ length: 8 }, (_, i) => [Math.cos(rot + i / 8 * Math.PI * 2) * r, Math.sin(rot + i / 8 * Math.PI * 2) * r]), HM + 0.2, 0.35, 0.25, OKR);
    const pr = [[r + 0.2, 0], [r * 0.98, 1.0], [r * 0.86, 2.0], [r * 0.62, 3.0], [r * 0.32, 3.7], [1.05, 3.85]];
    K.rotace(F, cx, cy, HM + 0.55, pr, 16, MED, { buf: 'R' });
    // žebra kupole
    for (let i = 0; i < 8; i++) {
      const a = rot + i / 8 * Math.PI * 2, cs = Math.cos(a), sn = Math.sin(a);
      for (let k = 0; k + 1 < pr.length; k++) K.tram(F, [cx + cs * (pr[k][0] + 0.05), cy + sn * (pr[k][0] + 0.05), HM + 0.55 + pr[k][1]], [cx + cs * (pr[k + 1][0] + 0.05), cy + sn * (pr[k + 1][0] + 0.05), HM + 0.55 + pr[k + 1][1]], 0.2, 0.12, MED2);
    }
    // lucerna s okny a malou bání
    const hl = HM + 4.4;
    K.valec(F, cx, cy, 1.05, hl, hl + 1.5, 8, OKR);
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * Math.PI * 2 + Math.PI / 4, G = F.sub(cx, cy, a);
      K.okna(G, [1.07, 0.32], [1.07, -0.32], { pocet: 1, sirka: 0.4, rady: [[hl + 0.25, hl + 1.1]], oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false });
    }
    K.rotace(F, cx, cy, hl + 1.5, [[1.2, 0], [1.0, 0.45], [0.55, 0.9], [0.15, 1.2]], 8, MED, { buf: 'R' });
    K.box(F.sub(cx, cy), -0.05, 0.05, -0.05, 0.05, hl + 2.6, hl + 3.8, '#5d6a64');
    K.koule(F, cx, cy, hl + 2.7, 0.22, '#b49a5a');
  }
}
