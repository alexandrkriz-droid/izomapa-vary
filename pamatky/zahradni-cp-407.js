// Zahradní 407: bílý až světle šedozelený dům vedle nároží 616. Tmavě šedá mansarda se 7 bílými vikýři k ulici, nad ní plochá
// hnědočervená část a dva hnědé nástavce dozadu (orto, laser 403–406,4 m n. m.), terasa na JZ. Průčelí podle fotek z Commons
// (097, 110): štítky v 1. patře, konzolová římsa, prosklená terasa nad ulicí na bílých podpěrách. Zadní strana odhad. Reklama vynechána.
// Rámec G: s podél ulice od JV (616) k SZ, t dozadu do svahu.
export default function (M, K) {
  const ZED = '#dfe3da', BILA = '#f3f2ec', DVUR = '#e6e2d6', SKLO = '#3b4552', SOKL = '#a9a59c';
  const MANS = '#46454a', HNEDA = '#6e4a46', SEDA = '#5d5e62', NAST = '#75595a';
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  // h = m n. m. − 380 (přímo podle laseru); posun VZ srovná rámec s úrovní ulice v mapě (mapa má terén vyhlazený)
  const VZ = -7.6, O = [1173.65 - OX, 1412.54 - OY], G = K.ramec(O[0], O[1], VZ, Math.atan2(5.45, -19.42));
  const DNO = K.dno + M.g - VZ - 1;
  const okn = (A, B, rady, o = {}) => {                               // okna rovnoměrně po zdi
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), n = o.n || Math.max(1, Math.round(l / (o.roz || 2.6)));
    K.okna(G, A, B, { pozice: o.poz || Array.from({ length: n }, (_, i) => l * (i + 0.5) / n), pocet: o.poz ? o.poz.length : n, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, ...o.k });
  };
  // hmota protažená podél s: řez [[t, h]…], barvy střešních ploch po úsecích, boky (štíty) barvou zdi
  const rez = (s0, s1, r, barvy, bok, od) => {
    for (let i = 0; i + 1 < r.length; i++) K.quad('R', G, [s0, ...r[i]], [s1, ...r[i]], [s1, ...r[i + 1]], [s0, ...r[i + 1]], barvy[i]);
    const t0 = r[0][0], t1 = r[r.length - 1][0], p = [[0, od], ...r.map(([t, h]) => [t - t0, h]), [t1 - t0, od]];
    for (const s of [s0, s1]) K.profil(G, [s, t0], [s, t1], p, 0.04, bok);
  };
  const L = 20.17, P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 2.2, SOKL, { vicko: false }); K.hranol(G, P, 2.2, 20.4, ZED, { vicko: SEDA });
  K.rimsa(G, P, 5.9, 0.35, 0.2, BILA); K.rimsa(G, P, 19.9, 0.5, 0.5, BILA);
  // zadní trakt nad římsou: světlé stěny, šedé plochy s atikou
  K.box(G, 0.1, L - 0.1, 3.6, 11.3, 20.4, 23.4, DVUR, { top: SEDA });
  K.box(G, 0.1, L - 0.1, 11.1, 11.35, 23.4, 23.8, BILA); for (const s of [0.1, L - 0.35]) K.box(G, s, s + 0.25, 4, 11.3, 23.4, 23.8, BILA);
  // mansarda do ulice a plochá hnědočervená část
  rez(0.05, L - 0.05, [[-0.15, 20.4], [1.6, 23.2], [6.0, 24.4], [6.05, 23.4]], [MANS, HNEDA, HNEDA], MANS, 20.3);
  // dva nástavce dozadu
  K.box(G, 8.2, 14.6, 5.2, 12.6, 20.4, 26.2, DVUR, { top: NAST }); K.box(G, 8.0, 14.8, 5.0, 12.8, 26.2, 26.45, '#8d7a78', { top: NAST });
  K.box(G, 2.4, 7.4, 4.8, 11.35, 23.4, 24.8, DVUR, { top: NAST }); K.box(G, 2.2, 7.6, 4.6, 11.5, 24.8, 25.0, '#8d7a78', { top: NAST });
  for (const s of [10.1, 12.5]) K.box(G, s - 0.05, s + 0.05, 5.0, 12.8, 26.45, 26.55, '#5c4446');
  const R = [[8.4, 10.2], [12.2, 14.0], [16.0, 17.8]];
  okn([14.6, 12.72], [8.2, 12.72], [[21.4, 23.0], [24.0, 25.5]], { n: 3 }); okn([7.4, 11.4], [2.4, 11.4], [[21.4, 23.0]], { n: 2 });
  okn([L, 11.37], [15, 11.37], [[21.2, 22.8]], { n: 2 }); okn([7.4, 11.36], [2.4, 11.36], [[23.6, 24.6]], { n: 2, k: { sirka: 1.3 } });
  okn([14.62, 5.6], [14.62, 11.2], [[24.0, 25.4]], { n: 2 }); okn([8.18, 11.2], [8.18, 5.6], [[25.1, 25.9]], { n: 2, k: { sirka: 0.8 } });
  for (const e of K.hrany(G, P)) { if (e.L < 2 || e.n[1] < -0.8 || e.n[0] < -0.6) continue; okn(e.A, e.B, R, { roz: 2.8 }); }
  // terasa se zábradlím na JZ ploše, komíny
  K.balustrada(G, [L - 0.3, 11.2], [15, 11.2], 23.8, 0.8, '#8b8f92', { krok: 0.8, sokl: false });
  for (const [s, t] of [[0.6, 6.4], [L - 0.6, 5.6], [7.9, 6.8]]) K.box(G, s - 0.4, s + 0.4, t - 0.6, t + 0.6, 23, 26.0, '#dcd8cf', { top: '#4e4a45' });
  // ===== průčelí do ulice (8 os)
  const A = [0, 0], B = [L, 0], OSY = Array.from({ length: 8 }, (_, i) => 1.4 + i * 2.482);
  okn(A, B, [[2.6, 5.2]], { poz: OSY, k: { sirka: 1.5 } }); okn(A, B, [[8.0, 10.4], [12.4, 14.6], [16.3, 18.3]], { poz: OSY, k: { sirka: 1.1, pricle: BILA } });
  OSY.forEach((u, i) => {
    if (i % 2) K.profil(G, [u - 0.9, 0], [u + 0.9, 0], [[0, 10.75], [1.8, 10.75], [0.9, 11.4]], 0.25, BILA); else K.profil(G, [u - 0.9, 0], [u + 0.9, 0], [[0, 10.75], [1.8, 10.75], [1.4, 11.15], [0.9, 11.3], [0.4, 11.15]], 0.25, BILA);
    K.box(G, u - 0.75, u + 0.75, -0.15, 0, 7.1, 7.85, BILA); K.box(G, u - 0.6, u + 0.6, -0.12, 0, 18.7, 19.3, BILA);
  });
  for (let s = 0.4; s < L; s += 0.85) K.box(G, s - 0.12, s + 0.12, -0.42, 0, 19.45, 19.9, BILA);
  K.box(G, 8.4, 11.8, -1.0, 0, 11.6, 11.8, BILA); K.balustrada(G, [8.4, -0.95], [11.8, -0.95], 11.8, 0.95, BILA, { krok: 0.45 });
  for (let i = 0; i < 7; i++) {                                       // bílé vikýře s pultovou stříškou
    const u = 1.9 + i * 2.73;
    K.box(G, u - 0.75, u + 0.75, 0.2, 2.6, 20.5, 22.95, BILA, { top: MANS }); K.box(G, u - 0.85, u + 0.85, 0.05, 2.6, 22.95, 23.1, MANS);
    okn([u - 0.75, 0.2], [u + 0.75, 0.2], [[20.9, 22.6]], { n: 1, k: { sirka: 0.85, pricle: BILA } });
  }
  // prosklená terasa nad chodníkem na šikmých bílých podpěrách
  K.box(G, 0.6, L - 0.6, -3.3, 0, 3.0, 3.25, BILA); K.quad('R', G, [0.4, -3.6, 5.3], [L - 0.4, -3.6, 5.3], [L - 0.4, 0, 6.0], [0.4, 0, 6.0], '#7f9391');
  for (let i = 0; i <= 8; i++) { const s = 0.8 + i * (L - 1.6) / 8; K.box(G, s - 0.07, s + 0.07, -3.3, -3.16, 3.2, 5.35, BILA); if (i % 2 === 0) K.tram(G, [s, -0.1, 0.8], [s, -3.0, 3.0], 0.2, 0.2, BILA); }
  K.box(G, 0.7, L - 0.7, -3.22, -3.18, 3.25, 4.2, '#a9b9ba');
}
