// KV Arena (v datech „Mattoni Arena“), Západní 1812, Karlovy Vary – multifunkční hala (2009): hlavní hala se zaoblenými
// konci a nízkou válcovou klenbou střechy (hřeben podél delší osy SV–JZ), kolem ní dvoupodlažní prstenec zázemí
// (béžový vlnitý plech, pás oken, šedý pás nahoře), po delších stranách přístavky s technikou na střeše
// a čtyři červené schodišťové věže v rozích přístavků.
// Rámec F: s podél delší osy (+s = JZ k náměstíčku se vstupem ZÁPAD), t napříč (+t = JV k parkovišti, −t = SZ k Západní ulici).
// Výšky z mračna DMP 1G (mřížka 4 m): klenba 20,5 nad M.g v ose t ≈ +1,5, na okraji haly ~17; prstenec 11,5;
// SZ přístavek 11,8; JV přístavek ~14 (+ technika). Žádné nápisy ani loga.
export default function (M, K) {
  const F = K.F, D = K.dno;
  const BEZ = '#c3b799', SEDA = '#8c939a', SOKL = '#78808a', SKLO = '#36414d', HALA = '#adb1b5', HALA_TM = '#8e9399';
  const STRECHA = '#cfd0cb', PALUBA = '#9d9e9a', CERV = '#b4503a', TECH = '#a3a8ac', TECH_TM = '#7d8287', RUZ = '#b98476';
  const ZP = 11.5, ZSZ = 11.8, ZJV = 14.2, ZOKNA0 = 7.7, ZOKNA1 = 9.0;

  // ---------- pomocné ----------
  const orez = (Q, f) => {                                // Sutherland–Hodgman: část polygonu, kde f(q) >= 0
    const out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out;
  };
  const TC = 1.5, HR = 20.5, KR = 0.00278;
  const klenba = (t) => HR - KR * (t - TC) * (t - TC);   // výška střechy haly nad M.g

  // ---------- půdorysy ----------
  const raw = K.ccw(M.budovy[0].p.map(([x, y]) => F.st(x, y)));
  const P = K.zjednodus(raw, 0.3);
  const jadro = K.zjednodus(raw.filter((q) => Math.abs(q[1]) < 37.8), 0.3);
  const HL = K.odsad(jadro, -2.5);                       // obvod haly (prstenec zázemí ~2,5–3 m)

  // červené schodišťové věže v rozích přístavků [s0, s1, t0, t1, vršek]
  const VEZE = [[-31.9, -25.6, -45.8, -40.4, 15.6], [25.8, 32.1, -45.8, -40.4, 15.6], [25.4, 31.6, 40.4, 45.7, 16.6], [-31.5, -25.3, 40.4, 45.8, 16.6]];
  const veVezi = (e) => { const s = (e.A[0] + e.B[0]) / 2, t = (e.A[1] + e.B[1]) / 2; return VEZE.some(([a, b, c, d]) => s > a - 0.6 && s < b + 0.6 && t > c - 0.6 && t < d + 0.6); };

  // ---------- prstenec a přístavky ----------
  K.hranol(F, P, D, ZP, BEZ, { vicko: PALUBA });
  for (const e of K.hrany(F, P)) {
    if (e.L < 1.2 || veVezi(e)) continue;
    const sm = (e.A[1] + e.B[1]) / 2, vys = sm > 39 ? ZJV : (sm < -39 ? ZSZ : ZP);
    // sokl, pás oken, šedý horní pás
    K.profil(F, e.A, e.B, [[0, D], [e.L, D], [e.L, 1.1], [0, 1.1]], 0.04, SOKL, { od: 0.01 });
    K.profil(F, e.A, e.B, [[0, ZOKNA1], [e.L, ZOKNA1], [e.L, vys], [0, vys]], 0.04, SEDA, { od: 0.01 });
    if (e.L > 2) K.okna(F, e.A, e.B, { rady: [[ZOKNA0, ZOKNA1]], rozestup: 1.6, sirka: 1.5, okraj: 0.2, sklo: SKLO, ram: null, parapet: false, sviti: 0.3 });
  }
  // JV přístavek (k parkovišti): vyšší, dole růžovočervený pás s vraty a dveřmi
  const PJV = orez(P, (q) => q[1] - 37.6);
  if (PJV.length > 2) {
    K.hranol(F, PJV, ZP - 0.2, ZJV, SEDA, { vicko: PALUBA });
    for (const e of K.hrany(F, PJV)) if (e.n[1] > 0.7 && e.L > 6) {
      K.profil(F, e.A, e.B, [[0, 1.1], [e.L, 1.1], [e.L, 4.2], [0, 4.2]], 0.05, RUZ, { od: 0.02 });
      K.okna(F, e.A, e.B, { rady: [[1.1, 3.9]], rozestup: 9, sirka: 3.2, okraj: 3, sklo: '#4a4d52', ram: null, parapet: false, sviti: 0 });
      K.okna(F, e.A, e.B, { rady: [[10.6, 12.6]], rozestup: 2.4, sirka: 2.0, okraj: 1.5, sklo: SKLO, ram: null, parapet: false, sviti: 0.3 });
    }
  }
  // SZ přístavek (k Západní ul.): přízemí jako průjezd s pilíři pod palubou
  for (const e of K.hrany(F, P)) if (e.n[1] < -0.9 && e.L > 20 && !veVezi(e)) {
    K.profil(F, e.A, e.B, [[0, D], [e.L, D], [e.L, 3.4], [0, 3.4]], 0.06, '#3a3d42', { od: 0.02 });
    const n = Math.round(e.L / 7);
    for (let k = 1; k < n; k++) {
      const u = e.L * k / n, d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L];
      K.box(F.sub(e.A[0] + d[0] * u + e.n[0] * 0.35, e.A[1] + d[1] * u + e.n[1] * 0.35), -0.35, 0.35, -0.35, 0.35, D, 3.4, '#a7a69f');
    }
    K.profil(F, e.A, e.B, [[0, 3.4], [e.L, 3.4], [e.L, 4.4], [0, 4.4]], 0.12, '#a7a69f', { od: 0.02 });
  }

  // ---------- hlavní hala: stěna z plechu do klenby ----------
  const n = HL.length;
  for (let i = 0; i < n; i++) {
    const A = HL[i], B = HL[(i + 1) % n], hA = klenba(A[1]), hB = klenba(B[1]);
    K.quad('X', F, [...A, ZP - 0.3], [...B, ZP - 0.3], [...B, hB], [...A, hA], HALA);
  }
  // atika / lemování okraje klenby
  const HO = K.odsad(HL, 0.18);
  for (let i = 0; i < n; i++) {
    const A = HO[i], B = HO[(i + 1) % n], hA = klenba(HL[i][1]), hB = klenba(HL[(i + 1) % n][1]);
    K.quad('X', F, [...A, hA - 0.7], [...B, hB - 0.7], [...B, hB + 0.15], [...A, hA + 0.15], HALA_TM);
  }
  // střecha: pásy napříč t, výška vrcholů podle klenby
  for (let ta = -40; ta < 40; ta += 3) {
    const Q = orez(orez(HL, (q) => q[1] - ta), (q) => ta + 3 - q[1]);
    for (let k = 1; k + 1 < Q.length; k++) K.tri('R', F, [...Q[0], klenba(Q[0][1]) + 0.1], [...Q[k], klenba(Q[k][1]) + 0.1], [...Q[k + 1], klenba(Q[k + 1][1]) + 0.1], STRECHA);
  }
  // dilatační spára napříč uprostřed a světlíky
  for (let t = -33; t < 35; t += 3) K.quad('X', F, [-0.25, t, klenba(t) + 0.14], [0.25, t, klenba(t) + 0.14], [0.25, t + 3, klenba(t + 3) + 0.14], [-0.25, t + 3, klenba(t + 3) + 0.14], '#b5b6b2');
  for (const [s, t] of [[-34, -6], [-26, 14], [-20, -20], [-12, 4], [-6, 22], [-4, -12], [8, 8], [12, -22], [18, 22], [24, -4], [30, 14], [36, -14]])
    K.box(F, s - 1.1, s + 1.1, t - 1.1, t + 1.1, klenba(t), klenba(t) + 0.6, '#e0e1dd');

  // ---------- červené schodišťové věže v rozích přístavků ----------
  for (const [s0, s1, t0, t1, h] of VEZE) {
    K.box(F, s0, s1, t0, t1, D, h, CERV, { top: '#8f4433' });
    const ven = t0 < 0 ? [[s1, t0], [s0, t0]] : [[s0, t1], [s1, t1]];
    K.okna(F, ven[0], ven[1], { pocet: 1, sirka: 1.1, rady: [[2, h - 1.5]], sklo: SKLO, ram: null, parapet: false, sviti: 0.2, od: 0.05 });
  }

  // ---------- technika ----------
  const tech = (s0, s1, t0, t1, h0, v) => K.box(F, s0, s1, t0, t1, h0, h0 + v, TECH, { top: TECH_TM });
  for (const s of [-22, -12, -2, 8, 18]) { tech(s, s + 6, -43.5, -38.5, ZSZ, 1.8); tech(s - 2, s + 1, -40, -37, ZSZ, 2.6); }
  K.box(F, -24, 22, -41.3, -40.3, ZSZ + 1.8, ZSZ + 2.5, '#b8bcbf');                 // vzduchotechnické potrubí
  for (const s of [-24, -13, -3, 7, 17]) { tech(s, s + 7, 39.5, 44, ZJV, 1.9); }
  K.box(F, -25, 24, 38.4, 39.3, ZJV + 1.2, ZJV + 1.9, '#b8bcbf');
  // nerezová vzduchotechnika u stěny haly na JZ konci (nad vstupem ZÁPAD)
  K.box(F, 47.5, 51.5, -17, -8, ZP, ZP + 5.2, '#bfc3c6', { top: '#9aa0a5' });
  K.box(F, 47.5, 51, -20, -17, ZP, ZP + 3.4, '#b3b8bc', { top: '#9aa0a5' });
  K.box(F, -51.5, -47.5, 6, 14, ZP, ZP + 4.6, '#bfc3c6', { top: '#9aa0a5' });

  // ---------- vstup ZÁPAD na JZ konci (prosklené dveře v přízemí) ----------
  const ej = K.hrany(F, P).filter((e) => e.n[0] > 0.9 && e.L > 6).sort((a, b) => b.L - a.L)[0];
  if (ej) K.okna(F, ej.A, ej.B, { pocet: 6, sirka: 1.6, okraj: ej.L / 2 - 6, rady: [[-0.4, 2.6]], sklo: '#3c4148', ram: '#5d646c', ramS: 0.12, parapet: false, sviti: 0.4 });
}
