// Vzorkovna porcelánky Karla Knolla, Rybáře, Sokolovská 338 (secese, 1905). Modelář: modelar-x.
// Podle fotek z Commons (01 od JJV: věž a jižní křídla, 03 severní průčelí, 05 od rybníka ze SZ, 06 východní průčelí se vstupem),
// ortofota ČÚZK (červené střechy, prosklený jehlanový světlík nad halou, zelená přilba schodišťové věže na jihu, světlé atiky
// průčelí na východě a severu), laseru (p90 9,5 m, max 10,9 m) a textu Wikipedie (hala přes dvě podlaží se světlíkem,
// mansardová střecha, převýšené zdi schodiště s přilbovou střechou, sokl z žulových kvádrů).
// Hmoty: výstavní hala v SV části s ozdobnými trojosými průčelími na východ a sever (pylony s urnami, střední osa s obloukovým
// štítem), nižší západní křídlo s valbou, jižní křídlo se vstupní částí a prohnutou štítovou zdí, schodišťová věž s přilbou na jihu.
// Ozdobná průčelí míří od diváka (S, V); z mapy je vidět hlavně jih (věž) a západ (křídlo). Rámec F: +s ≈ východ, +t ≈ sever.
export default function (M, K) {
  const F = K.F.sub(0, 0, -Math.PI / 2), DNO = K.dno;
  const BILA = '#e3ded0', BILA2 = '#d9d4c5', OZD = '#cdbf99', OZD2 = '#c2b48d', LEM = '#ece6d6', ZULA = '#857b6d';
  const TASKY = '#934638', TASKY2 = '#8a4235', ZELENA = '#4f7a62', SVETLIK = '#a7b3b7', PLECH = '#7f868d';
  const SKLO = '#3d4856', ZELRAM = '#3f5f52', BEDNY = '#7a5c40';
  const SOK = 0.9;
  const obd = (s0, s1, t0, t1) => [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
  const blok = (P, h, zed, o = {}) => {
    K.hranol(F, P, DNO, SOK, ZULA, { vicko: false });
    K.hranol(F, P, SOK, h, zed, { vicko: o.vicko ?? zed });
    if (o.rimsa !== false) K.rimsa(F, P, h - 0.35, 0.35, 0.28, LEM);
  };
  const okna = (A, B, o) => K.okna(F, A, B, { sklo: SKLO, ram: LEM, ramS: 0.13, parapet: true, pricle: LEM, sirka: 1.05, ...o });

  // ===== západní křídlo (přízemní, valba s hřebenem sever–jih) =====
  const W0 = -9.97, W1 = -3.2, EW = 4.4;
  blok(obd(W0, W1, -10.86, 10.85), EW, BILA);
  okna([W0, 10.85], [W0, -10.86], { rady: [[1.6, 3.4]], pocet: 6, okraj: 1.8 });
  okna([W0, -10.86], [W1, -10.86], { rady: [[1.6, 3.4]], pocet: 2, okraj: 1.4 });
  K.valba(F, W0, W1, -10.86, 10.85, EW, 3.2, TASKY, { presah: 0.45 });

  // ===== jižní křídlo se vstupní částí (sedlo podél s), východní čelo s prohnutou zdí =====
  const J1 = -6.4, EJ = 4.9;
  blok(obd(W1, 9.4, -10.86, J1), EJ, BILA);
  okna([2.4, -10.86], [9.4, -10.86], { rady: [[1.6, 3.6]], pocet: 2, okraj: 1.6 });
  K.sedlo(F, W1 - 1.0, 9.4, -10.86, J1, EJ, 2.6, TASKY2, { presah: 0.4, valba: [2.2, 0], stit: BILA });
  {
    const A = [9.4, -10.86], B = [9.4, -5.15], L = 5.71, prof = [[0, EJ]];
    for (let i = 1; i <= 8; i++) { const k = i / 8; prof.push([k * 3.6, EJ + 3.0 * Math.sin(k * Math.PI / 2) ** 1.6]); }
    prof.push([L, EJ + 3.0], [L, EJ]);
    K.profil(F, A, B, prof, 0.45, BILA, { od: -0.45 });
    K.lem(F, A, B, prof.slice(0, -1), ZELENA, 0.2, 0.7, -0.55);
    K.dvere(F, A, B, 3.9, 1.3, 3.3, { h0: SOK, oblouk: 'pul', barva: '#2f3d36', ram: LEM, ramS: 0.18 });
    okna(A, B, { pozice: [1.6], pocet: 1, sirka: 1.4, rady: [[2.0, 3.9]], oblouk: 'pul' });
    K.schody(F.sub(9.4, -6.96, 0), 0, 1.2, -1.0, 1.0, 0, SOK, 3, '#9a948a');
  }

  // ===== schodišťová věž s přilbovou střechou (předstupuje na jihu) =====
  const VC = [-0.2, -10.0], VW = 2.3, EV = 8.4;
  {
    const PV = obd(VC[0] - VW, VC[0] + VW, VC[1] - VW, VC[1] + VW);
    blok(PV, EV, BILA, { vicko: BILA });
    K.rimsa(F, PV, 5.6, 0.25, 0.15, LEM);
    const A = [VC[0] - VW, VC[1] - VW], B = [VC[0] + VW, VC[1] - VW];
    okna(A, B, { rady: [[2.6, 5.0]], pocet: 2, sirka: 0.95, okraj: 1.15 });
    okna(A, B, { rady: [[6.3, 7.1]], pocet: 2, sirka: 0.8, okraj: 1.25, oblouk: 'pul', ram: '#c9a95a', pricle: false });   // kruhová okna (zjednodušeně)
    for (const [a, b] of [[[VC[0] + VW, VC[1] - VW], [VC[0] + VW, VC[1] + VW]], [[VC[0] - VW, VC[1] + VW], [VC[0] - VW, VC[1] - VW]]]) okna(a, b, { rady: [[6.0, 7.4]], pocet: 1, sirka: 0.8 });
    K.pilastry(F, A, B, [0.25, 2 * VW - 0.25], 0.45, 0.06, SOK, EV - 0.35, LEM);
    const r = VW * Math.SQRT2 + 0.35;
    K.rotace(F, VC[0], VC[1], EV, [[1.0, 0], [1.06, 0.06], [0.98, 0.2], [0.82, 0.42], [0.58, 0.64], [0.34, 0.82], [0.14, 0.94], [0.04, 1.0]].map(([a, b]) => [a * r, b * 3.6]), 4, ZELENA, { rot: Math.PI / 4 });
    for (const sg of [-1, 1]) K.vikyr(F, VC[0], VC[1] + sg * 1.25, sg > 0 ? Math.PI : 0, 0.8, 0.5, EV + 0.9, 0.6, ZELENA, ZELENA, { ram: null });
    K.jehlan(F, VC[0], VC[1], 0.12, 0.02, EV + 3.5, EV + 5.2, 6, '#5d6b64', { buf: 'X' });
    K.koule(F, VC[0], VC[1], EV + 3.9, 0.16, '#6f7d75');
  }

  // ===== výstavní hala: zdi, mansarda, prosklený jehlanový světlík =====
  const H0 = W1, H1 = 9.97, HT0 = J1, HT1 = 10.85, EH = 7.6;
  {
    K.hranol(F, obd(H0, 9.4, HT0, HT1), DNO, EH - 0.2, BILA2, { vicko: false });
    const k = 2.3, hm = 9.2, R = [[H0 - 0.3, HT0 - 0.3], [H1 + 0.3, HT0 - 0.3], [H1 + 0.3, HT1 + 0.3], [H0 - 0.3, HT1 + 0.3]];
    const I = [[H0 + k, HT0 + k], [H1 - k, HT0 + k], [H1 - k, HT1 - k], [H0 + k, HT1 - k]];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', F, [...R[i], EH], [...R[j], EH], [...I[j], hm], [...I[i], hm], TASKY, [1, F.P(0, 0, hm)[1], F.P(0, 0, EH)[1], 0]); }
    K.deska(F, I, hm, PLECH, { buf: 'R' });
    const sc = 3.75, tc = 2.1, a = 4.5;
    K.box(F, sc - a - 0.15, sc + a + 0.15, tc - a - 0.15, tc + a + 0.15, hm, hm + 0.3, PLECH);
    K.jehlan(F, sc, tc, a * Math.SQRT2, 0.05, hm + 0.3, hm + 2.0, 4, SVETLIK, { aw: [0.25, 0, 0, 0] });
    for (const [s, t] of [[sc, tc - a], [sc + a, tc]]) K.tram(F, [s, t, hm + 0.3], [sc, tc, hm + 2.0], 0.12, 0.12, PLECH);
  }

  // ===== ozdobná trojosá průčelí haly (východ a sever) =====
  // A -> B po fasádě (vnějšek vpravo), pylony na čtyřech místech, střední osa vyšší s obloukovým štítem
  const pruceli = (A, B) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ang = Math.atan2(d[1], d[0]);
    const G = F.sub(A[0], A[1], ang);                                  // u = 0..L podél, v < 0 ven
    const u1 = L * 0.33, u2 = L * 0.67;
    K.box(G, 0, L, -0.35, 0.3, DNO, SOK, ZULA);
    K.box(G, 0, L, -0.3, 0.3, SOK, EH, OZD);
    K.box(G, -0.1, L + 0.1, -0.65, 0.3, EH - 0.45, EH, LEM);          // hlavní římsa
    // střední osa: atika s půlkruhovým štítem
    K.box(G, u1, u2, -0.4, 0.3, EH, EH + 0.6, OZD);
    K.profil(G, [u1 + 0.3, -0.05], [u2 - 0.3, -0.05], (() => { const p = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * (1 - i / 10); p.push([(u2 - u1 - 0.6) / 2 * (1 + Math.cos(a)), EH + 0.6 + Math.sin(a) * 1.9]); } return p; })(), 0.35, OZD2, { od: -0.3 });
    // pylony s urnami
    for (const u of [0.45, u1, u2, L - 0.45]) {
      K.box(G, u - 0.5, u + 0.5, -0.75, 0.3, SOK, EH + 2.1, OZD2, { top: LEM });
      K.box(G, u - 0.6, u + 0.6, -0.85, 0.3, EH + 2.1, EH + 2.35, LEM);
      K.koule(G, u, -0.27, EH + 2.35, 0.35, u === 0.45 || u === L - 0.45 ? LEM : ZELENA);
    }
    // okna: boční osy oblouková nahoře, zabedněné výlohy dole; střední vysoký oblouk
    const P = (u) => [u, -0.31];
    for (const [ua, ub] of [[0.95, u1 - 0.5], [u2 + 0.5, L - 0.95]]) {
      const w = ub - ua - 0.6, u = (ua + ub) / 2;
      K.okna(G, P(0), P(L), { pozice: [u], pocet: 1, sirka: w, rady: [[4.4, 5.7]], oblouk: 'pul', sklo: SKLO, ram: ZELRAM, ramS: 0.1, parapet: false, pricle: ZELRAM });
      K.okna(G, P(0), P(L), { pozice: [u], pocet: 1, sirka: w, rady: [[SOK + 0.3, 3.6]], sklo: BEDNY, ram: OZD2, ramS: 0.2, parapet: false, sviti: 0 });
      K.okna(G, P(0), P(L), { pozice: [u], pocet: 1, sirka: w * 0.8, rady: [[3.75, 4.2]], sklo: LEM, ram: null, parapet: false, sviti: 0 });   // štukový reliéf pod oknem
    }
    const wc = u2 - u1 - 1.2;
    K.okna(G, P(0), P(L), { pozice: [(u1 + u2) / 2], pocet: 1, sirka: wc, rady: [[3.9, 6.6]], oblouk: 'pul', sklo: SKLO, ram: ZELRAM, ramS: 0.1, parapet: false, pricle: ZELRAM });
    K.okna(G, P(0), P(L), { pozice: [(u1 + u2) / 2], pocet: 1, sirka: wc, rady: [[SOK + 0.3, 3.3]], sklo: BEDNY, ram: OZD2, ramS: 0.2, parapet: false, sviti: 0 });
  };
  pruceli([9.97, -5.15], [9.97, 10.85]);                              // východ
  pruceli([9.97, 10.85], [0.4, 10.85]);                               // sever
  // severní spojovací část s prohnutou zdí a kruhovým oknem (mezi halou a západním křídlem)
  {
    const A = [0.4, 10.85], B = [W1 - 0.3, 10.85];
    K.box(F, W1, 0.4, 10.4, 10.85, DNO, SOK, ZULA);
    const prof = [[0, SOK], [0, EH]];
    for (let i = 1; i <= 8; i++) { const k = i / 8; prof.push([k * 3.9, EH - (EH - EW) * Math.sin(k * Math.PI / 2) ** 1.6]); }
    prof.push([3.9, SOK]);
    K.profil(F, A, B, prof, 0.45, BILA, { od: -0.05 });
    K.lem(F, A, B, prof.slice(1, -1), ZELENA, 0.2, 0.7, -0.15);
    K.okna(F, A, B, { pozice: [1.5], pocet: 1, sirka: 0.6, rady: [[5.0, 5.3]], oblouk: 'pul', sklo: SKLO, ram: LEM, ramS: 0.1, parapet: false });
  }
  // komíny
  for (const [s, t] of [[-6.5, 4.0], [5.5, -8.6]]) K.box(F.sub(s, t), -0.35, 0.35, -0.35, 0.35, 6.2, 8.4, BILA2, { top: '#3d3a36' });
}
