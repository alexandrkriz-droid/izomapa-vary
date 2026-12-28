// Dům Mariánskolázeňská 516/35: světle šedý dům s přízemím a čtyřmi patry, sedm os, černé balkony (v 1. patře přes celou
// šířku, výš střídavě), červená tašková střecha, uprostřed široký nástavec s trojdílným oknem a trojúhelníkovým štítem
// a po stranách dvojice bílých vikýřů. Podle fotek kostela sv. Petra a Pavla (06, 07), fotek 01–03, ortofota a laseru ČÚZK.
// Rámec G: s podél ulice od domu 308 k domu 698, t do svahu, h nad ulicí před domem.
export default function (M, K) {
  const ZED = '#d8dade', DET = '#c3c6cc', PAS = '#8f929a', PARTER = '#d2d2cd', SKLO = '#3b434d', TASKY = '#96483a', PLECH = '#7b8186', ZAB = '#2f3236', BILA = '#e6e6e4';
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (p) => [p[0] - OX, p[1] - OY];
  const A0 = w([1483.62, 483.66]), B0 = w([1501.07, 477.81]), ANG = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]), L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
  const G = K.svet.sub(A0[0], A0[1], ANG, 9.8 - M.g), DNO = K.dno - (9.8 - M.g);   // h = výška nad 9.8 (úroveň ulice v mapě)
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
  // balkon: deska na konzolách a černé kovové zábradlí
  const balkon = (s0, s1, h, d = 0.95) => {
    K.box(G, s0, s1, -d, 0, h - 0.2, h, DET, { dno: true });
    const n = Math.max(2, Math.round((s1 - s0) / 1.9) + 1);
    for (let i = 0; i < n; i++) { const s = s0 + 0.25 + (s1 - s0 - 0.5) * i / (n - 1); K.quad('X', G, [s - 0.12, -d + 0.15, h - 0.2], [s + 0.12, -d + 0.15, h - 0.2], [s + 0.12, 0, h - 0.7], [s - 0.12, 0, h - 0.7], K.sv(DET, 0.85)); }
    K.box(G, s0, s1, -d, -d + 0.06, h + 0.92, h + 1.0, ZAB); K.box(G, s0, s1, -d, -d + 0.05, h + 0.1, h + 0.16, ZAB);
    for (const s of [s0, s1 - 0.06]) K.box(G, s, s + 0.06, -d, 0, h + 0.92, h + 1.0, ZAB);
    const m = Math.round((s1 - s0) / 0.34);
    for (let i = 0; i <= m; i++) { const s = s0 + (s1 - s0 - 0.05) * i / m; K.box(G, s, s + 0.05, -d, -d + 0.05, h, h + 0.95, ZAB); }
    for (const s of [s0, s1 - 0.05]) for (const t of [-d * 0.65, -d * 0.3]) K.box(G, s, s + 0.05, t, t + 0.05, h, h + 0.95, ZAB);
  };
  const OKAP = 16.3, R = [[0, OKAP], [4.3, 21.8], [7.9, 19.2]];
  const P = K.ccw(M.budovy[0].p.map(([x, y]) => G.st(x, y)));
  telo(P, R, (i) => { const a = P[i], b = P[(i + 1) % P.length]; return a[1] < 0.5 && b[1] < 0.5 ? ZED : K.sv(ZED, 0.96); }, [TASKY, PLECH]);

  // ---------- parter: obloukové vchody, mezi nimi malá okna ----------
  K.box(G, 0, L, -0.06, 0, DNO, 4.0, PARTER);
  for (const u of [2.6, 6.3, 10.1, 15.4]) vchod(u, 1.5, 2.6, { oblouk: 'pul', sklo: '#33302f', ram: DET, ramS: 0.2, od: 0.1 });
  for (const u of [0.95, 4.45, 8.2, 12.2, 13.5, 17.2]) vchod(u, 0.7, 2.5, { oblouk: 'pul', sokl: 1.0, ramS: 0.12, od: 0.1 });

  // ---------- patra ----------
  const osy = [1.5, 3.7, 6.8, 9.8, 11.9, 15.0, 17.0], PATRA = [4.25, 7.3, 10.3, 13.3];
  PATRA.forEach((h, p) => {
    if (p) K.box(G, 0, L, -0.1, 0, h - 0.35, h - 0.12, PAS);
    for (const u of osy) {
      const dv = [1, u < 4 || u > 9, [0, 2, 4, 6].includes(osy.indexOf(u)), [1, 3, 5, 6].includes(osy.indexOf(u))][p];
      okno(u, h + (dv ? 0.1 : 0.7), h + 2.35, { sirka: 1.0, ram: PAS, ramS: 0.17, parapet: !dv });
      if (p === 0 || p === 1) K.box(G, u - 0.75, u + 0.75, -0.2, 0, h + 2.55, h + 2.68, p ? PAS : BILA);
    }
  });
  balkon(0.1, L - 0.1, PATRA[0], 1.05);
  balkon(0.3, 5.0, PATRA[1]); balkon(8.7, L - 0.15, PATRA[1]);
  for (const u of [1.6, 6.8, 11.9, 16.9]) balkon(u - 1.3, u + 1.3, PATRA[2]);
  for (const [a, b] of [[2.5, 5.0], [8.6, 11.1], [14.1, 18.1]]) balkon(a, b, PATRA[3]);
  K.box(G, 0, L, -0.35, 0.05, OKAP - 0.35, OKAP - 0.1, BILA); K.box(G, 0, L, -0.45, 0.05, OKAP - 0.1, OKAP + 0.05, PAS);

  // ---------- střední nástavec se štítem, vikýře ----------
  const N0 = 5.4, N1 = 11.4, NV = OKAP + 3.0;
  K.box(G, N0, N1, 0.05, 4.0, OKAP - 0.2, NV, BILA, { top: PLECH });
  K.okna(G, [N0, 0.05], [N1, 0.05], { pozice: [3.0], pocet: 1, sirka: 1.0, rady: [[OKAP + 0.75, OKAP + 2.2]], sklo: SKLO, ram: PAS, ramS: 0.14, pricle: BILA });
  K.okna(G, [N0, 0.05], [N1, 0.05], { pozice: [1.9, 4.1], pocet: 2, sirka: 0.5, rady: [[OKAP + 0.75, OKAP + 2.2]], sklo: SKLO, ram: PAS, ramS: 0.14 });
  K.box(G, N0 - 0.25, N1 + 0.25, -0.3, 4.0, NV - 0.1, NV + 0.15, PAS);
  K.sedlo(G, N0 - 0.1, N1 + 0.1, -0.1, 4.4, NV + 0.15, 1.15, PLECH, { osa: 't', presah: 0.15, stit: BILA, tasky: false });
  for (const u of [1.7, 3.95, 13.7, 16.1]) {
    const h = vyskaT(R, 0.6);
    K.box(G, u - 0.8, u + 0.8, 0.6, 3.0, h - 0.2, h + 1.75, BILA);
    K.okna(G, [u - 0.8, 0.6], [u + 0.8, 0.6], { pocet: 1, sirka: 0.75, rady: [[h + 0.25, h + 1.5]], sklo: SKLO, ram: PAS, ramS: 0.12, pricle: BILA });
    K.sedlo(G, u - 0.85, u + 0.85, 0.45, 3.4, h + 1.75, 0.7, TASKY, { osa: 't', presah: 0.15, stit: BILA });
  }
  K.box(G, 5.0, 6.0, 4.4, 5.1, 20.5, 22.6, '#8a7f78', { top: '#5d5650' });
  // vlevo holý štít s lemem nad domem 308, zadní strana odhadem
  K.tram(G, [0.05, -0.1, OKAP + 0.05], [0.05, 4.3, 21.9], 0.25, 0.12, '#5e5b5c');
  K.okna(G, [L, 7.8], [0, 7.8], { pocet: 6, okraj: 1.4, sirka: 1.0, rady: [[7.9, 9.6], [10.9, 12.6], [13.9, 15.6], [16.7, 18.2]], sklo: SKLO, ram: DET, ramS: 0.12, od: 0.12 });
}
