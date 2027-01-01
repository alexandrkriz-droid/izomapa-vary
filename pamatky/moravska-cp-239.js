// Moravská 239, Norimberský dvůr: krémový historizující dům mezi Balneem čp. 2018 (JZ) a Třemi bažanty čp. 222 (SV, úzká ulička).
// Vlevo nárožní hranolová věž s prohnutým tmavým jehlanem, lucernou a čtyřmi rohovými věžičkami, pod ní polygonální arkýř
// s lodžiemi; uprostřed a vpravo volutový štít s arkýřkem, balkony, lodžie; v parteru dva gotické portály se zelenými rámy
// a vstup pod stříškou s barevnými taškami. Střecha tmavá břidlice, prosklený dvorní světlík, vikýře na SV, stupňovitá
// požární zeď k čp. 2018. Podle fotek Commons 01–05, 222/04, 184 shora, ortofota a laseru (hřeben ~406–407 m n. m.).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];   // světové (json) -> místní
  // ořez polygonu polorovinou f >= 0
  const orez = (P, f) => P.flatMap((A, i) => {
    const B = P[(i + 1) % P.length], a = f(A), b = f(B), o = a >= 0 ? [A] : [];
    if ((a > 0 && b < 0) || (a < 0 && b > 0)) { const k = a / (a - b); o.push([A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]); }
    return o;
  });
  // střecha = spodní obálka rovin [a, b, c, barva] (h = a·s + b·t + c) nad polygonem P, na okrajích štítové zdi od výšky h0
  const strecha = (F, P, R, h0, stit) => {
    const v = (r, q) => r[0] * q[0] + r[1] * q[1] + r[2], mi = (q) => Math.min(...R.map((r) => v(r, q)));
    R.forEach((r, i) => {
      let Q = P;
      R.forEach((z, j) => { if (j !== i && Q.length > 2) Q = orez(Q, (q) => v(z, q) - v(r, q) + (j > i ? 1e-6 : -1e-6)); });
      if (Q.length < 3 || Math.abs(K.plocha(Q)) < 0.05) return;
      for (const [a, b, c] of TRI(Q)) K.tri('R', F, [...a, v(r, a)], [...b, v(r, b)], [...c, v(r, c)], r[3], [r[4] ? 1 : 0, F.P(0, 0, 42)[1], F.P(0, 0, 18)[1], 0]);
    });
    P.forEach((A, i) => {
      const B = P[(i + 1) % P.length], n = Math.max(1, Math.round(Math.hypot(B[0] - A[0], B[1] - A[1]) / 0.8)), p = (k) => [A[0] + (B[0] - A[0]) * k / n, A[1] + (B[1] - A[1]) * k / n];
      for (let k = 0; k < n; k++) { const a = p(k), b = p(k + 1), ha = mi(a), hb = mi(b); if (ha > h0 + 0.05 || hb > h0 + 0.05) K.quad('X', F, [...a, h0], [...b, h0], [...b, Math.max(h0, hb)], [...a, Math.max(h0, ha)], stit); }
    });
  };
  // rovina střechy stoupající od hrany A -> B (vnějšek vpravo) dovnitř se sklonem k, na hraně výška h
  const odHrany = (A, B, k, h, ...o) => { const l = Math.hypot(B[0] - A[0], B[1] - A[1]), a = -(B[1] - A[1]) / l * k, b = (B[0] - A[0]) / l * k; return [a, b, h - a * A[0] - b * A[1], ...o]; };
  // triangulace (ušní metoda) i pro nekonvexní půdorysy
  const TRI = (P0) => {
    const P = K.ccw(P0).filter((q, i, a) => Math.hypot(q[0] - a[(i + 1) % a.length][0], q[1] - a[(i + 1) % a.length][1]) > 1e-3), out = [];
    const cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    let guard = 200;
    while (P.length > 3 && guard--) {
      let ok = false;
      for (let i = 0; i < P.length; i++) {
        const a = P[(i + P.length - 1) % P.length], b = P[i], c = P[(i + 1) % P.length], z = cr(a, b, c);
        if (z < -1e-9 || P.some((q) => q !== a && q !== b && q !== c && cr(a, b, q) > 1e-6 && cr(b, c, q) > 1e-6 && cr(c, a, q) > 1e-6)) continue;
        if (z > 1e-9) out.push([a, b, c]);
        P.splice(i, 1); ok = true; break;
      }
      if (!ok) break;
    }
    if (P.length === 3) out.push([P[0], P[1], P[2]]);
    return out;
  };
  // rámec G: s zleva doprava při pohledu z ulice (od SV k JZ), t dovnitř bloku, h nad chodníkem před průčelím
  const ram = (A, B) => {
    const O = w(...A), ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const ul = (k) => K.vyska(O[0] + Math.cos(ang) * k + Math.sin(ang) * 1.5, O[1] + Math.sin(ang) * k - Math.cos(ang) * 1.5);
    const z = Math.min(ul(0.5), ul(L / 2), ul(L - 0.5));
    return [K.ramec(O[0], O[1], z, ang), L, M.b - z - 0.3];
  };
  const [G, L, DNO] = ram([1537.4, 892.79], [1526.16, 880.49]);
  const ZED = '#ece3c6', STUK = '#dcdad2', BILA = '#eeece4', SOKL = '#e6ddc4', SKLO = '#45566a', SKLO2 = '#33403f', ZEL = '#2f5a43', BRID = '#4b525c', MED = '#3f4f4e', ZAB = '#33353a';
  const E = 18.4, TV = 23.7;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), A = [0, 0], B = [L, 0];
  K.hranol(G, P, DNO, E, ZED, { vicko: false });
  // střecha: sklon do ulice, do uličky (SV) a dozadu, nahoře plocho; JZ strana = požární zeď
  strecha(G, P, [[0, 1.25, E, BRID, 1], ...K.hrany(G, P).filter((e) => e.L > 5 && e.n[0] < 0.6 && e.n[1] > -0.8).map((e) => odHrany(e.A, e.B, 1.5, E, BRID, 1)), [0, 0, 24.9, '#565c66']], E, ZED);
  K.box(G, 5.2, 9.6, 12.4, 21.2, 24.7, 25.7, '#d9cfb8', { top: '#8a97a3' });
  K.box(G, 5.7, 9.1, 12.9, 20.7, 25.7, 25.8, '#6d8196');
  for (let t = 14.2; t < 20.5; t += 1.4) K.box(G, 5.7, 9.1, t - 0.06, t + 0.06, 25.8, 25.88, '#cfd3d4');
  K.box(G, 10.8, 13.8, 13, 16.5, 24.9, 25.05, '#3f5063');
  for (let i = 0; i < 6; i++) K.box(G, L - 0.4, L + 0.02, 0.5 + i * 1.0, 1.55 + i * 1.0, E, E + 1.9 + i * 1.05, BILA);   // stupňovitá zeď
  for (let t = 7.5; t < 22; t += 2.9) {                                // vikýře do uličky
    K.box(G, 0.7, 2.6, t - 0.75, t + 0.75, E + 0.6, E + 3.0, '#5a5f66', { top: BRID });
    K.okna(G, [0.7, t + 0.75], [0.7, t - 0.75], { pocet: 1, sirka: 0.95, rady: [[E + 1.1, E + 2.6]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  }
  for (const [s, t] of [[2.5, 23], [12, 20.5], [14.5, 9.5]]) K.box(G, s, s + 0.8, t, t + 1.3, 23, 26.6, '#d8cdb5', { top: '#55524d' });
  for (const e of K.hrany(G, P)) {                                     // boční a zadní stěny
    if (e.L < 2.5 || e.n[1] < -0.8 || e.n[0] > 0.6) continue;
    K.okna(G, e.A, e.B, { rozestup: 2.7, sirka: 1.0, okraj: 1.4, rady: [[6.9, 8.8], [10.8, 12.7], [14.6, 16.5]], sklo: SKLO, ram: STUK, ramS: 0.13, parapet: false });
  }
  K.rimsa(G, P, E - 0.4, 0.4, 0.3, STUK);

  // ===== věž
  const VS = 5.2, vez = [[0, 0], [VS, 0], [VS, 4.9], [0, 4.9]];
  K.hranol(G, vez, E - 0.5, TV, ZED, { vicko: false });
  K.rimsa(G, vez, TV - 0.95, 0.3, 0.18, STUK); K.rimsa(G, vez, TV - 0.3, 0.3, 0.3, MED);
  for (const [a, b] of [[vez[0], vez[1]], [vez[3], vez[0]], [vez[1], vez[2]], [vez[2], vez[3]]]) K.okna(G, a, b, { pozice: [1.9, 3.3], pocet: 2, sirka: 0.75, rady: [[19.3, 20.9]], oblouk: 'lom', sklo: SKLO, ram: STUK, ramS: 0.14, parapet: false });
  K.rotace(G, VS / 2, 2.45, TV, [[3.85, 0], [2.7, 1.4], [1.9, 3.6], [1.25, 6.2], [0.85, 7.2]], 4, MED, { rot: Math.PI / 4, buf: 'X' });
  K.valec(G, VS / 2, 2.45, 0.5, TV + 7.2, TV + 8.2, 6, '#2c3636');
  K.rotace(G, VS / 2, 2.45, TV + 8.2, [[0.95, 0], [0.45, 0.8], [0.16, 1.8], [0.02, 3.3]], 6, MED, { buf: 'X' });
  for (const [s, t] of vez) {
    K.rotace(G, s, t, TV - 2.3, [[0.08, 0], [0.55, 1.2], [0.6, 1.5], [0.6, 3.0], [0.75, 3.1], [0.4, 3.9], [0.12, 4.6], [0.02, 6.6]], 6, MED, { buf: 'X' });
  }
  // polygonální arkýř věže s lodžiemi
  const ark = (v, k) => [[1.3 - k, 0.2], [2.1 - k * 0.6, -v], [4.5 + k * 0.6, -v], [5.1 + k, 0.2]];
  const QA = ark(1.15, 0);
  for (let i = 0; i < 3; i++) K.quad('X', G, [3.25, 0, 5.1], [3.25, 0, 5.1], [...QA[i + 1], 6.2], [...QA[i], 6.2], STUK);
  K.hranol(G, QA, 6.2, 10.1, ZED, { vicko: STUK });
  for (let i = 0; i < 3; i++) K.okna(G, QA[i], QA[i + 1], { pocet: 1, sirka: i === 1 ? 1.2 : 0.7, rady: [[7.0, 9.3]], sklo: SKLO, ram: STUK, ramS: 0.14, parapet: false });
  for (const h of [10.1, 14.3]) {
    K.hranol(G, ark(1.25, 0.1), h, h + 1.1, BILA, { vicko: false }); K.rimsa(G, ark(1.25, 0.1), h, 0.25, 0.12, STUK);
  }
  K.sloupy(G, [2.1, -1.0], [4.5, -1.0], 3, 11.2, 13.7, 0.16, BILA); K.sloupy(G, [1.45, -0.1], [5.0, -0.1], 2, 11.2, 13.7, 0.16, BILA);
  K.hranol(G, ark(1.2, 0.05), 13.6, 14.3, BILA, { vicko: STUK });
  K.okna(G, A, B, { pozice: [3.25], pocet: 1, sirka: 2.0, rady: [[11.2, 13.4]], sklo: SKLO, ram: null, parapet: false });
  K.okna(G, A, B, { pozice: [3.25], pocet: 1, sirka: 2.8, rady: [[15.2, 15.7]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.25, parapet: false, pricle: BILA });

  // ===== volutový štít
  const g0 = 6.3, gw = 8.9, gh = [[0, E - 0.4], [0, E + 1.0], [0.55, E + 1.35], [1.25, E + 1.9], [1.6, E + 2.9], [2.1, E + 3.7], [2.75, E + 4.1], [2.8, E + 5.4], [3.15, E + 5.8], [3.3, E + 6.9], [3.75, E + 7.15], [3.8, E + 7.7], [4.1, E + 8.25], [4.45, E + 8.4]];
  const prof = [...gh, ...gh.slice(0, -1).reverse().map(([u, h]) => [gw - u, h])];
  K.profil(G, [g0, 0], [g0 + gw, 0], prof.slice().reverse(), 0.6, ZED, { od: -0.5 });
  K.lem(G, [g0, 0], [g0 + gw, 0], prof.slice(1, -1), STUK, 0.16, 0.8, -0.6);
  K.sedlo(G, g0 + 0.8, g0 + gw - 0.8, 0.4, 7.5, E + 0.6, 5.7, BRID, { osa: 't', presah: 0, stit: ZED });
  K.box(G, g0 + 2.9, g0 + 6.0, -0.02, 0.15, E + 6.0, E + 6.15, STUK);
  K.okna(G, A, B, { pozice: [7.7, 13.9], pocet: 2, sirka: 1.1, rady: [[17.9, 19.3]], oblouk: 'seg', sklo: SKLO, ram: STUK, ramS: 0.16, od: 0.13 });
  // arkýřek ve štítu
  K.box(G, 9.5, 12.0, -0.8, 0, 17.3, 21.3, ZED); K.box(G, 9.35, 12.15, -0.95, 0, 17.0, 17.4, STUK); K.box(G, 9.7, 11.8, -0.55, 0, 16.5, 17.0, STUK);
  K.okna(G, [9.5, -0.8], [12.0, -0.8], { pocet: 1, sirka: 1.3, rady: [[18.0, 19.9]], oblouk: 'seg', sklo: SKLO, ram: STUK, ramS: 0.16, pricle: BILA });
  K.quad('R', G, [9.3, -1.0, 21.3], [12.2, -1.0, 21.3], [11.6, 0.1, 22.3], [9.9, 0.1, 22.3], BRID);
  K.tri('R', G, [9.3, -1.0, 21.3], [9.9, 0.1, 22.3], [9.3, 0.1, 21.3], BRID); K.tri('R', G, [12.2, -1.0, 21.3], [12.2, 0.1, 21.3], [11.6, 0.1, 22.3], BRID);

  // ===== patra
  const o = { sklo: SKLO, ram: STUK, ramS: 0.18, pricle: BILA };
  K.okna(G, A, B, { ...o, pozice: [7.2, 11.0, 14.6], pocet: 3, sirka: 1.5, rady: [[6.9, 8.8]], oblouk: 'seg' });
  K.okna(G, A, B, { ...o, pozice: [7.2, 11.0], pocet: 2, sirka: 1.2, rady: [[10.6, 12.6]], oblouk: 'seg', parapet: false });
  K.okna(G, A, B, { ...o, pozice: [7.3], pocet: 1, sirka: 1.3, rady: [[14.5, 16.3]], oblouk: 'pul', parapet: false });
  K.okna(G, A, B, { ...o, pozice: [10.2, 11.0, 11.8, 14.0, 15.1], pocet: 5, sirka: 0.72, rady: [[14.6, 16.6]], ramS: 0.1 });
  const balkon = (a, b, h, bila) => {
    K.box(G, a, b, -1.1, 0, h - 0.25, h, STUK);
    if (bila) { K.box(G, a, b, -1.1, -0.95, h, h + 1.0, BILA); for (const s of [a, b - 0.15]) K.box(G, s, s + 0.15, -1.1, 0, h, h + 1.0, BILA); return; }
    K.box(G, a, b, -1.1, -1.03, h + 0.95, h + 1.05, ZAB);
    for (let u = a; u <= b + 0.01; u += 0.35) K.box(G, u - 0.04, u + 0.04, -1.1, -1.05, h, h + 0.95, ZAB);
    for (const s of [a, b - 0.06]) K.box(G, s, s + 0.06, -1.1, 0, h + 0.95, h + 1.05, ZAB);
  };
  balkon(6.0, 12.6, 10.2); balkon(5.9, 8.7, 14.1); balkon(12.9, 16.4, 14.1); balkon(13.0, 16.4, 10.1, true);
  for (const u of [6.1, 9.1, 12.3]) K.box(G, u, u + 0.4, -0.9, 0, 9.0, 10.0, STUK);          // krakorce dlouhého balkonu
  K.okna(G, A, B, { pozice: [14.0, 15.4], pocet: 2, sirka: 1.1, rady: [[11.1, 12.7]], oblouk: 'pul', sklo: '#3a4450', ram: null, parapet: false });
  K.sloupy(G, [13.2, -0.85], [16.2, -0.85], 3, 11.1, 13.5, 0.15, BILA); K.box(G, 13.0, 16.4, -1.05, 0, 13.4, 13.9, ZED);
  K.box(G, 5.4, L, -0.12, 0, 13.55, 13.75, STUK);

  // ===== parter: gotické portály a vstup se stříškou
  for (const u of [4.4, 13.65]) {
    K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: 4.2, rady: [[0.5, 2.1]], oblouk: 'lom', sklo: STUK, ram: null, parapet: false, sviti: 0, od: 0.05 });
    K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: 3.5, rady: [[0.5, 2.1]], oblouk: 'lom', sklo: SKLO2, ram: null, parapet: false, sviti: 1, od: 0.1 });
    for (const d of [-0.65, 0.65]) K.box(G, u + d - 0.07, u + d + 0.07, -0.16, 0, 0.5, 4.3, ZEL);
    K.box(G, u - 1.7, u + 1.7, -0.16, 0, 2.05, 2.25, ZEL); K.box(G, u - 1.75, u + 1.75, -0.16, 0, 0.5, 1.1, ZEL);
  }
  const d0 = 9.1;
  K.box(G, d0 - 1.55, d0 + 1.55, -1.3, 0, 3.7, 5.2, BILA);
  for (const u of [d0 - 1.3, d0 + 1.3]) K.valec(G, u, -1.1, 0.22, 0, 3.7, 8, BILA);
  K.dvere(G, A, B, d0, 1.5, 2.6, { oblouk: 'pul', barva: ZEL, ram: STUK, ramS: 0.2 });
  const rs = [['#8a6a3c', 1.75, 5.2], ['#4f6b4a', 1.4, 5.75], ['#a07a45', 1.1, 6.35], ['#5a6b4a', 0.85, 7.0], ['#8a6a3c', 0.65, 7.6], ['', 0.45, 8.2]];
  for (let i = 0; i < 5; i++) {
    const [c, r, h] = rs[i], [, r2, h2] = rs[i + 1], q = (R, H) => [[d0 - R, 0, H], [d0 - R, -R * 0.85, H], [d0 + R, -R * 0.85, H], [d0 + R, 0, H]], a = q(r, h), b = q(r2, h2);
    for (let k = 0; k < 3; k++) K.quad('X', G, a[k], a[k + 1], b[k + 1], b[k], c);
  }
}
