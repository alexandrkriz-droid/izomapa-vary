// Vietnamská tržnice, Dolní Kamenná 788, Karlovy Vary – velká plochá hala (~88 × 64 m, 17,5 m) se stříbrnošedým svislým
// vlnitým plechem v horní části a světlou omítkou dole; na severu k ulici nižší přístavek s tmavou pultovou střechou
// a obchůdky (oranžovožluté výlohy), na SZ rohu nízký světle šedý blok, na východě nízký přístavek se světlou vlnitou střechou.
// Podle orta a laseru DMP 1G (výšky po částech) a fotky Commons od kostela sv. Urbana (2020, pohled od SZ).
// Rámec F: s ≈ východ (a = 0,8°), t ≈ sever; souřadnice v rámci = půdorys z dat. Žádná loga, nápisy ani reklamy.
export default function (M, K) {
  const F = K.F, D = K.dno;
  const PLECH = '#aab0b4', ZEBRO = '#949a9f', OMIT = '#d3cbb2', SOKL = '#8a8a86', STRECHA = '#77797b', SPARA = '#868889';
  const ATIKA = '#9ba1a5', TMAVA = '#4f5356', VYLOHA = '#d2a24e', SKLO = '#3c4650', SEDY = '#c4c6c3', PLECH2 = '#c3c7c5';
  const HH = 17.7, HR = 18.1, HP = 9.2, HS = 9.0, HN = 4.6, HZ = 6.0, HV = 4.6, TR = -4;

  const orez = (Q, f) => {                                   // část polygonu, kde f(q) >= 0
    const out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out;
  };
  const hranolH = (Q, top, col, bot = D) => {                // stěny s proměnným vrškem top(q)
    const P = K.ccw(Q);
    for (let i = 0; i < P.length; i++) { const A = P[i], B = P[(i + 1) % P.length]; K.quad('X', F, [...A, bot], [...B, bot], [...B, top(B)], [...A, top(A)], col); }
  };
  const vejir = (Q, top, col, buf = 'R') => {                // konvexní plocha s výškou top(q)
    const P = K.ccw(Q);
    for (let k = 1; k + 1 < P.length; k++) K.tri(buf, F, [...P[0], top(P[0])], [...P[k], top(P[k])], [...P[k + 1], top(P[k + 1])], col);
  };

  const P = K.pudorys(0, F, 0.3);
  const HALA = orez(orez(P, (q) => 36.2 - q[0]), (q) => 25 - q[1]);
  const SEVER = orez(orez(P, (q) => q[1] - 25), (q) => 36.2 - q[0]);
  const NW = orez(SEVER, (q) => -25.3 - q[0]);
  const NA = orez(SEVER, (q) => q[0] + 25.3);
  const VYCH = orez(P, (q) => q[0] - 36.2);

  // ---------- hlavní hala ----------
  K.hranol(F, HALA, D, 0.6, SOKL, { vicko: false });
  K.hranol(F, HALA, 0.6, HP, OMIT, { vicko: false });
  K.hranol(F, HALA, HP, HH, PLECH, { vicko: false });
  K.rimsa(F, HALA, HP - 0.15, 0.3, 0.12, ATIKA);                   // spára mezi omítkou a plechem
  K.rimsa(F, HALA, HH - 0.35, 0.35, 0.08, ATIKA, { top: '#8d9397' });   // oplechování atiky
  for (const e of K.hrany(F, HALA)) {                              // svislé vlny plechu (každý 1,2 m)
    if (e.L < 3) continue;
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], o = 0.03;
    for (let u = 0.6; u < e.L - 0.3; u += 1.2) {
      const p = (uu, h) => [e.A[0] + d[0] * uu + e.n[0] * o, e.A[1] + d[1] * uu + e.n[1] * o, h];
      K.quad('X', F, p(u, HP + 0.2), p(u + 0.35, HP + 0.2), p(u + 0.35, HH - 0.4), p(u, HH - 0.4), ZEBRO);
    }
  }
  // střecha: velmi plochá sedlová (hřeben podél s, laser 18 uprostřed, 17 u okrajů), pod atikou
  const roofH = (q) => HR - Math.abs(q[1] - TR) * (HR - (HH - 0.25)) / 30;
  const RS = K.odsad(HALA, -0.25);
  vejir(orez(RS, (q) => TR - q[1]), roofH, STRECHA);
  vejir(orez(RS, (q) => q[1] - TR), roofH, STRECHA);
  for (const t of [-31, -18, 10, 18]) {                            // pásy svárů hydroizolace (ortofoto)
    const h = roofH([0, t]) + 0.05;
    K.quad('R', F, [-51.5, t - 0.3, h], [35.8, t - 0.3, h], [35.8, t + 0.3, h], [-51.5, t + 0.3, h], SPARA);
  }
  K.quad('R', F, [-51.5, TR - 0.3, HR + 0.04], [35.8, TR - 0.3, HR + 0.04], [35.8, TR + 0.3, HR + 0.04], [-51.5, TR + 0.3, HR + 0.04], SPARA);
  for (const [s, t] of [[-40, 14], [-22, -24], [-6, 8], [12, -14], [26, 16]]) K.box(F, s - 0.7, s + 0.7, t - 0.7, t + 0.7, roofH([s, t]) - 0.1, roofH([s, t]) + 0.7, '#b9bdbf', { top: '#9fa4a7' });

  // ---------- severní přístavek s obchůdky: tmavá pultová střecha 9 → 4,6 m ----------
  const naH = (q) => HS - Math.max(0, Math.min(1, (q[1] - 25) / 4.6)) * (HS - HN);
  hranolH(NA, (q) => naH(q) - 0.05, '#7d8184');
  vejir(NA, naH, TMAVA);
  for (const e of K.hrany(F, NA)) if (e.n[1] > 0.8 && e.L > 10) {   // výlohy obchůdků k ulici
    K.profil(F, e.A, e.B, [[0, 0.4], [e.L, 0.4], [e.L, 3.4], [0, 3.4]], 0.05, VYLOHA, { od: 0.01 });
    K.okna(F, e.A, e.B, { rady: [[0.4, 2.8]], rozestup: 4.2, sirka: 2.6, okraj: 1.5, sklo: SKLO, ram: null, parapet: false, sviti: 0.5 });
  }

  // ---------- SZ nízký blok ----------
  K.hranol(F, NW, D, HZ, SEDY, { vicko: '#9fa2a2' });
  for (const e of K.hrany(F, NW)) if (e.L > 6 && e.divak > -0.2) K.okna(F, e.A, e.B, { rady: [[0, 2.6]], pocet: 1, sirka: 2.2, sklo: '#5a6068', ram: null, parapet: false, sviti: 0 });
  K.box(F, -40, -36, 27.5, 32, HZ, HZ + 1.6, '#d8dad8', { top: '#bfc2c2' });   // vzduchotechnika (ortofoto)
  K.box(F, -47, -45, 30, 33, HZ, HZ + 1.0, '#c9cccc');

  // ---------- východní přístavek se světlou vlnitou střechou ----------
  K.hranol(F, VYCH, D, HV - 0.3, '#b8bbb9', { vicko: false });
  K.rimsa(F, VYCH, HV - 0.35, 0.3, 0.1, ATIKA);
  vejir(orez(VYCH, (q) => 17 - q[1]), () => HV, PLECH2);
  vejir(orez(VYCH, (q) => q[1] - 17), () => HV, PLECH2);
  for (let t = -35.5; t < 29; t += 1.6) K.quad('R', F, [36.4, t, HV + 0.03], [47.8, t, HV + 0.03], [47.8, t + 0.5, HV + 0.03], [36.4, t + 0.5, HV + 0.03], '#b3b7b6');
  for (const e of K.hrany(F, VYCH)) if (e.n[0] > 0.8 && e.L > 20) K.okna(F, e.A, e.B, { rady: [[0, 3.6]], rozestup: 12, sirka: 3.6, okraj: 6, sklo: '#6a7076', ram: null, parapet: false, sviti: 0 });
}
