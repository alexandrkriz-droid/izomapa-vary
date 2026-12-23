// Lázeňská 2066: patrový „hrázděný“ domek hned jižně od čp. 544 – světle béžové bednění s laťovými kříži, dole výlohy, v patře
// bílá okna, nízký štít nad středem průčelí, šedá plechová střecha (na severu valba, na jihu žlutý štít); na jihu k němu patří dva
// nízké přízemní krámky pod společnou tmavě šedou střechou. Podle fotky 01 (z ulice), 02–05 (shora), Commons 074, 095, ortofota a laseru.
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
  const T = rada(M, K, [[1507.5, 1113.8], [1512.2, 1109.8], [1517.0, 1105.0]]), { G, v, mix, dal, del } = T;
  const BEZ = '#c8b592', LAT = '#efe5ce', ZL = '#e3d5a6', PLECH = '#8e979e';
  // nízké krámky na jihu (dva díly z dat, jedna střecha)
  const S = [v(1518.96, 1099.74), v(1514.67, 1105.68), v(1509.91, 1102.52), v(1513.4, 1096.75)];
  T.steny(S, 3.6, '#e4dccb'); T.podel(S, 3.6, 4.7, '#e4dccb', ['#73767a', '#6a6c70'], { sablony: true, hreben: '#8b8e92' });
  T.vyloha(S[0], S[1], { n: 3, barva: '#5b4636', dvere: 1, vrch: 3.3 });
  // patrový domek: půdorys, okap, hřeben
  const E = [v(1514.67, 1105.68), v(1511.08, 1109.36), v(1506.76, 1112.98), v(1502.9, 1115.6)], N2 = v(1499.64, 1111.9), N1 = v(1499.72, 1109.76), Z = v(1508.97, 1101.72);
  const P = [...E, N2, N1, Z], he = 5.9, hr = 7.4;
  K.hranol(G, P, T.DNO, 0.5, T.SOKL, { vicko: false });
  for (let i = 0; i < P.length; i++) T.quad('X', [...P[i], 0.5], [...P[(i + 1) % P.length], 0.5], [...P[(i + 1) % P.length], he], [...P[i], he], i < 3 ? BEZ : ZL);
  const R0 = mix(E[0], Z, 0.5), Ra = v(1507.6, 1107.6), Rb = v(1503.7, 1110.9);
  T.tri('X', [...Z, he], [...E[0], he], [...R0, hr - 0.05], ZL);
  const O = K.odsad(P, 0.45).map((p) => [...p, he - 0.12]), r0 = [...dal(Ra, R0, 0.35), hr], ra = [...Ra, hr], rb = [...Rb, hr], op = { krok: 0.6, drazka: '#79828a' };
  T.plocha(O[0], O[1], ra, r0, PLECH, op); T.plocha(O[1], O[2], rb, ra, PLECH, op); 
  T.tri('R', O[2], O[3], rb, PLECH); T.tri('R', O[3], O[4], rb, K.sv(PLECH, 0.95)); T.tri('R', O[4], O[5], rb, PLECH);
  T.tri('R', O[5], ra, rb, K.sv(PLECH, 1.05)); T.plocha(O[5], O[6], r0, ra, K.sv(PLECH, 1.05), op);
  K.tram(G, r0, ra, 0.22, 0.1, '#a3abb1'); K.tram(G, ra, rb, 0.22, 0.1, '#a3abb1');
  // nízký štít nad středem průčelí
  const a = mix(E[1], E[2], 0.02), b = mix(E[1], E[2], 0.98), m = mix(a, b, 0.5), vz = mix(m, Ra, 0.0), hv = he + 1.25, k = [E[2][1] - E[1][1], -(E[2][0] - E[1][0])].map((q) => q / del(E[1], E[2]));
  const ven = (p, d) => [p[0] + k[0] * d, p[1] + k[1] * d];
  T.tri('X', [...ven(a, 0.03), he - 0.1], [...ven(b, 0.03), he - 0.1], [...ven(vz, 0.03), hv - 0.05], BEZ);
  const pq = [...ven(m, 0.55), hv], zq = [...ven(m, -3.0), hv];
  for (const [p, s] of [[a, -1], [b, 1]]) { const q = [p[0] + (E[2][0] - E[1][0]) * 0.07 * s, p[1] + (E[2][1] - E[1][1]) * 0.07 * s]; T.plocha([...ven(q, 0.55), he - 0.2], [...ven(q, -0.2), he - 0.05], zq, pq, PLECH); K.tram(G, [...ven(q, 0.55), he - 0.2], pq, 0.1, 0.2, '#ece4d2'); }
  // laťové „hrázdění“, okna a výlohy
  for (let i = 0; i < 3; i++) {
    const A = E[i], B = E[i + 1], L = del(A, B), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L], p = (u, h) => { const q = mix(A, B, u / L); return [q[0] + n[0] * 0.05, q[1] + n[1] * 0.05, h]; };
    const lat = (u0, h0, u1, h1) => { const l = Math.hypot(u1 - u0, h1 - h0), x = -(h1 - h0) / l * 0.08, y = (u1 - u0) / l * 0.08; T.quad('X', p(u0 - x, h0 - y), p(u1 - x, h1 - y), p(u1 + x, h1 + y), p(u0 + x, h0 + y), LAT); };
    const o0 = L / 2 - 1.05, o1 = L / 2 + 1.05;
    for (const h of [0.6, 3.35, 3.95, 5.8]) lat(0, h, L, h);
    for (const u of [0.1, o0, o1, L - 0.1]) lat(u, 3.35, u, 5.8);
    for (const [x0, x1] of [[0.1, o0], [o1, L - 0.1]]) { lat(x0, 3.95, x1, 5.8); lat(x0, 5.8, x1, 3.95); }
    for (let j = 0; j < 6; j++) lat(L * j / 6, 3.38, L * (j + 1) / 6, 3.92);
    const w = i === 1 ? 1.5 : 2.6, uu = i === 1 ? L * 0.72 : L / 2;
    for (const [x0, x1] of i === 1 ? [] : [[0.1, uu - w / 2 - 0.15], [uu + w / 2 + 0.15, L - 0.1]]) { lat(x0, 0.6, x1, 3.35); lat(x1, 0.6, x0, 3.35); }
    K.okna(G, A, B, { pozice: [uu], pocet: 1, sirka: w, rady: [[0.95, 3.05]], sklo: T.SKLO, ram: '#4d4a46', ramS: 0.1, parapet: false, sviti: 0.8, od: 0.07 });
    if (i === 1) K.dvere(G, A, B, L * 0.3, 1.2, 3.0, { h0: 0.5, barva: '#33302e', ram: '#4d4a46', ramS: 0.1, od: 0.07 });
    K.okna(G, A, B, { pozice: [L / 2], pocet: 1, sirka: 1.7, rady: [[4.15, 5.5]], sklo: T.SKLO, ram: T.BILA, ramS: 0.13, pricle: true, od: 0.07 });
  }
  // dvorní strana: pár oken ve žluté omítce
  K.okna(G, N1, Z, { pocet: 3, sirka: 1.0, rady: [[4.0, 5.3]], sklo: T.SKLO, ram: T.BILA, ramS: 0.12 });
}
