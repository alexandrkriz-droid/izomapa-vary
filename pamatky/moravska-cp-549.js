// Moravská 549: dvorní dům za čp. 185 ve svahu, na ortofotu šedohnědá střecha s několika hřebeny a střešními okny. Fotka fasády
// není, omítka a okna jsou odhad podle sousedů. Výška podle několika bodů laseru (~419–421 m n. m.), zmenšená o metr, aby dům
// na vyhlazeném terénu mapy nečněl nad čp. 185. Rámec G: s podél JZ strany, t od ulice do svahu.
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
  // okna na ostatních stěnách půdorysu (vyber = podmínka pro hranu z K.hrany)
  const steny = (F, P, vyber, rady, o = {}) => {
    for (const e of K.hrany(F, P)) {
      if (e.L < 2.2 || !vyber(e)) continue;
      const n = Math.max(1, Math.round(e.L / (o.roz || 2.8)));
      K.okna(F, e.A, e.B, { pocet: n, pozice: Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n), sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.11, parapet: false, ...o });
    }
  };
  const G = ramec([1701.24, 889.2], [1708.8, 885.21], 404), DNO = K.dno + K.M.g - G.z - 2, L = 8.55;
  const ZED = '#d6ccba', BILA = '#eee8db', STR = '#5f5a59', SKLO = '#3b4552', PLECH = '#7c858d', SOKL = '#9d968a';
  const E = 11.4, HR = 15.0, P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), zl = bod(G, 1705.36, 897.03), zp = bod(G, 1713.19, 894.62);
  K.hranol(G, P, DNO, 0.6, SOKL, { vicko: false });
  K.hranol(G, P, 0.6, E, ZED, { vicko: PLECH, vickoBuf: 'R' });
  strecha(G, [[0, [0, 0]], [1, zl]], [[0, [L, 0]], [1, zp]], [[0, E], [0.5, HR, 0, 2.2], [1, E]], STR, ZED);
  K.sedlo(G, 2.6, 6.4, -0.05, 4.6, E, HR - E - 0.5, STR, { osa: 't', presah: 0.2, stit: ZED });
  const RADY = [[1.8, 3.4], [5.0, 6.7], [8.4, 10.1]];
  steny(G, P, (e) => e.sv !== 'SZ', RADY, { roz: 2.5, pricle: '#f2efe8' });
  K.okna(G, [2.6, -0.05], [6.4, -0.05], { pocet: 1, sirka: 0.9, rady: [[E + 0.5, E + 1.8]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
  K.rimsa(G, P, E - 0.3, 0.3, 0.25, BILA);
  K.box(G, 1.2, 1.9, 4.4, 5.2, HR - 1, HR + 1.1, '#c9b9a4', { top: '#77706a' });
  for (const s of [1.3, 7.2]) K.quad('X', G, [s - 0.35, 1.7, E + 1.75], [s + 0.35, 1.7, E + 1.75], [s + 0.35, 2.6, E + 2.4], [s - 0.35, 2.6, E + 2.4], '#9fb0bb');
}
