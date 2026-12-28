// Ondřejská 1073: okrový nájemní dům v horní západní řadě, o dvě patra vyšší než jižní soused 667. Osy 2-1-2, trojúhelníkové frontony,
// 5 vikýřů s oblouky, tmavě šedá střecha, vysoký světle šedofialový jižní štít s komínovým tělesem; do ulice šedá fasáda se štítem.
// Podle fotek 126, 128, 130 (západ), 096 a 124 (ulice) a laseru (hřeben 431,1 m n. m.).
export default function (M, K) {
  const ZED = '#c9ad77', RIM = '#a68f62', SEDA = '#b3b0b4', STIT = '#d3d0db';
  const D = dum(M, K, { rohy: [[1411.15, 1431.21], [1415.98, 1420.81], [1426.42, 1425.62], [1421.53, 1436.04]], E: 27.2, H: 30.9, zdi: [ZED, STIT, SEDA, SEDA],
    str: '#4a4d54', rim: RIM, rimV: '#8f8c92', ram: '#ddcda6', kordony: [23.45, 19.95, 16.3, 13.2] });
  const us = [1.55, 3.05, 5.73, 8.4, 9.9], R = [[24.1, 26.1], [20.6, 22.7], [16.9, 19.0], [13.6, 15.5]];
  D.okna(D.Z, us, R);
  D.nad(D.Z, 5.73, 1.6, 22.85, 'troj'); for (const u of [2.3, 9.15]) { D.nad(D.Z, u, 3.1, 22.85, 'rim'); D.nad(D.Z, u, 3.2, 19.15, 'troj'); D.nad(D.Z, u, 3.1, 26.2, 'rim', '#b9a274'); }
  D.nad(D.Z, 5.73, 1.6, 19.15, 'troj');
  for (const u of us) K.box(D.G, u - 0.6, u + 0.6, -0.05, 0, 16.5, 16.72, '#d9c793');
  for (const u of [1.3, 3.5, 5.75, 8.0, 10.2]) D.vikyr(D.Z, u, 1.3, 1.7, 'obl', { zed: '#cdb583', ram: '#b39a68', lem: '#a68f62', rv: 0.35 });
  // jižní štít nad nižším domem 667: komínové těleso
  const J = D.J; K.box(J.U, 3.9, 5.1, -0.45, 0, 20.5, 31.6, '#d9d7df', { top: '#8a8a90' }); K.box(J.U, 3.8, 5.2, -0.5, 0.3, 31.3, 31.6, '#a9a7ad');
  D.pozarni(J, '#c6c3cd');
  const vs = [1.6, 3.6, 5.75, 7.9, 9.9]; D.okna(D.V, vs, R.slice(0, 3), { ram: '#c6c3c8' }); for (const u of vs) { D.nad(D.V, u, 1.5, 22.85, 'rim', '#8f8c92'); D.nad(D.V, u, 1.5, 19.15, 'rim', '#8f8c92'); }
  D.dvere(D.V, 5.75, 1.3); K.box(D.V.U, 4.4, 7.1, 0.1, 4, 27, 28.9, SEDA); K.stit(D.V.U, [4.2, 0.15], [7.3, 0.15], 27.1, 3.2, SEDA, 'vlna', { tl: 0.3 }); for (const u of [2.0, 9.5]) D.vikyr(D.V, u, 1.3, 1.6, 'troj', { zed: SEDA });
  for (const k of [0.3, 0.42]) D.komin(k, 0.42, 0.5, 0.5, 0.4, '#c9c4ba'); D.komin(0.08, 0.5, 1.0, 0.8, 0.8, '#8f4c38'); D.komin(0.93, 0.62, 0.8, 0.8, 0.7, '#d2cfd4');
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
