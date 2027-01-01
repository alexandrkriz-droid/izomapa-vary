// Moravská 203: samostatný nájemní dům na jižní straně ulice. Západní stěna je holá, nahoře šedá, dole žlutavá s opadanou
// omítkou; k ulici a k východu strmá tmavá mansarda s malými vikýři, k jihu mírná světlá plechová střecha se střešními okny.
// Podle fotek 081, 082 (západní stěna), 184 (shora od Z), 083 (jižní strana), ortofota a laseru (hřeben ~432,7 m n. m.,
// ulice ~409,5 m n. m.). Uliční fasáda je odhad podle sousedů.
// Rámec G: s podél ulice od východního rohu k Z, t od ulice do svahu (k J), h nad ulicí.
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
  const G = ramec([1738.87, 846.1], [1723.96, 852.17], 409.5), DNO = K.dno + K.M.g - G.z - 1.5, L = 16.1, g = (x, y) => bod(G, x, y);
  const ZED = '#cfc4ae', BILA = '#e8dfcd', SEDA = '#bdbab2', ZLUTA = '#d0bb8f', JIH = '#d3d5d0', STR = '#4f535a', PLECH = '#c3c8ca', SKLO = '#3b4552', SOKL = '#9d968a';
  const E = 18.2, EM = 21.2, HR = 23.1, EJ = 21.0, P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  const zp = g(1738.42, 835.64), zl = g(1719.56, 842.0);
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, JIH, { vicko: PLECH, vickoBuf: 'R' });
  const LE = [[0, [0, 0]], [1, zp]], RE = [[0, [L, 0]], [1, zl]];
  strecha(G, LE, RE, [[0, E], [0.13, EM, 1.3], [0.47, HR, 4.4], [1, EJ, 1.3, 0, PLECH], [1, E, 0, 0, JIH, 1]], STR, null, SEDA);
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.2) continue;
    if (e.n[1] < -0.9) {                                             // uliční průčelí
      const OSY = [1.5, 4.1, 6.7, 9.4, 12.0, 14.6], o = { pocet: 6, pozice: OSY, sirka: 1.05, sklo: SKLO, ram: BILA, ramS: 0.15, pricle: '#f2efe8', od: 0.1 };
      K.box(G, 0, L, -0.06, 0.2, 0.5, E, ZED);
      K.okna(G, e.A, e.B, { ...o, rady: [[1.3, 3.1], [5.0, 7.0], [8.6, 10.6], [12.1, 14.0], [15.4, 16.9]] });
      for (const [h, v, k] of [[4.0, 0.3, 0.2], [11.3, 0.15, 0.14], [E - 0.7, 0.3, 0.3], [E - 0.4, 0.4, 0.6]]) K.box(G, 0, L, -k, 0, h, h + v, BILA);
      for (const s of OSY.slice(0, 5)) vikyr(G, s + 0.9, 0.25, 2.4, 1.3, E + 0.3, E + 2.2, { v: 0.45, tvar: 'oblouk', par: 0.3, sirka: 0.8, str: '#8b9298' });
    } else if (e.n[0] > 0.8) {                                       // holá západní stěna se skvrnami omítky
      const pl = (u0, u1, h0, h1, c, od) => K.profil(G, e.A, e.B, [[u0, h0], [u1, h0], [u1, h1], [u0, h1]], 0.03, c, { od });
      pl(0, e.L, 0.5, E, SEDA, 0);
      K.profil(G, e.A, e.B, [[0.1, 0.5], [e.L - 1.3, 0.5], [e.L - 1.3, 13.4], [e.L - 2.6, 14.3], [e.L - 4.4, 13.7], [e.L - 6.0, 14.6], [2.2, 13.8], [0.1, 14.2]], 0.03, ZLUTA, { od: 0.03 });
      pl(3.4, 6.4, 13.2, 16.4, K.sv(SEDA, 0.93), 0.05); pl(1.4, 2.9, 11.8, 12.7, K.sv(SEDA, 1.08), 0.07);
      pl(e.L - 0.25, e.L - 0.05, 0.5, E, '#77736c', 0.05);
    } else {
      const v = e.n[0] < -0.8, n = Math.max(1, Math.round(e.L / 2.7));
      K.okna(G, e.A, e.B, { pocet: n, pozice: Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n), sirka: 1.05, rady: v ? [[1.3, 3.1], [5.0, 7.0], [8.6, 10.6], [12.1, 14.0], [15.4, 16.9]] : [[1.3, 3.1], [5.0, 7.0], [8.6, 10.6], [12.1, 14.0], [15.6, 17.4], [18.9, 20.3]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: '#f2efe8' });
    }
  }
  { const F = G.sub(zp[0], zp[1], Math.atan2(-zp[1], -zp[0]));        // vikýře východní mansardy
    for (const s of [2.2, 4.9, 7.6]) vikyr(F, s, 0.25, 2.2, 1.3, E + 0.3, E + 2.2, { v: 0.45, tvar: 'oblouk', par: 0.3, sirka: 0.8, str: '#8b9298' }); }
  K.rimsa(G, P, E - 0.2, 0.2, 0.15, BILA);
  // tmavá linka štítu a okap plechové střechy
  const hr = [[RE[0][1], E], [[L + (zl[0] - L) * 0.13, zl[1] * 0.13], EM], [[L + (zl[0] - L) * 0.47, zl[1] * 0.47], HR], [zl, EJ]];
  for (let i = 1; i < 4; i++) K.tram(G, [hr[i - 1][0][0] + 0.05, hr[i - 1][0][1], hr[i - 1][1] + 0.05], [hr[i][0][0] + 0.05, hr[i][0][1], hr[i][1] + 0.05], 0.3, 0.22, '#55514e');
  // střešní okna a komíny
  const zn = (v) => HR - (HR - EJ) * (v - 0.47) / 0.53, D = zl[1];
  for (const [s, v] of [[12.6, 0.62], [13.7, 0.62], [5.2, 0.62]]) K.quad('X', G, [s, D * v, zn(v) + 0.1], [s + 0.9, D * v, zn(v) + 0.1], [s + 0.9, D * (v + 0.12), zn(v + 0.12) + 0.1], [s, D * (v + 0.12), zn(v + 0.12) + 0.1], '#5f7485');
  for (const s of [5.5, 9.8]) K.box(G, s - 0.6, s + 0.6, D * 0.5 - 0.35, D * 0.5 + 0.35, HR - 1, HR + 1.1, '#a8644e', { top: '#77706a' });
}
