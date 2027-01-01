// Moravská 202: první dům řady na jižní straně ulice. Velmi světlá (skoro bílá) plechová stanová střecha, k ulici strmý
// tmavší pás se třemi vikýři, holý bílý západní štít. Podle ortofota, fotek 184 (světlá střecha za čp. 203) a 083 a laseru
// (vršek ~433,2 m n. m., ulice ~411,5 m n. m.). Jižní a uliční fasáda jsou odhad podle sousedů.
// Rámec G: s podél ulice od čp. ae72faac (V) k Z, t od ulice do svahu (k J), h nad ulicí.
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
  const G = ramec([1755.26, 844.81], [1743.72, 845.06], 411.5), DNO = K.dno + K.M.g - G.z - 1.5, L = 11.54, g = (x, y) => bod(G, x, y);
  const ZED = '#ddd5c6', BILA = '#f0ece2', STR = '#d3cec8', PAS = '#6b6c70', SKLO = '#3b4552', SOKL = '#9d968a', PLECH = '#b9bcbc';
  const E = 17.2, EM = 19.7, HR = 21.8, EJ = 18.0, P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.2);
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: STR, vickoBuf: 'R' });
  const zl = g(1754.89, 832.7), zp = g(1743.22, 833.06);
  strecha(G, [[0, [0, 0]], [1, zl]], [[0, [L, 0]], [1, zp]], [[0, E, 0, 0], [0.12, EM, 0, 0.9, PAS], [0.45, HR, 0, 4.2], [0.52, HR, 0, 4.2], [1, EJ, 0, 0], [1, E, 0, 0, ZED, 1]], STR, ZED);
  // uliční průčelí
  const A = [0, 0], B = [L, 0], OSY = [1.5, 4.35, 7.2, 10.05];
  K.okna(G, A, B, { pocet: 4, pozice: OSY, sirka: 1.05, rady: [[1.3, 3.1], [4.9, 6.9], [8.3, 10.3], [11.7, 13.6], [14.6, 16.2]], sklo: SKLO, ram: BILA, ramS: 0.15, pricle: '#f2efe8' });
  for (const [h, v, k] of [[4.0, 0.3, 0.2], [10.9, 0.15, 0.12], [E - 0.7, 0.3, 0.3], [E - 0.4, 0.4, 0.55]]) K.box(G, 0, L, -k, 0, h, h + v, BILA);
  for (const s of [2.3, 5.3, 8.3]) vikyr(G, s, 0.2, 2.6, 1.4, E + 0.25, E + 2.2, { v: 0.5, par: 0.3, sirka: 0.85, str: STR, zed: ZED });
  // jižní strana; západní štít zůstává holý bílý
  const RJ = [[1.4, 3.2], [4.9, 6.8], [8.3, 10.2], [11.7, 13.6], [14.9, 16.6]];
  K.okna(G, [L, zp[1]], [0, zl[1]], { pocet: 2, pozice: [1.55, L - 2.0], sirka: 1.15, rady: RJ, sklo: SKLO, ram: BILA, ramS: 0.13, parapet: false, pricle: '#f2efe8', od: 0.12 });
  steny(G, P, (e) => e.n[1] > 0.8 && e.A[1] > zl[1] + 0.5, RJ, { roz: 2.0, pricle: '#f2efe8' });
  for (const e of K.hrany(G, P)) if (e.n[0] > 0.8 && e.L > 5) { K.profil(G, e.A, e.B, [[0, 0.5], [e.L, 0.5], [e.L, E], [0, E]], 0.03, '#e6e3da'); K.okna(G, e.A, e.B, { pocet: 1, pozice: [e.L * 0.7], sirka: 0.7, rady: [[8.6, 9.9], [12.0, 13.3]], sklo: SKLO, ram: null, parapet: false }); }
  // komíny (tmavý vzadu u štítu, bílý u souseda) a rezavé šmouhy na plechu
  K.box(G, 9.0, 9.7, 4.4, 5.4, HR - 2.4, HR + 0.6, '#5b5654'); K.box(G, 0.4, 1.3, 8.2, 10.6, HR - 3.2, HR + 0.2, '#ece8df', { top: '#8b8378' });
  const zn = (t) => HR - (HR - EJ) * (t / zl[1] - 0.52) / 0.48 + 0.05;
  for (const [s, t, a] of [[3.2, 7.4, 0.5], [5.4, 7.0, 0.35], [6.3, 8.6, 0.45]]) K.quad('R', G, [s, t, zn(t)], [s + a, t, zn(t)], [s + a, t + 2.2, zn(t + 2.2)], [s, t + 2.2, zn(t + 2.2)], '#c2aea4');
}
