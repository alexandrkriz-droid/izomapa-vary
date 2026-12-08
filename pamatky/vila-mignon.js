// Vila Mignon (Sadová 1049), novobaroko. Modelář: modelar-k.
// Světle žlutá omítka, krémové štukové šambrány s kartušemi a frontony, dvoupodlažní pásovaná bosáž dole, břidlicová
// mansardová střecha (šupinové krytí) s vikýři pod štukovými štítky, střední schodišťová osa vytažená nad římsu s oblou
// břidlicovou kápí, za ní věžička s osmibokou lucernou a měděnou bání; na JJV konci nízká terasa se zaobleným nárožím.
// Podle fotek z Commons 01–08 (vše vila Mignon, všechny z VSV dvora), ortofota a laseru (medián 20,1 m, p90 21,5 m;
// terasa 3–4 m). Rámec K.F: +t = ZJZ (k divákovi, bez fotek), −t = VSV (dvůr, vyfoceno), −s = JJV (terasa), +s = SSZ.
export default function (M, K) {
  const F = K.F;
  const ZED = '#ebe0ac', DET = '#f3ecd2', SOKL = '#b8ad8c', BRIDLICE = '#4a5057', MED = '#5e7f73', SKLO = '#3f4a55', RAM = '#f6f4ee', ZEL = '#35564d';
  const E = 15.5, B = 7.2;                                       // hlavní římsa, římsa nad bosáží
  const HLAVNI = [[10.6, 1.2], [9.6, 2.2], [8.9, 2.1], [9.0, 8.2], [-6.5, 8.2], [-6.6, -7.3], [-2.1, -7.3], [-2.2, -7.8], [-0.8, -7.8],
    [-0.9, -8.2], [3.2, -8.2], [3.2, -7.2], [10.6, -7.2]];
  const TERASA = [[-6.5, 2.1], [-10.6, 2.2], [-10.6, -4.2], [-10.1, -5.3], [-8.6, -6.6], [-6.7, -6.8]];

  // ===== 1) hmota: bosáž, římsy =====
  K.hranol(F, HLAVNI, K.dno, 0.4, SOKL, { vicko: false });
  K.hranol(F, HLAVNI, 0.4, E, ZED, { vicko: false });
  for (const e of K.hrany(F, HLAVNI)) if (e.L > 1) K.pasy(F, e.A, e.B, 0.4, B - 0.3, 0.75, K.sv(ZED, 0.86));
  K.rimsa(F, HLAVNI, B - 0.3, 0.3, 0.3, DET);
  K.rimsa(F, HLAVNI, 11.0, 0.18, 0.08, DET);
  K.rimsa(F, HLAVNI, E - 0.45, 0.45, 0.55, DET);
  K.box(F, -6.6, 10.6, -7.35, 8.25, E - 0.05, E + 0.05, '#3b3d40');            // tmavá oplechovaná hrana římsy

  // okna: přízemí a suterén v bosáži, dvě patra se štukovými šambránami a frontonky
  const rady = (A, Bb, u, w, vid) => {
    K.okna(F, A, Bb, { pozice: u, pocet: u.length, sirka: w, rady: [[0.7, 1.7], [3.4, 5.9]], oblouk: 0, sklo: SKLO, ram: RAM, ramS: 0.1, pricle: RAM, parapet: false, od: 0.04 });
    K.okna(F, A, Bb, { pozice: u, pocet: u.length, sirka: w, rady: [[8.1, 10.2]], oblouk: 'seg', sklo: SKLO, ram: DET, ramS: 0.2, pricle: RAM, od: 0.05 });
    K.okna(F, A, Bb, { pozice: u, pocet: u.length, sirka: w, rady: [[11.8, 13.9]], sklo: SKLO, ram: DET, ramS: 0.2, pricle: RAM, od: 0.05 });
    if (!vid) return;
    const L = Math.hypot(Bb[0] - A[0], Bb[1] - A[1]), d = [(Bb[0] - A[0]) / L, (Bb[1] - A[1]) / L];
    for (const uu of u) for (const h of [10.45, 14.15]) {
      const s0 = A[0] + d[0] * (uu - w / 2 - 0.3), t0 = A[1] + d[1] * (uu - w / 2 - 0.3), s1 = A[0] + d[0] * (uu + w / 2 + 0.3), t1 = A[1] + d[1] * (uu + w / 2 + 0.3);
      K.stit(F, [s0, t0], [s1, t1], h, 0.55, DET, 'troj', { tl: 0.18, od: 0.02, rimsa: false });
    }
  };
  for (const e of K.hrany(F, HLAVNI)) {
    if (e.L < 2.5) continue;
    if (e.L < 4.5) { rady(e.A, e.B, [e.L / 2], 1.2, e.divak > -0.3); continue; }
    const n = Math.round((e.L - 1.6) / 2.7), u = Array.from({ length: n }, (_, i) => 0.8 + (e.L - 1.6) / n * (i + 0.5));
    rady(e.A, e.B, u, 1.25, e.divak > -0.3);
  }
  // balkony s tepaným zábradlím na nárožích
  for (const [s, t, a] of [[8.2, 8.2, 0], [-4.8, 8.2, 0], [8.2, -7.2, Math.PI]]) {
    const G = F.sub(s, t, a);
    for (const h of [8.0, 11.7]) { K.box(G, -1.1, 1.1, 0, 0.8, h - 0.25, h, DET); K.balustrada(G, [-1.1, 0.75], [1.1, 0.75], h, 0.95, ZEL, { krok: 0.22, sokl: false }); }
  }

  // ===== 2) terasa na JJV se zaobleným nárožím =====
  K.hranol(F, TERASA, K.dno, 3.4, ZED, { vicko: '#a99f8c' });
  for (const e of K.hrany(F, TERASA)) {
    if (e.L < 0.5 || e.n[0] > 0.9) continue;
    K.pasy(F, e.A, e.B, 0.2, 3.0, 0.75, K.sv(ZED, 0.86));
    K.balustrada(F, e.A, e.B, 3.4, 1.0, ZEL, { krok: 0.25, sokl: false });
  }
  K.rimsa(F, TERASA, 3.1, 0.3, 0.2, DET);

  // ===== 3) střecha: mansarda z břidlice, vikýře, střední osa s kápí, věžička =====
  K.mansarda(F, -6.6, 10.6, -7.3, 8.2, E, 3.6, 1.4, 1.8, BRIDLICE, { presah: 0.35 });
  const vik = (s, t, a) => {
    K.vikyr(F, s, t, a, 1.6, 1.9, E + 0.4, 2.1, ZED, BRIDLICE, { ram: RAM });
    const G = F.sub(s, t, a);
    K.stit(G, [0.95, 0.05], [-0.95, 0.05], E + 2.4, 0.9, DET, 'vlna', { tl: 0.2, od: 0, rimsa: false });
  };
  for (const s of [-4.4, 1.3, 6.5]) vik(s, 8.2 - 0.15, 0);
  for (const s of [-4.0, 6.6]) vik(s, -7.3 + 0.15, Math.PI);
  vik(-6.6 + 0.15, -2.5, Math.PI / 2); vik(10.6 - 0.15, -3.5, -Math.PI / 2);
  // střední schodišťová osa na VSV: o patro výš, oblá kápě
  K.box(F, -0.9, 3.2, -8.2, -5.0, E - 0.5, E + 3.2, ZED);
  K.okna(F, [-0.9, -8.2], [3.2, -8.2], { pozice: [2.05], pocet: 1, sirka: 1.5, rady: [[E - 0.2, E + 2.3]], oblouk: 'seg', sklo: SKLO, ram: DET, ramS: 0.22, pricle: RAM, od: 0.05 });
  K.rimsa(F, [[-0.9, -8.2], [3.2, -8.2], [3.2, -5.0], [-0.9, -5.0]], E + 2.9, 0.35, 0.3, DET);
  K.rotace(F.sub(1.15, -6.6, 0), 0, 0, E + 3.25, [[2.4, 0], [2.3, 0.7], [1.8, 1.4], [0.9, 1.9], [0.05, 2.0]], 4, BRIDLICE, { rot: Math.PI / 4 });
  // věžička za střední osou blíž k ZJZ průčelí
  {
    const s = -2.6, t = 4.2, h0 = E + 5.3;
    K.box(F.sub(s, t), -1.5, 1.5, -1.5, 1.5, E + 1.0, h0, ZED);
    K.okna(F.sub(s, t), [-1.5, 1.5], [1.5, 1.5], { pocet: 1, sirka: 0.8, rady: [[E + 2.8, E + 4.4]], oblouk: 'pul', sklo: SKLO, ram: DET, ramS: 0.12, parapet: false });
    K.okna(F.sub(s, t), [1.5, -1.5], [-1.5, -1.5], { pocet: 1, sirka: 0.8, rady: [[E + 2.8, E + 4.4]], oblouk: 'pul', sklo: SKLO, ram: DET, ramS: 0.12, parapet: false });
    K.rimsa(F.sub(s, t), [[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]], h0 - 0.35, 0.35, 0.3, DET);
    K.jehlan(F, s, t, 2.3, 1.05, h0, h0 + 1.5, 4, BRIDLICE);
    K.valec(F, s, t, 0.85, h0 + 1.5, h0 + 2.9, 8, '#3d5048');                          // lucerna
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + Math.PI / 8; K.box(F.sub(s + Math.cos(a) * 0.85, t + Math.sin(a) * 0.85, a), -0.08, 0.08, -0.08, 0.08, h0 + 1.5, h0 + 2.9, DET); }
    K.cibule(F, s, t, 1.1, h0 + 2.9, 2.6, MED);
    K.box(F.sub(s, t), -0.03, 0.03, -0.03, 0.03, h0 + 5.4, h0 + 6.3, '#2e3230');
  }
  // komíny
  for (const [s, t] of [[-0.9, -4.2], [3.6, -4.2], [5.0, 3.5]]) K.box(F.sub(s, t), -0.45, 0.45, -0.45, 0.45, E + 3.5, E + 7.0, DET, { top: '#5b5a57' });
}
