// Oranžový hotelový dům bez čísla na Divadelním náměstí mezi hotelem Central (J) a uličkou k domu Olympie (S).
// Průčelí do parku (k SZ) ~18 m: na severním nároží hranolová věžička se strmou břidlicovou jehlancovou střechou, vedle 4 osy oken
// s bílými šambránami a hranatými balkony s modrými podhledy, parter růžový s modrými pásy a modrou markýzou (hotelový bar).
// Oranžová omítka, bílá hlavní římsa ~22 m, modrošedá břidlicová mansarda s vikýři. Severní stěna do uličky s balkony (fotka 05).
// Za předním traktem nižší zadní část ve svahu: terasa s proskleným světlíkem a velký sál s šedou sedlovou střechou (ortofoto).
// Podle fotek z Commons (02 a 03 průčelí vlevo od Centralu, 01 a 06 šikmo s věžičkou, 05 severní stěna), ortofota a laseru DMP 1G
// (vršek předního traktu ~408 m n. m., zadního sálu ~406 m, ulice ~382 m; medián v podkladu je zkreslený svahem).
// Rámec G: počátek v S rohu průčelí (u uličky), s podél průčelí k J (k Centralu, 0..18), t dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1498.4, 806.0), C2 = w(1488.3, 791.16), ANG = Math.atan2(C2[1] - O[1], C2[0] - O[0]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(9), ul(17)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const GW = K.svet.sub(-OX, -OY, 0, zs);                                    // světové souřadnice (json), h nad chodníkem
  const L = 17.95, D = 13.6;

  const ZED = '#e09f69', BILA = '#f2ece2', SOKL = '#d3a3a0', MODRA = '#4d5f93', BRID = '#55606d', SKLO = '#3a4552', SKLO2 = '#2c343e';
  const ZADNI = '#d6a27a', PLOCHA = '#7d8186', PLECH = '#79818a', DVERE = '#4a3426';
  const EP = 4.4, E = 22.0;

  const orez = (P, a, b, c) => {
    const out = [], f = (q) => a * q[0] + b * q[1] - c;
    for (let i = 0; i < P.length; i++) {
      const A = P[i], B = P[(i + 1) % P.length], fa = f(A), fb = f(B);
      if (fa <= 0) out.push(A);
      if ((fa < 0 && fb > 0) || (fa > 0 && fb < 0)) { const k = fa / (fa - fb); out.push([A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]); }
    }
    return out;
  };
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  const PRED = orez(P, 0, 1, D), ZAD = orez(P, 0, -1, -D);

  // ===== hmoty
  K.hranol(G, PRED, DNO, 1.2, SOKL, { vicko: false });
  K.hranol(G, PRED, 1.2, EP, SOKL, { vicko: false });
  K.hranol(G, PRED, EP, E, ZED, { vicko: PLOCHA });
  K.hranol(G, ZAD, DNO, 19.6, ZADNI, { vicko: PLOCHA });
  K.rimsa(G, ZAD, 19.2, 0.4, 0.25, BILA);
  for (const h of [0.9, 1.3]) K.rimsa(G, PRED, h, 0.12, 0.03, MODRA);       // modré pásy v parteru
  K.rimsa(G, PRED, EP - 0.4, 0.4, 0.2, BILA);
  K.rimsa(G, PRED, E - 0.6, 0.6, 0.5, BILA);
  K.mansarda(G, 0.2, L - 0.2, 0.2, D - 0.2, E, 2.6, 1.1, 1.1, BRID, { presah: 0.15 });
  // zadní sál (šedá sedlová střecha, hřeben S–J) a terasa se světlíkem
  K.sedlo(GW, 1515.6, 1528.0, 782.4, 803.6, 19.6, 3.4, PLECH, { osa: 't', presah: 0.3, tasky: false, stit: ZADNI });
  K.deska(GW, [[1510.8, 790.4], [1515.4, 790.4], [1515.4, 795.4], [1510.8, 795.4]], 19.7, '#8fa3b2');
  K.box(GW, 1510.8, 1515.4, 790.4, 795.4, 19.6, 20.4, '#9fb0bc');

  // ===== nárožní věžička (S roh průčelí)
  const TW = 4.4, TE = E + 3.4;
  K.box(G, -0.25, TW, -0.25, TW, 1.2, TE, ZED);
  K.box(G, -0.25, TW, -0.25, TW, DNO, 1.2, SOKL);
  K.rimsa(G, [[-0.25, -0.25], [TW, -0.25], [TW, TW], [-0.25, TW]], TE - 0.5, 0.5, 0.35, BILA);
  K.jehlan(G, TW / 2 - 0.12, TW / 2 - 0.12, (TW + 0.9) * Math.SQRT1_2, 0, TE, TE + 5.4, 4, BRID);
  K.box(G, TW / 2 - 0.17, TW / 2 - 0.07, TW / 2 - 0.17, TW / 2 - 0.07, TE + 5.0, TE + 6.0, '#3a3c3f');
  const RADY = [[5.3, 7.2], [8.8, 10.7], [12.3, 14.2], [15.8, 17.7], [19.2, 20.9]];
  K.okna(G, [-0.25, -0.25], [TW, -0.25], { pocet: 1, sirka: 1.2, rady: [...RADY, [E + 0.6, E + 2.3]], sklo: SKLO, ram: BILA, ramS: 0.14, parapet: true, pricle: BILA });

  // ===== průčelí: hrany s normálou k ulici
  for (const e of K.hrany(G, PRED)) {
    if (e.L < 2 || e.n[1] > -0.8) continue;
    const A = e.A, B = e.B, s0 = Math.min(A[0], B[0]), s1 = Math.max(A[0], B[0]);
    if (s1 < TW + 0.5) continue;                                             // úsek věžičky
    const u0 = Math.max(0, TW + 0.3 - s0), Lr = e.L - u0;                    // okna jen za věžičkou
    const no = Math.max(1, Math.round(Lr / 3.3)), OSY = Array.from({ length: no }, (_, i) => u0 + Lr * (i + 0.5) / no);
    K.okna(G, A, B, { pozice: OSY, pocet: OSY.length, sirka: 1.6, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.15, parapet: true, pricle: BILA });
    K.okna(G, A, B, { pozice: OSY, pocet: OSY.length, sirka: 2.2, rady: [[1.6, 3.6]], sklo: SKLO2, ram: BILA, ramS: 0.1, parapet: false, sviti: 0.8 });
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), H = G.sub(A[0], A[1], ang);
    K.box(H, u0, e.L, -1.3, 0, 3.4, 3.6, MODRA);                             // markýza baru
    K.box(H, u0, e.L, -1.3, -1.2, 2.9, 3.4, MODRA);
    for (const k of [1, 2]) {                                                // balkony s modrým podhledem
      const u = OSY[Math.min(k, OSY.length - 1)];
      for (const h of [8.6, 12.1, 15.6]) {
        K.box(H, u - 1.2, u + 1.2, -1.0, 0, h - 0.45, h, BILA);
        K.box(H, u - 1.15, u + 1.15, -1.0, 0, h - 0.5, h - 0.44, MODRA);
        K.box(H, u - 1.2, u + 1.2, -1.02, -0.95, h, h + 0.95, '#3b3e44');
      }
    }
    if (e.L > 6) K.dvere(G, A, B, u0 + 0.9, 1.2, 3.0, { barva: DVERE, ram: BILA, ramS: 0.12 });
  }
  // vikýře v mansardě (modře rámovaná okna)
  for (const s of [7.0, 10.3, 13.6, 16.4]) {
    K.box(G, s - 0.75, s + 0.75, 0.3, 2.0, E + 0.2, E + 2.1, BRID, { top: BRID });
    K.okna(G, [s - 0.75, 0.29], [s + 0.75, 0.29], { pocet: 1, sirka: 0.95, rady: [[E + 0.45, E + 1.75]], sklo: SKLO, ram: MODRA, ramS: 0.1, parapet: false });
  }

  // ===== severní stěna do uličky a zadní stěny (prostá okna nad terénem, severní s balkony)
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.n[1] < -0.8 || e.n[0] > 0.8) continue;                // průčelí a zeď ke Centralu
    const [mx, my] = G.xy((e.A[0] + e.B[0]) / 2 + e.n[0] * 2, (e.A[1] + e.B[1]) / 2 + e.n[1] * 2), tz = K.vyska(mx, my) - G.z;
    const top = Math.max(e.A[1], e.B[1]) > D + 0.5 ? 18.8 : E - 0.8;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.1, rady: [[1.6, 3.4], ...RADY].filter(([h0, h1]) => h0 > tz + 0.6 && h1 < top), sklo: SKLO, ram: e.n[0] < -0.5 ? BILA : null, ramS: 0.12, parapet: false });
  }
  K.box(G, 9.0, 9.7, 7.5, 8.2, E + 2.0, E + 5.0, ZED, { top: '#4e4a45' });  // komín
}
