// Bývalý Baumax, Dolní Kamenná 1004, Karlovy Vary – obchodní dům z několika plochých hal. BEZ FOTKY – podle orta a laseru.
// Laser DMP 1G po částech: severní křídlo 9 m (šedá střecha s pásy světlíků), střední pás 7 m, podélná vysoká hala 12,5 m
// (t −13,5…−1), jižní část k ulici 7 m s vyšším vstupním blokem 12 m, na východě nízký přístavek 5,5 m.
// Rámec F: s ≈ východ (a = −8°), t ≈ sever; souřadnice v rámci = půdorys z dat. Fasády střídmě: světlý plechový obklad,
// sokl, prosklený vstup. Žádná loga, nápisy ani reklamy.
export default function (M, K) {
  const F = K.F, D = K.dno;
  const OBKLAD = '#d3d5d2', OBKLAD2 = '#c6c9c7', SPARA = '#b3b7b5', SOKL = '#7f8386', ATIKA = '#a9aeb1';
  const BILA = '#dcdcd6', BILA2 = '#d2d3ce', SEDA = '#bcbebd', SVETLIK = '#9eadb7', SKLO = '#3d4853', TECH = '#c4c7c8';
  // Terén mapy tu klesá od severu (+2,5 m nad M.g) k ulici na jihu (−6 m), laser ukazuje okolí skoro rovné: výšky laseru
  // se proto berou od Z0 = −2,5 m (střed svahu) – jižní fasáda je opticky o něco vyšší, sever se zařízne do svahu.
  const Z0 = -2.5, HS = Z0 + 7.0, HT = Z0 + 12.5, HE = Z0 + 5.5, HN = Z0 + 9.0, HV = Z0 + 12.2;
  const g = (s, t) => K.vyskaF(F, s, t), gm = (e) => g((e.A[0] + e.B[0]) / 2 + e.n[0], (e.A[1] + e.B[1]) / 2 + e.n[1]);
  const SJ = 50.3, TJ = -13.5, TH = -1.0, TN = 14.5, SN = 38.3;

  const orez = (Q, f) => {                                   // část polygonu, kde f(q) >= 0
    const out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out;
  };
  const P = K.pudorys(0, F, 0.3);
  const pas = (t0, t1, s1 = SJ) => orez(orez(orez(P, (q) => q[1] - t0), (q) => t1 - q[1]), (q) => s1 - q[0]);
  const ZS = pas(-99, TJ), ZT = pas(TJ, TH), ZM = pas(TH, TN), ZN = orez(orez(P, (q) => q[1] - TN), (q) => SN + 0.01 - q[0]);
  const ZE = orez(P, (q) => q[0] - SJ);

  // hmota se soklem, obkladem (vodorovné spáry panelů), atikou a střechou
  const blok = (Q, h, strecha, o = {}) => {
    K.hranol(F, Q, D, h, o.zed || OBKLAD, { vicko: false });
    for (const e of K.hrany(F, Q)) {
      if (e.L > 4) K.pasy(F, e.A, e.B, Z0 + 0.7, h - 0.5, o.krok || 1.5, SPARA, { od: 0.02 });
      const n = Math.max(1, Math.ceil(e.L / 8)), d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L];   // sokl po terénu
      const p = (u) => [e.A[0] + d[0] * u + e.n[0] * 0.04, e.A[1] + d[1] * u + e.n[1] * 0.04], gh = (u) => g(e.A[0] + d[0] * u + e.n[0], e.A[1] + d[1] * u + e.n[1]);
      for (let k = 0; k < n; k++) { const u0 = e.L * k / n, u1 = e.L * (k + 1) / n; K.quad('X', F, [...p(u0), gh(u0) - 0.4], [...p(u1), gh(u1) - 0.4], [...p(u1), Math.min(h, gh(u1) + 0.7)], [...p(u0), Math.min(h, gh(u0) + 0.7)], SOKL); }
    }
    K.rimsa(F, Q, h - 0.45, 0.45, 0.06, ATIKA, { top: '#9aa0a3' });
    K.deska(F, K.odsad(Q, -0.2), h - 0.15, strecha, { buf: 'R' });
  };
  const E0 = -23.5, E1 = -11.2;
  const ZS1 = orez(ZS, (q) => E0 - q[0]), ZS2 = orez(ZS, (q) => q[0] - E1);
  blok(ZS1, HS, BILA); blok(ZS2, HS, BILA);
  blok(ZT, HT, BILA2, { zed: OBKLAD2, krok: 1.8 });
  blok(ZM, HS, BILA);
  K.box(F, SN, SJ, TN - 0.2, 15.7, D, HS, OBKLAD, { top: BILA });   // výběžek středního pásu u SV rohu
  blok(ZN, HN, SEDA);
  blok(ZE, HE, BILA2);

  // vyšší vstupní blok na jihu k ulici (laser 12 m), prosklené přízemí s přístřeškem
  const ZV = orez(orez(ZS, (q) => q[0] - E0), (q) => E1 - q[0]);
  blok(ZV, HV, BILA2, { zed: '#cfd2d0', krok: 2.0 });
  for (const e of K.hrany(F, ZV)) if (e.n[1] < -0.9 && e.L > 6) {
    const z = gm(e);
    K.okna(F, e.A, e.B, { rady: [[z + 0.2, z + 4.2]], rozestup: 2.0, sirka: 1.8, okraj: 1.0, sklo: SKLO, ram: '#8f969b', ramS: 0.1, parapet: false, sviti: 0.5 });
    K.okna(F, e.A, e.B, { rady: [[z + 6.0, Math.min(HV - 1, z + 10.6)]], rozestup: 2.0, sirka: 1.8, okraj: 1.0, sklo: '#5d6a76', ram: '#8f969b', ramS: 0.1, parapet: false, sviti: 0.15 });
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], G = F.sub((e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2, Math.atan2(d[1], d[0]));
    K.box(G, -e.L / 2 - 1, e.L / 2 + 1, -2.6, 0.1, z + 4.5, z + 4.9, '#9ea4a8', { top: '#b9bdbf' });   // přístřešek nad vstupem
  }
  // výlohy jižní části po stranách vstupu a vjezd vrat na západní straně
  for (const e of [...K.hrany(F, ZS1), ...K.hrany(F, ZS2)]) {
    const z = gm(e);
    if (e.n[1] < -0.9 && e.L > 20) K.okna(F, e.A, e.B, { rady: [[z + 0.7, z + 3.4]], pocet: 2, sirka: 3.0, okraj: e.L * 0.3, sklo: SKLO, ram: null, parapet: false, sviti: 0.4 });
    if (e.n[0] < -0.9 && e.L > 10) K.okna(F, e.A, e.B, { rady: [[z, z + 4.2]], pocet: 2, sirka: 4.0, okraj: 4, sklo: '#7c8287', ram: null, parapet: false, sviti: 0 });
  }
  // východní přístavek: vrata k rampě
  for (const e of K.hrany(F, ZE)) if (e.n[0] > 0.9 && e.L > 15) K.okna(F, e.A, e.B, { rady: [[gm(e), Math.min(HE - 0.6, gm(e) + 4.0)]], rozestup: 8, sirka: 3.6, okraj: 4, sklo: '#7c8287', ram: null, parapet: false, sviti: 0 });

  // světlíky na severním křídle (ortofoto: dvě řady dlouhých pásů)
  for (const t of [20, 26]) for (const [a, b] of [[-55, -28], [-22, 0], [6, 34]]) K.box(F, a, b, t - 0.8, t + 0.8, HN - 0.2, HN + 0.35, SVETLIK, { top: '#b4c2ca' });
  // vzduchotechnika a výdechy (ortofoto: řady drobných prvků na bílých střechách)
  for (let s = -50; s < 46; s += 12) {
    K.box(F, s - 0.6, s + 0.6, 6.5, 7.7, HS - 0.2, HS + 0.6, TECH);
    K.box(F, s + 3, s + 4.2, -24, -22.8, HS - 0.2, HS + 0.6, TECH);
    K.box(F, s + 6, s + 7, -7.5, -6.5, HT - 0.2, HT + 0.5, TECH);
  }
  K.box(F, 52, 56, -12, -6, HE, HE + 1.4, TECH, { top: '#a9adaf' });
}
