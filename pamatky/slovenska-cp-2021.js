// Slovenská 2021 – hotel Gejzírpark u tenisového kurtu: dlouhá třípodlažní budova, dvě bílá podlaží a nad nimi vínové dřevěné
// obložení s řadou nízkých oken, nesouměrná mírná sedlová střecha z červeného zašlého plechu, vstupní část se žlutým parterem
// a balkonem na severu. Podle fotky 002, orta a laseru (hřeben blíž kurtu, okap k řece o ~3 m níž). Nápis vynechán.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  // půdorys z dat podle začátku oid v rámci G
  const ring = (G, o, tol = 0.3) => K.zjednodus(K.ccw(M.data.budovy.find((b) => b.oid.startsWith(o)).ring.map(([x, y]) => G.st(...w(x, y)))), tol);
  // rámec: s k jihu, t k řece (východ), h od terasy u kurtu
  const zd = K.vyskaF(K.F, 3, -9.2), F = K.F.sub(0, 0, 0, zd), DNO = Math.min(K.dno, K.dno - zd) - 0.5, P = ring(F, '03c7');
  const BILA = '#ebe7de', VINO = '#5e2a31', ZLUTA = '#d9b160', RAM = '#f4f1ea', SKLO = '#3d4854', SOKL = '#a39b90', STR = '#a5504a';
  const EZ = 10.6, EV = 8.2, HR = 13.1, TH = -2.6;
  K.hranol(F, P, DNO, 0.3, SOKL, { vicko: false }); K.hranol(F, P, 0.3, 6.2, BILA, { vicko: false }); K.hranol(F, P, 6.2, EV, VINO, { vicko: STR });
  // horní klín pod střechou: západní stěna a oba štíty
  K.quad('X', F, [21.1, -7.25, EV], [-14.4, -7.4, EV], [-14.4, -7.4, EZ], [21.1, -7.25, EZ], VINO);
  K.box(F, -21.05, -14.4, -8.2, -7.0, EV, EZ, VINO);
  K.profil(F, [21.1, -7.2], [21.1, 7.8], [[0, EV], [15, EV], [4.6, HR - 0.1], [0, EZ]], 0.08, VINO, { od: 0 });
  K.profil(F, [-21.05, 8.2], [-21.05, -8.2], [[0, EV], [16.4, EV], [16.4, EZ], [10.8, HR - 0.1]], 0.08, VINO, { od: 0 });
  // střecha s vybledlými pruhy
  const kz = (HR - EZ) / (TH + 7.3), kv = (HR - EV) / (7.8 - TH), Zt = -7.9, Vt = 8.4, z = (t) => (t < TH ? HR - (TH - t) * kz : HR - (t - TH) * kv) + 0.1;
  K.quad('R', F, [-21.6, -8.7, z(-8.7)], [-14.2, -8.7, z(-8.7)], [-14.2, TH, z(TH)], [-21.6, TH, z(TH)], STR);
  K.quad('R', F, [-14.2, Zt, z(Zt)], [21.6, Zt, z(Zt)], [21.6, TH, z(TH)], [-14.2, TH, z(TH)], STR);
  K.quad('R', F, [-21.6, TH, z(TH)], [21.6, TH, z(TH)], [21.6, Vt, z(Vt)], [-21.6, Vt, z(Vt)], STR);
  for (let i = 0; i < 46; i++) {
    const s = -21.2 + K.hash(i, 1) * 41, d = 0.6 + K.hash(i, 2) * 1.5, za = K.hash(i, 3) < 0.4, a = za ? -7.6 + K.hash(i, 4) * 2.4 : TH + K.hash(i, 4) * 7, b = za ? Math.min(TH, a + 2.6) : Math.min(8, a + 3.2);
    K.quad('R', F, [s, a, z(a) + 0.03], [s + d, a, z(a) + 0.03], [s + d, b, z(b) + 0.03], [s, b, z(b) + 0.03], K.mix(STR, '#cbb3ab', 0.25 + K.hash(i, 5) * 0.45));
  }
  for (const s of [-15, -7.5, 1, 8, 15]) K.box(F, s, s + 0.7, 0.4, 1.1, HR - 2.2, HR + 0.5, '#8d8780');
  K.box(F, -17.3, -17.2, TH - 0.05, TH + 0.05, HR, HR + 4.5, '#5a5d60'); K.box(F, -17.5, -17.0, TH - 0.1, TH + 0.1, HR + 2.8, HR + 3.6, '#5a5d60');   // anténa
  // západní průčelí
  const A = [-14.4, -7.4], B = [21.1, -7.2], osy = Array.from({ length: 12 }, (_, i) => 1.6 + i * 2.95), o = { sklo: SKLO, ram: RAM, ramS: 0.12, pricle: RAM };
  K.box(F, -0.6, 8.2, -8.0, -7.2, DNO, 2.9, ZLUTA, { top: STR });                                            // žlutý přístavek v přízemí
  K.okna(F, A, B, { pozice: osy, pocet: 12, sirka: 1.8, rady: [[0.9, 2.3]], vynech: [5, 6, 7], ...o });
  K.okna(F, [-0.6, -8.0], [8.2, -8.0], { pocet: 3, okraj: 0.7, sirka: 1.7, rady: [[0.9, 2.3]], ...o });
  K.okna(F, A, B, { pozice: osy, pocet: 12, sirka: 1.8, rady: [[3.9, 5.4]], ...o });
  K.okna(F, A, B, { pozice: osy, pocet: 12, sirka: 1.8, rady: [[8.6, 9.5]], od: 0.06, ...o });
  // vstupní část
  const C = [-21.05, -8.2], D = [-14.4, -8.2];
  K.box(F, -20.9, -14.5, -8.3, -8.18, 0.2, 3.0, ZLUTA); K.dvere(F, C, D, 3.3, 3.8, 2.6, { barva: '#4a3d36', ram: null, od: 0.16 });
  K.okna(F, C, D, { pozice: [1.7, 4.8], pocet: 2, sirka: 2.0, rady: [[3.7, 5.4], [8.6, 9.5]], od: 0.06, ...o });
  K.box(F, -21, -14.4, -9.5, -8.2, 3.05, 3.25, ZLUTA); K.box(F, -21, -14.4, -9.55, -9.45, 3.25, 4.15, VINO);
  for (const s of [-20.95, -14.55]) K.box(F, s, s + 0.12, -9.5, -8.2, 3.25, 4.15, VINO);
  // ostatní strany
  K.okna(F, [21.1, -7.2], [21.1, 7.8], { pocet: 4, okraj: 1.6, sirka: 1.6, rady: [[0.9, 2.3], [3.9, 5.4]], ...o });
  K.okna(F, [21.1, 7.85], [-21.05, 8.25], { pocet: 14, okraj: 1.4, sirka: 1.7, rady: [[0.9, 2.3], [3.9, 5.4], [6.7, 7.6]], ...o });
  // nižší přístavek k řece s červenou střechou
  K.box(F, -18.6, -11.2, 8.0, 11.6, DNO, 2.4, BILA); K.quad('R', F, [-18.9, 7.9, 3.7], [-10.9, 7.9, 3.7], [-10.9, 12, 2.4], [-18.9, 12, 2.4], STR);
  for (const s of [-18.6, -11.2]) K.tri('X', F, [s, 8, 2.4], [s, 11.6, 2.4], [s, 8, 3.7], BILA);
  // krček s nižší sedlovou střechou k plechové hale na severu (orto, laser ~2 m pod hřebenem hotelu)
  K.box(F, -24.55, -20.9, -4.6, 4.8, DNO, 6.2, BILA); K.box(F, -24.55, -20.9, -4.6, 4.8, 6.2, 8.4, VINO);
  K.sedlo(F, -25.6, -20.9, -4.6, 4.8, 8.4, 2.7, STR, { presah: 0.3, stit: VINO, tasky: false });
  K.okna(F, [-24.55, -4.6], [-21, -4.6], { pocet: 1, sirka: 1.7, rady: [[0.9, 2.3], [3.9, 5.4]], ...o });
}
