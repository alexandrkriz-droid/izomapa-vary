// Moravská 185: úzký bílý dům mezi hotelem čp. 2111 a nízkým čp. 186. Čtyři podlaží po čtyřech oknech, zalomená červenohnědá
// střecha a do ulice bílý štít se seříznutými rohy a řadou čtyř podkrovních oken. Podle fotky 184 (shora od Z), ortofota
// a laseru (střecha 421–423 m n. m., ulice ~403 m n. m.). Rámec G: s podél ulice od čp. 2111 k čp. 186, t dovnitř bloku.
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
  const G = ramec([1695.33, 879.9], [1701.67, 876.11], 403), DNO = K.dno + K.M.g - G.z - 1, L = 7.39;
  const ZED = '#e6e7e4', BILA = '#f4f3ee', STR = '#8a4a3c', STR2 = '#6f4a44', SKLO = '#3b4552', SOKL = '#a5a29b', PLECH = '#8b8f92';
  const E = 13.6, HR = 19.6, P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: PLECH, vickoBuf: 'R' });
  const zad = [bod(G, 1700.76, 889.44), bod(G, 1703.36, 887.91)], D = 8.7;
  strecha(G, [[0, [0, 0]], [1, [0, D]]], [[0, [L, 0]], [1, [L, D]]], [[0, E], [0.13, E + 3.4], [0.42, HR], [1, HR - 1.4, 0, 0, STR2], [1, E, 0, 0, ZED, 1]], STR, ZED, ZED);
  // nižší zadní přístavek k čp. 549
  K.hranol(G, [[0, D], [zad[1][0], D], zad[1], [0, zad[0][1]]], E, E + 2.2, ZED, { vicko: STR2, vickoBuf: 'R' });
  // štít do ulice
  const sk = [[0.5, E], [L - 0.5, E], [L - 0.5, E + 2.5], [L - 1.3, E + 3.9], [L / 2 + 0.8, E + 4.9], [L / 2 - 0.8, E + 4.9], [1.3, E + 3.9], [0.5, E + 2.5]];
  K.profil(G, [0, 0], [L, 0], sk, 0.3, ZED, { od: -0.2 });
  for (const [i, j] of [[2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]) K.quad('R', G, [sk[i][0], -0.25, sk[i][1] + 0.06], [sk[j][0], -0.25, sk[j][1] + 0.06], [sk[j][0], 3.4, sk[j][1] + 0.06], [sk[i][0], 3.4, sk[i][1] + 0.06], STR);
  const OSY = [1.2, 2.85, 4.5, 6.15];
  K.okna(G, [0, 0], [L, 0], { pocet: 4, pozice: OSY, sirka: 0.9, rady: [[1.3, 3.1], [4.7, 6.6], [8.0, 9.9], [11.1, 12.7]], sklo: SKLO, ram: BILA, ramS: 0.13, pricle: '#f4f3ee' });
  K.okna(G, [0, 0], [L, 0], { pocet: 4, pozice: [1.45, 2.95, 4.45, 5.95], sirka: 0.85, rady: [[E + 0.7, E + 2.4]], sklo: SKLO, ram: BILA, ramS: 0.13, od: 0.15, parapet: false });
  K.box(G, 0, L, -0.14, 0, 3.8, 4.1, BILA); K.box(G, 0, L, -0.12, 0, 7.2, 7.4, BILA); K.box(G, 0, L, -0.2, 0, E - 0.6, E - 0.35, BILA); K.box(G, 0, L, -0.45, 0, E - 0.35, E, BILA, { top: PLECH });
  steny(G, P, (e) => e.n[1] > 0.5, [[1.6, 3.2], [5.0, 6.6], [8.4, 10.0], [11.2, 12.8]], { ram: null, roz: 2.6 });
  for (const s of [0.4, L - 0.4]) K.box(G, s - 0.35, s + 0.35, 4.2, 5.2, HR - 1.5, HR + 1.1, '#cfc4b8', { top: '#8b8378' });
  for (const s of [2.4, 4.8]) K.box(G, s - 0.35, s + 0.35, 5.3, 6.2, HR - 0.75, HR - 0.35, '#7f97a8');
}
