// Královská vila (Zámecký vrch 766/30, Westend), novorenesanční lázeňský dům. Modelář: modelar-z.
// Podlouhlá hmota S–J 32 × 19 m, přízemí + 3 patra + mansarda z břidlice s vikýři pod trojúhelníkovými štítky. Bílá omítka,
// béžové kamenné detaily: bosované nárožní lizény, kordony, meandrový vlys pod 3. patrem, hlavní římsa s konzolami, šambrány
// s frontony (piano nobile), obloukové záklenky ve 2. patře. Na Z dvě křídla (S a J) a mezi nimi ustoupený střed o patro nižší
// (vstup, nápis „Královská vila“ vynechán) s přízemním vstupním pavilonem se třemi obloukovými otvory (oid a9faf651 přidán).
// Na V zkosená nároží s balkony nad sebou a střední portikus se 4 sloupy a balkonem.
// Podle fotek z Commons (kategorie „Královská vila - Königsvilla (Karlovy Vary)“, 01–14, GPS u fotek = tento dům),
// ortofota a laseru (medián střechy 20,7, p90 20,9, max 23,2 m – plochý vršek mansardy, komíny).
// Rámec G: s = východ, t = sever (střed rámu z dat, úhel jižní stěny).
export default function (M, K) {
  const ox = M.data.ram.x - M.ram.x, oy = M.data.ram.y - M.ram.y;
  const G = K.ramec(1272.03 - ox, 1246.43 - oy, M.g, 0.0653);
  const ZED = '#ebe6dd', DET = '#c6ae95', DET2 = '#d6c3ad', SOKL = '#b9a58c', BRID = '#4a5058', SKLO = '#3b4652', RAM = '#f4f2ec';
  const H0 = 2.3;                                        // úroveň přízemí (střed Z strany)
  const h = (x) => H0 + x;
  const E = h(15.2), EM = h(11.9);                       // hlavní okap, okap ustoupeného středu
  // půdorys (čistý podle dat): Z křídla, ustoupený střed, zkosená V nároží
  const P = [[-9.4, -15.9], [7.2, -15.9], [9.45, -13.6], [9.4, 13.8], [7.0, 15.95], [-9.5, 15.55], [-9.4, 4.4], [-6.0, 4.4], [-6.0, -4.65], [-9.4, -4.65]];

  // ===== 1) hmota, sokl, římsy =====
  K.hranol(G, P, K.dno, h(0.7), SOKL, { vicko: false });
  K.hranol(G, P, h(0.7), E, ZED, { vicko: false });
  K.rimsa(G, P, h(0.55), 0.2, 0.1, DET);
  K.rimsa(G, P, h(3.9), 0.3, 0.12, DET);                             // kordon nad přízemím
  K.rimsa(G, P, h(7.9), 0.35, 0.18, DET);                            // římsa nad piano nobile
  K.hranol(G, K.odsad(P, 0.05), h(11.3), h(11.9), DET2, { vicko: false });   // meandrový vlys (béžový pás)
  K.rimsa(G, P, h(11.9), 0.18, 0.12, DET);
  K.rimsa(G, P, E - 0.75, 0.3, 0.25, DET);                           // hlavní římsa: architráv, konzoly, korunní deska
  K.rimsa(G, P, E - 0.25, 0.3, 0.75, DET);
  for (const e of K.hrany(G, P)) {                                   // konzoly pod korunní římsou na pohledových stranách
    if (e.L < 3 || e.divak < -0.2) continue;
    const ang = Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]);
    for (let u = 0.6; u < e.L - 0.3; u += 0.9) K.box(G.sub(e.A[0] + Math.cos(ang) * u, e.A[1] + Math.sin(ang) * u, ang), -0.1, 0.1, 0, 0.55, E - 0.45, E - 0.25, DET);
  }
  // bosované nárožní lizény (kvádry střídavě dlouhé a krátké)
  const nar = (s, t, a) => {
    const Gq = G.sub(s, t, a);
    for (let z = h(0.7), i = 0; z < E - 0.8; z += 0.55, i++) K.box(Gq, -0.05, i % 2 ? 0.75 : 1.05, -0.05, i % 2 ? 0.75 : 1.05, z, z + 0.47, DET);
  };
  nar(-9.4, -15.9, 0); nar(-9.5, 15.55, -Math.PI / 2); nar(-9.4, -4.65, Math.PI / 2); nar(-9.4, 4.4, Math.PI);

  // ===== 2) okna =====
  const okno = (A, B, poz, o = {}) => {
    const n = poz.length, w = o.w ?? 1.25, vid = o.vid ?? true;
    const c = { pozice: poz, pocet: n, sklo: SKLO, pricle: RAM, od: 0.05 };
    K.okna(G, A, B, { ...c, sirka: w, rady: [[h(1.1), h(3.0)]], oblouk: o.arkPrizemi ? 'pul' : 0, ram: DET, ramS: 0.18 });
    K.okna(G, A, B, { ...c, sirka: w, rady: [[h(4.9), h(7.1)]], ram: DET, ramS: 0.2 });
    K.okna(G, A, B, { ...c, sirka: w, rady: [[h(8.7), h(10.4)]], oblouk: 'seg', ram: DET, ramS: 0.18 });
    if (!o.bez3) K.okna(G, A, B, { ...c, sirka: w * 0.9, rady: [[h(12.4), h(13.8)]], ram: DET, ramS: 0.14 });
    if (!vid) return;
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    poz.forEach((u, i) => {                                         // frontony nad okny piano nobile (střídavě trojúhelník / segment)
      const a = [A[0] + d[0] * (u - w / 2 - 0.35), A[1] + d[1] * (u - w / 2 - 0.35)], b = [A[0] + d[0] * (u + w / 2 + 0.35), A[1] + d[1] * (u + w / 2 + 0.35)];
      K.stit(G, a, b, h(7.35), 0.5, DET, i % 2 ? 'pul' : 'troj', { tl: 0.2, od: 0.02, rimsa: false });
      K.box(G.sub(A[0] + d[0] * u, A[1] + d[1] * u, Math.atan2(d[1], d[0])), -w / 2 - 0.2, w / 2 + 0.2, -0.12, 0.02, h(4.3), h(4.8), DET2);   // parapetní deska
    });
  };
  const osy = (L, n, okr = 1.6) => Array.from({ length: n }, (_, i) => okr + (L - 2 * okr) * (n > 1 ? i / (n - 1) : 0.5));
  // jih (s od západu) a sever (od východu)
  okno([-9.4, -15.9], [7.2, -15.9], osy(16.6, 5, 2.0), { arkPrizemi: true });
  okno([7.0, 15.95], [-9.5, 15.55], osy(16.5, 5, 2.0), { vid: false });
  // západ: čela křídel (od severu k jihu) a ustoupený střed (jen 3 podlaží)
  okno([-9.5, 15.55], [-9.4, 4.4], [3.0, 8.2], { w: 1.35 });
  okno([-9.4, -4.65], [-9.4, -15.9], [3.0, 8.2], { w: 1.35 });
  K.okna(G, [-6.0, 4.4], [-6.0, -4.65], { pozice: [2.0, 4.5, 7.0], pocet: 3, sirka: 1.1, rady: [[h(4.9), h(7.0)], [h(8.6), h(10.6)]], sklo: SKLO, pricle: RAM, ram: DET, ramS: 0.16 });
  K.box(G, -6.3, -6.0, -2.2, 2.2, h(7.4), h(8.1), DET2);                   // deska nad vstupem (bez nápisu)
  // východ (odvrácený): zjednodušeně
  K.okna(G, [9.45, -13.6], [9.4, 13.8], { pozice: [2.0, 5.1, 8.2, 19.2, 22.3, 25.4], pocet: 6, sirka: 1.2, rady: [[h(1.1), h(3.0)], [h(4.9), h(7.1)], [h(8.7), h(10.4)], [h(12.4), h(13.8)]], sklo: SKLO, ram: DET, ramS: 0.14, pricle: RAM });

  // ===== 3) mansarda z břidlice (podle obrysu), plochý vršek s nízkými valbami =====
  const pr = 0.1, k = 1.1, V1 = 3.2;
  const Po = K.odsad(P, pr), Pi = K.odsad(P, -k), top = E + V1;
  const aw = [1, G.P(0, 0, top)[1], G.P(0, 0, E)[1], 0];
  for (let i = 0; i < P.length; i++) { const j = (i + 1) % P.length; K.quad('R', G, [...Po[i], E], [...Po[j], E], [...Pi[j], top], [...Pi[i], top], BRID, aw); }
    K.deska(G, Pi, top, K.sv(BRID, 0.95), { buf: 'R' });
  K.valba(G, -6.0 + k, 9.4 - k, -15.9 + k, 15.6 - k, top, 1.2, BRID, { presah: 0 });
  K.valba(G, -9.4 + k, -4.0, -15.9 + k, -4.65 - k, top, 1.0, BRID, { presah: 0, osa: 's' });
  K.valba(G, -9.4 + k, -4.0, 4.4 + k, 15.5 - k, top, 1.0, BRID, { presah: 0, osa: 's' });
  // ustoupený střed: nižší římsa a břidlicová zástěra s vikýři až k hlavní římse
  K.box(G, -6.75, -6.0, -4.65, 4.4, EM - 0.3, EM + 0.1, DET);
  K.quad('R', G, [-6.85, 4.4, EM + 0.1], [-6.85, -4.65, EM + 0.1], [-6.0, -4.65, E - 0.8], [-6.0, 4.4, E - 0.8], BRID, aw);
  // vikýře s trojúhelníkovým štítkem
  const vikyr = (s, t, a, z) => {
    const Gv = G.sub(s, t, a);                                           // čelo míří do −t rámce Gv (ven)
    K.box(Gv, -0.75, 0.75, 0, 1.6, z, z + 1.9, DET2);
    K.okna(Gv, [0.75, 0], [-0.75, 0], { pocet: 1, sirka: 0.8, rady: [[z + 0.25, z + 1.5]], sklo: SKLO, ram: RAM, ramS: 0.08, pricle: RAM, parapet: false });
    K.stit(Gv, [0.95, -0.02], [-0.95, -0.02], z + 1.9, 0.7, DET2, 'troj', { tl: 0.25, od: 0 });
    K.sedlo(Gv, -0.85, 0.85, 0, 1.7, z + 1.9, 0.65, BRID, { osa: 't', presah: 0.1, stit: false });
  };
  const zv = E + 0.25;
  for (const u of osy(16.6, 5, 2.0)) vikyr(-9.4 + u, -15.9 + 0.05, Math.PI, zv);          // jih
  for (const u of osy(16.5, 5, 2.0)) vikyr(7.0 - u, 15.8 - 0.05, 0, zv);                  // sever
  for (const t of [-13.0, -8.0, 8.0, 12.9]) vikyr(-9.4 + 0.05, t, -Math.PI / 2, zv);       // západ, křídla
  for (const t of [-2.0, 2.0]) vikyr(-6.75, t, -Math.PI / 2, EM + 0.3);                   // ustoupený střed
  for (const t of [-11.0, -7.0, -2.2, 2.2, 7.0, 11.0]) vikyr(9.4 - 0.05, t, Math.PI / 2, zv);   // východ
  // komíny
  for (const [s, t] of [[-6.5, -3.3], [-6.8, 3.4], [3.0, -9.0], [3.0, 9.0]]) K.box(G.sub(s, t), -0.45, 0.45, -0.6, 0.6, top - 0.5, h(20.4), DET2, { top: '#5d5a57' });

  // ===== 4) východ: zkosená nároží s balkony, portikus =====
  for (const [A, B] of [[[7.2, -15.9], [9.45, -13.6]], [[9.4, 13.8], [7.0, 15.95]]]) {
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), Gc = G.sub((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, ang);   // t ven = −t Gc
    for (const z of [h(4.1), h(8.0)]) {
      K.box(Gc, -1.5, 1.5, -1.3, 0, z - 0.3, z, DET);
      K.balustrada(Gc, [-1.4, -1.2], [1.4, -1.2], z, 0.95, DET2, { krok: 0.3 });
      for (const s of [-1.3, 1.3]) K.valec(Gc, s, -1.1, 0.16, z - 4.0, z - 0.3, 8, DET2);
    }
    K.okna(G, A, B, { pocet: 1, sirka: 1.2, rady: [[h(0.4), h(3.0)], [h(4.2), h(6.9)], [h(8.1), h(10.4)], [h(12.4), h(13.8)]], oblouk: 'pul', sklo: SKLO, ram: DET, ramS: 0.16, parapet: false });
  }
  {
    const G2 = G.sub(9.4, 0, Math.PI / 2);                                // s podél V stěny (k severu), t ven = −t (na východ)
    K.box(G2, -3.2, 3.2, -2.6, 0, h(3.6), h(4.1), DET);
    K.balustrada(G2, [-3.1, -2.45], [3.1, -2.45], h(4.1), 0.95, DET2, { krok: 0.3 });
    K.box(G2, -3.4, 3.4, -3.0, 0, K.dno, h(-1.0), SOKL);                                 // podesta se schody
    K.schody(G2.sub(0, -3.0, Math.PI / 2), -1.6, 0, -1.4, 1.4, K.vyskaF(G, 12.9, 0) - 0.2, h(-1.0), 5, SOKL);
    for (const s of [-2.9, -1.0, 1.0, 2.9]) K.valec(G2, s, -2.25, 0.28, h(-1.0), h(3.6), 10, DET2);
    K.box(G2, -1.5, 1.5, -1.0, 0, h(7.8), h(8.1), DET);
    K.balustrada(G2, [-1.4, -0.85], [1.4, -0.85], h(8.1), 0.9, DET2, { krok: 0.3 });
  }

  // ===== 5) vstupní pavilon na Z (přízemní, tři obloukové otvory, ploché zastřešení) =====
  {
    const idx = M.budovy.findIndex((b) => b.p.reduce((q, [x, y]) => q + G.st(x, y)[0], 0) / b.p.length < -9.5);   // pavilon = budova západně od hlavní hmoty
    if (idx < 0) return;
    const PA = K.pudorys(idx, G), zt = h(4.0);
    K.hranol(G, PA, K.dno, h(0.5), SOKL, { vicko: false });
    K.hranol(G, PA, h(0.5), zt, ZED, { vicko: '#8d8a85' });
    K.rimsa(G, PA, zt - 0.5, 0.5, 0.25, DET);
    for (const e of K.hrany(G, PA)) {
      if (e.L < 2 || e.n[0] > 0.7) continue;
      const n = e.L > 7 ? 3 : 1;
      K.okna(G, e.A, e.B, { pocet: n, sirka: 1.8, okraj: 1.6, rady: [[h(0.7), h(2.7)]], oblouk: 'pul', sklo: SKLO, ram: DET, ramS: 0.3, pricle: RAM, parapet: false });
      const ang = Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]);
      for (const u of [0.45, e.L - 0.45]) for (let z = h(0.5), i = 0; z < zt - 0.6; z += 0.5, i++) K.box(G.sub(e.A[0] + Math.cos(ang) * u, e.A[1] + Math.sin(ang) * u, ang), i % 2 ? -0.3 : -0.45, i % 2 ? 0.3 : 0.45, -0.06, 0.02, z, z + 0.42, DET);
    }
  }
}
