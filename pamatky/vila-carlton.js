// Vila Carlton (Petra Velikého 1014), historizující vila s nárožními věžemi. Modelář: modelar-x.
// Krémová omítka s bosáží v přízemí, bílá okna, břidlicová mansardová střecha s kamennými vikýři, čtyři nárožní rizality:
// na Z nároží vysoká jehlanová věž s vikýři a makovicí, na ostatních nárožích kuželové věžičky; na SSZ vstupní rizalit se
// schodištěm a bání. Suterén + 4 podlaží + mansarda (fotky 01, 04–06, Zorka Sojka, Commons), laser je u vily nepoužitelný
// (plochých 11,7 m), výšky podle počtu podlaží na fotkách.
// Rámec G = K.F pootočený o 0,11 rad (osa domu podle půdorysu): +s = SV, −s = JZZ (k divákovi), +t = SSZ (vstup), −t = JJV.
export default function (M, K) {
  const G = K.F.sub(0, 0, 0.11);
  const ZED = '#e8dab4', DET = '#f2e9d0', BOS = '#d9c9a0', SOKL = '#b9ac8e', BRID = '#4a5058', BRID2 = '#555c65';
  const SKLO = '#3f4b57', RAM = '#f4f1e8', KOV = '#2d2f33', ZLATO = K.C.zlato;
  const S0 = -11.0, S1 = 10.8, T0 = -8.8, T1 = 8.0, E = 18.0;     // jádro a hlavní římsa
  const PR = 0.45, RW = 4.4;                                      // nárožní rizality: výstupek a šířka
  // řady oken [spodek, vršek] nad M.g: suterén, 1.–4. patro
  const RS = [0.5, 1.4], R1 = [2.9, 5.4], R2 = [6.6, 8.9], R3 = [10.4, 12.6], R4 = [14.0, 16.0];
  const RADY = [R1, R2, R3, R4];

  // líc A -> B (vnějšek vpravo): strana '-s' | '+s' | '-t' | '+t', poloha líce x, rozsah c0..c1 v druhé souřadnici
  const lic = (str, x, c0, c1) => (str === '-s' ? [[x, c1], [x, c0]] : str === '+s' ? [[x, c0], [x, c1]] : str === '-t' ? [[c0, x], [c1, x]] : [[c1, x], [c0, x]]);
  const uNa = (str, c0, c1, c) => (str === '-s' || str === '+t' ? c1 - c : c - c0);
  const okno = (AB, u, r, o = {}) => K.okna(G, AB[0], AB[1], { pozice: [u], pocet: 1, sirka: o.w ?? 1.25, rady: [r], oblouk: o.oblouk, sklo: SKLO, ram: DET, ramS: 0.14, pricle: RAM, od: 0.05, parapet: true });
  const balkon = (AB, u, w, h, hl = 0.9) => {
    const [A, B] = AB, ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const H = G.sub(A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L, ang);
    K.box(H, -w / 2, w / 2, -hl, 0, h - 0.3, h, DET);
    for (const k of [-w / 2 + 0.3, w / 2 - 0.3]) K.box(H, k - 0.12, k + 0.12, -hl + 0.15, 0, h - 0.9, h - 0.3, DET);   // konzoly
    K.balustrada(H, [-w / 2 + 0.05, -hl + 0.06], [w / 2 - 0.05, -hl + 0.06], h, 1.0, KOV, { krok: 0.22, sokl: false });
  };

  // ===== 1) hmota: jádro, nárožní a střední rizality =====
  const kus = (s0, s1, t0, t1, h1) => {
    const P = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
    K.hranol(G, P, K.dno, 1.9, SOKL, { vicko: false });
    K.hranol(G, P, 1.9, h1, ZED, { vicko: DET });
    K.rimsa(G, P, 1.9, 0.25, 0.1, DET);
    K.rimsa(G, P, 5.95, 0.3, 0.12, DET);                         // kordon nad přízemím
    K.rimsa(G, P, h1 - 0.75, 0.25, 0.2, DET);
    K.rimsa(G, P, h1 - 0.5, 0.5, 0.5, DET);                      // hlavní římsa s konzolami (jen pás)
    for (const e of K.hrany(G, P)) K.pasy(G, e.A, e.B, 1.9, 5.95, 0.55, BOS);   // bosáž přízemí
    return P;
  };
  kus(S0, S1, T0, T1, E);
  const ROHY = [[S0, T1, -1, 1], [S0, T0, -1, -1], [S1, T0, 1, -1], [S1, T1, 1, 1]];   // Z, J, V, S nároží (znaménka ven)
  const rohS = (c) => (c[2] < 0 ? [c[0] - PR, c[0] - PR + RW] : [c[0] + PR - RW, c[0] + PR]);
  const rohT = (c) => (c[3] < 0 ? [c[1] - PR, c[1] - PR + RW] : [c[1] + PR - RW, c[1] + PR]);
  for (const c of ROHY) { const [a, b] = rohS(c), [d, e] = rohT(c); kus(a, b, d, e, E + 0.7); }
  // střední rizality: JZZ (−s) s balkony, JJV (−t), SSZ (+t) vstupní se schodištěm, SV (+s)
  const RZ = { '-s': [S0 - 0.35, -1.4, 2.8], '-t': [T0 - 0.35, -3.2, 1.6], '+t': [T1 + 1.6, -5.4, -1.6], '+s': [S1 + 0.35, -2.4, 1.8] };
  kus(RZ['-s'][0], S0 + 0.5, RZ['-s'][1], RZ['-s'][2], E);
  kus(RZ['-t'][1], RZ['-t'][2], RZ['-t'][0], T0 + 0.5, E);
  kus(RZ['+t'][1], RZ['+t'][2], T1 - 0.5, RZ['+t'][0], E + 0.7);
  kus(S1 - 0.5, RZ['+s'][0], RZ['+s'][1], RZ['+s'][2], E);

  // ===== 2) okna =====
  // jádro mezi nárožními rizality a středním rizalitem: osy rovnoměrně
  const strany = [['-s', S0, T0 - PR + RW, T1 + PR - RW], ['+s', S1, T0 - PR + RW, T1 + PR - RW], ['-t', T0, S0 - PR + RW, S1 + PR - RW], ['+t', T1, S0 - PR + RW, S1 + PR - RW]];
  for (const [str, x, c0, c1] of strany) {
    const AB = lic(str, x, c0, c1), [, r0, r1] = RZ[str];
    const vid = str === '-s' || str === '-t';
    for (const [a, b] of [[c0, r0], [r1, c1]]) {                 // úseky vlevo a vpravo od středního rizalitu
      const n = Math.max(1, Math.round((b - a) / 2.6)), krok = (b - a) / n;
      for (let i = 0; i < n; i++) {
        const c = a + krok * (i + 0.5), u = uNa(str, c0, c1, c);
        RADY.forEach((r, k) => okno(AB, u, r, { oblouk: k === 0 && vid ? 'seg' : 0 }));
        okno(AB, u, RS, { w: 0.9 });
      }
      if (str === '+t' && a === c0) balkon(AB, uNa(str, c0, c1, (a + b) / 2), b - a - 0.4, R2[0]);   // dlouhý balkon (fotka 06)
    }
  }
  // nárožní rizality: jedna osa na každé vnější straně, v přízemí lodžie s obloukem, balkon ve 2. patře
  for (const c of ROHY) {
    const [sa, sb] = rohS(c), [ta, tb] = rohT(c);
    for (const [str, x, c0, c1] of [[c[2] < 0 ? '-s' : '+s', c[2] < 0 ? sa : sb, ta, tb], [c[3] < 0 ? '-t' : '+t', c[3] < 0 ? ta : tb, sa, sb]]) {
      const AB = lic(str, x, c0, c1), u = (c1 - c0) / 2;
      okno(AB, u, [R1[0], R1[1] + 0.2], { w: 1.6, oblouk: 'pul' });
      okno(AB, u, R2, { w: 1.3 }); okno(AB, u, R3, { w: 1.3 }); okno(AB, u, R4, { w: 1.25 });
      okno(AB, u, RS, { w: 0.9 });
      balkon(AB, u, 2.4, R3[0], 0.75);
      K.pilastry(G, AB[0], AB[1], [0.35, c1 - c0 - 0.35], 0.5, 0.12, 1.9, E + 0.2, DET);   // nárožní lizény
    }
  }
  // střední rizality: sdružená okna, balkony (JZZ fotka 06 vpravo), vstup se schodištěm na SSZ
  for (const str of ['-s', '-t', '+s', '+t']) {
    const [x, c0, c1] = RZ[str], AB = lic(str, x, c0, c1), u = (c1 - c0) / 2;
    for (const r of RADY) K.okna(G, AB[0], AB[1], { pozice: [u - 0.75, u + 0.75], pocet: 2, sirka: 1.15, rady: [r], sklo: SKLO, ram: DET, ramS: 0.13, pricle: RAM, od: 0.05 });
    okno(AB, u, RS, { w: 0.9 });
    if (str !== '+t') { balkon(AB, u, c1 - c0 - 0.5, R3[0], 0.85); balkon(AB, u, c1 - c0 - 1.0, R4[0], 0.7); }
    K.pilastry(G, AB[0], AB[1], [0.3, c1 - c0 - 0.3], 0.45, 0.1, 1.9, E - 0.6, DET);
  }
  // vstup na SSZ: dveře v 1. patře, schodiště s bílým zábradlím podél fasády k Z
  {
    const [x, c0, c1] = RZ['+t'], AB = lic('+t', x, c0, c1);
    K.dvere(G, AB[0], AB[1], (c1 - c0) / 2, 1.5, R1[1], { h0: 2.3, oblouk: 'seg', barva: '#4a3426', ram: DET, ramS: 0.25 });
    const t0 = x, t1 = x + 1.6, s1 = c0 - 0.2, s0 = s1 - 4.6;
    K.box(G, c0 - 0.4, c1 + 0.4, t0, t1, K.dno, 2.3, DET);            // podesta
    K.schody(G, s0, s1, t0, t1, 0, 2.3, 9, DET);
    K.balustrada(G, [s0, t1 - 0.1], [c1 + 0.4, t1 - 0.1], 2.3, 0.9, RAM, { krok: 0.3 });
  }

  // ===== 3) mansardová střecha a vikýře =====
  K.mansarda(G, S0, S1, T0, T1, E, 3.6, 1.4, 2.6, BRID, { presah: 0.35 });
  const vik = (s, t, a, w = 1.4) => {
    const H = G.sub(s, t, a);
    K.box(H, -w / 2 - 0.2, w / 2 + 0.2, -1.6, 0, E, E + 2.6, DET);
    K.okna(H, [w / 2, 0], [-w / 2, 0], { pocet: 1, sirka: w * 0.7, rady: [[E + 0.5, E + 2.0]], oblouk: 'seg', sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false });
    K.stit(H, [w / 2 + 0.2, 0], [-w / 2 - 0.2, 0], E + 2.6, 0.8, DET, 'pul', { tl: 0.3, od: -0.3 });
    K.sedlo(H, -w / 2 - 0.2, w / 2 + 0.2, -1.6, -0.2, E + 2.6, 0.7, BRID, { osa: 't', presah: 0.1, stit: false });
  };
  for (const [str, x, c0, c1] of strany) {
    const [, r0, r1] = RZ[str], a = { '-s': Math.PI / 2, '+s': -Math.PI / 2, '-t': Math.PI, '+t': 0 }[str];
    for (const [p, q] of [[c0, r0], [r1, c1]]) {
      const n = Math.max(1, Math.round((q - p) / 2.6)), krok = (q - p) / n;
      for (let i = 0; i < n; i++) {
        const c = p + krok * (i + 0.5);
        if (str[1] === 's') vik(x + (str === '-s' ? 0.15 : -0.15), c, a); else vik(c, x + (str === '-t' ? 0.15 : -0.15), a);
      }
    }
  }
  // velké vikýře nad středními rizality: JZZ a JJV s okulem a obloučkovou stříškou
  const velkyVik = (s, t, a) => {
    const H = G.sub(s, t, a);
    K.box(H, -1.7, 1.7, -2.0, 0, E, E + 3.2, DET);
    K.okna(H, [1.2, 0], [-1.2, 0], { pozice: [0.6, 1.8], pocet: 2, sirka: 0.9, rady: [[E + 0.5, E + 2.1]], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false });
    K.rotace(H, 0, -1.0, E + 3.2, [[1.8, 0], [1.6, 0.6], [1.1, 1.1], [0.5, 1.35], [0.05, 1.45]], 8, BRID);
    K.koule(H, 0, -1.0, E + 4.6, 0.12, ZLATO);
  };
  velkyVik(S0 + 0.2, (RZ['-s'][1] + RZ['-s'][2]) / 2, Math.PI / 2);
  velkyVik((RZ['-t'][1] + RZ['-t'][2]) / 2, T0 + 0.2, Math.PI);

  // ===== 4) věže =====
  // Z nároží: vysoká čtyřboká jehlanová střecha (spodní strmá část s vikýři, špice, makovice)
  {
    const c = ROHY[0], [sa, sb] = rohS(c), [ta, tb] = rohT(c), cs = (sa + sb) / 2, ct = (ta + tb) / 2, r = RW / 2 * Math.SQRT2;
    K.jehlan(G, cs, ct, r + 0.1, r * 0.62, E + 0.7, E + 4.2, 4, BRID, { rot: Math.PI / 4 });
    K.jehlan(G, cs, ct, r * 0.62, 0.05, E + 4.2, E + 9.6, 4, BRID2, { rot: Math.PI / 4 });
    for (const [ds, dt, a] of [[-RW / 2 + 0.5, 0, Math.PI / 2], [0, RW / 2 - 0.5, 0], [0, -RW / 2 + 0.5, Math.PI], [RW / 2 - 0.5, 0, -Math.PI / 2]]) {
      const H = G.sub(cs + ds, ct + dt, a);
      K.box(H, -0.85, 0.85, -1.6, 0, E + 0.9, E + 3.4, DET);
      K.okna(H, [0.55, 0], [-0.55, 0], { pocet: 1, sirka: 0.8, rady: [[E + 1.3, E + 2.8]], sklo: SKLO, ram: RAM, ramS: 0.08, parapet: false });
      K.stit(H, [0.85, 0], [-0.85, 0], E + 3.4, 0.9, DET, 'vlna', { tl: 0.25, od: -0.25 });
    }
    K.rotace(G, cs, ct, E + 9.5, [[0.25, 0], [0.35, 0.3], [0.12, 0.6], [0.2, 0.8], [0.03, 1.6]], 8, ZLATO, { buf: 'X' });
  }
  // ostatní nároží: osmiboké věžičky s kuželovou střechou
  for (const c of ROHY.slice(1)) {
    const [sa, sb] = rohS(c), [ta, tb] = rohT(c), cs = (sa + sb) / 2 + c[2] * 0.4, ct = (ta + tb) / 2 + c[3] * 0.4;
    K.jehlan(G, cs, ct, 1.7, 1.7, E + 0.7, E + 2.4, 8, BRID, { rot: Math.PI / 8 });
    K.rimsa(G, Array.from({ length: 8 }, (_, i) => [cs + 1.75 * Math.cos(Math.PI / 8 + i * Math.PI / 4), ct + 1.75 * Math.sin(Math.PI / 8 + i * Math.PI / 4)]), E + 2.4, 0.2, 0.15, DET);
    K.jehlan(G, cs, ct, 1.85, 0.05, E + 2.6, E + 7.2, 8, BRID, { rot: Math.PI / 8 });
    K.koule(G, cs, ct, E + 7.1, 0.15, ZLATO);
    K.box(G.sub(cs, ct), -0.04, 0.04, -0.04, 0.04, E + 7.3, E + 8.0, ZLATO);
  }
  // báň nad vstupním rizalitem (SSZ, fotka 06)
  {
    const [x, c0, c1] = RZ['+t'], cs = (c0 + c1) / 2, ct = T1 + 0.6;
    K.jehlan(G, cs, ct, 1.6, 1.6, E + 0.7, E + 2.0, 8, DET, { rot: Math.PI / 8, buf: 'X' });
    K.rotace(G, cs, ct, E + 2.0, [[1.75, 0], [1.75, 0.4], [1.4, 1.2], [0.7, 1.8], [0.3, 2.0], [0.3, 2.3], [0.05, 3.2]], 8, BRID);
    K.koule(G, cs, ct, E + 4.9, 0.14, ZLATO);
    void x;
  }
  // komíny
  for (const [s, t] of [[-4.5, -2.5], [3.5, 2.8], [5.5, -3.0]]) K.box(G.sub(s, t), -0.45, 0.45, -0.35, 0.35, E + 3.6, E + 6.3, '#d8ccb0', { top: '#5b5a57' });
}
