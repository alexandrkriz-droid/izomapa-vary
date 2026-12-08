// Vila Eden I (Křižíkova 1345): lázeňský dům z doby kolem 1. sv. války, okrová omítka, tři patra nad vysokým suterénem,
// mansardová střecha z patinového plechu s vikýři, uprostřed jižního průčelí vyšší štítový rizalit (plné mansardové patro
// a štít se stupňovitými rameny), balkony s kuželkami, před domem terasa na suterénu se schodištěm k ulici. Modelář: modelar-j.
// Podle fotek z Commons (Eden I: 01 a 02 průčelí od ulice, 03 od JZ zespodu, 04 dvůr; 05 se sousední Eden II), ortofota
// (patinová mansarda, terasa před domem) a laseru (medián 16,9 m, p90 18,6 m, max 19,2 m). Rámec K.F: +s = V, −s = Z,
// −t = J (průčelí k ulici Křižíkova), +t = S (svah).
export default function (M, K) {
  const F = K.F;
  const ZED = '#d9c49f', DEK = '#e9dcbf', LINKA = '#9b6553', SUT = '#e6e0d2', SUT2 = '#c9c2b2', MAN = '#667c76', MAN2 = '#7c918b';
  const SKLO = '#3e4650', RAM = '#f2eee4', BAL = '#e8e1cf';
  const Z0 = 2.8, E = Z0 + 10.8, VM = 3.5;                        // přízemí (úroveň terasy), okap, výška mansardy
  const R = [[Z0 + 0.9, Z0 + 2.7], [Z0 + 4.4, Z0 + 6.2], [Z0 + 7.9, Z0 + 9.7]];
  const P = K.pudorys(0, F, 0.3);
  const usek = (A, B, u) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return [A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L]; };
  const okno = (A, B, poz, rady, o = {}) => K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: o.w ?? 1.3, rady, sklo: SKLO, ram: o.ram === undefined ? DEK : o.ram, ramS: 0.12, pricle: RAM, parapet: o.parapet ?? true, od: o.od ?? 0.05, sviti: 0.3 });
  // balkon s kuželkovým zábradlím na zdi A -> B (vnějšek vpravo) v místě u, šířka w, hloubka hl, podlaha h
  const balkon = (A, B, u, w, h, hl) => {
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), G = F.sub(...usek(A, B, u), ang);
    K.box(G, -w / 2, w / 2, -hl, 0, h - 0.35, h, BAL);
    K.box(G, -w / 2, w / 2, -hl - 0.02, -hl + 0.14, h - 0.35, h - 0.2, LINKA);
    K.balustrada(G, [-w / 2, -hl + 0.12], [w / 2, -hl + 0.12], h, 1.0, BAL, { krok: 0.24 });
    K.balustrada(G, [-w / 2 + 0.12, 0], [-w / 2 + 0.12, -hl + 0.12], h, 1.0, BAL, { krok: 0.24 });
    K.balustrada(G, [w / 2 - 0.12, -hl + 0.12], [w / 2 - 0.12, 0], h, 1.0, BAL, { krok: 0.24 });
  };

  // ===== 1) hmota: světlý suterén, okrová omítka, kordony s tmavší linkou, korunní římsa =====
  K.hranol(F, P, K.dno, Z0 - 0.3, SUT, { vicko: false });
  K.hranol(F, P, Z0 - 0.3, E, ZED, { vicko: false });
  K.rimsa(F, P, Z0 - 0.4, 0.3, 0.15, SUT2);
  for (const h of [Z0 + 3.55, Z0 + 7.05]) { K.rimsa(F, P, h, 0.22, 0.08, DEK); K.rimsa(F, P, h - 0.06, 0.06, 0.1, LINKA); }
  K.rimsa(F, P, E - 0.55, 0.55, 0.5, DEK);
  K.deska(F, P, E - 0.05, MAN2, { buf: 'R' });                       // plochá střecha pod mansardou (nárožní rizalit)

  // ===== 2) okna na všech hranách, sklepní okna v suterénu =====
  for (const e of K.hrany(F, P)) {
    if (e.L < 2.0 || e.soused > 0.5) continue;
    const n = Math.max(1, Math.round(e.L / 3.1)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    const vid = e.divak > -0.2, w = e.L < 3.2 ? Math.min(1.1, e.L * 0.45) : 1.3;
    okno(e.A, e.B, poz, R, { w, ram: vid ? DEK : null, parapet: vid });
    const ter = K.vyskaF(F, ...usek(e.A, e.B, e.L / 2).map((q, i) => q + e.n[i] * 1.5));
    if (ter < Z0 - 2.2) K.okna(F, e.A, e.B, { pozice: poz, pocet: n, sirka: w * 0.8, rady: [[Math.max(ter + 0.4, Z0 - 2.3), Z0 - 0.9]], sklo: SKLO, ram: null, parapet: false, sviti: 0.1 });
  }

  // ===== 3) jižní průčelí: balkony, štítový rizalit =====
  const JA = [-10.11, -7.37], JB = [12.84, -7.28], uJ = (s) => s - JA[0];
  balkon(JA, JB, uJ(-4.0), 4.6, R[1][0] - 0.1, 1.3);
  balkon(JA, JB, uJ(0.3), 4.6, R[1][0] - 0.1, 1.3);
  balkon(JA, JB, uJ(3.0), 9.6, R[2][0] - 0.1, 1.4);
  balkon(JA, JB, uJ(9.0), 3.2, R[1][0] - 0.1, 1.1);
  balkon(JA, JB, uJ(9.0), 3.2, R[2][0] - 0.1, 1.1);
  // SZ nárožní rizalit: balkony na západní straně
  const ZA = [-13.3, -4.69], ZB = [-13.3, -8.44];
  for (const r of R.slice(1)) balkon(ZA, ZB, 1.9, 2.6, r[0] - 0.1, 1.0);
  // západní fasáda: dvě osy balkonů (foto 10 vlevo)
  const WA = [-12.23, 7.09], WB = [-12.23, 1.77];
  for (const r of R.slice(1)) balkon(WA, WB, 2.6, 2.6, r[0] - 0.1, 1.0);
  // vyšší střední rizalit: plné mansardové patro a štít se stupňovitými rameny
  const s0 = -3.83, s1 = 4.11, tz = -8.5, Lg = s1 - s0, HG = E + VM;
  {
    K.box(F, s0, s1, tz + 0.05, -2.0, E - 0.6, HG, ZED);
    K.rimsa(F, [[s0, tz], [s1, tz], [s1, -2], [s0, -2]], E - 0.6, 0.3, 0.12, DEK);
    const A = [s0, tz], B = [s1, tz];                                  // čelo (vnějšek −t)
    okno(A, B, [Lg * 0.2, Lg * 0.5, Lg * 0.8], [[E + 0.6, E + 2.4]], { w: 1.25, od: 0.1 });
    K.pilastry(F, A, B, [0.45, Lg - 0.45], 0.7, 0.12, Z0, HG, DEK);
    const pr = [[0, HG], [0, HG + 0.7], [0.9, HG + 0.7], [0.9, HG + 1.0], [Lg / 2, HG + 2.6], [Lg - 0.9, HG + 1.0], [Lg - 0.9, HG + 0.7], [Lg, HG + 0.7], [Lg, HG]];
    K.profil(F, A, B, pr, 0.5, ZED, { od: -0.5 });
    K.lem(F, A, B, pr.slice(1, -1), DEK, 0.15, 0.4, -0.05);
    okno(A, B, [Lg / 2], [[HG + 1.0, HG + 1.9]], { w: 0.7, parapet: false });
    K.sedlo(F, s0 - 0.1, s1 + 0.1, tz + 0.4, 2.0, HG, 2.4, MAN, { osa: 't', presah: 0.15, stit: false, tasky: false });
  }

  // ===== 4) mansardová střecha z patinového plechu, vikýře =====
  K.mansarda(F, -12.2, 12.88, -7.3, 7.38, E, VM, 1.3, 1.1, MAN, { horni: MAN2, presah: 0.35, tasky: false });
  for (const e of K.hrany(F, [[-12.2, -7.3], [12.88, -7.3], [12.88, 7.38], [-12.2, 7.38]])) {
    const a = Math.atan2(-e.n[0], e.n[1]), m = Math.max(1, Math.round(e.L / 3.4));
    for (let k = 0; k < m; k++) {
      const [s, t] = usek(e.A, e.B, e.L * (k + 0.5) / m);
      if (e.n[1] < -0.5 && s > s0 - 1.2 && s < s1 + 1.2) continue;    // na rizalitu ne
      if (Math.abs(e.n[0]) > 0.5 && (t < -5.5 || t > 5.5)) continue;
      K.vikyr(F, s - e.n[0] * 0.5, t - e.n[1] * 0.5, a, 1.7, 1.6, E + 0.3, 2.2, ZED, MAN2, { ram: DEK });
    }
  }
  for (const [s, t] of [[-7.5, 2.5], [-1.0, 4.0], [7.0, 2.0]]) K.box(F.sub(s, t), -0.45, 0.45, -0.4, 0.4, E + VM, E + VM + 2.0, '#cdb995', { top: '#4b4844' });

  // ===== 5) terasa na suterénu před průčelím, schodiště k ulici =====
  const T0 = -12.8, T1 = -7.3, TS0 = -16.5, TS1 = 14.5, HT = Z0 - 0.3;
  K.box(F, TS0, TS1, T0, T1, K.dno, HT, SUT, { top: '#c4bba9' });
  K.rimsa(F, [[TS0, T0], [TS1, T0], [TS1, T1], [TS0, T1]], HT - 0.25, 0.25, 0.12, SUT2);
  K.balustrada(F, [TS1, T0 + 0.15], [TS0, T0 + 0.15], HT, 1.05, BAL, { krok: 0.32 });
  K.balustrada(F, [TS0 + 0.15, T0], [TS0 + 0.15, T1], HT, 1.05, BAL, { krok: 0.32 });
  K.balustrada(F, [TS1 - 0.15, T1], [TS1 - 0.15, T0], HT, 1.05, BAL, { krok: 0.32 });
  const tu = K.vyskaF(F, 0, T0 - 3.5);
  for (const sc of [-5.5, 5.5]) {
    K.box(F, sc - 1.6, sc + 1.6, T0 - 3.2, T0, K.dno, tu + 0.3, SUT2);
    K.schody(F.sub(sc, T0 - 3.2, Math.PI / 2), 0, 3.2, -1.3, 1.3, tu, HT, 10, '#b9b1a2');
    K.balustrada(F, [sc - 1.5, T0 - 3.2], [sc - 1.5, T0], tu + 0.3, 1.0, BAL, { krok: 0.32 });
    K.balustrada(F, [sc + 1.5, T0], [sc + 1.5, T0 - 3.2], tu + 0.3, 1.0, BAL, { krok: 0.32 });
  }
}
