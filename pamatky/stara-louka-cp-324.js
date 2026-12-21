// Stará Louka 324: úzký dům na jižním konci řady u nároží k Mírovému náměstí, ve svahu za domem bez adresy (b69c65d9).
// ODHAD BEZ FOTKY. Podle ortofota červená tašková sedlová střecha s hřebenem podél delší osy (sever–jih) a štítem k jihu;
// podle laseru DMP 1G je hřeben ~401 m n. m., tj. jen o málo níž než sousední b69c65d9 (podklad uvádí 2–4 m, ale měřeno
// od terénu svahu nad domem – k jižnímu chodníku je dům ~19 m vysoký). Fasáda ve stylu sousedů: světle okrová omítka,
// bílé šambrány a kordony, štítové průčelí ke jihu o 3 osách s parterem a okny v podkroví, okna na západní stěně nad
// nízkou sousední budovou, východní stěna k b69c65d9 je štítová bez oken.
// Rámec G: s podél jižního štítového průčelí od západního rohu k východnímu (u b69c65d9), t na sever do svahu,
// h nad terénem před jižním průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1197.3, 655.77), ANG = Math.atan2(659.14 - 655.77, 1204.59 - 1197.3);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(4), ul(7)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 8.03;

  const ZED = '#e6d3a6', BILA = '#f3eee2', SOKL = '#9a928a', SKLO = '#3b4552', SKLO2 = '#2c343e', TASKY = '#9c4a30', PARTER = '#5b4a40';
  const EP = 4.0, E = 14.6, V = 4.6;
  const RADY = [[4.8, 6.7], [8.0, 9.9], [11.2, 13.1]];

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: false });
  K.rimsa(G, P, E - 0.45, 0.45, 0.35, BILA);
  for (const h of [EP - 0.3, 7.4]) K.rimsa(G, P, h, 0.22, 0.08, BILA);
  // sedlová střecha s hřebenem sever–jih, štít k jihu
  K.sedlo(G, -0.6, L, 0.0, 11.85, E, V, TASKY, { osa: 't', presah: 0.35, stit: ZED });

  for (const e of K.hrany(G, P)) {
    if (e.L < 2.0 || e.n[1] < -0.9) continue;                     // jižní průčelí zvlášť
    if (e.sv === 'V' || e.sv === 'SV' || e.sv === 'JV') continue;  // štítová zeď k b69c65d9
    const [mx, my] = G.xy((e.A[0] + e.B[0]) / 2 + e.n[0] * 1.5, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.5), tz = K.vyska(mx, my) - G.z;
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: RADY.filter(([h0]) => h0 > tz + 1.0), sklo: SKLO, ram: e.divak > 0 ? BILA : null, ramS: 0.13, parapet: false, pricle: e.divak > 0 ? BILA : undefined });
  }

  // ===== jižní štítové průčelí
  const A = [0, 0], B = [L, 0], OSY = [1.6, 4.0, 6.4];
  K.box(G, 0.0, L, -0.1, 0, 0.4, EP - 0.3, PARTER);
  K.okna(G, A, B, { pozice: [1.7, 6.3], pocet: 2, sirka: 2.2, rady: [[0.5, 3.2]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.12 });
  K.dvere(G, A, B, 4.0, 1.1, 3.0, { barva: '#4a3426', ram: BILA, ramS: 0.1, od: 0.12 });
  K.okna(G, A, B, { pozice: OSY, pocet: 3, sirka: 1.05, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.15, parapet: true, pricle: BILA });
  K.okna(G, A, B, { pozice: [2.9, 5.1], pocet: 2, sirka: 0.8, rady: [[E + 0.6, E + 1.9]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });   // podkroví ve štítu
  K.okna(G, A, B, { pozice: [4.0], pocet: 1, sirka: 0.5, rady: [[E + 2.6, E + 3.3]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false });
  K.pilastry(G, A, B, [0.25, L - 0.25], 0.5, 0.08, EP, E - 0.45, BILA);
  K.box(G, 3.6, 4.3, 8.0, 8.7, E + 2.5, E + V + 1.0, '#cfc6b8', { top: '#4e4a45' });   // komín
}
