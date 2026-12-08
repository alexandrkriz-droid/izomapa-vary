// Myslivna (Jägerhaus), Sovova stezka 470 – výletní kavárna a penzion v lesích nad Varami (kolem 1898), alpský / „švýcarský“
// historismus. Modelář: modelar-f. Podle fotek z Commons (01, 02, 03, 04 Zorka Sojka; pohlednice 06 1899, 09 a 10 1905),
// ortofota ČÚZK a laseru DMP 1G (hlavní hmota hřeben ~20,7 m, max 22,4 m; přízemní křídlo ~8,8 m nad mediánem terénu).
// Hmoty: čtyřpodlažní hlavní blok (tři bílá omítaná podlaží se šambránami a balkony, nejvyšší podlaží a štíty s červenohnědým
// hrázděním a kosočtvercovou mříží), strmá střecha z patinované mědi s vikýři, velký hrázděný štít na východ a příčný štít
// na sever, nárožní věž na SV s hrázděným patrem, zvonovitou bání, lucernou a cibulkou, malá lucernová vížka na západním
// konci hřebene, cihlové komíny. Před jižní stranou přízemní křídlo (cihla, velká okna, šedá valbová střecha se dvěma
// hrázděnými vikýřovými štítky). Svah klesá k severu (silnice), na severu je vidět vyšší sokl.
// Rámec K.F: s ≈ východ, t ≈ sever (úhel 1,5°). Mapa vidí jižní (−t) a západní (−s) stranu.
export default function (M, K) {
  const F = K.F, DNO = K.dno;
  const ZED = '#e4e1d8', RAM = '#cfc9ba', SOKL = '#8f887c', TRAM = '#86392e', TRAM2 = '#6f2f27', MED = '#77a094', MED2 = '#6a9387';
  const BAN = '#4d6a5f', SKLO = '#3b4450', SKLO2 = '#2f3640', CIHLA = '#9a6450', STR2 = '#5c6166', ZABR = '#3a3c3f', CERV = '#a1563a';
  const dx = M.data.ram.x - M.ram.x, dy = M.data.ram.y - M.ram.y;
  const W = (x, y) => F.st(x - dx, y - dy);                        // souřadnice z myslivna.json -> s, t

  const E = 11.6, HR = 20.7;                                       // okap dlouhých stran a hřeben hlavní hmoty
  const R = [[1.3, 3.3], [4.8, 6.9], [8.2, 10.2]];                  // okna omítaných podlaží
  const RT = [12.2, 14.0];                                          // okna hrázděného patra věže
  const HT0 = 11.5;                                                 // začátek hrázděného podlaží

  // ---------- pomocné: pásek na zdi A -> B (u0..u1 dole, u2..u3 nahoře), odsazený ven ----------
  const naZdi = (A, B) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    return { L, d, P: (u, h, k = 0.06) => [A[0] + d[0] * u + n[0] * k, A[1] + d[1] * u + n[1] * k, h] };
  };
  const pas = (Z, u0, h0, u1, h1, u2, h2, u3, h3, col) => K.quad('X', F, Z.P(u0, h0), Z.P(u1, h1), Z.P(u2, h2), Z.P(u3, h3), col);
  const vod = (Z, u0, u1, h, w, col = TRAM) => pas(Z, u0, h - w / 2, u1, h - w / 2, u1, h + w / 2, u0, h + w / 2, col);
  const svis = (Z, u, h0, h1, w, col = TRAM) => pas(Z, u - w / 2, h0, u + w / 2, h0, u + w / 2, h1, u - w / 2, h1, col);
  const mriz = (Z, u0, u1, h0, h1, col = TRAM) => {                 // kosočtvercová mříž v pásu (dva šikmé pásky v každém poli)
    const k = h1 - h0, n = Math.max(1, Math.round((u1 - u0) / k)), sw = (u1 - u0) / n, w = 0.11;
    for (let i = 0; i < n; i++) {
      const a = u0 + i * sw, b = a + sw;
      pas(Z, a, h0, a + w * 1.6, h0, b, h1, b - w * 1.6, h1, col);
      pas(Z, b - w * 1.6, h0, b, h0, a + w * 1.6, h1, a, h1, col);
    }
  };
  // hrázděné podlaží na zdi A -> B: trámy, sloupky mezi okny, mříž v parapetu, okna s červeným rámem
  const hrazdeni = (A, B, o = {}) => {
    const Z = naZdi(A, B); if (Z.L < 1.2) return;
    const h0 = o.h0 ?? HT0, h1 = o.h1 ?? E;
    vod(Z, 0, Z.L, h0 + 0.12, 0.26); vod(Z, 0, Z.L, RT[0] - 0.08, 0.16); vod(Z, 0, Z.L, h1 - 0.15, 0.3);
    const n = Z.L < 3 ? 1 : Math.max(1, Math.round(Z.L / 2.6)), sp = Z.L / n;
    for (let i = 0; i <= n; i++) svis(Z, Math.min(Z.L - 0.1, Math.max(0.1, i * sp)), h0, h1, 0.2);
    for (let i = 0; i < n; i++) {
      mriz(Z, i * sp + 0.12, (i + 1) * sp - 0.12, h0 + 0.25, RT[0] - 0.16);
      if (o.okna !== false && sp > 1.6) K.okna(F, A, B, { pozice: [(i + 0.5) * sp], pocet: 1, sirka: Math.min(1.25, sp * 0.5), rady: [RT], sklo: SKLO, ram: TRAM, ramS: 0.12, parapet: false, od: 0.07, pricle: ZED });
    }
  };
  // štít nad zdí A -> B (trojúhelník od h, výška v): bílá výplň, hrázdění ve dvou patrech, mříž a okna
  const stitHraz = (A, B, h, v) => {
    const Z = naZdi(A, B), L = Z.L, top = (u) => h + v * (1 - Math.abs(u - L / 2) / (L / 2)), sir = (z) => L / 2 * (1 - (z - h) / v);
    K.profil(F, A, B, [[0, h], [L / 2, h + v], [L, h]], 0.12, ZED, { od: -0.06 });
    K.lem(F, A, B, [[-0.4, h - 0.3], [L / 2, h + v + 0.05], [L + 0.4, h - 0.3]], TRAM2, 0.32, 0.35, -0.02);   // vyřezávaná čelní prkna
    const pater = [[h + 0.1, h + 2.6], [h + 2.9, h + 5.0], [h + 5.3, h + 6.9]];
    pater.forEach(([z0, z1], i) => {
      if (z1 > h + v - 0.6) return;
      const hw = sir(z1) - 0.2, u0 = L / 2 - hw, u1 = L / 2 + hw;
      vod(Z, L / 2 - sir(z0) + 0.15, L / 2 + sir(z0) - 0.15, z0 + 0.1, 0.24);
      mriz(Z, u0 + 0.1, u1 - 0.1, z0 + 0.25, z0 + 0.95);
      vod(Z, u0, u1, z0 + 1.0, 0.14);
      const n = Math.max(1, Math.floor((u1 - u0) / 2.4)), sp = (u1 - u0) / n;
      for (let k = 0; k <= n; k++) svis(Z, u0 + k * sp, z0 + 0.1, z1, 0.18);
      const poz = []; for (let k = 0; k < n; k++) poz.push(u0 + (k + 0.5) * sp);
      K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: Math.min(1.15, sp * 0.5), rady: [[z0 + 1.15, z1 - 0.25]], sklo: SKLO, ram: TRAM, ramS: 0.12, parapet: false, od: 0.1, pricle: ZED });
    });
    for (const k of [0.04, 0.96]) svis(Z, L * k, h, top(L * k) - 0.2, 0.22);
  };
  const balkon = (A, B, u, w, h, hl = 0.9) => {                     // balkon s tmavým kovovým zábradlím na krakorcích
    const Z = naZdi(A, B), a = Math.atan2(Z.d[1], Z.d[0]), G = F.sub(A[0] + Z.d[0] * u, A[1] + Z.d[1] * u, a);
    K.box(G, -w / 2, w / 2, -hl, 0, h - 0.22, h, RAM);
    for (const q of [-w / 2 + 0.3, w / 2 - 0.3]) K.box(G, q - 0.15, q + 0.15, -hl * 0.8, 0, h - 0.75, h - 0.22, RAM);
    K.box(G, -w / 2, w / 2, -hl, -hl + 0.05, h + 0.75, h + 0.9, ZABR); for (let q = -w / 2 + 0.1; q < w / 2; q += 0.3) K.box(G, q, q + 0.04, -hl, -hl + 0.04, h, h + 0.75, ZABR);
    for (const q of [-w / 2, w / 2 - 0.06]) K.box(G, q, q + 0.06, -hl, 0, h, h + 1.0, ZABR);
  };

  // ================= hlavní blok =================
  const PH = [W(905.0, 834.5), W(922.5, 834.0), W(929.25, 834.0), W(929.25, 836.4), W(931.35, 836.45), W(931.32, 845.7),
    W(928.65, 845.66), W(928.6, 848.05), W(914.66, 847.7), W(904.77, 846.78)];
  K.hranol(F, PH, DNO, 0.7, SOKL, { vicko: false });
  K.hranol(F, PH, 0.7, E, ZED, { vicko: false });
  K.rimsa(F, PH, 0.55, 0.2, 0.08, RAM);
  K.rimsa(F, PH, 4.05, 0.25, 0.1, RAM);
  K.rimsa(F, PH, 7.5, 0.2, 0.08, RAM);
  K.rimsa(F, PH, E - 0.55, 0.55, 0.3, TRAM);                        // červenohnědý podstřešní pás s krakorci
  const S0 = W(904.9, 841)[0], S1 = W(931.35, 841)[0], T0 = W(918, 834.2)[1], T1 = W(918, 847.6)[1];

  for (const e of K.hrany(F, PH)) {
    if (e.L < 1.5) continue;
    const jih = e.n[1] < -0.8, vych = e.n[0] > 0.8;
    const n = e.L < 3.2 ? 1 : Math.max(1, Math.round(e.L / 2.75));
    const z = { pocet: n, sirka: e.L < 3.2 ? Math.min(1.1, e.L * 0.4) : 1.2, okraj: e.L < 3.2 ? e.L / 2 - 0.6 : 1.1, sklo: SKLO, ram: RAM, ramS: 0.15, pricle: RAM, parapet: true };
    K.okna(F, e.A, e.B, { ...z, rady: [R[0]], oblouk: (jih || vych) && e.L > 5 ? 'pul' : 0 });
    K.okna(F, e.A, e.B, { ...z, rady: [R[1], R[2]] });
    if ((jih || vych) && e.L > 5) {                                 // balkony v 1. patře na jižní a východní straně
      balkon(e.A, e.B, e.L * 0.5, Math.min(4.5, e.L * 0.45), R[1][0] - 0.05);
      if (e.L > 8) balkon(e.A, e.B, e.L * 0.5, 2.6, R[2][0] - 0.05, 0.6);
    }
  }

  // střecha: hřeben podél s, na západě valba, na východě hrázděný štít; strmé plochy z patinované mědi
  K.sedlo(F, S0, S1, T0, T1, E, HR - E, MED, { valba: [5.5, 0], presah: 0.7, stit: ZED });
  stitHraz([S1, T0], [S1, T1], E, HR - E);
  // příčné štíty: na sever (u věže) a na jih (východní část nad terasou)
  K.sedlo(F, 2.6, 10.6, 5.5, T1 + 0.3, E, HR - E - 0.7, MED2, { osa: 't', presah: 0.6, stit: ZED });
  stitHraz([10.6, T1 + 0.3], [2.6, T1 + 0.3], E, HR - E - 0.7);
  K.hranol(F, [[2.6, T1 - 0.05], [10.6, T1 - 0.05], [10.6, T1 + 0.3], [2.6, T1 + 0.3]], DNO, E, ZED, { vicko: false });
  K.sedlo(F, 6.4, 13.0, T0 - 0.3, 5.0, E, 7.6, MED2, { osa: 't', presah: 0.6, stit: ZED });
  stitHraz([6.4, T0 - 0.3], [13.0, T0 - 0.3], E, 7.6);
  K.hranol(F, [[6.4, T0 - 0.3], [13.0, T0 - 0.3], [13.0, T0 + 0.05], [6.4, T0 + 0.05]], DNO, E, ZED, { vicko: false });
  // vikýře se štítky (jih nad křídlem, sever, západ na valbě)
  const vik = (s, t, a) => K.vikyr(F, s, t, a, 1.9, 2.4, E + 0.5, 2.1, ZED, MED2, { ram: TRAM });
  for (const s of [-5.6, -1.6, 2.4]) vik(s, T0 + 0.75, Math.PI);
  for (const s of [-6.4, -2.4]) vik(s, T1 - 0.75, 0);
  vik(S0 + 0.75, (T0 + T1) / 2, -Math.PI / 2);
  // hřebenové lišty
  K.box(F, S0 + 5.5, S1 + 0.6, (T0 + T1) / 2 - 0.1, (T0 + T1) / 2 + 0.1, HR - 0.05, HR + 0.12, MED2);
  // lucernová vížka na západním konci hřebene
  {
    const s = S0 + 6.0, t = (T0 + T1) / 2;
    K.box(F.sub(s, t), -0.75, 0.75, -0.75, 0.75, HR - 1.5, HR + 1.6, ZED);
    for (const [a, b] of [[[0.76, -0.4], [0.76, 0.4]], [[-0.76, 0.4], [-0.76, -0.4]], [[0.4, 0.76], [-0.4, 0.76]], [[-0.4, -0.76], [0.4, -0.76]]])
      K.okna(F.sub(s, t), a, b, { pocet: 1, sirka: 0.55, rady: [[HR + 0.1, HR + 1.2]], oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false });
    K.jehlan(F, s, t, 1.25, 0.15, HR + 1.6, HR + 2.6, 8, MED2, { rot: Math.PI / 8 });
    K.rotace(F, s, t, HR + 2.6, [[0.15, 0], [0.42, 0.3], [0.38, 0.6], [0.08, 1.0]], 8, CERV, { buf: 'X' });
    K.box(F.sub(s, t), -0.03, 0.03, -0.03, 0.03, HR + 3.6, HR + 4.6, ZABR);
  }
  // komíny (cihlové, s římsičkou)
  for (const [s, t, hh] of [[9.0, 8.4, HR + 1.6], [-2.0, 3.6, HR + 0.6]]) {
    K.box(F.sub(s, t), -0.55, 0.55, -0.45, 0.45, HR - 3, hh, '#8b5a4a', { top: '#3c3433' });
    K.box(F.sub(s, t), -0.65, 0.65, -0.55, 0.55, hh - 0.35, hh - 0.15, '#8a5847');
  }

  // ================= nárožní věž na SV =================
  {
    const [s, t] = W(928.9, 845.6), r = 2.75, n = 8, rot = Math.PI / 8, HV = 16.2;
    const O = Array.from({ length: n }, (_, i) => [s + Math.cos(rot + i / n * Math.PI * 2) * r, t + Math.sin(rot + i / n * Math.PI * 2) * r]);
    K.hranol(F, O, DNO, 0.7, SOKL, { vicko: false });
    K.hranol(F, O, 0.7, HV, ZED, { vicko: false });
    K.rimsa(F, O, HT0 - 0.3, 0.3, 0.18, RAM);
    K.rimsa(F, O, 4.05, 0.25, 0.1, RAM);
    for (const e of K.hrany(F, O)) {
      K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.95, rady: R, sklo: SKLO, ram: RAM, ramS: 0.13, pricle: RAM, parapet: true });
      const Z = naZdi(e.A, e.B);
      vod(Z, 0, Z.L, HT0 + 0.12, 0.26); vod(Z, 0, Z.L, HV - 0.2, 0.34); vod(Z, 0, Z.L, 14.55, 0.2);
      svis(Z, 0.1, HT0, HV, 0.2); svis(Z, Z.L - 0.1, HT0, HV, 0.2);
      mriz(Z, 0.25, Z.L - 0.25, HT0 + 0.3, 12.1);
      mriz(Z, 0.25, Z.L - 0.25, 14.75, HV - 0.35);
      K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.9, rady: [[12.3, 14.4]], sklo: SKLO, ram: TRAM, ramS: 0.12, parapet: false, od: 0.07, pricle: ZED });
    }
    K.rimsa(F, O, HV - 0.1, 0.25, 0.45, TRAM2);
    // zvonovitá báň s malými vikýřky, lucerna, cibulka a špice
    K.rotace(F, s, t, HV + 0.15, [[r + 0.55, 0], [r + 0.2, 0.35], [r - 0.25, 1.1], [r - 0.75, 2.2], [1.25, 3.2], [0.95, 3.8], [0.9, 4.1]], n, BAN, { rot });
    for (let i = 0; i < 4; i++) {
      const a = rot + (i * 2 + 1) / n * Math.PI * 2 - Math.PI / n, G = F.sub(s + Math.cos(a) * (r - 0.35), t + Math.sin(a) * (r - 0.35), a - Math.PI / 2);
      K.box(G, -0.4, 0.4, -0.6, 0, HV + 0.9, HV + 1.9, BAN);
      K.okna(G, [0.4, 0.02], [-0.4, 0.02], { pocet: 1, sirka: 0.45, rady: [[HV + 1.05, HV + 1.65]], oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false });
    }
    const L0 = HV + 4.1, L1 = L0 + 2.0;
    K.valec(F, s, t, 0.85, L0, L1, 8, '#5f8174', { rot });
    for (let i = 0; i < 8; i += 2) {
      const a = rot + i / 8 * Math.PI * 2 + Math.PI / 8, G = F.sub(s + Math.cos(a) * 0.86, t + Math.sin(a) * 0.86, a - Math.PI / 2);
      K.box(G, -0.2, 0.2, -0.05, 0.03, L0 + 0.35, L1 - 0.35, SKLO2);
    }
    K.jehlan(F, s, t, 1.15, 0.4, L1, L1 + 0.5, 8, BAN, { rot, vicko: true });
    K.rotace(F, s, t, L1 + 0.5, [[0.4, 0], [0.68, 0.4], [0.6, 0.8], [0.25, 1.15], [0.06, 1.45]], 8, CERV, { buf: 'X' });
    K.box(F.sub(s, t), -0.035, 0.035, -0.035, 0.035, L1 + 1.4, L1 + 2.8, ZABR);
    K.koule(F, s, t, L1 + 2.0, 0.14, ZABR);
  }

  // ================= přízemní křídlo na jihu =================
  {
    const s0 = W(900.4, 829)[0], s1 = W(922.55, 829)[0], t0 = W(911, 823.9)[1], t1 = T0 + 0.2;
    const PK = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], EK = 5.7, HK = 8.8;
    K.hranol(F, PK, DNO, 2.6, CIHLA, { vicko: false });
    K.hranol(F, PK, 2.6, EK, CIHLA, { vicko: false });
    K.rimsa(F, PK, 2.45, 0.18, 0.08, RAM);
    K.rimsa(F, PK, EK - 0.3, 0.3, 0.2, RAM);
    for (const e of K.hrany(F, PK)) {
      if (e.n[1] > 0.8) continue;                                   // k hlavní budově
      const n = Math.max(1, Math.round(e.L / 2.3));
      K.okna(F, e.A, e.B, { pocet: n, sirka: 1.55, okraj: 0.9, rady: [[3.0, 5.0]], sklo: SKLO, ram: '#e2ddd2', ramS: 0.12, pricle: '#e2ddd2', parapet: true });
      if (e.L > 6) K.okna(F, e.A, e.B, { pocet: n, sirka: 1.0, okraj: 1.2, rady: [[1.0, 1.9]], sklo: SKLO2, ram: null, parapet: false, sviti: 0 });
    }
    K.sedlo(F, s0, s1, t0, t1, EK, HK - EK, STR2, { valba: [3.2, 0], presah: 0.5, stit: CIHLA });
    // dva hrázděné vikýřové štítky do jižní strany
    for (const s of [s0 + 8.5, s0 + 14.5]) {
      const G = F.sub(s, t0 + 0.05, Math.PI);
      K.box(G, -1.6, 1.6, -2.6, 0, EK - 0.4, EK + 1.5, ZED);
      K.okna(G, [1.6, 0], [-1.6, 0], { pocet: 1, sirka: 1.3, rady: [[EK - 0.1, EK + 1.2]], sklo: SKLO, ram: TRAM, ramS: 0.12, pricle: ZED, parapet: false });
      K.sedlo(G, -1.6, 1.6, -3.4, 0.35, EK + 1.5, 1.6, STR2, { osa: 't', presah: 0.25, stit: ZED });
      K.lem(G, [1.6, 0], [-1.6, 0], [[-0.3, EK + 1.3], [1.6, EK + 3.2], [3.5, EK + 1.3]], TRAM2, 0.22, 0.3, 0.05);
    }
  }
}
