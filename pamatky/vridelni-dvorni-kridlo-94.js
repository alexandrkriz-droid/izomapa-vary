// Dvorní křídlo za domem Vřídelní 94 (Tři lilie), mezi zasklenou dvoranou domu 94 (JZ) a uličkou za řadou (SV).
// Jednoduchá hmota v tónu zadní hmoty domu 94 (světlá omítka), tři řady oken, plochá tmavá střecha a na straně
// k uličce šikmá mansardová plocha z patinovaného plechu (pokračuje i za domem 95), podle ortofota.
// Podle: ortofoto (tmavá plochá střecha, zelenošedý plech na SV straně), laser DMP 1G (medián 13,0 m nad terénem,
// skoro rovná plocha). Fotky křídla nejsou. Rámec K.F: s podél ulice (k JJV), t napříč (+t k SV, k uličce).
export default function (M, K) {
  const F = K.F, P = K.pudorys(0, F);
  const ZED = '#d8d4ca', RIMSA = '#e6e3da', SOKL = '#9a958a', SKLO = '#3b4552', PLOCHA = '#4f4e4b', PLECH = '#6a857d';
  const E = 11.0, HT = 13.1, TM = 0.6;                              // okap, vršek, hrana mansardy (t)

  // ořez polygonu polorovinou t <= t0
  const orez = (Q, t0) => {
    const out = [], ins = (p) => p[1] <= t0;
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length];
      if (ins(a)) out.push(a);
      if (ins(a) !== ins(b)) { const u = (t0 - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * u, t0]); }
    }
    return out;
  };

  // ===== hmota a okna
  K.hranol(F, P, K.dno, 0.5, SOKL, { vicko: false });
  K.hranol(F, P, 0.5, E, ZED, { vicko: false });
  K.rimsa(F, P, E - 0.35, 0.35, 0.2, RIMSA);
  for (const e of K.hrany(F, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || Math.abs(e.n[1]) < 0.7) continue;   // jen dlouhé strany; konce stojí u sousedů (95, nízký dvorní objekt)
    const n = Math.max(1, Math.round(e.L / 2.5)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(F, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.4, 3.0], [4.6, 6.2], [7.8, 9.4]], sklo: SKLO, ram: RIMSA, ramS: 0.1, parapet: false });
  }

  // ===== podkroví: svislá část na JZ (k dvoraně), plochá střecha, šikmý plech k uličce
  const PH = orez(P, TM);
  K.hranol(F, PH, E, HT, ZED, { vicko: PLOCHA });
  K.rimsa(F, PH, HT - 0.25, 0.25, 0.08, '#8c8a85');
  for (const e of K.hrany(F, PH)) {
    if (e.L < 2.5 || e.soused > 0.5 || e.n[1] > -0.7) continue;   // jen k dvoraně (JZ)
    const n = Math.max(1, Math.round(e.L / 2.5)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(F, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.9, rady: [[11.5, 12.6]], sklo: SKLO, ram: null, parapet: false });
  }
  // šikmá plocha od okapu na SV hraně (t ≈ +W/2) k hraně ploché střechy (t = TM)
  const s0 = Math.min(...PH.map((p) => p[0])) + 0.05, s1 = Math.max(...PH.map((p) => p[0])) - 0.05;   // konce podle podkroví (nezasahovat k sousedům)
  const tN = Math.max(...P.map((p) => p[1])) + 0.15;
  const aw = [0, 0, 0, 0];
  K.quad('R', F, [s1, tN, E - 0.15], [s0, tN, E - 0.15], [s0, TM, HT], [s1, TM, HT], PLECH, aw);
  for (const [s, k] of [[s0, 1], [s1, -1]]) {
    const A3 = [s, tN, E - 0.15], B3 = [s, TM, HT], C3 = [s, TM, E - 0.15];
    if (k > 0) K.tri('X', F, A3, C3, B3, ZED); else K.tri('X', F, A3, B3, C3, ZED);
  }
  // vikýře v plechu (z uličky)
  for (const s of [-3.5, 0, 3.5]) K.box(F, s - 0.6, s + 0.6, 1.0, 2.0, E + 0.6, E + 1.9, PLECH, { top: K.sv(PLECH, 0.9) });
  K.box(F, -1.8, -1.2, -1.4, -0.8, HT, HT + 1.1, '#d4d0c6', { top: '#4e4a45' });
}
