// Řadový dům v Moravské mezi čp. 202 a 1142 (bez adresy v datech): novostavba v proluce. Laser a fotka 184 ukazují ještě
// prázdnou parcelu, ortofoto už hotový dům: tmavá střecha s velkým středním vikýřem k ulici a dvěma malými, jižní polovina
// světlý plech. Růžová jižní fasáda s velkými bílými okny pod plechovou střechou je podle fotky 083 (přiřazení střední jistota).
// Výška je odhad mezi sousedy (čp. 202 ~433, čp. 1142 ~437 m n. m.).
// Rámec G: s podél ulice od čp. 1142 (V) k čp. 202 (Z), t od ulice do svahu (k J), h nad ulicí (~412,8 m n. m.).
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
  const G = ramec([1765.52, 844.51], [1755.26, 844.81], 412.8), DNO = K.dno + K.M.g - G.z - 1.5, L = 10.26;
  const ZED = '#e6dccb', RUZ = '#d8aca6', BILA = '#f3f0e9', STR = '#4b5057', PLECH = '#b4babd', SKLO = '#3b4552', SOKL = '#9d968a';
  const E = 17.6, HR = 22.9, EJ = 20.3, D = 11.95, P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.2), V = Math.max(...P.map((q) => q[1])) + 0.02;
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, RUZ, { vicko: PLECH, vickoBuf: 'R' });
  strecha(G, [[0, [0, 0]], [1, [0.35, D]]], [[0, [L, 0]], [1, [L, D]]], [[0, E], [0.46, HR], [1, EJ, 0, 0, PLECH], [1, E, 0, 0, RUZ, 1]], STR, ZED, ZED);
  // jižní rizalit pod protaženou plechovou střechou
  const riz = P.filter((q) => q[1] > D + 1.2).map((q) => q[0]), s0 = Math.min(...riz) - 0.02, s1 = Math.max(...riz) + 0.02;
  K.box(G, s0, s1, D - 0.3, V, E - 0.5, EJ - 0.55, RUZ);
  K.quad('R', G, [s0 - 0.3, D - 1, EJ + 0.35], [s1 + 0.3, D - 1, EJ + 0.35], [s1 + 0.3, V + 0.4, EJ - 0.5], [s0 - 0.3, V + 0.4, EJ - 0.5], PLECH);
  K.box(G, s0 - 0.3, s1 + 0.3, V + 0.3, V + 0.42, EJ - 0.72, EJ - 0.48, '#8b9296');
  for (let s = s0 + 0.4; s < s1; s += 0.75) K.tram(G, [s, D - 1, EJ + 0.4], [s, V + 0.4, EJ - 0.45], 0.06, 0.08, '#9da4a8');   // falce
  const RJ = [[1.4, 3.3], [4.9, 6.9], [8.3, 10.3], [11.7, 13.7]], o = { sklo: SKLO, ram: BILA, ramS: 0.16, parapet: false, pricle: '#f6f4ee' };
  K.okna(G, [s1, V], [s0, V], { pocet: 2, pozice: [1.35, 4.0], sirka: 1.9, rady: [...RJ, [16.3, 18.9]], ...o });
  K.okna(G, [s1, V], [s0, V], { pocet: 2, pozice: [1.35, 4.0], sirka: 0.06, rady: [[16.3, 18.9]], sklo: BILA, ram: null, parapet: false, od: 0.1, sviti: 0 });
  K.box(G, s0, s1, V, V + 0.18, 15.5, 15.75, BILA);
  for (const [a, b] of [[L, s1], [s0, 0.35]]) K.okna(G, [a, D], [b, D], { pocet: 1, sirka: 1.0, okraj: 0.4, rady: [...RJ, [15.1, 17.0], [18.1, 19.7]], ...o });
  K.okna(G, [s1, D], [s1, V], { pocet: 1, sirka: 1.1, okraj: 0.4, rady: [...RJ, [16.5, 18.7]], ...o });
  // uliční průčelí
  const A = [0, 0], B = [L, 0];
  K.box(G, 0, L, -0.06, 0.2, 0.5, E, ZED);
  K.okna(G, A, B, { pocet: 4, pozice: [1.3, 3.9, 6.4, 8.95], sirka: 1.1, rady: [[1.2, 3.1], [4.9, 6.9], [8.3, 10.3], [11.7, 13.7], [14.7, 16.3]], od: 0.1, ...o });
  K.hranol(G, [[3.0, 0], [3.7, -0.9], [6.5, -0.9], [7.2, 0]], 4.3, E, BILA, { vicko: PLECH });
  K.okna(G, [3.7, -0.9], [6.5, -0.9], { pocet: 2, pozice: [0.75, 2.05], sirka: 0.95, rady: [[4.9, 6.9], [8.3, 10.3], [11.7, 13.7], [14.7, 16.3]], ...o });
  for (const [h, v, k] of [[4.0, 0.3, 0.2], [E - 0.4, 0.4, 0.5]]) K.box(G, 0, L, -k, 0, h, h + v, BILA);
  vikyr(G, 5.1, 0.0, 5.2, 3.9, E, E + 3.0, { okna: 2, sirka: 1.1, par: 0.5, v: 1.7, zed: ZED, str: '#6c737b' });
  for (const s of [1.5, 8.75]) vikyr(G, s, 0.5, 3.0, 1.4, E + 0.4, E + 2.3, { tvar: 'oblouk', v: 0.5, par: 0.35, sirka: 0.85, str: '#7c848b' });
  K.box(G, 5.6, 6.3, 6.4, 7.0, HR - 1, HR + 0.9, BILA, { top: '#77706a' });
}
