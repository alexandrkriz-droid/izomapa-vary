// Moravská 186: nízký domek v proluce mezi vysokými čp. 185 a 187. Na fotce 184 je nad ním vidět skoro celý holý štít čp. 187
// a na ortofotu se jeho střecha nenaklání (nízká stavba): patro, šedohnědá sedlová střecha podél ulice se dvěma malými
// vikýři. Fasáda je odhad podle sousedů. Rámec G: s podél ulice od čp. 185 k čp. 187, t dovnitř bloku, h nad ulicí (~404 m n. m.).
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
  const G = ramec([1704.34, 877.04], [1710.27, 873.44], 404), DNO = K.dno + K.M.g - G.z - 1, L = 6.94;
  const ZED = '#d9cdb6', BILA = '#efe9dc', STR = '#5a5554', SKLO = '#3b4552', SOKL = '#9d968a', PLECH = '#7c858d';
  const E = 6.8, HR = 10.2, P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), D = 8.75;
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: PLECH, vickoBuf: 'R' });
  strecha(G, [[0, [0, -0.25]], [1, [0, D]]], [[0, [L, -0.25]], [1, [L, D]]], [[0, E], [0.5, HR], [1, E]], STR, ZED, ZED);
  const A = [0, 0], B = [L, 0];
  K.okna(G, A, B, { pocet: 3, pozice: [1.2, 3.47, 5.74], sirka: 1.0, rady: [[4.1, 5.8]], sklo: SKLO, ram: BILA, ramS: 0.14, pricle: '#f2efe8' });
  K.okna(G, A, B, { pocet: 2, pozice: [1.2, 5.74], sirka: 1.1, rady: [[1.1, 2.7]], sklo: SKLO, ram: BILA, ramS: 0.14, pricle: '#f2efe8' });
  K.dvere(G, A, B, 3.47, 1.1, 2.5, { barva: '#4a3426', ram: BILA, ramS: 0.16 });
  K.box(G, 0, L, -0.1, 0, 3.3, 3.5, BILA); K.box(G, 0, L, -0.3, 0, E - 0.35, E, BILA, { top: PLECH });
  for (const s of [1.9, 5.0]) vikyr(G, s, 0.7, 2.6, 1.3, E + 0.5, E + 1.9, { v: 0.6, par: 0.35, sirka: 0.75, str: PLECH });
  steny(G, P, (e) => e.n[1] > 0.5, [[1.1, 2.7], [4.1, 5.7]], { ram: null });
  K.box(G, 3.2, 3.9, 4.6, 5.3, HR - 1, HR + 1.0, '#c9b9a4', { top: '#77706a' });
}
