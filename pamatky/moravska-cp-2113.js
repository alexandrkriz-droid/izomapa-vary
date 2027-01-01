// Moravská 2113: novodobý dvoudílný dům v řadě vedle čp. 188. Západní díl světle modrozelený, východní krémově žlutý a o patro
// výš; bílé polygonální arkýře s balkony, hnědá okna, šedé střechy s obloukovými plechovými vikýři, na JV nároží bílá
// kulatá věžička se stupňovitou stříškou a hrotem. Podle fotek 081, 082 (od JZ) a 184 (shora od Z), ortofota a laseru
// (hřebeny ~433,5 a 436,3 m n. m., ulice 407 až 412 m n. m.). Rámec G: západní díl, H: východní díl; s po ulici, t dovnitř bloku.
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
  const G = ramec([1727.78, 860.81], [1743.6, 855.4], 407.5), H = ramec([1743.6, 855.4], [1759.91, 854.57], 407.5), DNO = K.dno + K.M.g - G.z - 1;
  const ZED = '#cbdfd3', ZEDV = '#e9dfbd', BILA = '#f1f1ec', STR = '#5f656e', PLECH = '#98a3ad', SKLO = '#4a3a33', HNED = '#6b4634', SOKL = '#a3a6a2';
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.2), L1 = 16.72, L2 = 16.33;
  const g = (x, y) => bod(G, x, y), h = (x, y) => bod(H, x, y);
  const PZ = [[0, 0], [L1, 0], g(1744.6, 868.3), g(1742.12, 869.55), g(1742.36, 870.24), g(1740.42, 871.42), g(1738.18, 871.67), g(1737.94, 870.99), g(1734.21, 872.26)];
  const PV = [[0, 0], [L2, 0], h(1760.73, 867.32), h(1746.04, 868.22), h(1744.6, 868.3)];
  const EZ = 20.8, HZ = 26.0, EV = 23.6, HV = 28.8;
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, PZ, 0.5, EZ, ZED, { vicko: PLECH, vickoBuf: 'R' });
  K.hranol(H, PV, 0.5, EV, ZEDV, { vicko: PLECH, vickoBuf: 'R' });
  strecha(G, [[0, [0, 0]], [1, g(1734.21, 872.26)]], [[0, [L1, 0]], [1, g(1744.6, 868.3)]], [[0, EZ], [0.5, HZ], [1, EZ]], STR, ZED, ZED);
  strecha(H, [[0, [0, 0]], [1, h(1744.6, 868.3)]], [[0, [L2, 0]], [1, h(1760.73, 867.32)]], [[0, EV], [0.5, HV], [1, EV]], STR, ZEDV, ZEDV);
  // zadní příčná křídla s hřebenem kolmo k ulici
  const kridlo = (F, s0, s1, t1, e, v, z) => { K.box(F, s0, s1, 6, t1, e - 3, e, z); K.sedlo(F, s0, s1, 5.5, t1, e, v, STR, { osa: 't', presah: 0.25, stit: z }); };
  kridlo(G, 4.2, 11.4, 12.9, HZ - 3.0, 2.2, ZED);
  for (const [a, b] of [[1.6, 6.2], [7.6, 11.0], [11.8, 15.2]]) kridlo(H, a, b, 12.6, HV - 2.6, 1.9, ZEDV);

  const RZ = [[1.2, 3.4], [5.0, 7.0], [8.3, 10.3], [11.6, 13.6], [14.9, 16.9], [18.0, 19.9]], RV = [[4.4, 6.4], [7.8, 9.8], [11.2, 13.2], [14.6, 16.6], [17.9, 19.9], [20.9, 22.8]];
  const okno = { sklo: SKLO, ram: BILA, ramS: 0.13, parapet: false, pricle: HNED };
  steny(G, PZ, (e) => e.n[1] > 0.6, RZ, { sklo: '#3b4552' });
  steny(H, PV, (e) => e.n[1] > 0.6 || e.n[0] > 0.8, RV, { sklo: '#3b4552' });
  // polygonální arkýř s balkonem nahoře
  const arkyr = (F, s, b, h0, h1, rady) => {
    const k = 1.1, Q = [[s - b, 0], [s - b * 0.55, -k], [s + b * 0.55, -k], [s + b, 0]];
    K.hranol(F, Q, h0, h1, BILA, { vicko: '#c9ccc8' });
    K.hranol(F, K.odsad(Q, 0.12).map(([x, y]) => [x, Math.min(0, y)]), h1 - 0.25, h1, BILA);
    for (let i = 0; i < 3; i++) {
      const A = Q[i], B = Q[i + 1], l = Math.hypot(B[0] - A[0], B[1] - A[1]);
      K.okna(F, A, B, { pocet: i === 1 ? 2 : 1, pozice: i === 1 ? [l * 0.28, l * 0.72] : [l / 2], sirka: i === 1 ? 0.95 : 0.7, rady, sklo: SKLO, ram: null, parapet: false, pricle: HNED });
      K.profil(F, A, B, [[0, h1], [l, h1], [l, h1 + 0.95], [0, h1 + 0.95]], 0.1, BILA, { od: -0.1 });
      for (let u = 0.35; u < l - 0.2; u += 0.7) K.profil(F, A, B, [[u - 0.16, h1 + 0.25], [u + 0.16, h1 + 0.25], [u + 0.16, h1 + 0.6], [u - 0.16, h1 + 0.6]], 0.03, K.mix(BILA, ZED, 0.7), { od: 0 });
    }
  };
  // ===== západní díl
  const A = [0, 0], B = [L1, 0];
  K.okna(G, A, B, { pozice: [1.6, 4.2, 9.2, 11.7, 14.6], pocet: 5, sirka: 1.7, rady: [RZ[0]], ...okno });
  K.okna(G, A, B, { pozice: [0.9, 7.4, 8.9, 15.8], pocet: 4, sirka: 0.95, rady: RZ.slice(1, 5), ...okno });
  K.okna(G, A, B, { pozice: [0.9, 4.1, 7.4, 8.9, 12.3, 15.8], pocet: 6, sirka: 1.3, rady: [RZ[5]], ...okno });
  arkyr(G, 4.1, 2.2, 4.3, 17.5, RZ.slice(1, 5)); arkyr(G, 12.3, 2.2, 4.3, 17.5, RZ.slice(1, 5));
  // ===== východní díl (ulice u něj stoupá)
  const C = [0, 0], D = [L2, 0];
  K.okna(H, C, D, { pozice: [1.2, 2.7, 8.3, 9.8, 12.4], pocet: 5, sirka: 0.95, rady: RV, ...okno });
  arkyr(H, 5.5, 2.1, 6.9, 20.2, RV.slice(1, 5));
  K.okna(H, C, D, { pozice: [5.5], pocet: 1, sirka: 1.5, rady: [RV[5]], ...okno });
  for (const [F, l, e, zz] of [[G, L1, EZ, ZED], [H, L2, EV, ZEDV]]) {
    K.box(F, 0, l, -0.12, 0, 4.0, 4.25, BILA); K.box(F, 0, l, -0.2, 0, e - 0.75, e - 0.35, BILA); K.box(F, 0, l, -0.5, 0, e - 0.35, e, BILA, { top: PLECH });
    for (let u = 0.4; u < l; u += 0.7) K.box(F, u - 0.13, u + 0.13, -0.3, 0, e - 0.7, e - 0.4, K.sv(zz, 0.95));
  }
  // vikýře s obloukovou plechovou stříškou mezi bílými pilířky
  const obl = (F, s, b, e, z) => {
    vikyr(F, s, 0.9, 4.0, b, e + 0.5, e + 2.75, { tvar: 'oblouk', v: 0.55, str: PLECH, zed: z, celo: HNED, okna: b > 3 ? 2 : 1, sirka: 1.15, par: 0.3, ram: BILA });
    for (const m of [-1, 1]) K.box(F, s + m * b / 2 - 0.25, s + m * b / 2 + 0.25, 0.7, 1.6, e + 0.3, e + 3.0, BILA);
  };
  obl(G, 2.1, 2.2, EZ, ZED); obl(G, 7.6, 4.2, EZ, ZED); obl(G, 13.6, 2.4, EZ, ZED);
  for (const s of [1.9, 5.2, 8.6, 11.8]) obl(H, s, 2.2, EV, ZEDV);
  // ===== nárožní věžička
  const [vs, vt] = h(1758.9, 854.9), R = 2.0, kruh = (r) => Array.from({ length: 12 }, (_, i) => [Math.cos(i / 6 * Math.PI) * r, Math.sin(i / 6 * Math.PI) * r]);
  K.valec(H, vs, vt, R, 4.0, 26.3, 12, BILA); K.jehlan(H, vs, vt, 0.9, R, 2.6, 4.0, 12, BILA, { buf: 'X' });
  for (const q of [7.3, 10.7, 14.1, 17.4, 20.5, 23.4]) K.rimsa(H.sub(vs, vt), kruh(R), q - 0.15, 0.2, 0.1, BILA);
  for (const a of [-0.98, -0.72, -0.46, -0.2, 0.06]) {
    const N = H.sub(vs + Math.cos(a * Math.PI) * R * 0.97, vt + Math.sin(a * Math.PI) * R * 0.97, a * Math.PI + Math.PI / 2);
    K.okna(N, [-0.5, 0], [0.5, 0], { pocet: 1, sirka: 0.68, rady: [...RV.slice(0, 5), [20.9, 22.7], [23.9, 25.6]], sklo: SKLO, ram: null, parapet: false });
  }
  K.rimsa(H.sub(vs, vt), kruh(R), 25.9, 0.4, 0.4, BILA);
  K.rotace(H, vs, vt, 26.3, [[R + 0.55, 0], [R + 0.3, 0.5], [R - 0.4, 0.8]], 12, PLECH);
  K.valec(H, vs, vt, R - 0.45, 27.0, 28.1, 12, BILA);
  K.rotace(H, vs, vt, 28.1, [[R - 0.1, 0], [R - 0.4, 0.5], [1.0, 0.9], [0.45, 1.8], [0.12, 2.7], [0.05, 4.8]], 12, PLECH);
  // komíny a světlík
  K.box(H, 9.4, 10.3, 7.6, 8.2, HV - 1.5, HV + 0.9, BILA, { top: '#77736c' }); K.box(G, 9.0, 10.4, 6.4, 7.1, HZ - 1, HZ + 0.6, '#8b9299');
}
