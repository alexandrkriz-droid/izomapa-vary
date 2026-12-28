// Dům Mariánskolázeňská 602: nízký okrový dům na východním konci řady, tmavě hnědé přízemí, dvě patra s úzkými bílými okny
// a hnědá střecha s mírným sklonem k ulici a přesahem okapu. Podle dvou vzdálených záběrů (01, 02), ortofota a laseru ČÚZK.
// Rámec G: s podél ulice od domu 698 k východu, t do svahu, h nad ulicí před domem.
export default function (M, K) {
  const ZED = '#b8935e', DET = '#d8bd8c', HNED = '#59443a', SKLO = '#454d55', STRECHA = '#6d4a3e', ZADNI = '#54423c', PLECH = ZADNI, BILA = '#e4e0d4';
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (p) => [p[0] - OX, p[1] - OY];
  const A0 = w([1535.64, 461.92]), B0 = w([1547.21, 456.71]), ANG = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]), L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
  const G = K.svet.sub(A0[0], A0[1], ANG, 14.5 - M.g), DNO = K.dno - (14.5 - M.g);   // h = výška nad 14.5 (úroveň ulice v mapě)
  const ul = (s) => K.vyskaF(G, s, -1.5);                            // chodník před průčelím (ulice v mapě stoupá k východu)
  // tělo domu pod střechou s profilem [[t, h], …]: stěny po hranách až ke střeše, střecha po pásech
  const vyskaT = (R, t) => { if (t <= R[0][0]) return R[0][1]; for (let i = 1; i < R.length; i++) if (t <= R[i][0]) return R[i - 1][1] + (R[i][1] - R[i - 1][1]) * (t - R[i - 1][0]) / (R[i][0] - R[i - 1][0]); return R[R.length - 1][1]; };
  const orez = (P, t, k) => { const o = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length], da = (a[1] - t) * k, db = (b[1] - t) * k; if (da >= 0) o.push(a); if (da * db < 0) { const u = da / (da - db); o.push([a[0] + (b[0] - a[0]) * u, t]); } }); return o; };
  const telo = (P, R, barvaZdi, barvyStrech) => {
    P.forEach((a, i) => {
      const b = P[(i + 1) % P.length], c = barvaZdi(i), us = [0, 1];
      for (const [t] of R) if ((a[1] - t) * (b[1] - t) < 0) us.push((t - a[1]) / (b[1] - a[1]));
      us.sort((x, y) => x - y);
      for (let j = 0; j + 1 < us.length; j++) { const p = us[j], q = us[j + 1], X = [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p], Y = [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; K.quad('X', G, [...X, DNO], [...Y, DNO], [...Y, vyskaT(R, Y[1])], [...X, vyskaT(R, X[1])], c); }
    });
    for (let i = 0; i + 1 < R.length; i++) {
      const Q = orez(orez(P, R[i][0], 1), R[i + 1][0], -1); if (Q.length < 3) continue;
      const hh = [R[i][1], R[i + 1][1]], aw = [1, G.P(0, 0, Math.max(...hh))[1], G.P(0, 0, Math.min(...hh))[1], 0];
      for (let j = 1; j + 1 < Q.length; j++) K.tri('R', G, ...[Q[0], Q[j], Q[j + 1]].map((q) => [q[0], q[1], vyskaT(R, q[1]) + 0.03]), barvyStrech[i], barvyStrech[i] === PLECH ? undefined : aw);
    }
  };
  const okno = (u, h0, h1, o = {}) => K.okna(G, [0, 0], [L, 0], { pozice: [u], pocet: 1, sirka: 1.05, rady: [[h0, h1]], sklo: SKLO, ram: DET, ramS: 0.14, pricle: '#eceae2', sviti: 0.3, ...o });
  // otvor v přízemí stojící na chodníku (kde je ulice výš, je nižší)
  const vchod = (u, sir, h1, o = {}) => { const h0 = Math.max(0, ul(u)) + (o.sokl || 0.02); if (h1 - h0 > 0.7) okno(u, h0, h1, { sirka: sir, parapet: false, pricle: null, ...o }); };
  const OKAP = 9.7, R = [[0, OKAP], [5.4, 12.3], [11.2, 11.5]];
  const P = K.ccw(M.budovy[0].p.map(([x, y]) => G.st(x, y)));
  telo(P, R, (i) => { const a = P[i], b = P[(i + 1) % P.length]; return a[1] < 0.5 && b[1] < 0.5 ? ZED : K.sv(ZED, 0.93); }, [STRECHA, ZADNI]);

  // ---------- průčelí ----------
  K.box(G, 0, L, -0.08, 0, DNO, 3.5, HNED); K.box(G, -0.02, L + 0.02, -0.25, 0, 3.5, 3.75, K.sv(HNED, 1.25));
  for (const [u, s, c] of [[1.8, 1.8, '#3a322e'], [4.8, 2.0, '#3a322e'], [7.4, 1.2, '#46342a'], [10.3, 2.0, '#3a322e']]) vchod(u, s, 2.9, { sklo: c, ram: K.sv(HNED, 1.35), ramS: 0.12, od: 0.12, sviti: 0.2 });
  const OSY = [1.5, 4.2, 6.75, 7.75, 10.9];
  for (const u of OSY) for (const h of [4.5, 7.2]) okno(u, h, h + 1.7, { sirka: 0.75, ram: BILA, ramS: 0.1, pricle: BILA });
  K.box(G, 0, L, -0.12, 0, 6.55, 6.7, DET);
  // přesah okapu
  { const d = 0.65, h = OKAP - d * 2.6 / 5.4; K.quad('R', G, [-0.2, -d, h + 0.05], [L + 0.2, -d, h + 0.05], [L + 0.2, 0.02, OKAP + 0.05], [-0.2, 0.02, OKAP + 0.05], STRECHA); K.box(G, -0.2, L + 0.2, -d, 0, h - 0.18, h + 0.03, K.sv(ZADNI, 0.8)); }
  // komíny, východní a zadní strana odhadem
  K.box(G, 3.0, 3.8, 6.6, 7.2, 11.4, 13.4, '#9a7458', { top: '#5d4a40' }); K.box(G, 9.4, 10.1, 7.6, 8.2, 11.2, 13.0, '#9a7458', { top: '#5d4a40' });
  K.okna(G, [L, 0], [L, 11.1], { pocet: 3, okraj: 1.8, sirka: 0.8, rady: [[4.5, 6.2], [7.2, 8.9]], sklo: SKLO, ram: BILA, ramS: 0.1, vynech: [2] });
  K.okna(G, [L, 11.1], [0, 11.1], { pocet: 4, okraj: 1.4, sirka: 0.8, rady: [[7.2, 8.9]], sklo: SKLO, ram: BILA, ramS: 0.1 });
}
