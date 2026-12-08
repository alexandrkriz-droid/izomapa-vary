// Lázeňský dům Trocnov (býv. Evangelický hospic), Krále Jiřího 1053/3, Julius Zeissig 1897–1899. Modelář: modelar-o.
// Bílá vila s hrázděnými prvky: kulatá nárožní věž s arkádovými lodžiemi, hrázděným patrem a kuželovou břidlicovou střechou,
// tmavě červené dřevěné balkony, volutové štíty, strmá břidlicová valbová střecha s vikýři a věžičkou, terasa s dvojitým
// schodištěm k ulici. Podle fotek z Commons (01 průčelí, 03 nároží s věží a JJZ štít, 04/06 pohlednice), ortofota a laseru
// (medián 19,2 m, p90 22,9 m). Rámec K.F: +s = SSV, −s = JJZ (štít k divákovi), −t = VJV (průčelí k ulici), +t = ZSZ (zahrada).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e9e4d5', ZED2 = '#ddd6c4', SOKL = '#c3baa6', BRID = '#4a4f57', BRID2 = '#555a62';
  const DREVO = '#6f3a30', HRAZ = '#5a3229', SKLO = '#46525f', SKLO2 = '#303b47', BILA = '#f2eee3';
  const E = 16.4, HR = 23.0;                                  // okap, hřeben
  const RADY = [[2.6, 4.6], [6.3, 8.4], [9.9, 12.0], [13.4, 15.3]];
  const TV = [-8.6, -7.9], RV = 3.7;                          // věž: střed a poloměr

  // půdorys bez oblouku věže (věž je zvlášť jako válec)
  const P0 = K.pudorys(0, F, 0.25);
  const P = P0.filter(([s, t]) => !(s > -12.3 && s < -5.0 && t < -7.6));

  // ===== 1) zdi =====
  K.hranol(F, P, K.dno, 1.6, SOKL, { vicko: false });
  K.hranol(F, P, 1.6, E, ZED, { vicko: false });
  K.rimsa(F, P, 1.5, 0.25, 0.12, ZED2);
  K.rimsa(F, P, E - 0.45, 0.45, 0.5, BILA);
  for (const e of K.hrany(F, P)) {
    if (e.L < 1.6) continue;
    const vid = e.divak > -0.3, sous = e.soused > 0.5;   // u přistavěných nízkých sousedů okna jen nahoře
    const z = { rozestup: 2.7, sirka: 1.15, okraj: 0.9, sklo: SKLO, ram: vid ? BILA : null, ramS: 0.12, parapet: vid, pricle: vid ? BILA : false };
    if (e.L < 3.4) { delete z.rozestup; z.pocet = 1; z.okraj = 0.4; }
    K.okna(F, e.A, e.B, { ...z, rady: RADY.slice(sous ? 2 : 0, 3) });
    K.okna(F, e.A, e.B, { ...z, rady: [RADY[3]], oblouk: 'pul' });
  }

  // dřevěný balkon na zdi A -> B (vnějšek vpravo), podlaha h, hloubka hl
  const balkon = (A, B, h, hl = 1.0, u0 = 0, u1 = null) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ang = Math.atan2(B[1] - A[1], B[0] - A[0]), G = F.sub(A[0], A[1], ang);
    const a = u0, b = u1 ?? L;
    K.box(G, a, b, -hl, 0, h - 0.25, h, BILA);
    for (let u = a + 1.2; u < b - 0.6; u += 2.2) K.box(G, u - 0.08, u + 0.08, -0.5, 0, h - 0.9, h - 0.25, BILA);   // konzoly
    K.box(G, a, b, -hl, -hl + 0.08, h, h + 0.95, DREVO);
    K.box(G, a, a + 0.08, -hl, 0, h, h + 0.95, DREVO);
    K.box(G, b - 0.08, b, -hl, 0, h, h + 0.95, DREVO);
    K.box(G, a, b, -hl - 0.03, -hl + 0.1, h + 0.95, h + 1.05, '#4d2a23');
  };

  // ===== 2) průčelí k ulici (−t): střední část s balkony a portálem, terasa a schodiště =====
  const FA = [-4.9, -7.2], FB = [8.16, -7.2];
  balkon(FA, FB, 6.05, 1.0);
  balkon(FA, FB, 9.65, 1.0);
  K.dvere(F, FB, FA, 6.5, 1.8, 4.4, { oblouk: 'pul', barva: '#3b2a22', ram: BILA, ramS: 0.3, h0: 1.6 });
  // terasa s balustrádou od věže k rizalitu, dvojité schodiště uprostřed
  K.box(F, -5.0, 8.2, -9.4, -7.2, K.dno, 1.6, ZED2, { top: '#cfc7b3' });
  K.balustrada(F, [-5.0, -9.3], [-0.2, -9.3], 1.6, 0.9, BILA, { krok: 0.4 });
  K.balustrada(F, [3.4, -9.3], [8.2, -9.3], 1.6, 0.9, BILA, { krok: 0.4 });
  K.schody(F.sub(1.6, -9.4, -Math.PI / 2), 0, 2.6, -1.7, 1.7, 0, 1.6, 6, '#cfc7b3');

  // ===== 3) kulatá nárožní věž =====
  {
    const n = 16, [s, t] = TV, kd = F.kDivakovi;
    const kruh = (r, rot = 0) => Array.from({ length: n }, (_, i) => [s + Math.cos(rot + i / n * Math.PI * 2) * r, t + Math.sin(rot + i / n * Math.PI * 2) * r]);
    const O = kruh(RV);
    K.hranol(F, O, K.dno, 1.6, SOKL, { vicko: false });
    K.hranol(F, O, 1.6, E, ZED, { vicko: false });
    // terasa kolem paty věže (k ulici a k jihu), arkády pod ní
    const T = [];
    for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.55 + i / 10 * Math.PI * 1.05; T.push([s + Math.cos(a) * (RV + 1.8), t + Math.sin(a) * (RV + 1.8)]); }
    for (let i = 10; i >= 0; i--) { const a = Math.PI * 0.55 + i / 10 * Math.PI * 1.05; T.push([s + Math.cos(a) * (RV - 0.2), t + Math.sin(a) * (RV - 0.2)]); }
    K.hranol(F, T, K.dno, 1.6, ZED2, { vicko: '#cfc7b3' });
    for (let i = 0; i < 10; i++) {
      const a0 = Math.PI * 0.55 + i / 10 * Math.PI * 1.05, a1 = Math.PI * 0.55 + (i + 1) / 10 * Math.PI * 1.05;
      const A = [s + Math.cos(a0) * (RV + 1.8), t + Math.sin(a0) * (RV + 1.8)], B = [s + Math.cos(a1) * (RV + 1.8), t + Math.sin(a1) * (RV + 1.8)];
      K.balustrada(F, A, B, 1.6, 0.85, BILA, { krok: 0.45, sokl: false });
      if (i % 2 === 0) K.okna(F, B, A, { pocet: 1, sirka: 0.9, rady: [[0.0, 0.7]], oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false });
    }
    // přízemí: okna; 1. a 2. patro: arkádové lodžie (tmavé oblouky se sloupky a dřevěným zábradlím); 3. patro okna
    const he = K.hrany(F, O);
    he.forEach((e, i) => {
      const vid = e.divak > -0.5;
      if (!vid) return;
      if (i % 2 === 0) {
        K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.9, okraj: 0.2, rady: [RADY[0], RADY[3]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: BILA });
        K.okna(F, e.A, e.B, { pocet: 1, sirka: 1.25, okraj: 0.1, rady: [[6.0, 8.3], [9.6, 11.9]], oblouk: 'pul', sklo: '#3a3632', ram: null, parapet: false, sviti: 0.15 });
        K.okna(F, e.A, e.B, { pocet: 1, sirka: 1.3, okraj: 0.1, rady: [[6.0, 6.85], [9.6, 10.45]], sklo: DREVO, ram: null, parapet: false, sviti: 0, od: 0.08 });
      }
    });
    K.rimsa(F, O, 5.7, 0.3, 0.15, BILA);
    K.rimsa(F, O, 9.3, 0.3, 0.15, BILA);
    // vyložené hrázděné patro nad okapem
    const O2 = kruh(RV + 0.35), H0 = E - 0.6, H1 = E + 3.3;
    K.rimsa(F, O, H0 - 0.5, 0.5, 0.35, HRAZ);
    K.hranol(F, O2, H0, H1, ZED, { vicko: false });
    K.hrany(F, O2).forEach((e, i) => {
      if (e.divak < -0.55) return;
      const L = e.L, ang = Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]), G = F.sub(e.A[0], e.A[1], ang);
      K.box(G, -0.06, 0.12, -0.06, 0.0, H0, H1, HRAZ);                                    // sloupek
      K.box(G, 0, L, -0.06, 0.0, H0, H0 + 0.25, HRAZ);                                    // práh
      K.box(G, 0, L, -0.06, 0.0, H1 - 0.25, H1, HRAZ);                                    // vaznice
      K.box(G, 0, L, -0.06, 0.0, H0 + 1.0, H0 + 1.15, HRAZ);                              // parapetní paždík
      K.tram(G, [0.1, -0.04, H0 + 0.2], [L - 0.1, -0.04, H0 + 1.0], 0.14, 0.04, HRAZ);   // vzpěra (slunce)
      K.okna(G, [0, 0], [L, 0], { pocet: 1, sirka: 0.95, okraj: 0.1, rady: [[H0 + 1.25, H1 - 0.45]], sklo: SKLO, ram: null, parapet: false });
    });
    K.rimsa(F, O2, H1 - 0.1, 0.3, 0.3, HRAZ);
    // kuželová střecha z břidlice, vikýřky, kříž
    const rk = RV + 0.8, H2 = H1 + 0.2, VK = H2 + 6.4;
    K.jehlan(F, s, t, rk, 0.25, H2, VK - 0.4, n, BRID, { rot: 0 });
    K.jehlan(F, s, t, 0.25, 0, VK - 0.4, VK, n, BRID, { rot: 0 });
    K.jehlan(F, s, t, rk + 0.01, rk, H1 + 0.18, H2, n, BRID, { rot: 0 });
    for (const a of [Math.atan2(kd[1], kd[0]), Math.atan2(kd[1], kd[0]) + 2.2]) {
      const r = rk * 0.55, G = F.sub(s + Math.cos(a) * r, t + Math.sin(a) * r, a - Math.PI / 2);
      K.box(G, -0.35, 0.35, -0.2, 0.4, H2 + 2.0, H2 + 3.0, ZED);
      K.okna(G, [0.35, 0.4], [-0.35, 0.4], { pocet: 1, sirka: 0.4, okraj: 0.1, rady: [[H2 + 2.15, H2 + 2.8]], sklo: SKLO2, ram: null, parapet: false });
      K.jehlan(G, 0, 0.1, 0.55, 0, H2 + 3.0, H2 + 3.9, 4, BRID);
    }
    K.koule(F, s, t, VK, 0.18, '#3d3a36');
    K.kriz(F, s, t, VK + 0.3, 1.4, '#3d3a36');
  }

  // ===== 4) rizalit se štítem v průčelí (s 8.2..13, t −8.3): arkýř, velké okno, volutový štít =====
  {
    const A = [8.16, -8.32], B = [13.01, -8.25];
    K.stit(F, A, B, E - 0.3, 6.0, ZED, 'vlna', { tl: 0.45, od: -0.3, lem: BILA });
    K.okna(F, A, B, { pocet: 2, sirka: 0.7, okraj: 1.5, rady: [[E + 1.0, E + 2.6]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.2 });
    K.okna(F, A, B, { pocet: 1, sirka: 0.6, rady: [[E + 3.6, E + 4.6]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, od: 0.2 });
    K.sedlo(F, 8.16, 13.0, -8.3, 0.0, E - 0.3, 6.0, BRID, { osa: 't', presah: 0.2, valba: [0, 3], stit: false });
    // arkýř v 1.–2. patře
    const G = F.sub(10.6, -8.3, 0);
    K.box(G, -1.4, 1.4, -1.0, 0, 5.6, 12.3, ZED);
    K.okna(G, [-1.4, -1.0], [1.4, -1.0], { pocet: 2, sirka: 0.8, okraj: 0.45, rady: [[6.3, 8.4], [9.9, 11.8]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: BILA });
    K.jehlan(G, 0, -0.5, 1.6, 0.5, 4.6, 5.6, 4, ZED2, { buf: 'X', rot: Math.PI / 4 });
    K.box(G, -1.5, 1.5, -1.1, 0, 12.3, 12.6, BILA);
  }

  // ===== 5) JJZ štít k divákovi (−s, t −7.8..2.8) s dřevěnými verandami =====
  {
    const A = [-15.0, 2.83], B = [-14.63, -7.78];
    K.stit(F, A, B, E - 0.3, 6.2, ZED, 'vlna', { tl: 0.45, od: -0.3, lem: BILA });
    K.okna(F, A, B, { pocet: 2, sirka: 0.75, okraj: 3.2, rady: [[E + 1.0, E + 2.7]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.2 });
    K.okna(F, A, B, { pocet: 1, sirka: 0.6, rady: [[E + 3.7, E + 4.8]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, od: 0.2 });
    K.sedlo(F, -15.0, -5.0, -7.8, 2.8, E - 0.3, 6.2, BRID, { osa: 's', presah: 0.25, valba: [0, 3], stit: false });
    // dřevěné verandy ve třech patrech pod štítem (pohlednice 03)
    for (const h of [6.05, 9.65, 13.2]) balkon(A, B, h, 1.3, 2.4, 8.6);
    const G = F.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));
    for (const u of [2.45, 5.5, 8.55]) K.box(G, u - 0.1, u + 0.1, -1.3, -1.12, 6.05, 14.2, DREVO);
    K.box(G, 2.4, 8.6, -1.35, 0, 14.2, 14.45, DREVO);
  }

  // ===== 6) střechy =====
  const RS = { presah: 0.45 };
  K.sedlo(F, -14.6, 13.0, -7.2, 7.8, E, HR - E, BRID, { ...RS, valba: [7.5, 7.5] });                // hlavní valba
  K.sedlo(F, -14.2, -2.5, 3.0, 11.7, E, 5.6, BRID, { ...RS, osa: 't', valba: [0, 5.85] });           // křídlo do zahrady
  K.sedlo(F, 11.0, 14.9, -1.0, 7.9, E, 5.2, BRID, { ...RS, osa: 't', valba: [1.9, 1.9] });           // severní konec
  // vikýř s dřevěným balkonem nad středem průčelí a menší vikýře
  {
    const G = F.sub(1.6, -6.0, 0);
    K.box(G, -2.6, 2.6, -1.3, 2.5, E, E + 2.8, ZED);
    K.okna(G, [-2.6, -1.3], [2.6, -1.3], { pocet: 3, sirka: 0.9, okraj: 0.6, rady: [[E + 0.6, E + 2.3]], sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false });
    K.box(G, -2.6, 2.6, -2.3, -1.3, E - 0.25, E, BILA);
    K.box(G, -2.6, 2.6, -2.3, -2.22, E, E + 0.95, DREVO);
    K.sedlo(G, -2.8, 2.8, -1.6, 2.5, E + 2.8, 1.2, BRID2, { osa: 't', presah: 0.2, valba: [0.6, 0], stit: false });
    // osmiboká věžička nad vikýřem
    const s = 4.4, t = -3.6;
    K.valec(F, s, t, 1.1, HR - 3.0, HR - 1.0, 8, ZED);
    K.okna(F.sub(s, t, Math.PI / 2), [1.15, -0.45], [1.15, 0.45], { pocet: 1, sirka: 0.5, rady: [[HR - 2.6, HR - 1.4]], sklo: SKLO2, ram: null, parapet: false });
    K.jehlan(F, s, t, 1.35, 0, HR - 1.0, HR + 1.3, 8, BRID);
    K.box(F.sub(s, t), -0.03, 0.03, -0.03, 0.03, HR + 1.3, HR + 2.8, '#3d3a36');
  }
  const vikyr = (s, t, a) => K.vikyr(F, s, t, a, 1.3, 1.6, E + 0.3, 1.6, ZED, BRID);
  for (const s of [-8.0, -3.0, 6.0]) vikyr(s, 6.5, 0);               // k zahradě
  for (const t of [7.5]) vikyr(-13.5, t, Math.PI / 2);
  vikyr(-3.5, -5.6, Math.PI);
  // komíny
  for (const [s, t] of [[-6.0, 0.5], [1.0, 3.5], [7.0, 0.0], [-10.0, 5.5]]) K.box(F.sub(s, t), -0.4, 0.4, -0.5, 0.5, HR - 2.5, HR + 1.0, ZED2, { top: '#3d3a36' });
}
