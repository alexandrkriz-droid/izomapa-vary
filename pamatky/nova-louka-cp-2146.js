// Nová louka 2146: přízemní pavilon restaurace na hraně nábřeží u lávky a krytá otevřená terasa, která na něj navazuje k JZ.
// Pavilon: bílé stěny s velkými okny, široká bílá obruba střechy, uprostřed nízká tmavá zkosená střecha (laser 4,5–5,3 m), SV konec
// zkosený. Terasa: tmavá podlaha, sloupky, nízké zábradlí s truhlíky a modrošedá pultová stříška (3,7 m). Podle ortofota, laseru
// a Commons 166 (terasa zevnitř), 207/208 (z dálky). Členění stěn je odhad.
// Rámec G = K.svet posunutý na úroveň nábřeží.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const zs = 0.35 - M.g, G = K.svet.sub(0, 0, 0, zs), DNO = Math.min(K.dno - zs, -0.6), w = ([x, y]) => [x - OX, y - OY];
  const BILA = '#eeebe3', SKLO = '#33404c', SOKL = '#9a958c', STR = '#4d5157', TER = '#8b98a3', ZEL = '#39493f';
  // pavilon
  const P = K.ccw([[1380.98, 777.45], [1378.34, 780.65], [1367.59, 772.55], [1371.15, 768.05], [1380.76, 775.46]].map(w));
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, 4.0, BILA, { vicko: BILA });
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5) continue;
    const n = Math.max(1, Math.round(e.L / 2.3)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: Math.min(1.8, e.L / n - 0.4), rady: [[1.0, 3.1]], sklo: SKLO, ram: ZEL, ramS: 0.08, parapet: false, sviti: 0.8 });
  }
  const O = K.odsad(P, 0.45), I = K.odsad(P, -0.75), J = K.odsad(P, -1.7);
  K.hranol(G, O, 3.9, 4.45, BILA, { vicko: BILA });
  for (let i = 0; i < P.length; i++) { const j = (i + 1) % P.length; K.quad('R', G, [...I[i], 4.47], [...I[j], 4.47], [...J[j], 5.2], [...J[i], 5.2], STR); }
  K.deska(G, J, 5.2, STR, { buf: 'R' });
  // terasa: rámec T podél nábřeží od JZ konce k pavilonu, t k řece
  const T0 = w([1361.25, 762.09]), T1 = w([1370.24, 769.17]), T = G.sub(T0[0], T0[1], Math.atan2(T1[1] - T0[1], T1[0] - T0[0])), LT = 11.44, WT = 4.32;
  K.box(T, 0, LT, 0, WT, DNO, 0.3, SOKL, { top: '#5f6f78' });
  for (const s of [0.15, 3.8, 7.5, 11.2]) for (const t of [0.15, WT - 0.15]) K.box(T, s - 0.08, s + 0.08, t - 0.08, t + 0.08, 0.3, 3.4, ZEL);
  for (const [s0, s1, t0, t1] of [[0, 8.6, 0, 0.12], [0, LT, WT - 0.12, WT], [0, 0.12, 0, WT]]) {
    K.box(T, s0, s1, t0, t1, 0.3, 1.15, ZEL); K.box(T, s0, s1, t0 - 0.06, t1 + 0.06, 1.15, 1.35, '#a34a42');
  }
  for (const s of [2.0, 5.2, 8.4]) for (const t of [1.2, 3.1]) { K.box(T, s - 0.4, s + 0.4, t - 0.4, t + 0.4, 0.95, 1.05, '#b58a55'); K.box(T, s - 0.06, s + 0.06, t - 0.06, t + 0.06, 0.3, 0.95, '#4a4a48'); }
  K.box(T, -0.25, LT, -0.3, WT + 0.2, 3.25, 3.5, ZEL);
  K.quad('R', T, [-0.3, -0.35, 3.52], [LT, -0.35, 3.52], [LT, WT + 0.25, 3.8], [-0.3, WT + 0.25, 3.8], TER);
}
