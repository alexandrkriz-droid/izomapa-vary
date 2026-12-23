// Zámecký vrch, úzký dům bez adresy (oid 44a49565) mezi č. p. 2085 (S) a č. p. 417 (J). Střecha do uličky (V) plynule navazuje na
// č. p. 417: stejná tmavá krytina, hřeben, vikýřky nad okapem i střešní okna; za hřebenem nižší plochá šedá střecha.
// Fotka není: fasáda (o něco světlejší a šedší než 417, tři osy) je odhad. Střecha podle ortofota; laser je starší než stavba
// (3 body), výška hřebene je proto převzatá od č. p. 417.
export default function (M, K) {
  const DL = 5.6;
  // ---------- pomůcky: světové souřadnice, výšky v m n. m. − 390 (laser) posunuté o DL na zjednodušený terén mapy ----------
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, S = K.svet;
  const w = ([x, y]) => [x - OX, y - OY], e = (v) => v - 2.6 + DL - M.g;
  const D = Math.min(K.dno, ...M.budovy[0].p.map(([x, y]) => K.vyska(x, y) - M.g - 0.8));
  const mid = (A, B, k = 0.5) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
  const seg = (A, B) => { const a = w(A), b = w(B), L = Math.hypot(b[0] - a[0], b[1] - a[1]); return { L, G: S.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0])) }; };
  // hranol z obrysu [x, y] (proti směru hodin), h0 = null = pod terén
  const hr = (P, h0, h1, col, o = {}) => K.hranol(S, P.map(w), h0 === null ? D : e(h0), e(h1), col, { vicko: false, ...o });
  // střešní plocha z bodů [x, y, výška], normála vždy nahoru
  const pl = (Q, col, tas = true) => {
    const q = Q.map(([x, y, h]) => [...w([x, y]), e(h)]), top = Math.max(...q.map((p) => p[2])), low = Math.min(...q.map((p) => p[2]));
    const aw = tas ? [1, S.P(0, 0, top)[1], S.P(0, 0, low)[1], 0] : [0, 0, 0, 0];
    for (let i = 1; i + 1 < q.length; i++) {
      const [a, b, c] = [q[0], q[i], q[i + 1]], n = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      if (Math.abs(n) > 1e-6) K.tri('R', S, a, n > 0 ? b : c, n > 0 ? c : b, col, aw);
    }
  };
  // svislá stěna mezi A a B pod lomenou horní hranou: prof = [[u, výška], …], spodek h0
  const st = (A, B, h0, prof, col, tl = 0.02, od = 0) => { const { L, G } = seg(A, B); K.profil(G, [0, 0], [L, 0], [[0, e(h0)], [L, e(h0)], ...prof.slice().reverse().map(([u, h]) => [u, e(h)])], tl, col, { od }); };
  // kvádr na stěně A -> B: u0..u1 podél, od −ven do +dovnitř
  const bx = (A, B, u0, u1, ven, dov, h0, h1, col, o) => { const { G } = seg(A, B); K.box(G, u0, u1, -ven, dov, e(h0), e(h1), col, o); };
  const pas = (A, B, h, v, p, col) => bx(A, B, -p * 0.5, seg(A, B).L + p * 0.5, p, 0.02, h, h + v, col);
  // okna: osy = pole vzdáleností od A nebo počet; řady pod terénem se vynechají
  const ok = (A, B, osy, sirka, rady, o = {}) => {
    const { L, G } = seg(A, B), U = Array.isArray(osy) ? osy : Array.from({ length: osy }, (_, i) => L * (i + 0.5) / osy);
    for (const u of U) for (const [h0, h1] of rady) {
      if (e(h0) < K.vyskaF(G, u, -0.6) + 0.35 && !o.vzdy) continue;
      K.okna(G, [0, 0], [L, 0], { pozice: [u], pocet: 1, sirka, rady: [[e(h0), e(h1)]], sklo: '#3b4552', ramS: 0.13, parapet: false, sviti: 0.3, ...o });
    }
  };
  const deska = (P, h, col, B = 'R') => K.deska(S, P.map(w), e(h), col, { buf: B });
  const SV = [1410.11, 1128.87], J = [1411.52, 1123.01], P = [SV, [1404.21, 1126.14], [1400.04, 1124.97], [1400.9, 1120.76], J];
  const ZED = '#d3cdbb', BILA = '#efe9da', SOKL = '#99907f', PART = '#b9b09c', BRID = '#5b5754', PLOCHA = '#8d8a87', RAM = '#f1ede4';
  const HE = 32.3, HV = 38.7, HP = 36.0, th = 7.0, { L, G } = seg(J, SV);
  hr(P, null, 14.6, SOKL); hr(P, 14.6, 18.0, PART); hr(P, 18.0, HE, ZED);
  // hřeben rovnoběžně s uličkou ve vzdálenosti th
  const R0 = [1404.68, 1121.56], R1 = [1403.8, 1126.0], q = (p, h) => [...p, h], dx = [0.34, 0.08];
  const pred = [SV, R1, R0, J], zad = [R1, [1400.04, 1124.97], [1400.9, 1120.76], R0];
  hr(zad, HE, HP, ZED); deska(zad, HP, PLOCHA);
  for (const [a, b, c] of [[R0, J, 0], [SV, R1, 1]]) { const Lb = seg(a, b).L; st(a, b, HE - 0.1, c ? [[0, HE], [Lb, HV - 0.1]] : [[0, HV - 0.1], [Lb, HE]], ZED); }
  hr([R1, R0, [R0[0] + 0.2, R0[1] + 0.04], [R1[0] + 0.2, R1[1] + 0.04]], HP, HV - 0.05, '#9a948c');
  pl([[J[0] + dx[0], J[1] + dx[1], HE - 0.3], [SV[0] + dx[0], SV[1] + dx[1], HE - 0.3], q(R1, HV), q(R0, HV)], BRID);
  // průčelí do uličky
  pas(J, SV, 17.8, 0.3, 0.2, BILA); pas(J, SV, HE - 0.5, 0.5, 0.4, BILA);
  ok(J, SV, [1.1, 3.0, 4.9], 1.0, [[18.7, 20.5], [22.1, 23.9], [25.4, 27.2], [28.7, 30.4]], { ram: BILA, pricle: RAM, parapet: true }); ok(J, SV, [3.0], 2.4, [[14.8, 17.2]], { ram: BILA, sklo: '#2c343e', vzdy: 1, sviti: 0.7 });
  for (const s of [1.0, 3.0, 5.0]) { K.box(G, s - 0.55, s + 0.55, 0.25, 2.2, e(HE), e(HE + 1.6), BRID, { top: '#7a7f84' }); K.okna(G, [s - 0.55, 0.25], [s + 0.55, 0.25], { pocet: 1, sirka: 0.75, rady: [[e(HE + 0.3), e(HE + 1.4)]], sklo: '#3b4552', ram: RAM, ramS: 0.09, parapet: false }); }
  { const T = (u, k) => { const a = mid([J[0], J[1]], SV, u), b = mid(R0, R1, u); return [...mid(a, b, k), HE + (HV - HE) * k + 0.12]; }; for (const u of [0.2, 0.62]) pl([T(u, 0.47), T(u + 0.15, 0.47), T(u + 0.15, 0.62), T(u, 0.62)], '#a9bfc4', false); }
  // zadní okna nad svahem
  ok([1400.04, 1124.97], [1400.9, 1120.76], [2.1], 1.3, [[26.4, 28.2], [29.8, 31.6], [33.0, 34.9]], { ram: BILA, pricle: RAM });
  { const [s, t] = w([1402.6, 1123.6]); K.box(S, s - 0.5, s + 0.5, t - 0.4, t + 0.4, e(HP), e(HP + 0.8), '#c5c3be'); }
}
