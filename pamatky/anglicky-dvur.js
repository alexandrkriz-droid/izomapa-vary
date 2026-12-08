// Anglický dvůr (Sadová 956/26), Karlovy Vary – lázeňský dům na ostrém nároží Sadové, neobaroko kolem 1900. Modelář: modelar-w.
// Krémová fasáda s bílým štukem, rustikované přízemí na kamenném soklu, 4 patra, vysoká břidlicová mansarda se dvěma řadami
// obloukových vikýřů, na zkoseném JV nároží předstupující věžový arkýř (vstup se schodištěm, oválný balkonek, lodžie s obloukem
// ve 4. patře, ozdobný štít) a nad ním zvonovitá báň s hodinami a hrotnicí. Podle fotek z Commons (03, 04, 07 nároží a jižní
// fasáda, 06 vstup s domovním číslem 956 a nápisem), ortofota a laseru (medián 24,4 m, p90 25,2 m = plochý vršek mansardy).
// Rámec K.F: +s ≈ východ, +t ≈ sever; jižní fasáda do Sadové (t ≈ −7) je hlavní pohled mapy, západ je štítová zeď k č. 958.
export default function (M, K) {
  const F = K.F;
  const ZED = '#ebe1c0', ZED2 = '#e3d8b6', BILA = '#f5f1e4', SOKL = '#b5aa92', BRID = '#4a5058', BRID2 = '#555b63';
  const BAN = '#4f5b58', SKLO = '#45515f', SKLO2 = '#323c48', KOV = '#2f3133', KAMEN = '#a9a397';
  const SOK = 1.3, E = 18.3, MZ = 24.0, MV = 25.0, IN1 = 2.4, IN2 = 3.5;   // sokl, okap, zlom mansardy, plochý vršek, odsazení
  const RADY = [[2.0, 3.9], [5.3, 7.3], [8.6, 10.5], [11.8, 13.6], [14.8, 16.5]];

  const P = K.pudorys(0, F, 0.2);
  const hr = K.hrany(F, P);
  const jih = hr.reduce((a, e) => (e.n[1] < a.n[1] ? e : a));                     // jižní fasáda do Sadové
  const zkos = hr.find((e) => e.n[0] > 0.8 && e.n[1] < -0.3 && e.L < 5);           // zkosené JV nároží (čelo věžového arkýře)

  // ===== 1) hmota, sokl, římsy =====
  K.hranol(F, P, K.dno, SOK, SOKL, { vicko: false });
  K.hranol(F, P, SOK, E, ZED, { vicko: false });
  K.rimsa(F, P, SOK - 0.1, 0.2, 0.12, KAMEN);
  K.rimsa(F, P, 4.6, 0.35, 0.22, BILA);
  K.rimsa(F, P, 7.95, 0.25, 0.14, BILA);
  K.rimsa(F, P, 14.15, 0.25, 0.14, BILA);
  K.rimsa(F, P, E - 0.7, 0.7, 0.55, BILA);

  // pomocné: rámec na zdi e ve vzdálenosti u od A (lokální +t = ven, s podél zdi proti směru A -> B)
  const naZdi = (e, u, ven = 0) => {
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L];
    return F.sub(e.A[0] + d[0] * u + e.n[0] * ven, e.A[1] + d[1] * u + e.n[1] * ven, Math.atan2(-e.n[0], e.n[1]));
  };
  const okno = (e, u, r, o = {}) => K.okna(F, e.A, e.B, { pozice: [u], pocet: 1, sirka: o.w ?? 1.25, rady: [r], sklo: o.sklo || SKLO, ram: BILA, ramS: o.ramS ?? 0.18, pricle: BILA, parapet: true, oblouk: o.oblouk, od: 0.05 });
  // nadokenní římsa (frontón) nad oknem, seg = s obloukovým štítkem
  const fronton = (e, u, h, w, seg) => {
    const G = naZdi(e, u);
    K.box(G, -w / 2 - 0.25, w / 2 + 0.25, 0, 0.22, h, h + 0.18, BILA);
    if (seg) K.profil(G, [w / 2 + 0.2, 0.05], [-w / 2 - 0.2, 0.05], [[0, h + 0.18], [w + 0.4, h + 0.18], ...Array.from({ length: 7 }, (_, i) => { const a = i / 6 * Math.PI; return [(w + 0.4) / 2 + Math.cos(a) * (w + 0.4) / 2, h + 0.18 + Math.sin(a) * 0.45]; })], 0.16, BILA, { od: 0 });
  };
  const balkon = (e, u0, u1, h, hl, col, zabr, krok) => {
    const G = naZdi(e, (u0 + u1) / 2), w = u1 - u0;
    K.box(G, -w / 2, w / 2, 0, hl, h - 0.25, h, col);
    K.balustrada(G, [-w / 2, hl - 0.08], [w / 2, hl - 0.08], h, 0.95, zabr, { krok, sokl: false });
    K.balustrada(G, [-w / 2 + 0.08, 0], [-w / 2 + 0.08, hl - 0.08], h, 0.95, zabr, { krok, sokl: false });
    K.balustrada(G, [w / 2 - 0.08, hl - 0.08], [w / 2 - 0.08, 0], h, 0.95, zabr, { krok, sokl: false });
  };

  // ===== 2) jižní fasáda do Sadové =====
  {
    const e = jih, L = e.L;
    const osy = [1.5, 3.7, 5.9, 8.1, 10.7, 13.0, 15.3];
    K.pasy(F, e.A, e.B, SOK, 4.6, 0.42, K.sv(ZED, 0.9));                        // rustika přízemí
    for (const u of [1.3, 2.75, 6.75, 8.2, 10.7, 13.0, 15.3]) okno(e, u, RADY[0], { w: 1.05, ramS: 0.14 });
    // vstup s portálem a schodištěm (fotka 06: č. 956)
    K.dvere(F, e.A, e.B, 4.8, 1.5, 3.6, { h0: SOK, oblouk: 'pul', barva: '#d9d6cc', ram: BILA, ramS: 0.3 });
    { const G = naZdi(e, 4.8); K.box(G, -1.4, 1.4, 0, 0.3, 4.6, 5.2, BILA); K.schody(G.sub(0, 0, Math.PI / 2), -2.2, 0, -0.8, 0.8, K.dno, SOK, 7, KAMEN); }
    osy.forEach((u, i) => {
      okno(e, u, RADY[1]); fronton(e, u, RADY[1][1] + 0.2, 1.25, true);
      okno(e, u, RADY[2]); fronton(e, u, RADY[2][1] + 0.2, 1.25, i < 4);
      okno(e, u, RADY[3]); okno(e, u, RADY[4], { w: 1.15 });
    });
    K.pilastry(F, e.A, e.B, [0.3, 9.4, L - 2.7], 0.55, 0.1, SOK, E - 0.7, BILA);
    balkon(e, 0.6, 9.2, 5.2, 0.7, BILA, BILA, 0.3);                         // kamenný balkon s kuželkami v 1. patře
    balkon(e, 12.0, 16.4, 11.75, 0.8, BILA, KOV, 0.3);                      // kovaný balkon u věže ve 3. patře
    for (const u of [1.5, 3.7, 5.9, 8.1]) K.balustrada(naZdi(e, u), [-0.65, 0.18], [0.65, 0.18], 14.8, 0.8, KOV, { krok: 0.3, sokl: false });
  }

  // ===== 3) ostatní fasády (odvrácené: sever, východ; štítová zeď k sousedovi bez oken) =====
  for (const e of hr) {
    if (e === jih || e === zkos || e.L < 2 || e.soused > 0.5) continue;
    const z = { rozestup: 2.5, sirka: 1.15, okraj: 1.2, sklo: SKLO, ram: BILA, ramS: 0.14, parapet: true };
    K.okna(F, e.A, e.B, { ...z, rady: RADY.slice(1) });
    K.okna(F, e.A, e.B, { ...z, rady: [RADY[0]], sklo: SKLO2 });
    if (e.L > 6) K.pasy(F, e.A, e.B, SOK, 4.6, 0.42, K.sv(ZED, 0.9));
  }

  // ===== 4) věžový arkýř na JV nároží =====
  const ang = Math.atan2(zkos.B[1] - zkos.A[1], zkos.B[0] - zkos.A[0]);
  const Gv = F.sub((zkos.A[0] + zkos.B[0]) / 2, (zkos.A[1] + zkos.B[1]) / 2, ang);   // lokální s podél čela, −t = ven (čelo)
  const BW = 2.1, BO = 0.45, BI = 3.4;                                          // poloviční šířka, výstupek ven, hloubka dovnitř
  {
    const Q = [[-BW, -BO], [BW, -BO], [BW, BI], [-BW, BI]];
    K.hranol(Gv, Q, K.dno, SOK, SOKL, { vicko: false });
    K.hranol(Gv, Q, SOK, E + 0.3, ZED2, { vicko: false });
    K.rimsa(Gv, Q, 4.6, 0.35, 0.22, BILA); K.rimsa(Gv, Q, 7.95, 0.25, 0.14, BILA); K.rimsa(Gv, Q, 14.15, 0.25, 0.14, BILA);
    K.rimsa(Gv, Q, E - 0.5, 0.8, 0.6, BILA);
    const A = [-BW, -BO], B = [BW, -BO];                                        // čelo (vnějšek vpravo od A -> B = −t)
    K.pilastry(Gv, A, B, [0.25, 2 * BW - 0.25], 0.5, 0.12, SOK, E - 0.5, BILA);
    K.okna(Gv, A, B, { pozice: [BW], pocet: 1, sirka: 1.9, rady: [[SOK, 4.0]], oblouk: 'pul', sklo: '#5a3d2b', ram: BILA, ramS: 0.3, parapet: false, sviti: 0 });
    K.okna(Gv, A, B, { pozice: [BW], pocet: 1, sirka: 1.3, rady: [[8.6, 10.5], [11.8, 13.6]], sklo: SKLO, ram: BILA, ramS: 0.2, pricle: BILA });
    K.okna(Gv, A, B, { pozice: [BW], pocet: 1, sirka: 1.1, rady: [[5.4, 7.2]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.15 });
    K.okna(Gv, A, B, { pozice: [BW], pocet: 1, sirka: 2.3, rady: [[14.6, 16.4]], oblouk: 'pul', sklo: SKLO2, ram: BILA, ramS: 0.3, parapet: false });  // lodžie
    K.rotace(Gv, 0, -BO, 4.7, [[0.3, 0], [1.2, 0.35], [1.35, 0.55]], 10, BILA, { buf: 'X' });                     // oválný balkonek
    K.schody(Gv.sub(0, -BO, Math.PI / 2), -2.4, 0, -1.0, 1.0, K.dno, SOK, 7, KAMEN);                               // schodiště ke vstupu
    for (const [a, b] of [[[-BW, BI], [-BW, -BO]], [[BW, -BO], [BW, BI]]]) K.okna(Gv, a, b, { pocet: 1, sirka: 0.8, okraj: 0.2, rady: RADY.slice(1), sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
    K.stit(Gv, [-BW + 0.2, -BO + 0.1], [BW - 0.2, -BO + 0.1], E + 0.3, 2.9, ZED2, 'vlna', { tl: 0.45, od: -0.25, lem: BILA });
    K.okna(Gv, [-BW, -BO - 0.17], [BW, -BO - 0.17], { pozice: [BW], pocet: 1, sirka: 0.9, rady: [[E + 0.9, E + 1.8]], oblouk: 'pul', sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false });
  }

  // ===== 5) mansarda: strmá spodní část se dvěma řadami vikýřů, plochý vršek =====
  {
    const PR = K.zjednodus(P, 0.7), A0 = K.ccw(K.odsad(PR, 0.45)), I1 = K.odsad(PR, -IN1), I2 = K.odsad(PR, -IN2), n = A0.length;
    const aw = [1, F.P(0, 0, MZ)[1], F.P(0, 0, E)[1], 0];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      K.quad('R', F, [...A0[i], E - 0.1], [...A0[j], E - 0.1], [...I1[j], MZ], [...I1[i], MZ], BRID, aw);
      K.quad('R', F, [...I1[i], MZ], [...I1[j], MZ], [...I2[j], MV], [...I2[i], MV], BRID2);
    }
    K.deska(F, I2, MV, BRID2, { buf: 'R' });
  }
  // obloukový vikýř: rámec G na čáře zdi (lokální +t ven), ins = odsazení čela od líce zdi
  const vikyr = (G, h, w, v, ins) => {
    const H = G.sub(0, -ins, 0);
    K.box(H, -w / 2, w / 2, -1.8, 0, h, h + v, BILA);
    K.okna(H, [w / 2, 0], [-w / 2, 0], { pocet: 1, sirka: w * 0.55, rady: [[h + 0.25, h + v - 0.35]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false });
    K.stit(H, [w / 2 + 0.08, 0], [-w / 2 - 0.08, 0], h + v, 0.6, BILA, 'pul', { tl: 0.18, od: -0.1, rimsa: false });
    K.sedlo(H, -w / 2 - 0.05, w / 2 + 0.05, -1.9, 0.05, h + v, 0.55, BRID2, { osa: 't', presah: 0.08, stit: false, tasky: false });
  };
  for (const u of [1.5, 3.7, 5.9, 8.1, 10.7, 13.0, 15.3]) vikyr(naZdi(jih, u), E + 0.4, 1.3, 2.0, 0.35);
  for (const u of [2.6, 4.8, 7.0, 11.8, 14.2]) vikyr(naZdi(jih, u), MZ - 2.6, 1.05, 1.7, 1.55);
  for (const e of hr) {
    if (e === jih || e === zkos || e.L < 5 || e.soused > 0.5) continue;
    const n = Math.max(1, Math.round((e.L - 3) / 3));
    for (let k = 0; k < n; k++) vikyr(naZdi(e, 1.5 + (e.L - 3) * (k + 0.5) / n), E + 0.4, 1.2, 1.9, 0.35);
  }

  // ===== 6) střecha věže: strmá pavilonová stříška a zvonovitá báň s hodinami a hrotnicí =====
  {
    const H0 = E + 0.3, H1 = E + 3.4, G = Gv.sub(0, 2.35);
    const q = (w, d) => [[-w, -d], [w, -d], [w, d], [-w, d]];
    const D0 = q(BW + 0.35, 1.95 + 0.35), D1 = q(1.75, 1.75);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', G, [...D0[i], H0], [...D0[j], H0], [...D1[j], H1], [...D1[i], H1], BRID, [1, G.P(0, 0, H1)[1], G.P(0, 0, H0)[1], 0]); }
    K.deska(G, D1, H1, BRID, { buf: 'R' });
    const prof = [[1.8, 0], [1.95, 0.4], [1.9, 1.1], [1.6, 2.0], [1.1, 2.9], [0.6, 3.7], [0.34, 4.2], [0.22, 4.8], [0.06, 5.3]];
    K.rotace(G, 0, 0, H1, prof, 12, BAN, { buf: 'R' });
    K.hodiny(G, [-0.6, -1.93], [0.6, -1.93], 0.6, H1 + 1.25, 0.45, { od: 0.02 });
    K.koule(G, 0, 0, H1 + 5.2, 0.14, '#3b3d3e');
    K.box(G, -0.04, 0.04, -0.04, 0.04, H1 + 5.4, H1 + 7.0, '#3b3d3e');
  }

  // komíny a technika na plochém vršku
  for (const [s, t] of [[-6.5, 3.5], [-1.0, 3.8], [3.2, 0.5], [-4.0, -2.5]]) K.box(F.sub(s, t), -0.4, 0.4, -0.35, 0.35, MV - 0.3, MV + 1.3, ZED2, { top: '#3d3a36' });
}
