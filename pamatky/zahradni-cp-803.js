// Zahradní 803, Humboldt Park Hotel: lososový dům s bílými články na JV konci řady, JV strana volná. Průčelí 7 os, bosované přízemí
// s půlkruhovými okny, sloupový portál a balkony s balustrádou, 3 patra, nad korunní římsou nízké patro s půlkruhovými okny a štítky,
// břidlicová mansarda s bílými oblými vikýři k ulici i k JV. Nad ní téměř plochá světlá plechová střecha s hřebeny podle ortofota,
// na V nároží vysoký pavilon (tmavý komolý jehlan, plechová čepička, kovaný hřebínek), vzadu druhý, nižší pavilon s valbovou čepicí
// a vikýři, uprostřed malý jehlan. Podél JV strany nízká restaurace s plochou střechou. Dvorní stěny jsou odhad. Podle fotek 104, 107,
// 114, ortofota a laseru DMP 1G (střecha 24,2–25,5 m, nároží 27,6 m nad ulicí).
// Rámec G: s podél ulice od V nároží k SZ (Rudolf II.), t dovnitř bloku, h nad terasou před průčelím (horní konec ulice).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1004.78, 1495.92), Q = w(989.02, 1507.78), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.max(ul(1), ul(18.7)) - M.g, G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.8);
  const L = 19.72, D = 15.2, A = [0, 0], B = [L, 0], ZA = [L, D], ZB = [0, D];
  // střecha z příčného řezu [[t, h], …] protažená podél s0..s1, boky (štítové zdi) od výšky e
  const rez = (s0, s1, prof, barvy, e, zed) => {
    for (let i = 0; i + 1 < prof.length; i++) {
      const [t0, h0] = prof[i], [t1, h1] = prof[i + 1];
      K.quad('R', G, [s0, t0, h0], [s1, t0, h0], [s1, t1, h1], [s0, t1, h1], barvy[i]);
      for (const s of [s0, s1]) K.quad('X', G, [s, t0, e], [s, t1, e], [s, t1, h1], [s, t0, h0], zed);
    }
  };
  const komin = (s, t, a, b, h0, h1, col) => { K.box(G, s - a / 2, s + a / 2, t - b / 2, t + b / 2, h0, h1, col); K.box(G, s - a / 2 - 0.08, s + a / 2 + 0.08, t - b / 2 - 0.08, t + b / 2 + 0.08, h1 - 0.25, h1, K.sv(col, 0.85), { top: '#4a4744' }); };
  const balkon = (u0, u1, h, k, deska, zab) => { K.box(G, u0, u1, -k, 0, h - 0.25, h, deska); for (const u of [u0 + 0.25, u1 - 0.25]) K.box(G, u - 0.12, u + 0.12, -k * 0.7, 0, h - 0.8, h - 0.25, deska); K.box(G, u0, u1, -k, -k + 0.06, h, h + 0.95, zab); for (const u of [u0, u1 - 0.06]) K.box(G, u, u + 0.06, -k, 0, h, h + 0.95, zab); };
  const ZED = '#e0b193', BILA = '#f0ebe1', ZAD = '#e8cbb8', SOKL = '#a89c90', BRID = '#4b5058', PLECH = '#a3abb1', PLECH2 = '#8f989f', SKLO = '#3b4552', DVERE = '#40302a', KAM = '#cfc4ae', ZAB = '#33353a';
  const E = 18.6, E2 = 21.6, M1 = 24.2, H = 25.4, T = 27.3;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.8, SOKL, { vicko: false });
  K.hranol(G, P, 0.8, E2, ZED, { vicko: PLECH2 });
  const JA = [0, T], JB = [0, 0];                                    // JV strana (vnějšek −s)
  // ===== dvorní stěny: světlejší omítka vytažená až pod plochou střechu
  for (const e of K.hrany(G, P)) {
    if (e.n[1] < -0.9 || e.n[0] < -0.9 || e.L < 1.2) continue;
    if (e.A[0] > 19 && e.B[0] > 19) continue;                         // štít k Rudolfovi II.
    const pav = e.A[1] > 28.5 && e.B[1] > 28.5;
    K.box(G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0])), 0, e.L, -0.05, 0.25, 0.8, pav ? E2 : M1, ZAD, { top: BILA });
    if (e.L < 2.5) continue;
    const n = Math.max(1, Math.round(e.L / 2.6)), pz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: pz, pocet: n, sirka: 1.1, rady: [[6.4, 8.5], [10.7, 12.7], [14.8, 16.7], [19.0, 20.6]], sklo: SKLO, ram: BILA, ramS: 0.14, parapet: true, od: 0.1 });
    if (!pav) K.okna(G, e.A, e.B, { pozice: pz, pocet: n, sirka: 1.0, rady: [[22.2, 23.4]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.1 });
  }
  // ===== střecha: mansarda k JV a k ulici, světlé plechové plochy
  K.quad('R', G, [-0.25, T, E2], [-0.25, -0.25, E2], [1.5, 1.4, M1], [1.5, T, M1], BRID);
  K.quad('R', G, [-0.25, -0.25, E2], [L, -0.25, E2], [L, 1.4, M1], [1.5, 1.4, M1], BRID);
  K.quad('X', G, [-0.1, T, E2], [1.5, T, E2], [1.5, T, M1], [-0.1, T, E2 + 0.1], ZAD);
  K.quad('X', G, [L, 0, E2], [L, D, E2], [L, D, M1], [L, 1.4, M1], ZAD);
  const pl = (a, b, c, d, col = PLECH) => K.quad('R', G, a, b, c, d, col);
  pl([1.5, 1.4, M1], [L, 1.4, M1], [L, 7, H], [1.5, 7, H], K.sv(PLECH, 0.93));         // přední plocha
  K.quad('X', G, [1.5, 7, M1], [L, 7, M1], [L, 7, H], [1.5, 7, H], PLECH2);
  pl([12.6, 7, H - 0.2], [L, 7, H - 0.2], [L, D + 0.15, M1], [12.6, D + 0.15, M1]);         // zadní plocha u Rudolfa
  pl([1.5, 7, M1], [7.2, 7, H], [7.2, T, H], [1.5, T, M1], K.sv(PLECH, 0.97)); pl([7.2, 7, H], [13.8, 7, M1], [13.8, T, M1], [7.2, T, H]);
  K.tri('X', G, [1.5, T, M1 - 0.2], [13.8, T, M1 - 0.2], [7.2, T, H], ZAD);
  K.tram(G, [7.2, 7, H + 0.05], [7.2, T, H + 0.05], 0.3, 0.12, '#bcc3c8'); K.tram(G, [1.5, 7, H + 0.06], [L, 7, H + 0.06], 0.3, 0.14, '#bcc3c8');
  for (let t = 9; t < T; t += 1.8) { K.tram(G, [1.5, t, M1 + 0.03], [7.2, t, H + 0.03], 0.07, 0.06, PLECH2); K.tram(G, [7.2, t, H + 0.03], [13.8, t, M1 + 0.03], 0.07, 0.06, PLECH2); }
  K.box(G, 10.6, 13.6, 13.6, 16.6, M1, H - 0.1, ZAD); K.jehlan(G, 12.1, 15.1, 2.35, 0, H - 0.15, H + 1.4, 4, PLECH2);
  for (const [s, t, a] of [[12.3, 12.6, 0.9], [7.0, 14.2, 0.9], [5.3, 22.5, 0.6], [15.6, 6.9, 0.7]]) komin(s, t, a, 0.6, M1, H + 1.3, '#d9d5cc');
  for (const s of [10.8, 11.9]) K.box(G, s - 0.4, s + 0.4, 9.6, 10.8, M1 + 0.3, H - 0.25, '#4d5a64');
  // vikýře v mansardě (bílé, oblé)
  const vik = (F, w0 = 1.15) => {                                    // F: líc v t = 0, ven −t
    K.box(F, -w0 / 2, w0 / 2, 0, 1.6, E2 + 0.35, E2 + 2.0, BILA);
    const o = Array.from({ length: 7 }, (_, i) => [w0 / 2 + 0.1 - (w0 + 0.2) * i / 6, E2 + 2.0 + Math.sin(Math.PI * i / 6) * 0.35]);
    for (let i = 0; i < 6; i++) K.quad('R', F, [o[i][0], -0.15, o[i][1]], [o[i][0], 1.8, o[i][1]], [o[i + 1][0], 1.8, o[i + 1][1]], [o[i + 1][0], -0.15, o[i + 1][1]], '#6c737a');
    K.profil(F, [-w0 / 2 - 0.1, 0], [w0 / 2 + 0.1, 0], o.slice().reverse().map(([u, h]) => [u + w0 / 2 + 0.1, h]), 0.12, BILA);
    K.okna(F, [-w0 / 2, 0], [w0 / 2, 0], { pocet: 1, sirka: 0.7, rady: [[E2 + 0.55, E2 + 1.85]], sklo: SKLO, ram: null, parapet: false });
  };
  for (const s of [6.9, 9.4, 12.0, 14.7, 17.6]) vik(G.sub(s, 0.2, 0));
  for (const t of [10.0, 12.7, 15.4, 18.1, 20.8, 23.5, 26.0]) vik(G.sub(0.2, t, -Math.PI / 2));
  // pavilony: komolý jehlan z břidlice a plechová čepička
  const pavilon = (s0, s1, t0, t1, h0, h1, k, v, cepice) => {
    const a = [[s0 - 0.15, t0 - 0.15], [s1 + 0.15, t0 - 0.15], [s1 + 0.15, t1 + 0.15], [s0 - 0.15, t1 + 0.15]], b = [[s0 + k, t0 + k], [s1 - k, t0 + k], [s1 - k, t1 - k], [s0 + k, t1 - k]];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', G, [...a[i], h0], [...a[j], h0], [...b[j], h1], [...b[i], h1], BRID); }
    K.box(G, s0 + k - 0.4, s1 - k + 0.4, t0 + k - 0.4, t1 - k + 0.4, h1 - 0.1, h1 + 0.1, PLECH2);
    K.valba(G, s0 + k - 0.4, s1 - k + 0.4, t0 + k - 0.4, t1 - k + 0.4, h1 + 0.1, v, cepice, { presah: 0.05, tasky: false, osa: t1 - t0 > s1 - s0 ? 't' : 's' });
  };
  K.box(G, -0.1, 5.1, -0.1, 8.1, E, E2 + 0.5, ZED); K.rimsa(G, [[-0.1, -0.1], [5.1, -0.1], [5.1, 8.1], [-0.1, 8.1]], E2 - 0.25, 0.75, 0.15, BILA);
  for (const [x, y, os] of [[[0, -0.1], [5.1, -0.1], [1.5, 3.8]], [[-0.1, 8.1], [-0.1, 0], [1.2, 3.9, 6.6]]]) K.okna(G, x, y, { pozice: os, pocet: os.length, sirka: 1.0, rady: [[19.3, 20.4]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.2, parapet: false });
  pavilon(0.1, 4.9, 0.1, 7.9, E2 + 0.5, 26.4, 0.95, 1.2, PLECH);
  for (let t = 2.6; t < 5.6; t += 0.4) K.box(G, 2.46, 2.54, t, t + 0.12, 27.5, 28.1, ZAB); K.box(G, 2.46, 2.54, 2.5, 5.6, 27.75, 27.83, ZAB);
  for (const t of [2.5, 5.6]) K.box(G, 2.45, 2.55, t - 0.05, t + 0.05, 27.4, 29.2, ZAB);
  for (const [F, u] of [[G, 2.5], [G.sub(0, 0, -Math.PI / 2), -4.0]]) K.box(F.sub(u, 0.55), -0.6, 0.6, -0.35, 0.8, E2 + 0.8, E2 + 2.7, BILA), K.okna(F, [u - 0.6, 0.2], [u + 0.6, 0.2], { pocet: 1, sirka: 0.75, rady: [[E2 + 1.0, E2 + 2.2]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false });
  pavilon(6.9, 13.7, 21.6, 29.0, E2, 25.2, 0.9, 1.5, PLECH);
  K.box(G, 8.4, 12.2, 23.4, 24.2, 25.5, 26.4, '#4d5a64', { top: PLECH2 });
  K.rimsa(G, [[6.8, 21.6], [13.8, 21.6], [13.8, 29.1], [6.8, 29.1]], E2 - 0.4, 0.4, 0.25, BILA);
  for (const s of [8.4, 10.3, 12.2]) vik(G.sub(s, 28.9, Math.PI), 1.0);
  vik(G.sub(13.6, 26.4, Math.PI / 2), 1.0);
  // ===== průčelí k ulici a JV strana (stejné členění)
  const FR = [1.5, 3.8, 6.7, 9.4, 12.05, 14.9, 17.2], BO = [1.3, 3.9, 6.6, 9.3, 12.0, 14.7, 17.4, 20.1, 22.7, 25.2].map((t) => T - t).reverse();
  for (const [a, b, os, ln] of [[A, B, FR, L], [JA, JB, BO, T]]) {
    const o = { pozice: os, pocet: os.length, sklo: SKLO, ram: BILA, ramS: 0.2, parapet: false };
    K.okna(G, a, b, { ...o, sirka: 1.15, rady: [[1.8, 3.3]], oblouk: 'pul', sviti: 0.5 });
    K.okna(G, a, b, { ...o, sirka: 1.1, rady: [[6.2, 8.3], [10.5, 12.6], [14.7, 16.7]], pricle: BILA });
    K.okna(G, a, b, { ...o, sirka: 1.0, rady: [[19.3, 20.4]], oblouk: 'pul' });
    const F = G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]));
    for (const [h, v, k] of [[5.0, 0.35, 0.25], [9.5, 0.25, 0.18], [13.6, 0.35, 0.25], [E - 0.5, 0.6, 0.6], [E2 - 0.25, 0.25, 0.2]]) K.box(F, 0, ln, -k, 0, h, h + v, BILA);
    K.pasy(G, a, b, 1.0, 5.0, 0.55, K.sv(ZED, 0.92));
    for (const u of [0.25, ln - 0.25]) K.box(F, u - 0.25, u + 0.25, -0.1, 0, 5, E - 0.5, BILA);
    for (const u of os) { K.box(F, u - 0.8, u + 0.8, -0.2, 0, 8.6, 8.8, BILA); K.box(F, u - 0.8, u + 0.8, -0.2, 0, 12.9, 13.1, BILA); if (u > 5.2 && (ln < 20 || u < ln - 8.2)) K.profil(F, [u - 0.85, 0], [u + 0.85, 0], [[0, E2 - 0.1], [1.7, E2 - 0.1], [0.85, E2 + 0.45]], 0.15, BILA); }
  }
  const bal = (u0, u1, h, k) => { K.box(G, u0, u1, -k, 0, h - 0.28, h, BILA); K.balustrada(G, [u0 + 0.1, -k + 0.12], [u1 - 0.1, -k + 0.12], h, 0.85, BILA, { krok: 0.4 }); for (const u of [u0 + 0.1, u1 - 0.1]) K.box(G, u - 0.12, u + 0.12, -k, 0, h, h + 0.85, BILA); };
  for (const h of [5.3, 9.9]) { bal(0.4, 5.0, h, 1.1); bal(13.8, 18.4, h, 1.1); bal(7.4, 11.4, h, 2.0); }
  K.box(G, 7.5, 11.3, -1.9, 0, 4.4, 5.05, BILA); K.sloupy(G, [7.8, -1.7], [11.0, -1.7], 2, 0.8, 4.4, 0.25, ZED); K.sloupy(G, [7.8, -1.7], [11.0, -1.7], 2, 6.1, 9.6, 0.2, BILA);
  K.dvere(G, A, B, 9.4, 1.5, 3.4, { h0: 0.8, barva: DVERE, ram: BILA, ramS: 0.25, oblouk: 'pul' });
  // terasa se schodištěm před domem
  K.box(G, 0.5, L - 0.3, -2.6, 0, DNO, 0.8, KAM, { top: '#b3a48e' }); K.schody(G.sub(9.4, -2.6, -Math.PI / 2), 2.6, 0, -1.9, 1.9, DNO, 0.8, 7, KAM);
  K.balustrada(G, [0.6, -2.5], [7.3, -2.5], 0.8, 0.85, BILA, { krok: 0.5 }); K.balustrada(G, [11.5, -2.5], [L - 0.4, -2.5], 0.8, 0.85, BILA, { krok: 0.5 });
  // nízká restaurace podél JV strany (mimo půdorys z dat, ortofoto + laser ~5 m nad ulicí)
  K.box(G, -6.0, -1.8, 4.5, 20.5, DNO, 4.6, '#dfcfb4', { top: '#97836f' }); K.rimsa(G, [[-6, 4.5], [-1.8, 4.5], [-1.8, 20.5], [-6, 20.5]], 4.4, 0.55, 0.12, BILA);
  for (const t of [8, 10.6, 13.2, 15.8]) K.box(G, -4.5, -3.4, t, t + 1.0, 4.6, 4.8, '#d8d4ca');
  K.okna(G, [-6, 20.5], [-6, 4.5], { pocet: 6, sirka: 1.7, rady: [[1.2, 3.6]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, sviti: 0.7 });
}
