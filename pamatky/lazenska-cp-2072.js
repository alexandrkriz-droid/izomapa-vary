// Lázeňská 38/2072: úzký krámek mezi čp. 2153 a 2155 (vchod s nadsvětlíkem, červené schůdky) a za ním nízká provozní křídla pod
// skalní zdí s plochými střechami z rezavého plechu. Průčelí podle Commons 002 (bílé dřevo, vyřezávaný lem; bez nápisů), střechy
// podle Commons 094, ortofota (jižní část ve stínu) a laseru.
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
  const T = rada(M, K, [[1534.2, 1072.0]]), { G, v } = T, ZED = '#efeae0', REZ = '#96584a', TM = '#7b4a40';
  const A = v(1533.41, 1070.33), B = v(1532.5, 1072.68), C = v(1527.26, 1069.45), D = v(1528.54, 1067.54);
  // uliční krámek s pultovou střechou
  T.steny([A, B, C, D], 4.5, ZED);
  const a = [...T.dal(D, A, 0.8), 4.4], b = [...T.dal(C, B, 0.8), 4.4], c = [...C, 4.95], d = [...D, 4.95];
  for (const [p, q] of [[A, D], [B, C]]) T.tri('X', [...p, 4.5], [...q, 4.5], [...q, 4.95], ZED);
  T.plocha(a, b, c, d, TM, { krok: 0.5 }); T.lem(a, b);
  const L = T.del(A, B), g = G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));
  K.okna(G, A, B, { pozice: [L / 2], pocet: 1, sirka: L - 0.5, rady: [[0.1, 2.55]], sklo: '#3a2f2c', ram: null, parapet: false, sviti: 1, od: 0.04 });
  for (let i = 0; i < 4; i++) K.box(g, L * 0.3, L * 0.7, -0.12 + i * 0.03, 0.02, 0.1 + i * 0.2, 0.3 + i * 0.2, '#8e2b2b');
  K.okna(G, A, B, { pozice: [L * 0.29, L * 0.71], pocet: 2, sirka: L * 0.36, rady: [[2.8, 3.75]], sklo: '#cdb98a', ram: null, parapet: false, sviti: 1, od: 0.06 });
  for (const u of [0.12, L - 0.12]) K.box(g, u - 0.12, u + 0.12, -0.14, 0.02, 0, 4.2, T.BILA);
  K.box(g, 0, L, -0.14, 0.02, 2.55, 2.75, T.BILA); K.box(g, 0, L, -0.16, 0.02, 3.85, 4.0, T.BILA);
  // zadní křídlo podél krámků 2152 a 2153: pult se spádem ke skále
  const Z = [C, v(1522.32, 1079.68), v(1519.46, 1078.38), v(1523.86, 1068.17)], OM = '#d8ccb4';
  T.steny(Z, 3.9, OM);
  T.quad('X', [...Z[0], 3.9], [...Z[1], 3.9], [...Z[1], 4.45], [...Z[0], 4.45], OM);
  for (const [p, q] of [[Z[1], Z[2]], [Z[0], Z[3]]]) T.tri('X', [...q, 3.9], [...p, 3.9], [...p, 4.45], OM);
  T.plocha([...T.dal(Z[1], Z[2], 0.25), 3.88], [...T.dal(Z[0], Z[3], 0.25), 3.88], [...Z[0], 4.48], [...Z[1], 4.48], REZ, { krok: 0.55 });
  K.okna(G, Z[2], Z[3], { pocet: 3, sirka: 0.9, rady: [[1.7, 2.7]], sklo: T.SKLO, ram: T.BILA, ramS: 0.1 });
  // jižní blok
  const J = [Z[3], v(1522.13, 1067.44), v(1523.81, 1063.47), v(1529.18, 1065.75), D, C];
  T.steny(J, 4.3, OM); K.deska(G, J, 4.3, TM, { buf: 'R' }); K.rimsa(G, J, 4.22, 0.16, 0.12, '#8f5a4c');
  for (let i = 1; i < 9; i++) T.quad('R', [...T.mix(J[1], J[2], i / 9), 4.4], [...T.mix(J[1], J[2], i / 9 + 0.02), 4.4], [...T.mix(C, J[3], i / 9 + 0.02), 4.4], [...T.mix(C, J[3], i / 9), 4.4], '#653a32');
  K.okna(G, J[1], J[2], { pocet: 2, sirka: 0.9, rady: [[1.8, 2.8]], sklo: T.SKLO, ram: T.BILA, ramS: 0.1 });
}
