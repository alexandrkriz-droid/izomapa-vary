// Vila Pupp (Jarní 1235), novobaroko ve francouzském duchu. Na Commons jsou jen 2 fotky (01: průčelí s rizalitem se
// štítem a velkým obloukovým oknem a nárožní věží s vysokou zvonovitou mansardou; 02: dlouhá strana s pilastry, balkony
// a mansardou s vikýři, mezi nimi vázy na atice). Další hledání na Commons (Jarní, Villa Pupp) nic použitelného nevrátilo.
// Rozvržení stran je proto odvozeno z půdorysu, ortofota a laseru DMP 1G: nejvyšší bod 20,0 m nad terénem je v západním
// nároží (= věž), 17,8 m v severním výstupku, medián 15,1 m / p90 16,3 m = plochý vršek mansardy.
// Rámec K.F: +s = k SZ, −s = k JV, +t = k JZ (k divákovi, svah dolů, terasa), −t = k SV (do svahu).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e8d7a6', ZED2 = '#dcc898', SVET = '#f3ead0', SOKL = '#b3a585', BRIDL = '#56627a', BRIDL2 = '#616c82';
  const SKLO = '#46525f', SKLO2 = '#2f3843', KOV = '#2b2c30', KOMIN = '#ece3c8';
  const E = 10.5, HM = 15.3;
  const RADY = [[-1.6, -0.2], [1.5, 3.9], [5.4, 7.9]];

  const P = K.pudorys(0, F, 0.3);

  // ===== 1) hmota: sokl, přízemí, patro, kordonové římsy, hlavní římsa s balustrádovou atikou =====
  K.hranol(F, P, K.dno, 0.6, SOKL, { vicko: false });
  K.hranol(F, P, 0.6, E, ZED, { vicko: false });
  K.rimsa(F, P, 0.5, 0.25, 0.15, SVET);
  K.rimsa(F, P, 4.7, 0.3, 0.15, SVET);
  K.rimsa(F, P, E - 0.7, 0.7, 0.55, SVET);

  const stred = (e) => [(e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2];
  const veze = (m) => m[0] > 5.9 && m[1] > 4.8;                     // západní nároží = věž (oddíl 4)
  for (const e of K.hrany(F, P)) {
    if (e.L < 1.6) continue;
    const m = stred(e), vid = e.divak > -0.3;
    if (veze(m)) continue;
    const zp = { rozestup: 2.7, sirka: 1.1, okraj: 0.9, sklo: SKLO, ram: SVET, ramS: 0.16, parapet: vid, pricle: vid ? SVET : false };
    if (e.L < 3.6) { delete zp.rozestup; zp.pocet = 1; zp.okraj = 0.4; }
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[0]], sirka: 0.9, pricle: false, ram: null });
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[1]] });
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[2]], oblouk: vid ? 'seg' : 0 });
    if (vid && e.L > 3.6) {                                             // nárožní pilastry
      K.pilastry(F, e.A, e.B, [0.3, e.L - 0.3], 0.55, 0.12, 0.8, E - 0.7, SVET);
      K.pasy(F, e.A, e.B, 0.6, 4.7, 0.5, K.sv(ZED, 0.92));            // bosáž přízemí
    }
  }
  // atika s balustrádou a vázami nad hlavní římsou
  const PA = K.odsad(P, 0.25);
  for (const e of K.hrany(F, PA)) {
    if (e.L < 1.6 || veze(stred(e))) continue;
    K.balustrada(F, e.A, e.B, E, 0.8, SVET, { krok: 0.32 });
    if (e.divak > -0.3) for (let u = 1.4; u < e.L - 0.8; u += 2.8) {
      const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], q = [e.A[0] + d[0] * u, e.A[1] + d[1] * u];
      K.box(F.sub(q[0], q[1]), -0.2, 0.2, -0.2, 0.2, E + 0.6, E + 1.0, SVET);
      K.rotace(F, q[0], q[1], E + 1.0, [[0.08, 0], [0.22, 0.15], [0.24, 0.35], [0.12, 0.55], [0.03, 0.7]], 6, SVET, { buf: 'X' });
    }
  }

  // ===== 2) balkony s kovovým zábradlím (fotka 02) a trojboký arkýř na JV =====
  {
    const s0 = -2.5, s1 = 0.5, h = 4.9;
    K.box(F, s0, s1, 9.8, 10.7, h - 0.3, h, SVET);
    K.balustrada(F, [s1, 10.7], [s0, 10.7], h, 0.95, KOV, { krok: 0.18, sokl: false });
  }
  {
    const AR = [[-10.0, 4.5], [-11.2, 3.1], [-11.3, 1.9], [-10.1, 0.4]];
    for (const h of [4.9, E]) {
      const AO = AR.map(([s, t], i) => [s - (i === 1 || i === 2 ? 0.5 : 0.15), t]);
      K.deska(F, AO, h, SVET);
      for (let i = 0; i < 3; i++) K.balustrada(F, AO[i], AO[i + 1], h, 0.95, KOV, { krok: 0.18, sokl: false });
    }
  }

  // ===== 3) mansarda s plochým vrškem a vikýři =====
  const R = K.ccw([[-10.0, -7.8], [5.9, -7.8], [5.9, 4.9], [10.6, 4.9], [10.6, 9.9], [-5.6, 9.9], [-6.0, 8.1], [-10.0, 8.1]]);
  const RI = K.odsad(R, -1.7), RO = K.odsad(R, 0.4);
  const awR = [1, F.P(0, 0, HM)[1], F.P(0, 0, E)[1], 0];
  for (let i = 0; i < R.length; i++) {
    const j = (i + 1) % R.length;
    K.quad('R', F, [...RO[i], E + 0.1], [...RO[j], E + 0.1], [...RI[j], HM], [...RI[i], HM], BRIDL, awR);
  }
  K.deska(F, RI, HM, BRIDL2, { buf: 'R' });
  for (const e of K.hrany(F, RI)) if (e.L > 2) K.balustrada(F, e.A, e.B, HM, 0.4, KOV, { krok: 0.6, sokl: false });
  // západní křídlo mezi věží a severním výstupkem (s 5.9..10.6, t −2.7..4.9) – nižší mansarda
  K.mansarda(F, 5.9, 10.9, -2.7, 4.9, E, 3.6, 1.6, 1.0, BRIDL, { presah: 0.4, horni: BRIDL2 });

  // vikýře se segmentovým nástavcem (fotky 01, 02)
  const vikyr = (s, t, a, w = 1.4) => {
    const G = F.sub(s, t, a);
    K.box(G, -w / 2, w / 2, -1.5, 0, E + 0.3, E + 2.6, SVET);
    K.okna(G, [w / 2, 0], [-w / 2, 0], { pocet: 1, sirka: w * 0.55, rady: [[E + 0.6, E + 2.2]], oblouk: 'seg', sklo: SKLO, ram: null, parapet: false, od: 0.02 });
    K.stit(G, [w / 2 + 0.1, 0], [-w / 2 - 0.1, 0], E + 2.6, 0.7, SVET, 'pul', { tl: 0.3, od: -0.2, lem: SVET });
    K.sedlo(G, -w / 2, w / 2, -1.7, -0.1, E + 2.6, 0.55, BRIDL, { osa: 't', presah: 0.1, stit: SVET, tasky: false });
  };
  const A90 = Math.PI / 2;
  for (const s of [-8.0, -4.0, -1.0, 2.0, 4.6]) vikyr(s, 9.7, 0);             // JZ
  for (const t of [-5.5, -2.0, 5.8]) vikyr(-9.8, t, A90);                     // JV
  for (const s of [-7.5]) vikyr(s, -7.6, Math.PI);                            // SV
  for (const t of [-5.5]) vikyr(8.4, t, -A90);                                // SZ

  // ===== rizalit se štítem a velkým obloukovým oknem na SZ (fotka 01) =====
  {
    const t0 = -0.7, t1 = 3.0, sF = 11.15;
    K.okna(F, [sF, t0], [sF, t1], { pocet: 1, sirka: 1.4, rady: [[1.6, 8.2]], oblouk: 'pul', sklo: SKLO, ram: SVET, ramS: 0.2, parapet: false, pricle: SVET });
    K.stit(F, [sF, t0 - 0.3], [sF, t1 + 0.3], E - 0.1, 2.6, ZED, 'troj', { tl: 0.4, od: -0.4, lem: SVET });
    K.okna(F, [sF + 0.05, t0], [sF + 0.05, t1], { pocet: 1, sirka: 0.7, rady: [[E + 0.4, E + 1.0]], oblouk: 'pul', sklo: SKLO, ram: SVET, ramS: 0.1, parapet: false });
    K.sedlo(F, 6.5, sF, t0 - 0.3, t1 + 0.3, E - 0.1, 2.6, BRIDL, { osa: 's', presah: 0.3, stit: false, tasky: false });
  }
  // severní výstupek s vyšší valbovou střechou (laser 17,8 m) a štítem k SV
  {
    K.valba(F, 2.8, 8.6, -10.2, -5.0, E, 5.6, BRIDL, { presah: 0.4 });
    K.stit(F, [7.6, -10.45], [3.8, -10.45], E - 0.1, 2.2, ZED, 'troj', { tl: 0.4, od: -0.3, lem: SVET });
    K.sedlo(F, -4.7, 2.8, -9.4, -6.5, E, 2.4, BRIDL, { osa: 't', presah: 0.3, stit: ZED, tasky: false, valba: [0, 0] });
  }

  // ===== 4) nárožní věž na Z se zvonovitou mansardou, lucernou a hrotem (fotka 01, laser 20,0 m) =====
  {
    const s = 8.35, t = 7.55, w = 4.7, d = 5.2, T1 = E + 3.1;
    const Q = [[s - w / 2, t - d / 2], [s + w / 2, t - d / 2], [s + w / 2, t + d / 2], [s - w / 2, t + d / 2]];
    K.hranol(F, Q, K.dno, 0.6, SOKL, { vicko: false });
    K.hranol(F, Q, 0.6, T1, ZED, { vicko: false });
    for (const e of K.hrany(F, Q)) {
      const vid = e.divak > -0.3;
      K.okna(F, e.A, e.B, { pocet: 1, sirka: 1.2, rady: [RADY[0]], sklo: SKLO, ram: null, parapet: false });
      K.okna(F, e.A, e.B, { pocet: 1, sirka: 1.3, rady: [RADY[1]], oblouk: 'pul', sklo: SKLO, ram: SVET, ramS: 0.18, pricle: vid ? SVET : false });
      K.okna(F, e.A, e.B, { pocet: 1, sirka: 1.2, rady: [RADY[2]], sklo: SKLO, ram: SVET, ramS: 0.16, pricle: vid ? SVET : false });
      K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.9, rady: [[E + 0.4, T1 - 0.6]], oblouk: 'pul', sklo: SKLO, ram: SVET, ramS: 0.12, parapet: false });
      if (vid) K.pilastry(F, e.A, e.B, [0.3, e.L - 0.3], 0.6, 0.14, 0.8, T1 - 0.6, SVET);
    }
    K.rimsa(F, Q, 4.7, 0.3, 0.15, SVET);
    K.rimsa(F, Q, E - 0.7, 0.7, 0.5, SVET);
    K.rimsa(F, Q, T1 - 0.5, 0.5, 0.45, SVET);
    // balkon s balustrádou na JZ straně věže v patře (fotka 01)
    K.box(F, s - 1.6, s + 1.6, t + d / 2, t + d / 2 + 1.0, 4.6, 4.9, SVET);
    K.balustrada(F, [s + 1.6, t + d / 2 + 1.0], [s - 1.6, t + d / 2 + 1.0], 4.9, 0.95, SVET, { krok: 0.3 });
    // zvonovitá mansarda (čtyřboká, vypouklá), nahoře lucerna s kupolkou a hrot
    const k = Math.SQRT2, hw = Math.max(w, d) / 2 + 0.35;
    const prof = [[hw * k, 0], [hw * 0.97 * k, 1.3], [hw * 0.86 * k, 2.6], [hw * 0.66 * k, 3.6], [hw * 0.42 * k, 4.2], [0.75 * k, 4.4]];
    K.rotace(F, s, t, T1, prof, 4, BRIDL, { rot: Math.PI / 4 });
    K.deska(F, [[s - 0.75, t - 0.75], [s + 0.75, t - 0.75], [s + 0.75, t + 0.75], [s - 0.75, t + 0.75]], T1 + 4.4, BRIDL2, { buf: 'R' });
    for (const [ds, dt, a] of [[0, hw - 0.6, 0], [hw - 0.6, 0, -A90], [-hw + 0.6, 0, A90]]) {
      const G = F.sub(s + ds, t + dt, a);
      K.box(G, -0.4, 0.4, -0.8, 0, T1 + 0.9, T1 + 2.1, SVET);
      K.okna(G, [0.4, 0], [-0.4, 0], { pocet: 1, sirka: 0.45, rady: [[T1 + 1.1, T1 + 1.8]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, od: 0.02 });
      K.stit(G, [0.5, 0], [-0.5, 0], T1 + 2.1, 0.35, SVET, 'pul', { tl: 0.2, od: -0.15, rimsa: false });
    }
    K.valec(F, s, t, 0.55, T1 + 4.4, T1 + 5.3, 8, SVET);
    K.kupole(F, s, t, 0.65, T1 + 5.3, 0.6, BRIDL, { n: 8 });
    K.box(F.sub(s, t), -0.05, 0.05, -0.05, 0.05, T1 + 5.9, T1 + 7.4, KOV);
    K.koule(F, s, t, T1 + 6.5, 0.12, '#c9b06a');
  }

  // terasa s balustrádou pod JZ průčelím (ortofoto, fotka 01 vpravo dole)
  {
    const t0 = 9.9, t1 = 12.6, s0 = -5.4, s1 = 5.9;
    K.hranol(F, [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], K.dno, 0.4, SOKL, { vicko: '#cfc4a8' });
    K.balustrada(F, [s1, t1], [s0, t1], 0.4, 0.9, SVET, { krok: 0.32 });
    K.balustrada(F, [s0, t1], [s0, t0], 0.4, 0.9, SVET, { krok: 0.32 });
  }
  // komíny
  for (const [s, t] of [[-6.0, -4.0], [-6.0, 4.0], [1.0, -5.0], [1.0, 6.0]]) K.box(F.sub(s, t), -0.45, 0.45, -0.5, 0.5, HM - 0.3, HM + 1.4, KOMIN, { top: '#4e4a45' });
}
