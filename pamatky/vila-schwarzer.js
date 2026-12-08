// Vila Schwarzer (Krále Jiřího 1224/23), secesně-klasicistní vila. Modelář: modelar-y.
// Bílá omítka, olivově zelený sokl, vlys pod hlavní římsou a rámy oken; uliční průčelí (SSV) s rizalitem o čtyřech
// osách, kanelované pilastry, balkony s tepaným zábradlím, nad hlavní římsou atikové patro s maskarony a velký
// půlkruhový (segmentový) štít s okulem; za ním valená břidlicová střecha přes celou hloubku domu. Vlevo od rizalitu
// (VJV) nižší křídlo s lodžiemi; kolem břidlicová mansarda s vikýři.
// Podle fotek z Commons 01–05 (Zorka Sojka; 01, 03, 04, 05 uliční průčelí, 02 z ulice od SZ), ortofota a laseru
// z mračna DMP 1G (třída budova chybí, výšky z nezařazených bodů: valená střecha 17–19 m nad terénem, okraje 12–17 m).
// Zahradní strana (JJZ) a boky bez fotek: zjednodušeně ve stejném stylu, na JJZ druhý (prostší) půlkruhový štít podle
// laseru. Rámec K.F: +s = JJZ (zahrada, k divákovi), −s = SSV (ulice), +t = VJV, −t = ZSZ.
export default function (M, K) {
  const F = K.F;
  const BILA = '#eeede6', OLIV = '#b2b07a', SOKL = '#a9a771', BRIDLICE = '#4b5057', ZINEK = '#7d848a', SKLO = '#3e4853', RAM = '#f6f5f0', ZEL = '#2f3133';
  const P = K.pudorys(0, F, 0.3);
  const TER = -1.3, E = 10.8, AT = 14.8;                         // terasa (deska), hlavní římsa, římsa atikového patra
  const R0 = -9.0, R1 = 4.6, RM = (R0 + R1) / 2, RW = (R1 - R0) / 2, VYS = 4.2;   // rizalit / valená střecha (t), vzepětí oblouku
  const S0 = -10.4, S1 = 9.2;                                    // čelo ulice (SSV) a zahrady (JJZ) nad římsou
  const RADY = [[0.6, 2.8], [4.3, 6.5], [8.0, 10.2]];

  // ===== 1) hmota, sokl, vlys, římsy =====
  K.hranol(F, P, K.dno, TER, SOKL, { vicko: false });
  K.hranol(F, P, TER, E, BILA, { vicko: false });
  // rizalit do ulice: jedna rovná zeď (data mají drobné zuby), ať okna a pilastry sedí
  { const RP = [[S0, R0], [-9.5, R0], [-9.5, R1], [S0, R1]]; K.hranol(F, RP, K.dno, TER, SOKL, { vicko: false }); K.hranol(F, RP, TER, E, BILA, { vicko: false }); }
  // zahradní střední rizalit (JJZ): nahoře terasa se zábradlím před atikovým patrem
  K.deska(F, [[9.0, -3.5], [10.47, -3.5], [10.47, 0.15], [9.0, 0.15]], E - 0.02, ZINEK);
  K.balustrada(F, [10.35, -3.4], [10.35, 0.05], E, 1.0, ZEL, { krok: 0.22, sokl: false });
  K.rimsa(F, P, TER - 0.25, 0.25, 0.15, BILA);
  K.hranol(F, K.odsad(P, 0.03), E - 0.8, E - 0.3, OLIV, { vicko: false });
  K.rimsa(F, P, E - 0.3, 0.3, 0.55, BILA);

  // okna po hranách; řady pod terénem vynechat, u ulice rizalit řeší zvlášť
  for (const e of K.hrany(F, P)) {
    if (e.L < 2.4) continue;
    const ulice = e.n[0] < -0.9, u = [(e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2];
    if (ulice && Math.min(e.A[1], e.B[1]) < R1 - 1) continue;
    const ter = K.vyskaF(F, u[0] + e.n[0] * 1.5, u[1] + e.n[1] * 1.5);
    const rady = RADY.filter(([h0]) => h0 > ter + 0.3);
    const n = Math.max(1, Math.round((e.L - 1.0) / 3.2)), poz = Array.from({ length: n }, (_, i) => 0.5 + (e.L - 1.0) / n * (i + 0.5));
    const vid = e.divak > -0.4;
    K.okna(F, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.15, rady, sklo: SKLO, ram: vid ? OLIV : null, ramS: 0.14, pricle: RAM, parapet: true, od: 0.05 });
    if (vid && n >= 2 && e.L > 7) for (const p of [poz[0], poz[n - 1]]) {           // balkonky na krajních osách
      const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], G = F.sub(e.A[0] + d[0] * p, e.A[1] + d[1] * p, Math.atan2(d[1], d[0]));
      for (const h of [4.3, 8.0]) { K.box(G, -0.9, 0.9, -0.75, 0, h - 0.25, h, BILA); K.balustrada(G, [-0.9, -0.7], [0.9, -0.7], h, 0.95, ZEL, { krok: 0.2, sokl: false }); }
    }
  }

  // ===== 2) uliční průčelí (SSV): rizalit s pilastry, balkony, lodžiové křídlo =====
  {
    const A = [S0, R1], B = [S0, R0], L = R1 - R0;                // zeď ulice, vnějšek = −s
    const poz = [1.75, 5.15, 8.45, 11.85];
    K.pilastry(F, A, B, [0.25, 3.45, 6.8, 10.15, L - 0.25], 0.65, 0.12, TER, E - 0.8, K.sv(BILA, 0.95));
    K.okna(F, A, B, { pozice: poz, pocet: 4, sirka: 1.2, rady: RADY, sklo: SKLO, ram: OLIV, ramS: 0.16, pricle: RAM, parapet: true, od: 0.06 });
    // olivové výplně pod okny 2. patra
    K.okna(F, A, B, { pozice: [5.15, 8.45], pocet: 2, sirka: 0.9, rady: [[7.0, 7.7]], sklo: OLIV, ram: null, parapet: false, sviti: 0, od: 0.06 });
    // terasa přes celý rizalit + balkonky na krajních osách
    K.box(F, S0 - 1.3, S0, R0 + 0.3, R1 - 0.3, TER - 0.35, TER, BILA);
    K.balustrada(F, [S0 - 1.2, R0 + 0.4], [S0 - 1.2, R1 - 0.4], TER, 1.0, ZEL, { krok: 0.22, sokl: false });
    for (const p of [poz[0], poz[3]]) for (const h of [4.3, 8.0]) {
      const t = R1 - p;
      K.box(F, S0 - 0.8, S0, t - 0.95, t + 0.95, h - 0.3, h, BILA);
      K.balustrada(F, [S0 - 0.72, t - 0.9], [S0 - 0.72, t + 0.9], h, 0.95, ZEL, { krok: 0.2, sokl: false });
    }
    // lodžiové křídlo (VJV část uliční strany): tmavé otvory lodžií, sloupky v přízemí, zábradlí
    const LA = [-9.7, 10.4], LB = [-9.7, R1];
    K.okna(F, LA, LB, { pocet: 1, sirka: 4.4, okraj: 0.5, rady: [[TER + 0.3, 2.9], [4.0, 6.7], [7.7, 10.0]], sklo: '#5d605c', ram: BILA, ramS: 0.2, parapet: false, sviti: 0.2, od: 0.04 });
    for (const t of [6.0, 7.5, 9.0]) K.box(F.sub(-9.85, t), -0.2, 0.2, -0.2, 0.2, TER, 2.9, BILA);
    for (const h of [3.7, 7.4]) { K.box(F, -10.9, -9.7, R1 + 0.2, 10.2, h - 0.25, h, BILA); K.balustrada(F, [-10.8, R1 + 0.3], [-10.8, 10.1], h, 0.95, ZEL, { krok: 0.2, sokl: false }); }
  }

  // ===== 3) mansarda kolem, atikové patro rizalitu, valená střecha se štíty =====
  K.mansarda(F, -10.1, 8.4, -10.4, 10.4, E, 3.6, 1.35, 0.6, BRIDLICE, { presah: 0.3, horni: ZINEK, hornio: { tasky: false } });
  {
    const AP = [[S0, R0], [S1, R0], [S1, R1], [S0, R1]];
    K.hranol(F, AP, E - 0.5, AT, BILA, { vicko: false });
    K.hranol(F, AP.map(([s, t]) => [s + (s < 0 ? -0.03 : 0.03), t]), AT - 0.9, AT - 0.4, OLIV, { vicko: false });
    K.rimsa(F, AP, AT - 0.4, 0.4, 0.4, BILA);
    // okna atikového patra s olivovými rámy, mezi nimi maskarony (ulice), na zahradě jen okna
    const poz = [1.75, 5.15, 8.45, 11.85];
    K.okna(F, [S0, R1], [S0, R0], { pozice: poz, pocet: 4, sirka: 1.1, rady: [[11.8, 13.5]], sklo: SKLO, ram: OLIV, ramS: 0.22, pricle: RAM, parapet: false, od: 0.05 });
    for (const p of [3.45, 6.8, 10.15]) K.box(F.sub(S0, R1 - p), -0.18, 0.02, -0.35, 0.35, 12.0, 13.2, '#e2e0d6');
    K.okna(F, [S1, R0], [S1, R1], { pozice: poz, pocet: 4, sirka: 1.1, rady: [[11.8, 13.5]], sklo: SKLO, ram: OLIV, ramS: 0.18, pricle: RAM, parapet: false, od: 0.05 });
    // valená střecha (půlelipsa t = R0..R1, vzepětí VYS) přes celou hloubku
    const N = 12, pr = Array.from({ length: N + 1 }, (_, i) => { const a = Math.PI * (1 - i / N); return [RM + Math.cos(a) * (RW + 0.25), AT + Math.sin(a) * VYS - 0.05]; });
    for (let i = 0; i < N; i++) K.quad('R', F, [S0 + 0.3, pr[i][0], pr[i][1]], [S1 - 0.3, pr[i][0], pr[i][1]], [S1 - 0.3, pr[i + 1][0], pr[i + 1][1]], [S0 + 0.3, pr[i + 1][0], pr[i + 1][1]], BRIDLICE);
    // štíty: ulice s okulem a dvěma okny, zahrada prostší
    for (const [A, B, ulice] of [[[S0, R1], [S0, R0], true], [[S1, R0], [S1, R1], false]]) {
      K.stit(F, A, B, AT, VYS, BILA, 'pul', { tl: 0.45, od: -0.2, lem: '#f4f3ee' });
      K.okna(F, A, B, { pozice: [RW - 1.0, RW + 1.0], pocet: 2, sirka: 0.95, rady: [[AT + 0.5, AT + 2.0]], sklo: SKLO, ram: ulice ? RAM : null, ramS: 0.12, pricle: RAM, parapet: false, od: 0.3 });
      if (ulice) K.okna(F, A, B, { pozice: [RW], pocet: 1, sirka: 0.6, rady: [[AT + 2.7, AT + 2.9]], oblouk: 'pul', sklo: OLIV, ram: OLIV, ramS: 0.14, parapet: false, sviti: 0, od: 0.3 });
    }
  }
  // vikýře v mansardě (mimo rizalit) a komíny
  const vik = (s, t, a) => K.vikyr(F, s, t, a, 1.4, 1.6, E + 0.4, 2.0, BILA, BRIDLICE, { ram: RAM });
  vik(-10.1 + 0.15, 7.6, Math.PI / 2);       // ulice nad lodžiemi (čelo k −s)
  for (const s of [-5.5, 0.5, 6.0]) vik(s, -10.4 + 0.15, Math.PI);      // ZSZ
  for (const s of [-5.5, 0.5, 6.0]) vik(s, 10.4 - 0.15, 0);             // VJV
  vik(8.4 - 0.15, 7.4, -Math.PI / 2);                                    // JJZ vedle štítu
  for (const [s, t] of [[-3.0, 7.8], [4.0, 7.8], [0.5, -9.6]]) K.box(F.sub(s, t), -0.4, 0.4, -0.4, 0.4, E + 2.5, AT + 1.6, '#d9d7cf', { top: '#55524e' });
}
