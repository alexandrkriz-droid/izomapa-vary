// Slovenská 2027 – bývalá čerpací stanice u silnice: nízký bílý kiosk pod skálou (obrys z dat) a před ním zastřešení na sloupech
// s hnědou valbovou střechou z tašek až k silnici. Podle fotky 017 (2007), orta (dnes bez stojanů, vedle modré slunečníky)
// a laseru (hřeben 6,6 m, okap 4,6 m). Reklamy, totem a stojany vynechány.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  // půdorys z dat podle začátku oid v rámci G
  const ring = (G, o, tol = 0.3) => K.zjednodus(K.ccw(M.data.budovy.find((b) => b.oid.startsWith(o)).ring.map(([x, y]) => G.st(...w(x, y)))), tol);
  // rámec zastřešení: s od kiosku k silnici (jihovýchod), t k severovýchodu; výšky od plochy pod střechou
  const C = w(951.6, -70.1), G0 = K.svet.sub(C[0], C[1], -0.56), zd = K.vyskaF(G0, 1, -5), F = G0.sub(0, 0, 0, zd), DNO = K.dno - Math.max(0, zd) - 3;
  const ZED = '#e6e2d8', SOKL = '#8d8478', STR = '#7a5a4c', DREVO = '#5f4336', SKLO = '#39434f', BILA = '#f1ece0', E = 4.5, L = 7.3, W = 4.2;
  K.stromyPryc(F, 0, 0, 8.5); K.stromyPryc(F, 3, -8, 4);
  for (const [x, y] of [[949, -79], [945, -84], [951, -85]]) K.stromyPryc(F, ...F.st(...w(x, y)), 5);         // volná plocha před stanicí (orto)
  // zastřešení: dřevěný límec, podhled, čtyři sloupy
  K.box(F, -L, L, -W, W, 3.95, E, DREVO, { dno: true });
  K.valba(F, -L, L, -W, W, E, 2.2, STR, { presah: 0.45 });
  for (const [s, t] of [[6.3, -3.3], [6.3, 3.3], [-1.6, -3.3], [-1.6, 3.3]]) K.box(F, s - 0.3, s + 0.3, t - 0.3, t + 0.3, DNO, 3.95, ZED);
  for (const s of [-3.2, -0.6, 2.4]) K.quad('X', F, [s, -2.9, 5.42], [s + 0.8, -2.9, 5.42], [s + 0.8, -2.0, 5.86], [s, -2.0, 5.86], '#8fa3b0');   // střešní okna
  // kiosk na obrysu z dat
  const Kk = K.F.sub(0, 0, 0, F.z - M.g), P = ring(Kk, 'ce14');
  K.hranol(Kk, P, DNO, 0.4, SOKL, { vicko: false }); K.hranol(Kk, P, 0.4, 3.0, ZED, { vicko: DREVO });
  K.valba(Kk, -7.5, 7.5, -2.2, 2.2, 3.0, 0.85, STR, { presah: 0.4 });
  const o = { sklo: SKLO, ram: BILA, ramS: 0.13 };
  for (const e of K.hrany(Kk, P)) if (e.L > 3 && Math.cos(Kk.a) * e.n[0] - Math.sin(Kk.a) * e.n[1] > 0) K.okna(Kk, e.A, e.B, { rozestup: 2.4, okraj: 0.6, sirka: 1.5, rady: [[1.0, 2.5]], ...o });   // k silnici
  // modré slunečníky na jižní straně (orto)
  for (const [s, t] of [[4.6, -6.6], [3.4, -9.0], [6.2, -8.6]]) { const h = K.vyskaF(F, s, t); K.box(F, s - 0.05, s + 0.05, t - 0.05, t + 0.05, h, h + 2.2, BILA); K.jehlan(F, s, t, 1.5, 0, h + 1.9, h + 2.5, 4, '#8fb6cc', { buf: 'X' }); }
}
