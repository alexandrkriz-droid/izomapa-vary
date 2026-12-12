// Globus, Obchodní 30, Jenišov (Karlovy Vary) – hypermarket. Modelář: modelar-27c.
// BEZ FOTKY (fotky z Commons byly Křišťálové glóby, nesouvisí) – podle ortofota ČÚZK a laseru DMP 1G, vzhled odhadnut.
// Jedna velká plochá hala (laser medián 8,7 m) s bílou střechou: dlouhý šedý prosklený světlík nad pasáží u východní
// fasády, řady vzduchotechniky, dva válcové vstupní vestibuly na východě k parkovišti (laser 12 m), na severu nižší
// zahradní centrum se skleníkem, na jihu nižší přístavek, na západě rampy pro kamiony. Fasády z šedého plechu se spárami,
// tmavší sokl, tlumeně zelené pásy u vstupů. Žádná loga ani nápisy.
// Rámec G: s ≈ východ, t ≈ sever (natočení rámu + 90°), souřadnice z půdorysu dat.
export default function (M, K) {
  const G = K.ramec(M.ram.x, M.ram.y, M.g, M.ram.a + Math.PI / 2), D = K.dno;
  const PLECH = '#cfd1cf', PLECH2 = '#c3c6c5', SPARA = '#b2b6b5', SOKL = '#7b7f81', ATIKA = '#a6abad';
  const STRECHA = '#dcdcd6', STRECHA2 = '#d0d1cc', SVETLIK = '#93a3ad', SVETLIK2 = '#a9b8c0', TECH = '#c2c5c6', TECH2 = '#a3a8ab';
  const SKLO = '#3b4651', SKLO2 = '#56636f', ZELEN = '#5f7f5a', VRATA = '#7e8489';
  const Z0 = -1.0, H = Z0 + 9.0, HV = Z0 + 12.0;
  const g = (s, t) => K.vyskaF(G, s, t);

  const orez = (Q, f) => {                                   // část polygonu, kde f(q) >= 0
    const out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out;
  };
  const P = K.pudorys(0, G, 0.3);
  const TS = -104.0, TN = 104.0;                             // hranice jižního přístavku a severního zahradního centra
  const HL = orez(orez(P, (q) => q[1] - TS), (q) => TN - q[1]);
  const JIH = orez(P, (q) => TS - q[1]), SEV = orez(P, (q) => q[1] - TN);

  const blok = (Q, h, strecha, o = {}) => {
    K.hranol(G, Q, D, h, o.zed || PLECH, { vicko: false });
    for (const e of K.hrany(G, Q)) {
      if (e.L > 4) K.pasy(G, e.A, e.B, Z0 + 1.0, h - 0.6, o.krok || 1.25, SPARA, { od: 0.02 });
      K.quad('X', G, [...e.A.map((v, i) => v + e.n[i] * 0.04), D], [...e.B.map((v, i) => v + e.n[i] * 0.04), D],
        [...e.B.map((v, i) => v + e.n[i] * 0.04), Z0 + 0.8], [...e.A.map((v, i) => v + e.n[i] * 0.04), Z0 + 0.8], SOKL);
    }
    K.rimsa(G, Q, h - 0.5, 0.5, 0.06, ATIKA, { top: '#9aa0a3' });
    K.deska(G, K.odsad(Q, -0.25), h - 0.2, strecha, { buf: 'R' });
  };
  blok(HL, H, STRECHA);
  blok(JIH, Z0 + 6.5, STRECHA2, { zed: PLECH2 });
  blok(SEV, Z0 + 5.5, '#8d9294', { zed: PLECH2 });

  // ---------- světlík nad pasáží (ortofoto: šedý pás s ≈ 30–47, t ≈ −77…+50) ----------
  {
    const s0 = 31, s1 = 46, t0 = -76, t1 = 49;
    K.box(G, s0 - 0.4, s1 + 0.4, t0 - 0.4, t1 + 0.4, H - 0.2, H + 0.5, ATIKA);
    K.sedlo(G, s0, s1, t0, t1, H + 0.5, 1.8, SVETLIK, { osa: 't', presah: 0, stit: SVETLIK2, tasky: false });
    for (let t = t0 + 5; t < t1; t += 5) K.tram(G, [s0, t, H + 0.52], [(s0 + s1) / 2, t, H + 2.32], 0.12, 0.08, '#c8cdd0');
  }
  // šev střechy (ortofoto: tenká hnědá linie obdélníku) – jen naznačený
  for (const [a, b, c, d] of [[1, 49, 59, 60], [1, 49, -64, -63], [1, 2, -64, 60]]) K.box(G, a, b, c, d, H - 0.2, H - 0.05, '#c9c1b5');

  // ---------- vzduchotechnika a výdechy (ortofoto) ----------
  const tech = (s, t, w, d, v, col = TECH) => K.box(G, s - w / 2, s + w / 2, t - d / 2, t + d / 2, H - 0.2, H + v, col, { top: K.sv(col, 1.06) });
  tech(-5, 92, 8, 5, 2.2); tech(5, 92, 6, 5, 2.2); tech(0, 84, 5, 4, 1.6, TECH2); tech(18, 86, 3, 8, 1.4);
  tech(-3, 66, 4, 3, 1.4); tech(-1, 4, 5, 4, 2.8); tech(4, -48, 6, 4, 2.0); tech(-35, -48, 5, 3, 1.6, TECH2);
  tech(-36, -66, 6, 6, 3.8); tech(-31, -28, 4, 4, 1.2, '#6e757a');
  for (let t = -95; t < 95; t += 19) for (const s of [-30, -12, 14]) K.box(G, s - 0.5, s + 0.5, t - 0.5, t + 0.5, H - 0.2, H + 0.7, TECH2);
  for (let t = 10; t < 40; t += 6) K.box(G, 14, 16, t, t + 2, H - 0.2, H + 0.5, TECH);

  // ---------- válcové vstupní vestibuly na východě (laser 12 m, ortofoto: světlé půlkruhy) ----------
  for (const [sc, tc] of [[51, 53], [61, -80]]) {
    const z = g(sc + 4, tc);
    K.jehlan(G, sc, tc, 7.5, 7.5, D, Z0 + 3.5, 16, SKLO, { buf: 'X', aw: [0.55, 1, 0, 0] });
    K.jehlan(G, sc, tc, 7.5, 7.5, Z0 + 3.5, Z0 + 4.0, 16, ZELEN, { buf: 'X' });
    K.jehlan(G, sc, tc, 7.3, 7.3, Z0 + 4.0, HV - 0.6, 16, PLECH, { buf: 'X' });
    K.jehlan(G, sc, tc, 7.6, 7.6, HV - 0.6, HV, 16, ATIKA, { buf: 'X', vicko: '#c9cbc8' });
    K.box(G, sc + 6.8, sc + 9.0, tc - 4, tc + 4, z - 0.3, Z0 + 3.0, SKLO2, { top: '#8b9298' });   // zádveří
    K.box(G, sc + 6.5, sc + 9.4, tc - 4.6, tc + 4.6, Z0 + 3.0, Z0 + 3.4, ZELEN);
  }
  // ---------- východní fasáda: prosklení mezi vestibuly a zelený pás ----------
  for (const e of K.hrany(G, HL)) {
    const z = g((e.A[0] + e.B[0]) / 2 + e.n[0], (e.A[1] + e.B[1]) / 2 + e.n[1]);
    if (e.n[0] > 0.9 && e.L > 60) {
      K.okna(G, e.A, e.B, { rady: [[Z0 + 0.6, Z0 + 3.2]], rozestup: 4.0, sirka: 3.2, okraj: 12, sklo: SKLO, ram: '#8f969b', ramS: 0.1, parapet: false, sviti: 0.5 });
      K.profil(G, e.A, e.B, [[8, Z0 + 3.5], [e.L - 8, Z0 + 3.5], [e.L - 8, Z0 + 4.0], [8, Z0 + 4.0]], 0.06, ZELEN, { od: 0.02 });
    }
    // západ: rampy pro kamiony (vrata) na delších úsecích
    if (e.n[0] < -0.9 && e.L > 25) K.okna(G, e.A, e.B, { rady: [[Math.max(z, Z0 - 0.2), Z0 + 3.4]], rozestup: 4.5, sirka: 3.0, okraj: 4, sklo: VRATA, ram: SOKL, ramS: 0.12, parapet: false, sviti: 0 });
    // jih: pár oken kanceláří
    if (e.n[1] < -0.9 && e.L > 30) K.okna(G, e.A, e.B, { rady: [[Z0 + 4.8, Z0 + 6.6]], rozestup: 3.0, sirka: 1.8, okraj: 6, sklo: SKLO2, ram: null, parapet: false, sviti: 0.3 });
  }
  for (const e of K.hrany(G, JIH)) if (e.n[1] < -0.9 && e.L > 20) {
    K.okna(G, e.A, e.B, { rady: [[Z0 + 0.8, Z0 + 3.0]], rozestup: 3.2, sirka: 2.2, okraj: 3, sklo: SKLO2, ram: null, parapet: false, sviti: 0.3 });
  }
  // ---------- severní zahradní centrum: skleník a pultové přístřešky ----------
  K.box(G, -6, 7, 106, 115, Z0 + 5.3, Z0 + 5.8, '#7c8387');
  K.sedlo(G, -6, 7, 106, 115, Z0 + 5.8, 1.4, SVETLIK2, { osa: 't', presah: 0.1, stit: SVETLIK, tasky: false });
  for (const e of K.hrany(G, SEV)) if (e.n[1] > 0.9 && e.L > 20) K.okna(G, e.A, e.B, { rady: [[Z0 + 0.4, Z0 + 4.6]], rozestup: 3.0, sirka: 2.6, okraj: 2, sklo: SKLO2, ram: '#8f969b', ramS: 0.08, parapet: false, sviti: 0.2 });
}
