// Dům Osborne (Zámecký vrch 971/45), novorenesanční nárožní lázeňský dům (pohlednice 1908/1912). Model podle fotek z Commons
// (uliční průčelí 08, nároží a boční ZSZ fasáda 01, 04, 05, pohlednice 02, 03), ortofota a výšek z dat (okap ~17.7 m nad M.g,
// laser medián 21.7 / p90 24.2 m; laser.json tentokrát chybí).
// Rámec K.F: +t = k SSV (ulice Zámecký vrch, průčelí s pěti atikovými pavilony), −s = k ZSZ (volná boční fasáda nad zahradou se štítem
// OSBORNE – mapa ji vidí), −t = k JJZ (zadní strana do svahu – mapa ji vidí), +s = k VJV (soused 379, štítová zeď).
// Světle růžovobéžová omítka, bosované přízemí, kordonové římsy, okna v 2. patře s půlkruhovým záklenkem, kovové balkony na konzolách,
// hlavní římsa s konzolami a vlysem, břidlicová mansarda, plochý plechový vršek.
// Zadní JJZ fasáda na fotkách není: řešena ve slohu boční fasády, jednodušeji (nejisté).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e8d4c6', ZED2 = '#d3bdb0', BOS = '#dac5b8', LIS = '#efe5df', BRIDL = '#4a4f57', BRIDL2 = '#585e66', PLECH = '#83888d';
  const SKLO = '#46515d', SKLO2 = '#323b46', KOV = '#2a2a2c';
  const E = 17.7, HM = 21.6;
  const R1 = [4.6, 7.4], R2 = [8.6, 11.0], R3 = [13.0, 14.9], R0 = [0.1, 2.8];

  const P = K.pudorys(0, F, 0.2), hrany = K.hrany(F, P);
  const bod = (e, u) => [e.A[0] + (e.B[0] - e.A[0]) * u / e.L, e.A[1] + (e.B[1] - e.A[1]) * u / e.L];
  const naZdi = (A, B, u) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L]; return F.sub(A[0] + d[0] * u, A[1] + d[1] * u, Math.atan2(d[1], d[0])); };
  // balkon na konzolách s kovovým zábradlím (G: s podél zdi, −t ven)
  const balkon = (G, w, hl, h) => {
    K.box(G, -w / 2, w / 2, -hl, 0, h - 0.3, h, LIS);
    const nk = Math.max(2, Math.round(w / 0.9));
    for (let k = 0; k < nk; k++) { const x = -w / 2 + 0.25 + (w - 0.5) * k / (nk - 1); K.box(G, x - 0.1, x + 0.1, -hl + 0.2, 0, h - 1.0, h - 0.3, LIS); }
    K.balustrada(G, [-w / 2 + 0.05, -hl + 0.06], [w / 2 - 0.05, -hl + 0.06], h, 0.95, KOV, { krok: 0.2, sokl: false });
    for (const x of [-w / 2 + 0.06, w / 2 - 0.06]) K.balustrada(G, [x, -hl + 0.06], [x, -0.05], h, 0.95, KOV, { krok: 0.2, sokl: false });
  };
  // fasáda podle pater na úseku zdi: pozice os (u od A)
  const fasada = (e, poz, ter) => {
    const o = { pozice: poz, pocet: poz.length, sirka: 1.2, sklo: SKLO, ram: LIS, ramS: 0.14, pricle: LIS, parapet: true, sviti: 0.3 };
    if (R0[0] > ter + 0.3) K.okna(F, e.A, e.B, { ...o, rady: [R0], ram: null });
    K.okna(F, e.A, e.B, { ...o, rady: [R1] });
    K.okna(F, e.A, e.B, { ...o, rady: [R2], oblouk: 'pul' });
    K.okna(F, e.A, e.B, { ...o, rady: [R3], sirka: 1.05 });
    // nadokenní římsy (frontony) v 1. patře
    K.okna(F, e.A, e.B, { ...o, sirka: 1.6, rady: [[R1[1] + 0.25, R1[1] + 0.45]], sklo: LIS, ram: null, parapet: false, pricle: false, sviti: 0, od: 0.12 });
    if (ter < -0.8) K.okna(F, e.A, e.B, { ...o, rady: [[-2.0, -1.1]], sklo: SKLO2, ram: null, parapet: false, pricle: false });
  };
  const osy = (L, n, okr) => Array.from({ length: n }, (_, i) => (n === 1 ? L / 2 : okr + (L - 2 * okr) * i / (n - 1)));

  // ===== 1) hmota: bosované přízemí, omítnuté patra, římsy =====
  K.hranol(F, P, K.dno, 3.7, BOS, { vicko: false });
  K.hranol(F, P, 3.7, E, ZED, { vicko: false });
  for (const e of hrany) {
    if (e.L < 2 || e.soused > 0.5) continue;
    const ter = K.vyskaF(F, ...bod(e, e.L / 2));
    K.pasy(F, e.A, e.B, Math.max(ter, -3), 3.6, 0.5, ZED2);
    K.pasy(F, e.A, e.B, 12.0, 12.4, 0.2, ZED2);
    K.pasy(F, e.A, e.B, 15.3, 16.3, 0.33, LIS, { od: 0.05 });            // vlys pod hlavní římsou
    if (e.L > 6) K.pilastry(F, e.A, e.B, [0.4, e.L - 0.4], 0.8, 0.1, 3.7, E - 0.8, LIS);   // nárožní lizény
  }
  K.rimsa(F, P, 3.6, 0.4, 0.25, LIS);
  K.rimsa(F, P, 8.1, 0.18, 0.1, LIS);
  K.rimsa(F, P, 12.2, 0.4, 0.3, LIS);
  K.rimsa(F, P, E - 0.9, 0.9, 0.8, LIS, { top: ZED2 });

  const pred = hrany.find((e) => e.n[1] > 0.9 && e.L > 15);
  const bok = hrany.find((e) => e.n[0] < -0.9 && e.L > 10);          // ZSZ
  const zad = hrany.filter((e) => e.n[1] < -0.9 && e.L > 3);

  // ===== 2) uliční průčelí SSV: 9 os (2 + 1 + 3 + 1 + 2), portál, balkony =====
  {
    const e = pred, L = e.L, c = L / 2;
    const poz = [1.6, 3.2, 5.9, c - 1.6, c, c + 1.6, L - 5.9, L - 3.2, L - 1.6];
    fasada(e, poz.filter((u) => Math.abs(u - c) > 0.1 || true), -2.5);
    K.dvere(F, e.A, e.B, c, 1.6, 2.9, { oblouk: 'pul', barva: '#2a2422', ram: ZED2, ramS: 0.3 });
    for (const [u, w] of [[2.4, 3.0], [c, 4.4], [L - 2.4, 3.0]]) { balkon(naZdi(e.A, e.B, u), w, 1.0, 4.4); balkon(naZdi(e.A, e.B, u), w, 0.9, 8.4); }
  }
  // ===== 3) boční ZSZ fasáda: 4 osy =====
  { const e = bok; fasada(e, osy(e.L, 4, 2.4), K.vyskaF(F, ...bod(e, e.L / 2))); }
  // ===== 4) zadní JJZ fasády (ve svahu) =====
  for (const e of zad) fasada(e, osy(e.L, Math.max(1, Math.round(e.L / 2.9)), e.L < 5.5 ? e.L / 2 : 1.4), K.vyskaF(F, ...bod(e, e.L / 2)));

  // ===== 5) mansarda (břidlice), plochý vršek =====
  const Po = K.odsad(P, 0.5), Pi = K.odsad(P, -1.6), A0 = K.ccw(P), n = A0.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    K.quad('R', F, [...Po[i], E], [...Po[j], E], [...Pi[j], HM], [...Pi[i], HM], BRIDL, [1, F.P(0, 0, HM)[1], F.P(0, 0, E)[1], 0]);
    K.quad('X', F, [...Pi[i], HM], [...Pi[j], HM], [...Pi[j], HM + 0.2], [...Pi[i], HM + 0.2], KOV);
  }
  K.deska(F, Pi, HM, PLECH, { buf: 'R' });

  // atikový pavilon: kvádr s obloukovými okny a půlkruhovým štítem s valenou stříškou (G na zdi, −t ven)
  const pavilon = (G, w, d, h1, oken, stit = 'pul') => {
    K.box(G, -w / 2, w / 2, -0.1, d, E - 0.6, h1, ZED);
    K.okna(G, [-w / 2, -0.1], [w / 2, -0.1], { pocet: oken, sirka: 0.75, okraj: 0.55, rady: [[E + 0.4, h1 - 0.9]], oblouk: 'pul', sklo: SKLO, ram: LIS, ramS: 0.1, parapet: false });
    K.rimsa(G, [[-w / 2, -0.1], [w / 2, -0.1], [w / 2, d], [-w / 2, d]], h1 - 0.35, 0.35, 0.18, LIS);
    for (const x of [-w / 2 + 0.15, w / 2 - 0.15]) K.box(G, x - 0.18, x + 0.18, -0.3, 0.2, E - 0.6, h1, LIS);   // pilastry
    const v = stit === 'pul' ? w * 0.42 : w * 0.38;
    const prof = stit === 'pul' ? Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (1 - i / 10); return [w / 2 + Math.cos(a) * w / 2, h1 + Math.sin(a) * v]; })
      : [[0, h1], [w / 2, h1 + v], [w, h1]];
    K.profil(G, [-w / 2, -0.1], [w / 2, -0.1], prof, d + 0.1, ZED, { od: -d, bok: BRIDL2 });
    K.lem(G, [-w / 2, -0.1], [w / 2, -0.1], prof, LIS, 0.15, 0.35, -0.2);
  };
  // pět pavilonů na průčelí (foto 08): dva velké nárožní, velký střední, dva malé
  {
    const e = pred, L = e.L, c = L / 2;
    for (const [u, w, h1, ok] of [[2.4, 3.4, E + 3.4, 2], [6.2, 2.2, E + 2.8, 1], [c, 3.8, E + 3.6, 3], [L - 6.2, 2.2, E + 2.8, 1], [L - 2.4, 3.4, E + 3.4, 2]]) {
      const G = naZdi(e.A, e.B, u); pavilon(G, w, 2.6, h1, ok);
    }
  }
  // štít OSBORNE na boční fasádě u nároží s ulicí (foto 01, 04): dvě oblouková okna, volutové boky, trojúhelníkový fronton
  {
    const e = bok, u = 4.4, G = naZdi(e.A, e.B, u), w = 5.2, h1 = E + 3.6;
    K.box(G, -w / 2, w / 2, -0.15, 3.2, E - 0.6, h1, ZED);
    K.okna(G, [-w / 2, -0.15], [w / 2, -0.15], { pocet: 2, sirka: 0.95, okraj: 1.2, rady: [[E + 0.5, E + 2.3]], oblouk: 'pul', sklo: SKLO, ram: LIS, ramS: 0.12, parapet: false });
    for (const x of [-w / 2 + 0.2, w / 2 - 0.2]) K.box(G, x - 0.22, x + 0.22, -0.4, 0.2, E - 0.6, h1, LIS);
    K.rimsa(G, [[-w / 2, -0.15], [w / 2, -0.15], [w / 2, 3.2], [-w / 2, 3.2]], h1 - 0.4, 0.4, 0.25, LIS);
    // nástavec s nápisem a frontonem
    K.box(G, -1.7, 1.7, -0.1, 2.6, h1, h1 + 1.7, ZED);
    K.box(G, -1.2, 1.2, -0.2, -0.05, h1 + 0.5, h1 + 1.1, '#5d5752');               // nápis OSBORNE (tmavý pás)
    K.stit(G, [-1.9, -0.1], [1.9, -0.1], h1 + 1.7, 1.2, ZED, 'troj', { tl: 2.7, od: -2.6, lem: LIS });
    K.sedlo(G, -1.7, 1.7, 0, 6.0, h1 + 1.7, 1.1, BRIDL, { osa: 't', presah: 0.1, stit: false, tasky: false, valba: [0, 1.5] });
    K.sedlo(G, -w / 2 + 0.2, w / 2 - 0.2, 0, 4.5, h1, 1.4, BRIDL, { osa: 't', presah: 0.1, stit: false, tasky: false, valba: [0, 1.5] });
  }
  // vikýře na boční a zadní mansardě s půlkruhovým štítkem
  const vikyr = (e, u) => {
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L];
    const G = F.sub(e.A[0] + d[0] * u - e.n[0] * 0.3, e.A[1] + d[1] * u - e.n[1] * 0.3, Math.atan2(d[1], d[0]));
    pavilon(G, 1.7, 1.8, E + 2.3, 1);
  };
  vikyr(bok, bok.L - 2.6); vikyr(bok, bok.L - 6.4);
  for (const e of zad) { const m = Math.max(1, Math.round(e.L / 4.2)); for (let k = 0; k < m; k++) vikyr(e, e.L * (k + 0.5) / m); }

  // komíny
  for (const [s, t] of [[-4.0, 1.0], [4.5, 1.0], [6.0, -3.5], [-6.5, -4.0]]) K.box(F.sub(s, t), -0.4, 0.4, -0.5, 0.5, HM - 0.2, HM + 1.5, '#d4c3ba', { top: '#4e4a45' });
}
