// Dům Mariánskolázeňská 308/33: světle šedozelený činžovní dům, přízemí a tři patra, pět os, břidlicová sedlová střecha
// s pěti vikýři s dřevěnými okny a vysokým světlým komínem. Podle fotek kostela sv. Petra a Pavla (06, 07), fotky 01,
// ortofota a laseru ČÚZK. Rámec G: s podél ulice od domu 580 k domu 516, t do svahu, h nad ulicí před domem.
export default function (M, K) {
  const ZED = '#c3ccbe', DET = '#d9dfd3', RUST = '#a9b3a5', SOKL = '#8c8d87', SKLO = '#3b444d', BRID = '#525960', PLECH = '#767d82', DREVO = '#a9793f';
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (p) => [p[0] - OX, p[1] - OY];
  const A0 = w([1473.42, 488.76]), B0 = w([1483.62, 483.66]), ANG = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]), L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
  const G = K.svet.sub(A0[0], A0[1], ANG, 9.2 - M.g), DNO = K.dno - (9.2 - M.g);   // h = výška nad 9.2 (úroveň ulice v mapě)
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
  const OKAP = 15.0, R = [[0, OKAP], [5.4, 19.8], [9.2, 17.6], [16, 16.6]];
  const P = K.ccw(M.budovy[0].p.map(([x, y]) => G.st(x, y)));
  telo(P, R, (i) => { const a = P[i], b = P[(i + 1) % P.length]; return K.sv(ZED, a[1] < 0.5 && b[1] < 0.5 ? 1 : 0.92); }, [BRID, BRID, PLECH]);

  // ---------- průčelí ----------
  K.box(G, 0, L, -0.08, 0, DNO, 0.75, SOKL);
  K.pasy(G, [0, 0], [L, 0], 0.75, 3.9, 0.42, RUST);
  const osy = [1.35, 3.55, 5.75, 7.9, 10.05];
  [[1.5, 0], [1.2, 0], [1.25, 0], [1.15, 1], [1.15, 1]].forEach(([sir, ok], i) => vchod(osy[i], sir, 2.95, { oblouk: 'seg', sklo: ok ? '#3d3a38' : i === 2 ? '#3b2d26' : SKLO, ramS: 0.18, sokl: ok ? 0.9 : 0.02 }));
  for (const h of [4.0, 7.65, 11.2]) K.box(G, 0, L, -0.16, 0, h, h + 0.22, K.sv(DET, 0.94));
  for (const u of osy) {
    for (const h of [5.0, 8.55]) { okno(u, h, h + 1.95, { sirka: 1.1 }); K.box(G, u - 0.85, u + 0.85, -0.24, 0, h + 2.3, h + 2.46, DET); }
    okno(u, 12.0, 13.75, { sirka: 1.1 });
  }
  K.box(G, 0, L, -0.45, 0.05, OKAP - 0.5, OKAP - 0.12, DET); K.box(G, 0, L, -0.55, 0.05, OKAP - 0.12, OKAP + 0.05, PLECH);
  // ---------- vikýře a komín ----------
  for (const u of osy) {
    const h = vyskaT(R, 0.7);
    K.box(G, u - 0.48, u + 0.48, 0.7, 2.7, h - 0.2, h + 1.25, BRID);
    K.okna(G, [u - 0.5, 0.7], [u + 0.5, 0.7], { pocet: 1, sirka: 0.62, rady: [[h + 0.15, h + 1.1]], sklo: SKLO, ram: DREVO, ramS: 0.12, pricle: DREVO, parapet: false });
    K.sedlo(G, u - 0.55, u + 0.55, 0.45, 3.0, h + 1.25, 0.38, BRID, { osa: 't', presah: 0.08, stit: BRID });
  }
  K.box(G, 8.5, 9.35, 3.6, 4.4, 17.0, 21.6, '#d8d0b4'); K.box(G, 8.4, 9.45, 3.5, 4.5, 21.6, 21.8, '#a8a294');
  // ---------- zadní strana (odhad) ----------
  for (const e of K.hrany(G, P)) if (e.n[1] > 0.6 && e.L > 2) K.okna(G, e.A, e.B, { rozestup: 2.4, sirka: 1.0, rady: [[8.6, 10.3], [12.0, 13.6]], sklo: SKLO, ram: DET, ramS: 0.12 });
}
