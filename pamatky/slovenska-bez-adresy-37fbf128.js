// Slovenská, velká oblouková hala jižně od kurtů Gejzírparku (79 × 44 m): světlá plechová válcová střecha s hřebenem podél delší
// strany, na severu nad vstupy vysunutá markýza přes 55 m délky, vedle halový přístřešek s tmavou střechou (bez oid).
// Podle orta; hala je mladší než laser, výška ~11 m je odhad podle délky stínu, stěny a vrata jsou odhad bez fotky.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  // půdorys z dat podle začátku oid v rámci G
  const ring = (G, o, tol = 0.3) => K.zjednodus(K.ccw(M.data.budovy.find((b) => b.oid.startsWith(o)).ring.map(([x, y]) => G.st(...w(x, y)))), tol);
  // rámec: s k východu (řeka), t k severu (kurty); terén mapy je pod halou šikmý (rozdíl ~17 m, ve skutečnosti rovina), podlaha je proto
  // zhruba uprostřed: západní konec je zčásti ve svahu, východní stojí na podnoži
  const zd = -0.5, F = K.F.sub(0, 0, 0, zd), DNO = Math.min(K.dno, K.dno - zd) - 0.8, P = ring(F, '37fb', 0.8);
  const STENA = '#b9bdbd', SOKL = '#97958f', STR = '#bcc2c5', SKLO = '#4b5a66', VRATA = '#66757f', BILA = '#e8eaea';
  const L = 39.65, W = 21.8, H0 = 2.2, V = 8.8, RR = (W * W + V * V) / (2 * V), h = (t) => H0 + V - RR + Math.sqrt(Math.max(0, RR * RR - t * t));
  K.hranol(F, P, DNO, -2.5, SOKL, { vicko: false }); K.hranol(F, P, -2.5, 0.6, K.sv(STENA, 0.9), { vicko: false }); K.hranol(F, P, 0.6, H0, STENA, { vicko: false });
  const N = 22, ts = Array.from({ length: N + 1 }, (_, i) => -W - 0.15 + (2 * W + 0.3) * i / N);
  for (let i = 0; i < N; i++) K.quad('R', F, [-L - 0.3, ts[i], h(ts[i])], [L + 0.3, ts[i], h(ts[i])], [L + 0.3, ts[i + 1], h(ts[i + 1])], [-L - 0.3, ts[i + 1], h(ts[i + 1])], STR);
  for (let s = -L; s <= L; s += 4.4) for (let i = 0; i < N; i += 2) K.tram(F, [s, ts[i], h(ts[i]) + 0.03], [s, ts[i + 2], h(ts[i + 2]) + 0.03], 0.08, 0.08, K.sv(STR, 0.88));   // spoje plechu
  K.box(F, -L, L, -0.2, 0.2, H0 + V - 0.05, H0 + V + 0.18, BILA);                                             // hřebenový větrák
  for (const t of [9.5, 13, 16]) for (const s of [L]) K.tram(F, [-s, t, h(t) + 0.03], [s, t, h(t) + 0.03], 0.08, 0.06, K.sv(STR, 1.1));
  // štíty (oblouk) s lemem, vrata a pás oken
  for (const [A, B, k] of [[[-L, W], [-L, -W], -1], [[L, -W], [L, W], 1]]) {
    const prof = ts.slice(1, -1).map((t) => [t + W, h(t)]);
    K.profil(F, A, B, [[0, H0], ...prof, [2 * W, H0]], 0.1, STENA, { od: 0 });
    K.lem(F, A, B, [[0, H0 - 0.1], ...prof.map(([u, v]) => [u, v - 0.12]), [2 * W, H0 - 0.1]], BILA, 0.18, 0.35, 0);
    K.pilastry(F, A, B, [7.3, 14.5, 21.8, 29.1, 36.3], 0.25, 0.2, 0.4, 7.2, K.sv(STENA, 0.88));
    K.okna(F, A, B, { pozice: [10.9, 18.1, 25.4, 32.7], pocet: 4, sirka: 6.0, rady: [[5.3, 6.9]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, od: 0.14 });
    K.okna(F, A, B, { pozice: [18.1, 25.4], pocet: 2, sirka: 4.4, rady: [[0.2, 4.4]], sklo: VRATA, ram: BILA, ramS: 0.15, parapet: false, sviti: 0, od: 0.14 });
  }
  // severní vysunutá část: střecha vybíhá rovně, pod ní svislá stěna s vchody
  const a = -23.4, b = 32, t1 = 15.2, t2 = 22.6, z1 = h(t1) + 0.1, z2 = 5.0;
  K.quad('R', F, [a, t1, z1], [b, t1, z1], [b, t2 + 0.3, z2], [a, t2 + 0.3, z2], K.sv(STR, 0.97));
  K.box(F, a, b, 20.5, 22.2, DNO, z2 - 0.05, STENA);
  for (const s of [a, b]) { K.tri('X', F, [s, t1, z1], [s, t2 + 0.2, z2], [s, 22.2, H0], STENA); K.tri('X', F, [s, t1, z1], [s, 22.2, H0], [s, t1, H0], STENA); }
  K.okna(F, [b, 22.2], [a, 22.2], { pocet: 9, okraj: 1.5, sirka: 3.6, rady: [[0.5, 3.2]], sklo: SKLO, ram: BILA, ramS: 0.14, parapet: false });
  // přístřešek u severozápadního rohu (na ortu jasně vidět, bez oid)
  const Q0 = K.svet.sub(...w(997.0, -65.6), -0.2447), q = Q0.sub(0, 0, 0, K.vyskaF(Q0, 0, 0));
  K.box(q, -4, 4, -5.6, 5.6, -2, 2.9, '#a7a9a5'); K.quad('R', q, [-4.4, -6, 3.0], [4.4, -6, 3.0], [4.4, 6, 3.6], [-4.4, 6, 3.6], '#4c535a');
  for (const s of [-4, 4]) K.tri('X', q, [s, -5.6, 2.9], [s, 5.6, 2.9], [s, 5.6, 3.5], '#a7a9a5'); K.quad('X', q, [-4, 5.6, 2.9], [4, 5.6, 2.9], [4, 5.6, 3.5], [-4, 5.6, 3.5], '#a7a9a5');
  for (let t = -5.6; t < 6; t += 1.4) K.box(q, -4.4, 4.4, t, t + 0.08, 3.02 + (t + 6) * 0.05, 3.08 + (t + 6) * 0.05, '#626a71');
}
