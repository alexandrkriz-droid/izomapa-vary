// Lidl, Dolní Kamenná 1051, Karlovy Vary – prodejna ~75 × 37 m. BEZ FOTKY – podle orta a laseru (fotky z hledání
// byly jen zastávka Vítězná, vyřazeny). Ortofoto: světlá plochá střecha se čtyřmi poli fotovoltaiky (řady panelů podél
// delší strany), řada vzduchotechniky ~5 m od SV hrany a světlík. Laser (starší než ortofoto) ukazuje užší budovu
// se sedlovou střechou 4,5 / 8,6 m – model se drží orta a výšku atiky bere 6,5 m (medián laseru).
// Rámec F: +s = SZ konec, +t = JZ (k průtahu), −t = SV (parkoviště). Fasády střídmě: světle šedý obklad, tmavý sokl
// a atika, prosklený vstup na SV straně k parkovišti. Žádná loga, nápisy ani firemní barvy.
export default function (M, K) {
  const F = K.F, D = K.dno;
  const ZED = '#d0d2d0', SPARA = '#bcbfbd', SOKL = '#6f7377', ATIKA = '#6c7277', STRECHA = '#d9d9d3';
  const PV = '#3b4554', PV2 = '#556172', TECH = '#c6c9ca', SKLO = '#3a4550';
  const H = 6.5;
  const g = (s, t) => K.vyskaF(F, s, t);

  const P = K.pudorys(0, F, 0.3);
  K.hranol(F, P, D, H, ZED, { vicko: false });
  for (const e of K.hrany(F, P)) {
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], n = Math.max(1, Math.ceil(e.L / 8));
    const p = (u) => [e.A[0] + d[0] * u + e.n[0] * 0.04, e.A[1] + d[1] * u + e.n[1] * 0.04], gh = (u) => g(e.A[0] + d[0] * u + e.n[0], e.A[1] + d[1] * u + e.n[1]);
    for (let k = 0; k < n; k++) { const u0 = e.L * k / n, u1 = e.L * (k + 1) / n; K.quad('X', F, [...p(u0), gh(u0) - 0.4], [...p(u1), gh(u1) - 0.4], [...p(u1), Math.min(H - 1.5, gh(u1) + 0.6)], [...p(u0), Math.min(H - 1.5, gh(u0) + 0.6)], SOKL); }
    if (e.L > 4) K.pasy(F, e.A, e.B, D, H - 1.0, 1.25, SPARA, { od: 0.02 });
  }
  K.rimsa(F, P, H - 0.9, 0.9, 0.06, ATIKA, { top: '#7d8388' });          // tmavý pás atiky
  K.deska(F, K.odsad(P, -0.25), H - 0.4, STRECHA, { buf: 'R' });

  // fotovoltaika: čtyři pole (ortofoto), řady panelů podél s, mírně skloněné
  const hr = H - 0.4;
  for (const [s0, s1, t0, t1] of [[15.5, 33.5, 1.5, 16.5], [-10, 13, 2.5, 16], [-31, -11, 3, 16], [-31, -17, -12, 0.5]]) {
    for (let t = t0; t + 1.1 <= t1; t += 1.6) K.quad('R', F, [s0, t + 1.1, hr + 0.15], [s1, t + 1.1, hr + 0.15], [s1, t, hr + 0.45], [s0, t, hr + 0.45], PV);
    K.box(F, s0, s1, t0, t0 + 0.08, hr, hr + 0.15, PV2);
  }
  // vzduchotechnika v řadě u SV hrany a světlík (ortofoto)
  for (let s = -12; s < 20; s += 5.2) K.box(F, s - 1, s + 1, -14.3, -12.7, hr, hr + 0.9, TECH, { top: '#aeb2b4' });
  K.box(F, -9, -4, -13.5, -10.5, hr, hr + 1.4, TECH, { top: '#aeb2b4' });
  K.box(F, 18, 21, -17, -14.5, hr, hr + 0.5, '#9fb0bb', { top: '#b9c6ce' });

  // SV strana k parkovišti: prosklený vstup a výloha ve východní třetině, přístřešek
  for (const e of K.hrany(F, P)) if (e.n[1] < -0.9 && e.L > 40) {
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], u = (-20 - e.A[0]) / d[0], z = g(-20, e.A[1] - 1);
    K.okna(F, e.A, e.B, { rady: [[z + 0.1, Math.min(H - 1.2, z + 4.2)]], pozice: [u - 9, u - 6, u - 3, u, u + 3, u + 6, u + 9], pocet: 7, sirka: 2.8, sklo: SKLO, ram: '#7b8186', ramS: 0.1, parapet: false, sviti: 0.55 });
    const G = F.sub(e.A[0] + d[0] * u, e.A[1] + d[1] * u, Math.atan2(d[1], d[0]));
    K.box(G, -11, 11, -2.5, 0.1, Math.min(H - 1.6, z + 4.4), Math.min(H - 1.2, z + 4.8), '#80868b', { top: '#9aa0a4' });
  }
  // JV konec: zásobovací vrata
  for (const e of K.hrany(F, P)) if (e.n[0] < -0.9 && e.L > 15) K.okna(F, e.A, e.B, { rady: [[g(-33.5, -6), Math.min(H - 1.2, g(-33.5, -6) + 3.8)]], pocet: 1, sirka: 3.4, sklo: '#6e757b', ram: null, parapet: false, sviti: 0 });
}
