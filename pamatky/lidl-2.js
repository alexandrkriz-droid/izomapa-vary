// Lidl, Vítězná 2117, Karlovy Vary – prodejna ~59 × 26 m u Ohře. BEZ FOTKY – podle orta a laseru (fotky z hledání
// ukazují jen zastávku Vítězná, vyřazeny). Laser: hlavní hmota 7 m, JZ konec k parkovišti nižší 5 m, na SZ straně
// k řece nízký přístavek 5 m. Ortofoto: světlá plochá střecha s poli fotovoltaiky (řady panelů podél delší strany),
// světlíky; prosklení na JV fasádě u jižního rohu (vstup od parkoviště).
// Rámec F: +s = JZ konec (parkoviště), +t = JV (ulice Vítězná), −t = SZ (řeka). Žádná loga, nápisy ani firemní barvy.
export default function (M, K) {
  const F = K.F, D = K.dno;
  const ZED = '#d0d2d0', SPARA = '#bcbfbd', SOKL = '#6f7377', ATIKA = '#6c7277', STRECHA = '#d9d9d3', NIZKA = '#cfd0cb';
  const PV = '#3b4554', PV2 = '#556172', TECH = '#c6c9ca', SKLO = '#3a4550';
  const H = 7.0, HN = 5.0, SN = 21.0;
  const g = (s, t) => K.vyskaF(F, s, t);
  const orez = (Q, f) => {
    const out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out;
  };
  const blok = (Q, h, strecha) => {
    K.hranol(F, Q, D, h, ZED, { vicko: false });
    for (const e of K.hrany(F, Q)) {
      const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], n = Math.max(1, Math.ceil(e.L / 8));
      const p = (u) => [e.A[0] + d[0] * u + e.n[0] * 0.04, e.A[1] + d[1] * u + e.n[1] * 0.04], gh = (u) => g(e.A[0] + d[0] * u + e.n[0], e.A[1] + d[1] * u + e.n[1]);
      for (let k = 0; k < n; k++) { const u0 = e.L * k / n, u1 = e.L * (k + 1) / n; K.quad('X', F, [...p(u0), gh(u0) - 0.4], [...p(u1), gh(u1) - 0.4], [...p(u1), Math.min(h - 1.5, gh(u1) + 0.6)], [...p(u0), Math.min(h - 1.5, gh(u0) + 0.6)], SOKL); }
      if (e.L > 3) K.pasy(F, e.A, e.B, D, h - 1.0, 1.25, SPARA, { od: 0.02 });
    }
    K.rimsa(F, Q, h - 0.8, 0.8, 0.06, ATIKA, { top: '#7d8388' });
    K.deska(F, K.odsad(Q, -0.25), h - 0.35, strecha, { buf: 'R' });
  };

  const P = K.pudorys(0, F, 0.3);
  const HL = orez(P, (q) => SN - q[0]), NZ = orez(P, (q) => q[0] - SN);
  blok(HL, H, STRECHA);
  blok(NZ, HN, NIZKA);
  const PR = [[-12, -16], [0, -16], [0, -12.9], [-12, -12.9]];          // přístavek k řece (laser 5 m, mimo půdorys z dat)
  blok(PR, HN, NIZKA);

  // fotovoltaika: pole řad panelů podél s (ortofoto)
  const hr = H - 0.35;
  for (const [s0, s1, t0, t1] of [[-26, -13, -10, -1], [-26, -16, 2, 11], [-11, 4, -10, -2], [-12, 2, 2, 11], [6, 19, -10, -1], [5, 19, 2, 11]]) {
    for (let t = t0; t + 1.0 <= t1; t += 1.5) K.quad('R', F, [s0, t + 1.0, hr + 0.15], [s1, t + 1.0, hr + 0.15], [s1, t, hr + 0.42], [s0, t, hr + 0.42], PV);
    K.box(F, s0, s1, t0, t0 + 0.08, hr, hr + 0.15, PV2);
  }
  for (const [s, t] of [[-14, 0.5], [-3, 0.5], [9, 0.5], [3, -11.5], [-20, -11.5]]) K.box(F, s - 0.8, s + 0.8, t - 0.8, t + 0.8, hr, hr + 0.5, '#e2e4e3', { top: '#b9c6ce' });
  K.box(F, 13, 15.5, -1.2, 1.2, hr, hr + 1.0, TECH, { top: '#aeb2b4' });

  // prosklení: JV fasáda u jižního rohu a JZ čelo k parkovišti (vstup)
  for (const e of K.hrany(F, P)) {
    const z = g((e.A[0] + e.B[0]) / 2 + e.n[0], (e.A[1] + e.B[1]) / 2 + e.n[1]);
    if (e.n[1] > 0.9 && e.L > 30) {                                     // JV, A -> B jde od −s k +s? podle směru
      const d = (e.B[0] - e.A[0]) / e.L, uOf = (s) => (s - e.A[0]) / d;
      const poz = []; for (let s = 9; s <= 27; s += 3) poz.push(uOf(s));
      K.okna(F, e.A, e.B, { rady: [[z + 0.1, Math.min(HN - 1.0, z + 3.6)]], pozice: poz, pocet: poz.length, sirka: 2.8, sklo: SKLO, ram: '#7b8186', ramS: 0.1, parapet: false, sviti: 0.55 });
    }
    if (e.n[0] > 0.9 && e.L > 8) K.okna(F, e.A, e.B, { rady: [[z + 0.1, Math.min(HN - 1.0, z + 3.6)]], rozestup: 3, sirka: 2.8, okraj: 1.0, sklo: SKLO, ram: '#7b8186', ramS: 0.1, parapet: false, sviti: 0.55 });
    if (e.n[0] < -0.9 && e.L > 3) K.okna(F, e.A, e.B, { rady: [[z, Math.min(H - 1.6, z + 3.8)]], pocet: 1, sirka: 3.2, sklo: '#6e757b', ram: null, parapet: false, sviti: 0 });   // zásobování na SV konci
  }
}
