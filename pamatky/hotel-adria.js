// Hotel Adria (Západní 1128), secesně-historizující nárožní dům. Modelář: modelar-t.
// Podle vlastních fotek uživatele (adria-01: průčelí do Západní od SZ, adria-02: nároží od SV), ortofota ČÚZK a laseru DMP 1G
// (hlavní hmota ~20 m, dvorní přístavba ~7–10 m). Sever = Západní (široká ulice), východ = Dr. Engla, nároží SV.
// Přízemí s obdélnými okny a oranžovým soklem, 1.–3. patro, pás štukových girland pod 3. patrem, hlavní římsa ~15,6 m,
// břidlicová mansarda s vikýři. Na zkoseném nároží arkýř s balkonem, nad ním vysoká zkosená břidlicová báň s lucernou a hrotem;
// vedle báně volutové štíty s okny (široký nad trojicí oken do Dr. Engla, úzký do Západní), menší štít nad koncovým rizalitem
// s balkonem na západním konci průčelí do Západní. Dvůr (JZ, k divákovi mapy) bez fotek: nízká přístavba s plochou střechou
// a dvorní fasády křídel s okny ve stylu ulice, zjednodušeně. Nápisy a reklamy vynechány.
// Rámec: K.svet (s = východ, t = sever), světové souřadnice z jsonu přes posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const S = K.svet, D = K.dno;
  const ZED = '#dfbb9e', DET = '#ecd8c2', GIRL = '#f2e4d2', SOKL = '#c07d55', BRID = '#4c535c', SKLO = '#3c4652', RAM = '#f4efe4';
  const DVUR = '#d6b89f', PLOCHA = '#a19c94', CIHLA = '#94563f', PLECH = '#5d646c';
  const E = 15.6, MH = 19.6, TOP = 20.1, HL = 7.5;                   // hlavní římsa, hrana mansardy, plochá střecha, dvorní přístavba

  // ---------- geometrie ----------
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k], dif = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const un = (v) => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l]; };
  const isect = (p, d, q, e) => { const den = d[0] * e[1] - d[1] * e[0], t = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / den; return add(p, d, t); };
  const NW = w(215.72, 1708.55), N1 = w(236.96, 1712.72), N2 = w(237.64, 1712.29), SE = w(241.33, 1694.45), SW = w(219.77, 1689.98);
  const uN = un(dif(N1, NW)), uE = un(dif(SE, N2)), nN = [uN[1], -uN[0]], nE = [uE[1], -uE[0]];   // nN k jihu, nE k západu (dovnitř)
  const R = isect(NW, uN, N2, uE);                                     // vnější roh nároží
  const C1 = add(R, uN, -1.6), C2 = add(R, uE, 1.6);                   // zkosené nároží
  const I = isect(add(NW, nN, 10.5), uN, add(N2, nE, 9.0), uE);        // vnitřní roh dvora
  const Wn = isect(add(NW, nN, 10.5), uN, NW, un(dif(SW, NW))), Se = isect(add(N2, nE, 9.0), uE, SW, un(dif(SE, SW)));
  const PT = [NW, Wn, I, Se, SE, C2, C1];                              // vysoké křídlo (L), proti směru hodin
  const PL = [Wn, SW, Se, I];                                          // dvorní přístavba
  const seg = (P0, P1) => { const L = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), a = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]); return { L, a, G: S.sub(P0[0], P0[1], a) }; };
  const pt = (A, B, u) => { const d = un(dif(B, A)); return add(A, d, u); };
  // vodorovná římsa po úseku A -> B (vnějšek vpravo = −t)
  const rimsaU = (A, B, h, v, p, col, ext = [0, 0]) => { const { L, G } = seg(A, B); K.box(G, -ext[0], L + ext[1], -p, 0.02, h, h + v, col, { top: K.sv(col, 1.04) }); };
  const okna = (A, B, o) => K.okna(S, A, B, { sklo: SKLO, ram: DET, ramS: 0.13, pricle: RAM, sviti: 0.3, sirka: 1.05, ...o });

  // ---------- hmoty ----------
  K.hranol(S, PT, D, 0.9, SOKL, { vicko: false });
  K.hranol(S, PT, 0.9, E, ZED, { vicko: false });
  K.hranol(S, PL, D, HL, DVUR, { vicko: false });
  K.deska(S, PL, HL, PLOCHA, { buf: 'R' });
  K.rimsa(S, PL, HL - 0.25, 0.25, 0.12, K.sv(DVUR, 1.05));

  // ---------- uliční fasády ----------
  const RADY = [[5.6, 7.9], [9.0, 11.2], [12.3, 14.3]];
  const ulice = (A, B, osy, rizal) => {                                // osy = pozice jednotlivých oken (u od A), rizal = [[u0, u1, uc]…] trojice oken
    const { L, G } = seg(A, B);
    K.pasy(S, A, B, 0.9, 4.6, 0.5, K.sv(ZED, 0.92));                   // bosáž přízemí
    rimsaU(A, B, 4.55, 0.4, 0.28, DET);                               // kordon nad přízemím
    rimsaU(A, B, 8.45, 0.12, 0.1, DET);
    rimsaU(A, B, E - 0.55, 0.55, 0.55, DET, [0.3, 0.3]);              // hlavní římsa
    rimsaU(A, B, E - 0.95, 0.2, 0.1, K.sv(ZED, 1.04));
    okna(A, B, { pozice: osy, pocet: osy.length, rady: [[1.4, 3.7]], ram: null, pricle: RAM });
    okna(A, B, { pozice: osy, pocet: osy.length, rady: RADY });
    for (const u of osy) {
      K.box(G, u - 0.75, u + 0.75, -0.25, 0.02, 8.05, 8.3, DET);      // nadokenní římsy 1. patra
      K.box(G, u - 0.85, u + 0.85, -0.14, 0.02, 11.55, 12.05, GIRL);  // štukové girlandy pod 3. patrem
      K.box(G, u - 0.35, u + 0.35, -0.2, 0.02, 11.45, 11.75, GIRL);
    }
    for (const [u0, u1, uc] of rizal) {                               // rizalit s trojicí oken
      K.box(G, u0, u1, -0.22, 0.02, 0.9, E - 0.5, ZED);
      K.pasy(G, [u0, -0.24], [u1, -0.24], 0.9, 4.6, 0.5, K.sv(ZED, 0.92));
      K.okna(G, [u0, -0.24], [u1, -0.24], { pozice: [uc - 1.15, uc, uc + 1.15].map((q) => q - u0), pocet: 3, sirka: 0.9, rady: RADY, sklo: SKLO, ram: DET, ramS: 0.12, pricle: RAM, sviti: 0.3 });
      K.box(G, u0 + 0.3, u1 - 0.3, -0.36, 0.02, 11.55, 12.05, GIRL);
    }
    return { L, G };
  };
  // volutový štít s oknem nad římsou: atika (zeď s okny) + štít 'vlna' + střecha za ním do mansardy
  const stit = (A, B, u0, u1, ha, v, nOk) => {
    const { G } = seg(A, B), P0 = pt(A, B, u0), P1 = pt(A, B, u1), uc = (u0 + u1) / 2;
    K.box(G, u0, u1, 0, 2.8, E, E + ha, ZED);
    K.rimsa(G, [[u0, 0], [u1, 0], [u1, 2.8], [u0, 2.8]], E + ha - 0.25, 0.25, 0.15, DET);
    K.okna(G, [u0, -0.02], [u1, -0.02], { pozice: nOk === 3 ? [uc - u0 - 0.95, uc - u0, uc - u0 + 0.95] : nOk === 2 ? [uc - u0 - 0.55, uc - u0 + 0.55] : [uc - u0], pocet: nOk, sirka: nOk > 1 ? 0.75 : 1.0, rady: [[E + 0.45, E + ha - 0.45]], oblouk: 'seg', sklo: SKLO, ram: DET, ramS: 0.12, pricle: RAM, sviti: 0.3 });
    K.stit(S, P0, P1, E + ha, v, ZED, 'vlna', { tl: 0.4, od: -0.2, lem: DET });
    K.okna(S, P0, P1, { pozice: [uc - u0], pocet: 1, sirka: 0.75, rady: [[E + ha + 0.4, E + ha + v * 0.55]], oblouk: 'pul', od: 0.25, sklo: SKLO, ram: DET, ramS: 0.1, parapet: false, sviti: 0.2 });
    K.sedlo(G, u0 + 0.15, u1 - 0.15, 0.1, 2.8, E + ha, v * 0.75, BRID, { osa: 't', presah: 0.1, stit: false });
  };

  // sever: Západní (od nároží C1 k západu) – úzký štít u nároží, 4 osy, koncový rizalit s balkonem a štítem
  {
    const { G } = ulice(C1, NW, [1.3, 4.3, 7.1, 9.9, 12.7], [[14.9, 19.4, 17.15]]);
    stit(C1, NW, 0.2, 2.5, 1.9, 2.4, 1);
    stit(C1, NW, 15.2, 19.1, 2.4, 2.1, 2);
    K.box(G, 15.3, 19.0, -1.15, -0.22, 5.1, 5.4, DET);                 // balkon v 1. patře rizalitu
    K.balustrada(G, [15.4, -1.05], [18.9, -1.05], 5.4, 0.85, DET, { krok: 0.24 });
    for (const u of [15.6, 18.7]) K.box(G, u - 0.12, u + 0.12, -1.0, -0.22, 4.6, 5.1, DET);
    K.dvere(S, C1, NW, 17.15, 2.2, 3.7, { barva: '#3d4752', ram: K.sv(ZED, 0.9), ramS: 0.15, od: 0.26 });   // prosklený vstup
  }
  // východ: Dr. Engla (od jihu k nároží C2) – 4 osy, u nároží rizalit s trojicí oken a velkým volutovým štítem
  {
    const { L } = seg(SE, C2);
    ulice(SE, C2, [2.0, 4.6, 7.2, 9.8], [[L - 4.6, L - 0.25, L - 2.4]]);
    stit(SE, C2, L - 4.5, L - 0.3, 2.6, 3.0, 3);
    K.dvere(S, SE, C2, 0.9, 1.3, 3.4, { barva: '#4e3a2c', ram: DET, ramS: 0.18 });
  }
  // zkosené nároží: arkýř v 1. a 2. patře s balkonem nahoře, okna v přízemí a 3. patře
  {
    const { L, G } = seg(C2, C1);
    K.pasy(S, C2, C1, 0.9, 4.6, 0.5, K.sv(ZED, 0.92));
    rimsaU(C2, C1, 4.55, 0.4, 0.28, DET);
    rimsaU(C2, C1, E - 0.55, 0.55, 0.55, DET, [0.4, 0.4]);
    okna(C2, C1, { pocet: 1, sirka: 1.0, rady: [[1.4, 3.7]], ram: null });
    okna(C2, C1, { pocet: 1, sirka: 1.0, rady: [[12.3, 14.3]] });
    K.box(G, 0.1, L - 0.1, -0.8, 0.02, 5.0, 11.7, ZED);
    K.box(G, 0.35, L - 0.35, -0.6, 0.02, 4.3, 5.0, DET);               // konzola
    K.box(G, 0.0, L, -0.9, 0.02, 8.4, 8.6, DET);
    K.box(G, -0.05, L + 0.05, -0.95, 0.02, 11.5, 11.75, DET);
    K.okna(G, [0.1, -0.82], [L - 0.1, -0.82], { pocet: 1, sirka: 1.1, rady: [[5.6, 7.9], [9.0, 11.2]], sklo: SKLO, ram: DET, ramS: 0.12, pricle: RAM, sviti: 0.3 });
    K.balustrada(G, [0.05, -0.85], [L - 0.05, -0.85], 11.75, 0.8, DET, { krok: 0.24 });
  }

  // ---------- dvorní fasády (k divákovi mapy) nad přístavbou ----------
  for (const [A, B] of [[Wn, I], [I, Se]]) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    K.zed(S, A, B, HL, E, DVUR, 5);
    K.okna(S, A, B, { rozestup: 2.6, okraj: 1.0, sirka: 1.0, rady: [[9.0, 11.0], [12.3, 14.2]], sklo: SKLO, ram: null, pricle: RAM, sviti: 0.3 });
    rimsaU(A, B, E - 0.35, 0.35, 0.25, DET);
  }
  rimsaU(SW, Se, HL - 0.5, 0.2, 0.08, K.sv(DVUR, 1.04));

  // ---------- mansarda (štítové zdi k sousedům svisle), plochá střecha ----------
  const off = (P, d) => {                                              // odsazení dovnitř po hranách (d[i] pro hranu i -> i+1)
    const n = P.length, L = P.map((p, i) => { const u = un(dif(P[(i + 1) % n], p)); return { p: add(p, [-u[1], u[0]], d[i]), u }; });
    return P.map((_, i) => { const a = L[(i + n - 1) % n], b = L[i]; return isect(a.p, a.u, b.p, b.u); });
  };
  const soused = [1, 0, 0, 1, 0, 0, 0];                                // NW->Wn (čp. 1135), Se->SE (Dr. Engla 1147)
  const Q1 = off(PT, soused.map((s) => (s ? 0 : 1.3))), Q2 = off(PT, soused.map((s) => (s ? 0 : 2.4)));
  const awR = [1, S.P(0, 0, TOP)[1], S.P(0, 0, E)[1], 0];
  for (let i = 0; i < PT.length; i++) {
    const j = (i + 1) % PT.length;
    if (soused[i]) { K.quad('X', S, [...PT[i], E], [...PT[j], E], [...PT[j], TOP + 0.3], [...PT[i], TOP + 0.3], K.sv(ZED, 0.93)); continue; }
    K.quad('R', S, [...PT[i], E], [...PT[j], E], [...Q1[j], MH], [...Q1[i], MH], BRID, awR);
    K.quad('R', S, [...Q1[i], MH], [...Q1[j], MH], [...Q2[j], TOP], [...Q2[i], TOP], K.sv(BRID, 1.08), [0, 0, 0, 0]);
  }
  K.deska(S, Q2, TOP, PLECH, { buf: 'R' });
  // vikýře (čelo na −t rámce úseku, tj. ven)
  const vik = (A, B, us) => {
    const { G } = seg(A, B);
    for (const u of us) {
      K.box(G, u - 0.55, u + 0.55, 0.45, 1.9, E + 0.4, E + 2.1, ZED);
      K.okna(G, [u - 0.55, 0.43], [u + 0.55, 0.43], { pocet: 1, sirka: 0.6, rady: [[E + 0.65, E + 1.9]], sklo: SKLO, ram: DET, ramS: 0.08, parapet: false, sviti: 0.25 });
      K.sedlo(G, u - 0.55, u + 0.55, 0.3, 1.9, E + 2.1, 0.55, BRID, { osa: 't', presah: 0.1, stit: ZED });
    }
  };
  vik(C1, NW, [4.3, 7.1, 9.9, 12.7]);
  vik(SE, C2, [2.0, 4.6, 7.2, 9.8]);
  vik(Wn, I, [3.0, 6.0, 9.0]);
  vik(I, Se, [2.5, 5.5]);

  // ---------- báň nad nárožím: tambur, zkosená břidlicová báň, lucerna, hrot ----------
  {
    const Dc = add(add(R, nN, 3.0), nE, 3.0), rot = Math.atan2(uN[1], uN[0]) + Math.PI / 8;
    K.jehlan(S, Dc[0], Dc[1], 3.0, 3.0, E - 0.2, E + 1.6, 8, ZED, { buf: 'X', rot });
    K.jehlan(S, Dc[0], Dc[1], 3.25, 3.25, E + 1.45, E + 1.75, 8, DET, { buf: 'X', rot, vicko: false });
    K.rotace(S, Dc[0], Dc[1], E + 1.75, [[3.05, 0], [3.0, 2.6], [2.75, 4.3], [2.2, 5.1], [1.1, 5.55], [0.55, 5.7]], 8, BRID, { rot });
    K.valec(S, Dc[0], Dc[1], 0.45, E + 7.45, E + 8.2, 8, BRID, { rot });
    K.jehlan(S, Dc[0], Dc[1], 0.55, 0.0, E + 8.2, E + 8.8, 8, BRID, { rot });
    K.valec(S, Dc[0], Dc[1], 0.06, E + 8.8, E + 10.2, 4, '#3a3b3e');
    K.koule(S, Dc[0], Dc[1], E + 9.3, 0.14, '#3a3b3e');
  }

  // ---------- komíny ----------
  const komin = (P, h = TOP + 1.4) => K.box(S, P[0] - 0.35, P[0] + 0.35, P[1] - 0.45, P[1] + 0.45, TOP - 0.5, h, CIHLA, { top: '#7a4a38' });
  komin(add(add(NW, nN, 5.2), uN, 3.0));
  komin(add(add(NW, nN, 5.2), uN, 10.5));
  komin(add(add(SE, nE, 4.5), uE, -4.0));
}
