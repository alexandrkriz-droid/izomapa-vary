// Sadová 899, hotel Lauretta, samostatný dům s lomeným půdorysem ve svahu nad náměstíčkem. Okrová fasáda s krémovou nárožní bosáží,
// kamenné předsazené přízemí s terasou, 3 patra s balkony, strmá cihlově červená mansarda se dvěma řadami vikýřů, uprostřed
// severního průčelí krémový štít s jehlancem, vršek plochý z modrošedého plechu s komolou věžičkou z červených tašek na východě.
// Podle fotek 040 (průčelí), 060 (východní bok a střecha), ortofota a laseru; jižní a západní strana je odhad ve stejném stylu.
export default function (M, K) {
  // ---------- souřadnice a rámec: h = absolutní výška mapy (rámec má z = 0), s podél průčelí A -> B (vnějšek vpravo), t dovnitř ----------
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ramec = (a, b) => K.ramec(a[0] - OX, a[1] - OY, 0, Math.atan2(b[1] - a[1], b[0] - a[0]));
  const DNO = M.b - 1.5, SKLO = '#3b4552', SKLO2 = '#2c343e', BILA = '#f1ece1', ZAB = '#3a3d40', CIHLA = '#9a5a44';
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const naHrane = (G, A, B) => G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));
  // vodorovný pás (římsa, kordon) po hraně A -> B
  const pas = (G, A, B, h, v, p, col, ext = 0) => K.box(naHrane(G, A, B), -ext, delka(A, B) + ext, -p, 0.02, h, h + v, col);
  // okna, která nejsou pod terénem mapy
  const okna = (G, A, B, poz, rady, o = {}) => {
    const H = naHrane(G, A, B);
    for (const r of rady) { const p = poz.filter((u) => K.vyskaF(H, u, -0.6) < r[0] + 0.15); if (p.length) K.okna(G, A, B, { pozice: p, pocet: p.length, sirka: 1.05, sklo: SKLO, ram: BILA, ramS: 0.13, parapet: true, ...o, rady: [r] }); }
  };
  const osy = (L, n, okr = 1.3) => Array.from({ length: n }, (_, i) => (n > 1 ? okr + i * (L - 2 * okr) / (n - 1) : L / 2));
  // balkon s kovovým zábradlím na hraně A -> B
  const balkon = (G, A, B, u0, u1, h, hl = 0.95, o = {}) => {
    const H = naHrane(G, A, B), z = o.zab || ZAB;
    K.box(H, u0, u1, -hl, 0, h - 0.2, h, o.deska || BILA, { dno: true });
    for (const u of [u0 + 0.35, u1 - 0.35]) K.box(H, u - 0.12, u + 0.12, -hl * 0.65, 0, h - 0.6, h - 0.2, o.deska || BILA);
    K.box(H, u0, u1, -hl, -hl + 0.06, h + 0.92, h + 1.0, z);
    for (const u of [u0, u1 - 0.06]) K.box(H, u, u + 0.06, -hl, 0, h + 0.92, h + 1.0, z);
    const n = Math.max(2, Math.round((u1 - u0) / 0.55));
    for (let i = 0; i <= n; i++) { const u = u0 + (u1 - u0 - 0.05) * i / n; K.box(H, u, u + 0.05, -hl, -hl + 0.05, h, h + 0.92, z); }
    for (const u of [u0, u1 - 0.05]) for (const k of [0.33, 0.66]) K.box(H, u, u + 0.05, -hl * k - 0.025, -hl * k + 0.025, h, h + 0.92, z);
  };
  // nadokenní římsa: 'troj' | 'seg' | rovná
  const fronton = (G, A, B, u, h, w, tvar) => {
    const p = tvar === 'troj' ? [[0, h], [w, h], [w / 2, h + 0.5]] : tvar === 'seg' ? [[0, h], [w, h], [w * 0.8, h + 0.3], [w / 2, h + 0.42], [w * 0.2, h + 0.3]] : [[0, h], [w, h], [w, h + 0.17], [0, h + 0.17]];
    const H = naHrane(G, A, B); K.profil(H, [u - w / 2, 0], [u + w / 2, 0], p, 0.2, BILA, { od: 0 });
  };
  // vikýř s čelem k ulici (−t): 'sedlo' | 'pult' | 'seg'
  const vik = (G, s, w, t0, h, v, o = {}) => {
    const d = o.d ?? 3, a = s - w / 2, b = s + w / 2, z = o.zed || BILA, r = o.col || '#5b5f63', n = o.n || 1;
    K.box(G, a, b, t0, t0 + d, h, h + v, z);
    K.okna(G, [a, t0], [b, t0], { pozice: osy(w, n, w / (n + 1)), pocet: n, sirka: Math.min(1.0, w / n * 0.55), rady: [[h + 0.35, h + v - 0.25]], sklo: SKLO, ram: o.ram === undefined ? BILA : o.ram, ramS: 0.09, parapet: false });
    if (o.tvar === 'pult') K.quad('R', G, [a - 0.12, t0 - 0.25, h + v], [b + 0.12, t0 - 0.25, h + v], [b + 0.12, t0 + d, h + v + (o.sv ?? 0.4)], [a - 0.12, t0 + d, h + v + (o.sv ?? 0.4)], r);
    else if (o.tvar === 'seg') { const N = 6, q = (i) => [s - (w / 2 + 0.12) * Math.cos(Math.PI * i / N), h + v + Math.sin(Math.PI * i / N) * (o.sv ?? w * 0.35)]; for (let i = 0; i < N; i++) { const [u, x] = q(i), [u1, x1] = q(i + 1); K.quad('R', G, [u, t0 - 0.2, x], [u1, t0 - 0.2, x1], [u1, t0 + d, x1], [u, t0 + d, x], r); K.tri('X', G, [s, t0, h + v], [u1, t0, x1], [u, t0, x], z); } }
    else { const x = o.sv ?? w * 0.35; K.quad('R', G, [a - 0.15, t0 - 0.25, h + v], [s, t0 - 0.25, h + v + x], [s, t0 + d, h + v + x], [a - 0.15, t0 + d, h + v], r); K.quad('R', G, [s, t0 - 0.25, h + v + x], [b + 0.15, t0 - 0.25, h + v], [b + 0.15, t0 + d, h + v], [s, t0 + d, h + v + x], r); K.tri('X', G, [a, t0, h + v], [b, t0, h + v], [s, t0, h + v + x], z); }
  };

  // ===== dům
  const G = ramec([1129.83, 1241.35], [1117.0, 1236.73]), E = 34.7, TOP = 40.0, F = [21.9, 26.2, 30.4];
  const P = [[0, 0], [13.6, 0], [17.9, 0.4], [22.7, 8.7], [14.4, 12.4], [13.7, 11.2], [12.2, 12.4], [9.8, 11.5], [7.4, 11.6], [5.2, 13.4], [4.3, 13.0], [2.6, 15.4], [-6.4, 9.6]];
  const S = [[0, 0], [13.6, 0], [17.9, 0.4], [22.7, 8.7], [14.4, 12.4], [13.6, 11.4], [5.2, 13.2], [2.6, 15.4], [-6.4, 9.6]], I = K.odsad(S, -1.45);
  const OKR = '#e3b878', KRE = '#efe4c8', TAS = '#a94a35', PLE = '#8f9ba6', KAM = '#a89f8d';
  K.hranol(G, P, DNO, E, OKR, { vicko: '#7f8992', vickoBuf: 'R' });
  // mansarda, šedé lemy nároží, plochý vršek
  const aw = [1, G.P(0, 0, TOP)[1], G.P(0, 0, E)[1], 0];
  S.forEach((p, i) => {
    const j = (i + 1) % S.length, a = I[i], b = I[j];
    K.quad('R', G, [...p, E + 0.1], [...S[j], E + 0.1], [...b, TOP], [...a, TOP], TAS, aw);
    K.tram(G, [...p, E + 0.15], [...a, TOP + 0.05], 0.3, 0.2, PLE);
    pas(G, p, S[j], E - 0.1, 0.45, 0.12, PLE);
  });
  K.deska(G, I, TOP, PLE, { buf: 'R' }); K.rimsa(G, I, TOP - 0.1, 0.25, 0.22, '#7d8993');
  P.forEach((p, i) => { const q = P[(i + 1) % P.length]; pas(G, p, q, E - 0.55, 0.45, 0.45, KRE); for (const f of F.slice(1)) pas(G, p, q, f - 0.3, 0.22, 0.1, KRE); });
  // strany: [A, B, osy, balkony [[u0, u1, patro]…]]
  const strany = [
    [P[0], P[1], [1.4, 5.0, 6.8, 8.6, 12.2], [[0.5, 2.3, 1], [0.5, 2.3, 2], [4.0, 9.6, 1], [4.0, 9.6, 2], [11.3, 13.1, 1], [11.3, 13.1, 2]]],
    [P[1], P[2], [1.2, 3.1], [[0.3, 4.0, 1], [0.3, 4.0, 2]]],
    [P[2], P[3], [1.8, 4.8, 7.8], [[3.7, 5.9, 1], [3.7, 5.9, 2]]],
    [P[3], P[4], [1.5, 3.7, 5.9, 7.9], []],
    [P[6], P[7], [1.3], []], [P[7], P[8], [1.2], []], [P[8], P[9], [1.4], []],
    [P[11], P[12], [1.6, 4.1, 6.6, 9.1], [[3.0, 7.7, 1]]],
    [P[12], P[0], [2.2, 5.75, 9.3], [[1.2, 6.8, 1], [1.2, 6.8, 2]]],
  ];
  for (const [A, B, O, bal] of strany) {
    const L = delka(A, B), H = naHrane(G, A, B);
    okna(G, A, B, O, F.map((f) => [f + 0.8, f + 3.0]), { sirka: 1.1, ramS: 0.16, pricle: BILA, ram: KRE });
    for (const u of O) fronton(G, A, B, u, F[1] + 3.2, 1.6, 'rov');
    if (L > 4) for (const u of [0.35, L - 0.35]) for (let h = 21.4; h < E - 0.8; h += 1.2) K.box(H, u - (h % 2.4 < 1.2 ? 0.42 : 0.28), u + (h % 2.4 < 1.2 ? 0.42 : 0.28), -0.09, 0, h, h + 0.95, KRE);
    for (const [u0, u1, k] of bal) balkon(G, A, B, u0, u1, F[k] + 0.02, 1.05, { deska: '#cdb792' });
  }
  // vikýře: velké krémové s frontonem, nad nimi malé
  const vikyre = [[S[0], S[1], [1.6, 12.0]], [S[1], S[2], [2.15]], [S[2], S[3], [2.0, 4.8, 7.6]], [S[3], S[4], [2.1, 4.6, 7.0]], [S[5], S[6], [1.8, 4.3, 6.8]], [S[7], S[8], [2.2, 5.3, 8.4]], [S[8], S[0], [2.2, 5.75, 9.3]]];
  for (const [A, B, O] of vikyre) {
    const H = naHrane(G, A, B);
    for (const u of O) { vik(H, u, 1.6, 0.05, E + 0.3, 2.3, { zed: KRE, col: PLE, d: 1.2, sv: 0.6 }); vik(H, u, 1.05, 0.85, E + 3.55, 1.05, { zed: '#dfe0dc', col: PLE, tvar: 'pult', d: 0.75, sv: 0.12 }); }
  }
  for (const u of [1.6, 12.0]) balkon(G, S[0], S[1], u - 1.0, u + 1.0, E + 0.15, 0.95, { deska: '#cdb792' });
  balkon(G, S[8], S[0], 1.1, 6.9, E + 0.15, 0.95, { deska: '#cdb792' });
  // střední štít severního průčelí
  K.box(G, 4.0, 9.6, -0.05, 1.6, E, E + 3.4, KRE);
  K.okna(G, [4.0, -0.05], [9.6, -0.05], { pozice: [1.1, 2.8, 4.5], pocet: 3, sirka: 1.1, rady: [[E + 0.4, E + 2.7]], sklo: SKLO, ram: OKR, ramS: 0.14, parapet: false });
  K.profil(G, [4.0, 0.4], [9.6, 0.4], [[0.2, E + 3.4], [5.4, E + 3.4], [4.6, E + 3.8], [4.1, E + 4.8], [3.5, E + 5.1], [3.4, E + 6.2], [2.2, E + 6.2], [2.1, E + 5.1], [1.5, E + 4.8], [1.0, E + 3.8]], 0.5, KRE, { od: 0 });
  K.jehlan(G, 6.8, 0.15, 0.85, 0, E + 6.2, E + 7.5, 4, KRE, { buf: 'X' });
  pas(G, [4.0, -0.05], [9.6, -0.05], E + 3.2, 0.25, 0.2, BILA); balkon(G, [4.0, -0.05], [9.6, -0.05], 0, 5.6, E + 0.12, 0.95, { deska: '#cdb792' });
  // kamenné přízemí s terasou před průčelím
  K.box(G, -3.5, 16.8, -3.0, 0.4, DNO, 21.6, KAM, { top: '#b8b1a2' });
  K.okna(G, [-3.5, -3.0], [16.8, -3.0], { pocet: 6, okraj: 2.4, sirka: 1.7, rady: [[19.3, 20.8]], sklo: SKLO, ram: BILA, ramS: 0.14, parapet: false });
  K.balustrada(G, [-3.5, -2.9], [16.8, -2.9], 21.6, 1.0, ZAB, { krok: 1.3, sokl: false });
  // komolá věžička a komínky na plochém vršku
  const [vs, vt] = G.st(1130.2 - OX, 1232.6 - OY), n = 6, RT = [1, G.P(0, 0, 43.6)[1], G.P(0, 0, 40)[1], 0];
  K.jehlan(G, vs, vt, 3.3, 2.5, TOP, 43.4, n, TAS, { rot: 0.2, aw: RT }); K.valec(G, vs, vt, 2.7, 43.4, 43.6, n, PLE, { rot: 0.2 }); K.jehlan(G, vs, vt, 2.65, 0, 43.6, 44.0, n, '#a9b4bd', { rot: 0.2 });
  K.valec(G, vs, vt, 0.06, 43.9, 46.4, 5, '#6d7276');
  for (const [s, t] of [[13.4, 6.3], [14.1, 6.6], [7.6, 2.8], [7.4, 4.6], [12.2, 9.6]]) K.box(G, s - 0.25, s + 0.25, t - 0.25, t + 0.25, TOP, TOP + 0.95, '#a5452f', { top: '#4f4d4b' });
  for (let s = 0; s < 19; s += 1.1) { const t1 = s < 2 ? 10 : s < 14 ? 9.4 : 7.6; K.box(G, s, s + 0.06, s > 16 ? 2.4 : 1.9, Math.min(t1, 9.4), TOP, TOP + 0.07, '#7f8b96'); }
}
