// Becherova vila (Krále Jiřího 1196), Karl Heller 1912–1914, secese / neobaroko. Modelář: modelar-o.
// Světle krémová vila na kamenném soklu s terasou a dvojitým schodištěm, zelené okenice, mansardová břidlicová střecha
// s oválnými vikýři, segmentové (obloukové) štíty nad středem jižní a západní fasády, na JZ nároží půlkruhový arkýř a nad ním
// štíhlá kulatá věžička s osmibokou zvonovitou střechou a hrotnicí. Podle fotek z Commons (01 jižní průčelí, 02 západní
// fasáda, 03–08 další pohledy), ortofota a laseru z assets (medián 17,3 m, p90 18,8 m). Rámec K.F: +s ≈ východ (Krále Jiřího),
// +t ≈ sever, −t = jih (průčelí s terasou, k divákovi), −s = západ (zahrada, k divákovi).
export default function (M, K) {
  const F = K.F;
  const ZED = '#ebe2c8', ZED2 = '#e0d5b8', BILA = '#f3eee0', KAMEN = '#a8977c', KAMEN2 = '#968670', BRID = '#4b5159', BRID2 = '#575d65';
  const OKENICE = '#6f8a5c', SKLO = '#45515e', SKLO2 = '#323c48', VEZ = '#5d6f6c';
  const SOK = 2.4, E = 11.6, MZ = E + 3.9, MV = MZ + 1.2;           // sokl (terasa), okap, zlom mansardy, vršek
  const R0 = [3.0, 5.7], R1 = [7.3, 9.9], RA = [MZ - 3.5, MZ - 2.1];
  const BC = [-8.0, -5.9], BR = 3.15;                               // půlkruhový arkýř na západě u JZ nároží

  const P0 = K.pudorys(0, F, 0.2);
  const P = P0.filter(([s, t]) => !(s < -8.4 && t > -8.9 && t < -2.9));

  // ===== 1) zdi: kamenný sokl, krémové omítky, římsy =====
  K.hranol(F, P, K.dno, SOK, KAMEN, { vicko: false });
  K.hranol(F, P, SOK, E, ZED, { vicko: false });
  K.rimsa(F, P, SOK - 0.15, 0.25, 0.12, BILA);
  K.rimsa(F, P, 6.6, 0.25, 0.12, BILA);
  K.rimsa(F, P, E - 0.5, 0.5, 0.5, BILA);

  // okno s okenicemi na zdi A -> B v místě u
  const okno = (A, B, u, rada, o = {}) => {
    const w = o.w ?? 1.15;
    if (o.okenice !== false) K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: w * 2 + 0.1, rady: [rada], sklo: OKENICE, ram: null, parapet: false, sviti: 0, od: 0.02 });
    K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [rada], sklo: SKLO, ram: BILA, ramS: 0.12, pricle: BILA, parapet: true, od: 0.05, oblouk: o.oblouk });
  };
  // balkon na zdi A -> B (vnějšek vpravo) v místě u, šířka w
  const balkon = (A, B, u, w, h, hl = 0.9) => {
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const G = F.sub(A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L, ang);
    K.box(G, -w / 2, w / 2, -hl, 0, h - 0.3, h, BILA);
    K.balustrada(G, [-w / 2, -hl + 0.1], [w / 2, -hl + 0.1], h, 0.9, BILA, { krok: 0.3 });
    K.balustrada(G, [-w / 2 + 0.1, 0], [-w / 2 + 0.1, -hl + 0.1], h, 0.9, BILA, { krok: 0.3 });
    K.balustrada(G, [w / 2 - 0.1, -hl + 0.1], [w / 2 - 0.1, 0], h, 0.9, BILA, { krok: 0.3 });
  };

  // jižní průčelí – předstupující část (s −7.7..1.1, t −11): 3 osy, střední s balkonem a velkým obloukovým oknem
  {
    const A = [-7.73, -11.01], B = [1.12, -10.98];
    okno(A, B, 1.5, R0); okno(A, B, 1.5, R1); okno(A, B, 7.35, R0); okno(A, B, 7.35, R1);
    K.okna(F, A, B, { pozice: [3.75, 4.45, 5.15].map((q) => q - 0.35), pocet: 3, sirka: 0.6, rady: [[R0[0], R0[1] + 0.2]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false });
    K.okna(F, A, B, { pozice: [4.45], pocet: 1, sirka: 2.0, rady: [[R1[0], R1[1]]], oblouk: 'seg', sklo: SKLO, ram: BILA, ramS: 0.14, pricle: BILA, parapet: false });
    balkon(A, B, 4.45, 2.8, R1[0] - 0.05);
    K.pilastry(F, A, B, [0.25, 8.6], 0.5, 0.06, SOK, E - 0.5, BILA);
  }
  // jižní ustoupená část (s 1.1..7.7, t −9.4) se stříškou nad vchodem, zkosené nároží
  {
    const A = [1.09, -9.39], B = [7.68, -9.28];
    okno(A, B, 3.3, R1);
    K.dvere(F, A, B, 3.3, 1.4, 5.4, { h0: SOK, oblouk: 'pul', barva: '#4a3a2c', ram: BILA, ramS: 0.2 });
    const G = F.sub(4.4, -9.35, 0);
    K.box(G, -1.6, 1.6, -1.2, 0, 5.9, 6.25, BILA);
    K.stit(G, [-1.6, -1.2], [1.6, -1.2], 6.25, 1.0, ZED, 'pul', { tl: 0.3, od: -0.1, lem: BILA });
    K.sedlo(G, -1.6, 1.6, -1.2, 0, 6.25, 0.8, BRID, { osa: 't', presah: 0.1, stit: false });
  }
  // ostatní hrany (východ, sever, zkosení, západ): okna podle délky
  for (const e of K.hrany(F, P)) {
    if (e.L < 1.5) continue;
    if (e.n[1] < -0.8) continue;                                   // jižní hrany výše
    if (e.n[0] < -0.8) {                                           // západní fasáda: osy t = 9.0, 5.5, 1.0 (od severu); u = vzdálenost od A
      const poz = [9.0, 5.5, 1.0].map((t) => Math.abs(t - e.A[1])).filter((u) => u > 0.8 && u < e.L - 0.8);
      for (const u of poz) { okno(e.A, e.B, u, R0); okno(e.A, e.B, u, R1); }
      continue;
    }
    const vid = e.divak > -0.3;
    const z = { rozestup: 3.2, sirka: 1.15, okraj: 1.0, sklo: SKLO, ram: BILA, ramS: 0.12, pricle: vid ? BILA : false, parapet: vid };
    if (e.L < 3.6) { delete z.rozestup; z.pocet = 1; z.okraj = 0.3; }
    if (vid) K.okna(F, e.A, e.B, { ...z, sirka: 2.4, sklo: OKENICE, ram: null, parapet: false, pricle: false, sviti: 0, od: 0.02, rady: [R0, R1] });
    K.okna(F, e.A, e.B, { ...z, rady: [R0, R1], od: 0.05 });
  }
  // západní lodžie se sloupkem v přízemí a balkonem nad ní (sever západní fasády, fotka 02)
  {
    const G = F.sub(-7.9, 9.0, Math.PI / 2);                       // lokální +t = −s (ven)
    K.box(G, -1.6, 1.6, 0, 1.4, SOK, SOK + 0.25, BILA);
    K.box(G, -1.6, -1.3, 0.9, 1.4, SOK, 6.4, ZED); K.box(G, 1.3, 1.6, 0.9, 1.4, SOK, 6.4, ZED);
    K.box(G, -1.6, 1.6, 0.9, 1.4, 5.6, 6.4, ZED);
    balkon([-7.9, 10.6], [-7.9, 7.4], 1.6, 3.2, 6.7, 1.5);
  }

  // ===== 2) terasa s kamennou zdí a schodišti (jih), schodiště na západě =====
  K.box(F, -7.7, 9.0, -12.9, -11.0, K.dno, SOK, KAMEN2, { top: '#cfc6b0' });
  K.box(F, 1.1, 9.4, -11.0, -9.4, K.dno, SOK, KAMEN2, { top: '#cfc6b0' });
  K.balustrada(F, [-5.6, -12.8], [7.0, -12.8], SOK, 0.9, BILA, { krok: 0.35 });
  for (const s of [-6.4, 8.0]) K.schody(F.sub(s, -12.9, Math.PI / 2), -2.4, 0, -0.9, 0.9, K.dno, SOK, 7, KAMEN);   // schody k jihu
  K.schody(F.sub(-7.9, -1.7, 0), -2.0, 0, -0.8, 0.8, K.dno, SOK, 6, KAMEN);                                        // západní schodiště

  // ===== 3) půlkruhový arkýř na JZ a věžička =====
  {
    const [s, t] = BC, n = 14;
    const A = Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI / 2 + i / n * Math.PI; return [s + Math.cos(a) * BR, t + Math.sin(a) * BR]; });
    K.hranol(F, A, K.dno, SOK, KAMEN, { vicko: false });
    K.hranol(F, A, SOK, E, ZED, { vicko: false });
    K.rimsa(F, A, E - 0.5, 0.5, 0.45, BILA);
    K.rimsa(F, A, 6.6, 0.25, 0.12, BILA);
    for (let i = 1; i < n - 1; i += 3) K.okna(F, A[i], A[i + 2], { pocet: 1, sirka: 0.85, okraj: 0.1, rady: [R0, R1], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false, od: 0.11 });
    // balkon kolem arkýře v patře
    const A2 = A.map(([x, y]) => [s + (x - s) * 1.22, t + (y - t) * 1.22]);
    for (let i = 0; i < n; i++) K.balustrada(F, A2[i], A2[i + 1], R1[0] - 0.05, 0.85, BILA, { krok: 0.4, sokl: false });
    K.hranol(F, A2, R1[0] - 0.35, R1[0] - 0.05, BILA, { vicko: BILA });
    // stříška arkýře
    K.jehlan(F, s, t, BR + 0.4, 1.9, E, E + 1.6, 16, BRID, { rot: 0 });
    // věžička
    const tv = [s - 0.2, t], r = 1.85, H0 = E + 0.5, H1 = MV + 2.4;
    const O = Array.from({ length: 12 }, (_, i) => [tv[0] + Math.cos(i / 12 * Math.PI * 2) * r, tv[1] + Math.sin(i / 12 * Math.PI * 2) * r]);
    K.hranol(F, O, H0, H1, ZED, { vicko: false });
    K.hrany(F, O).forEach((e, i) => {
      if (e.divak < -0.6) return;
      if (i % 2 === 0) K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.6, okraj: 0.1, rady: [[H1 - 2.4, H1 - 1.0]], oblouk: 'pul', sklo: SKLO2, ram: BILA, ramS: 0.06, parapet: false });
      if (i % 3 === 0) K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.5, okraj: 0.1, rady: [[H0 + 2.2, H0 + 3.2]], sklo: SKLO, ram: null, parapet: false });
    });
    K.rimsa(F, O, H0 + 4.2, 0.2, 0.1, BILA);
    K.rimsa(F, O, H1 - 0.4, 0.4, 0.4, BILA);
    // osmiboká zvonovitá střecha a hrotnice
    K.rotace(F, tv[0], tv[1], H1, [[r + 0.55, 0], [r + 0.2, 0.5], [1.45, 1.3], [0.9, 2.4], [0.5, 3.1], [0.2, 3.8], [0.05, 4.2]], 8, VEZ, { buf: 'R', rot: Math.PI / 8 });
    K.koule(F, tv[0], tv[1], H1 + 4.1, 0.15, '#3f3d3a');
    K.box(F.sub(tv[0], tv[1]), -0.03, 0.03, -0.03, 0.03, H1 + 4.4, H1 + 5.6, '#3f3d3a');
  }

  // ===== 4) mansardové střechy, štíty, vikýře =====
  K.mansarda(F, -7.9, 10.3, -9.4, 10.95, E, MZ - E, 1.3, MV - MZ, BRID, { presah: 0.35, horni: BRID2 });
  K.mansarda(F, -7.73, 1.12, -11.0, -6.0, E, MZ - E, 1.3, MV - MZ, BRID, { presah: 0.35, horni: BRID2 });
  // segmentový štít (oblouk) s trojdílným oknem
  const stit = (A, B, u, w) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    const A1 = [A[0] + d[0] * (u - w / 2), A[1] + d[1] * (u - w / 2)], B1 = [A[0] + d[0] * (u + w / 2), A[1] + d[1] * (u + w / 2)];
    K.profil(F, A1, B1, [[0, E - 0.5], [w, E - 0.5], [w, E + 1.4], ...Array.from({ length: 9 }, (_, i) => { const a = i / 8 * Math.PI; return [w / 2 + Math.cos(a) * w / 2, E + 1.4 + Math.sin(a) * 2.0]; }), [0, E + 1.4]], 0.5, ZED, { od: -0.2 });
    K.lem(F, A1, B1, Array.from({ length: 9 }, (_, i) => { const a = Math.PI - i / 8 * Math.PI; return [w / 2 + Math.cos(a) * w / 2, E + 1.4 + Math.sin(a) * 2.0]; }), BILA, 0.2, 0.7, -0.25);
    K.okna(F, A1, B1, { pocet: 3, sirka: 0.65, okraj: w / 2 - 1.0, rady: [[E + 0.4, E + 2.0]], sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false, od: 0.33 });
    const G = F.sub((A1[0] + B1[0]) / 2, (A1[1] + B1[1]) / 2, Math.atan2(d[1], d[0]));
    K.sedlo(G, -w / 2, w / 2, 0, 3.5, E + 1.4, 1.9, BRID, { osa: 't', presah: 0.1, valba: [0, 1.5], stit: false });
    K.koule(G, 0, -0.1, E + 3.4, 0.2, BILA);
  };
  stit([-7.73, -11.01], [1.12, -10.98], 4.45, 4.0);           // jih
  stit([-7.92, 10.69], [-7.89, -2.79], 5.2, 3.8);             // západ
  // oválné vikýře
  const vikyr = (s, t, a) => {
    const G = F.sub(s, t, a);
    K.box(G, -0.75, 0.75, -1.5, 0.25, E - 0.1, E + 2.1, ZED2);
    K.okna(G, [0.75, 0.25], [-0.75, 0.25], { pocet: 1, sirka: 0.8, rady: [[E + 0.5, E + 1.5]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false });
    K.stit(G, [0.85, 0.25], [-0.85, 0.25], E + 2.0, 0.7, BILA, 'pul', { tl: 0.2, od: -0.1, rimsa: false });
    K.sedlo(G, -0.8, 0.8, -1.6, 0.25, E + 2.0, 0.55, BRID2, { osa: 't', presah: 0.08, stit: false });
  };
  vikyr(5.0, -9.25, Math.PI);                                  // jih (ustoupená část)
  vikyr(-7.75, 1.0, Math.PI / 2);                              // západ
  for (const t of [-5.0, 5.0]) vikyr(10.15, t, -Math.PI / 2);  // východ
  for (const s of [-3.0, 5.0]) vikyr(s, 10.8, 0);              // sever
  // nástavba na střeše (technická, světlá) a komíny
  K.box(F, -0.2, 3.2, -1.4, 1.4, MV - 0.2, MV + 0.9, '#d9d4c6', { top: '#8e8b84' });
  for (const [s, t] of [[-4.5, 6.0], [7.0, 6.0], [7.0, -5.5]]) K.box(F.sub(s, t), -0.4, 0.4, -0.4, 0.4, MV - 0.4, MV + 1.4, ZED2, { top: '#3d3a36' });
}
