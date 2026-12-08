// Vila Vyšehrad (Krále Jiřího 1087/5), Robert Příhoda 1901, historismus (neorenesance / francouzský zámecký styl). Modelář: modelar-u.
// Lososově růžová omítka s bílými šambránami, pilastry a římsami, oranžové kartuše, břidlicová mansardová střecha s plochým
// vrcholem a litinovým hřebenovým zábradlím, bílé štítové vikýře; na západním nároží hranolová věž s vlysem obloučků,
// vysokou zvonovitou břidlicovou střechou s vikýři a korunou zábradlí; na SV nároží průčelí polygonální arkýřová věžička
// s jehlancovou špicí. Průčelí k ulici: portikus se dvěma oranžovými sloupy, kovaná balkonová zábradlí, lodžie se sloupky.
// Podle fotek z Commons (01/04/08 průčelí, 02 nároží s věží, 05/10 arkýřová věžička, 06 se sousední vilou Smetana), ortofota
// a laseru (medián 20,6 m, max 21,2 m = plochý vrchol mansardy). Rámec K.F: +s = SSV, −s = JJZ (k divákovi),
// −t = VJV (průčelí k ulici), +t = ZSZ (zadní strana, k divákovi).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e2b9a0', ZED2 = '#d8ab91', BILA = '#f0e9dd', SOKL = '#9b9283', BRID = '#4a4f58', BRID2 = '#555b64';
  const ORANZ = '#c8673f', SLOUP = '#d98a55', SKLO = '#46525f', SKLO2 = '#323b46', KOV = '#2b2c2f', CERV = '#8a3a33';
  const E = 16.0, V1 = 4.3, MK = 1.7, TOP = E + V1 + 0.5;          // okap (hlavní římsa), mansarda, plochý vrchol
  const R = [[2.0, 4.0], [5.6, 7.9], [9.3, 11.5], [12.8, 14.7]];   // okna po patrech (přízemí zvýšené)
  const TS = [-9.77, -5.08, 1.1, 5.74];                            // věž: s0, s1, t0, t1
  const AT = [8.45, -6.2], AR = 1.75;                              // arkýřová věžička: střed, poloměr

  // hlavní hmota = půdorys z dat (sestav.py, rámec K.F) bez věže (věž zvlášť); arkýřová věžička překrývá nároží
  const PH = K.ccw([[-4.49, 5.45], [-5.08, 5.45], [-5.08, 1.1], [-9.6, 1.1], [-9.64, -6.44], [-8.8, -6.31], [-8.8, -5.91], [-6.58, -5.91],
    [-6.62, -7.5], [7.22, -7.53], [7.19, -4.97], [9.78, -4.91], [9.69, 5.82], [2.97, 5.81], [3.05, 5.01], [1.88, 5.07], [1.85, 7.53],
    [-2.39, 7.45], [-2.26, 5.03], [-4.48, 4.99]]);

  // ===== 1) zdi, sokl, římsy, pilastry =====
  K.hranol(F, PH, K.dno, 1.4, SOKL, { vicko: false });
  K.hranol(F, PH, 1.4, E, ZED, { vicko: false });
  K.rimsa(F, PH, 1.3, 0.2, 0.1, BILA);
  K.rimsa(F, PH, 4.6, 0.3, 0.12, BILA);
  K.rimsa(F, PH, 8.4, 0.22, 0.1, BILA);
  K.rimsa(F, PH, E - 0.55, 0.55, 0.55, BILA);

  // okno s bílou šambránou (zeď A -> B, vnějšek vpravo, u od A); o.dvoj = dvojokno
  const okno = (A, B, u, r, o = {}) => {
    const w = o.w ?? (o.dvoj ? 1.6 : 1.05);
    K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [r], sklo: SKLO, ram: BILA, ramS: 0.18, pricle: BILA, parapet: true, od: 0.05, oblouk: o.oblouk });
  };
  const kartuse = (A, B, u, h) => K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: 0.9, rady: [[h, h + 0.5]], sklo: ORANZ, ram: null, parapet: false, sviti: 0, od: 0.06 });
  // balkon s kovaným zábradlím na zdi A -> B
  const balkon = (A, B, u, w, h, hl = 0.9) => {
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const G = F.sub(A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L, ang);
    K.box(G, -w / 2, w / 2, -hl, 0, h - 0.3, h, BILA);
    for (const x of [-w / 2 + 0.5, w / 2 - 0.5]) K.box(G, x - 0.15, x + 0.15, -0.55, 0, h - 1.0, h - 0.3, BILA);   // konzoly
    K.box(G, -w / 2, w / 2, -hl, -hl + 0.06, h + 0.85, h + 0.95, KOV);
    for (let x = -w / 2; x <= w / 2 + 0.01; x += w / Math.max(2, Math.round(w / 0.5))) K.box(G, x - 0.03, x + 0.03, -hl, -hl + 0.06, h, h + 0.85, KOV);
  };
  // štítový vikýř (vyrůstá z fasády přes římsu do mansardy): zeď A -> B, u od A, šířka w
  const vikyr = (A, B, u, w = 2.5) => {
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const G = F.sub(A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L, ang);   // lokální −t = ven
    const h0 = E - 0.6, h1 = E + 2.4;
    K.box(G, -w / 2, w / 2, -0.15, 1.8, h0, h1, ZED);
    K.okna(G, [-w / 2, -0.15], [w / 2, -0.15], { pozice: [w / 2 - 0.42, w / 2 + 0.42], pocet: 2, sirka: 0.7, rady: [[E + 0.2, E + 1.9]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, od: 0.03 });
    K.box(G, -w / 2 - 0.12, -w / 2 + 0.15, -0.3, 0.2, h0, h1, BILA); K.box(G, w / 2 - 0.15, w / 2 + 0.12, -0.3, 0.2, h0, h1, BILA);
    K.stit(G, [-w / 2, -0.15], [w / 2, -0.15], h1, 1.4, BILA, 'troj', { tl: 0.25, od: -0.1, rimsa: false });
    K.sedlo(G, -w / 2, w / 2, -0.15, 2.0, h1, 1.35, BRID2, { osa: 't', presah: 0.12, stit: false });
  };

  // ===== 2) průčelí VJV (−t): portikus, balkony, lodžie =====
  const FA = [-6.62, -7.5], FB = [7.22, -7.53], uF = (s) => s - FA[0];
  {
    const osy = [-3.9, 0.3, 4.5];
    for (const s of osy) {
      okno(FA, FB, uF(s), R[0], { dvoj: true }); okno(FA, FB, uF(s), R[1], { dvoj: true, oblouk: s === 0.3 ? 'pul' : 'seg' });
      okno(FA, FB, uF(s), R[2], { dvoj: true }); okno(FA, FB, uF(s), R[3], { dvoj: true });
      kartuse(FA, FB, uF(s), R[3][1] + 0.45);
    }
    balkon(FA, FB, uF(0.3), 3.4, R[1][0] - 0.05, 0.8);
    balkon(FA, FB, uF(0.3), 12.2, R[2][0] - 0.05, 1.0);
    balkon(FA, FB, uF(0.3), 12.2, R[3][0] - 0.05, 0.6);
    K.pilastry(F, FA, FB, [0.3, uF(-1.8), uF(2.4), 13.5], 0.55, 0.08, 4.9, E - 0.6, BILA);
    // portikus se dvěma oranžovými sloupy, dveře, schodiště
    K.dvere(F, FA, FB, uF(0.3), 1.5, 3.8, { h0: 1.4, barva: '#3c2b22', ram: BILA, ramS: 0.2 });
    for (const s of [-0.9, 1.5]) K.valec(F, s, -8.4, 0.28, 1.4, R[1][0] - 0.4, 10, SLOUP);
    K.box(F, -1.5, 2.1, -8.9, -7.5, R[1][0] - 0.4, R[1][0] - 0.05, BILA);
    K.schody(F.sub(0.3, -8.9, -Math.PI / 2), 0, 2.4, -1.2, 1.2, K.dno, 1.4, 6, '#b5ad9e');
    // jižní ustupující díl průčelí (t −5.9) s lodžiemi
    const LA = [-9.64, -6.44], LB = [-6.6, -5.91];
    for (const [i, r] of R.entries()) {
      if (i === 1 || i === 3) {                                       // lodžie se sloupkem
        K.okna(F, LA, LB, { pozice: [1.5], pocet: 1, sirka: 2.4, rady: [[r[0] - 0.9, r[1] + 0.1]], oblouk: i === 1 ? 'seg' : 0, sklo: ZED2, ram: BILA, ramS: 0.15, parapet: false, sviti: 0, od: 0.03 });
        okno(LA, LB, 1.5, r, { w: 0.9 });
        balkon(LA, LB, 1.5, 2.6, r[0] - 0.9, 0.35);
      } else okno(LA, LB, 1.5, r);
    }
  }

  // ===== 3) jižní čelo JJZ (−s, k divákovi) a ostatní strany =====
  for (const e of K.hrany(F, PH)) {
    if (e.L < 1.4) continue;
    if (e.n[1] < -0.8) continue;                                     // průčelí výše
    const vid = e.divak > -0.3, jih = e.n[0] < -0.8;
    if (jih && e.L > 4) {                                            // čelo JJZ mezi věží a lodžiemi: 2 osy, lodžie v posl. patře
      const poz = [1.7, e.L - 1.9];
      for (const u of poz) { for (const r of R) okno(e.A, e.B, u, r, { dvoj: r === R[1] }); kartuse(e.A, e.B, u, R[3][1] + 0.45); }
      balkon(e.A, e.B, e.L / 2, e.L - 1.0, R[2][0] - 0.05, 0.7);
      continue;
    }
    const z = { rozestup: 2.8, sirka: 1.05, okraj: 0.9, sklo: SKLO, ram: BILA, ramS: 0.15, pricle: vid ? BILA : false, parapet: vid };
    if (e.L < 3.4) { delete z.rozestup; z.pocet = 1; z.okraj = 0.3; z.sirka = Math.min(1.0, e.L * 0.45); }
    K.okna(F, e.A, e.B, { ...z, rady: R });
  }

  // ===== 4) mansardová střecha s plochým vrcholem, vikýře, hřebenové zábradlí =====
  K.mansarda(F, -5.0, 9.75, -7.5, 5.8, E, V1, MK, 0.5, BRID, { presah: 0.3, horni: '#585d65' });
  K.mansarda(F, -9.7, -5.0, -6.3, 1.1, E, V1, MK, 0.5, BRID, { presah: 0.3, horni: '#585d65' });
  K.mansarda(F, -2.35, 1.85, 5.0, 7.5, E, V1 - 0.5, 1.2, 0.4, BRID2, { presah: 0.3, horni: '#585d65' });
  // litinové hřebenové zábradlí kolem plochého vrcholu
  {
    const Z = [[-5.0 + MK, -7.5 + MK], [9.75 - MK, -7.5 + MK], [9.75 - MK, 5.8 - MK], [-5.0 + MK, 5.8 - MK]];
    for (let i = 0; i < 4; i++) {
      const A = Z[i], B = Z[(i + 1) % 4], L = Math.hypot(B[0] - A[0], B[1] - A[1]), G = F.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));
      K.box(G, 0, L, -0.04, 0.04, E + V1 + 0.75, E + V1 + 0.85, KOV);
      for (let u = 0; u < L; u += 0.9) K.box(G, u - 0.03, u + 0.03, -0.03, 0.03, E + V1, E + V1 + 1.15, KOV);
    }
  }
  for (const s of [-5.6, -1.8, 2.4, 6.4]) vikyr(FA, FB, uF(s), s === -5.6 ? 2.0 : 2.5);       // průčelí
  for (const s of [-3.2, 5.6]) vikyr([9.7, 5.8], [-2.3, 5.8], 9.7 - s, 2.2);                 // zadní strana
  K.vikyr(F, -7.3, -2.6, -Math.PI / 2, 1.8, 1.4, E - 0.3, 1.9, ZED, BRID2, { ram: BILA });    // čelo JJZ
  // malé vikýře s červeným rámem výš v mansardě
  for (const s of [-3.9, 0.3, 4.5]) K.vikyr(F, s, -7.5 + MK - 0.1, Math.PI, 0.9, 0.9, E + 2.9, 1.0, CERV, BRID2, { ram: BILA });
  // komíny
  for (const [s, t] of [[-1.0, 3.6], [6.5, -5.2], [3.5, 4.2]]) K.box(F.sub(s, t), -0.45, 0.45, -0.35, 0.35, E + V1 - 0.5, TOP + 1.0, '#a65a43', { top: '#3d3a36' });

  // ===== 5) hranolová věž na západním nároží =====
  {
    const [s0, s1, t0, t1] = TS, sc = (s0 + s1) / 2, tc = (t0 + t1) / 2, HV = TOP - 0.3;
    const Q = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
    K.hranol(F, Q, K.dno, 1.4, SOKL, { vicko: false });
    K.hranol(F, Q, 1.4, HV, ZED, { vicko: false });
    K.rimsa(F, Q, 1.3, 0.2, 0.1, BILA);
    K.rimsa(F, Q, 4.6, 0.3, 0.12, BILA);
    K.rimsa(F, Q, E - 0.55, 0.55, 0.55, BILA);
    for (const e of K.hrany(F, Q)) {
      if (e.n[0] > 0.8 && 0) continue;
      const vnitrni = e.n[0] > 0.8 || e.n[1] < -0.8;                 // strany do domu
      const rady = vnitrni ? [] : R;
      for (const r of rady) okno(e.A, e.B, e.L / 2, r, { w: 1.1 });
      if (!vnitrni || e.n[0] > 0.8) K.okna(F, e.A, e.B, { pocet: 2, sirka: 0.6, okraj: 1.2, rady: [[E + 0.6, E + 2.2]], oblouk: 'pul', sklo: SKLO2, ram: BILA, ramS: 0.1, parapet: false });
      // vlys obloučků (krakorce) pod hlavní římsou věže
      const ang = Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]), G = F.sub(e.A[0], e.A[1], ang);
      for (let u = 0.35; u < e.L - 0.2; u += 0.62) K.box(G, u - 0.12, u + 0.12, -0.25, 0, HV - 1.6, HV - 0.7, BILA);
      K.box(G, -0.3, e.L + 0.3, -0.35, 0, HV - 0.7, HV, BILA);
    }
    // zvonová břidlicová střecha (čtyřboká, rozevřená dole) a koruna se zábradlím
    const rq = Math.SQRT2 * 2.35;
    K.rotace(F, sc, tc, HV, [[rq + 0.45, 0], [rq - 0.2, 0.8], [rq * 0.6, 5.2], [rq * 0.42, 7.0]], 4, BRID, { rot: Math.PI / 4 + 0.0 });
    const rt = rq * 0.42 / Math.SQRT2;
    K.deska(F.sub(sc, tc), [[-rt, -rt], [rt, -rt], [rt, rt], [-rt, rt]], HV + 7.0, '#6d7177', { buf: 'R' });
    const C = [[sc - rt, tc - rt], [sc + rt, tc - rt], [sc + rt, tc + rt], [sc - rt, tc + rt]];
    for (let i = 0; i < 4; i++) K.balustrada(F, C[i], C[(i + 1) % 4], HV + 7.0, 0.8, KOV, { krok: 0.35, sokl: false });
    for (const [s, t] of C) K.box(F.sub(s, t), -0.1, 0.1, -0.1, 0.1, HV + 7.0, HV + 8.1, KOV);
    K.box(F.sub(sc, tc), -0.03, 0.03, -0.03, 0.03, HV + 7.0, HV + 10.2, KOV);
    // vikýře s červeným rámem na střeše věže (JJZ a ZSZ)
    K.vikyr(F, s0 + 0.9, tc, -Math.PI / 2, 0.95, 1.0, HV + 1.8, 1.1, CERV, BRID2, { ram: BILA });
    K.vikyr(F, sc, t1 - 0.9, 0, 0.95, 1.0, HV + 1.8, 1.1, CERV, BRID2, { ram: BILA });
  }

  // ===== 6) polygonální arkýřová věžička na SV nároží průčelí =====
  {
    const [s, t] = AT, n = 8, rot = Math.PI / 8;
    const O = Array.from({ length: n }, (_, i) => [s + Math.cos(rot + i / n * Math.PI * 2) * AR, t + Math.sin(rot + i / n * Math.PI * 2) * AR]);
    const H1 = E + 1.6;
    K.hranol(F, O, K.dno, 1.4, SOKL, { vicko: false });
    K.hranol(F, O, 1.4, H1, ZED, { vicko: false });
    K.rimsa(F, O, 4.6, 0.3, 0.12, BILA);
    K.rimsa(F, O, E - 0.55, 0.55, 0.45, BILA);
    K.rimsa(F, O, H1 - 0.35, 0.35, 0.3, BILA);
    K.hrany(F, O).forEach((e) => {
      if (e.n[0] < -0.5 && e.n[1] > -0.5) return;                    // do domu
      for (const r of R) K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.7, okraj: 0.1, rady: [r], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
      K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.5, okraj: 0.1, rady: [[E + 0.2, E + 1.1]], sklo: SKLO2, ram: BILA, ramS: 0.06, parapet: false });
    });
    K.jehlan(F, s, t, AR + 0.35, 0.01, H1, H1 + 8.0, 8, BRID, { rot });
    for (let i = 0; i < 8; i += 2) {                                 // štítky kolem paty špice
      const a = rot + (i + 0.5) / 8 * Math.PI * 2, G = F.sub(s + Math.cos(a) * (AR - 0.1), t + Math.sin(a) * (AR - 0.1), a - Math.PI / 2);
      K.stit(G, [0.55, 0], [-0.55, 0], H1, 1.3, BILA, 'troj', { tl: 0.15, od: 0, rimsa: false });
    }
    K.koule(F, s, t, H1 + 7.8, 0.2, KOV);
    K.box(F.sub(s, t), -0.03, 0.03, -0.03, 0.03, H1 + 8.0, H1 + 9.4, KOV);
  }
}
