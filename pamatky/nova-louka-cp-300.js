// Nová louka 300: malý nárožní dům na ohybu ulice mezi domem Napoleon (493, SV) a domem Jiskra (Mariánskolázeňská 301, JV).
// Krémově bílý s narůžovělým nádechem: parter s portálem a výlohami, 2 patra s hnědými okny v šambránách (2 osy k řece, 3 užší osy
// na čele k JZ), pod římsou růžový ozdobný vlys, tmavá mansarda s vikýřem o dvou obloukových oknech a trojúhelníkovým štítkem,
// nahoře nízká hnědočervená střecha. Podle Commons 079, 146, 150, 153, ortofota a laseru (střecha ~17,6 m nad nábřežím).
// Rámec G: s podél strany k řece od 493 k nároží, t dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const A0 = [1243.34 - OX, 655.15 - OY], B0 = [1242.46 - OX, 648.56 - OY], ANG = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]);
  const zs = 0.03 - M.g, G = K.svet.sub(A0[0], A0[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const ZED = '#ece4dd', RUZ = '#d2a79a', PART = '#d9c8c0', BILA = '#f1ebe2', SKLO = '#4a3a30', SKLO2 = '#2a3038', HN = '#8a5b3c', STR = '#50534f', TOP = '#7a5447', TM = '#3a3d40';
  const E = 12.1, H1 = E + 4.0, H2 = E + 5.5;
  // půdorys: zjednodušený obrys z dat bez drobných zubů (stěna k řece, čelo k JZ, zdi k sousedům)
  const P = K.ccw(K.doRamu(G, [[1243.6, 655.5], [1242.46, 648.56], [1243.96, 644.64], [1249.21, 649.75]].map(([x, y]) => [x - OX, y - OY])));
  K.hranol(G, P, DNO, 0.4, '#9c918a', { vicko: false });
  K.hranol(G, P, 0.4, 3.9, PART, { vicko: false });
  K.hranol(G, P, 3.9, E, ZED, { vicko: STR });
  const ven = K.hrany(G, P).filter((e) => ['Z', 'SZ', 'JZ'].includes(e.sv) && e.L > 2);
  for (const e of ven) {
    const reka = e.L > 5, D = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0])), OS = reka ? [e.L * 0.28, e.L * 0.74] : [e.L * 0.2, e.L * 0.5, e.L * 0.8];
    K.okna(G, e.A, e.B, { pozice: reka ? [e.L * 0.3, e.L * 0.78] : [e.L * 0.5], pocet: reka ? 2 : 1, sirka: reka ? 2.0 : 2.4, rady: [[0.5, 2.8]], sklo: SKLO2, ram: HN, ramS: 0.12, parapet: false, sviti: 0.85 });
    K.box(D, 0, e.L, -0.25, 0.02, 3.75, 4.05, BILA);
    K.okna(G, e.A, e.B, { pozice: OS, pocet: OS.length, sirka: reka ? 1.0 : 0.72, rady: [[4.9, 6.8], [8.4, 10.1]], sklo: SKLO, ram: BILA, ramS: 0.15, parapet: true, pricle: HN });
    for (const u of OS) { const w = reka ? 0.8 : 0.55; K.box(D, u - w, u + w, -0.2, 0.02, 7.05, 7.25, RUZ); K.box(D, u - w * 0.6, u + w * 0.6, -0.12, 0.02, 10.3, 10.5, RUZ); }
    // růžový vlys se závěsy, hlavní římsa
    K.box(D, 0, e.L, -0.08, 0.02, E - 0.75, E - 0.4, RUZ);
    for (let u = 0.4; u < e.L; u += 0.8) K.box(D, u - 0.12, u + 0.12, -0.12, 0.02, E - 1.1, E - 0.75, RUZ);
    K.box(D, -0.1, e.L + 0.1, -0.4, 0.02, E - 0.4, E - 0.15, BILA); K.box(D, -0.1, e.L + 0.1, -0.45, 0.02, E - 0.15, E + 0.05, TM);
  }
  // ===== mansarda: strmá do ulic, u sousedů svislé zdi
  const n = P.length, aw = [1, G.P(0, 0, H1)[1], G.P(0, 0, E)[1], 0], jeVen = P.map((_, i) => { const a = P[i], b = P[(i + 1) % n]; return ven.some((e) => Math.hypot(e.A[0] - a[0], e.A[1] - a[1]) < 0.01 && Math.hypot(e.B[0] - b[0], e.B[1] - b[1]) < 0.01); });
  const pr = (a, u, b, v) => { const c = u[0] * v[1] - u[1] * v[0], k = ((b[0] - a[0]) * v[1] - (b[1] - a[1]) * v[0]) / c; return [a[0] + u[0] * k, a[1] + u[1] * k]; };
  const hr = P.map((a, i) => { const b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], k = jeVen[i] ? 1.0 : 0; return { o: [a[0] - d[1] * k, a[1] + d[0] * k], d }; });
  const I = P.map((_, i) => pr(hr[(i + n - 1) % n].o, hr[(i + n - 1) % n].d, hr[i].o, hr[i].d));
  const c = [I.reduce((a, p) => a + p[0], 0) / n, I.reduce((a, p) => a + p[1], 0) / n], aw2 = [1, G.P(0, 0, H2)[1], G.P(0, 0, H1)[1], 0];
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    K.quad(jeVen[i] ? 'R' : 'X', G, [...P[i], E], [...P[j], E], [...I[j], H1], [...I[i], H1], jeVen[i] ? STR : ZED, jeVen[i] ? aw : undefined);
    K.tri('R', G, [...I[i], H1], [...I[j], H1], [...c, H2], TOP, aw2);
  }
  for (const e of ven) {
    const reka = e.L > 5, D = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0])), u = e.L / 2, w = reka ? 1.35 : 0.8;
    K.box(D, u - w, u + w, 0.05, 1.8, E, E + 2.5, BILA, { top: TM });
    K.okna(D, [u - w, 0.05], [u + w, 0.05], { pozice: reka ? [w - 0.55, w + 0.55] : [w], pocet: reka ? 2 : 1, sirka: 0.7, rady: [[E + 0.4, E + 1.55]], oblouk: 'pul', sklo: SKLO, ram: RUZ, ramS: 0.08, parapet: false });
    K.profil(D, [u - w - 0.15, 0.05], [u + w + 0.15, 0.05], [[0, E + 2.45], [2 * w + 0.3, E + 2.45], [w + 0.15, E + 3.3]], 0.25, BILA, { od: -0.05 });
    K.sedlo(D, u - w - 0.1, u + w + 0.1, 0.1, 1.9, E + 2.5, 0.8, TM, { osa: 't', presah: 0.05, stit: false });
  }
  K.box(G, c[0] + 0.8, c[0] + 1.3, c[1] + 0.8, c[1] + 1.4, H1, H2 + 0.9, '#9b6a55', { top: '#3d3936' });
}
