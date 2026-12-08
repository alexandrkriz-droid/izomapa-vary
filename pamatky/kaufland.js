// Kaufland, Sokolovská 1019, Karlovy Vary – jednopodlažní hypermarket s plochou střechou. BEZ FOTKY – podle orta a laseru:
// střecha světle šedá s atikou, mírně vyšší JV pás (stín schodu na ortu), uprostřed vyvýšený světlíkový nástavec (~13 × 13 m,
// laser 8,9 m), chladicí jednotky na JZ konci, zásobovací přístavek u JZ čela (v datech chybí). Fasády střídmě: světlý plechový
// obklad, tmavý sokl, prosklený vstup na SV konci k parkovišti. Žádná loga ani nápisy, firemní barvy z fotky nemám → neutrální.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, F = K.F, D0 = K.dno;
  const W = (x, y) => F.st(x - OX, y - OY);                       // svět → s, t rámce
  const STR = '#cfcfca', ATIKA = '#b8bab8', OBKLAD = '#c4c6c3', OBKLAD2 = '#a9adad', SOKL = '#6f7479', SKLO = '#3b4651', TECH = '#c9ccce';
  const H = 6.0, P = K.pudorys(0, F, 0.4);
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const pas = (A, B, h0, h1, col, od = 0.03) => K.profil(F, A, B, [[0, h0], [delka(A, B), h0], [delka(A, B), h1], [0, h1]], 0.05, col, { od });
  const hmota = (P0, h, d0, col, G = F) => {
    const Q = K.ccw(P0), In = K.odsad(Q, -0.35), n = Q.length;
    K.hranol(G, Q, d0, h + 0.5, col, { vicko: false });
    K.deska(G, In, h, STR);
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      K.quad('X', G, [...Q[i], h + 0.5], [...Q[j], h + 0.5], [...In[j], h + 0.5], [...In[i], h + 0.5], ATIKA);
      K.quad('X', G, [...In[j], h], [...In[i], h], [...In[i], h + 0.5], [...In[j], h + 0.5], K.sv(ATIKA, 0.88));
      pas(Q[i], Q[j], h - 0.6, h + 0.5, ATIKA, 0.02);
    }
  };
  hmota(P, H, D0, OBKLAD);

  // fasády: sokl, svislé spáry obkladu, na hranách k parkovišti a k divákovi pás oken pod atikou
  for (const e of K.hrany(F, P)) {
    if (e.L < 2) continue;
    pas(e.A, e.B, D0, 0.6, SOKL, 0.04);
    const us = []; for (let u = 2.5; u < e.L - 1; u += 3) us.push(u);
    K.pilastry(F, e.A, e.B, us, 0.12, 0.05, 0.6, H - 0.6, OBKLAD2);
    if (e.L > 8 && (e.divak > -0.3)) K.okna(F, e.A, e.B, { rady: [[H - 2.0, H - 1.0]], rozestup: 6, sirka: 4.4, okraj: 3, sklo: SKLO, ram: null, parapet: false, sviti: 0.3 });
  }
  // prosklený vstup se stříškou na SV konci (JV strana k parkovišti) – podle světlého pruhu na ortu
  const [s1, t1] = W(-1414.6, 2129.0), [s2, t2] = W(-1421.6, 2112.0);
  const A = [Math.max(s1, s2) + 0.5, Math.max(t1, t2)], B = [Math.min(s1, s2) - 0.5, Math.max(t1, t2)];
  const ev = K.hrany(F, P).filter((e) => e.n[1] > 0.8).sort((a, b) => Math.max(b.A[0], b.B[0]) - Math.max(a.A[0], a.B[0]))[0];
  if (ev) {
    const sMax = Math.max(ev.A[0], ev.B[0]), tt = (ev.A[1] + ev.B[1]) / 2;
    K.box(F, sMax - 16, sMax - 1, tt, tt + 0.25, 0, 3.6, SKLO);
    K.box(F, sMax - 17, sMax, tt, tt + 3.0, 3.6, 4.0, '#d9dad6', { top: '#c0c2bf' });
    for (let s = sMax - 16; s <= sMax - 1; s += 3) K.box(F, s - 0.08, s + 0.08, tt + 0.25, tt + 0.33, 0, 3.6, '#c8cbcc');
  }
  // mírně vyšší JV pás střechy (schod na ortu) a světlíkový nástavec
  const [sa, ta] = W(-1453.4, 2130.6), [sb, tb] = W(-1485.6, 2079.6), tl = (ta + tb) / 2;
  const PV = P.map(([s, t]) => [s, Math.max(t, tl)]).filter((q, i, arr) => true);
  const ts = P.map((q) => q[1]), tmax = Math.max(...ts), ss = P.map((q) => q[0]);
  const smin = Math.min(...ss) + 8, smax = Math.max(...ss) - 10;
  K.box(F, smin, smax, tl, tmax - 3.5, H, H + 0.6, '#d6d6d1', { top: '#d4d4cf' });
  const [sm, tm] = W(-1456.8, 2127.1);
  K.box(F, sm - 7, sm + 7, tm - 7, tm + 7, H, H + 1.2, '#9fa3a6', { top: '#b6b8b6' });
  K.box(F, sm - 5.5, sm + 5.5, tm - 5.5, tm + 5.5, H + 1.2, H + 2.9, '#c3c6c6', { top: '#8f9aa5' });
  K.okna(F, [sm + 5.5, tm - 5.5], [sm - 5.5, tm - 5.5], { rady: [[H + 1.5, H + 2.6]], rozestup: 2.2, sirka: 1.8, okraj: 0.5, sklo: SKLO, ram: null, parapet: false });
  // chladicí jednotky na JZ konci a drobná technika
  const [sc, tc] = W(-1500.7, 2069.9);
  K.box(F, sc - 8, sc + 8, tc - 2.8, tc + 2.8, H, H + 1.6, TECH, { top: '#e2e3e1' });
  for (let k = -6; k <= 6; k += 3) K.box(F, sc + k - 1, sc + k + 1, tc - 2, tc + 2, H + 1.6, H + 1.9, '#7d8287');
  for (const [s, t] of [[-40, -8], [-25, 6], [-10, -12], [20, -14], [35, 4], [48, -6], [-52, 10], [8, 12]]) K.box(F, s - 0.9, s + 0.9, t - 0.9, t + 0.9, H, H + 0.8, '#9ea3a6');
  // zásobovací přístavek u JZ čela
  const PR0 = [[-1499.7, 2045.8], [-1480.3, 2044.0], [-1484.4, 2037.7], [-1509.9, 2040.9]].map(([x, y]) => W(x, y));
  const ps = PR0.map((q) => q[0]), pt = PR0.map((q) => q[1]), sKonec = Math.min(...P.map((q) => q[0]));
  const r0 = Math.min(...ps), r1 = sKonec + 2, q0 = Math.min(...pt) + 1.5, q1 = Math.max(...pt) - 1.5;
  const PR = [[r0, q0], [r1, q0], [r1, q1], [r0, q1]];
  const dP = Math.min(D0, ...PR.map(([s, t]) => K.vyskaF(F, s, t))) - 0.3;
  hmota(PR, 4.0, dP, OBKLAD2);
  const er = K.hrany(F, PR).sort((a, b) => b.divak - a.divak)[0];
  K.okna(F, er.A, er.B, { rady: [[0.0, 3.2]], pocet: 2, sirka: 3.0, okraj: 3, sklo: '#585e64', ram: null, parapet: false, sviti: 0 });
}
