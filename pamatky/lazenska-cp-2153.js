// Lázeňská 2153: dva krámky na jižním konci řady – severní s nízkou střechou z rezavého plechu, jižní se šedou šablonovou střechou
// se štítem do ulice, vzadu rezavý plech (Commons 094 shora, ortofoto, laser). Průčelí podle Commons 002: bílé dřevo s vyřezávaným
// lemem, tmavě zelený výkladec, žulový sokl; bez nápisů.
// Pomocná funkce společná krámkům řady Lázeňská (kopie v každém souboru): vrátí nástroje pro krámek z půdorysu – čtyřúhelník
// [A, B, C, D] (A → B = průčelí do ulice, tedy k SV), stěny, výlohy, bílý vyřezávaný lem a střechy. Výšky jsou nad chodníkem před průčelím.
function rada(M, K, chodnik) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const zs = Math.min(...chodnik.map(([x, y]) => K.vyska(x - OX, y - OY))) - M.g;
  const G = K.svet.sub(0, 0, 0, zs), DNO = Math.min(K.dno - zs, -0.5);
  const BILA = '#f1ede4', SKLO = '#2c343e', SOKL = '#8f8a84';
  const v = (x, y) => [x - OX, y - OY], mix = (p, q, k) => p.map((c, i) => c + (q[i] - c) * k), del = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  const dal = (p, q, d) => { const L = del(p, q); return [q[0] + (q[0] - p[0]) / L * d, q[1] + (q[1] - p[1]) / L * d]; };   // bod d metrů za q ve směru p → q
  // plochy s lícem ven / nahoru (stínová mapa bere jen líce, obrácené plochy by propouštěly slunce)
  const vsech = M.budovy.flatMap((b) => b.p), S = [0, 1].map((k) => vsech.reduce((q, p) => q + p[k], 0) / vsech.length);
  const lic = (p) => {
    const [a, b, c] = p, u = b.map((q, i) => q - a[i]), w = c.map((q, i) => q - a[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const ven = Math.abs(n[2]) > 0.05 * Math.hypot(...n) ? n[2] : n[0] * (a[0] - S[0]) + n[1] * (a[1] - S[1]);
    return ven < 0 ? p.slice().reverse() : p;
  };
  const tri = (B, a, b, c, barva, aw) => K.tri(B, G, ...lic([a, b, c]), barva, aw), quad = (B, a, b, c, d, barva, aw) => K.quad(B, G, ...lic([a, b, c, d]), barva, aw);
  // čtyřúhelník budovy i s průčelím A → B napřed
  const ctyr = (i) => {
    const P = K.ccw(M.budovy[i].p), e = K.hrany(G, P).filter((q) => q.L > 1.4).sort((a, b) => (b.n[0] * 0.88 + b.n[1] * 0.47) - (a.n[0] * 0.88 + a.n[1] * 0.47))[0];
    return [0, 1, 2, 3].map((k) => P[(e.i + k) % P.length]);
  };
  const steny = (P, h, barva) => { K.hranol(G, P, DNO, 0.35, SOKL, { vicko: false }); K.hranol(G, P, 0.35, h, barva, { vicko: false }); };
  // střešní plocha z bodů [s, t, h] (a, b okap; c, d hřeben) s plechovými drážkami po spádu (krok m) nebo řadami šablon
  const plocha = (a, b, c, d, barva, o = {}) => {
    const y = (h) => G.P(0, 0, h)[1], hs = [a[2], b[2], c[2], d[2]];
    quad('R', a, b, c, d, barva, o.sablony ? [1, y(Math.max(...hs)), y(Math.min(...hs)), 0] : undefined);
    if (o.krok) {
      const n = Math.round(del(a, b) / o.krok), up = (p) => [p[0], p[1], p[2] + 0.03], w = 0.05 / del(a, b);
      for (let k = 1; k < n; k++) quad('R', up(mix(a, b, k / n - w)), up(mix(a, b, k / n + w)), up(mix(d, c, k / n + w)), up(mix(d, c, k / n - w)), o.drazka || K.sv(barva, 0.8));
    }
  };
  // bílý vyřezávaný lem mezi body p → q ([s, t, h] = horní hrana)
  const lem = (p, q) => {
    const m = Math.max(3, Math.round(del(p, q) / 0.42)), z = (r, d) => [r[0], r[1], r[2] - d];
    quad('X', z(p, 0.3), z(q, 0.3), q, p, BILA);
    for (let k = 0; k < m; k++) tri('X', z(mix(p, q, k / m), 0.3), z(mix(p, q, (k + 1) / m), 0.3), z(mix(p, q, (k + 0.5) / m), 0.62), BILA);
  };
  // výkladec: rám, n výloh, nadsvětlíky, bílé sloupky a římsička
  const vyloha = (A, B, o = {}) => {
    const L = del(A, B), g = G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0])), n = o.n || Math.max(1, Math.round(L / 2.3));
    const poz = Array.from({ length: n }, (_, k) => L * (k + 0.5) / n), sw = L / n - 0.5, C = { pozice: poz, pocet: n, sirka: sw, sklo: SKLO, ram: null, parapet: false, od: 0.1 };
    K.box(g, 0.12, L - 0.12, -0.08, 0.02, 0.35, 2.75, o.barva || '#6b4a32');
    K.okna(G, A, B, { ...C, rady: [[0.6, 2.6]], sviti: 0.7 });
    if (o.nad) K.okna(G, A, B, { ...C, rady: [[2.95, o.nad]], sviti: 0.4, od: 0.04 });
    K.box(g, 0, L, -0.16, 0.02, 2.75, 2.88, BILA);
    for (let k = 0; k <= n; k++) { const u = Math.min(L - 0.11, Math.max(0.11, L * k / n)); K.box(g, u - 0.11, u + 0.11, -0.13, 0.02, 0.35, o.vrch || 3.4, BILA); }
    if (o.dvere !== undefined) K.dvere(G, A, B, poz[o.dvere], 1.0, 2.5, { h0: 0.1, barva: '#3a2c26', ram: BILA, ramS: 0.1, od: 0.13 });
  };
  const okenko = (A, B, u, h = 1.7) => K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: 0.8, rady: [[h, h + 0.9]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  // sedlo s hřebenem kolmo k ulici (štít s lemem do ulice): he okap, hr hřeben, pr přesah do ulice
  const kolmo = (Q, he, hr, zed, barvy, o = {}) => {
    const [A, B, C, D] = Q, pr = o.pr ?? 0.8, m = mix(A, B, 0.5), z = mix(D, C, 0.5);
    tri('X', [...A, he], [...B, he], [...m, hr], zed); tri('X', [...C, he], [...D, he], [...z, hr], zed);
    const a = [...dal(D, A, pr), he], b = [...dal(C, B, pr), he], r = [...dal(z, m, pr), hr], d = [...dal(A, D, 0.2), he], c = [...dal(B, C, 0.2), he], q = [...dal(m, z, 0.2), hr];
    plocha(a, d, q, r, barvy[0], o); plocha(c, b, r, q, barvy[1] || barvy[0], o);
    lem(a, r); lem(r, b);
    K.tram(G, r, q, 0.16, 0.08, o.hreben || K.sv(barvy[0], 1.15));
  };
  // sedlo s hřebenem podél ulice: barvy [ulice, dvůr]
  const podel = (Q, he, hr, zed, barvy, o = {}) => {
    const [A, B, C, D] = Q, pr = o.pr ?? 0.8, s = mix(A, D, 0.5), n = mix(B, C, 0.5), sp = (hr - he) / (del(A, D) / 2);
    tri('X', [...A, he], [...D, he], [...s, hr], zed); tri('X', [...B, he], [...C, he], [...n, hr], zed);
    const a = [...dal(D, A, pr), he - pr * sp * 0.6], b = [...dal(C, B, pr), he - pr * sp * 0.6], c = [...dal(B, C, 0.25), he - 0.25 * sp], d = [...dal(A, D, 0.25), he - 0.25 * sp];
    plocha(a, b, [...n, hr], [...s, hr], barvy[0], { ...o, ...o.predni }); plocha(c, d, [...s, hr], [...n, hr], barvy[1] || barvy[0], { ...o, ...o.zadni });
    if (o.lem !== false) lem(a, b);
    K.tram(G, [...s, hr + 0.03], [...n, hr + 0.03], 0.24, 0.08, o.hreben || K.sv(barvy[0], 1.1));
  };
  return { tri, quad, G, DNO, v, mix, del, dal, ctyr, steny, plocha, lem, vyloha, okenko, kolmo, podel, BILA, SKLO, SOKL };
}
export default function (M, K) {
  const T = rada(M, K, [[1531.4, 1077.4], [1532.6, 1074.6]]), REZ = '#a2624d';
  M.budovy.forEach((b, i) => {
    const Q = T.ctyr(i), [A, B, C, D] = Q, jih = b.p.some(([x, y]) => T.del([x, y], T.v(1527.26, 1069.45)) < 0.1), ZED = jih ? '#e9e2d2' : '#efeae0';
    if (jih) {
      T.steny(Q, 4.5, ZED);
      T.kolmo(Q, 4.5, 5.6, ZED, ['#7d7973', '#74706a'], { sablony: true, hreben: '#9a968f' });
      const m = T.mix(A, B, 0.5), z = T.mix(D, C, 0.5), p = (r, k, h, dh = 0.04) => [...T.mix(T.mix(r[0], r[1], k), T.mix(m, z, k), h), 4.5 + 1.1 * h + dh];
      for (const r of [[A, D], [B, C]]) T.plocha(p(r, 0.62, 0), p(r, 1, 0), p(r, 1, 1), p(r, 0.62, 1), REZ, { krok: 0.5 });
      T.vyloha(A, B, { n: 2, barva: '#26392f', nad: 3.9, vrch: 4.3 });
    } else {
      // pultová střecha s mírným spádem do ulice
      T.steny(Q, 4.5, ZED);
      const a = [...T.dal(D, A, 0.8), 4.4], b1 = [...T.dal(C, B, 0.8), 4.4], c = [...C, 5.0], d = [...D, 5.0];
      for (const [p, q] of [[A, D], [B, C]]) T.tri('X', [...p, 4.5], [...q, 4.5], [...q, 5.0], ZED);
      T.quad('X', [...C, 4.5], [...D, 4.5], d, c, ZED);
      T.plocha(a, b1, c, d, REZ, { krok: 0.5 }); T.lem(a, b1);
      T.vyloha(A, B, { n: 1, barva: '#5b4636', nad: 3.9, vrch: 4.3 });
    }
  });
}
