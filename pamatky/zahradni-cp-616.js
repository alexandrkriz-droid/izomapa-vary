// Zahradní 616: krémový nárožní dům Zahradní / Sadová s červenou taškovou mansardou, uprostřed průčelí trojúhelný štít se 3 okny
// a oválným okénkem. Před domem přízemní obchod s terasou (oid a61c9103) a podél Sadové o patro vyšší přístavek (v datech chybí,
// laser 387 m n. m., je na fotkách). Podle fotek z Commons (079, 097, 110, pavlova 201), orta a laseru (hřeben ~400 m n. m.).
// Zadní strana odhad. Nápisy vynechány. Rámec G: s podél Zahradní od nároží Sadové (JV) k SZ (407), t dozadu.
export default function (M, K) {
  const ZED = '#e9deba', OBCH = '#ebe6d6', BILA = '#f3eee0', SKLO = '#3b4552', TM = '#33302e', SOKL = '#b8a895';
  const TASKY = '#a5432f', HORNI = '#b0553a', ZLAB = '#8a4a32';
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  // h = m n. m. − 380 (přímo podle laseru); posun VZ srovná rámec s úrovní ulice v mapě (mapa má terén vyhlazený)
  const VZ = -7.1, O = [1190.15 - OX, 1407.91 - OY], G = K.ramec(O[0], O[1], VZ, Math.atan2(4.63, -16.5));
  const DNO = K.dno + M.g - VZ - 1;
  const okn = (A, B, rady, o = {}) => {                               // okna rovnoměrně po zdi
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), n = o.n || Math.max(1, Math.round(l / (o.roz || 2.6)));
    K.okna(G, A, B, { pozice: o.poz || Array.from({ length: n }, (_, i) => l * (i + 0.5) / n), pocet: o.poz ? o.poz.length : n, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, ...o.k });
  };
  const L = 17.13, D = 11.1, P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.6, SOKL, { vicko: false }); K.hranol(G, P, 0.6, 14.2, ZED, { vicko: ZLAB });
  K.rimsa(G, P, 13.8, 0.4, 0.6, BILA);
  K.mansarda(G, 0, L, 0, D, 14.2, 3.0, 0.9, 3.2, TASKY, { presah: 0.35, horni: HORNI });
  // střešní okna, komín, hřebenáče
  const SV = (s, t, h, dh) => K.quad('X', G, [s - 0.5, t, h], [s + 0.5, t, h], [s + 0.5, t + 1.1, h + dh], [s - 0.5, t + 1.1, h + dh], '#e8edf0', [0, 1, 0, 0]);
  for (const s of [4.3, 6.0, 11.5]) { const t = 7.6, y = 17.2 + 3.2 * (D - 0.9 - t) / 4.65; SV(s, t, y + 0.12, -0.757); }
  for (const s of [3.0, 13.2]) SV(s, 2.0, 17.2 + 3.2 * 1.1 / 4.65 + 0.12, 0.757);
  K.box(G, 9.2, 10.4, 6.6, 7.2, 18.5, 21.6, '#cdbd9c', { top: '#4e4a45' });
  // střední štít se třemi okny a oválem
  const a = 5.0, b = 12.1;
  K.box(G, a, b, -0.05, 1.6, 14.2, 17.3, ZED, { top: HORNI }); K.stit(G, [a, 0], [b, 0], 17.2, 2.5, ZED, 'troj', { tl: 0.4, lem: BILA });
  K.quad('R', G, [a - 0.2, -0.2, 17.2], [(a + b) / 2, -0.2, 19.85], [(a + b) / 2, 5.0, 19.85], [a - 0.2, 1.4, 17.3], TASKY); K.quad('R', G, [b + 0.2, -0.2, 17.2], [(a + b) / 2, -0.2, 19.85], [(a + b) / 2, 5.0, 19.85], [b + 0.2, 1.4, 17.3], TASKY);
  okn([a, -0.06], [b, -0.06], [[14.9, 16.6]], { n: 3, k: { pricle: BILA } }); K.box(G, a, b, -0.3, 0, 17.0, 17.25, BILA);
  okn([8.0, -0.2], [9.1, -0.2], [[18.0, 18.7]], { n: 1, k: { sirka: 0.55, oblouk: 'pul', ram: null } });
  for (const [s, t, uh] of [[2.6, 0.15, Math.PI], [14.6, 0.15, Math.PI]]) K.vikyr(G, s, t, uh, 1.6, 1.4, 14.3, 2.3, ZED, TASKY, { ram: BILA });
  K.vikyr(G, 0.15, 4.2, Math.PI / 2, 1.6, 1.4, 14.3, 2.3, ZED, TASKY, { ram: BILA }); K.vikyr(G, 0.15, 7.6, Math.PI / 2, 1.6, 1.4, 14.3, 2.3, ZED, TASKY, { ram: BILA });
  // okna
  const FR = [[4.6, 6.3], [7.9, 9.7], [11.3, 13.0]];
  okn([0, 0], [L, 0], FR, { poz: [1.4, 3.6, 6.4, 8.6, 10.8, 13.4, 15.7], k: { parapet: true, pricle: BILA } });
  for (const e of K.hrany(G, P)) { if (e.L < 3 || e.n[1] < -0.8 || e.n[0] > 0.7) continue; okn(e.A, e.B, e.n[1] > 0.5 ? FR : [[8.4, 10.1], [11.3, 13.0]], { roz: 2.7 }); }
  // ===== obchod s terasou před domem
  const Q = K.ccw(K.doRamu(G, M.budovy[1].p));
  K.hranol(G, Q, DNO, 3.5, OBCH, { vicko: '#b9b3a6' }); K.rimsa(G, Q, 3.2, 0.35, 0.25, TM);
  for (const e of K.hrany(G, Q)) {
    if (e.n[1] > 0.7) continue;
    if (e.L > 2) K.okna(G, e.A, e.B, { pocet: Math.max(1, Math.round(e.L / 2.4)), okraj: 0.6, sirka: 1.5, rady: [[0.7, 2.7]], sklo: '#2b3036', ram: TM, ramS: 0.12, parapet: false, sviti: 0.8 });
    K.pasy(G, e.A, e.B, 0.4, 3.1, 0.6, K.sv(OBCH, 0.88), { od: 0.02 });
    K.balustrada(G, e.A, e.B, 3.55, 1.0, '#4a4644', { krok: 0.5 });
    for (let u = 0.2; u < e.L; u += 3.2) K.box(G, e.A[0] + (e.B[0] - e.A[0]) * u / e.L - 0.2, e.A[0] + (e.B[0] - e.A[0]) * u / e.L + 0.2, e.A[1] + (e.B[1] - e.A[1]) * u / e.L - 0.2, e.A[1] + (e.B[1] - e.A[1]) * u / e.L + 0.2, 3.5, 4.7, OBCH);
  }
  // přístavek do Sadové: dvě podlaží, tmavě rámované výlohy, obloučkový štítek
  K.box(G, -3.1, 0, 0.6, 8.6, DNO, 7.0, OBCH, { top: '#8f9090' }); K.box(G, -3.35, 0, 0.35, 8.85, 7.0, 7.25, TM); K.box(G, -3.25, 0, 0.45, 8.75, 3.4, 3.65, TM);
  K.okna(G, [-3.1, 8.6], [-3.1, 0.6], { pocet: 3, okraj: 0.7, sirka: 1.7, rady: [[0.8, 2.9], [4.4, 6.3]], sklo: '#2b3036', ram: TM, ramS: 0.12, parapet: false, sviti: 0.7 });
  K.okna(G, [-3.1, 0.6], [0, 0.6], { pocet: 1, sirka: 1.6, rady: [[0.8, 2.9], [4.4, 6.3]], sklo: '#2b3036', ram: TM, ramS: 0.12, parapet: false });
  K.okna(G, [0, 8.6], [-3.1, 8.6], { pocet: 1, sirka: 1.4, rady: [[0.8, 2.9], [4.4, 6.3]], sklo: '#2b3036', ram: TM, ramS: 0.12, parapet: false });
  K.stit(G, [-3.1, 6.2], [-3.1, 3.0], 7.2, 0.8, OBCH, 'pul', { tl: 0.3, lem: TM });
}
