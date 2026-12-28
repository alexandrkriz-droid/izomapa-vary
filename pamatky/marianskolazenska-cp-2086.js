// Dům Mariánskolázeňská 2086/9: jedna budova se dvěma průčelími. Vlevo bílé (5 os, bosované krémové přízemí, korunní římsa
// s konzolkami), vpravo světle modrošedé (4 osy, přízemí se 4 oblouky, nad římsou tmavý pás). 7 tmavých vikýřů, šedé ploché
// střechy, vzadu vlevo nižší terasa, vpravo prosklená kupolka a úzké křídlo do svahu.
// Podle fotek z Commons (089 čelně, 051 a 168 šikmo), ortofota a laseru DMP 1G (střecha 19,8 m, vikýře 20,4 m nad ulicí).
// Rámec G: s podél průčelí od schodiště (302) k domu 304, t dovnitř bloku, h nad ulicí před domem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, Z = 1.9 - M.g;
  const a = [1286.85 - OX, 615.38 - OY], b = [1305.83 - OX, 608.09 - OY], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const G = K.svet.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]), Z), DNO = K.dno - Z;
  const BILA = '#ebe8e1', STIN = '#c9c6bf', KREM = '#e6dcc2', MODRA = '#cbd6d9', SEDA = '#8b959a', OKR = '#dcc694', SKLO = '#414c57', RAM = '#f4f2ec';
  const TMAVA = '#474b51', PLECH = '#8f969b', SVETLA = '#a3a8ab';
  const E = 17.8, TOP = 19.6, HL = 2.3, U = 11.85, A = [0, 0], B = [L, 0];

  // hmota
  const P = K.pudorys(0, G);
  K.hranol(G, P, DNO, E, OKR, { vicko: PLECH, vickoBuf: 'R' });
  // horní podlaží bez zadní levé terasy (terasa = odkrytý vršek ve výšce okapu)
  const T1 = 9.2, q = (x, y) => G.st(x - OX, y - OY);
  const horni = [[-0.4, HL], [L + 0.4, HL], q(1307.62, 619.69), q(1310.2, 633.1), q(1307.14, 633.72), q(1303.12, 624.9), q(1301.98, 623.37), [7.0, 13.2], [7.0, T1], [-1.7, T1]];
  K.hranol(G, horni, E, TOP, SVETLA, { vicko: PLECH, vickoBuf: 'R' });
  K.quad('R', G, [0, -0.1, E], [L, -0.1, E], [L + 0.4, HL, TOP + 0.05], [-0.4, HL, TOP + 0.05], TMAVA);
  for (const [s, r] of [[0, -0.4], [L, L + 0.4]]) K.tri('X', G, [s, 0, E], [r, HL, E], [r, HL, TOP], OKR);
  K.box(G, 1.2, 6.4, T1, T1 + 0.2, E, E + 1.7, SKLO);                                  // prosklení na terasu
  for (const t of [4.2, 6.6]) K.box(G, 2.0, 17.0, t, t + 0.18, TOP, TOP + 0.12, SVETLA);   // švy plechových ploch
  K.box(G, 2.0, 5.0, 4.8, 6.0, TOP, TOP + 0.7, SVETLA, { top: '#9fb2bd' });
  K.box(G, 6.6, 7.4, 4.6, 5.3, TOP, TOP + 1.6, '#c9a877');                              // komín

  // prosklená kupolka
  { const [s, t] = G.st(1305.0 - OX, 621.3 - OY);
    K.valec(G, s, t, 1.75, TOP, TOP + 0.6, 10, SVETLA);
    K.kupole(G, s, t, 1.6, TOP + 0.6, 1.3, '#b9cdd2', { n: 10, m: 3, buf: 'X' });
    for (let i = 0; i < 5; i++) { const w = i * Math.PI / 5, c = Math.cos(w), d = Math.sin(w); for (const k of [-1, 1]) K.tram(G, [s + k * c * 1.62, t + k * d * 1.62, TOP + 0.62], [s + k * c * 0.8, t + k * d * 0.8, TOP + 1.78], 0.1, 0.1, '#6f777b'); } }

  // průčelí: barvy ploch
  const plocha = (u0, u1, h0, h1, c, t = -0.03) => K.quad('X', G, [u0, t, h0], [u1, t, h0], [u1, t, h1], [u0, t, h1], c);
  plocha(0, U, 0, 4.9, KREM); plocha(0, U, 4.9, E, BILA); plocha(U, L, 0, E - 0.6, MODRA);
  K.pasy(G, A, [U, 0], 1.0, 4.7, 0.5, K.sv(KREM, 0.87), { od: 0.05 });
  K.box(G, 0, L, -0.12, 0, DNO, 0.75, '#b9b2a5');
  const RADY = [[5.45, 7.1], [8.7, 10.35], [11.85, 13.5]], HORNI = [15.2, 16.25];
  const O1 = [1.4, 3.7, 5.95, 8.2, 10.3], O2 = [1.2, 3.2, 5.2, 7.15].map((u) => U + u);
  const okna = (poz, rady, sirka, c, o = {}) => K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka, rady, sklo: SKLO, ram: c, ramS: 0.14, pricle: RAM, parapet: true, sviti: 0.3, od: 0.06, ...o });
  okna(O1, RADY, 0.95, STIN); okna(O1, [HORNI], 0.9, STIN);
  okna(O2, RADY, 1.0, SEDA);
  okna(O2.flatMap((u) => [u - 0.42, u + 0.42]), [[15.25, 16.2]], 0.62, SEDA, { pricle: null, ramS: 0.1 });
  // přízemí
  okna([1.4, 5.95, 8.2, 10.3], [[1.5, 3.7]], 1.0, RAM);
  K.dvere(G, A, B, 3.7, 1.15, 3.6, { h0: 0.5, barva: '#6a5a48', ram: RAM, ramS: 0.15, od: 0.07 });
  okna(O2, [[0.95, 3.1]], 1.2, RAM, { oblouk: 'pul', pricle: null, parapet: false, sviti: 0.5 });
  // nadokenní římsy
  for (const [, h] of RADY) for (const u of O1) {
    K.box(G, u - 0.95, u + 0.95, -0.32, 0, h + 0.55, h + 0.75, '#dcd8cf', { top: '#b5b2ac' });
    for (const k of [-0.75, 0.75]) K.box(G, u + k - 0.09, u + k + 0.09, -0.2, 0, h - 0.05, h + 0.55, STIN);
  }
  for (const u of O2) {
    K.profil(G, [u - 0.85, 0], [u + 0.85, 0], [[0, 7.45], [1.7, 7.45], [0.85, 8.05]], 0.24, SEDA);
    K.box(G, u - 0.85, u + 0.85, -0.22, 0, 10.6, 10.8, SEDA); K.box(G, u - 0.45, u + 0.45, -0.24, 0, 10.8, 11.05, SEDA);
    K.box(G, u - 0.85, u + 0.85, -0.28, 0, 14.0, 14.2, SEDA);
  }
  // kordony, korunní římsy
  for (const h of [4.9, 8.2, 11.4, 14.75]) K.box(G, 0, U, -0.14, 0, h, h + 0.18, STIN);
  for (const h of [4.7, 8.35]) K.box(G, U, L, -0.12, 0, h, h + 0.16, SEDA);
  K.box(G, -0.1, U, -0.6, 0, E - 0.25, E + 0.05, BILA, { top: PLECH });
  for (let u = 0.25; u < U - 0.1; u += 0.55) K.box(G, u - 0.1, u + 0.1, -0.48, 0, E - 0.65, E - 0.25, STIN);
  K.box(G, 0, U, -0.12, 0, E - 1.0, E - 0.8, STIN);
  K.box(G, U, L, -0.5, 0, E - 1.05, E - 0.8, '#aab6ba', { top: PLECH });
  for (let u = U + 0.3; u < L - 0.1; u += 0.5) K.box(G, u - 0.08, u + 0.08, -0.36, 0, E - 1.3, E - 1.05, SEDA);
  K.box(G, U, L, -0.2, 0, E - 0.8, E + 0.02, '#4a4a50');                                // tmavý pás nad modrým průčelím
  K.box(G, U - 0.07, U + 0.07, -0.2, 0, 0.8, E - 1, '#7a8386');                         // svod na rozhraní

  // 7 vikýřů
  for (const u of [1.25, 4.15, 7.0, 9.8, 12.75, 15.45, 18.3]) {
    K.box(G, u - 0.72, u + 0.72, 0.35, 2.8, E + 0.1, E + 1.65, TMAVA);
    K.okna(G, [u - 0.72, 0.35], [u + 0.72, 0.35], { pocet: 1, sirka: 0.8, rady: [[E + 0.4, E + 1.5]], sklo: SKLO, ram: '#d8d8d4', ramS: 0.12, pricle: RAM, parapet: false, sviti: 0.4 });
    K.sedlo(G, u - 0.75, u + 0.75, 0.35, 3.4, E + 1.65, 0.85, TMAVA, { osa: 't', presah: 0.14, stit: '#8d9296' });
  }

  // západní stěna ke schodišti: 3 okna nad sebou při ulici; dvorní strany jednoduše (odhad)
  for (const e of K.hrany(G, P)) {
    if (e.n[0] < -0.8 && e.A[0] < 3) {
      const u = e.B[1] < 1 ? e.L - 2.2 : null;
      if (u) K.okna(G, e.A, e.B, { pozice: [u], pocet: 1, sirka: 0.9, rady: RADY, sklo: SKLO, ram: K.sv(OKR, 0.85), ramS: 0.12, parapet: true, pricle: RAM });
    } else if (e.n[1] > 0.4 && e.L > 3) {
      K.okna(G, e.A, e.B, { rozestup: 2.9, sirka: 1.0, rady: [...RADY, HORNI], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false });
    }
  }
}
