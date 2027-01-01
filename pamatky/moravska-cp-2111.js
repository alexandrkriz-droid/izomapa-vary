// Moravská 2111: velký novodobý hotelový dům. Žlutá uliční fasáda s polygonálními arkýři, oranžová západní stěna nad štítem
// čp. 180, lomená šedá plechová střecha se světlíky a štítovými vikýři; východní díl je mladší přístavba v proluce. Vzadu
// nižší pás střechy a světlá terasa s posezením. Podle fotky 184 (shora od Z, ještě bez východního dílu), ortofota a laseru
// (střecha ~425 m n. m., ulice ~400,5 m n. m.). Členění východního dílu a parteru je odhad.
// Rámec G: s podél ulice od čp. 180 k čp. 185, t dovnitř bloku, h nad ulicí.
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
  const G = ramec([1670.5, 893.12], [1695.51, 880.08], 400.5), DNO = K.dno + K.M.g - G.z - 1, g = (x, y) => bod(G, x, y);
  const ZED = '#e5d09a', ORAN = '#d9a55f', BILA = '#f0ead9', STR = '#8b939b', STR2 = '#79828b', PLECH = '#a3abb2', SKLO = '#3b4552', SOKL = '#a19b90', TER = '#ddd6c8';
  const E = 17.6, EM = 22.4, HR = 24.8, EZ = 23.0;
  const A = [0, 0], S0 = g(1681.23, 888.19), B = g(1695.51, 880.08), S1 = g(1688.1, 904.2), Z1 = g(1703.58, 895.53), Z0 = g(1671.71, 911.47);
  const zap = [[0, A], [0.38, g(1673.88, 900.3)], [0.5, g(1672.4, 902.14)], [0.72, g(1671.48, 906.4)], [1, Z0]];
  const P1 = [A, S0, S1, g(1687.68, 903.49), Z0, g(1671.19, 910.39), g(1671.48, 906.4), g(1672.4, 902.14), g(1673.88, 900.3)], P2 = [S0, B, Z1, S1];
  const cely = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.2);
  K.hranol(G, cely, DNO, 0.5, SOKL, { vicko: false });
  for (const P of [P1, P2]) K.hranol(G, P, 0.5, E, P === P1 ? ORAN : ZED, { vicko: STR, vickoBuf: 'R' });
  const prof = [[0, E], [0.09, EM], [0.48, HR, 0, 0, STR], [1, EZ, 0, 0, STR2], [1, E, 0, 0, ZED, 1]];
  strecha(G, zap, [[0, S0], [1, S1]], prof, '#7d858d', ORAN, ZED);
  strecha(G, [[0, S0], [1, S1]], [[0, B], [1, Z1]], prof, '#7d858d', ZED, ZED);
  // ===== zadní nižší pás a terasa
  const T0 = g(1686.6, 915.4), T1 = g(1708.3, 905.1), N1 = g(1711.08, 910.73), N0 = g(1689.66, 921.47), V0 = g(1683.52, 909.28);
  const pas = [S1, Z1, g(1706.2, 900.8), g(1685.0, 911.9), V0, g(1685.22, 908.45), g(1684.51, 907.02), g(1688.46, 905.06)], ter = [g(1685.0, 911.9), g(1706.2, 900.8), N1, N0];
  K.hranol(G, pas, 0.5, 14.6, ZED, { vicko: STR2, vickoBuf: 'R' });
  K.hranol(G, ter, 0.5, 17.2, ZED, { vicko: TER });
  for (const e of K.hrany(G, ter)) { K.profil(G, e.A, e.B, [[0, 17.2], [e.L, 17.2], [e.L, 18.1], [0, 18.1]], 0.2, BILA, { od: -0.2 }); }
  { const F = G.sub(ter[0][0], ter[0][1], Math.atan2(ter[1][1] - ter[0][1], ter[1][0] - ter[0][0]));   // nábytek, truhlíky a stan
    for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) { const s = 3 + i * 2.8, t = 1.8 + j * 2.7; if (i > 4 && j === 0) continue; K.box(F, s - 0.45, s + 0.45, t - 0.45, t + 0.45, 17.2, 17.9, (i + j) % 3 ? '#8a7460' : '#5f7a4a'); }
    K.jehlan(F, 20.4, 2.2, 2.3, 0.1, 19.4, 20.6, 4, '#f2f0ea', { buf: 'X' }); for (const [a, b] of [[18.9, 0.7], [21.9, 0.7], [21.9, 3.7], [18.9, 3.7]]) K.box(F, a - 0.06, a + 0.06, b - 0.06, b + 0.06, 17.2, 19.4, BILA); }
  for (const Q of [ter, pas]) steny(G, Q, (e) => e.sv !== 'JZ' && e.sv !== 'J' && e.L > 4, [[4.6, 6.4], [8.0, 9.8], [11.4, 13.2]], { roz: 3.2, ram: BILA });
  // ===== průčelí (dva díly s nepatrným lomem)
  const RADY = [[5.3, 7.2], [8.6, 10.5], [11.9, 13.8], [15.0, 16.7]];
  const ok = { sklo: SKLO, ram: BILA, ramS: 0.14, parapet: false, pricle: '#f4f1e8' };
  const dil = (a, b, ark, dv) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), F = G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0])), O = [0, 0], X = [L, 0];
    K.box(F, 0, L, -0.06, 0.2, 0.5, E, ZED);
    K.box(F, 0, L, -0.14, 0, 0.5, 4.1, '#d9c8a4');
    const osy = []; for (let u = 1.1; u < L - 0.7; u += 1.75) if (!ark.some((q) => Math.abs(q - u) < 2.1)) osy.push(u);
    K.okna(F, O, X, { pocet: osy.length, pozice: osy, sirka: 1.0, rady: RADY, od: 0.09, ...ok });
    const vyl = []; for (let u = 1.7; u < L - 1; u += 3.1) if (Math.abs(u - dv) > 1.6) vyl.push(u);
    K.okna(F, O, X, { pocet: vyl.length, pozice: vyl, sirka: 2.0, rady: [[0.9, 3.4]], sklo: '#2c343e', ram: BILA, ramS: 0.13, parapet: false, sviti: 0.8, od: 0.17 });
    K.dvere(F, O, X, dv, 1.8, 3.2, { barva: '#3a3f46', ram: BILA, ramS: 0.2, od: 0.17 });
    for (const [h, v, k] of [[4.1, 0.35, 0.3], [14.3, 0.2, 0.15], [E - 0.65, 0.3, 0.3], [E - 0.35, 0.35, 0.6]]) K.box(F, 0, L, -k, 0, h, h + v, BILA);
    for (const u of ark) {                                          // arkýř přes čtyři patra se štítovým vikýřem
      const Q = [[u - 1.9, 0], [u - 1.1, -1.1], [u + 1.1, -1.1], [u + 1.9, 0]];
      K.hranol(F, Q, 4.5, E - 0.1, BILA, { vicko: PLECH });
      for (let i = 0; i < 3; i++) { const l = Math.hypot(Q[i + 1][0] - Q[i][0], Q[i + 1][1] - Q[i][1]); K.okna(F, Q[i], Q[i + 1], { pocet: i === 1 ? 2 : 1, pozice: i === 1 ? [0.6, 1.6] : [l / 2], sirka: i === 1 ? 0.8 : 0.65, rady: RADY, ...ok, ram: null }); }
      for (const h of [7.75, 11.05, 14.35]) for (let i = 0; i < 3; i++) { const l = Math.hypot(Q[i + 1][0] - Q[i][0], Q[i + 1][1] - Q[i][1]); K.profil(F, Q[i], Q[i + 1], [[0.15, h], [l - 0.15, h], [l - 0.15, h + 0.5], [0.15, h + 0.5]], 0.05, ZED); }
      vikyr(F, u, -0.3, 4.4, 3.3, E, E + 3.3, { okna: 2, sirka: 0.95, par: 0.5, v: 1.5, zed: ZED, str: STR, tvar: 'troj' });
    }
    for (const u of osy) if (!ark.some((q) => Math.abs(q - u) < 2.6)) K.box(F, u - 0.5, u + 0.5, 0.3, 1.6, E + 1.0, E + 3.0, '#5c646c'), K.okna(F, [u - 0.5, 0.3], [u + 0.5, 0.3], { pocet: 1, pozice: [0.5], sirka: 0.75, rady: [[E + 1.2, E + 2.8]], ...ok, ramS: 0.08 });
  };
  dil(A, S0, [3.2, 9.3], 6.2); dil(S0, B, [6.2, 13.2], 9.6);
  // oranžová západní stěna nad čp. 180 (okna nahoře a vzadu)
  for (const e of K.hrany(G, P1)) if (e.n[0] < -0.5 && e.L > 2) K.okna(G, e.A, e.B, { pocet: Math.max(1, Math.round(e.L / 2.2)), sirka: 1.0, okraj: 0.6, rady: [[15.0, 16.8], [19.0, 20.6]], ...ok });
  // světlíky, nástavba výtahu a odvětrání na střeše
  const list = (s, t, a, b, h, col) => K.box(G, s - a, s + a, t - b, t + b, h - 0.5, h, col);
  for (const [s, t, h] of [[4, 6.2, 24.05], [9.2, 7.2, 24.3], [15.5, 6.8, 24.3], [19.5, 5.8, 24.1], [23.6, 5.4, 24.1], [13.0, 12.5, 24.6], [18.5, 12.8, 24.4], [6.5, 13.5, 24.5]]) { list(s, t, 0.65, 0.5, h, '#e3e6e6'); list(s, t, 0.5, 0.36, h + 0.05, '#8ea3b0'); }
  for (const [s, t] of [[7.5, 10.5], [21.5, 10.0]]) K.box(G, s - 0.8, s + 0.8, t - 0.5, t + 0.5, 23.5, 25.7, PLECH);
  K.tram(G, [S0[0] + 0.05, S0[1] + 1.5, 22.6], [S0[0] + (S1[0] - S0[0]) * 0.48, S0[1] + (S1[1] - S0[1]) * 0.48, HR + 0.1], 0.35, 0.25, PLECH);
}
