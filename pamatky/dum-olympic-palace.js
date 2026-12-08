// Dům Olympic Palace (Zámecký vrch 618/41), Alfred Bayer 1910, secese. Model podle fotek z Commons (uliční průčelí 01–07, 10),
// ortofota a výšek z dat (okap ~18 m nad M.g, laser medián 23.1 / p90 24.5 m; laser.json tentokrát chybí).
// Rámec K.F: +t = k SSV (ulice Zámecký vrch, hlavní průčelí s portálem a štítem OLYMPIC, terén −2..−3.5 m), −t = k JJZ (zadní strana
// do svahu, terén +1.5..+3.6 m – tu vidí mapa), −s = k ZSZ (soused 379 vpředu, vzadu volné), +s = k VJV (soused 871, celá štítová zeď).
// Okrová omítka s vodorovnými spárami, krémové lizény, římsy a balkony, šedý žulový sokl, břidlicová mansarda s vikýři,
// nahoře plechová plochá střecha a valbový střed; uprostřed průčelí segmentový štít se sochou, na nárožích průčelí atikové pavilony.
// Zadní (JJZ) fasáda na fotkách není: řešena věrohodně ve stejném slohu, jednodušeji (nejisté).
export default function (M, K) {
  const F = K.F, kd = F.kDivakovi;
  const OKR = '#dcc07f', OKR2 = '#c9ab69', KREM = '#efe6cf', KREM2 = '#e2d6b8', ZULA = '#a3a099';
  const BRIDL = '#4a4f57', BRIDL2 = '#585e66', PLECH = '#868b90', SKLO = '#46515d', SKLO2 = '#323b46', KOV = '#2a2a2c';
  const E = 18.0, HM = 22.6, VAL = 24.7;                  // okap (horní hrana římsy), horní hrana mansardy, hřeben valby
  const RADY = [[0.2, 3.0], [4.4, 7.0], [8.3, 10.9], [12.2, 14.8]];

  const P = K.pudorys(0, F, 0.2);
  const okoli = M.okoli || [];
  // volné úseky hrany (bez sousední budovy těsně za ní), [u0, u1] od A
  const volne = (e) => {
    const n = Math.max(2, Math.round(e.L / 0.5)), d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], out = [];
    let u0 = null;
    for (let k = 0; k <= n; k++) {
      const u = e.L * k / n, [x, y] = F.xy(e.A[0] + d[0] * u + e.n[0] * 0.7, e.A[1] + d[1] * u + e.n[1] * 0.7);
      const vol = k < n && !okoli.some((q) => K.vPolygonu(x, y, q.p));
      if (vol && u0 === null) u0 = u;
      if ((!vol || k === n) && u0 !== null) { if (u - u0 > 1.5) out.push([u0, u]); u0 = null; }
    }
    return out;
  };
  const bod = (e, u) => [e.A[0] + (e.B[0] - e.A[0]) * u / e.L, e.A[1] + (e.B[1] - e.A[1]) * u / e.L];
  // podrámec na zdi: s podél zdi od A, −t ven
  const naZdi = (A, B, u) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L]; return F.sub(A[0] + d[0] * u, A[1] + d[1] * u, Math.atan2(d[1], d[0])); };
  const balkon = (G, w, hl, h, col, kov) => {
    K.box(G, -w / 2, w / 2, -hl, 0, h - 0.3, h, col);
    for (const x of [-w / 2 + 0.25, w / 2 - 0.25]) K.box(G, x - 0.12, x + 0.12, -hl + 0.15, 0, h - 1.1, h - 0.3, col);   // konzoly
    if (kov) K.balustrada(G, [-w / 2 + 0.05, -hl + 0.06], [w / 2 - 0.05, -hl + 0.06], h, 1.0, KOV, { krok: 0.22, sokl: false });
    else K.box(G, -w / 2, w / 2, -hl, -hl + 0.18, h, h + 0.95, col);
    if (kov) for (const x of [-w / 2 + 0.06, w / 2 - 0.06]) K.balustrada(G, [x, -hl + 0.06], [x, -0.05], h, 1.0, KOV, { krok: 0.22, sokl: false });
    else for (const x of [-w / 2, w / 2 - 0.18]) K.box(G, x, x + 0.18, -hl, 0, h, h + 0.95, col);
  };

  // ===== 1) hmota: žulový sokl, okrové zdi =====
  K.hranol(F, P, K.dno, -0.4, ZULA, { vicko: false });
  K.hranol(F, P, -0.4, E, OKR, { vicko: false });
  const hrany = K.hrany(F, P);
  for (const e of hrany) {
    if (e.L < 1.4) continue;
    const ter = K.vyskaF(F, ...bod(e, e.L / 2));
    const vid = e.divak > -0.2, predni = e.n[1] > 0.9;
    for (const [u0, u1] of volne(e)) {
      const A = bod(e, u0), B = bod(e, u1), L = u1 - u0;
      const rady = RADY.filter(([h0]) => h0 > ter + 0.4);
      const zp = { sirka: 1.25, okraj: 0.9, sklo: SKLO, ram: KREM, ramS: 0.14, parapet: true, pricle: KREM, sviti: 0.3 };
      if (L < 3.4) zp.pocet = 1; else zp.rozestup = 2.9;
      if (!predni) {
        K.okna(F, A, B, { ...zp, rady });
        if (vid) {
          K.pasy(F, A, B, Math.max(ter, -0.4), 3.9, 0.55, OKR2);                         // spáry v přízemí
          if (L > 6) K.pilastry(F, A, B, [0.45, L - 0.45], 0.9, 0.12, Math.max(ter, -0.4), E - 0.6, KREM);
          K.pasy(F, A, B, 15.4, 16.8, 0.7, KREM2, { od: 0.05 });                        // ornamentální vlys pod římsou
        }
        if (ter < -1.0) K.okna(F, A, B, { ...zp, rady: [[-2.1, -1.0]], sklo: SKLO2, ram: null, parapet: false, pricle: false });
      }
    }
  }
  K.rimsa(F, P, 3.6, 0.35, 0.22, KREM);                       // kordon nad přízemím
  K.rimsa(F, P, 15.2, 0.2, 0.12, KREM);
  K.rimsa(F, P, E - 0.75, 0.75, 0.75, KREM, { top: KREM2 });  // hlavní římsa s konzolami

  // ===== 2) uliční průčelí (SSV): středový rizalit s portálem a lodžií, boční osy s balkony =====
  const predni = hrany.filter((e) => e.n[1] > 0.9 && e.L > 4).sort((a, b) => a.L - b.L);
  const stred = predni[0], boky = predni.slice(1);
  {
    const e = stred, L = e.L;
    K.pasy(F, e.A, e.B, -0.4, 3.9, 0.55, OKR2);
    K.pilastry(F, e.A, e.B, [0.5, L - 0.5], 1.0, 0.25, -0.4, E - 0.6, KREM);
    K.dvere(F, e.A, e.B, L / 2, 1.9, 2.9, { oblouk: 'pul', barva: '#1e1b1a', ram: KREM, ramS: 0.55 });
    K.schody(naZdi(e.A, e.B, L / 2), -1.6, 1.6, -1.6, 0, K.vyskaF(F, ...bod(e, L / 2)), -0.4, 4, '#c8c3b8');
    K.okna(F, e.A, e.B, { pocet: 2, sirka: 1.1, okraj: 1.3, rady: RADY.slice(1), sklo: SKLO, ram: KREM, ramS: 0.12, pricle: KREM, parapet: false });
    const G = naZdi(e.A, e.B, L / 2);
    balkon(G, L - 0.6, 1.2, 4.3, KREM, false);                                       // balkon nad portálem
    balkon(G, L + 1.6, 1.6, 8.2, KREM, true);                                        // lodžie se sloupem
    K.valec(G, 0, -1.3, 0.22, 4.3, 8.0, 8, KREM);
    K.box(G, -0.9, 0.9, -0.15, 0.05, 12.0, 15.0, KREM2);                             // kartuše 1910
  }
  for (const e of boky) {
    const L = e.L, roh = Math.abs(bod(e, 0.5)[0]) > Math.abs(bod(e, L - 0.5)[0]) ? 1.3 : L - 1.3;   // osa s balkony u nároží
    const jine = [roh > L / 2 ? L * 0.22 : L * 0.78, roh > L / 2 ? L * 0.5 : L * 0.5];
    K.pasy(F, e.A, e.B, -0.4, 3.9, 0.55, OKR2);
    K.pasy(F, e.A, e.B, 4.0, E - 1.4, 0.75, OKR2);                                   // spáry v okrových polích
    K.okna(F, e.A, e.B, { pozice: [roh, ...jine], pocet: 3, sirka: 1.25, rady: RADY, sklo: SKLO, ram: KREM, ramS: 0.15, pricle: KREM, parapet: true });
    K.okna(F, e.A, e.B, { pozice: [roh, ...jine], pocet: 3, sirka: 1.1, rady: [[-2.1, -1.0]], sklo: SKLO2, ram: null, parapet: false });
    K.pilastry(F, e.A, e.B, [roh > L / 2 ? L - 0.3 : 0.3, (jine[0] + jine[1]) / 2, (roh + jine[0]) / 2].filter((u) => u > 0.2 && u < L - 0.2), 0.7, 0.14, 3.9, E - 0.6, KREM);
    const G = naZdi(e.A, e.B, roh);
    balkon(G, 2.2, 1.1, 4.3, KREM, false);
    balkon(G, 2.2, 1.1, 8.2, KREM, true);
    balkon(G, 2.2, 1.1, 12.1, KREM, true);
    for (const u of jine) K.box(naZdi(e.A, e.B, u), -0.7, 0.7, -0.1, 0.02, 11.0, 11.9, KREM2);   // štukové kartuše pod okny
  }

  // ===== 3) mansarda (břidlice) s vikýři, k sousedovi VJV svislá štítová zeď =====
  const Po = K.odsad(P, 0.45), Pi = K.odsad(P, -1.7);
  {
    const A = K.ccw(P), n = A.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, e = hrany.find((q) => q.i === i);
      if (e && e.soused > 0.8) K.quad('R', F, [...A[i], E], [...A[j], E], [...Pi[j], HM], [...Pi[i], HM], BRIDL, [1, F.P(0, 0, HM)[1], F.P(0, 0, E)[1], 0]);
      else K.quad('R', F, [...Po[i], E], [...Po[j], E], [...Pi[j], HM], [...Pi[i], HM], BRIDL, [1, F.P(0, 0, HM)[1], F.P(0, 0, E)[1], 0]);
    }
    K.deska(F, Pi, HM, PLECH, { buf: 'R' });
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; K.box(F.sub(...Pi[i]), -0.05, 0.05, -0.05, 0.05, HM, HM + 0.05, PLECH); K.quad('X', F, [...Pi[i], HM], [...Pi[j], HM], [...Pi[j], HM + 0.25], [...Pi[i], HM + 0.25], KOV); }
  }
  // valbová břidlicová střecha nad středem (ortofoto: tmavá plocha za štítem), plechové světlíky vzadu
  K.valba(F, -6.5, 7.5, -2.0, 8.6, HM, VAL - HM, BRIDL2, { presah: 0.1, tasky: false });
  K.box(F, -9.5, -6.0, -8.0, -4.5, HM, HM + 0.5, '#9db0b4', { top: '#adc0c3' });
  K.box(F, 2.0, 5.0, -5.6, -3.8, HM, HM + 0.4, '#9db0b4', { top: '#adc0c3' });
  // vikýře se segmentovým záklenkem
  const vikyr = (e, u) => {
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], k = 0.25;
    const G = F.sub(e.A[0] + d[0] * u - e.n[0] * k, e.A[1] + d[1] * u - e.n[1] * k, Math.atan2(-e.n[0], e.n[1]));
    K.box(G, -0.75, 0.75, -1.9, 0.25, E - 0.1, E + 2.5, KREM);
    K.okna(G, [0.75, 0.25], [-0.75, 0.25], { pocet: 1, sirka: 0.95, rady: [[E + 0.5, E + 2.0]], oblouk: 'seg', sklo: SKLO, ram: null, parapet: false, od: 0.02 });
    K.rotace(G, 0, -0.6, E + 2.5, [[0.95, 0], [0.8, 0.35], [0.35, 0.6], [0.05, 0.7]], 6, BRIDL, { buf: 'R', rot: 0 });
  };
  for (const e of hrany) {
    if (e.L < 3.5 || e.soused > 0.8 || e === stred) continue;
    const vol = volne(e); if (!vol.length) continue;
    const pred = e.n[1] > 0.9, m = Math.max(1, Math.round(e.L / 3.4));
    for (let k = 0; k < m; k++) {
      const u = e.L * (k + 0.5) / m;
      if (pred && (u < 2.6 || u > e.L - 2.6)) continue;                                // u nároží průčelí pavilony
      if (!pred && !vol.some(([a, b]) => u > a + 0.8 && u < b - 0.8)) continue;
      vikyr(e, u);
    }
  }

  // ===== 4) štít OLYMPIC nad středem průčelí (segment s krémovým lemem, okrové pole, socha), nárožní atikové pavilony =====
  {
    const e = stred, c = bod(e, e.L / 2), d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], w = 9.4;
    const A = [c[0] - d[0] * w / 2, c[1] - d[1] * w / 2], B = [c[0] + d[0] * w / 2, c[1] + d[1] * w / 2];
    K.stit(F, A, B, E - 0.2, 4.6, KREM, 'pul', { tl: 0.6, od: -0.45, lem: KREM });
    K.stit(F, A, B, E - 0.2, 3.7, OKR, 'pul', { tl: 0.05, od: 0.16, rimsa: false });
    K.box(naZdi(A, B, w / 2), -2.6, 2.6, 0.0, 0.25, E + 2.7, E + 3.3, KREM2);       // nápis
    const G = naZdi(A, B, w / 2);
    K.box(G, -0.5, 0.5, -0.3, 0.5, E + 4.4, E + 4.9, KREM);
    K.socha(G, 0, 0.1, E + 4.9, 2.4, '#f2ede2', { ruka: true });
    K.okna(F, A, B, { pocet: 3, sirka: 0.9, okraj: 2.6, rady: [[E + 0.4, E + 1.9]], sklo: SKLO, ram: null, parapet: false, od: 0.2 });
    for (const u of [0.3, w - 0.3]) K.box(naZdi(A, B, u), -0.35, 0.35, -0.5, 0.2, E - 0.2, E + 2.4, KREM);   // nástavce po stranách
    K.sedlo(naZdi(A, B, w / 2), -w / 2 + 0.3, w / 2 - 0.3, 0.3, 5.0, E - 0.2, 4.4, BRIDL, { osa: 't', presah: 0.1, stit: false, tasky: false, valba: [0, 2.0] });
  }
  for (const e of boky) {
    const kon = Math.abs(bod(e, 0.5)[0]) > Math.abs(bod(e, e.L - 0.5)[0]) ? 1.6 : e.L - 1.6;
    const G = naZdi(e.A, e.B, kon), w = 3.0, hl = 3.2;
    K.box(G, -w / 2, w / 2, -0.05, hl, E - 0.3, E + 3.0, KREM);
    K.okna(G, [-w / 2, -0.05], [w / 2, -0.05], { pocet: 2, sirka: 0.8, okraj: 0.4, rady: [[E + 0.4, E + 2.3]], sklo: SKLO, ram: null, parapet: false });
    K.rimsa(G, [[-w / 2, -0.05], [w / 2, -0.05], [w / 2, hl], [-w / 2, hl]], E + 2.7, 0.35, 0.22, KREM);
    K.rotace(G, 0, hl / 2, E + 3.05, [[2.1, 0], [1.95, 0.6], [1.45, 1.4], [0.6, 1.9], [0.05, 2.05]], 4, BRIDL, { buf: 'R', rot: Math.PI / 4 });
    K.box(G, -0.04, 0.04, hl / 2 - 0.04, hl / 2 + 0.04, E + 5.0, E + 5.9, KOV);
  }

  // komíny
  for (const [s, t] of [[-9.0, 3.0], [9.5, 3.0], [-2.0, -4.5], [8.5, -5.0]]) K.box(F.sub(s, t), -0.4, 0.4, -0.5, 0.5, HM - 0.2, HM + 1.6, '#cdb88b', { top: '#4e4a45' });
}
