// Vila (hotel) Eliška u pravoslavného chrámu sv. Petra a Pavla: novorenesanční vila, růžová omítka s bílými šambránami
// a kordony, mansardová střecha z patinového plechu s vikýři, na JZ fasádě hranolová věž se strmou osmibokou zelenou
// helmicí a štítky, u SZ nároží vysoký hladký schodišťový hranol s nízkou valbou, na JV průčelí arkády lodžií a balkony.
// Modelář: modelar-j. Podle fotek z Commons (03 a 04 JZ fasáda od chrámu, 01 JV průčelí s lodžiemi, 02 a 05 detail),
// ortofota (patinová mansarda) a laseru (medián 18,9 m, p90 20,9 m, max 22,4 m). Rámec K.F: +s = SZ (k chrámu),
// −s = JV (k vile Chopin), +t = JZ (k divákovi), −t = SV. Přístavba na SV (světlá střecha na ortofotu) v datech není.
export default function (M, K) {
  const F = K.F;
  const ZED = '#eed2cb', BILA = '#f4efe7', SOKL = '#bdb1a6', MAN = '#5e6e68', MAN2 = '#6f817a', SKLO = '#424a54', RAM = '#f7f4ee';
  const E = 15.0, VM = 3.8;
  const R = [[1.6, 3.6], [5.0, 7.1], [8.5, 10.5], [11.8, 13.6]];
  const P = K.pudorys(0, F, 0.3);
  const usek = (A, B, u) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return [A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L]; };
  const okno = (A, B, poz, rady, o = {}) => K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: o.w ?? 1.2, rady, sklo: SKLO, ram: o.ram === undefined ? BILA : o.ram, ramS: 0.16, pricle: RAM, parapet: o.parapet ?? true, od: o.od ?? 0.05, oblouk: o.oblouk, sviti: 0.3 });
  const balkon = (A, B, u, w, h, hl, col = BILA) => {
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), G = F.sub(...usek(A, B, u), ang);
    K.box(G, -w / 2, w / 2, -hl, 0, h - 0.3, h, BILA);
    K.balustrada(G, [-w / 2, -hl + 0.1], [w / 2, -hl + 0.1], h, 0.95, col, { krok: 0.22 });
  };

  // ===== 1) hmota, kordony, korunní římsa =====
  K.hranol(F, P, K.dno, 0.9, SOKL, { vicko: false });
  K.hranol(F, P, 0.9, E, ZED, { vicko: false });
  for (const h of [4.4, 7.8, 11.2]) { K.rimsa(F, P, h, 0.25, 0.1, BILA); K.rimsa(F, P, h - 0.45, 0.1, 0.05, BILA); }
  K.rimsa(F, P, E - 0.45, 0.45, 0.5, BILA);
  for (const e of K.hrany(F, P)) {
    if (e.L < 2.0 || e.soused > 0.5) continue;
    const n = Math.max(1, Math.round(e.L / 3.0)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    const vid = e.divak > -0.2, w = e.L < 3.2 ? Math.min(1.1, e.L * 0.45) : 1.2;
    okno(e.A, e.B, poz, [R[0], R[2], R[3]], { w, ram: vid ? BILA : null, parapet: vid });
    okno(e.A, e.B, poz, [R[1]], { w, ram: vid ? BILA : null, parapet: vid, oblouk: vid ? 'seg' : 0 });
    if (vid && e.L > 3) K.pilastry(F, e.A, e.B, [0.3, e.L - 0.3], 0.6, 0.1, 0.9, E - 0.45, BILA);
  }

  // ===== 2) mansarda s vikýři =====
  const MS0 = -12.4, MS1 = 11.0, MT0 = -8.1, MT1 = 8.2;
  K.deska(F, P, E - 0.05, MAN2, { buf: 'R' });
  K.mansarda(F, MS0, MS1, MT0, MT1, E, VM, 1.4, 1.0, MAN, { horni: MAN2, presah: 0.4, tasky: false });
  for (const e of K.hrany(F, [[MS0, MT0], [MS1, MT0], [MS1, MT1], [MS0, MT1]])) {
    const a = Math.atan2(-e.n[0], e.n[1]), m = Math.max(1, Math.round(e.L / 3.2));
    for (let k = 0; k < m; k++) {
      const [s, t] = usek(e.A, e.B, e.L * (k + 0.5) / m);
      if (e.n[1] > 0.5 && s > -1.2 && s < 5.4) continue;              // u věže ne
      if (Math.abs(e.n[0]) > 0.5 && Math.abs(t) > 6) continue;
      K.vikyr(F, s - e.n[0] * 0.45, t - e.n[1] * 0.45, a, 1.6, 1.5, E + 0.3, 2.3, BILA, MAN2, { ram: BILA });
      if (e.divak > 0 && k % 2 === 0) balkon(e.A, e.B, e.L * (k + 0.5) / m, 1.9, E + 0.25, 0.55, '#3a3c3e');
    }
  }
  for (const [s, t] of [[-6.0, -2.0], [2.0, -4.0], [6.0, 2.0]]) K.box(F.sub(s, t), -0.45, 0.45, -0.45, 0.45, E + VM, E + VM + 1.8, ZED, { top: '#4a4644' });

  // ===== 3) věž na JZ fasádě: hranol nad okap, štítky na stranách, strmá osmiboká helmice =====
  {
    const s0 = -0.25, s1 = 4.34, t0 = 4.2, t1 = 8.8, sc = (s0 + s1) / 2, tc = (t0 + t1) / 2, w = s1 - s0, H1 = E + 3.2;
    K.box(F, s0, s1, t0, t1 - 0.02, E - 0.5, H1, ZED);
    K.rimsa(F, [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], E - 0.45, 0.45, 0.35, BILA);
    const A = [s1, t1], B = [s0, t1];
    okno(A, B, [w / 2 - 0.6, w / 2 + 0.6], [[E + 0.5, E + 2.3]], { w: 0.55, oblouk: 'pul', parapet: false });
    K.stit(F, A, B, H1, 1.6, ZED, 'troj', { tl: 0.4, od: -0.2, lem: BILA });
    K.stit(F, [s0, t1], [s0, t0], H1, 1.6, ZED, 'troj', { tl: 0.4, od: -0.2, lem: BILA });
    K.rimsa(F, [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], H1 - 0.3, 0.3, 0.3, BILA);
    K.jehlan(F, sc, tc, w / 2 * 1.08 + 0.2, 0.01, H1, H1 + 8.0, 8, '#55726a', { rot: Math.PI / 8 });
    K.box(F.sub(sc, tc), -0.04, 0.04, -0.04, 0.04, H1 + 7.8, H1 + 9.4, '#3d4447');
    // vstupní portik pod věží
    K.box(F, s0 + 0.4, s1 - 0.4, t1, t1 + 1.6, K.dno, 4.0, ZED, { top: BILA });
    K.okna(F, [s1 - 0.4, t1 + 1.6], [s0 + 0.4, t1 + 1.6], { pocet: 1, sirka: 2.0, rady: [[0.9, 3.0]], oblouk: 'pul', sklo: '#4a3a30', ram: BILA, ramS: 0.2, parapet: false, sviti: 0.2 });
  }

  // ===== 4) vysoký schodišťový hranol u SZ nároží (hladký, nízká valba s dřevěným podhledem) =====
  {
    const s0 = 8.6, s1 = 12.9, t0 = 3.4, t1 = 8.25, H1 = E + 6.0;
    K.box(F, s0, s1, t0, t1, E - 0.5, H1, ZED);
    K.rimsa(F, [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], E - 0.5, 0.3, 0.1, BILA);
    K.rimsa(F, [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], H1 - 0.3, 0.3, 0.45, '#9c6e4c');
    K.valba(F, s0, s1, t0, t1, H1, 1.9, MAN, { presah: 0.5, tasky: false });
    K.okna(F, [s1, t1], [s0, t1], { pocet: 1, sirka: 0.5, rady: [[H1 - 1.6, H1 - 1.0]], sklo: SKLO, ram: null, parapet: false, sviti: 0 });
  }

  // ===== 5) JV průčelí: arkádové lodžie a balkony =====
  {
    const A = [-13.04, 5.89], B = [-12.85, -1.74], L = 7.6;            // střední rizalit JV průčelí (vnějšek −s)
    K.okna(F, A, B, { pozice: [L * 0.28, L * 0.72], pocet: 2, sirka: 3.0, rady: [[R[1][0] - 0.2, R[1][1] - 0.4]], oblouk: 'pul', sklo: '#d9b3ab', ram: BILA, ramS: 0.3, parapet: false, sviti: 0, od: 0.06 });
    okno(A, B, [L * 0.28, L * 0.72], [R[1]], { w: 1.3, od: 0.1, ram: null });
    balkon(A, B, L / 2, L - 0.4, R[1][0] - 0.2, 1.0);
    balkon(A, B, L / 2, L - 0.4, R[2][0] - 0.2, 0.8, '#5a3a32');
    K.okna(F, A, B, { pozice: [L * 0.2, L * 0.4, L * 0.6, L * 0.8], pocet: 4, sirka: 0.6, rady: [[R[0][1] + 0.2, R[0][1] + 0.8]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.06 });
  }
}
