// Moravská 188: béžový novobarokní nájemní dům. Čtyři podlaží do ulice, po stranách vikýře se sdruženými obloukovými okny
// a vlnitými frontony, uprostřed zděný štít s volutami a oválným oknem, sedlová střecha ze šedohnědých šablon s komíny.
// Podle fotek 081 a 082 (od JZ), 184 (shora od Z), ortofota a laseru (hřeben ~431 m n. m., ulice ~406,5 m n. m.).
// Rámec G: s podél ulice od čp. 187 k čp. 2113, t dovnitř bloku, h nad ulicí.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  // rámec: počátek a směr podle dvou bodů z dat, výška h = 0 na skutečné úrovni ulice (m n. m.); terén mapy je podél celé
  // Moravské o ~15,4 m výš než skutečnost (vyhlazený svah), stejný posun u všech domů drží jejich vzájemné převýšení
  const ramec = (a, b, mnm) => { const p = w(...a), q = w(...b); return K.ramec(p[0], p[1], mnm - 392.6 + 15.4, Math.atan2(q[1] - p[1], q[0] - p[0])); };
  const bod = (F, x, y) => F.st(...w(x, y));
  // střecha z profilu [podíl hloubky, h, zkrácení vlevo, zkrácení vpravo, barva úseku, je to zeď] mezi levou a pravou hranou domu
  const strecha = (F, LE, RE, prof, col, stitL, stitR) => {
    const na = (E, v) => { for (let i = 1; i < E.length; i++) if (v <= E[i][0] + 1e-9) { const [v0, a] = E[i - 1], [v1, b] = E[i], k = (v - v0) / (v1 - v0); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; } return E[E.length - 1][1]; };
    const pts = prof.map(([v, h, kl = 0, kr = 0]) => {
      const a = na(LE, v), b = na(RE, v), d = Math.hypot(b[0] - a[0], b[1] - a[1]), e = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
      return [[a[0] + e[0] * kl, a[1] + e[1] * kl, h], [b[0] - e[0] * kr, b[1] - e[1] * kr, h]];
    });
    for (let i = 1; i < pts.length; i++) K.quad(prof[i][5] ? 'X' : 'R', F, pts[i - 1][0], pts[i - 1][1], pts[i][1], pts[i][0], prof[i][4] || col);
    [stitL, stitR].forEach((sc, j) => {
      const q = pts.map((p) => p[j]), n = q.length - 1, m = [0, 1, 2].map((k) => (q[0][k] + q[n][k]) / 2);
      for (let i = 1; i <= n; i++) K.tri(sc ? 'X' : 'R', F, q[i - 1], q[i], m, sc || col);
    });
  };
  // vikýř s čelem na t (dovnitř +t): kvádr, štítová / oblouková / pultová stříška, okna v čele
  const vikyr = (F, s, t, d, sir, h0, h1, o = {}) => {
    const a = s - sir / 2, b = s + sir / 2, r = o.v ?? 0.9, z = o.zed || ZED, st = o.str || STR, p = 0.18;
    K.box(F, a, b, t, t + d, h0, h1, z, { top: st });
    const obl = o.tvar === 'oblouk', N = obl ? 6 : 2, c = (i) => { const k = i / N; return [a - p + (sir + 2 * p) * k, h1 + (obl ? Math.sin(Math.PI * k) * r : r * (1 - Math.abs(1 - 2 * k)))]; };
    if (o.tvar === 'pult') K.quad('R', F, [a - p, t - p, h1], [b + p, t - p, h1], [b + p, t + d, h1 + r], [a - p, t + d, h1 + r], st);
    else for (let i = 0; i < N; i++) {
      const [s0, k0] = c(i), [s1, k1] = c(i + 1);
      K.quad('R', F, [s0, t - p, k0], [s1, t - p, k1], [s1, t + d, k1], [s0, t + d, k0], st);
      K.tri('X', F, [s0, t - 0.02, k0], [s1, t - 0.02, k1], [s, t - 0.02, h1], o.celo || z);
    }
    const n = o.okna ?? 1, ws = o.sirka ?? Math.min(0.95, (sir - 0.5) / n - 0.15);
    K.okna(F, [a, t], [b, t], { pocet: n, pozice: Array.from({ length: n }, (_, i) => sir / 2 + (i - (n - 1) / 2) * (ws + 0.28)), sirka: ws, rady: [[h0 + (o.par ?? 0.7), h1 - (o.obl ? 0.5 : 0.2)]], oblouk: o.obl, sklo: SKLO, ram: o.ram || BILA, ramS: 0.1, parapet: false });
  };
  // okna na ostatních stěnách půdorysu (vyber = podmínka pro hranu z K.hrany)
  const steny = (F, P, vyber, rady, o = {}) => {
    for (const e of K.hrany(F, P)) {
      if (e.L < 2.2 || !vyber(e)) continue;
      const n = Math.max(1, Math.round(e.L / (o.roz || 2.8)));
      K.okna(F, e.A, e.B, { pocet: n, pozice: Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n), sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.11, parapet: false, ...o });
    }
  };
  const G = ramec([1715.22, 868.17], [1727.78, 860.81], 406.5), DNO = K.dno + K.M.g - G.z - 1, L = 14.56;
  const ZED = '#dcc4a9', BILA = '#ecdfcb', STIT = '#e6d8be', STR = '#6a6361', SKLO = '#3b4552', PLECH = '#7f8890', SOKL = '#a39a8c';
  const E = 17.6, HR = 25.0, P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: PLECH, vickoBuf: 'R' });
  const LE = [[0, [0, 0]], [1, [0, 12.1]]], RE = [[0, [L, 0]], [1, [L, 13.6]]];
  strecha(G, LE, RE, [[0, E], [0.5, HR], [1, E + 0.6]], STR, STIT, STIT);
  steny(G, P, (e) => e.n[1] > 0.5, [[1.4, 3.1], [5.3, 7.3], [9.3, 11.3], [13.2, 15.2]], { ram: null });
  for (const s of [2.0, 4.7, 7.4, 10.1, 12.7]) {                     // řada pultových vikýřů vzadu
    const H = G.sub(s, 12.3, Math.PI); vikyr(H, 0, 0.2, 4.2, 1.5, E + 0.6, E + 3.2, { tvar: 'pult', v: 0.6, zed: '#545558' });
  }
  // ===== průčelí
  const A = [0, 0], B = [L, 0], RADY = [[5.1, 7.3], [9.1, 11.3], [13.1, 15.2]], OSY = [5.6, 7.4, 9.2];
  K.pasy(G, A, B, 0.6, 4.1, 0.6, K.sv(ZED, 0.9));
  K.okna(G, A, B, { pozice: [1.9, 3.3, 5.6, 9.2, 11.4, 12.8], pocet: 6, sirka: 1.0, rady: [[1.3, 3.3]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
  K.dvere(G, A, B, 7.4, 1.4, 3.1, { oblouk: 'seg', barva: '#4a3426', ram: BILA, ramS: 0.2 });
  for (const u of [2.5, 12.1]) K.okna(G, A, B, { pozice: [u - 0.65, u + 0.65], pocet: 2, sirka: 1.05, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.13, pricle: '#f2efe8' });
  K.okna(G, A, B, { pozice: OSY, pocet: 3, sirka: 1.05, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.15, pricle: '#f2efe8' });
  for (const [u, q] of [[2.5, 1.5], [5.6, 0.85], [7.4, 0.85], [9.2, 0.85], [12.1, 1.5]]) {  // zvlněné frontony nad okny
    for (const h of [7.6, 11.6]) K.profil(G, [u - q, 0], [u + q, 0], [[0, h], [2 * q, h], [2 * q, h + 0.15], [1.5 * q, h + 0.35], [q, h + 0.75], [0.5 * q, h + 0.35], [0, h + 0.15]], 0.18, BILA);
    K.box(G, u - 0.25, u + 0.25, -0.16, 0, 15.4, 16.2, BILA);
  }
  for (const [h, v, k] of [[4.1, 0.35, 0.22], [8.5, 0.15, 0.1], [12.4, 0.15, 0.1]]) K.box(G, 0, L, -k, 0, h, h + v, BILA);
  K.pilastry(G, A, B, [0.3, 4.35, 10.45, L - 0.3], 0.5, 0.14, 4.4, E - 0.9, BILA);
  K.box(G, 0, L, -0.35, 0, E - 0.9, E - 0.45, BILA); K.box(G, 0, L, -0.65, 0, E - 0.45, E, K.sv(BILA, 0.96), { top: PLECH });
  for (let u = 0.5; u < L; u += 0.75) K.box(G, u - 0.1, u + 0.1, -0.55, 0, E - 0.75, E - 0.45, BILA);   // konzolky
  // postranní vikýře se dvěma obloukovými okny
  for (const s of [2.5, 12.1]) {
    vikyr(G, s, 0.25, 3.4, 2.9, E, E + 2.9, { okna: 2, obl: 'pul', sirka: 0.85, par: 0.5, v: 0.9, ram: BILA, tvar: 'oblouk', str: PLECH });
    K.pilastry(G, [s - 1.45, 0.25], [s + 1.45, 0.25], [0.15, 1.45, 2.75], 0.26, 0.12, E + 0.2, E + 2.5, BILA);
    K.box(G, s - 1.65, s + 1.65, 0.0, 0.5, E + 2.75, E + 3.0, BILA);
    K.profil(G, [s - 1.1, 0.25], [s + 1.1, 0.25], [[0, E + 3], [2.2, E + 3], [1.8, E + 3.4], [1.1, E + 4.0], [0.4, E + 3.4]], 0.2, ZED);
    K.valec(G, s, 0.5, 0.13, E + 3.9, E + 4.5, 6, PLECH); K.koule(G, s, 0.5, E + 4.4, 0.18, PLECH);
  }
  // střední štít s volutami, slepou nikou a nástavcem s oválným oknem
  const c = 7.4, q = 2.75;
  K.box(G, c - q, c + q, -0.1, 3.0, E, E + 3.5, ZED, { top: PLECH });
  K.sedlo(G, c - q, c + q, 0.8, 6.0, E + 3.4, 1.7, STR, { osa: 't', presah: 0.05, stit: ZED });
  for (const m of [-1, 1]) {
    const vo = [[0, E], [1.3, E], [1.25, E + 0.7], [0.7, E + 1.0], [0.45, E + 1.7], [0.3, E + 2.6], [0, E + 2.8]];
    if (m > 0) K.profil(G, [c + q, 0.3], [c + q + 1.3, 0.3], vo, 0.35, BILA);
    else K.profil(G, [c - q - 1.3, 0.3], [c - q, 0.3], vo.map(([u, h]) => [1.3 - u, h]).reverse(), 0.35, BILA);
  }
  K.okna(G, [c - q, -0.1], [c + q, -0.1], { pozice: [1.15, 2 * q - 1.15], pocet: 2, sirka: 0.95, rady: [[E + 0.5, E + 2.3]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.14, pricle: '#f2efe8' });
  K.okna(G, [c - q, -0.1], [c + q, -0.1], { pozice: [q], pocet: 1, sirka: 0.95, rady: [[E + 0.5, E + 2.3]], oblouk: 'pul', sklo: K.sv(ZED, 0.9), ram: BILA, ramS: 0.14, parapet: false, sviti: 0 });
  K.pilastry(G, [c - q, -0.1], [c + q, -0.1], [0.2, 1.95, 2 * q - 1.95, 2 * q - 0.2], 0.3, 0.12, E + 0.1, E + 3.1, BILA);
  K.box(G, c - q - 0.2, c + q + 0.2, -0.4, 0.3, E + 3.1, E + 3.5, BILA);
  K.box(G, c - q, c + q, -0.15, 0.3, E + 3.5, E + 4.1, ZED);
  K.profil(G, [c - 2, 0.2], [c + 2, 0.2], [[0, E + 4.1], [4, E + 4.1], [3.3, E + 4.5], [3.0, E + 5.3], [3.0, E + 6.5], [2.5, E + 7.0], [2, E + 7.2], [1.5, E + 7.0], [1.0, E + 6.5], [1.0, E + 5.3], [0.7, E + 4.5]], 0.45, ZED);
  K.lem(G, [c - 2, 0.2], [c + 2, 0.2], [[0.9, E + 6.5], [1.5, E + 7.0], [2, E + 7.2], [2.5, E + 7.0], [3.1, E + 6.5]], BILA, 0.16, 0.7, -0.1);
  { const N = 10, ov = (r, k) => Array.from({ length: N }, (_, i) => { const a = i / N * Math.PI * 2; return [2 + Math.cos(a) * 0.5 * r, E + 5.7 + Math.sin(a) * 0.65 * r]; });
    K.profil(G, [c - 2, 0.2], [c + 2, 0.2], ov(1.4), 0.08, BILA, { od: 0.45 }); K.profil(G, [c - 2, 0.2], [c + 2, 0.2], ov(1), 0.05, SKLO, { od: 0.52 }); }
  K.valec(G, c, 0, 0.14, E + 7.2, E + 7.9, 6, PLECH);
  // komíny podél hřebene a na štítech, světlejší vyměněné šablony
  for (const [s, v, b] of [[0.4, 6.0, 0.8], [3.9, 6.9, 0.9], [6.3, 6.9, 1.5], [9.0, 6.9, 0.7], [11.5, 7.0, 0.8], [L - 0.5, 4.6, 0.9]]) K.box(G, s - b / 2, s + b / 2, v - 0.35, v + 0.35, HR - 2.6, HR + 1.1, STIT, { top: '#8b8378' });
  const naStrese = (s, t) => E + (HR - E) * t / (6.05 + 0.75 * s / L) + 0.05;
  for (const [s, t] of [[3.4, 4.6], [4.1, 4.9], [4.6, 3.9], [10.3, 5.2], [10.9, 4.8], [9.9, 4.1], [1.3, 5.3]]) K.quad('R', G, [s, t, naStrese(s, t)], [s + 0.9, t, naStrese(s + 0.9, t)], [s + 0.9, t + 0.5, naStrese(s + 0.9, t + 0.5)], [s, t + 0.5, naStrese(s, t + 0.5)], '#858d96');
}
