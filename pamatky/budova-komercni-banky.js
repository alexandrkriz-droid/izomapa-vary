// Budova bývalé Komerční banky (Rakousko-uherská banka, nám. Republiky 1229), pozdní geometrická secese 1912–13. Modelář: modelar-u.
// Podle fotek z Commons (02, 03, 08: vstupní průčelí do Bělehradské od V a SV; 04: průčelí do nám. Republiky od S), ortofota ČÚZK
// a laseru DMP 1G (okraje ~19 m, plošina střechy 24–25 m). Sever = nám. Republiky (6 os), východ = Bělehradská (4 osy, vstup).
// Pásované přízemí s obloukovými okny, 1. a 2. patro spojené velkým řádem (kanelované pilastry, nad portálem polosloupy),
// římsa se zubořezem nesoucí průběžné prolamované zábradlí, 3. patro segmentová okna v obloukových rámech, korunní římsa,
// valbová červená plechová střecha s plošinou. Na východě velký křivkový štít nad třemi osami a za ním červená osmiboká lucerna
// s bání a hrotem, na severu tři malé obloukové štíty se dvěma okénky a vikýř. Dvorní strana (J) a štítové zdi k sousedům
// bez fotek: hladká žlutá omítka a okna v rytmu pater. Nápisy, reklamní plachta a anténa vynechány.
// Rámec: K.svet (s = východ, t = sever), světové souřadnice z jsonu přes posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const S = K.svet, D = K.dno;
  const ZED = '#e6d6a6', RUZ = '#cf9479', RUZ2 = '#c4876d', RUST = '#c98f76', DVUR = '#e0d1a6', SKLO = '#3c4652', RAM = '#f1ece2';
  const STRECHA = '#9b4a42', LUC = '#a2443c', PLOCHA = '#8f5a52', KOMIN = '#d8d1c6', SOCHA = '#a39a88';
  const E = 18.2, TOP = 24.6;                                           // korunní římsa, plošina střechy

  // ---------- půdorys (z dat, zjednodušený) ----------
  const NW = w(303.78, 1726.52), SW = w(307.08, 1710.72), S1 = w(317.71, 1711.31), B = w(318.37, 1708.26);
  const SE = w(335.81, 1712.05), NE = w(330.78, 1732.08);
  const P = [NW, SW, S1, B, SE, NE];                                    // proti směru hodin
  const Q = [NW, SW, SE, NE];                                           // hlavní hmota pod valbou (jižní klín S1-B-SE má plochou střechu)

  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k], dif = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const un = (v) => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l]; };
  const isect = (p, d, q, e) => { const den = d[0] * e[1] - d[1] * e[0], t = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / den; return add(p, d, t); };
  const seg = (P0, P1) => { const L = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), a = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]); return { L, a, G: S.sub(P0[0], P0[1], a) }; };
  const rimsaU = (A, Bp, h, v, p, col, ext = [0, 0]) => { const { L, G } = seg(A, Bp); K.box(G, -ext[0], L + ext[1], -p, 0.02, h, h + v, col, { top: K.sv(col, 1.04) }); };
  const okna = (G, L, o) => K.okna(G, [0, -0.02], [L, -0.02], { sklo: SKLO, ram: RUZ, ramS: 0.14, pricle: RAM, sviti: 0.3, sirka: 1.15, od: 0.08, ...o });

  // ---------- hmoty ----------
  K.hranol(S, P, D, 0.9, RUZ2, { vicko: false });
  K.hranol(S, P, 0.9, E, ZED, { vicko: false });

  // ---------- uliční fasády ----------
  // společné členění: pásované přízemí, velký řád 1.–2. patro, kladí + průběžné zábradlí, 3. patro s lizénami, korunní římsa
  const fasada = (A, Bp, osy, pil, prizemi) => {
    const { L, G } = seg(A, Bp);
    K.box(G, 0, L, -0.12, 0.02, 0.9, 4.3, RUST);
    K.pasy(G, [0, -0.13], [L, -0.13], 0.9, 4.3, 0.55, K.sv(RUST, 0.88));
    rimsaU(A, Bp, 4.2, 0.35, 0.3, RUZ, [0.1, 0.1]);
    okna(G, L, { pozice: prizemi, pocet: prizemi.length, rady: [[1.5, 3.3]], oblouk: 'pul', ram: null, od: 0.13, pricle: false });
    for (const u of pil) K.box(G, u - 0.45, u + 0.45, -0.3, 0.02, 4.55, 11.7, RUZ);              // kanelované pilastry velkého řádu
    for (const u of pil) K.box(G, u - 0.55, u + 0.55, -0.4, 0.02, 11.2, 11.7, K.sv(RUZ, 1.06));  // hlavice
    for (const u of osy) K.box(G, u - 0.95, u + 0.95, -0.06, 0.02, 4.75, 11.3, K.sv(ZED, 0.97));  // mělké rámy oken
    okna(G, L, { pozice: osy, pocet: osy.length, rady: [[5.1, 7.8]] });
    for (const u of osy) K.box(G, u - 0.7, u + 0.7, -0.08, 0.02, 8.35, 8.95, RUZ2);               // tmavší rám mezi patry
    okna(G, L, { pozice: osy, pocet: osy.length, rady: [[9.4, 11.0]], sirka: 1.05 });
    rimsaU(A, Bp, 11.7, 0.7, 0.45, RUZ, [0.2, 0.2]);                                              // kladí s zubořezem
    K.box(G, -0.2, L + 0.2, -0.35, 0.02, 12.4, 13.45, RUZ2);                                      // prolamované zábradlí
    for (let u = 0.6; u < L - 0.4; u += 1.1) K.box(G, u - 0.3, u + 0.3, -0.37, -0.33, 12.65, 13.15, K.sv(RUZ2, 0.8));
    for (const u of pil) K.box(G, u - 0.3, u + 0.3, -0.12, 0.02, 13.45, 17.2, RUZ);               // lizény 3. patra
    for (const u of osy) {                                                                       // obloukové rámy segmentových oken
      K.box(G, u - 0.95, u + 0.95, -0.1, 0.02, 13.6, 16.1, RUZ);
      K.box(G, u - 0.75, u + 0.75, -0.12, 0.02, 16.1, 16.6, RUZ);
    }
    okna(G, L, { pozice: osy, pocet: osy.length, rady: [[13.9, 15.6]], sirka: 1.3, oblouk: 'seg', ram: null, od: 0.11 });
    rimsaU(A, Bp, 16.9, 0.35, 0.15, RUZ2);
    rimsaU(A, Bp, E - 0.9, 0.9, 0.65, RUZ, [0.6, 0.6]);                                           // korunní římsa se zubořezem
    for (let u = 0.3; u < L; u += 0.6) K.box(G, u - 0.12, u + 0.12, -0.32, 0.02, E - 1.25, E - 0.9, K.sv(RUZ, 1.08));
    return { L, G };
  };

  // sever: nám. Republiky (od nároží NE na západ), 6 os, 7 pilastrů
  const osyS = [3.3, 7.3, 11.5, 15.6, 19.9, 24.2];
  const sev = fasada(NE, NW, osyS, [1.25, 5.3, 9.5, 13.6, 17.9, 22.0, 26.3], [7.3, 15.6, 19.9, 24.2]);
  K.dvere(S, NE, NW, 11.5, 1.5, 3.4, { oblouk: 'pul', barva: '#3d3029', ram: RUZ, ramS: 0.2 });
  for (const u of [11.5]) { K.box(sev.G, u - 1.0, u + 1.0, -0.7, -0.35, 12.4, 13.6, RUZ2); }     // balkonek
  // východ: Bělehradská (od jihu k nároží), 4 osy, vstupní rizalit ve 2. ose
  const osyV = [2.0, 7.1, 13.0, 17.2];
  const vych = fasada(SE, NE, osyV, [0.3, 3.85, 10.35, 15.1, 19.6], [2.0, 13.0, 17.2]);
  {
    const G = vych.G, uc = 7.1;
    K.box(G, 4.0, 10.2, -0.8, 0.02, D, 11.7, ZED);                                                // rizalit
    K.box(G, 4.0, 10.2, -0.92, -0.78, 0.9, 4.3, RUST);
    K.pasy(G, [4.0, -0.93], [10.2, -0.93], 0.9, 4.3, 0.55, K.sv(RUST, 0.88));
    K.okna(G, [4.0, -0.82], [10.2, -0.82], { pozice: [uc - 0.65, uc + 0.65], pocet: 2, sirka: 1.0, rady: [[8.8, 11.0]], sklo: SKLO, ram: RUZ, ramS: 0.12, pricle: RAM, sviti: 0.3 });
    // portál: pásované pilíře, obloukový vchod, římsa se dvěma sedícími plastikami a stříškou
    K.box(G, uc - 1.9, uc + 1.9, -1.35, -0.8, D, 5.6, RUST);
    K.pasy(G, [uc - 1.9, -1.36], [uc + 1.9, -1.36], 0.9, 5.4, 0.5, K.sv(RUST, 0.86));
    K.dvere(G, [uc - 1.9, -1.37], [uc + 1.9, -1.37], 1.9, 1.6, 3.6, { oblouk: 'pul', barva: '#3d3029', ram: RUZ, ramS: 0.25, h0: 0.4 });
    K.box(G, uc - 2.1, uc + 2.1, -1.55, -0.8, 5.6, 6.0, RUZ);
    K.sedlo(G, uc - 1.0, uc + 1.0, -1.5, -0.8, 6.0, 0.9, '#4d5553', { osa: 't', presah: 0.1, stit: RUZ });
    for (const s of [uc - 1.55, uc + 1.55]) K.socha(G, s, -1.2, 6.0, 1.2, SOCHA, { a: -Math.PI / 2 });
    // kanelované polosloupy nad portálem
    for (const u of [4.55, 9.65]) {
      K.valec(G, u, -1.15, 0.45, 4.6, 11.2, 10, RUZ);
      K.box(G, u - 0.6, u + 0.6, -1.75, -0.55, 11.2, 11.7, K.sv(RUZ, 1.06));
      K.box(G, u - 0.6, u + 0.6, -1.75, -0.55, 4.3, 4.6, RUZ2);
    }
    // balkon nad portálem s prolamovaným zábradlím a putti
    K.box(G, 3.8, 10.4, -1.9, 0.02, 11.7, 12.4, RUZ);
    K.box(G, 3.9, 10.3, -1.85, -1.6, 12.4, 13.45, RUZ2);
    for (const u of [4.15, 10.05]) { K.box(G, u - 0.3, u + 0.3, -1.9, -1.3, 12.4, 13.6, RUZ); K.socha(G, u, -1.6, 13.6, 0.9, SOCHA, { a: -Math.PI / 2 }); }
    // balkon v krajní ose u nároží
    K.box(G, 16.0, 18.4, -1.3, 0.02, 11.7, 12.4, RUZ);
    K.box(G, 16.1, 18.3, -1.25, -1.0, 12.4, 13.45, RUZ2);
  }

  // ---------- dvorní strana (J, k divákovi mapy) a štítové zdi ----------
  {
    const { L, G } = seg(SW, S1);
    K.zed(S, SW, S1, 0.9, E, DVUR, 5);
    K.okna(G, [0, -0.02], [L, -0.02], { pocet: 4, okraj: 1.4, sirka: 1.05, rady: [[1.6, 3.4], [5.4, 7.6], [9.4, 11.2], [13.8, 15.6]], sklo: SKLO, ram: null, pricle: RAM, sviti: 0.3 });
    rimsaU(SW, S1, E - 0.5, 0.5, 0.35, RUZ);
    rimsaU(SW, S1, 4.2, 0.25, 0.12, K.sv(DVUR, 1.04));
  }
  {
    const { L, G } = seg(S1, B);
    K.zed(S, S1, B, 0.9, E, DVUR, 5);
    K.okna(G, [0, -0.02], [L, -0.02], { pocet: 1, sirka: 0.9, rady: [[5.4, 7.6], [9.4, 11.2], [13.8, 15.6]], sklo: SKLO, ram: null, pricle: RAM, sviti: 0.3 });
    rimsaU(S1, B, E - 0.5, 0.5, 0.35, RUZ);
  }
  K.deska(S, [S1, B, SE], E - 0.05, PLOCHA, { buf: 'R' });                                       // jižní klín: plochá střecha
  rimsaU(B, SE, E - 0.5, 0.5, 0.2, RUZ);

  // ---------- valbová střecha s plošinou ----------
  const off = (Pp, d) => {
    const n = Pp.length, Lx = Pp.map((p, i) => { const u = un(dif(Pp[(i + 1) % n], p)); return { p: add(p, [-u[1], u[0]], d), u }; });
    return Pp.map((_, i) => { const a = Lx[(i + n - 1) % n], b = Lx[i]; return isect(a.p, a.u, b.p, b.u); });
  };
  const PR = 0.5, KR = 6.0, Qo = off(Q, -PR), Qi = off(Q, KR), hE = E - PR * (TOP - E) / KR;
  const awR = [1, S.P(0, 0, TOP)[1], S.P(0, 0, hE)[1], 0];
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', S, [...Qo[i], hE], [...Qo[j], hE], [...Qi[j], TOP], [...Qi[i], TOP], STRECHA, awR); }
  K.deska(S, Qi, TOP, K.sv(STRECHA, 0.92), { buf: 'R' });
  K.rimsa(S, Qi, TOP - 0.05, 0.15, 0.05, K.sv(STRECHA, 0.8));

  // ---------- východní křivkový štít nad třemi osami, za ním příčná střecha ----------
  {
    const { G } = vych, u0 = 2.5, u1 = 13.3, Lg = u1 - u0, c = Lg / 2;
    const prof = [[0, 0]];
    for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2; prof.push([2.9 - 2.9 * Math.cos(a), 0.8 + 1.7 * Math.sin(a)]); }
    prof.push([3.15, 2.35]);
    for (let i = 0; i <= 10; i++) { const a = Math.PI * (1 - i / 10); prof.push([c + Math.cos(a) * (c - 3.15), 2.35 + 2.75 * Math.sin(a)]); }
    prof.push([Lg - 2.9, 2.5]);
    for (let i = 6; i >= 0; i--) { const a = i / 6 * Math.PI / 2; prof.push([Lg - 2.9 + 2.9 * Math.cos(a), 0.8 + 1.7 * Math.sin(a)]); }
    prof.push([Lg, 0]);
    const pr = prof.filter((q, i) => i === 0 || Math.hypot(q[0] - prof[i - 1][0], q[1] - prof[i - 1][1]) > 1e-3).map(([u, h]) => [u, h + E]);
    const A2 = [u0, 0.0], B2 = [u1, 0.0];
    K.profil(G, A2, B2, pr, 0.6, ZED, { od: -0.3 });
    K.lem(G, A2, B2, pr.slice(1, -1), RUZ, 0.22, 0.85, -0.38);
    K.okna(G, [u0, -0.33], [u1, -0.33], { pozice: [c - 1.15, c, c + 1.15], pocet: 3, sirka: 0.55, rady: [[E + 0.6, E + 2.9]], sklo: SKLO, ram: RUZ, ramS: 0.12, parapet: false, sviti: 0.25 });
    for (const u of [1.4, Lg - 1.4]) K.box(G, u0 + u - 0.8, u0 + u + 0.8, -0.35, 0.02, E + 0.5, E + 1.6, RUZ);   // výplně v bocích štítu
    K.sedlo(G, u0 + 0.3, u1 - 0.3, 0.1, 7.5, E, 4.9, STRECHA, { osa: 't', presah: 0.1, stit: false });
  }
  // ---------- lucerna za štítem: osmiboká, červená, s bání a hrotem ----------
  {
    const [ls, lt] = [10.6, 5.0], G = vych.G, r = 1.45, rot = Math.PI / 8;
    K.jehlan(G, ls, lt, r, r, E + 2.5, E + 5.4, 8, LUC, { buf: 'X', rot });
    K.jehlan(G, ls, lt, r + 0.2, r + 0.2, E + 5.4, E + 5.7, 8, K.sv(LUC, 0.85), { buf: 'X', rot });
    for (let i = 0; i < 8; i += 2) {
      const a = rot + (i + 0.5) / 8 * Math.PI * 2, H = G.sub(ls + Math.cos(a) * r * 0.93, lt + Math.sin(a) * r * 0.93, a + Math.PI / 2);
      K.okna(H, [0.45, 0], [-0.45, 0], { pocet: 1, sirka: 0.5, rady: [[E + 3.4, E + 4.7]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, sviti: 0.2 });
    }
    K.rotace(G, ls, lt, E + 5.7, [[r + 0.15, 0], [r * 0.95, 0.9], [r * 0.6, 1.6], [0.35, 2.0], [0.3, 2.4], [0.05, 2.6]], 8, LUC, { rot });
    K.valec(G, ls, lt, 0.05, E + 8.3, E + 9.6, 4, '#3a3b3e');
  }

  // ---------- severní obloukové štíty se dvěma okénky a vikýř ----------
  {
    const { G } = sev;
    for (const uc of [7.1, 11.4, 15.7]) {
      const u0 = uc - 1.95, u1 = uc + 1.95;
      K.box(G, u0, u1, -0.1, 2.6, E, E + 2.3, ZED);
      K.box(G, u0 - 0.12, u0 + 0.35, -0.2, 0.02, E, E + 2.3, RUZ);
      K.box(G, u1 - 0.35, u1 + 0.12, -0.2, 0.02, E, E + 2.3, RUZ);
      K.okna(G, [u0, -0.12], [u1, -0.12], { pozice: [1.5, 2.4], pocet: 2, sirka: 0.6, rady: [[E + 0.5, E + 2.0]], sklo: SKLO, ram: RUZ, ramS: 0.1, parapet: false, sviti: 0.25 });
      K.stit(G, [u0, -0.1], [u1, -0.1], E + 2.3, 1.4, ZED, 'pul', { tl: 0.4, od: 0, lem: RUZ });
      K.sedlo(G, u0 + 0.1, u1 - 0.1, 0.2, 4.2, E + 2.3, 1.5, STRECHA, { osa: 't', presah: 0.1, stit: false });
    }
    K.vikyr(G, 24.2, 1.6, 0, 1.5, 1.4, E + 0.6, 1.6, ZED, STRECHA, { ram: RUZ });
  }

  // ---------- komíny ----------
  const komin = (x, y, h = TOP + 1.5) => { const [s, t] = w(x, y); K.box(S, s - 0.4, s + 0.4, t - 0.4, t + 0.4, TOP - 1.5, h, KOMIN); K.box(S, s - 0.5, s + 0.5, t - 0.5, t + 0.5, h, h + 0.15, K.sv(KOMIN, 0.85)); };
  komin(322.5, 1724.0); komin(312.0, 1719.0); komin(319.0, 1716.5, TOP + 1.2);
}
