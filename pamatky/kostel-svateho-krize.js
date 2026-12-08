// Kostel Povýšení sv. Kříže, Rybáře (1904–1906), novorománská bazilika. Model podle fotek z Commons (01 od JV, 05 závěr,
// 10 průčelí od jihu), ortofota ČÚZK, laseru DMP 1G a popisu na Wikipedii (neorientovaná bazilika: hlavní loď, užší presbytář,
// úzké boční lodě s pultovými střechami, trojapsidální závěr, sakristie a kaple jako příčná loď, hranolová věž při JZ nároží
// vstupního průčelí s lichoběžníkovými štíty s hodinami a osmibokou jehlancovou střechou).
// Rámec K.F: +s = k severu (závěr), +t = k západu (věž). Vstupní průčelí na jihu (s = −16), mapa se dívá od JZ: průčelí,
// západní strana a věž jsou vidět.
// Výšky: hřeben lodi ~19,5 m (laser 19,1 / 20,8), věž: tělo 23 m, štíty 26,5 m (laser 24,5), špice ~39,5 m (podle fotky 10).
export default function (M, K) {
  const F = K.F, DNO = K.dno;
  const ZED = '#e3cc8f', LEM = '#d2d6cc', SOKL = '#b9ad93', TASKY = '#80443a', TASKY2 = '#8a4b3e', BRID = '#474d55';
  const MED = '#7f8b8f', SKLO = '#3f4a57';
  const zed = (A, B, h0, h1, col) => K.quad('X', F, [...A, h0], [...B, h0], [...B, h1], [...A, h1], col);
  const okna = (A, B, o) => K.okna(F, A, B, { sklo: SKLO, ram: LEM, ramS: 0.15, parapet: false, oblouk: 'pul', sirka: 1.0, ...o });
  // kruhové okno (oculus) na zdi A -> B v místě u, střed ve výšce h
  const oculus = (A, B, u, h, r) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], nr = [d[1], -d[0]];
    const P = (x, z, k) => [A[0] + d[0] * (u + x) + nr[0] * k, A[1] + d[1] * (u + x) + nr[1] * k, h + z];
    for (let i = 0; i < 12; i++) {
      const a0 = i / 12 * Math.PI * 2, a1 = (i + 1) / 12 * Math.PI * 2;
      K.tri('X', F, P(0, 0, 0.06), P(Math.cos(a0) * r, Math.sin(a0) * r, 0.06), P(Math.cos(a1) * r, Math.sin(a1) * r, 0.06), SKLO);
      K.quad('X', F, P(Math.cos(a0) * r, Math.sin(a0) * r, 0.08), P(Math.cos(a1) * r, Math.sin(a1) * r, 0.08), P(Math.cos(a1) * r * 1.25, Math.sin(a1) * r * 1.25, 0.08), P(Math.cos(a0) * r * 1.25, Math.sin(a0) * r * 1.25, 0.08), LEM);
    }
  };
  // obdélníkový blok se soklem a lizénami na nárožích
  const blok = (s0, s1, t0, t1, h, o = {}) => {
    const P = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
    K.hranol(F, P, DNO, 0.8, SOKL, { vicko: false });
    K.hranol(F, P, 0.8, h, ZED, { vicko: o.vicko ?? ZED });
    if (o.rimsa !== false) K.rimsa(F, P, h - 0.45, 0.45, 0.3, LEM);
    for (const [s, t] of P) K.box(F, s - 0.35, s + 0.35, t - 0.35, t + 0.35, 0.8, h - 0.45, LEM);
    return P;
  };
  // pultová střecha přiléhající ke zdi: t0 = strana u zdi lodi (h + v), t1 = vnější okap (h); kam = směr, kam střecha klesá
  const pult = (s0, s1, t0, t1, h, v, kam, col) => {
    const p = 0.35;
    if (kam === '+t') K.quad('R', F, [s0 - p, t1 + p, h], [s0 - p, t0, h + v], [s1 + p, t0, h + v], [s1 + p, t1 + p, h], col);
    else K.quad('R', F, [s1 + p, t1 - p, h], [s1 + p, t0, h + v], [s0 - p, t0, h + v], [s0 - p, t1 - p, h], col);   // t0 u zdi lodi, t1 vně
  };
  // polokruhová apsida: střed (s, t), poloměr r, otevřená k −s (napojení na presbytář), zdi do h, kuželová střecha do h + v
  const apsida = (sc, tc, r, h, v, col, n = 10, smer = 0) => {
    const P = [];
    for (let i = 0; i <= n; i++) { const a = smer - Math.PI / 2 + Math.PI * i / n; P.push([sc + Math.cos(a) * r, tc + Math.sin(a) * r]); }
    for (let i = 0; i < n; i++) { zed(P[i], P[i + 1], DNO, 0.8, SOKL); zed(P[i], P[i + 1], 0.8, h, ZED); }
    const R = P.map(([s, t]) => [sc + (s - sc) * 1.06, tc + (t - tc) * 1.06]);
    for (let i = 0; i < n; i++) {
      K.tri('R', F, [...R[i], h], [...R[i + 1], h], [sc, tc, h + v], col);
      K.quad('X', F, [...P[i], h - 0.4], [...P[i + 1], h - 0.4], [...R[i + 1], h - 0.4], [...R[i], h - 0.4], LEM);
    }
    return P;
  };

  // ===================== hlavní loď =====================
  const tL = 5.4, EL = 13.0, VL = 6.5;
  blok(-16, 4.8, -tL, tL, EL, { vicko: TASKY });
  K.sedlo(F, -16, 4.8, -tL, tL, EL, VL, TASKY, { presah: 0.45, stit: ZED });
  // průčelí: štít s lemem, okna, kruhové okno, kříž
  const A0 = [-16, tL], B0 = [-16, -tL];                       // jižní zeď (vnějšek −s)
  K.stit(F, A0, B0, EL, VL, ZED, 'troj', { tl: 0.4, od: -0.2, lem: LEM });
  okna(A0, B0, { pozice: [4.15, 6.65], pocet: 2, sirka: 1.1, rady: [[7.6, 10.2]] });
  oculus(A0, B0, 5.4, 11.8, 0.75);
  okna(A0, B0, { pozice: [5.4], pocet: 1, sirka: 0.6, rady: [[14.8, 16.2]] });
  K.kriz(F, -16.1, 0, EL + VL, 1.6, '#6f7a7e');
  // kordon nad portikem
  K.box(F, -16.3, -16, -tL, tL, 6.6, 6.85, LEM);
  // okna horní (světlíkové) zdi lodi nad bočními loděmi
  for (const t of [tL, -tL]) {
    const A = t > 0 ? [4.8, t] : [-16, t], B = t > 0 ? [-16, t] : [4.8, t];
    okna(A, B, { rady: [[10.0, 12.2]], pozice: t > 0 ? [11.6, 14.4] : [3.6, 6.4, 9.2], pocet: t > 0 ? 2 : 3, sirka: 1.0 });
  }
  // malé střešní vikýře (větrací) na lodi
  for (const s of [-12, -8, -4, 0]) for (const sg of [1, -1]) K.vikyr(F, s, sg * 3.6, sg > 0 ? 0 : Math.PI, 0.9, 0.8, EL + 2.2, 0.6, BRID, TASKY2, { ram: null });

  // ===================== boční lodě (pultové střechy) =====================
  blok(-16, -5.5, -8.4, -tL, 7.0, { vicko: false });           // východní
  pult(-16, -5.5, -tL, -8.4, 7.0, 2.6, '-t', TASKY2);
  okna([-16, -8.4], [-5.5, -8.4], { rady: [[3.0, 5.3]], pocet: 3, sirka: 0.9, okraj: 1.6 });
  blok(-10.8, -5.5, tL, 8.3, 7.0, { vicko: false });           // západní (mezi věží a příčnou lodí)
  pult(-10.8, -5.5, tL, 8.3, 7.0, 2.6, '+t', TASKY2);
  okna([-5.5, 8.3], [-10.8, 8.3], { rady: [[3.0, 5.3]], pocet: 2, sirka: 0.9, okraj: 1.4 });
  okna([-16, -tL], [-16, -8.4], { rady: [[3.0, 5.3]], pocet: 1, sirka: 0.8 });

  // ===================== příčná loď (sakristie a kaple) =====================
  const ET = 9.2, VT = 5.4;
  for (const sg of [1, -1]) {
    const t0 = sg > 0 ? tL : -10.3, t1 = sg > 0 ? 10.3 : -tL;
    blok(-5.5, 4.8, t0, t1, ET, { vicko: TASKY });
    K.sedlo(F, -5.5, 4.8, sg > 0 ? tL - 0.5 : -10.3, sg > 0 ? 10.3 : -tL + 0.5, ET, VT, TASKY2, { osa: 't', presah: 0.4, valba: sg > 0 ? [0, 0] : [0, 0], stit: ZED });
    const A = sg > 0 ? [4.8, 10.3] : [-5.5, -10.3], B = sg > 0 ? [-5.5, 10.3] : [4.8, -10.3];   // čelo příčné lodi
    K.stit(F, A, B, ET, VT, ZED, 'troj', { tl: 0.35, od: -0.15, lem: LEM });
    oculus(A, B, 5.15, ET + 1.6, 0.8);
    okna(A, B, { pozice: [4.15, 6.15], pocet: 2, sirka: 0.8, rady: [[2.4, 5.2]] });
    okna([-5.5, t1], [-5.5, t0], { rady: [[5.6, 8.0]], pocet: 1, sirka: 0.8 });     // jižní strana ramene
    okna([4.8, t0], [4.8, t1], { rady: [[5.6, 8.0]], pocet: 1, sirka: 0.8 });       // severní strana
  }

  // ===================== presbytář, boční prostory, apsidy =====================
  const tP = 5.0, EP = 12.4;
  blok(4.8, 12.6, -tP, tP, EP, { vicko: TASKY });
  K.sedlo(F, 4.8, 12.6, -tP, tP, EP, 6.0, TASKY, { presah: 0.4, stit: ZED });
  for (const sg of [1, -1]) {
    const t0 = sg > 0 ? tP : -8.3, t1 = sg > 0 ? 8.3 : -tP;
    blok(4.8, 11.9, t0, t1, 6.4, { vicko: false });
    pult(4.8, 11.9, sg > 0 ? tP : -tP, sg > 0 ? 8.3 : -8.3, 6.4, 2.2, sg > 0 ? '+t' : '-t', TASKY2);
    okna(sg > 0 ? [11.9, 8.3] : [4.8, -8.3], sg > 0 ? [4.8, 8.3] : [11.9, -8.3], { rady: [[2.6, 4.8]], pocet: 2, sirka: 0.8 });
    okna(sg > 0 ? [11.9, tP] : [11.9, -8.3], sg > 0 ? [11.9, 8.3] : [11.9, -tP], { rady: [[2.6, 4.8]], pocet: 1, sirka: 0.7 });
    apsida(12.0, sg * 6.4, 1.6, 5.2, 1.6, MED, 6);                // malé boční apsidy
    okna(sg > 0 ? [12.6, tP] : [4.8, -tP], sg > 0 ? [4.8, tP] : [12.6, -tP], { rady: [[9.0, 11.2]], pocet: 2, sirka: 0.9, okraj: 1.4 });
  }
  // hlavní apsida (polokruh na severu), kuželová plechová střecha, obloučkový vlys (lem) a okna
  const AP = apsida(13.4, 0, 4.9, 10.2, 3.6, MED, 12);
  for (let i = 3; i <= 9; i += 2) okna(AP[i - 1], AP[i], { rady: [[5.6, 8.4]], pocet: 1, sirka: 0.8 });

  // ===================== portikus =====================
  blok(-18.5, -16, -3.3, 3.2, 4.6, { vicko: TASKY, rimsa: false });
  K.sedlo(F, -18.5, -15.8, -3.3, 3.2, 4.6, 2.3, TASKY2, { presah: 0.3, stit: ZED });
  K.stit(F, [-18.5, 3.2], [-18.5, -3.3], 4.6, 2.3, ZED, 'troj', { tl: 0.3, od: -0.15, lem: LEM });
  K.dvere(F, [-18.5, 3.2], [-18.5, -3.3], 3.25, 2.2, 3.5, { oblouk: 'pul', barva: '#3b2c22', ram: '#c9b58f', ramS: 0.4 });
  K.schody(F, -20.2, -18.5, -2.6, 2.5, K.vyskaF(F, -20.2, 0), 0.0, 3, '#a9a295');

  // ===================== věž při JZ nároží =====================
  const v0 = -16, v1 = -10.8, w0 = 5.6, w1 = 10.3, sc = (v0 + v1) / 2, tc = (w0 + w1) / 2, EV = 23.0;
  const VP = blok(v0, v1, w0, w1, EV, { vicko: BRID, rimsa: false });
  K.rimsa(F, VP, 15.0, 0.3, 0.2, LEM);
  K.rimsa(F, VP, EV - 0.5, 0.5, 0.35, LEM);
  const strany = [[[v0, w1], [v0, w0]], [[v1, w0], [v1, w1]], [[v0, w0], [v1, w0]], [[v1, w1], [v0, w1]]];   // J, S, V, Z
  for (const [A, B] of strany) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    okna(A, B, { pozice: [L / 2 - 0.55, L / 2 + 0.55], pocet: 2, sirka: 0.7, rady: [[17.6, 20.6]], sklo: '#2c3138' });   // zvukové okna
    okna(A, B, { pozice: [L / 2], pocet: 1, sirka: 0.5, rady: [[10.5, 12.3]] });
    // lichoběžníkový štít s hodinami
    K.profil(F, A, B, [[0, EV], [L, EV], [L - 1.0, EV + 3.5], [1.0, EV + 3.5]], 0.35, ZED, { od: -0.15 });
    K.lem(F, A, B, [[0, EV], [1.0, EV + 3.5], [L - 1.0, EV + 3.5], [L, EV]], LEM, 0.18, 0.55, -0.2);
    K.hodiny(F, A, B, L / 2, EV + 1.6, 0.75, { od: 0.22 });
  }
  // stanová střecha za štíty, osmiboká jehlancová špice, nárožní fiály, kříž
  K.jehlan(F, sc, tc, Math.hypot(v1 - v0, w1 - w0) / 2, 2.0, EV, EV + 4.2, 4, BRID);
  K.jehlan(F, sc, tc, 2.0, 0.05, EV + 4.2, 39.5, 8, BRID, { rot: Math.PI / 8 });
  for (const [s, t] of VP) K.jehlan(F, s + (sc - s) * 0.12, t + (tc - t) * 0.12, 0.3, 0.02, EV, EV + 2.4, 4, BRID);
  K.koule(F, sc, tc, 39.4, 0.25, '#9aa39d');
  K.kriz(F, sc, tc, 39.9, 2.2, '#9aa39d');
}
