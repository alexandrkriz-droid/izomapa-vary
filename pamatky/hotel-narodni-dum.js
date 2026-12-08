// Národní dům (T. G. Masaryka 1088), dnes Grandhotel Ambassador, Fellner a Helmer, kolem 1900, secese / novogotické prvky.
// Model podle fotek z Commons (nároží s věžemi, průčelí do T. G. Masaryka s malbami v přízemí), ortofota a laseru DMP 1G.
// Rámec K.F: +s = k JJZ (hlavní průčelí s věžemi na obou nárožích), −s = k SSV (sousedé), −t = k ZSZ (ulice T. G. Masaryka),
// +t = k VJV. Hmota: blok kolem zaskleného dvora (sál / hala), 5 podlaží, mansardová střecha: dole strmé červené tašky s vikýři
// (zinkové jehlanové stříšky) a volutovými štíty, nahoře plochý šedý plech (ortofoto). Nárožní arkýřové věže: JZ s vysokou
// osmibokou jehlou (foto 01, 04), JV se zvonovitou zinkovou bání a otevřenou lucernou (foto 06).
// Výšky nad M.g: laser medián 23.4, p98 26.0 → okap ~20.8 m, plochá střecha ~24.6 m; věže laser míjí (podle fotek ~31–33 m).
export default function (M, K) {
  const F = K.F;
  const ZED = '#eee7da', OKR = '#cfae74', PRIZ = '#dccbab', SOKL = '#8a8075', TASKY = '#a9543a', ZINEK = '#9aa1a7', PLECH = '#7e858b';
  const SKLO = '#4b5666', SKLO2 = '#323b47', HALA = '#8aa0ae';
  const E = 20.8, HM = 24.6;
  const kd = F.kDivakovi;

  const P = K.pudorys(0, F, 0.3);
  const H = K.hrany(F, P);

  // ===== 1) zdi a fasády =====
  K.hranol(F, P, K.dno, 1.0, SOKL, { vicko: false });
  K.hranol(F, P, 1.0, 6.2, PRIZ, { vicko: false });
  K.hranol(F, P, 6.2, E, ZED, { vicko: false });
  const MALBY = ['#7c8f5a', '#a8664a', '#c9b178', '#5f7f86', '#9b8a5e', '#b47e5a', '#6f8a63', '#d1c18f'];
  for (const e of H) {
    if (e.L < 1.5) continue;
    const slepa = e.soused > 0.5;
    const vid = e.divak > -0.15 && !slepa;
    if (slepa) continue;
    const zp = { sirka: 1.35, okraj: 1.1, sklo: SKLO, parapet: false, ramS: 0.16 };
    if (e.L < 3.4) zp.pocet = 1; else zp.rozestup = 3.3;
    const ram = vid ? OKR : null;
    K.okna(F, e.A, e.B, { ...zp, sirka: 1.9, rady: [[1.3, 4.1]], oblouk: vid ? 'pul' : 0, sklo: SKLO2, ram, ramS: 0.22 });
    K.okna(F, e.A, e.B, { ...zp, rady: [[6.8, 9.2], [10.4, 12.8], [14.0, 16.2]], ram, pricle: vid ? '#e9dfc8' : false });
    K.okna(F, e.A, e.B, { ...zp, rady: [[17.3, 19.3]], ram, oblouk: vid ? 'seg' : 0 });
    // malovaný vlys nad přízemím (foto 03, 04, 06, 07) – jen na průčelích do ulic
    if (vid && e.L > 6) {
      const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], n = e.n;
      const Q = (u, h) => [e.A[0] + d[0] * u + n[0] * 0.05, e.A[1] + d[1] * u + n[1] * 0.05, h];
      const krok = 1.1;
      for (let u = 0.6, i = 0; u + krok < e.L - 0.6; u += krok, i++) {
        const c1 = MALBY[Math.floor(K.hash(F.x + u, e.i) * MALBY.length)], c2 = MALBY[Math.floor(K.hash(u, F.y + e.i) * MALBY.length)];
        K.quad('X', F, Q(u, 4.4), Q(u + krok, 4.4), Q(u + krok, 5.15), Q(u, 5.15), c1);
        K.quad('X', F, Q(u, 5.15), Q(u + krok, 5.15), Q(u + krok, 5.9), Q(u, 5.9), c2);
      }
    }
  }
  K.rimsa(F, P, 6.1, 0.35, 0.22, OKR);
  K.rimsa(F, P, 13.4, 0.18, 0.1, ZED);
  K.rimsa(F, P, E - 0.8, 0.8, 0.55, ZED);
  K.rimsa(F, P, E - 1.0, 0.2, 0.3, OKR);

  // ===== 2) mansardová střecha: červené tašky dole, plochý plech nahoře, zasklený dvůr =====
  const Pr = K.pudorys(0, F, 1.0), Pi = K.odsad(Pr, -2.1);
  {
    const A = K.ccw(Pr), n = A.length, aw = [1, F.P(0, 0, HM)[1], F.P(0, 0, E)[1], 0];
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; K.quad('R', F, [...A[i], E - 0.1], [...A[j], E - 0.1], [...Pi[j], HM], [...Pi[i], HM], TASKY, aw); }
  }
  // ořez polygonu obdélníkem (Sutherland–Hodgman) – plochá střecha ve 4 dílech kolem dvora
  const orez = (Pg, s0, s1, t0, t1) => {
    let out = Pg;
    const hran = [[(p) => p[0] >= s0, (a, b) => { const k = (s0 - a[0]) / (b[0] - a[0]); return [s0, a[1] + (b[1] - a[1]) * k]; }],
      [(p) => p[0] <= s1, (a, b) => { const k = (s1 - a[0]) / (b[0] - a[0]); return [s1, a[1] + (b[1] - a[1]) * k]; }],
      [(p) => p[1] >= t0, (a, b) => { const k = (t0 - a[1]) / (b[1] - a[1]); return [a[0] + (b[0] - a[0]) * k, t0]; }],
      [(p) => p[1] <= t1, (a, b) => { const k = (t1 - a[1]) / (b[1] - a[1]); return [a[0] + (b[0] - a[0]) * k, t1]; }]];
    for (const [uvnitr, prusek] of hran) {
      const inp = out; out = [];
      for (let i = 0; i < inp.length; i++) {
        const a = inp[(i + inp.length - 1) % inp.length], b = inp[i];
        if (uvnitr(b)) { if (!uvnitr(a)) out.push(prusek(a, b)); out.push(b); } else if (uvnitr(a)) out.push(prusek(a, b));
      }
      if (out.length < 3) return null;
    }
    return out;
  };
  const C = { s0: -20.0, s1: 2.0, t0: -10.0, t1: 9.0 };          // zasklený dvůr (ortofoto)
  for (const [a, b, c, d] of [[-99, C.s0, -99, 99], [C.s1, 99, -99, 99], [C.s0, C.s1, -99, C.t0], [C.s0, C.s1, C.t1, 99]]) {
    const Q = orez(Pi, a, b, c, d); if (Q) K.deska(F, Q, HM, PLECH, { buf: 'R' });
  }
  {
    const Pd = [[C.s0, C.t0], [C.s1, C.t0], [C.s1, C.t1], [C.s0, C.t1]];
    for (let i = 0; i < 4; i++) { const A = Pd[(i + 1) % 4], B = Pd[i]; K.zed(F, A, B, 14.0, HM, '#e4dccd', 11); }
    K.sedlo(F, C.s0, C.s1, C.t0, C.t1, 14.0, 2.4, HALA, { osa: 's', presah: 0, valba: [2, 2], tasky: false });
    for (let s = C.s0 + 2; s < C.s1 - 1; s += 2.5) K.tram(F, [s, C.t0, 14.05], [s, (C.t0 + C.t1) / 2, 16.45], 0.12, 0.12, '#5b6670');
    for (let s = C.s0 + 2; s < C.s1 - 1; s += 2.5) K.tram(F, [s, C.t1, 14.05], [s, (C.t0 + C.t1) / 2, 16.45], 0.12, 0.12, '#5b6670');
  }
  // komíny a světlíky na ploché střeše
  for (const [s, t] of [[-24, -15], [-24, 15], [8, -16], [14, 15], [20, -6], [20, 6], [-8, -16], [-8, 15]]) K.box(F.sub(s, t), -0.45, 0.45, -0.45, 0.45, HM - 0.5, HM + 1.1, '#d8cfc0', { top: '#5a554e' });
  K.box(F, 8, 11, -3, 0, HM, HM + 0.35, '#a7b6bf');

  // ===== 3) vikýře (zinkové jehlanové stříšky) a volutové štíty na stranách k ulicím =====
  const stit = (e, u, w, v) => {
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L];
    const A = [e.A[0] + d[0] * (u - w / 2), e.A[1] + d[1] * (u - w / 2)], B = [e.A[0] + d[0] * (u + w / 2), e.A[1] + d[1] * (u + w / 2)];
    K.hranol(F, [A, B, [B[0] - e.n[0] * 2.2, B[1] - e.n[1] * 2.2], [A[0] - e.n[0] * 2.2, A[1] - e.n[1] * 2.2]], E - 0.5, HM - 0.2, ZED, { vicko: false });
    K.stit(F, A, B, HM - 0.2, 3.4, ZED, 'vlna', { tl: 0.5, od: -0.15, lem: ZINEK });
    K.okna(F, A, B, { pocet: 2, sirka: 1.1, okraj: 1.0, rady: [[E + 0.3, E + 2.4]], oblouk: 'lom', sklo: SKLO, ram: OKR, ramS: 0.14, parapet: false });
    K.okna(F, A, B, { pocet: 1, sirka: 0.9, rady: [[HM + 0.6, HM + 1.9]], oblouk: 'pul', sklo: SKLO, ram: OKR, ramS: 0.12, parapet: false });
    const c = [(A[0] + B[0]) / 2 + e.n[0] * 0.2, (A[1] + B[1]) / 2 + e.n[1] * 0.2];
    K.jehlan(F, c[0], c[1], 0.25, 0.02, HM + 3.2, HM + 4.6, 4, ZINEK, { buf: 'X' });
  };
  for (const e of K.hrany(F, Pr)) {
    if (e.L < 8 || e.soused > 0.3) continue;
    const vid = e.divak > -0.15;
    const st = [];
    if (e.L > 30) st.push(e.L * 0.28, e.L * 0.72); else if (e.L > 14) st.push(e.L * 0.5);
    if (vid) for (const u of st) stit(e, u, 5.6, 3.4);
    const a = Math.atan2(-e.n[0], e.n[1]), d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L];
    for (let u = 3.6; u < e.L - 3.0; u += 4.4) {
      if (vid && st.some((q) => Math.abs(q - u) < 4.4)) continue;
      const s = e.A[0] + d[0] * u - e.n[0] * 0.6, t = e.A[1] + d[1] * u - e.n[1] * 0.6, G = F.sub(s, t, a);
      K.box(G, -0.75, 0.75, -1.6, 0, E + 0.3, E + 2.6, ZED);
      K.okna(G, [0.75, 0], [-0.75, 0], { pocet: 1, sirka: 0.95, rady: [[E + 0.6, E + 2.2]], sklo: SKLO, ram: null, parapet: false });
      K.jehlan(G, 0, -0.8, 1.25, 0.02, E + 2.6, E + 4.6, 4, ZINEK, { rot: Math.PI / 4 });
      K.box(G, -0.04, 0.04, -0.84, -0.76, E + 4.5, E + 5.3, '#6f767c');
    }
  }

  // ===== 4) nárožní arkýřové věže =====
  const arkyr = (s, t, r, h0, h1) => {
    const n = 8, G = F.sub(s, t);
    const Pk = Array.from({ length: n }, (_, i) => [Math.cos((i + 0.5) / n * Math.PI * 2) * r, Math.sin((i + 0.5) / n * Math.PI * 2) * r]);
    K.hranol(G, Pk, h0, h1, ZED, { vicko: ZED });
    K.jehlan(G, 0, 0, r * 0.35, r, h0 - 1.6, h0, n, OKR, { buf: 'X', rot: Math.PI / 8 });         // konzola
    for (const e of K.hrany(G, Pk)) {
      const v = e.n[0] * kd[0] + e.n[1] * kd[1] > -0.4;
      if (!v) continue;
      K.okna(G, e.A, e.B, { pocet: 1, sirka: 1.0, rady: [[6.8, 9.2], [10.4, 12.8], [14.0, 16.2], [17.3, 19.3], [h1 - 3.2, h1 - 1.2]].filter((q) => q[1] < h1 - 0.5 && q[0] > h0 + 0.2), oblouk: 0, sklo: SKLO, ram: OKR, ramS: 0.15, parapet: false });
    }
    for (const h of [9.8, 13.4, 17.0, E - 0.8]) if (h > h0 && h < h1) K.rimsa(G, Pk, h, 0.35, 0.18, OKR);
    K.rimsa(G, Pk, h1 - 0.5, 0.5, 0.35, OKR);
    return G;
  };
  // JZ nároží (k divákovi): vysoká osmiboká jehla (foto 01, 04)
  {
    const s = 24.2, t = -16.4;
    arkyr(s, t, 2.6, 6.2, E + 3.6);
    K.jehlan(F, s, t, 2.9, 0.05, E + 3.6, E + 12.0, 8, ZINEK, { rot: Math.PI / 8 });
    for (let i = 0; i < 4; i++) {                                                               // štítky na úpatí jehly
      const a = (i + 0.5) / 4 * Math.PI * 2 + Math.PI / 8, G = F.sub(s + Math.cos(a) * 2.4, t + Math.sin(a) * 2.4, a - Math.PI / 2);
      K.stit(G, [0.7, 0], [-0.7, 0], E + 3.4, 1.4, ZED, 'troj', { tl: 0.25, od: 0, lem: ZINEK });
    }
    K.box(F.sub(s, t), -0.05, 0.05, -0.05, 0.05, E + 11.8, E + 13.0, '#6f767c');
  }
  // JV nároží: zvonovitá zinková báň s otevřenou lucernou (foto 06)
  {
    const s = 25.0, t = 15.0, h1 = E + 3.4;
    arkyr(s, t, 2.6, 6.2, h1);
    for (let i = 0; i < 8; i++) {                                                               // novogotické štítky s fiálami
      const a = (i + 0.5) / 8 * Math.PI * 2, G = F.sub(s + Math.cos(a) * 2.45, t + Math.sin(a) * 2.45, a - Math.PI / 2);
      if (i % 2 === 0) K.stit(G, [0.85, 0], [-0.85, 0], h1 - 0.2, 1.5, ZED, 'troj', { tl: 0.25, od: 0, lem: OKR });
    }
    K.rotace(F, s, t, h1, [[2.6, 0], [2.4, 0.8], [1.9, 1.6], [1.2, 2.2], [0.85, 2.5]], 8, ZINEK, { buf: 'R', rot: Math.PI / 8 });
    K.valec(F, s, t, 0.85, h1 + 2.5, h1 + 4.4, 8, ZINEK);
    K.okna(F.sub(s, t), [0.82, 0.4], [0.82, -0.4], { pocet: 1, sirka: 0.5, rady: [[h1 + 2.8, h1 + 4.0]], oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false });
    K.okna(F.sub(s, t), [-0.4, 0.82], [0.4, 0.82], { pocet: 1, sirka: 0.5, rady: [[h1 + 2.8, h1 + 4.0]], oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false });
    K.rotace(F, s, t, h1 + 4.4, [[1.1, 0], [1.0, 0.5], [0.6, 1.0], [0.15, 1.5]], 8, ZINEK, { buf: 'R' });
    K.box(F.sub(s, t), -0.05, 0.05, -0.05, 0.05, h1 + 5.8, h1 + 7.6, '#6f767c');
    K.koule(F, s, t, h1 + 6.8, 0.2, ZINEK);
  }
}
