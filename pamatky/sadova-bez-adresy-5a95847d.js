// Sadová, budova bez adresy (5a95847d), Karlovy Vary: nejspíš jen dvorek mezi zadní stranou domu 958 a opěrnou zdí pod vilou 955 (na ortofotu je celý ve stínu,
// laser tu dům nemá). Odhad: nízká přízemní přístavba se světlou omítkou, plochou šedou střechou a nízkou atikou.
export default function (M, K) {
  const F = K.F, P = K.pudorys(0, F), z = Math.max(...P.map(([s, t]) => K.vyskaF(F, s, t))), H = z + 3.4;
  K.hranol(F, P, K.dno, H, '#d8cfbf', { vicko: '#7b7f82', vickoBuf: 'R' });
  K.rimsa(F, P, H - 0.15, 0.35, 0.12, '#8e9092');
  for (const e of K.hrany(F, P)) if (e.L > 3) K.okna(F, e.A, e.B, { rozestup: 2.8, sirka: 1.0, rady: [[z + 1.0, z + 2.2]], sklo: '#4b5763', ram: null, parapet: false });
}
