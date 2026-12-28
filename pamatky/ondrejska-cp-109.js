// Ondřejská 109: bělorůžový dům se středním třístranným arkýřem, nad ním barokizující štít s oblým vrcholem a balkonkem,
// po stranách dva vikýře s oblými stříškami, černá střecha. V datech mapy měl falešně nízkou výšku.
// Podle fotek 129 a 127 (západ), ortofota (arkýř je i v půdorysu) a laseru (hřeben ~414 m n. m.).
export default function (M, K) {
  const ZED = '#ead8d5', BILA = '#f5f0ec', CERNA = '#3f4248';
  const D = dum(M, K, { rohy: [[1448.34, 1322.45], [1452.45, 1314.6], [1461.82, 1319.66], [1456.52, 1330.04]], E: 25.8, H: 29.2, zdi: [ZED, ZED, '#e4d2cc', ZED],
    str: CERNA, rim: BILA, rimV: '#b9aca8', ram: BILA, kordony: [21.75, 18.15, 14.6] });
  const L = D.L, us = [1.45, 7.35], c = 4.4, R = [[22.4, 24.4], [18.75, 20.85], [15.15, 17.2], [11.7, 13.6]];
  D.okna(D.Z, us, R, { pricle: '#f5f0ec' }); for (const u of us) { D.nad(D.Z, u, 1.5, 21.0, 'seg'); D.nad(D.Z, u, 1.5, 17.35, 'seg'); D.nad(D.Z, u, 1.4, 24.55, 'rim'); }
  // arkýř
  const P = [[c - 1.75, 0.1], [c - 1.05, -0.95], [c + 1.05, -0.95], [c + 1.75, 0.1]];
  K.hranol(D.G, P, D.DNO, 25.75, ZED, { vicko: BILA });
  for (const h of [21.75, 18.15, 14.6]) K.rimsa(D.G, P, h, 0.18, 0.12, BILA); K.rimsa(D.G, P, 25.35, 0.45, 0.25, BILA);
  for (let i = 0; i < 3; i++) K.okna(D.G, P[i], P[i + 1], { pocet: 1, sirka: i === 1 ? 1.15 : 0.6, rady: R, sklo: '#4a5560', ram: BILA, ramS: 0.12, pricle: i === 1 ? BILA : null, parapet: true });
  { const U = D.G.sub(0, -0.95, 0), w = { U }; D.nad(w, c, 1.6, 21.0, 'seg'); D.nad(w, c, 1.6, 17.35, 'seg'); }
  // štít s oblým vrcholem, slepé okno a balkonek
  const s0 = c - 1.95, H = [[0, 25.7], [3.9, 25.7], [3.9, 26.5], [3.4, 26.9], [3.25, 28.3], [3.45, 28.5], [2.95, 28.75], [2.8, 29.3], [2.4, 29.65], [1.95, 29.75], [1.5, 29.65], [1.1, 29.3], [0.95, 28.75], [0.45, 28.5], [0.65, 28.3], [0.5, 26.9], [0, 26.5]];
  K.profil(D.G, [s0, 0], [s0 + 3.9, 0], H, 0.3, ZED, { od: -0.25 }); K.lem(D.G, [s0, 0], [s0 + 3.9, 0], H.slice(2), BILA, 0.14, 0.45, -0.3);
  K.box(D.G, c - 1.25, c + 1.25, 0.2, 5.2, 25.7, 28.4, ZED, { top: CERNA });
  K.okna(D.G, [s0, 0], [s0 + 3.9, 0], { pozice: [1.95], pocet: 1, sirka: 1.9, rady: [[26.2, 27.9]], od: 0.08, sklo: '#d9d2cf', ram: BILA, ramS: 0.12, parapet: false, sviti: 0 });
  K.box(D.G, c - 1.3, c + 1.3, -0.95, -0.88, 25.8, 26.5, BILA); K.box(D.G, c - 1.3, c - 1.23, -0.9, 0, 25.8, 26.5, BILA); K.box(D.G, c + 1.23, c + 1.3, -0.9, 0, 25.8, 26.5, BILA);
  for (const u of [1.2, 7.6]) D.vikyr(D.Z, u, 1.3, 1.65, 'obl', { zed: BILA, ram: BILA, bok: '#d9ccc8', lem: BILA, rv: 0.4, so: 0.7 });
  const vs = [1.6, 4.4, 7.2, 10.0]; D.okna(D.V, vs, R.slice(0, 3)); for (const u of vs) D.nad(D.V, u, 1.4, 21.0, 'seg'); D.dvere(D.V, vs[1], 1.6); for (const u of [3.0, 8.6]) D.vikyr(D.V, u, 1.4, 1.5, 'obl', { zed: '#e4d2cc' });
  D.komin(0.93, 0.55, 0.9, 0.9, 0.8, '#b5aca2');
}

