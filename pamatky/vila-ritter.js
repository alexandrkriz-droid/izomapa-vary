// Vila Ritter (Krále Jiřího 991), August Exter, historismus (novogotika, „hrádek“). Modelář: modelar-u.
// Žlutá omítka, světle šedé kamenné šambrány, šedé okenice, strmé oranžovočervené taškové střechy, stupňovité štíty
// (průčelí k ulici a příčný štít na zahradní fasádě), nárožní věžičky s kuželovými střechami a koulí, na zahradní straně
// u zadního nároží válcová věž. Průčelí k ulici: arkádové lodžie ve dvou patrech, dřevěné balkony, terasa s cimbuřím.
// Podle fotek z Commons (07/06/10 průčelí, 04/08 zahradní fasáda, 02 pohlednice 1902), ortofota a laseru (medián 18,3 m,
// p90 21,4 m, max 23,5 m). Rámec K.F: −s = VSV (průčelí k ulici), +s = ZJZ (zadní strana ke svahu, k divákovi),
// +t = JJV (zahradní fasáda, k divákovi), −t = SSZ.
export default function (M, K) {
  const F = K.F;
  const ZED = '#e6d3a0', ZED2 = '#dcc690', KAMEN = '#c8c1ae', SOKL = '#9d9584', TASKY = '#ae5636', TASKY2 = '#9c4c31';
  const OKENICE = '#8b9298', SKLO = '#4a4440', SKLO2 = '#3a3633', RAM = '#7c3328', DREVO = '#2f2a27', TMAVA = '#3a3633';
  const E = 15.0, HR = 22.0;                                      // okap, hřeben hlavní střechy
  const R = [[1.2, 3.0], [4.6, 6.6], [8.1, 10.1], [11.6, 13.6]];  // okna po patrech
  const S0 = -10.45, S1 = 8.3, T0 = -5.83, T1 = 8.2;              // hlavní hmota

  const P = K.pudorys(0, F, 0.2);

  // ===== 1) zdi, sokl, římsy =====
  K.hranol(F, P, K.dno, 0.8, SOKL, { vicko: false });
  K.hranol(F, P, 0.8, E, ZED, { vicko: false });
  K.rimsa(F, P, 3.8, 0.22, 0.1, KAMEN);
  K.rimsa(F, P, E - 0.45, 0.45, 0.45, KAMEN);

  // okno s okenicemi (zeď A -> B, vnějšek vpravo, u od A)
  const okno = (A, B, u, rada, o = {}) => {
    const w = o.w ?? 1.1;
    if (o.okenice !== false) K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: w * 2 + 0.15, rady: [rada], sklo: OKENICE, ram: null, parapet: false, sviti: 0, od: 0.02 });
    K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [rada], sklo: o.sklo || SKLO, ram: KAMEN, ramS: 0.14, pricle: RAM, parapet: true, od: 0.05, oblouk: o.oblouk });
  };
  // zábradlí (kamenné, s kružbou = plné s linkou) na zdi A -> B
  const zabradli = (A, B, u, w, h, hl, col = KAMEN, plne = true) => {
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const G = F.sub(A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L, ang);
    K.box(G, -w / 2, w / 2, -hl, 0, h - 0.3, h, KAMEN);
    if (plne) { K.box(G, -w / 2, w / 2, -hl, -hl + 0.15, h, h + 0.95, col); K.box(G, -w / 2, w / 2, -hl - 0.02, -hl + 0.17, h + 0.35, h + 0.45, K.sv(col, 0.85)); }
    else K.balustrada(G, [-w / 2, -hl + 0.08], [w / 2, -hl + 0.08], h, 0.95, col, { krok: 0.3 });
  };

  // ===== 2) zahradní fasáda JJV (+t, k divákovi) =====
  const ZA = [S1, T1], ZB = [S0, 7.88], uZ = (s) => S1 - s;
  {
    for (const s of [5.7, 3.9, 1.9, -5.4, -7.9]) {
      okno(ZA, ZB, uZ(s), R[0]); okno(ZA, ZB, uZ(s), R[1], { oblouk: 'seg' }); okno(ZA, ZB, uZ(s), R[2]); okno(ZA, ZB, uZ(s), R[3]);
    }
    zabradli(ZA, ZB, uZ(2.9), 4.6, R[2][0] - 0.1, 0.7);              // balkon pod stupňovitým štítem
    zabradli(ZA, ZB, uZ(-6.65), 4.2, R[3][0] - 0.1, 0.7);
    // rizalit uprostřed (2 osy) se sedlovou stříškou a štítkem
    const ra = -3.7, rb = 0.0, rt = T1 + 0.55, rh = E - 1.6;
    K.box(F, ra, rb, T1 - 0.2, rt, K.dno, 0.8, SOKL);
    K.box(F, ra, rb, T1 - 0.2, rt, 0.8, rh, ZED);
    const RA = [rb, rt], RB = [ra, rt];
    for (const u of [0.95, 2.75]) for (const [i, r] of R.entries()) okno(RA, RB, u, r, { oblouk: i === 1 ? 'pul' : 0, w: 1.0 });
    K.dvere(F, RA, RB, 1.85, 1.3, 2.9, { h0: 0.4, oblouk: 'lom', barva: '#4a2f26', ram: KAMEN, ramS: 0.25 });
    K.rimsa(F, [[ra, T1 - 0.2], [rb, T1 - 0.2], [rb, rt], [ra, rt]], rh - 0.3, 0.3, 0.2, KAMEN);
    K.sedlo(F, ra, rb, T1 - 1.5, rt, rh, 1.7, TASKY, { osa: 't', presah: 0.25, valba: [0, 0], stit: ZED });
    K.vikyr(F, 6.4, T1 - 0.7, 0, 1.6, 1.4, E - 0.3, 1.8, ZED, TASKY2, { ram: KAMEN });
    K.vikyr(F, -7.9, T1 - 0.7, 0, 1.6, 1.4, E - 0.3, 1.8, ZED, TASKY2, { ram: KAMEN });
  }

  // ===== 3) průčelí k ulici VSV (−s): arkádové lodžie, dřevěné balkony, terasa s cimbuřím =====
  const PA = [S0, 7.88], PB = [S0, T0], uP = (t) => 7.88 - t;
  {
    const osy = [5.2, 1.0, -3.2];
    for (const t of osy) {
      okno(PA, PB, uP(t), R[0]);
      for (const [i, r] of [[1, R[1]], [2, R[2]]]) {
        // lodžie: tmavší rám oblouku, okno vzadu, kamenné zábradlí
        K.okna(F, PA, PB, { pozice: [uP(t)], pocet: 1, sirka: 3.6, rady: [[r[0] - 1.0, r[1] + 0.2]], oblouk: 'seg', sklo: '#bfa46c', ram: KAMEN, ramS: 0.22, parapet: false, sviti: 0, od: 0.03 });
        okno(PA, PB, uP(t), r, { w: 1.0, okenice: i === 1 });
        zabradli(PA, PB, uP(t), 3.4, r[0] - 1.0, 0.35);
      }
      okno(PA, PB, uP(t), R[3], { w: 1.0, okenice: t !== 1.0 });
      // dřevěné balkony v posledním patře
      const ang = Math.atan2(PB[1] - PA[1], PB[0] - PA[0]), G = F.sub(S0, t, ang);
      K.box(G, -1.9, 1.9, -0.9, 0, R[3][0] - 0.35, R[3][0] - 0.1, KAMEN);
      K.box(G, -1.9, 1.9, -0.9, -0.82, R[3][0] - 0.1, R[3][0] + 0.9, DREVO);
    }
    K.dvere(F, PA, PB, uP(1.0), 1.4, 2.7, { h0: 0, oblouk: 'pul', barva: '#3b2a22', ram: KAMEN, ramS: 0.25 });
    // terasa s cimbuřím a taškovými stříškami před průčelím
    const tz = S0 - 1.6;
    K.box(F, tz, S0, -1.5, 7.88, K.dno, 2.6, ZED, { top: '#cdbf9e' });
    for (let t = -1.2; t < 7.6; t += 0.95) K.box(F, tz - 0.05, tz + 0.45, t, t + 0.5, 2.6, 3.0, TASKY);
  }

  // ===== 4) ostatní strany (zadní ZJZ s arkýřem, SSZ se schodišťovým rizalitem) =====
  for (const e of K.hrany(F, P)) {
    if (e.L < 1.5) continue;
    if (e.n[1] > 0.8 || e.n[0] < -0.8) continue;                    // zahradní a uliční fasáda jsou výše
    const vid = e.divak > -0.3;
    const z = { rozestup: 2.9, sirka: 1.05, okraj: 0.9, sklo: SKLO, ram: KAMEN, ramS: 0.12, pricle: vid ? RAM : false, parapet: vid };
    if (e.L < 3.4) { delete z.rozestup; z.pocet = 1; z.okraj = 0.3; z.sirka = Math.min(1.0, e.L * 0.45); }
    if (vid && e.L >= 3.4) K.okna(F, e.A, e.B, { ...z, sirka: 2.3, sklo: OKENICE, ram: null, parapet: false, pricle: false, sviti: 0, od: 0.02, rady: R });
    K.okna(F, e.A, e.B, { ...z, rady: [R[0], R[2], R[3]], od: 0.05 });
    K.okna(F, e.A, e.B, { ...z, rady: [R[1]], oblouk: 'seg', od: 0.05 });
  }

  // ===== 5) střechy =====
  // hlavní: hřeben podél s, stupňovitý štít k ulici, valba vzadu
  K.sedlo(F, S0, S1, T0, T1, E, HR - E, TASKY, { valba: [0, 5.5], presah: 0.45, stit: false });
  K.stit(F, PA, PB, E - 0.2, HR - E + 1.2, ZED, 'stupne', { n: 4, tl: 0.6, od: -0.3, lem: TASKY2 });
  K.okna(F, PA, PB, { pozice: [uP(1.4)], pocet: 1, sirka: 1.0, rady: [[E + 2.0, E + 3.4]], oblouk: 'lom', sklo: SKLO2, ram: KAMEN, ramS: 0.12, parapet: false, od: 0.35 });
  K.okna(F, PA, PB, { pozice: [uP(2.1), uP(0.7)], pocet: 2, sirka: 0.55, rady: [[E - 1.6, E - 0.6]], oblouk: 'lom', sklo: SKLO2, ram: KAMEN, ramS: 0.08, parapet: false, od: 0.05 });
  // příčné křídlo se stupňovitým štítem na zahradní fasádě
  {
    const a = 1.1, b = 6.9;
    K.sedlo(F, a, b, 1.5, T1, E, HR - E - 0.4, TASKY, { osa: 't', presah: 0.4, valba: [0, 0], stit: false });
    K.stit(F, [b, T1], [a, T1], E - 0.2, HR - E + 0.6, ZED, 'stupne', { n: 3, tl: 0.6, od: -0.3, lem: TASKY2 });
    K.okna(F, [b, T1], [a, T1], { pozice: [2.3, 3.5], pocet: 2, sirka: 0.7, rady: [[E + 1.2, E + 2.6]], oblouk: 'lom', sklo: SKLO2, ram: KAMEN, ramS: 0.1, parapet: false, od: 0.35 });
  }
  // schodišťový rizalit na SSZ: příčná sedlová střecha
  K.sedlo(F, -3.85, 4.6, -8.2, -3.0, E, 3.6, TASKY2, { osa: 't', presah: 0.4, valba: [1.8, 0], stit: false });
  // arkýř vzadu (ZJZ): vlastní valbová stříška
  K.jehlan(F, 9.3, 1.6, 2.6, 0.01, E - 0.1, E + 2.6, 6, TASKY2, { rot: 0 });

  // ===== 6) věže =====
  const kruh = (s, t, r, n, rot = 0) => Array.from({ length: n }, (_, i) => [s + Math.cos(rot + i / n * Math.PI * 2) * r, t + Math.sin(rot + i / n * Math.PI * 2) * r]);
  const spice = (s, t, h) => { K.koule(F, s, t, h, 0.28, TMAVA); K.box(F.sub(s, t), -0.03, 0.03, -0.03, 0.03, h + 0.5, h + 1.6, TMAVA); };
  // nárožní věžičky průčelí (vysazené na krakorcích od 3. patra)
  for (const [s, t] of [[S0 + 0.9, 7.0], [S0 + 0.9, T0 + 0.9]]) {
    const r = 1.75, h0 = R[3][0] - 1.6, h1 = E + 2.6, O = kruh(s, t, r, 8, Math.PI / 8);
    K.jehlan(F, s, t, 0.5, r, h0 - 1.4, h0, 8, KAMEN, { buf: 'X', rot: Math.PI / 8 });
    K.hranol(F, O, h0, h1, ZED, { vicko: false });
    K.rimsa(F, O, h1 - 0.35, 0.35, 0.25, KAMEN);
    K.hrany(F, O).forEach((e, i) => { if (i % 2 === 0) K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.5, okraj: 0.1, rady: [[E - 0.4, E + 1.3]], oblouk: 'lom', sklo: SKLO2, ram: KAMEN, ramS: 0.07, parapet: false }); });
    K.jehlan(F, s, t, r + 0.4, 0.01, h1, h1 + 5.2, 8, TASKY, { rot: Math.PI / 8 });
    spice(s, t, h1 + 5.1);
  }
  // válcová věž u zadního nároží zahradní fasády (od země)
  {
    const s = 8.1, t = 7.0, r = 2.05, h1 = E + 3.2, O = kruh(s, t, r, 12);
    K.hranol(F, O, K.dno, 0.8, SOKL, { vicko: false });
    K.hranol(F, O, 0.8, h1, ZED, { vicko: false });
    K.rimsa(F, O, 3.8, 0.22, 0.1, KAMEN);
    K.rimsa(F, O, h1 - 0.4, 0.4, 0.3, KAMEN);
    K.hrany(F, O).forEach((e, i) => {
      if (e.n[0] * 1 + e.n[1] * 0 < -0.3 && e.n[1] < 0.3) return;    // do domu
      if (i % 3 === 0) for (const r_ of R) K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.75, okraj: 0.1, rady: [r_], sklo: SKLO, ram: KAMEN, ramS: 0.08, parapet: false });
      if (i % 2 === 0) K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.55, okraj: 0.1, rady: [[E + 0.6, E + 2.2]], oblouk: 'lom', sklo: SKLO2, ram: KAMEN, ramS: 0.06, parapet: false });
    });
    K.jehlan(F, s, t, r + 0.45, 0.01, h1, h1 + 5.8, 12, TASKY, { rot: 0 });
    spice(s, t, h1 + 5.7);
  }

  // ===== 7) komíny =====
  K.box(F.sub(S0 + 2.2, -3.0), -0.7, 0.7, -0.55, 0.55, HR - 2.5, HR + 1.6, ZED2, { top: KAMEN });
  K.box(F.sub(S0 + 2.2, -3.0), -0.8, 0.8, -0.65, 0.65, HR + 1.3, HR + 1.6, KAMEN, { top: '#4a4440' });
  for (const [s, t] of [[-1.5, -2.5], [5.0, 4.0], [3.0, -3.5]]) K.box(F.sub(s, t), -0.4, 0.4, -0.4, 0.4, HR - 2.4, HR + 0.9, ZED2, { top: '#4a4440' });
}
