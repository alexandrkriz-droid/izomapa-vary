// Moravská 1142: dva řadové domy pod jedním číslem. Západní (F1) má k ulici oranžovočervenou střechu se třemi vikýři a k jihu
// tmavou mírnou střechu, u štítu zděný komín; východní (F2) tmavou střechu s obloukovými vikýři, jižní polovinu a dvorní
// křídlo ze světlého plechu (východní půlka křídla tmavá). Podle ortofota, fotky 184 (shora od Z) a laseru (vršky ~437
// a 439 m n. m., ulice ~413,5 až 414,5 m n. m.). Uliční a jižní fasády jsou převážně odhad.
// Rámce: s podél ulice od V k Z, t od ulice do svahu (k J), h nad ulicí.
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
  const G1 = ramec([1777.46, 844.24], [1765.52, 844.51], 413.5), G2 = ramec([1790.46, 843.98], [1777.46, 844.24], 414.5);
  const ZED = '#c9c0b1', ZED2 = '#d6c094', BILA = '#ebe3d3', STR = '#4c5057', ORAN = '#a9532f', PLECH = '#aeb5b8', TMAVA = '#62666a', SKLO = '#3b4552', SOKL = '#9d968a', CIHLA = '#96513c';
  const vych = M.budovy.find((b) => b.p.some(([x]) => x + OX > 1785)), zapd = M.budovy.find((b) => b !== vych);
  const okna = { sklo: SKLO, ram: BILA, ramS: 0.14, pricle: '#f2efe8' };
  const ulice = (F, L, E, osy, rady, z) => {
    K.box(F, 0, L, -0.06, 0.2, 0.5, E, z);
    K.okna(F, [0, 0], [L, 0], { pocet: osy.length, pozice: osy, sirka: 1.05, rady, od: 0.1, ...okna });
    K.pasy(F, [0, 0], [L, 0], 0.6, 3.9, 0.6, K.sv(z, 0.9), { od: 0.08 });
    for (const [h, v, k] of [[4.0, 0.3, 0.2], [11.1, 0.15, 0.13], [E - 0.7, 0.3, 0.3], [E - 0.4, 0.4, 0.6]]) K.box(F, 0, L, -k, 0, h, h + v, BILA);
  };
  // ===== západní dům
  {
    const L = 11.94, E = 18.0, HR = 23.7, EJ = 22.3, D = 11.9, DNO = K.dno + K.M.g - G1.z - 2.5, P = K.zjednodus(K.ccw(K.doRamu(G1, zapd.p)), 0.2), V = Math.max(...P.map((q) => q[1])) + 0.02;
    K.hranol(G1, P, DNO, 0.5, SOKL, { vicko: false });
    K.hranol(G1, P, 0.5, E, ZED, { vicko: TMAVA, vickoBuf: 'R' });
    strecha(G1, [[0, [0, 0]], [1, [0.3, D]]], [[0, [L, 0]], [1, [L + 0.4, D]]], [[0, E], [0.46, HR], [1, EJ, 0, 0, TMAVA], [1, E, 0, 0, ZED, 1]], ORAN, ZED, '#b8ab97');
    K.hranol(G1, [[4.9, D - 0.2], [8.4, D - 0.2], [8.4, V], [4.9, V]], E - 0.5, EJ - 0.5, ZED, { vicko: TMAVA, vickoBuf: 'R' });
    ulice(G1, L, E, [1.5, 4.5, 7.4, 10.4], [[1.3, 3.1], [5.0, 7.0], [8.5, 10.5], [12.0, 14.0], [15.1, 16.8]], ZED);
    for (const s of [2.3, 5.9, 9.5]) vikyr(G1, s, 0.5, 3.6, 1.8, E + 0.5, E + 2.6, { okna: 2, sirka: 0.6, par: 0.4, v: 0.9, str: ORAN, zed: ZED });
    const RJ = [[1.8, 3.6], [5.2, 7.1], [8.7, 10.6], [12.2, 14.1], [15.7, 17.5], [19.1, 20.8]];
    K.okna(G1, [L + 0.3, D], [8.4, D], { pocet: 1, sirka: 1.1, okraj: 0.3, rady: RJ, parapet: false, ...okna });
    K.okna(G1, [4.9, D], [0.3, D], { pocet: 2, sirka: 1.0, okraj: 0.7, rady: RJ, parapet: false, ...okna });
    K.okna(G1, [8.4, V], [4.9, V], { pocet: 1, sirka: 1.7, okraj: 0.3, rady: RJ, parapet: false, ...okna });
    K.box(G1, L - 0.75, L + 0.05, 4.6, 7.4, HR - 2, HR + 1.5, CIHLA, { top: '#77706a' }); K.box(G1, 0.2, 0.9, 5.6, 7.0, HR - 1.5, HR + 1.1, CIHLA, { top: '#77706a' });
    K.box(G1, 5.6, 6.2, 7.4, 8.0, HR - 1, HR + 0.7, '#c9b9a4', { top: '#77706a' });
  }
  // ===== východní dům s dvorním křídlem
  {
    const L = 13.0, E = 18.6, HR = 24.6, D = 11.9, DNO = K.dno + K.M.g - G2.z - 2.5, P = K.zjednodus(K.ccw(K.doRamu(G2, vych.p)), 0.2), EK = 21.6;
    K.hranol(G2, P, DNO, 0.5, SOKL, { vicko: false });
    K.hranol(G2, P, 0.5, E, ZED2, { vicko: PLECH, vickoBuf: 'R' });
    strecha(G2, [[0, [0, 0]], [1, [0.3, D]]], [[0, [L, 0]], [1, [L + 0.3, D]]], [[0, E], [0.46, HR], [1, EK + 1.4, 0, 0, PLECH], [1, E, 0, 0, ZED2, 1]], STR, ZED2, ZED2);
    // křídlo: hřeben kolmo k ulici, západní polovina světlá, východní tmavá
    const k = (x, y) => bod(G2, x, y), v0 = k(1789.6, 833.5), v1 = k(1789.57, 824.06), z0 = k(1781.95, 832.0), z1 = k(1781.89, 824.25);
    const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, HR - 0.5], K0 = [v0, v1, z1, z0];
    K.hranol(G2, K0, E - 0.3, EK, ZED2, { vicko: false });
    const h0 = m(v0, z0), h1 = m(v1, z1); h0[1] -= 3; 
    K.quad('R', G2, [v0[0] - 0.25, v0[1] - 3, EK], [v1[0] - 0.25, v1[1] + 0.25, EK], h1, h0, STR);
    K.quad('R', G2, [z0[0] + 0.25, z0[1] - 3, EK], [z1[0] + 0.25, z1[1] + 0.25, EK], h1, h0, PLECH);
    K.tri('X', G2, [...v1, EK], [...z1, EK], h1, ZED2);
    ulice(G2, L, E, [1.5, 4.0, 6.5, 9.0, 11.5], [[1.3, 3.1], [5.0, 7.0], [8.5, 10.5], [12.0, 14.0], [15.4, 17.2]], ZED2);
    for (const s of [2.0, 9.9]) vikyr(G2, s, 0.4, 3.4, 1.9, E + 0.4, E + 2.6, { tvar: 'oblouk', v: 0.7, okna: 2, sirka: 0.6, par: 0.4, str: PLECH, zed: ZED2 });
    vikyr(G2, 6.0, 0.1, 4.2, 2.6, E + 0.2, E + 2.9, { okna: 2, sirka: 0.85, par: 0.5, v: 1.1, str: '#7c848b', zed: ZED2 });
    const RJ = [[1.8, 3.6], [5.2, 7.1], [8.7, 10.6], [12.2, 14.1], [15.6, 17.4], [19.1, 20.8]], o = { ...okna, parapet: false };
    for (const [a, b, n] of [[v1, v0, 3], [z1, v1, 2], [z0, z1, 2]]) K.okna(G2, a, b, { pocet: n, sirka: 1.05, okraj: 1.4, rady: RJ.slice(5), ...o });
    steny(G2, P, (e) => e.A[1] > 10 && e.B[1] > 10 && e.L > 3, RJ.slice(0, 5), { pricle: '#f2efe8', sirka: 1.05 });
    K.okna(G2, [L + 0.3, D], [z0[0], D], { pocet: 1, sirka: 1.1, okraj: 0.5, rady: RJ, ...o, od: 0.1 });
    for (const e of K.hrany(G2, P)) if (e.n[0] < -0.8 && e.L > 3 && e.A[1] < 11) K.okna(G2, e.A, e.B, { pocet: 2, sirka: 1.0, okraj: 1.3, rady: RJ.slice(0, 5), ...o });
    K.box(G2, 4.4, 5.2, 6.0, 6.9, HR - 1, HR + 1.2, '#cfc4b8', { top: '#77706a' }); K.box(G2, L - 0.9, L - 0.1, 4.8, 6.4, HR - 1.5, HR + 1.2, '#ddd6c8', { top: '#77706a' });
    K.box(G2, (v1[0] + z1[0]) / 2 - 0.3, (v1[0] + z1[0]) / 2 + 0.3, v1[1] - 2.2, v1[1] - 1.5, HR - 1.2, HR + 0.6, '#cfc4b8', { top: '#77706a' });
  }
}
