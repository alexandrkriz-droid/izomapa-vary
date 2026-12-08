// Savoy Westend (vila Savoy), Karlovy Vary, Petra Velikého 583. Modelář: modelar-i.
// Historizující / secesní lázeňská vila-hotel: světle zelené fasády s bílými pásy, okrová cihelná pole, bílé balustrády,
// osmiboká věž s cimbuřím na nároží k ulici, kulatá nárožní věžička s bání, strmé břidlicové střechy, věžička s jehlou
// nad průčelím, vlnitý štít do zahrady. Rámec K.F: +s = SSZ, −s = JJV (průčelí k ulici s arkádou a terasou),
// +t = ZJZ (boční fasáda k divákovi mapy), −t = VSV. Podle fotek z Commons (01, 03, 05, 07), ortofota a laseru
// (střechy ~23 m, p90 27 m, max 28,7 m).
export default function (M, K) {
  const F = K.F;
  const ZEL = '#b3c4a6', ZEL2 = '#a3b596', OKR = '#cfa476', BILA = '#efede4', SOKL = '#8d9188', BRID = '#4b5058', BRID2 = '#3f444b';
  const SKLO = '#3e4a58', MED = '#4f5a55';
  const HE = 19.4;                               // hlavní římsa
  const PATRA = [[2.3, 4.4], [6.5, 8.5], [9.9, 11.9], [13.3, 15.3], [16.6, 18.4]];

  // bílé vodorovné pásy na zdi A -> B (vnějšek vpravo) od h0 do h1 po kroku krok, šířka w
  const pruhy = (G, A, B, h0, h1, krok, w = 0.28, col = BILA) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]], od = 0.03;
    const P = (u, h) => [A[0] + d[0] * u + n[0] * od, A[1] + d[1] * u + n[1] * od, h];
    for (let h = h0 + krok * 0.5; h < h1 - w; h += krok) K.quad('X', G, P(0, h), P(L, h), P(L, h + w), P(0, h + w), col);
  };
  // stěny polygonu po pásmech barev + pruhy
  const plast = (G, P, h0) => {
    K.hranol(G, P, K.dno, h0 + 1.2, SOKL, { vicko: false });
    K.hranol(G, P, h0 + 1.2, 5.6, ZEL, { vicko: false });
    K.hranol(G, P, 5.6, 15.9, OKR, { vicko: false });
    K.hranol(G, P, 15.9, HE, ZEL, { vicko: false });
    for (const e of K.hrany(G, P)) {
      if (e.L < 0.6) continue;
      pruhy(G, e.A, e.B, 1.2, 5.6, 0.7, 0.3);
      pruhy(G, e.A, e.B, 5.6, 15.9, 0.95, 0.22);
      pruhy(G, e.A, e.B, 15.9, HE, 0.7, 0.3);
    }
    K.rimsa(G, P, 5.4, 0.35, 0.2, BILA);
    K.rimsa(G, P, 15.75, 0.25, 0.12, BILA);
    K.rimsa(G, P, HE - 0.55, 0.55, 0.45, BILA);
  };
  const okna = (G, A, B, o = {}) => {
    const r = o.rady || PATRA;
    K.okna(G, A, B, { rady: [r[0]].filter(() => r.includes(PATRA[0])), oblouk: 'pul', sirka: 1.2, rozestup: o.rozestup ?? 2.9, okraj: o.okraj ?? 1.0, sklo: SKLO, ram: BILA, ramS: 0.18, ...o.o0 });
    K.okna(G, A, B, { rady: r.filter((q) => q !== PATRA[0] && q !== PATRA[4]), sirka: 1.15, rozestup: o.rozestup ?? 2.9, okraj: o.okraj ?? 1.0, sklo: SKLO, ram: BILA, ramS: 0.2, ...o.o1 });
    if (r.includes(PATRA[4])) K.okna(G, A, B, { rady: [PATRA[4]], oblouk: 'seg', sirka: 1.0, rozestup: o.rozestup ?? 2.9, okraj: o.okraj ?? 1.0, sklo: SKLO, ram: BILA, ramS: 0.16 });
  };
  const balkon = (A, B, h, hl = 1.2) => {                 // balkon na zdi A -> B (vnějšek vpravo), výška podlahy h
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ang = Math.atan2(B[1] - A[1], B[0] - A[0]), G = F.sub(A[0], A[1], ang);
    K.box(G, 0, L, -hl, 0, h - 0.3, h, BILA);
    K.box(G, 0.2, L - 0.2, -hl + 0.15, 0, h - 0.6, h - 0.3, '#d9d6cb');
    K.balustrada(G, [0, -hl + 0.12], [L, -hl + 0.12], h, 0.95, BILA, { krok: 0.32 });
    K.balustrada(G, [0.12, 0], [0.12, -hl + 0.12], h, 0.95, BILA, { krok: 0.32 });
    K.balustrada(G, [L - 0.12, -hl + 0.12], [L - 0.12, 0], h, 0.95, BILA, { krok: 0.32 });
  };
  const komin = (s, t, h0, h1) => { K.box(F.sub(s, t), -0.45, 0.45, -0.7, 0.7, h0, h1, BILA); K.box(F.sub(s, t), -0.55, 0.55, -0.8, 0.8, h1, h1 + 0.2, '#cfccc2'); };

  // ---------- hlavní hmota ----------
  const P = K.pudorys(0, F, 0.45);
  plast(F, P, 0);
  // okna na volných hranách (kromě nároží s věžemi, ta dostanou vlastní)
  for (const e of K.hrany(F, P)) {
    if (e.L < 2.2) continue;
    const m = [(e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2];
    if (Math.hypot(m[0] + 10.4, m[1] - 8.6) < 3.6 || Math.hypot(m[0] - 13.0, m[1] - 8.7) < 3.0) continue;
    const front = e.n[0] < -0.7 && Math.abs(m[1]) < 5.5;           // průčelí risalitu k ulici: přízemí je arkáda
    okna(F, e.A, e.B, { rady: front ? PATRA.slice(1) : PATRA, rozestup: e.L > 9 ? 2.9 : 2.6, okraj: e.L > 4 ? 1.0 : 0.6 });
  }

  // ---------- průčelí k ulici (−s): arkáda v přízemí, terasa nad ní, balkony ----------
  {
    const s = -16.08, A = [s, 5.1], B = [s, -5.05];
    K.okna(F, A, B, { pocet: 3, sirka: 2.4, rady: [[1.3, 4.0]], oblouk: 'pul', sklo: '#2d3138', ram: BILA, ramS: 0.35, parapet: false, sviti: 0.3, okraj: 1.6 });
    K.balustrada(F, [s - 0.15, 5.0], [s - 0.15, -4.95], 5.75, 0.95, BILA, { krok: 0.32 });
    balkon([s, 3.3], [s, -3.3], 12.1, 1.1);
    K.schody(F.sub(s, 0, Math.PI), -0.0, 3.2, -1.8, 1.8, K.dno, 1.25, 6, '#c8c4b8');
  }
  // balkony na boku k divákovi (+t)
  balkon([-0.4, 10.7], [-4.4, 10.7], 9.7, 1.1);
  balkon([6.2, 10.7], [1.8, 10.7], 13.1, 1.1);
  balkon([10.2, 10.33], [7.2, 10.33], 9.7, 1.0);

  // ---------- střecha hlavní hmoty: strmá mansarda (břidlice) ----------
  K.mansarda(F, -13.1, 14.4, -10.3, 10.3, HE, 3.4, 2.2, 1.4, BRID, { presah: 0.35, horni: BRID2 });
  // vikýře v mansardě (strana k divákovi +t a k ulici)
  for (const s of [-3.0, 3.0, 9.0]) K.vikyr(F, s, 9.35, Math.PI, 1.5, 1.2, HE + 0.3, 1.9, BILA, BRID);
  for (const s of [-3.0, 3.0, 9.0]) K.vikyr(F, s, -9.35, 0, 1.5, 1.2, HE + 0.3, 1.9, BILA, BRID);
  komin(1.0, 6.5, HE + 3.0, HE + 6.4); komin(7.5, -6.0, HE + 3.0, HE + 6.2); komin(-6.5, -5.5, HE + 3.0, HE + 6.0);
  // prosklený světlík nahoře
  K.box(F, -2.5, 1.5, -1.8, 1.8, HE + 4.75, HE + 5.05, '#c9d2d6');

  // ---------- risalit k ulici: strmá valbová střecha s věžičkou a jehlou ----------
  {
    K.box(F, -16.08, -12.9, -5.05, 5.1, HE - 0.6, HE, BILA);
    K.sedlo(F, -16.08, -7.5, -5.05, 5.1, HE, 7.2, BRID, { osa: 't', valba: true, presah: 0.35 });
    // štítový vikýř do ulice
    K.vikyr(F, -16.0, 0, -Math.PI / 2, 2.4, 1.4, HE - 0.2, 2.8, ZEL, BRID);
    const s = -11.8, t = 0.0, h = HE + 6.6;
    K.valec(F, s, t, 0.95, h, h + 2.0, 8, ZEL2);
    K.okna(F.sub(s, t), [0.95, -0.4], [0.95, 0.4], { pocet: 1, sirka: 0.5, rady: [[h + 0.5, h + 1.5]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.08 });
    K.okna(F.sub(s, t), [-0.4, 0.95], [0.4, 0.95], { pocet: 1, sirka: 0.5, rady: [[h + 0.5, h + 1.5]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.08 });
    K.jehlan(F, s, t, 1.25, 0, h + 2.0, h + 6.5, 8, BRID2, { rot: Math.PI / 8 });
    K.box(F.sub(s, t), -0.05, 0.05, -0.05, 0.05, h + 6.5, h + 8.0, '#2e3135');
  }

  // ---------- vlnitý štít do zahrady (+t) nad středním risalitem ----------
  {
    const A = [-4.66, 10.7], B = [6.45, 10.7];
    K.hranol(F, [[-4.66, 10.7], [-4.66, 10.27], [6.45, 10.27], [6.45, 10.7]], HE - 0.4, HE, BILA, {});
    K.stit(F, [6.45, 10.7], [-4.66, 10.7], HE, 6.2, ZEL, 'vlna', { tl: 0.5, od: -0.2, lem: BILA });
    pruhy(F, [6.45, 10.95], [-4.66, 10.95], HE, HE + 3.0, 0.7, 0.3);
    K.okna(F, [6.45, 10.75], [-4.66, 10.75], { pocet: 2, sirka: 1.0, rady: [[HE + 1.0, HE + 2.8]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.16, okraj: 3.6, od: 0.32 });
    K.sedlo(F, -4.66, 6.45, 3.0, 10.7, HE, 6.0, BRID, { osa: 't', presah: 0.2, stit: false });
    for (const p of [[-4.6, 10.9], [6.4, 10.9]]) { K.box(F.sub(...p), -0.35, 0.35, -0.35, 0.35, HE, HE + 1.6, ZEL); K.jehlan(F, p[0], p[1], 0.45, 0, HE + 1.6, HE + 3.4, 8, BRID2); }
    K.valec(F, 0.9, 10.6, 0.6, HE + 6.0, HE + 6.9, 8, ZEL);
    K.jehlan(F, 0.9, 10.6, 0.7, 0, HE + 6.9, HE + 8.6, 8, BRID2);
  }

  // ---------- osmiboká věž s cimbuřím (nároží JJV / ZJZ) ----------
  {
    const s = -10.4, t = 8.4, R = 3.4, N = 8, rot = Math.PI / 8, HT = 23.0;
    const O = Array.from({ length: N }, (_, i) => [s + Math.cos(rot + i / N * Math.PI * 2) * R, t + Math.sin(rot + i / N * Math.PI * 2) * R]);
    plast(F, O, 0);
    K.hranol(F, O, HE, HT, ZEL, { vicko: '#cfd1c8' });
    for (let i = 0; i < N; i++) {
      const A = O[i], B = O[(i + 1) % N], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2;
      const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ang = Math.atan2(B[1] - A[1], B[0] - A[0]), G = F.sub(A[0], A[1], ang);
      pruhy(F, A, B, HE, HT, 0.7, 0.3);
      K.box(G, -0.1, L + 0.1, -0.45, 0.05, HT - 0.4, HT, BILA);                     // cimbuří: římsa, parapet, zuby
      K.box(G, 0, L, -0.35, 0.05, HT, HT + 0.5, ZEL);
      for (const u of [0.15, L / 2 - 0.4, L - 0.95]) K.box(G, u, u + 0.8, -0.35, 0.05, HT + 0.5, HT + 1.2, ZEL);
      const nx = (mx - s) / R, ny = (my - t) / R;
      if (nx - ny > 0.5) continue;                                              // strany do hmoty domu bez oken
      K.okna(F, A, B, { pocet: 1, sirka: 1.05, rady: PATRA.slice(0, 4), sklo: SKLO, ram: BILA, ramS: 0.18, okraj: 0.4 });
      K.okna(F, A, B, { pocet: 2, sirka: 0.5, rady: [[HE + 0.8, HE + 2.3]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.1, okraj: 0.45 });
    }
    balkon([s - R * 0.92, t + 1.4], [s - R * 0.92, t - 1.4], 9.7, 0.9);
  }

  // ---------- kulatá nárožní věžička s bání (nároží SSZ / ZJZ) ----------
  {
    const s = 13.0, t = 8.7, r = 2.3, N = 12;
    const O = Array.from({ length: N }, (_, i) => [s + Math.cos(i / N * Math.PI * 2) * r, t + Math.sin(i / N * Math.PI * 2) * r]);
    plast(F, O, 0);
    for (let i = 0; i < N; i++) {
      const A = O[i], B = O[(i + 1) % N], a = (i + 0.5) / N * Math.PI * 2;
      if (Math.cos(a) < -0.3 && Math.sin(a) < 0.3) continue;              // do hmoty domu
      if (i % 2) continue;
      K.okna(F, A, B, { pocet: 1, sirka: 0.8, rady: PATRA, sklo: SKLO, ram: BILA, ramS: 0.12, okraj: 0.1 });
    }
    K.rotace(F, s, t, HE, [[r + 0.35, 0], [r + 0.15, 0.6], [r * 0.85, 2.2], [r * 0.45, 4.4], [r * 0.32, 5.0], [r * 0.45, 5.7], [r * 0.3, 6.4], [0.08, 8.0]], N, MED, { buf: 'R' });
    K.box(F.sub(s, t), -0.04, 0.04, -0.04, 0.04, HE + 8.0, HE + 9.2, '#2e3135');
  }
}
