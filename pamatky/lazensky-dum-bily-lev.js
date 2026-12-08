// Místo zbořeného lázeňského domu Bílý lev (pův. čp. 36) na Tržišti. Dnes tu stojí dvanáctiboký dřevěný stánek
// „U Bílého lva“ (podle něj je nakreslen, památkový dům už neexistuje): bílé dřevěné stěny s velkými prosklenými poli
// a dveřmi, nízká stanová střecha s mechem, uprostřed prosklený bubínek s okny a malá lucerna s kupolkou.
// Podle fotek z Commons (01 od SZ, 02 od JV z Vřídelní), ortofota (dvanáctiúhelník, světlá kupolka uprostřed) a dat.
// Rámec K.F: s, t podle rámu (+s = k Z, +t = k J); stavba je středově souměrná.
export default function (M, K) {
  const F = K.F;
  const BILA = '#ece8de', RAM = '#f4f1ea', SOKL = '#7d8279', STRECHA = '#555a50', SKLO = '#3d4852', PANEL = '#e2d6b8', LUC = '#9eaaa2';
  const FL = 0.5, E = 3.1, RB = 3.7, HB = 4.3, HB2 = 5.3;   // podlaha, okap, poloměr a spodek / vršek bubínku
  const P = K.pudorys(0, F);
  // sokl se schůdky (terén klesá k V o ~2 m) a stěny
  K.hranol(F, P, K.dno, FL, SOKL, { vicko: false });
  K.hranol(F, P, FL, E, BILA, { vicko: false });
  for (const e of K.hrany(F, P)) {
    if (e.L < 2) continue;
    const n = e.L > 3.4 ? 3 : 2;
    K.okna(F, e.A, e.B, { pocet: n, okraj: 0.45, sirka: e.L / n - 0.45, rady: [[FL + 0.75, FL + 2.0]], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false, sviti: 0.6 });
    K.okna(F, e.A, e.B, { pocet: n, okraj: 0.45, sirka: e.L / n - 0.45, rady: [[FL + 2.12, FL + 2.5]], sklo: PANEL, ram: RAM, ramS: 0.06, parapet: false, sviti: 0 });
  }
  // nízká stanová střecha od okapu k bubínku
  const n = 12, R0 = Math.max(...P.map(([s, t]) => Math.hypot(s, t))) + 0.55;
  K.rimsa(F, P, E - 0.25, 0.25, 0.5, RAM);
  K.jehlan(F, 0, 0, R0, RB + 0.15, E, HB, n, STRECHA, { rot: Math.PI / n });
  // bubínek s okny, kuželová stříška, lucerna s kupolkou a špicí
  K.jehlan(F, 0, 0, RB, RB, HB - 0.1, HB2, n, BILA, { rot: Math.PI / n, buf: 'X' });
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI / n + i / n * Math.PI * 2, a1 = a0 + Math.PI * 2 / n;
    const A = [Math.cos(a0) * (RB + 0.02), Math.sin(a0) * (RB + 0.02)], B = [Math.cos(a1) * (RB + 0.02), Math.sin(a1) * (RB + 0.02)];
    K.okna(F, A, B, { pocet: 1, sirka: 1.15, rady: [[HB + 0.25, HB2 - 0.2]], sklo: SKLO, ram: null, parapet: false, sviti: 0.5 });
  }
  K.jehlan(F, 0, 0, RB + 0.35, 1.3, HB2, HB2 + 0.6, n, STRECHA, { rot: Math.PI / n });
  K.valec(F, 0, 0, 1.2, HB2 + 0.6, HB2 + 0.9, n, RAM);
  K.kupole(F, 0, 0, 1.25, HB2 + 0.9, 0.75, LUC, { n });
  K.box(F, -0.05, 0.05, -0.05, 0.05, HB2 + 1.6, HB2 + 2.1, '#5a5f66');
}
