// Bývalý bauMax nábytek, Dolní Kamenná 1016, Karlovy Vary – nízká plochá prodejní hala (~77 × 75 m, laser 4,5 m).
// BEZ FOTKY – podle orta a laseru: hnědočervená střecha s bílou atikou, světlejší pásy svárů ve směru sever–jih,
// pravidelná mřížka světlíků (5 sloupců × 6 řad) a dvě vzduchotechnické jednotky uprostřed. Fasády střídmě: světlý
// plechový obklad, sokl po terénu, prosklený vstup k průtahu na jihu. Žádná loga, nápisy ani reklamy.
// Rámec F: s ≈ východ (a = 0,5°), t ≈ sever; souřadnice v rámci = půdorys z dat.
export default function (M, K) {
  const F = K.F, D = K.dno;
  const OBKLAD = '#cfcfc9', SPARA = '#b8b9b4', SOKL = '#7f8386', ATIKA = '#dcdcd6', STRECHA = '#6f4c45', PAS = '#806058';
  const SVETLIK = '#d6dadb', TECH = '#d9dbdb', SKLO = '#3d4853';
  const H = 5.6;                                        // laser 4,5 m nad okolím; terén mapy tu stoupá k severu o ~12 m (skutečnost ~4 m), aby SV roh střechy nebyl pod terénem
  const g = (s, t) => K.vyskaF(F, s, t);

  const P = K.pudorys(0, F, 0.3);
  K.hranol(F, P, D, H, OBKLAD, { vicko: false });
  for (const e of K.hrany(F, P)) {
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], n = Math.max(1, Math.ceil(e.L / 8));
    const p = (u) => [e.A[0] + d[0] * u + e.n[0] * 0.04, e.A[1] + d[1] * u + e.n[1] * 0.04], gh = (u) => g(e.A[0] + d[0] * u + e.n[0], e.A[1] + d[1] * u + e.n[1]);
    for (let k = 0; k < n; k++) { const u0 = e.L * k / n, u1 = e.L * (k + 1) / n; K.quad('X', F, [...p(u0), gh(u0) - 0.4], [...p(u1), gh(u1) - 0.4], [...p(u1), Math.min(H - 1, gh(u1) + 0.5)], [...p(u0), Math.min(H - 1, gh(u0) + 0.5)], SOKL); }
    if (e.L > 4) K.pasy(F, e.A, e.B, D, H - 0.6, 1.2, SPARA, { od: 0.02 });
  }
  K.rimsa(F, P, H - 0.5, 0.55, 0.08, ATIKA, { top: '#e4e4de' });
  K.deska(F, K.odsad(P, -0.25), H - 0.3, STRECHA, { buf: 'R' });
  for (const [s, t1] of [[-20.5, 31.3], [-0.5, 37], [19.5, 37]]) K.quad('R', F, [s - 0.6, -37, H - 0.26], [s + 0.6, -37, H - 0.26], [s + 0.6, t1, H - 0.26], [s - 0.6, t1, H - 0.26], PAS);
  // světlíky (ortofoto)
  for (const s of [-34.6, -17.7, -1.8, 15, 30.9]) for (const t of [27.4, 15.9, 4.5, -6.7, -18.1, -29]) {
    if (s < -30 && t > 24) continue;                                    // SZ roh je zkosený
    K.box(F, s - 1.5, s + 1.5, t - 0.8, t + 0.8, H - 0.3, H + 0.15, SVETLIK, { top: '#e8ebeb' });
  }
  // dvě vzduchotechnické jednotky uprostřed
  for (const s0 of [-7, 20.6]) {
    K.box(F, s0, s0 + 7, 7.2, 10.8, H - 0.3, H + 1.6, TECH, { top: '#c3c6c7' });
    K.box(F, s0 + 7, s0 + 9, 7.6, 10.4, H - 0.3, H + 0.9, '#a9aeb1');
  }
  // vstup k průtahu na jihu: prosklená stěna s přístřeškem (ortofoto: tmavý prvek u jižní hrany s −13,5…−4)
  for (const e of K.hrany(F, P)) if (e.n[1] < -0.9 && e.L > 30) {
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], u = (-8.7 - e.A[0]) / d[0], z = g(-8.7, e.A[1] - 1);
    K.okna(F, e.A, e.B, { rady: [[z + 0.1, z + 3.2]], pozice: [u - 3.6, u - 1.2, u + 1.2, u + 3.6], pocet: 4, sirka: 2.2, sklo: SKLO, ram: '#8f969b', ramS: 0.1, parapet: false, sviti: 0.5 });
    const G = F.sub(e.A[0] + d[0] * u, e.A[1] + d[1] * u, Math.atan2(d[1], d[0]));
    K.box(G, -5.5, 5.5, -2.2, 0.1, z + 3.4, z + 3.8, '#8d9398', { top: '#a9aeb1' });
  }
  // služební dveře na západ
  for (const e of K.hrany(F, P)) if (e.n[0] < -0.9 && e.L > 40) K.okna(F, e.A, e.B, { rady: [[g(-41, 0), g(-41, 0) + 2.4]], pocet: 2, sirka: 1.4, okraj: 15, sklo: '#6e757b', ram: null, parapet: false, sviti: 0 });
}