// ---------- pomocné tvary (řadový dům ve svahu: rámec G má h = absolutní výška mapy, s podél západního průčelí od S k J, t k ulici)
function dum(M, K, c) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, R4 = c.rohy.map(([x, y]) => [x - OX, y - OY]);
  const G = K.ramec(R4[0][0], R4[0][1], 0, Math.atan2(R4[1][1] - R4[0][1], R4[1][0] - R4[0][0]));
  const [a, b, d, e] = R4.map(([x, y]) => G.st(x, y));                                  // SZ, JZ, JV, SV roh
  const teren = (s, t) => K.vyskaF(G, s, t), DNO = Math.min(M.b, ...[a, b, d, e].map(([s, t]) => teren(s, t)), teren(a[0], -1), teren(b[0], -1)) - 1;
  const mezi = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k), { E, H } = c, L = b[0];
  const smer = (p, q) => G.sub(p[0], p[1], Math.atan2(q[1] - p[1], q[0] - p[0])), del = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  const Z = { A: a, B: b, U: G, L }, V = { A: d, B: e, U: smer(d, e), L: del(d, e) }, J = { A: b, B: d, U: smer(b, d), L: del(b, d) }, S = { A: e, B: a, U: smer(e, a), L: del(e, a) };
  [Z, J, V, S].forEach((w, i) => { w.D = (i % 2 ? L : (J.L + S.L) / 2); K.quad('X', G, [...w.A, DNO], [...w.B, DNO], [...w.B, E], [...w.A, E], c.zdi[i]); });
  // sedlová střecha s hřebenem podél ulice (rohy sdílené se sousedy), c.zvalb = zvalbený severní štít
  const p = 0.4, sk = (H - E) / ((J.L + S.L) / 4), r0 = [...mezi(a, e, 0.5), H], r1 = [...mezi(b, d, 0.5), H], [o0, o1] = c.presah || [0, 0];
  const a_ = [a[0] - o0, a[1] - p, E - p * sk], b_ = [b[0] + o1, b[1] - p, E - p * sk], ud = G.st(...V.U.xy(-o1, -p)), ue = G.st(...V.U.xy(V.L + o0, -p));
  const d_ = [...ud, E - p * sk], e_ = [...ue, E - p * sk], aw = [1, H, E, 0]; r0[0] -= o0; r1[0] += o1;
  if (c.zvalb) {
    const k = 0.55, f = mezi(a_, r0, k), g = mezi(e_, r0, k), q = mezi(r0, r1, 0.2);
    K.quad('R', G, a_, b_, r1, f, c.str, aw); K.tri('R', G, f, r1, q, c.str, aw); K.quad('R', G, d_, e_, g, r1, c.str, aw); K.tri('R', G, g, q, r1, c.str, aw); K.tri('R', G, g, f, q, c.str, aw);
    const fz = mezi([...a, E], r0, k), gz = mezi([...e, E], r0, k); K.quad('X', G, [...e, E], [...a, E], fz, gz, c.zdi[3]);
  } else { K.quad('R', G, a_, b_, r1, r0, c.str, aw); K.quad('R', G, d_, e_, r0, r1, c.str, aw); K.tri('X', G, [...e, E], [...a, E], [...mezi(a, e, 0.5), H - 0.05], c.zdi[3]); }
  K.tri('X', G, [...b, E], [...d, E], [...mezi(b, d, 0.5), H - 0.05], c.zdi[1]);
  // hlavní římsa se žlabem, kordony
  const pas = (w, h, v, k, col) => K.box(w.U, 0, w.L, -k, 0, h, h + v, col);
  for (const w of [Z, V]) { const q = w === V ? c.rimV || c.rim : c.rim; pas(w, E - 0.6, 0.25, 0.18, q); pas(w, E - 0.35, 0.3, 0.38, q); }
  for (const h of c.kordony || []) pas(Z, h, 0.18, 0.12, c.rim);
  // střecha v místě t od okapu
  const okna = (w, us, rady, o = {}) => K.okna(G, w.A, w.B, { pozice: us, pocet: us.length, rady, sirka: 1.05, sklo: '#4a5560', ram: c.ram, ramS: 0.13, pricle: '#eeeae0', parapet: true, ...o });
  // nadokenní ozdoba: 'troj' štítek, 'seg' oblouk, 'rim' římsa; u = střed, sir = šířka, h = spodek
  const nad = (w, u, sir, h, typ, col = c.rim) => {
    const U = w.U, x = sir / 2;
    if (typ === 'rim') { K.box(U, u - x, u + x, -0.2, 0, h, h + 0.2, col); return; }
    const v = Math.min(0.75, 0.25 + sir * 0.16), P = typ === 'troj' ? [[0, 0], [sir, 0], [x, v]] : [[0, 0], [sir, 0], ...[1, 2, 3, 4, 5].map((i) => [sir * (1 - i / 6), Math.sin(Math.PI * i / 6) * v + 0.1])];
    K.profil(U, [u - x, 0], [u + x, 0], P.map(([q, z]) => [q, h + z]), 0.18, col, { od: 0 });
    if (typ === 'troj') K.profil(U, [u - x, 0], [u + x, 0], [[sir * 0.22, h + 0.1], [sir * 0.78, h + 0.1], [x, h + v * 0.72]], 0.03, K.sv(col, 0.78), { od: 0.18 });
  };
  // vikýř: typ 'troj' (sedlová stříška) | 'obl' (oblouková) | 'pult' (plochá), n oken vedle sebe
  const vikyr = (w, u, sir, v, typ, o = {}) => {
    const U = w.U, x = sir / 2, t0 = o.t0 ?? 0.3, h0 = E + sk * t0 - 0.15, h1 = E + sk * t0 + v, T = (h) => Math.min(w.D / 2, (h - E) / sk + 0.1), zed = o.zed || c.zdi[0], st = o.str || c.str, n = o.n || 1, bok = o.bok || K.sv(st, 0.85);
    K.box(U, u - x, u + x, t0 + 0.05, T(h1), h0, h1, bok); K.box(U, u - x, u + x, t0, t0 + 0.1, h0, h1, zed);
    const so = o.so ?? Math.min(1.0, sir / n * 0.66);
    K.okna(U, [u - x, t0], [u + x, t0], { pozice: Array.from({ length: n }, (_, i) => sir * (i + 0.5) / n), pocet: n, sirka: so, rady: [[h0 + 0.35, h1 - 0.18]], sklo: o.sklo || '#4a5560', ram: o.ram || null, ramS: 0.1, pricle: o.pricle === undefined ? '#eeeae0' : o.pricle, parapet: false });
    if (typ === 'pult') { K.quad('R', U, [u - x - 0.15, t0 - 0.2, h1], [u + x + 0.15, t0 - 0.2, h1], [u + x + 0.15, T(h1 + 0.4), h1 + 0.35], [u - x - 0.15, T(h1 + 0.4), h1 + 0.35], st); return; }
    const rv = o.rv ?? sir * (typ === 'obl' ? 0.32 : 0.28);
    if (typ === 'troj') {
      const t1 = T(h1 + rv), y = t0 - 0.2, q = x + 0.18, z = h1 - 0.1;
      K.quad('R', U, [u - q, y, z], [u, y, h1 + rv], [u, t1, h1 + rv], [u - q, t1, z], st); K.quad('R', U, [u, y, h1 + rv], [u + q, y, z], [u + q, t1, z], [u, t1, h1 + rv], st);
      K.tri('X', U, [u - x, t0, h1], [u + x, t0, h1], [u, t0, h1 + rv * 0.95], zed); K.lem(U, [u - q, t0], [u + q, t0], [[0, z], [q, h1 + rv], [2 * q, z]], o.lem || c.rim, 0.12, 0.22, 0);
    } else {
      const m = 6, q = x + 0.1, B = Array.from({ length: m + 1 }, (_, i) => [u - q * Math.cos(Math.PI * i / m), h1 + rv * Math.sin(Math.PI * i / m)]);
      for (let i = 0; i < m; i++) { const [s0, z0] = B[i], [s1, z1] = B[i + 1]; K.quad('R', U, [s0, t0 - 0.15, z0], [s1, t0 - 0.15, z1], [s1, T(z1), z1], [s0, T(z0), z0], st); K.tri('X', U, [u, t0 - 0.02, h1], [s0, t0 - 0.02, z0], [s1, t0 - 0.02, z1], zed); }
      K.lem(U, [u - q, t0], [u + q, t0], B.map(([s, z]) => [s - u + q, z]), o.lem || c.rim, 0.13, 0.2, 0);
    }
  };
  // komín: poloha podél (k 0–1) a napříč (kt 0–1 od západu), výška nad hřeben
  const komin = (k, kt, w, dl, v, col) => { const [s, t] = mezi(mezi(a, b, k), mezi(e, d, k), kt), h = E + (H - E) * (1 - Math.abs(kt - 0.5) * 2); K.box(G, s - w / 2, s + w / 2, t - dl / 2, t + dl / 2, h - 1, H + v, col); K.box(G, s - w / 2 - 0.08, s + w / 2 + 0.08, t - dl / 2 - 0.08, t + dl / 2 + 0.08, H + v, H + v + 0.14, K.sv(col, 0.75)); };
  // požární zeď vytažená nad střechu na jižním (J) nebo severním štítu
  const pozarni = (w, col) => { const r = w === J ? mezi(b, d, 0.5) : mezi(a, e, 0.5); for (const q of [w.A, w.B]) K.tram(G, [...q, E + 0.1], [...r, H + 0.1], 0.35, 0.5, col); };
  const dvere = (w, u, h = 2.3, barva = '#5a4030', sir = 1.2) => { const [s, t] = G.st(...w.U.xy(u, -0.8)), z = teren(s, t); K.okna(G, w.A, w.B, { pozice: [u], pocet: 1, sirka: sir, rady: [[z - 0.2, z + h]], sklo: barva, ram: c.ram, ramS: 0.2, parapet: false, sviti: 0 }); };
  return { G, Z, J, V, S, L, E, H, sk, okna, nad, vikyr, komin, pozarni, pas, dvere, teren, DNO };
}
