// Zámecký vrch 422, hotel Ontario (1825): klasicistní volně stojící dům na hraně svahu nad kolonádou, z mapy je vidět uliční JZ bok.
// Velmi světlá smetanová fasáda, bílé šambrány, kordony, nadokenní římsy, zlatý vlys pod hlavní římsou, na JZ boku střídání oken
// a slepých okenních polí, na SZ čele vstup se zelenou markýzou, na JV čele zlaté palmety a obloukový suterén, na SV zelené
// litinové balkony. Tmavá valbová střecha s vikýři se sedlovými stříškami. Nápisy vynechané.
// Podle fotek z Commons (05/01 JV čelo, 06/02 SZ čelo a JZ bok, 08/09 balkony) a ortofota; laser tu body budovy nemá, výšky
// jsou z proporcí fotek (šířka JV čela 10,4 m → okap ~17,3 m nad vstupem). Fotky ukazují 4 řady oken a obloukový suterén.
// Před SZ čelem nízká parkovací terasa (oid e00bb041) s dlažbou a zeleným zábradlím, v úrovni vstupu, podle fotky 02 a ortofota.
// Rámec G: s podél JZ boku od Z nároží (vstup) k J, t dovnitř (SV), h = 0 u vstupu.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const O = [1388.6 - OX, 1166.5 - OY], ANG = Math.atan2(1155.4 - 1166.5, 1403.9 - 1388.6);
  const Z0 = 16.2, G = K.ramec(O[0], O[1], Z0, ANG), DNO = Math.min(M.b - Z0, -7.5);
  const ZED = '#e6e2d2', BILA = '#f4f2ea', POLE = '#dcd8c8', ZLATO = '#c9a851', SKLO = '#4b5763', STR = '#43464c', ZEL = '#2f5a4e', SOKL = '#c9c2b2', KOM = '#cfcabb';
  const E = 17.3, V = 4.2;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  // rohy: W (0,0), S, Ev, N
  const naj = (f) => P.reduce((a, b) => (f(b) > f(a) ? b : a));
  const W = naj(([s, t]) => -s - t), S = naj(([s, t]) => s - t), Ev = naj(([s, t]) => s + t), N = naj(([s, t]) => t - s);
  const Q = [W, S, Ev, N];
  K.hranol(G, Q, DNO, 0.4, SOKL, { vicko: false }); K.hranol(G, Q, 0.4, E, ZED, { vicko: STR });
  K.quad('X', G, [S[0] + 0.02, S[1], -4], [Ev[0] + 0.02, Ev[1], -4], [Ev[0] + 0.02, Ev[1], 0.4], [S[0] + 0.02, S[1], 0.4], ZED);
  for (const h of [5.35, 9.35, 13.45]) K.rimsa(G, Q, h, 0.2, 0.14, BILA);
  K.rimsa(G, Q, 0.4, 0.15, 0.1, BILA);
  K.rimsa(G, Q, 16.05, 0.42, 0.05, ZLATO);
  K.rimsa(G, Q, E - 0.75, 0.35, 0.35, BILA); K.rimsa(G, Q, E - 0.4, 0.4, 0.8, BILA, { top: STR });

  // ===== valbová střecha
  const A = K.odsad(Q, 0.75).map(([s, t]) => [s, t, E - 0.02]), kr = (s) => [s, 5.6, E + V], aw = [1, Z0 + E + V, Z0 + E, 0];
  const poly = K.odsad(Q, 0.75), id = (q) => poly.reduce((b, p) => (Math.hypot(p[0] - q[0], p[1] - q[1]) < Math.hypot(b[0] - q[0], b[1] - q[1]) ? p : b)), v3 = (q) => [...id(q), E - 0.02];
  const r0 = kr(5.4), r1 = kr(13.6);
  K.quad('R', G, v3(W), v3(S), r1, r0, STR, aw); K.quad('R', G, v3(Ev), v3(N), r0, r1, STR, aw);
  K.tri('R', G, v3(S), v3(Ev), r1, STR, aw); K.tri('R', G, v3(N), v3(W), r0, STR, aw);
  const smer = (a, b) => G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0])), del = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const vik = (a, b, u) => {                                        // vikýř se sedlovou stříškou nad stěnou a → b
    const U = smer(a, b), w = 1.35;
    K.box(U, u - w / 2, u + w / 2, 0.8, 3.0, E + 0.2, E + 1.75, BILA);
    K.okna(U, [u - w / 2, 0.8], [u + w / 2, 0.8], { pocet: 1, sirka: 0.95, rady: [[E + 0.75, E + 1.6]], sklo: SKLO, ram: null, pricle: BILA, parapet: false });
    K.sedlo(U, u - w / 2, u + w / 2, 0.8, 4.0, E + 1.75, 0.65, STR, { osa: 't', presah: 0.28, stit: BILA });
  };
  const Ljv = del(S, Ev), Lsz = del(N, W), Ljz = del(W, S), Lsv = del(Ev, N);
  for (const u of [Ljv * 0.36, Ljv * 0.64]) vik(S, Ev, u);
  for (const u of [Lsz * 0.36, Lsz * 0.64]) vik(N, W, u);
  for (const u of [4.2, 8.4, 11.0, 15.0]) vik(W, S, u);
  for (const u of [5.0, 13.5]) vik(Ev, N, u);
  for (const [s, t] of [[5.6, 6.7], [14.4, 3.6], [13.2, 8.2]]) { K.box(G, s - 0.45, s + 0.45, t - 0.35, t + 0.35, E + 1.5, E + V + 1.6, KOM); K.box(G, s - 0.55, s + 0.55, t - 0.45, t + 0.45, E + V + 1.6, E + V + 1.8, '#6a6862'); }

  // ===== okna
  const R = [[1.6, 3.6], [5.9, 7.9], [9.9, 11.9], [13.9, 15.6]];
  const o = { sirka: 1.0, sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA, parapet: true };
  const nadokenni = (U, us, hs) => { for (const u of us) for (const h of hs) K.box(U, u - 0.75, u + 0.75, -0.16, 0, h, h + 0.14, BILA); };
  // JZ bok: okno / slepé pole
  {
    const U = smer(W, S), us = Array.from({ length: 10 }, (_, i) => 1.25 + i * (Ljz - 2.5) / 9), sl = [1, 3, 6, 8];
    K.okna(G, W, S, { ...o, pozice: us, pocet: 10, rady: R.slice(1), vynech: sl });
    K.okna(G, W, S, { ...o, pozice: us, pocet: 10, rady: [R[0]], vynech: sl, oblouk: 'seg' });
    for (const i of sl) for (const [k, [h0, h1]] of R.entries()) { K.box(U, us[i] - 0.6, us[i] + 0.6, -0.05, 0, h0 - 0.12, h1 + 0.14, BILA); K.box(U, us[i] - 0.48, us[i] + 0.48, -0.07, -0.05, h0, h1 + (k ? 0 : 0.05), POLE); }
    for (const h of [8.45, 12.45]) K.box(U, 0.4, Ljz - 0.4, -0.16, 0, h, h + 0.14, BILA);
    K.pilastry(G, W, S, [0.25, Ljz - 0.25], 0.45, 0.06, 0.4, 16, BILA);
  }
  // JV čelo: 4 osy, zlaté palmety, obloukový suterén
  {
    const U = smer(S, Ev), us = [0.13, 0.38, 0.62, 0.87].map((k) => k * Ljv);
    K.okna(G, S, Ev, { ...o, pozice: us, pocet: 4, rady: R.slice(1) }); K.okna(G, S, Ev, { ...o, pozice: us, pocet: 4, rady: [R[0]], oblouk: 'seg' });
    K.okna(G, S, Ev, { ...o, pozice: us, pocet: 4, rady: [[-2.7, -1.2]], oblouk: 'pul' });
    nadokenni(U, us, [4.45, 8.35, 12.35]);
    for (const u of us) { K.profil(U, [u - 0.45, 0], [u + 0.45, 0], [[0, 8.5], [0.9, 8.5], [0.45, 9.0]], 0.1, ZLATO, { od: 0.02 }); K.box(U, u - 0.4, u + 0.4, -0.06, 0, 4.08, 4.28, ZLATO); }
    K.pilastry(G, S, Ev, [0.25, Ljv - 0.25], 0.45, 0.06, 0.4, 16, BILA);
  }
  // SZ čelo: jedna osa oken, slepá pole a vstupní portál se zelenou markýzou
  {
    const U = smer(N, W), d = Lsz * 0.7;
    K.okna(G, N, W, { ...o, pozice: [1.7], pocet: 1, rady: R.slice(1) });
    for (const [h0, h1] of R.slice(1)) { K.box(U, d - 0.65, d + 0.65, -0.05, 0, h0 - 0.12, h1 + 0.14, BILA); K.box(U, d - 0.53, d + 0.53, -0.07, -0.05, h0, h1, POLE); }
    for (const h of [8.45, 12.45]) K.box(U, d - 1.8, d + 1.8, -0.16, 0, h, h + 0.14, BILA);
    K.box(U, d - 1.9, d + 1.9, -0.25, 0, 0, 3.7, BILA);
    K.dvere(U, [0, -0.25], [Lsz, -0.25], d, 1.6, 2.4, { h0: 0, oblouk: 'pul', barva: ZEL, ram: BILA, ramS: 0.2 });
    for (const x of [-1.7, 1.7]) K.box(U, d + x - 0.35, d + x + 0.35, -0.45, 0, 0, 3.6, BILA);
    for (let i = 0; i < 6; i++) { const a0 = Math.PI * i / 6, a1 = Math.PI * (i + 1) / 6, p = (a, t) => [d - Math.cos(a) * 1.9, t, 3.6 + Math.sin(a) * 0.9]; K.quad('X', U, p(a0, -1.4), p(a1, -1.4), p(a1, 0), p(a0, 0), '#4f8272'); }
    K.pilastry(G, N, W, [0.25, Lsz - 0.25], 0.45, 0.06, 0.4, 16, BILA);
  }
  // SV bok nad parkem: pravidelná okna, portály a zelené balkony ve dvou sloupcích
  {
    const U = smer(Ev, N), us = Array.from({ length: 8 }, (_, i) => 1.5 + i * (Lsv - 3) / 7);
    K.okna(G, Ev, N, { ...o, pozice: us, pocet: 8, rady: R }); K.okna(G, Ev, N, { ...o, pozice: us, pocet: 8, rady: [[-2.9, -1.0]], oblouk: 'pul' });
    for (const c of [Lsv * 0.29, Lsv * 0.71]) for (const h of [1.2, 5.5, 9.5]) {
      K.box(U, c - 1.9, c + 1.9, -1.3, 0, h - 0.15, h, '#6b4a3a'); K.box(U, c - 1.9, c + 1.9, -1.3, -1.24, h, h + 1.0, ZEL);
      for (const x of [-1.9, 1.84]) K.box(U, c + x, c + x + 0.06, -1.3, 0, h, h + 1.0, ZEL);
      for (const x of [-1.7, 1.6]) K.box(U, c + x, c + x + 0.12, -0.9, 0, h - 0.8, h - 0.15, ZEL);
    }
  }
  // ===== parkovací terasa před vstupem: podnož, dlažba s hnědými pruhy, zábradlí k parku a k SZ, květináč u nároží
  if (M.budovy[1]) {
    const T = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[1].p)), 0.3), DL = '#cdc0a8', PR = '#a08570', HT = -0.05;
    K.hranol(G, T, DNO, HT, '#a9a295', { vicko: DL }); K.rimsa(G, T, HT - 0.22, 0.22, 0.08, '#c4bcac');
    const hr = K.hrany(G, T).filter((e) => e.L > 2), k = hr.reduce((a, b) => (b.n[0] > a.n[0] ? b : a));       // k = hrana k hotelu
    const U = G.sub(k.A[0], k.A[1], Math.atan2(k.B[1] - k.A[1], k.B[0] - k.A[0])), hl = Math.max(...T.map((q) => (q[0] - k.A[0]) * k.n[0] + (q[1] - k.A[1]) * k.n[1]).map((v) => -v));
    for (const f of [0.33, 0.66]) K.box(U, 0.2, k.L - 0.2, hl * f - 0.15, hl * f + 0.15, HT, HT + 0.02, PR);
    for (const f of [0.02, 0.5, 0.97]) K.box(U, k.L * f - 0.15, k.L * f + 0.15, 0.2, hl - 0.3, HT, HT + 0.025, PR);
    for (const e of hr) {
      if (e === k || e.n[1] < -0.5) continue;                       // k hotelu a do ulice volné
      const V = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0])), n = Math.max(2, Math.round(e.L / 1.6));
      for (const h of [0.45, 0.95]) K.box(V, 0.1, e.L - 0.1, 0.12, 0.18, HT + h, HT + h + 0.07, ZEL);
      for (let i = 0; i <= n; i++) { const u = 0.15 + (e.L - 0.3) * i / n; K.box(V, u - 0.05, u + 0.05, 0.1, 0.2, HT, HT + 1.02, ZEL); }
    }
  }
}
