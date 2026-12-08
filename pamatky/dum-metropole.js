// Dům Metropole (Pod Jelením skokem 362/5), 1886, novorenesance s bohatou pískovcovou výzdobou.
// Podle fotek z Commons (03, 05, 08 úzké průčelí k JJZ s arkýřem, sloupovou lodžií a volutovým štítem; 01 nároží k JJV
// s lodžiemi a věžičkou s měděnou cibulí; 04, 09, 10 detaily oken, balkonů a soch v nikách) a ortofota (mansardová
// střecha s vikýři po obou delších stranách). Laser DMP 1G v půdorysu nemá žádné body (ani po novém spuštění
// podklady_laser.py), výšky jsou z fotek (5 podlaží + podkroví) a z dat mapy (top 20,4 m nad M.g).
// Rámec K.F: +s = k JJZ (úzké průčelí, k divákovi), −s = k SSV (do svahu), −t = k ZSZ (ulice Pod Jelením skokem),
// +t = k VJV (svah dolů, balkony).
export default function (M, K) {
  const F = K.F;
  const PIS = '#bca37b', PIS2 = '#a8916c', SVET = '#d9c79e', ZLUT = '#ddca94', SOKL = '#8f8270';
  const STRECHA = '#5b6168', STRECHA2 = '#666c73', MED = '#6f9e8a', SKLO = '#46525f', SKLO2 = '#2f3843', NIKA = '#8d7a5c';

  const P = K.ccw([[-10.7, 6.1], [-10.4, -5.4], [8.3, -6.1], [8.5, 0.9], [8.7, 4.3], [7.0, 6.1]]);   // bez arkýře (oddíl 2)
  const hb = Math.min(...P.map(([s, t]) => K.vyskaF(F, s, t)), 0);   // nejnižší terén pod půdorysem (průčelí)
  const L0 = hb + 3.4, L1 = hb + 7.4, L2 = hb + 11.0, L3 = hb + 14.4, E = hb + 17.0, HM = E + 3.4;
  const RADY = [[hb + 1.0, hb + 2.7], [L0 + 0.9, L0 + 3.1], [L1 + 0.8, L1 + 2.8], [L2 + 0.7, L2 + 2.6]];

  // ===== 1) hmota: rustikovaný suterén, pískovcová patra, římsy, vlys pod hlavní římsou =====
  K.hranol(F, P, K.dno, L0, PIS2, { vicko: false });
  K.hranol(F, P, L0, E, PIS, { vicko: false });
  K.rimsa(F, P, L0 - 0.1, 0.3, 0.2, SVET);
  K.rimsa(F, P, L1 - 0.1, 0.25, 0.15, SVET);
  K.rimsa(F, P, L2 - 0.1, 0.25, 0.15, SVET);
  K.rimsa(F, P, L3, 0.2, 0.08, SVET);
  K.rimsa(F, P, E - 0.6, 0.6, 0.65, SVET, { top: PIS2 });

  const stred = (e) => [(e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2];
  for (const e of K.hrany(F, P)) {
    if (e.L < 2.0) continue;
    const m = stred(e), vid = e.divak > -0.3;
    const celo = e.n[0] > 0.8;                                            // úzké průčelí (+s)
    if (vid) {
      K.pasy(F, e.A, e.B, hb, L0, 0.55, K.sv(PIS2, 0.85));
      K.pasy(F, e.A, e.B, L3 + 0.2, E - 0.6, 0.45, K.sv(PIS, 1.08), { od: 0.04 });   // ornamentální vlys
    }
    const zp = { sirka: 1.15, okraj: 0.9, sklo: SKLO, ram: vid ? SVET : null, ramS: 0.16, parapet: vid, pricle: vid ? SVET : false };
    if (celo) continue;                                                   // úzké průčelí řeší oddíl 2
    zp.rozestup = 2.6;
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[0]], sirka: 1.0, oblouk: 'seg', pricle: false });
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[1]], oblouk: vid || e.sv.includes('V') ? 'pul' : 0 });
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[2], RADY[3]] });
    if (vid) {   // římsové nadokenní frontony v 2. patře
      const L = e.L, d = [(e.B[0] - e.A[0]) / L, (e.B[1] - e.A[1]) / L];
      const n = Math.max(1, Math.floor((L - 1.8 + 2.6 - 1.15) / 2.6)), sp = 2.6, u0 = (L - sp * (n - 1)) / 2;
      for (let i = 0; i < n; i++) {
        const u = u0 + i * sp, c = [e.A[0] + d[0] * u, e.A[1] + d[1] * u];
        const G = F.sub(c[0], c[1], Math.atan2(d[1], d[0]));
        K.box(G, -0.8, 0.8, -0.3, 0.02, RADY[2][1] + 0.2, RADY[2][1] + 0.4, SVET);
      }
    }
  }
  // balkony na VJV straně (fotka 01)
  for (const [s, h] of [[-1.0, L1], [-1.0, L2], [3.0, L1]]) {
    K.box(F, s - 1.6, s + 1.6, 6.0, 7.0, h - 0.3, h, SVET);
    K.balustrada(F, [s - 1.6, 7.0], [s + 1.6, 7.0], h, 0.9, ZLUT, { krok: 0.28 });
  }

  // ===== 2) arkýř uprostřed průčelí: plný suterén a přízemí, sloupová lodžie, nahoře balkon =====
  {
    const s0 = 8.35, s1 = 10.7, t0 = -2.6, t1 = 0.9;
    K.box(F, s0, s1, t0, t1, K.dno, L0, PIS2);
    K.box(F, s0, s1, t0, t1, L0, L1, PIS);
    K.pasy(F, [s1, t0], [s1, t1], hb, L0, 0.55, K.sv(PIS2, 0.85));
    K.box(F, s0, s1 + 0.15, t0 - 0.12, t1 + 0.12, L0 - 0.1, L0 + 0.2, SVET);
    K.box(F, s0, s1, t0, t1, L2 - 0.3, L2, SVET);                                       // podlaha balkonu
    K.box(F, s1 - 0.05, s1 + 0.15, t0, t1, L0 - 0.2, L0 + 0.1, SVET);
    // lodžie ve 2. patře: zadní stěna tmavá, dva sloupy vpředu, světlý (žlutý) rám
    K.box(F, s0, s0 + 0.3, t0, t1, L1, L2 - 0.3, ZLUT);
    K.okna(F, [s0 + 0.31, t0], [s0 + 0.31, t1], { pocet: 1, sirka: 1.3, rady: [[L1 + 0.6, L2 - 0.9]], sklo: SKLO2, ram: SVET, parapet: false });
    K.box(F, s0, s1, t0, t0 + 0.45, L1, L2 - 0.3, ZLUT);
    K.box(F, s0, s1, t1 - 0.45, t1, L1, L2 - 0.3, ZLUT);
    K.sloupy(F, [s1 - 0.3, t0 + 1.05], [s1 - 0.3, t1 - 1.05], 2, L1 + 0.9, L2 - 0.3, 0.2, '#ece2c4');
    K.box(F, s1 - 0.45, s1, t0, t1, L1, L1 + 0.95, ZLUT);                              // parapet lodžie
    K.balustrada(F, [s1 - 0.2, t0 + 0.45], [s1 - 0.2, t1 - 0.45], L1, 0.9, '#ece2c4', { krok: 0.28, sokl: false });
    K.box(F, s0, s1 + 0.15, t0 - 0.1, t1 + 0.1, L2 - 0.6, L2, ZLUT);                     // kladí
    // dolní patra arkýře: velké okno
    K.okna(F, [s1, t0], [s1, t1], { pocet: 1, sirka: 1.8, rady: [[L0 + 0.7, L1 - 0.6]], sklo: SKLO, ram: SVET, ramS: 0.2, pricle: SVET, parapet: true });
    K.okna(F, [s1, t0], [s1, t1], { pocet: 1, sirka: 1.4, rady: [[hb + 1.0, hb + 2.6]], oblouk: 'seg', sklo: SKLO2, ram: SVET, parapet: false });
    for (const [A, B] of [[[s0, t0], [s1, t0]], [[s1, t1], [s0, t1]]]) K.okna(F, A, B, { pocet: 1, sirka: 0.7, okraj: 0.3, rady: [[L0 + 0.9, L1 - 0.6]], sklo: SKLO, ram: SVET, ramS: 0.1, parapet: false });
    // balkon nad arkýřem ve 3. patře
    K.balustrada(F, [s1 + 0.05, t0], [s1 + 0.05, t1], L2, 0.95, '#ece2c4', { krok: 0.28 });
    K.balustrada(F, [s0, t0], [s1, t0], L2, 0.95, '#ece2c4', { krok: 0.28 });
    K.balustrada(F, [s1, t1], [s0, t1], L2, 0.95, '#ece2c4', { krok: 0.28 });
    // vstupní portál s trojúhelníkovým frontonem v suterénu (fotka 03)
    K.stit(F, [s1 + 0.2, t0 + 0.3], [s1 + 0.2, t1 - 0.3], hb + 2.9, 0.9, SVET, 'troj', { tl: 0.25, od: 0 });
  }
  // úzké průčelí po stranách arkýře: u arkýře okno, vně nika se sochou (fotky 03, 09, 10)
  const sF = (t) => 8.3 + (t + 6.1) * 0.0385 + 0.02;                  // líc průčelí (mírně šikmý v datech)
  for (const t of [-3.55, 1.9]) {
    const A = [sF(t - 0.7), t - 0.7], B = [sF(t + 0.7), t + 0.7], zp = { pocet: 1, sirka: 1.1, sklo: SKLO, ram: SVET, ramS: 0.16, parapet: true, pricle: SVET };
    K.okna(F, A, B, { ...zp, rady: [RADY[1], RADY[2], RADY[3]] });
    K.okna(F, A, B, { ...zp, rady: [RADY[0]], oblouk: 'seg', pricle: false });
  }
  for (const t of [-5.15, 3.3]) {
    const A = [sF(t - 0.5), t - 0.5], B = [sF(t + 0.5), t + 0.5];
    for (const h of [L0 + 0.6, L1 + 0.6]) {
      K.okna(F, A, B, { pocet: 1, sirka: 0.75, rady: [[h, h + 1.9]], oblouk: 'pul', sklo: NIKA, ram: SVET, ramS: 0.1, parapet: false, sviti: 0 });
      K.socha(F, sF(t) + 0.12, t, h + 0.1, 1.6, '#d8cdb2', { a: 0 });
    }
  }
  // nárožní lodžie na JJV nároží (zkosený roh): sloupy v patrech
  {
    const A = [8.7, 4.3], B = [7.0, 6.1];
    for (const [h0, h1] of [[L0, L1], [L1, L2]]) {
      K.okna(F, A, B, { pocet: 1, sirka: 1.5, okraj: 0.2, rady: [[h0 + 0.3, h1 - 0.5]], sklo: SKLO2, ram: ZLUT, ramS: 0.2, parapet: false, sviti: 0.2 });
      K.sloupy(F, [8.9, 4.4], [7.15, 6.3], 2, h0, h1 - 0.25, 0.17, '#ece2c4');
      K.balustrada(F, [9.0, 4.5], [7.2, 6.4], h0, 0.9, ZLUT, { krok: 0.28 });
    }
  }

  // ===== 3) mansardová střecha s vikýři =====
  const s0 = -10.55, s1 = 8.4, t0 = -5.75, t1 = 6.1;
  K.mansarda(F, s0, s1, t0, t1, E, 3.0, 1.5, 0.6, STRECHA, { presah: 0.35, horni: STRECHA2 });
  // vikýře: kamenné edikuly s obloukovým nástavcem
  const vikyr = (s, t, a, w = 1.5) => {
    const G = F.sub(s, t, a);
    K.box(G, -w / 2, w / 2, -1.6, 0, E - 0.2, E + 2.5, PIS);
    K.okna(G, [w / 2, 0], [-w / 2, 0], { pocet: 1, sirka: w * 0.5, rady: [[E + 0.3, E + 1.9]], oblouk: 'pul', sklo: SKLO, ram: SVET, ramS: 0.1, parapet: false, od: 0.02 });
    K.stit(G, [w / 2 + 0.1, 0], [-w / 2 - 0.1, 0], E + 2.5, 0.8, PIS, 'pul', { tl: 0.3, od: -0.2, lem: SVET });
    K.sedlo(G, -w / 2, w / 2, -1.8, -0.1, E + 2.5, 0.6, STRECHA, { osa: 't', presah: 0.1, stit: PIS, tasky: false });
  };
  const A90 = Math.PI / 2;
  for (const s of [-8.2, -4.6, -1.0, 2.6]) { vikyr(s, t0 + 0.1, Math.PI); vikyr(s, t1 - 0.1, 0); }
  for (const t of [-4.3, 2.6]) vikyr(s1 - 0.1, t, -A90, 1.3);
  // volutový štít nad arkýřem s oknem a obeliskem
  {
    const A = [8.45, -3.7], B = [8.45, 2.0], tc = -0.85;
    K.stit(F, A, B, E - 0.6, 4.4, PIS, 'vlna', { tl: 0.5, od: -0.3, lem: SVET });
    K.okna(F, A, B, { pocet: 1, sirka: 1.1, rady: [[E + 0.5, E + 2.6]], sklo: SKLO, ram: SVET, ramS: 0.15, parapet: false, pricle: SVET });
    K.okna(F, A, B, { pocet: 1, sirka: 0.6, rady: [[E + 2.95, E + 3.5]], oblouk: 'pul', sklo: SKLO, ram: SVET, ramS: 0.1, parapet: false });
    K.sedlo(F, 3.0, 8.3, -3.5, 1.8, E - 0.6, 3.8, STRECHA, { osa: 's', presah: 0.1, stit: false, tasky: false });
    K.jehlan(F, 8.2, tc, 0.45, 0.08, E + 3.9, E + 5.6, 4, SVET, { buf: 'X' });
    K.koule(F, 8.2, tc, E + 5.6, 0.14, SVET);
  }
  // menší štít na odvráceném (severním) konci VJV strany (fotka 01 vpravo nahoře)
  K.stit(F, [-6.5, 6.15], [-10.2, 6.15], E - 0.6, 3.4, PIS, 'vlna', { tl: 0.4, od: -0.3, lem: SVET });
  K.sedlo(F, -10.2, -6.5, 1.5, 6.1, E - 0.6, 3.0, STRECHA, { osa: 't', presah: 0.1, stit: false, tasky: false });

  // ===== 4) nárožní věžička s měděnou cibulí a lucernou na JJV nároží =====
  {
    const s = 6.6, t = 4.0, r = 1.7, n = 8, H1 = E + 2.6;
    const O = Array.from({ length: n }, (_, i) => [s + Math.cos((i + 0.5) / n * Math.PI * 2) * r, t + Math.sin((i + 0.5) / n * Math.PI * 2) * r]);
    K.hranol(F, O, E - 0.6, H1, PIS, { vicko: false });
    for (const e of K.hrany(F, O)) if (e.divak > -0.2) K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.45, okraj: 0.1, rady: [[E + 0.4, H1 - 0.6]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, od: 0.03 });
    K.rimsa(F, O, H1 - 0.35, 0.35, 0.3, SVET);
    K.cibule(F, s, t, r + 0.15, H1, 4.6, MED, { n: 8, lucerna: MED });
    K.valec(F, s, t, 0.42, H1 + 2.4, H1 + 3.6, 8, MED);
    K.rotace(F, s, t, H1 + 3.6, [[0.5, 0], [0.42, 0.35], [0.22, 0.7], [0.05, 1.3]], 8, MED, { buf: 'X' });
    K.box(F.sub(s, t), -0.04, 0.04, -0.04, 0.04, H1 + 4.9, H1 + 5.9, '#3b4a44');
  }
  // komíny
  for (const [s, t] of [[-6.5, -2.0], [-1.0, 2.5], [3.0, -2.5]]) K.box(F.sub(s, t), -0.4, 0.4, -0.5, 0.5, HM - 0.3, HM + 1.3, PIS2, { top: '#4e4a45' });
}
