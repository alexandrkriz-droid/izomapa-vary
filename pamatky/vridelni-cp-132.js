// Dům Püchner (Vřídelní 132/47), řadový dům mezi žlutým domem čp. 131 (SZ) a domem Sachs čp. 133 (JV). Nejvyšší dům jižního
// bloku: růžová omítka, přízemí s výlohami pod hnědými markýzami, 5 pater se třemi širokými okny v ose, ve 4. patře dva vystouplé
// arkýřové parapety, v 5. patře průběžný balkon s bílým zábradlím, plochá střecha s atikou.
// Model podle fotek z Commons (Püchner 01–05 čelně z lávky: výšky pater, 3 osy; 10 parter), ortofota (plochá tmavá střecha)
// a laseru DMP 1G (medián 23,9 m, p90 26 m). Nápisy obchodů vynechány. Zadní (východní) strana je odhad.
// Rámec G: s podél ulice od SZ rohu (soused čp. 131) k JV (Sachs), t od uliční čáry dovnitř bloku (k V), h nad M.g.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const A0 = [1570.99, 1130.9], B0 = [1576.47, 1121.1];
  const O = w(...A0), G = K.svet.sub(O[0], O[1], Math.atan2(B0[1] - A0[1], B0[0] - A0[0]));
  const L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));

  const ROZ = '#d99a94', ROZ2 = '#c98884', SVETLA = '#ead6cc', SOKL = '#8e857c', BILA = '#efebe4';
  const SKLO = '#3e4854', SKLO2 = '#2e3640', STRECHA = '#5a5c5e', MARKYZA = '#6e4c3e';
  const E = 24.6;

  // ===== hmota
  K.hranol(G, P, K.dno, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ROZ, { vicko: STRECHA });
  K.rimsa(G, P, E - 0.35, 0.35, 0.25, SVETLA);
  K.rimsa(G, P, 5.2, 0.4, 0.12, SVETLA);

  // zadní a volné boční stěny: jednoduchá okna (odhad), štítové zdi u sousedů bez oken
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || (Math.abs(e.A[1]) < 0.3 && Math.abs(e.B[1]) < 0.3)) continue;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.1, rady: [[6.4, 8.0], [10.2, 11.8], [13.8, 15.4], [17.4, 19.0], [21.0, 22.6]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí (vnějšek vpravo = −t)
  const F0 = [0, 0], F1 = [L, 0], POZ = [2.35, 5.6, 8.85];
  // parter: výlohy, vstup do domu, hnědé markýzy
  K.okna(G, F0, F1, { pozice: [2.0, 5.6], pocet: 2, sirka: 3.0, rady: [[0.6, 3.9]], sklo: SKLO2, ram: '#6a3b30', ramS: 0.15, parapet: false, sviti: 0.8 });
  K.dvere(G, F0, F1, 9.1, 1.4, 3.0, { barva: '#5a3026', ram: '#6a3b30', ramS: 0.15 });
  for (const s of [2.0, 5.6, 9.1]) {
    const hw = s === 9.1 ? 0.9 : 1.6;
    K.quad('X', G, [s - hw, -0.05, 4.4], [s + hw, -0.05, 4.4], [s + hw, -1.1, 3.9], [s - hw, -1.1, 3.9], MARKYZA);
    K.quad('X', G, [s - hw, -1.1, 3.9], [s + hw, -1.1, 3.9], [s + hw, -1.1, 3.55], [s - hw, -1.1, 3.55], K.sv(MARKYZA, 0.85));
  }
  // patra: široká okna s bílými rámy, světlé parapetní pásy
  const okna = (h0, h1, od = 0.04) => K.okna(G, F0, F1, { pozice: POZ, pocet: 3, sirka: 2.4, rady: [[h0, h1]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: BILA, od });
  okna(6.3, 8.2); okna(10.0, 11.9); okna(13.7, 15.6); okna(17.4, 19.1); okna(21.0, 22.6);
  for (const h of [5.9, 9.6, 13.3]) K.box(G, 0.3, L - 0.3, -0.08, 0, h - 0.25, h, SVETLA);
  // 4. patro: dva vystouplé arkýřové parapety (krajní osy)
  for (const s of [POZ[0], POZ[2]]) {
    K.box(G, s - 1.5, s + 1.5, -0.7, 0, 15.9, 17.2, ROZ2, { top: SVETLA });
    K.box(G, s - 1.5, s + 1.5, -0.7, 0, 19.1, 19.3, SVETLA);
  }
  // 5. patro: průběžný balkon s bílým zábradlím a květinami
  K.box(G, 0.2, L - 0.2, -0.85, 0, 20.0, 20.25, SVETLA);
  K.box(G, 0.2, L - 0.2, -0.85, -0.78, 20.25, 21.15, BILA);
  K.box(G, 0.6, L - 0.6, -0.95, -0.85, 20.9, 21.15, '#8b4a40');
  K.box(G, 0, L, -0.3, 0, 23.0, 23.3, SVETLA);

  // ===== střecha: atika, výstupy, technika (podle ortofota)
  const PI = K.odsad(P, -0.3);
  K.hranol(G, PI, E, E + 0.5, ROZ2, { vicko: false });
  K.box(G, 4.5, 7.5, 6.5, 9.5, E, E + 1.8, '#c9bdb4', { top: '#6a6a68' });
  K.box(G, 9.0, 10.0, 9.0, 10.0, E, E + 1.2, '#b9aaa2', { top: '#4e4a45' });
  K.box(G, 1.5, 2.3, 10.0, 10.8, E, E + 1.4, '#b9aaa2', { top: '#4e4a45' });
}
