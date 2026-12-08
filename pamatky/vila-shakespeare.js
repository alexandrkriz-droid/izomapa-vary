// Vila Shakespeare (Petra Velikého 829), historizující vila s mansardami. Modelář: modelar-y.
// Okrová omítka, šedobílé bosované nárožní lizény, šambrány se segmentovým záklenkem a klenákem, kordonová a hlavní
// římsa; břidlicová mansarda s vikýři a nízkou zinkovou valbou nahoře; v SV nároží o patro vyšší věž s vysokou
// mansardou (vikýř s okulem) a plochým zinkovým vrchem.
// Podle fotek z Commons 01–07 (Zorka Sojka; 01–03 východní průčelí od brány, 04 sokl se schody, 05–07 severní
// strana z výšky), ortofota a laseru (střecha hlavní hmoty ~14,5 m, věž laser nezachytil). Jižní a západní strana
// (pohled mapy) bez fotek, dopočteny ve stejném stylu. Rámec K.F: +s = V, −s = Z, +t = S, −t = J.
export default function (M, K) {
  const F = K.F;
  const ZED = '#e4cf9c', DET = '#d9d6cd', SOKL = '#c9c4b8', BRIDLICE = '#4d535a', ZINEK = '#7f868c', SKLO = '#3c4652', RAM = '#f2efe8';
  const P = K.pudorys(0, F, 0.4);
  const SOK = 1.5, KOR = 5.0, E = 9.5;                           // sokl, kordonová římsa, hlavní římsa (vršek)
  const VS0 = 1.3, VS1 = 8.37, VT0 = 0.4, VT1 = 6.46;              // věž v SV nároží
  const VE = 13.4;                                                // římsa věže
  const RADY = [[2.1, 4.3], [6.1, 8.3]];

  // bosovaná nárožní lizéna na zdi A -> B v místě u (šířka w): deska s vodorovnými spárami
  const lizena = (A, B, u, w, h0, h1) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const G = F.sub(A[0] + d[0] * u, A[1] + d[1] * u, Math.atan2(d[1], d[0]));
    K.box(G, -w / 2, w / 2, -0.07, 0.02, h0, h1, DET);
    const S = K.sv(DET, 0.78);
    for (let h = h0 + 0.42; h < h1 - 0.2; h += 0.42) K.quad('X', F,
      [A[0] + d[0] * (u - w / 2) + n[0] * 0.08, A[1] + d[1] * (u - w / 2) + n[1] * 0.08, h - 0.035],
      [A[0] + d[0] * (u + w / 2) + n[0] * 0.08, A[1] + d[1] * (u + w / 2) + n[1] * 0.08, h - 0.035],
      [A[0] + d[0] * (u + w / 2) + n[0] * 0.08, A[1] + d[1] * (u + w / 2) + n[1] * 0.08, h + 0.035],
      [A[0] + d[0] * (u - w / 2) + n[0] * 0.08, A[1] + d[1] * (u - w / 2) + n[1] * 0.08, h + 0.035], S);
  };
  const okna = (A, B, poz, rady, o = {}) => K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: 1.1, rady, oblouk: 'seg', sklo: SKLO, ram: DET, ramS: 0.18, pricle: RAM, parapet: true, od: 0.05, ...o });

  // ===== 1) hmota, sokl, římsy =====
  K.hranol(F, P, K.dno, SOK, SOKL, { vicko: false });
  K.hranol(F, P, SOK, E, ZED, { vicko: false });
  K.rimsa(F, P, SOK - 0.15, 0.15, 0.08, K.sv(SOKL, 1.05));
  K.rimsa(F, P, KOR, 0.3, 0.12, DET);
  K.rimsa(F, P, E - 0.5, 0.5, 0.45, DET);

  // okna a lizény po hranách (krátké hrany jen lizéna)
  for (const e of K.hrany(F, P)) {
    if (e.L < 1.5) continue;
    const vid = e.divak > -0.4;
    lizena(e.A, e.B, 0.32, 0.64, SOK, E - 0.5);
    lizena(e.A, e.B, e.L - 0.32, 0.64, SOK, E - 0.5);
    if (e.L < 3) continue;
    const n = Math.max(1, Math.round((e.L - 1.3) / 3.1)), poz = Array.from({ length: n }, (_, i) => 0.65 + (e.L - 1.3) / n * (i + 0.5));
    okna(e.A, e.B, poz, RADY, { ram: vid ? DET : null });
    // severní a východní strana věže: lizéna na hraně věže (věž předstupuje jen lizénami)
    if (e.sv === 'V' && e.L > 10) lizena(e.A, e.B, e.L - (VT1 - VT0) - 0.3, 0.6, SOK, E - 0.5);
    if (e.sv === 'S' && e.A[0] > VS0 - 0.1 && e.L > 5) lizena(e.A, e.B, e.L - 0.3, 0.6, SOK, E - 0.5);
  }

  // ===== 2) mansarda hlavní hmoty s vikýři =====
  const S0 = -8.4, S1 = 8.37, T0 = -6.75, T1 = 6.65;
  K.mansarda(F, S0, S1, T0, T1, E, 3.6, 1.15, 1.4, BRIDLICE, { presah: 0.3, horni: ZINEK, hornio: { tasky: false } });
  const vik = (s, t, a) => {
    K.vikyr(F, s, t, a, 1.5, 1.6, E + 0.3, 2.2, DET, BRIDLICE, { ram: RAM });
  };
  for (const s of [-5.6, -1.5]) vik(s, T1 - 0.15, 0);                     // sever (střední rizalit)
  for (const s of [-5.6, -1.4]) vik(s, T0 + 0.15, Math.PI);              // jih
  for (const s of [4.9]) vik(s, T0 + 0.15, Math.PI);
  for (const t of [-3.6, 0.6, 4.2]) vik(S0 + 0.15, t, Math.PI / 2);      // západ
  for (const t of [-4.8, -1.6]) vik(S1 - 0.15, t, -Math.PI / 2);         // východ (jižně od věže)
  // komíny
  for (const [s, t] of [[-3.0, 2.4], [-3.0, -3.2], [3.2, -3.0]]) K.box(F.sub(s, t), -0.4, 0.4, -0.4, 0.4, E + 3.5, E + 6.0, DET, { top: '#55524e' });

  // ===== 3) věž v SV nároží =====
  {
    const VP = [[VS0, VT0], [VS1, VT0], [VS1, VT1], [VS0, VT1]];
    K.hranol(F, VP, E - 0.6, VE, ZED, { vicko: false });
    K.rimsa(F, VP, VE - 0.45, 0.45, 0.4, DET);
    for (let i = 0; i < 4; i++) {
      const A = VP[i], B = VP[(i + 1) % 4], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
      lizena(A, B, 0.3, 0.6, E - 0.4, VE - 0.45); lizena(A, B, L - 0.3, 0.6, E - 0.4, VE - 0.45);
      const n = L > 6.5 ? 3 : 2, poz = Array.from({ length: n }, (_, k) => 0.6 + (L - 1.2) / n * (k + 0.5));
      okna(A, B, poz, [[10.2, 12.2]], { oblouk: 'seg' });
    }
    // vysoká mansarda věže (břidlice), plochý zinkový vrch s lemem
    K.mansarda(F, VS0, VS1, VT0, VT1, VE, 3.9, 1.05, 0.3, BRIDLICE, { presah: 0.3, horni: ZINEK, hornio: { tasky: false } });
    K.rimsa(F, [[VS0 + 1.05, VT0 + 1.05], [VS1 - 1.05, VT0 + 1.05], [VS1 - 1.05, VT1 - 1.05], [VS0 + 1.05, VT1 - 1.05]], VE + 3.75, 0.2, 0.15, '#3e4146');
    const sm = (VS0 + VS1) / 2, tm = (VT0 + VT1) / 2;
    const vv = (s, t, a, w) => {
      K.vikyr(F, s, t, a, w, 1.4, VE + 0.6, 2.0, '#5b4a3c', BRIDLICE, { ram: RAM });
      const G = F.sub(s, t, a);
      K.stit(G, [w / 2 + 0.1, 0.05], [-w / 2 - 0.1, 0.05], VE + 2.55, 0.9, '#5b4a3c', 'pul', { tl: 0.15, od: 0, rimsa: false });
    };
    vv(sm, VT1 - 0.2, 0, 1.3); vv(sm, VT0 + 0.2, Math.PI, 1.3);
    vv(VS1 - 0.2, tm, -Math.PI / 2, 1.3); vv(VS0 + 0.2, tm, Math.PI / 2, 1.3);
    K.box(F.sub(VS0 + 1.6, VT1 - 1.4), -0.35, 0.35, -0.35, 0.35, VE + 3.0, VE + 5.0, DET, { top: '#55524e' });
  }
}
