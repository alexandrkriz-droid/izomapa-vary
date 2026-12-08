// Vila Titania (Krále Jiřího 1264), secesní / raně moderní vila. Modelář: modelar-l.
// Hnědočervená (terakotová) omítka, bílé okenní rámy s příčlemi, měděné zelené střechy: nízká valba, na nárožních
// polygonálních arkýřích uliční fasády zvonovité báně s lucernou a hrotem, uprostřed uliční fasády segmentový štít
// s oválným oknem, pod ním trojpatrové lodžie s párovými bílými sloupy a ozdobnými zábradlími; bílé reliéfní desky
// mezi okny. Na severní straně vstupní věžovitý rizalit s portálem mezi sloupy a půlkruhovým oknem nahoře.
// Podle fotek z Commons (vila Titania 01–10: uliční V fasáda 03/04/07/08, severní strana se vstupem 01/02, reliéfy 09/10),
// ortofota a laseru (medián 14,3 m, p90 16,5 m, max 18,4 m). Rámec K.F: +s = J, −s = S, +t = V (ulice), −t = Z (zahrada).
export default function (M, K) {
  const F = K.F;
  const ZED = '#95644f', ZED2 = '#835646', SOKL = '#b88a7c', BILA = '#e9e3d6', MED = '#6b9c84', MED2 = '#5d8a74';
  const SKLO = '#45505c', LOD = '#5b3f37', KOV = '#3a3c3c';
  const E = 13.0, HR = 16.8;                                      // korunní římsa, hřeben
  const R0 = [0.9, 2.5], R1 = [4.0, 6.2], R2 = [7.2, 9.4], R3 = [10.3, 12.3];
  const P = K.pudorys(0, F, 0.2);
  const bod = (e, u) => [e.A[0] + (e.B[0] - e.A[0]) * u / e.L, e.A[1] + (e.B[1] - e.A[1]) * u / e.L];

  // ===== 1) hmota: světlejší podnoží, omítka, římsy =====
  K.hranol(F, P, K.dno, 3.2, SOKL, { vicko: false });
  K.hranol(F, P, 3.2, E, ZED, { vicko: false });
  K.rimsa(F, P, 3.1, 0.25, 0.12, BILA);
  K.rimsa(F, P, 6.75, 0.18, 0.08, ZED2);
  K.rimsa(F, P, 9.85, 0.18, 0.08, ZED2);
  K.rimsa(F, P, E - 0.45, 0.45, 0.55, BILA, { top: ZED2 });

  // ===== 2) okna po hranách (lodžiová a vstupní hrana zvlášť) =====
  const okr = { sklo: SKLO, ram: BILA, ramS: 0.12, pricle: BILA, sviti: 0.3 };
  for (const e of K.hrany(F, P)) {
    if (e.L < 1.2) continue;
    const vid = e.divak > -0.2, cS = (e.A[0] + e.B[0]) / 2;
    if (e.n[1] > 0.9 && e.L > 9) continue;                        // V lodžiový rizalit níže
    if (e.n[0] < -0.9 && e.L > 3.5 && Math.abs(cS + 12.6) < 0.3) continue;   // vstupní rizalit níže
    const n = Math.max(1, Math.round(e.L / 3.4)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    const w = e.L < 2.5 ? Math.min(1.0, e.L * 0.5) : 1.35;
    K.okna(F, e.A, e.B, { ...okr, pozice: poz, pocet: n, sirka: w * 0.8, rady: [R0], ram: null, pricle: false });
    K.okna(F, e.A, e.B, { ...okr, pozice: poz, pocet: n, sirka: w, rady: [R1, R2, R3], parapet: vid });
    if (vid && e.L > 5) {                                         // bílé reliéfní desky pod okny 2. patra (u krajních os)
      for (const u of [poz[0], poz[poz.length - 1]]) K.okna(F, e.A, e.B, { pozice: [u], pocet: 1, sirka: w, rady: [[R1[1] + 0.35, R2[0] - 0.3]], sklo: BILA, ram: null, parapet: false, sviti: 0, od: 0.05 });
    }
    // Z středový rizalit: balkony s kovovým zábradlím
    if (e.n[1] < -0.9 && e.L > 9) for (const r of [R1, R2]) {
      const ang = Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]);
      for (const u of [poz[1], poz[poz.length - 2]]) {
        const G = F.sub(...bod(e, u), ang);
        K.box(G, -1.3, 1.3, -0.9, 0, r[0] - 0.3, r[0] - 0.05, BILA);
        K.balustrada(G, [-1.25, -0.85], [1.25, -0.85], r[0] - 0.05, 0.9, KOV, { krok: 0.16, sokl: false });
      }
    }
  }

  // ===== 3) V uliční rizalit: lodžie se sloupy, zábradlí, segmentový štít =====
  {
    const A = [5.9, 8.8], B = [-4.7, 8.8], L = 10.6, tf = 8.8;
    for (const u of [2.65, 7.95]) {
      K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: 4.4, rady: [[R1[0] - 0.6, R1[1] + 0.6], [R2[0] - 0.6, R2[1] + 0.6]], sklo: LOD, ram: null, parapet: false, sviti: 0, od: 0.02 });
      K.okna(F, A, B, { ...okr, pozice: [u - 1.05, u + 1.05], pocet: 2, sirka: 1.4, rady: [R1, R2], od: 0.05, parapet: false });
      K.okna(F, A, B, { ...okr, pozice: [u - 1.05, u + 1.05], pocet: 2, sirka: 1.5, rady: [R3, R0] });
    }
    // párové sloupy a desky balkonů
    for (const s of [5.6, 0.6, -4.4]) for (const d of [-0.22, 0.22]) {
      K.sloupy(F, [s + d, tf + 0.35], [s + d, tf + 0.35], 1, R1[0] - 0.6, R1[1] + 0.6, 0.16, BILA);
      K.sloupy(F, [s + d, tf + 0.35], [s + d, tf + 0.35], 1, R2[0] - 0.6, R2[1] + 0.6, 0.16, BILA);
    }
    for (const h of [R1[0] - 0.75, R2[0] - 0.75, R3[0] - 0.75]) {
      K.box(F, -4.8, 6.0, tf, tf + 0.75, h, h + 0.2, BILA);
      K.balustrada(F, [6.0, tf + 0.7], [-4.8, tf + 0.7], h + 0.2, 0.95, '#cfc6b8', { krok: 0.22, sokl: false });
    }
    // segmentový štít s oválným oknem
    K.box(F, -4.7, 5.9, tf - 0.4, tf, E - 0.4, E + 0.3, ZED);
    K.stit(F, A, B, E + 0.3, 3.4, ZED, 'pul', { tl: 1.4, od: -1.4, lem: BILA });
    K.okna(F, A, B, { pozice: [L / 2], pocet: 1, sirka: 2.2, rady: [[E + 0.8, E + 2.8]], sklo: BILA, ram: null, parapet: false, sviti: 0, od: 0.02 });
    K.okna(F, A, B, { pozice: [L / 2], pocet: 1, sirka: 1.1, rady: [[E + 1.3, E + 2.2]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, od: 0.06 });
    K.sedlo(F, -4.7, 5.9, 2.0, tf, E, HR - E, MED, { osa: 't', presah: 0.3, stit: false });
  }

  // ===== 4) střecha: nízká měděná valba, vikýře =====
  K.valba(F, -10.5, 11.8, -7.2, 7.1, E, HR - E, MED, { presah: 0.5 });
  K.sedlo(F, -6.0, 7.4, -8.8, -2.0, E, HR - E - 0.6, MED, { osa: 't', valba: [2.2, 0], presah: 0.5, stit: false });
  for (const [s, t, a] of [[-8.0, -6.6, Math.PI], [9.4, -6.5, Math.PI], [-3.0, 6.4, 0], [8.8, 0, -Math.PI / 2]]) K.vikyr(F, s, t, a, 1.3, 1.6, E + 0.2, 1.5, ZED, MED2, { ram: BILA });

  // ===== 5) nárožní arkýře uliční fasády se zvonovitými bání =====
  for (const [s, t] of [[-9.6, 6.3], [10.7, 6.4]]) {
    const r = 2.25, n = 8, O = Array.from({ length: n }, (_, i) => [s + Math.cos(i / n * Math.PI * 2 + Math.PI / 8) * r, t + Math.sin(i / n * Math.PI * 2 + Math.PI / 8) * r]);
    K.hranol(F, O, E - 0.5, E + 1.3, ZED, { vicko: false });
    K.rimsa(F, O, E + 1.0, 0.3, 0.25, BILA);
    K.rotace(F, s, t, E + 1.3, [[r + 0.2, 0], [r * 0.95, 0.5], [r * 0.7, 1.4], [r * 0.38, 2.0], [r * 0.3, 2.4]], n, MED, { rot: Math.PI / 8 });
    K.valec(F, s, t, 0.55, E + 3.7, E + 4.4, 8, MED2, { rot: Math.PI / 8 });
    K.jehlan(F, s, t, 0.7, 0.01, E + 4.4, E + 5.2, 8, MED, { rot: Math.PI / 8 });
    K.box(F.sub(s, t), -0.05, 0.05, -0.05, 0.05, E + 5.1, E + 6.3, MED2);
    K.box(F.sub(s, t), -0.05, 0.05, -0.35, 0.35, E + 5.8, E + 5.92, MED2);
  }

  // ===== 6) S vstupní rizalit: vyšší, s atikou, portál mezi sloupy, půlkruhové okno =====
  {
    const A = [-12.6, -3.0], B = [-12.6, 1.1], L = 4.1, H = E + 1.4;
    K.box(F, -12.6, -10.4, -3.0, 1.1, E - 0.5, H, ZED);
    K.rimsa(F, [[-12.6, -3.0], [-10.4, -3.0], [-10.4, 1.1], [-12.6, 1.1]], H - 0.4, 0.4, 0.3, BILA);
    K.okna(F, A, B, { ...okr, pozice: [L / 2], pocet: 1, sirka: 1.4, rady: [[E - 1.6, E + 0.2]], oblouk: 'pul' });
    K.okna(F, A, B, { ...okr, pozice: [L / 2], pocet: 1, sirka: 1.6, rady: [[R3[0] - 1.6, R3[0] - 0.2], [R2[0] - 1.4, R2[1] - 0.6]] });
    K.okna(F, A, B, { pozice: [L / 2 - 0.55, L / 2, L / 2 + 0.55], pocet: 3, sirka: 0.4, rady: [[R2[1] - 0.3, R3[0] - 1.9], [R1[1] - 0.2, R2[0] - 1.7]], sklo: BILA, ram: null, parapet: false, sviti: 0, od: 0.04 });
    K.dvere(F, A, B, L / 2, 1.5, R1[1] - 0.2, { h0: R1[0] - 1.2, oblouk: 'pul', barva: '#3a2a22', ram: BILA, ramS: 0.2 });
    for (const t of [-2.15, -1.7, -0.2, 0.25]) K.sloupy(F, [-12.95, t], [-12.95, t], 1, R1[0] - 1.2, R1[1] + 0.8, 0.18, BILA);
    K.box(F, -13.2, -12.6, -2.6, 0.7, R1[1] + 0.8, R1[1] + 1.1, BILA);
    K.schody(F, -15.0, -12.7, -1.6, 0.6, K.dno + 0.6, R1[0] - 1.2, 6, SOKL);
  }
  // komíny
  for (const [s, t] of [[-4.0, -2.5], [4.5, -3.0], [-6.0, 3.0], [6.5, 3.5]]) K.box(F.sub(s, t), -0.4, 0.4, -0.4, 0.4, HR - 2.0, HR + 0.9, ZED2, { top: '#4a4440' });
}
