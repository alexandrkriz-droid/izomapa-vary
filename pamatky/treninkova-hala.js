// Tréninková hala u KV Areny, Karlovy Vary. BEZ FOTKY STAVBY – podle orta a laseru (fotky z Commons ukazují jen sousední
// KV Arenu; jedna z ledna 2026 má halu v pozadí za stromy, je červená). Podle orta a mračna DMP 1G: hlavní hala s bílou
// plechovou mělkou sedlovou střechou (hřeben podél delší osy ~15,8 m, okap JV ~10,5 m, SZ ~12,5 m), podél SZ strany plochý
// pás s kačírkem (~13,5 m, vzduchotechnika), na SV konci JV strany nízký přístavek (~4,2 m). Na okrajích orta je vidět
// červenooranžový obklad (jako schodišťové věže arény) → přístavky a sokl červené, hala šedý plech. Bez nápisů.
export default function (M, K) {
  const F = K.F, D0 = K.dno;
  const CERV = '#b4533f', CERV_T = '#93473a', PLECH = '#a9adb1', PLECH2 = '#969ba0', STR = '#d8d9d6', KACIREK = '#ab9f88', SKLO = '#36414d';
  const orez = (Q, f) => { const out = []; for (let i = 0; i < Q.length; i++) { const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b); if (fa >= 0) out.push(a); if ((fa >= 0) !== (fb >= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); } } return out; };
  const P = K.ccw(K.pudorys(0, F, 0.4));
  const TS = 19.6, TJ = -17.5, TR = 3.0, HR = 15.8, HJV = 10.5, HSZ = 12.5, HPAS = 13.5, HPR = 4.2;
  const hStr = (t) => t >= TR ? HR + (HSZ - HR) * (t - TR) / (TS - TR) : HR + (HJV - HR) * (TR - t) / (TR - TJ);
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const pas = (A, B, h0, h1, col, od = 0.03) => K.profil(F, A, B, [[0, h0], [delka(A, B), h0], [delka(A, B), h1], [0, h1]], 0.05, col, { od });
  const plocha = (Q, h, col, buf = 'X') => { for (let k = 1; k + 1 < Q.length; k++) K.tri(buf, F, [...Q[0], h(Q[0])], [...Q[k], h(Q[k])], [...Q[k + 1], h(Q[k + 1])], col); };
  const zdi = (Q, h, col, jen) => { for (let i = 0; i < Q.length; i++) { const A = Q[i], B = Q[(i + 1) % Q.length]; if (jen && !jen(A, B)) continue; K.quad('X', F, [...A, D0], [...B, D0], [...B, h(B)], [...A, h(A)], col); } };
  const naObvodu = (A, B) => { const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; return P.some((p, i) => { const q = P[(i + 1) % P.length], l = delka(p, q); if (l < 0.1) return false; const cr = Math.abs((q[0] - p[0]) * (m[1] - p[1]) - (q[1] - p[1]) * (m[0] - p[0])) / l; return cr < 0.3; }); };

  // ---------- díly ----------
  const PAS = orez(P, (q) => q[1] - TS), PRI = orez(P, (q) => TJ - q[1]);
  const HAL = orez(orez(P, (q) => TS - q[1]), (q) => q[1] - TJ);
  const H1 = orez(HAL, (q) => q[1] - TR), H2 = orez(HAL, (q) => TR - q[1]);
  // hlavní hala: zdi do střechy (jen po obvodu), dvě šikmé plochy, štíty
  zdi(H1, (q) => hStr(q[1]), PLECH, naObvodu); zdi(H2, (q) => hStr(q[1]), PLECH, naObvodu);
  plocha(H1, (q) => hStr(q[1]) + 0.05, STR, 'R');
  plocha(H2, (q) => hStr(q[1]) + 0.05, STR, 'R');
  for (const [i, Q] of [[0, HAL]]) for (let j = 0; j < Q.length; j++) {
    const A = Q[j], B = Q[(j + 1) % Q.length]; if (!naObvodu(A, B)) continue;
    const L = delka(A, B); if (L < 3) continue;
    pas(A, B, D0, 4.0, CERV, 0.04);                                                         // červený sokl
    const n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    if (n[1] < -0.8) K.okna(F, A, B, { rady: [[7.2, 9.0]], rozestup: 4, sirka: 3.4, okraj: 2, sklo: SKLO, ram: null, parapet: false, sviti: 0.4 });   // pás oken k JV
    const us = []; for (let u = 2; u < L - 1; u += 4) us.push(u);
    K.pilastry(F, A, B, us, 0.15, 0.06, 4.0, Math.min(hStr(A[1]), hStr(B[1])) - 0.4, PLECH2);
  }
  // lemování okapů a hřebene
  for (const [t, h] of [[TJ, HJV], [TS, HSZ]]) { const sa = HAL.map((q) => q[0]); K.box(F, Math.min(...sa) - 0.2, Math.max(...sa) + 0.2, t - 0.25, t + 0.25, h - 0.3, h + 0.2, PLECH2); }
  { const sa = H1.map((q) => q[0]); K.box(F, Math.min(...sa), Math.max(...sa), TR - 0.3, TR + 0.3, HR, HR + 0.25, '#c4c6c4'); }
  // světlíky / výdechy na střeše (orto)
  for (const [s, t] of [[-20, 8], [-6, 13], [4, -4], [14, 6], [-12, -6], [-26, -2], [22, -8]]) K.box(F, s - 0.8, s + 0.8, t - 0.8, t + 0.8, hStr(t) - 0.1, hStr(t) + 0.6, '#b9bcbe');

  // ---------- SZ pás s plochou střechou ----------
  if (PAS.length > 2) {
    K.hranol(F, PAS, D0, HPAS + 0.4, CERV, { vicko: false });
    K.deska(F, K.odsad(PAS, -0.3), HPAS, KACIREK);
    K.rimsa(F, PAS, HPAS, 0.4, 0.1, CERV_T);
    for (const e of K.hrany(F, PAS)) if (e.L > 6 && e.n[1] > 0.8) K.okna(F, e.A, e.B, { rady: [[9.5, 11.0]], rozestup: 5, sirka: 3.0, okraj: 3, sklo: SKLO, ram: null, parapet: false, sviti: 0.3 });
    const sa = PAS.map((q) => q[0]);
    K.box(F, Math.max(...sa) - 8, Math.max(...sa) - 3, 22, 26, HPAS, HPAS + 2.0, '#b3b7ba', { top: '#9ea3a7' });
    K.box(F, Math.min(...sa) + 3, Math.min(...sa) + 7, 23, 27, HPAS, HPAS + 1.8, '#b3b7ba', { top: '#9ea3a7' });
    for (const s of [-24, -16, -9, -2, 6, 13, 20]) K.box(F, s - 1, s + 1, 24 - 1, 24 + 1, HPAS, HPAS + 1.0, '#8f9498');
  }
  // ---------- nízký přístavek na SV konci ----------
  if (PRI.length > 2) {
    K.hranol(F, PRI, D0, HPR + 0.4, CERV, { vicko: false });
    K.deska(F, K.odsad(PRI, -0.3), HPR, '#a7a9a6');
    K.rimsa(F, PRI, HPR, 0.4, 0.1, CERV_T);
    for (const e of K.hrany(F, PRI)) if (e.L > 4 && e.n[1] < -0.7) K.okna(F, e.A, e.B, { rady: [[0.0, 2.6]], pocet: 2, sirka: 1.6, okraj: 2, sklo: SKLO, ram: '#7d8287', ramS: 0.1, parapet: false, sviti: 0.4 });
    const sa = PRI.map((q) => q[0]), ta = PRI.map((q) => q[1]), sm = (Math.min(...sa) + Math.max(...sa)) / 2, tm = (Math.min(...ta) + Math.max(...ta)) / 2;
    K.box(F, sm - 2, sm + 2, tm - 1.5, tm + 1.5, HPR, HPR + 1.6, '#b3b7ba', { top: '#9ea3a7' });
  }
}
