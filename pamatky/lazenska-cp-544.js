// Lázeňská 12/544: jižní konec souvislé řady, žlutokrémový dům o třech osách. Pásová rustika v parteru, segmentové frontony v 1. patře
// a trojúhelníkové štítky ve 2. patře, silná římsa a tmavá strmá střecha se třemi vikýři. Volná jižní štítová zeď je hladká, téměř bílá,
// s jedním sloupcem oken blíž k ulici (ulice/lazenska 148) – z mapy je nejvíc vidět právě ona.
// Podle fotek z Commons (01 parter, 02 z dálky, ulice/lazenska 148 jižní štít a sklon střechy) a ortofota; laser tu nemá body.
// Rámec G: s podél průčelí od jižního rohu k severnímu, t od ulice ke svahu, h nad chodníkem. Výšky z laseru DMP 1G v m n. m.
// (ulice 378,1): souvislá řada má okap ~17,6 m a hřeben ~20,4 m nad ulicí. Zadní strana ke svahu nemá fotky = odhad.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1501.05, 1117.08), ANG = Math.atan2(1122.71 - 1117.08, 1496.69 - 1501.05), L = 7.12;
  // rámec na úrovni chodníku před průčelím (M.g je na svahu výš než ulice)
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(L - 1)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);

  const ZED = '#e9dcae', BOK = '#ece8dd', ZAD = '#e4dcc2', BILA = '#f3ead0', KAMEN = '#a39a88', ZLAB = '#5d6162', SKLO = '#3b4552', SKLO2 = '#2c343e', TMAVA = '#4b4f55';
  const KN = [[0, 16.8], [4.3, 20.4], [6.6, 20.4], [12.6, 17.6]], STR = [TMAVA, '#66686a', '#62656a'], ZRADY = [[5.6, 7.3], [8.9, 10.6], [12.2, 13.9], [15.2, 16.6]];

  // hmota se střechou podle laserového profilu: KN = [vzdálenost od ulice, výška nad chodníkem]
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), nk = KN.length;
  const z = (t) => { let i = 0; while (i < nk - 2 && t > KN[i + 1][0]) i++; const [a, b] = [KN[i], KN[i + 1]]; return b[1] + (a[1] - b[1]) * Math.min(1, (b[0] - t) / (b[0] - a[0])); };
  const orez = (Q, f) => { const o = []; Q.forEach((a, i) => { const b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b); if (fa <= 0) o.push(a); if ((fa <= 0) !== (fb <= 0)) { const k = fa / (fa - fb); o.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); } }); return o; };
  const S = { ...G, P: (s, t, h) => G.P(s, t, z(t) + h) };           // rámec „na střeše“: h = výška nad střešní rovinou
  for (let i = 0; i < nk - 1; i++) {
    let Q = P; if (i > 0) Q = orez(Q, ([, t]) => KN[i][0] - t); if (i < nk - 2) Q = orez(Q, ([, t]) => t - KN[i + 1][0]);
    if (Q.length > 2) K.deska(S, Q, 0, STR[i], { buf: 'R' });
  }
  for (const e of K.hrany(G, P)) {                                    // stěny až po střešní rovinu (lomy podle KN)
    const us = [0, 1], dt = e.B[1] - e.A[1], zada = e.n[1] > 0.45;
    if (Math.abs(dt) > 0.1) for (const [t] of KN) { const u = (t - e.A[1]) / dt; if (u > 0.01 && u < 0.99) us.push(u); }
    us.sort((a, b) => a - b);
    const p = (u) => [e.A[0] + (e.B[0] - e.A[0]) * u, e.A[1] + dt * u], col = e.n[1] < -0.9 ? ZED : zada ? ZAD : BOK;
    for (let i = 0; i + 1 < us.length; i++) { const a = p(us[i]), b = p(us[i + 1]); K.quad('X', G, [...a, DNO], [...b, DNO], [...b, z(b[1])], [...a, z(a[1])], col); }
    if (!zada) continue;                                              // zadní strana ke svahu: kamenný sokl, okna, žlab
    const v = (q, k) => [q[0] + e.n[0] * k, q[1] + e.n[1] * k], a = v(e.A, 0.06), b = v(e.B, 0.06), h = Math.min(z(e.A[1]), z(e.B[1]));
    K.quad('X', G, [...a, DNO], [...b, DNO], [...b, 4.4], [...a, 4.4], KAMEN);
    K.tram(G, [...v(e.A, 0.15), z(e.A[1]) - 0.1], [...v(e.B, 0.15), z(e.B[1]) - 0.1], 0.4, 0.3, ZLAB);
    if (e.L < 2.2) continue;
    const n = Math.max(1, Math.round(e.L / 2.7)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: ZRADY.filter((r) => r[1] < h - 0.5), sklo: SKLO, ram: BILA, ramS: 0.12, parapet: true, pricle: BILA });
    K.okna(G, e.A, e.B, { pozice: [poz[n - 1]], pocet: 1, sirka: 0.8, rady: [[2.0, 3.2]], sklo: SKLO, ram: null, parapet: false, od: 0.1 });
  }
  const komin = (s, t, b, d, v, col) => { const h = z(t); K.box(G, s - b / 2, s + b / 2, t - d / 2, t + d / 2, h - 0.8, h + v, col, { top: '#4b4844' }); K.box(G, s - b / 2 - 0.08, s + b / 2 + 0.08, t - d / 2 - 0.08, t + d / 2 + 0.08, h + v - 0.3, h + v - 0.12, K.sv(col, 0.85)); };
  const svetlik = (s, t) => { K.box(S, s - 0.45, s + 0.45, t - 0.55, t + 0.55, 0, 0.12, '#6b7076', { top: SKLO }); };

  // ===== průčelí do ulice
  const A = [0, 0], B = [L, 0];
  const pas = (h, v, k, col, a = 0, b = L) => K.box(G, a, b, -k, 0.02, h, h + v, col);   // římsa / kordon na průčelí
  const OSY = [1.4, 3.56, 5.72];
  K.pasy(G, A, B, 0.4, 4.2, 0.5, '#cdbf92');
  K.box(G, 0.6, L - 0.6, -0.12, 0, 3.0, 3.8, '#2b2b2d');
  K.okna(G, A, B, { pozice: [1.6, 5.4], pocet: 2, sirka: 1.8, rady: [[0.7, 2.8]], sklo: SKLO2, ram: BILA, ramS: 0.14, parapet: false, sviti: 0.8, od: 0.06 });
  K.dvere(G, A, B, 3.56, 1.1, 2.8, { ram: BILA, ramS: 0.14, od: 0.06 });
  pas(4.4, 0.35, 0.3, BILA); pas(8.95, 0.2, 0.16, BILA); pas(12.6, 0.22, 0.2, BILA); pas(15.55, 0.35, 0.3, BILA); pas(15.9, 0.35, 0.5, ZED); pas(16.25, 0.55, 0.7, BILA);
  K.okna(G, A, B, { pozice: OSY, pocet: 3, sirka: 1.05, rady: [[5.8, 7.8], [9.8, 11.6], [13.2, 14.9]], sklo: SKLO, ram: BILA, ramS: 0.18, parapet: true, pricle: BILA });
  for (const u of OSY) {
    const oblouk = Array.from({ length: 7 }, (_, i) => { const k = 1 - i / 6; return [1.7 * k, 8.2 + Math.sin(Math.PI * k) * 0.45]; });
    K.profil(G, [u - 0.85, 0], [u + 0.85, 0], [[0, 8.05], [1.7, 8.05], ...oblouk], 0.24, '#d6c27e', { od: 0 });
    K.profil(G, [u - 0.85, 0], [u + 0.85, 0], [[0, 11.85], [1.7, 11.85], [0.85, 12.4]], 0.24, '#d6c27e', { od: 0 });
  }
  for (const s of [1.4, 3.56, 5.72]) {                                 // tři tmavé vikýře
    K.box(G, s - 0.65, s + 0.65, 0.7, 3.4, 17.0, 19.0, TMAVA);
    K.okna(G, [s - 0.65, 0.7], [s + 0.65, 0.7], { pocet: 1, sirka: 0.85, rady: [[17.6, 18.7]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
    K.box(G, s - 0.78, s + 0.78, 0.5, 3.8, 19.0, 19.2, '#5a5d61');
  }

  // ===== volná jižní štítová zeď: sloupec oken 4 m od ulice a druhý (odhad) vzadu, tmavý lem střechy
  const e = K.hrany(G, P).filter((q) => q.n[0] < -0.7).sort((a, b) => b.L - a.L)[0];
  if (e) {
    const uu = (t) => e.L * (t - e.A[1]) / (e.B[1] - e.A[1]), pp = (t) => e.A[0] + (e.B[0] - e.A[0]) * uu(t) / e.L;
    K.okna(G, e.A, e.B, { pozice: [uu(4.2)], pocet: 1, sirka: 1.1, rady: [[6.0, 7.9], [9.6, 11.5], [13.2, 15.1], [16.9, 18.0]], sklo: SKLO, ram: '#cfcabd', ramS: 0.1, parapet: true, pricle: BILA });
    K.okna(G, e.A, e.B, { pozice: [uu(8.6)], pocet: 1, sirka: 1.0, rady: [[6.0, 7.7], [9.6, 11.3], [13.2, 14.9]], sklo: SKLO, ram: '#cfcabd', ramS: 0.1, parapet: true, pricle: BILA });
    const lem = [-0.3, 4.3, 6.6, Math.max(e.A[1], e.B[1])];
    for (let i = 0; i < 3; i++) K.tram(G, [pp(Math.max(0, lem[i])), lem[i], z(lem[i]) + 0.04], [pp(lem[i + 1]), lem[i + 1], z(lem[i + 1]) + 0.04], 0.4, 0.2, '#3f4348');
  }
  komin(1.0, 6.4, 0.8, 0.8, 1.5, '#d8d2c4'); komin(5.6, 5.4, 1.5, 0.7, 1.4, '#d8d2c4'); svetlik(3.4, 9.0);
}
