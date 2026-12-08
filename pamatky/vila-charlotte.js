// Vila Charlotte (Petra Velikého 928), historizující vila s režným cihlovým zdivem. Modelář: modelar-l.
// Cihlově oranžové plochy, krémové kamenné nárožní armování a šambrány, bílé okenní rámy, bosované krémové přízemí,
// zelenošedá břidlicová / plechová střecha: valba nad jádrem, strmé štíty s nástavci na rizalitech, nárožní věžička
// s jehlanovou střechou a vikýřem, štíhlá lucernová věžička se špicí, kovové balkony pod štíty.
// Podle fotek z Commons (vila Charlotte 01–05), ortofota (křížový půdorys, zelené střechy) a laseru (medián 17,9 m,
// p90 19,9 m, max 20,4 m). Rámec K.F: +s = JJV (ulice), −s = SSZ, +t = VSV, −t = ZJZ (příjezd, k divákovi).
export default function (M, K) {
  const F = K.F;
  const CIHLA = '#bd6d4b', KREM = '#dcc39c', BILA = '#ece4d3', SOKL = '#d3bf9f', SOKL2 = '#bba98a';
  const STR = '#5e7872', STR2 = '#55696a', SKLO = '#3f4750', KOV = '#2b2b2d';
  const E = 13.4, HR = 19.6;                                     // okap, hřeben jádra
  const R0 = [1.3, 3.1], R1 = [5.0, 7.3], R2 = [8.8, 11.0];       // okna po patrech
  const P = K.pudorys(0, F, 0.2);

  // ===== 1) zdi: bosované přízemí, cihlová patra, římsy =====
  K.hranol(F, P, K.dno, 4.2, SOKL, { vicko: false });
  K.hranol(F, P, 4.2, E, CIHLA, { vicko: false });
  K.rimsa(F, P, 4.0, 0.35, 0.18, KREM);
  K.rimsa(F, P, 7.9, 0.2, 0.08, KREM);
  K.rimsa(F, P, E - 0.55, 0.55, 0.5, BILA, { top: KREM });

  const okna = (e, poz, vid) => {
    const o = { pozice: poz, pocet: poz.length, sirka: 1.05, sklo: SKLO, ram: BILA, ramS: 0.16, pricle: vid ? BILA : false, parapet: vid, sviti: 0.3 };
    K.okna(F, e.A, e.B, { ...o, rady: [R0], oblouk: 'seg', ram: KREM });
    K.okna(F, e.A, e.B, { ...o, rady: [R1, R2] });
    if (vid) {                                                    // krémové šambrány a nadokenní frontony v 1. patře
      K.okna(F, e.A, e.B, { ...o, sirka: 1.75, rady: [[R1[0] - 0.4, R1[1] + 0.35]], sklo: KREM, ram: null, parapet: false, pricle: false, sviti: 0, od: 0.02 });
      K.okna(F, e.A, e.B, { ...o, sirka: 1.75, rady: [[R2[0] - 0.4, R2[1] + 0.3]], sklo: KREM, ram: null, parapet: false, pricle: false, sviti: 0, od: 0.02 });
      for (const u of poz) K.stit(F, ...usek(e, u, 0.95), R1[1] + 0.35, 0.45, BILA, 'troj', { tl: 0.15, od: 0.03, rimsa: false });
    }
  };
  const usek = (e, u, w) => { const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L]; return [[e.A[0] + d[0] * (u - w), e.A[1] + d[1] * (u - w)], [e.A[0] + d[0] * (u + w), e.A[1] + d[1] * (u + w)]]; };

  // ===== 2) fasády po hranách: armování nároží, pásy v přízemí, okna =====
  for (const e of K.hrany(F, P)) {
    if (e.L < 1.0) continue;
    const vid = e.divak > -0.2;
    if (vid) K.pasy(F, e.A, e.B, 0, 4.0, 0.5, SOKL2);
    if (e.L > 2.5) {
      K.pilastry(F, e.A, e.B, [0.4, e.L - 0.4], 0.8, 0.06, 4.2, E - 0.55, KREM);
      if (vid) for (const u of [0.4, e.L - 0.4]) K.pasy(F, usek(e, u, 0.4)[0], usek(e, u, 0.4)[1], 4.2, E - 0.55, 0.55, SOKL2, { od: 0.08 });
    }
    if (e.L < 3) continue;
    const n = Math.max(1, Math.round((e.L - 1.2) / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    okna(e, poz, vid);
  }

  // ===== 3) střechy =====
  K.valba(F, -7.6, 7.6, -6.3, 6.3, E, HR - E, STR, { presah: 0.45 });
  // štítový rizalit: sedlo kolmo ke zdi, strmý štít s nástavcem (pinákl) a balkonem
  const stitRiz = (A, B, s0, s1, t0, t1, osa, okno) => {
    const w = osa === 't' ? s1 - s0 : t1 - t0, v = Math.min(6.6, w * 0.95);
    K.sedlo(F, s0, s1, t0, t1, E, v, STR2, { osa, presah: 0.4, stit: false });
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    K.profil(F, A, B, [[-0.15, E - 0.6], [L + 0.15, E - 0.6], [L / 2 + 0.35, E + v + 0.5], [L / 2 - 0.35, E + v + 0.5]], 0.45, CIHLA, { od: -0.3 });
    K.lem(F, A, B, [[-0.15, E - 0.1], [L / 2, E + v + 0.45], [L + 0.15, E - 0.1]], BILA, 0.2, 0.75, -0.2);
    const G = F.sub((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, Math.atan2(B[1] - A[1], B[0] - A[0]));
    K.box(G, -0.45, 0.45, -0.4, 0.3, E + v + 0.4, E + v + 1.9, KREM, { top: BILA });     // nástavec
    K.jehlan(G, 0, -0.05, 0.6, 0.01, E + v + 1.9, E + v + 2.6, 4, BILA, { buf: 'X' });
    K.okna(F, A, B, { pozice: [L / 2], pocet: 1, sirka: 0.9, rady: [[E + 0.6, E + 2.3]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.14, parapet: false, od: 0.0 });
    if (okno) {                                                  // kovový balkon pod štítem
      K.box(G, -1.1, 1.1, -0.9, 0, R2[0] - 0.4, R2[0] - 0.15, KREM);
      K.balustrada(G, [-1.05, -0.85], [1.05, -0.85], R2[0] - 0.15, 0.9, KOV, { krok: 0.16, sokl: false });
    }
  };
  stitRiz([-2.3, -7.8], [2.2, -7.8], -2.3, 2.2, -7.8, 0, 't', true);      // ZJZ (k divákovi)
  stitRiz([2.5, 7.8], [-2.3, 7.8], -2.3, 2.5, 0, 7.8, 't', true);         // VSV
  stitRiz([8.9, -6.3], [8.9, 0.3], 2.0, 8.9, -6.3, 0.3, 's', true);       // JJV (ulice)
  stitRiz([-8.9, 0.4], [-8.9, -6.4], -8.9, -2.0, -6.4, 0.4, 's', false);  // SSZ

  // ===== 4) nárožní věžička s jehlanovou střechou (u ulice, VSV strana) =====
  {
    const s = 6.1, t = 4.8, w = 3.0, h1 = E + 1.1, G = F.sub(s, t), Q = [[-w / 2, -w / 2], [w / 2, -w / 2], [w / 2, w / 2], [-w / 2, w / 2]];
    K.hranol(G, Q, E - 0.6, h1, KREM, { vicko: false });
    for (let i = 0; i < 4; i++) K.okna(G, Q[i], Q[(i + 1) % 4], { pocet: 1, sirka: 0.8, rady: [[E - 0.2, E + 0.6]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
    K.rimsa(G, Q, h1 - 0.35, 0.35, 0.3, BILA);
    K.jehlan(G, 0, 0, (w / 2 + 0.35) * Math.SQRT2, 0.01, h1, h1 + 6.6, 4, STR, { aw: [1, G.P(0, 0, h1 + 6.6)[1], G.P(0, 0, h1)[1], 0] });
    K.box(G, -0.04, 0.04, -0.04, 0.04, h1 + 6.5, h1 + 7.6, KOV);
    K.vikyr(G, 0, -1.3, Math.PI, 0.9, 0.9, h1 + 1.0, 1.3, KREM, STR2, { ram: BILA });
  }
  // ===== 5) lucernová věžička se špicí (nároží ZJZ / JJV) =====
  {
    const s = 7.9, t = -5.4, G = F.sub(s, t), h0 = E + 0.9;
    K.valec(G, 0, 0, 0.95, E - 0.6, h0, 8, KREM);
    K.jehlan(G, 0, 0, 1.15, 0.75, h0, h0 + 1.0, 8, STR2, { rot: Math.PI / 8 });
    K.valec(G, 0, 0, 0.7, h0 + 1.0, h0 + 2.4, 8, STR2, { rot: Math.PI / 8 });
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; K.box(G.sub(Math.cos(a) * 0.68, Math.sin(a) * 0.68, a), -0.06, 0.06, -0.25, 0.25, h0 + 1.3, h0 + 2.1, SKLO); }
    K.jehlan(G, 0, 0, 0.9, 0.01, h0 + 2.4, h0 + 5.6, 8, STR2, { rot: Math.PI / 8 });
    K.box(G, -0.03, 0.03, -0.03, 0.03, h0 + 5.5, h0 + 6.3, KOV);
  }
  // ===== 6) vchod se stříškou (JJV) a komíny =====
  {
    const G = F.sub(7.6, 3.2, -Math.PI / 2);
    K.box(G, -1.6, 1.6, 0, 1.6, 3.0, 3.15, KOV);
    K.box(G, -1.55, -1.45, 1.45, 1.55, 0, 3.0, KOV); K.box(G, 1.45, 1.55, 1.45, 1.55, 0, 3.0, KOV);
  }
  for (const [s, t] of [[-3.5, 2.5], [3.5, -2.0], [0.5, 4.5]]) K.box(F.sub(s, t), -0.4, 0.4, -0.45, 0.45, HR - 2.2, HR + 1.0, KREM, { top: '#4e4a45' });
}
