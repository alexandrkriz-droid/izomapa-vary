// Dům Sofie (Mariánskolázeňská 302/5): hnědookrový funkcionalistický dům mezi Quisisanou (298) a schodištěm k domu 2086.
// Přízemí s výkladci pod dlouhou plnou poprsnicí, 5 pater po 6 osách, balkony s plnými poprsnicemi ve 2.–4. patře po krajích,
// v 5. patře jeden dlouhý balkon, do ulice strmý pás červené střechy s 5 trojúhelníkovými vikýři, za ním plochá tmavá střecha.
// Podle fotek z Commons (01, 04, 05 čelně přes řeku, 02, 03 detail), ortofota a laseru DMP 1G (vršek 25,2 m nad ulicí).
// Rámec G: s podél průčelí od Quisisany k východu, t dovnitř bloku (průčelí t = 0), h nad ulicí před domem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, Z = 0.7 - M.g;      // úroveň ulice v mapě
  const a = [1264.64 - OX, 622.84 - OY], b = [1284.67 - OX, 615.88 - OY], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const G = K.svet.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]), Z), DNO = K.dno - Z;
  const ZED = '#9c8b62', ZED2 = '#ab996e', BALK = '#8f7f56', BILA = '#ece8de', SKLO = '#3f4953', KAMEN = '#c9bfb4', CERV = '#8a4238', PLOCHA = '#5b5d60', SOKL = '#8f8a82';
  const E = 23.2, TOP = 25.2, HL = 2.6, A = [0, 0], B = [L, 0], PATRO = (i) => 8.1 + i * 3.25;

  // hmota, plochá střecha a červený pás do ulice
  const P = K.pudorys(0, G);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED2, { vicko: PLOCHA, vickoBuf: 'R' });
  const P2 = P.map(([s, t]) => [s, t < 1 ? HL : t]);
  K.hranol(G, P2, E, TOP, ZED2, { vicko: PLOCHA, vickoBuf: 'R' });
  K.rimsa(G, P2, TOP - 0.15, 0.25, 0.15, '#74706a');
  K.quad('R', G, [-0.1, -0.5, E - 0.1], [L + 0.1, -0.5, E - 0.1], [L + 0.1, HL, TOP + 0.12], [-0.1, HL, TOP + 0.12], CERV, [1, G.P(0, 0, TOP)[1], G.P(0, 0, E)[1], 0]);
  for (const s of [0, L]) K.tri('X', G, [s, 0, E], [s, HL, E], [s, HL, TOP], ZED2);
  K.box(G, -0.1, L + 0.1, -0.55, 0, E - 0.4, E - 0.08, '#6e3a32');                     // okapová římsa
  for (const k of [0.22, 0.36, 0.5, 0.64, 0.78]) {                                     // trojúhelníkové vikýře
    const s = k * L, h = E + 0.45;
    K.profil(G, [s - 0.85, 0.25], [s + 0.85, 0.25], [[0, h], [1.7, h], [0.85, h + 1.15]], 0.12, BILA);
    K.profil(G, [s - 0.55, 0.12], [s + 0.55, 0.12], [[0, h + 0.13], [1.1, h + 0.13], [0.55, h + 0.88]], 0.03, SKLO);
    K.sedlo(G, s - 0.88, s + 0.88, 0.2, 2.2, h, 1.2, CERV, { osa: 't', presah: 0.05, stit: false });
  }
  K.box(G, 10.2, 13.0, 6.2, 12.6, TOP, TOP + 0.55, '#8d9296', { top: '#a9bcc6' });     // světlík
  for (let t = 7.2; t < 12.5; t += 1.1) K.box(G, 10.2, 13.0, t, t + 0.12, TOP + 0.55, TOP + 0.6, '#75797c');
  K.box(G, 16.2, 17.2, 7.5, 8.2, TOP, TOP + 1.3, ZED);
  K.box(G, 4.8, 5.7, 5.2, 5.8, TOP, TOP + 1.2, ZED);

  // přízemí: kamenný obklad, výkladce (spodek sleduje stoupající chodník)
  K.box(G, 0, L, -0.08, 0, 0.3, 6.3, KAMEN);
  const vyklad = (u, w, sklo = '#333d47') => { const z = Math.max(0.5, K.vyskaF(G, u, -1.5) + 0.45); K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [[z, 4.7]], sklo, ram: '#4f4a45', ramS: 0.12, parapet: false, sviti: 0.7, od: 0.12 }); };
  vyklad(1.7, 2.2); vyklad(4.0, 1.3, '#352b26');
  for (const u of [7.0, 10.6, 14.2, 18.4]) vyklad(u, u > 18 ? 3.6 : 3.0);
  K.box(G, 0, L + 0.1, -1.05, 0, 6.2, 6.7, K.sv(BALK, 0.8));
  K.box(G, 0, L + 0.1, -1.15, -0.95, 6.6, 7.6, ZED, { top: K.sv(ZED, 1.1) });
  K.box(G, L - 0.1, L + 0.1, -1.15, 0, 6.6, 7.6, ZED, { top: K.sv(ZED, 1.1) });

  // 5 pater po 6 osách, balkony
  const OSY = [0.145, 0.275, 0.435, 0.58, 0.725, 0.86].map((k) => k * L);
  K.quad('X', G, [0, -0.02, 6.3], [L, -0.02, 6.3], [L, -0.02, E - 0.3], [0, -0.02, E - 0.3], ZED);
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 1.55, rady: [0, 1, 2, 3, 4].map((i) => [PATRO(i), PATRO(i) + 1.6]), sklo: SKLO, ram: BILA, ramS: 0.1, pricle: BILA, parapet: false, sviti: 0.3, od: 0.05 });
  const balkon = (u0, u1, i) => {
    const h = PATRO(i) - 0.75;
    K.box(G, u0 + 0.25, u1 - 0.25, -0.95, 0, h - 0.45, h - 0.2, K.sv(BALK, 0.8));
    K.box(G, u0, u1, -1.15, 0, h - 0.2, h, BALK);
    K.box(G, u0, u1, -1.2, -1.02, h - 0.2, h + 0.95, BALK, { top: K.sv(BALK, 1.2) });
    for (const u of [u0, u1 - 0.18]) K.box(G, u, u + 0.18, -1.15, 0, h, h + 0.95, BALK, { top: K.sv(BALK, 1.2) });
  };
  for (let i = 1; i < 4; i++) { balkon(0.08 * L, 0.345 * L, i); balkon(0.655 * L, 0.93 * L, i); }
  balkon(0.08 * L, 0.93 * L, 4);

  // zadní strany nad dvorem (odhad): jednoduchá okna
  for (const e of K.hrany(G, P)) {
    if (e.n[1] < 0.5 || e.L < 3.5) continue;
    K.okna(G, e.A, e.B, { rozestup: 2.8, sirka: 1.2, rady: [1, 2, 3, 4].map((i) => [PATRO(i), PATRO(i) + 1.5]), sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false });
  }
}
