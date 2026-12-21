// Stará louka 2051, malá přízemní budova vzadu ve svahu za domy 343–345 (mezi parkovištěm a lesem). Fotka chybí, model je
// odhad podle ortofota (tmavá šedá střecha, většinou pod korunami stromů), dat (sedlová střecha, 1 podlaží) a stylu okolních
// zadních budov: světle šedobéžová omítka, malá okna, šedá sedlová střecha po dílech z dat. Výšky nad mediánem terénu (M.g),
// zdi jdou do svahu.
export default function (M, K) {
  const F = K.svet, ZED = '#d9d2c4', SOKL = '#8f8a82', STRECHA = '#5d6166', SKLO = '#3b4552';
  const E = 3.4;
  const P = K.zjednodus(K.ccw(M.budovy[0].p), 0.3);
  K.hranol(F, P, K.dno, 0.4, SOKL, { vicko: false });
  K.hranol(F, P, 0.4, E, ZED, { vicko: false });
  for (const e of K.hrany(F, P)) {
    if (e.L < 2.5) continue;
    K.okna(F, e.A, e.B, { sirka: 0.9, rady: [[1.0, 2.4]], rozestup: 2.6, okraj: 0.7, sklo: SKLO, ram: '#efebe3', ramS: 0.08, parapet: false });
  }
  K.strechaZDat(0, STRECHA, { h: E, v: 2.4, presah: 0.3, stit: ZED });
  const [cx, cy] = M.budovy[0].p.reduce((a, q) => [a[0] + q[0] / M.budovy[0].p.length, a[1] + q[1] / M.budovy[0].p.length], [0, 0]);
  K.box(K.svet.sub(cx, cy, 0), -0.3, 0.3, -0.3, 0.3, E + 1.2, E + 3.4, '#c9c3b8', { top: '#4e4a45' });   // komín
}
