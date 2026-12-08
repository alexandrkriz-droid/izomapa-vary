// Vila Ahlan (dříve Splendid, Sadová 1075/53), italizující vila v barokizujícím pojetí, R. Příhoda 1896–98. Modelář: modelar-y.
// Světle okrová omítka se světlými pásy (bosáž), rustikované přízemí se suterénem, okna se šambránami a frontonky,
// břidlicová mansarda s vikýři a kovanou mříží na hřebeni; na SZ nároží válcový arkýř s přilbovou bání a špicí,
// na JV nároží čtverhranná věž s vysokou osmibokou francouzskou střechou a špicí, JZ nároží zkosené s lodžiemi
// (grotta, archivolta, sloupky), na S vstup se sloupy a elipsovitým balkonkem, na Z obdélný arkýř s velkým vikýřem.
// Podle fotek z Commons (01, 03, 04 JZ nároží s věží, 05–08 západní průčelí s arkýřem, 09–10 vstupní strana,
// 02 pohlednice 1907 od JZ), popisu na cs Wikipedii, ortofota a laseru z mračna DMP 1G (nezařazené body: mansarda
// 21,5–22,4 m, věž 27,4 m nad terénem). Rámec K.F: +s = S (Sadová, vstup), −s = J, +t = Z, −t = V.
export default function (M, K) {
  const F = K.F;
  const ZED = '#e6d4a2', PAS = '#efe8d6', RUST = '#d9d2bf', DET = '#e8e5dc', BRIDLICE = '#4a5058', ZELEN = '#6d8b7b', ZINEK = '#7f878a';
  const SKLO = '#3d4651', RAM = '#7a3b2c', MRIZ = '#2f3a35', TMA = '#4a4744';
  // půdorys z dat, JZ nároží srovnané do jednoho zkoseného líce (data ho mají vyboulené ve třech lomech)
  const P0 = K.ccw(M.budovy[0].p.map(([x, y]) => F.st(x, y))).filter(([s, t]) => !(s < -9.2 && s > -11.2 && t > 5.0));
  const iz = P0.findIndex(([s, t]) => s < -11.3 && t > 3.8);
  P0.splice(iz, 0, [-11.55, 4.95]);
  const P = K.zjednodus(K.ccw(P0), 0.3);
  const RU = 6.2, E = 16.9;                                      // vršek rustiky (kordon) a hlavní římsa
  const RADY = { sut: [1.0, 2.2], pr: [3.2, 5.6], p1: [7.2, 9.9], p2: [12.0, 14.6] };
  const VEZ = { s0: -10.3, s1: -5.7, t0: -5.6, t1: -1.0, h: 22.9 };

  // ===== 1) hmota, rustika, pásy, římsy =====
  K.hranol(F, P, K.dno, RU, RUST, { vicko: false });
  K.hranol(F, P, RU, E, ZED, { vicko: false });
  const hr = K.hrany(F, P);
  for (const e of hr) {
    if (e.L < 0.8) continue;
    K.pasy(F, e.A, e.B, 0.3, RU - 0.4, 0.55, K.sv(RUST, 0.82));
    K.pasy(F, e.A, e.B, RU + 0.4, E - 1.0, 0.7, PAS, { od: 0.02 });
  }
  K.rimsa(F, P, RU - 0.35, 0.35, 0.25, DET);
  K.rimsa(F, P, 11.0, 0.22, 0.1, DET);
  K.rimsa(F, P, E - 0.9, 0.9, 0.6, DET);

  // okna po hranách (zkosené JZ nároží, vstupní portik a krátké hrany zvlášť)
  const okna = (A, B, poz, w, vid) => {
    const o = { pozice: poz, pocet: poz.length, sirka: w, sklo: SKLO, pricle: RAM, ramS: 0.16, od: 0.05 };
    K.okna(F, A, B, { ...o, rady: [RADY.sut], sirka: w * 0.8, ram: null, pricle: false, parapet: false });
    K.okna(F, A, B, { ...o, rady: [RADY.pr], oblouk: 'pul', ram: vid ? DET : null, parapet: false });
    K.okna(F, A, B, { ...o, rady: [RADY.p1], oblouk: vid ? 'seg' : 0, ram: vid ? DET : null });
    K.okna(F, A, B, { ...o, rady: [RADY.p2], ram: vid ? DET : null });
    if (!vid) return;
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    for (const u of poz) {                                                     // frontonky nad okny 1. patra
      const a = [A[0] + d[0] * (u - w / 2 - 0.3), A[1] + d[1] * (u - w / 2 - 0.3)], b = [A[0] + d[0] * (u + w / 2 + 0.3), A[1] + d[1] * (u + w / 2 + 0.3)];
      K.stit(F, a, b, RADY.p1[1] + 0.45, 0.55, DET, 'pul', { tl: 0.16, od: 0.02, rimsa: false });
    }
  };
  for (const e of hr) {
    if (e.L < 2.6) continue;
    const roh = e.n[0] < -0.3 && e.n[1] > 0.3, portik = Math.min(e.A[0], e.B[0]) > 9.5;
    if (roh || portik) continue;
    const n = Math.max(1, Math.round((e.L - 1.2) / 3.0)), poz = Array.from({ length: n }, (_, i) => 0.6 + (e.L - 1.2) / n * (i + 0.5));
    okna(e.A, e.B, poz, 1.2, e.divak > -0.3);
  }

  // ===== 2) zkosené JZ nároží s lodžiemi =====
  {
    const e = hr.filter((q) => q.n[0] < -0.3 && q.n[1] > 0.3).sort((a, b) => b.L - a.L)[0], A = e.A, B = e.B, L = e.L, u = L / 2;
    K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: 2.6, rady: [[0.6, 4.6]], oblouk: 'pul', sklo: TMA, ram: DET, ramS: 0.3, parapet: false, sviti: 0.1, od: 0.05 });
    K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: 2.6, rady: [[6.6, 9.6]], oblouk: 'pul', sklo: TMA, ram: DET, ramS: 0.35, parapet: false, sviti: 0.2, od: 0.05 });
    K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: 3.0, rady: [[11.4, 14.9]], sklo: TMA, ram: DET, ramS: 0.3, parapet: false, sviti: 0.2, od: 0.05 });
    const d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    for (const k of [-0.75, 0.75]) { const p = [A[0] + d[0] * (u + k) + n[0] * 0.25, A[1] + d[1] * (u + k) + n[1] * 0.25]; K.valec(F, p[0], p[1], 0.16, 11.4, 14.9, 8, DET); }
    const G = F.sub(A[0], A[1], Math.atan2(d[1], d[0]));
    for (const h of [RU, 11.0]) { K.box(G, 0.2, L - 0.2, -1.0, 0, h - 0.3, h, DET); K.balustrada(G, [0.3, -0.9], [L - 0.3, -0.9], h, 0.95, h > 8 ? DET : MRIZ, { krok: h > 8 ? 0.3 : 0.2, sokl: h > 8 }); }
  }

  // ===== 3) západní průčelí: obdélný arkýř u JZ nároží, zvlněný balkon =====
  {
    const T = 7.98, a0 = -8.3, a1 = -4.5;
    K.box(F, a0, a1, T - 0.1, T + 0.55, K.dno, RU, RUST);
    K.box(F, a0, a1, T - 0.1, T + 0.55, RU, E - 0.9, ZED);
    K.pasy(F, [a1, T + 0.55], [a0, T + 0.55], RU + 0.4, E - 1.0, 0.7, PAS, { od: 0.02 });
    K.okna(F, [a1, T + 0.55], [a0, T + 0.55], { pozice: [1.9], pocet: 1, sirka: 2.0, rady: [RADY.pr, RADY.p1, RADY.p2], sklo: SKLO, ram: DET, ramS: 0.18, pricle: RAM, od: 0.05 });
    K.box(F, -3.9, 5.3, T, T + 0.9, RU - 0.3, RU, DET);                         // balkon 1. patra
    K.balustrada(F, [-3.8, T + 0.8], [5.2, T + 0.8], RU, 0.95, MRIZ, { krok: 0.2, sokl: false });
  }

  // ===== 4) vstup na severu: sloupy a elipsovitý balkonek =====
  {
    const s0 = 8.9, s1 = 11.3;
    K.box(F, s0, s1, -2.2, 2.2, K.dno, 0.9, RUST);
    K.box(F, s1 - 0.3, s1 + 0.4, -1.4, 1.4, K.dno, 0.9, RUST);                 // podesta schodiště
    for (const t of [-1.6, 1.6]) K.valec(F, s1 - 0.4, t, 0.25, 0.9, RU - 0.4, 10, DET);
    K.okna(F, [s0, 1.2], [s0, -1.2], { pozice: [1.2], pocet: 1, sirka: 1.6, rady: [[0.9, 4.4]], oblouk: 'pul', sklo: '#4b3427', ram: DET, ramS: 0.25, parapet: false, sviti: 0.3, od: 0.05 });
    K.rotace(F, s0 + 0.9, 0, RU - 0.4, [[2.9, 0], [2.9, 0.4]], 14, DET, { buf: 'X' });
    K.deska(F, Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2; return [s0 + 0.9 + Math.cos(a) * 2.9, Math.sin(a) * 2.9]; }).filter(([s]) => s > s0 - 0.1), RU, DET);
    for (let i = 0; i < 7; i++) {
      const a0 = -Math.PI / 2 + i / 7 * Math.PI, a1 = -Math.PI / 2 + (i + 1) / 7 * Math.PI;
      K.balustrada(F, [s0 + 0.9 + Math.cos(a0) * 2.75, Math.sin(a0) * 2.75], [s0 + 0.9 + Math.cos(a1) * 2.75, Math.sin(a1) * 2.75], RU, 0.95, MRIZ, { krok: 0.22, sokl: false });
    }
  }

  // ===== 5) mansarda s vikýři a kovanou mříží =====
  const MS0 = -10.3, MS1 = 8.9, MT0 = -6.0, MT1 = 7.98;
  K.mansarda(F, MS0, MS1, MT0, MT1, E, 3.8, 1.3, 0.9, BRIDLICE, { presah: 0.35, horni: ZINEK, hornio: { tasky: false } });
  K.deska(F, [[-6.7, -8.0], [-2.4, -8.0], [-2.4, -6.0], [-6.7, -6.0]], E, ZINEK);   // východní výstupek
  {
    const k = 1.3 + 0.15, Q = [[MS0 + k, MT0 + k], [MS1 - k, MT0 + k], [MS1 - k, MT1 - k], [MS0 + k, MT1 - k]];
    for (let i = 0; i < 4; i++) K.balustrada(F, Q[i], Q[(i + 1) % 4], E + 3.8, 0.8, MRIZ, { krok: 0.45, sokl: false });
  }
  const vik = (s, t, a, w = 1.5) => {
    K.vikyr(F, s, t, a, w, 1.7, E + 0.3, 2.3, DET, BRIDLICE, { ram: RAM });
    K.stit(F.sub(s, t, a), [w / 2 + 0.15, 0.05], [-w / 2 - 0.15, 0.05], E + 2.6, 0.6, DET, 'troj', { tl: 0.15, od: 0, rimsa: false });
  };
  for (const s of [-2.6, 0.6, 3.8]) vik(s, MT1 - 0.15, 0, 1.4);            // západ
  for (const t of [1.0]) vik(MS0 + 0.15, t, Math.PI / 2);        // jih
  for (const t of [-2.5, 2.5]) vik(MS1 - 0.15, t, -Math.PI / 2);       // sever
  for (const s of [-3.5, 3.5]) vik(s, MT0 + 0.15, Math.PI);           // východ
  // velký vikýř nad západním arkýřem (štít se segmentem)
  {
    const s = -6.4, t = MT1 + 0.4, G = F.sub(s, t, 0);
    K.box(G, -1.9, 1.9, -2.2, 0, E - 0.9, E + 3.4, ZED);
    K.okna(G, [1.9, 0], [-1.9, 0], { pocet: 1, sirka: 1.6, rady: [[E + 0.5, E + 2.6]], sklo: SKLO, ram: DET, ramS: 0.2, pricle: RAM, parapet: false });
    K.stit(G, [2.0, 0.05], [-2.0, 0.05], E + 3.4, 1.0, DET, 'troj', { tl: 0.3, od: -0.1 });
    K.sedlo(G, -1.9, 1.9, -2.6, 0.2, E + 3.4, 1.0, BRIDLICE, { osa: 't', presah: 0.15, stit: false });
  }
  for (const [s, t] of [[-1.0, 4.5], [4.5, -2.5], [-1.0, -3.5]]) K.box(F.sub(s, t), -0.4, 0.4, -0.4, 0.4, E + 3.0, E + 6.2, DET, { top: '#55524e' });

  // ===== 6) věž na JV nároží s francouzskou osmibokou střechou =====
  {
    const { s0, s1, t0, t1, h } = VEZ, VP = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], sm = (s0 + s1) / 2, tm = (t0 + t1) / 2;
    K.hranol(F, VP, E - 1.0, h, ZED, { vicko: false });
    for (let i = 0; i < 4; i++) {
      const A = VP[i], B = VP[(i + 1) % 4], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
      K.pasy(F, A, B, E, h - 0.8, 0.7, PAS, { od: 0.02 });
      K.okna(F, A, B, { pozice: [L / 2], pocet: 1, sirka: 1.05, rady: [[E + 1.0, E + 3.4]], oblouk: 'pul', sklo: SKLO, ram: DET, ramS: 0.18, pricle: RAM, parapet: true, od: 0.05 });
      K.okna(F, A, B, { pozice: [L / 2], pocet: 1, sirka: 0.9, rady: [[h - 2.0, h - 1.5]], oblouk: 'pul', sklo: SKLO, ram: DET, ramS: 0.14, parapet: false, od: 0.05 });
    }
    K.pilastry(F, VP[0], VP[1], [0.25, s1 - s0 - 0.25], 0.5, 0.08, E, h - 0.7, DET);
    K.pilastry(F, VP[3], VP[0], [0.25, t1 - t0 - 0.25], 0.5, 0.08, E, h - 0.7, DET);
    K.rimsa(F, VP, h - 0.7, 0.7, 0.45, DET);
    const r = 3.05;
    K.rotace(F, sm, tm, h, [[r, 0], [2.75, 0.5], [2.2, 1.4], [1.7, 2.4], [1.35, 3.3], [1.2, 3.8]], 8, ZELEN, { rot: Math.PI / 8 });
    K.valec(F, sm, tm, 1.3, h + 3.8, h + 4.1, 8, DET, { rot: Math.PI / 8 });
    K.balustrada(F, [sm - 0.9, tm - 0.9], [sm + 0.9, tm - 0.9], h + 4.1, 0.5, MRIZ, { krok: 0.3, sokl: false });
    K.balustrada(F, [sm - 0.9, tm + 0.9], [sm + 0.9, tm + 0.9], h + 4.1, 0.5, MRIZ, { krok: 0.3, sokl: false });
    K.jehlan(F, sm, tm, 0.5, 0.05, h + 4.1, h + 5.3, 8, ZELEN, { buf: 'X' });
    K.box(F.sub(sm, tm), -0.05, 0.05, -0.05, 0.05, h + 5.3, h + 7.8, MRIZ);
  }

  // ===== 7) válcový arkýř na SZ nároží s přilbovou bání =====
  {
    const s = 7.2, t = 6.2, r = 2.15, n = 14;
    K.valec(F, s, t, r, K.dno, RU, n, RUST);
    K.valec(F, s, t, r, RU, E - 0.9, n, ZED);
    K.rotace(F, s, t, RU - 0.35, [[r + 0.25, 0], [r + 0.25, 0.35]], n, DET, { buf: 'X' });
    K.rotace(F, s, t, E - 0.9, [[r + 0.5, 0], [r + 0.5, 0.9]], n, DET, { buf: 'X' });
    for (const a of [Math.PI * 0.05, Math.PI * 0.3, Math.PI * 0.55]) {          // okna k S, SZ, Z
      const G = F.sub(s + Math.cos(a) * r, t + Math.sin(a) * r, a);
      for (const [h0, h1, ob] of [[RADY.pr[0], RADY.pr[1], 'pul'], [RADY.p1[0], RADY.p1[1], 'seg'], [RADY.p2[0], RADY.p2[1], 0]])
        K.okna(G, [0.02, 0.55], [0.02, -0.55], { pocet: 1, sirka: 0.85, rady: [[h0, h1]], oblouk: ob, sklo: SKLO, ram: DET, ramS: 0.12, pricle: RAM, parapet: false, od: 0.02 });
    }
    K.valec(F, s, t, r - 0.1, E, E + 1.6, n, ZED);
    K.rotace(F, s, t, E + 1.6, [[r + 0.15, 0], [r + 0.2, 0.3], [r - 0.1, 1.3], [r * 0.7, 2.2], [r * 0.38, 2.8], [0.25, 3.2], [0.05, 3.4]], n, ZELEN);
    K.box(F.sub(s, t), -0.05, 0.05, -0.05, 0.05, E + 4.9, E + 7.0, MRIZ);
  }
}
