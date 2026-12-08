// Vila Senta (Krále Jiřího 1263), secesní historismus. Modelář: modelar-k.
// Šedobéžová omítka, bílá okna, červená mansardová střecha s vikýři pod trojúhelníkovými štítky, hlavní římsa se zubořezem.
// Uliční průčelí (SSV, +s, z mapy odvrácené, vyfocené): tři osy, uprostřed arkýř zakončený oblou atikou a trojúhelníkovým
// štítem, po stranách okna s půlkruhovým záklenkem a balkony. Zahradní průčelí (JJZ, −s, k divákovi) fotky nemá: podle půdorysu
// a laseru má stejně vysoký střední rizalit, štít a členění odhadnuté podle uličního průčelí. Na ZSZ (+t) boční fasáda a vstupní
// přístavek (fotka 01). Podle fotek z Commons 01–03 (Zorka Sojka), ortofota a laseru (medián 17,4 m, max 20,1 m).
// Rámec K.F: +s = SSV (ulice, terén níž), −s = JJZ (zahrada, svah výš), +t = ZSZ, −t = VJV.
export default function (M, K) {
  const F = K.F;
  const ZED = '#cfc6b3', DET = '#ddd6c6', SOKL = '#9d968a', TASKY = '#a8503a', PLECH = '#6c7378', SKLO = '#46525d', RAM = '#eeece5';
  const E = 15.0;                                               // hlavní římsa
  const R = [[-0.6, 1.2], [2.6, 4.6], [6.0, 8.0], [9.4, 11.4], [12.4, 14.2]];

  const HLAVNI = [[-8.88, 6.32], [-8.9, 2.19], [-10.37, 2.15], [-10.37, -2.88], [-8.88, -2.88], [-8.86, -7.06], [-4.18, -7.13], [-4.19, -7.61],
    [3.15, -7.61], [3.15, -7.11], [8.64, -7.13], [8.65, -6.41], [9.38, -6.43], [9.38, -2.93], [10.36, -2.92], [10.37, 2.11], [9.37, 2.12],
    [9.35, 5.6], [8.66, 5.61], [8.59, 6.31], [1.9, 6.3], [1.9, 5.55], [-2.64, 5.57], [-2.64, 6.31]];

  // ===== 1) hmota, sokl, římsy =====
  K.hranol(F, HLAVNI, K.dno, 0.9, SOKL, { vicko: false });
  K.hranol(F, HLAVNI, 0.9, E, ZED, { vicko: false });
  K.rimsa(F, HLAVNI, 5.3, 0.25, 0.1, DET);
  K.rimsa(F, HLAVNI, E - 0.75, 0.3, 0.25, DET);                 // zubořez (jen pás)
  K.rimsa(F, HLAVNI, E - 0.45, 0.45, 0.55, DET);

  const okno = (A, B, u, r, o = {}) => K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: o.w ?? 1.2, rady: [r], oblouk: o.oblouk, sklo: SKLO, ram: RAM, ramS: 0.12, pricle: RAM, parapet: true, od: 0.05 });
  const balkon = (A, B, u, w, h) => {
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const G = F.sub(A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L, ang);
    K.box(G, -w / 2, w / 2, -0.8, 0, h - 0.25, h, DET);
    K.balustrada(G, [-w / 2, -0.74], [w / 2, -0.74], h, 0.95, RAM, { krok: 0.25, sokl: false });
  };

  // ===== 2) průčelí se středním rizalitem (JJZ odhadem podle SSV) =====
  // strana: znaménko k (−1 = JJZ, +1 = SSV), lícní s hlavní zdi a rizalitu
  const prucelí = (k, sZ, sR, rady0) => {
    const A = k < 0 ? [sZ, 6.32] : [sZ, -6.43], B = k < 0 ? [sZ, -7.06] : [sZ, 5.6];      // vnějšek vpravo od A -> B
    const u = (t) => (k < 0 ? 6.32 - t : t + 6.43);
    for (const t of [4.4, -5.0]) {
      R.slice(rady0).forEach((r, i) => okno(A, B, u(t), r, { oblouk: i + rady0 >= 2 ? 'pul' : 0, w: 1.25 }));
      balkon(A, B, u(t), 1.9, R[2][0]); balkon(A, B, u(t), 1.9, R[3][0]);
    }
    const RA = k < 0 ? [sR, 2.15] : [sR, -2.92], RB = k < 0 ? [sR, -2.88] : [sR, 2.11], uR = (t) => (k < 0 ? 2.15 - t : t + 2.92);
    for (const r of R.slice(rady0 + 1)) K.okna(F, RA, RB, { pozice: [uR(-1.9), uR(-0.37), uR(1.15)], pocet: 3, sirka: 0.75, rady: [r], sklo: SKLO, ram: RAM, ramS: 0.1, pricle: RAM, od: 0.05 });
    okno(RA, RB, uR(-0.37), R[rady0], { w: 1.9, oblouk: 'pul' });
    // medailony mezi okny rizalitu
    for (const t of [-1.9, -0.37, 1.15]) K.okna(F, RA, RB, { pozice: [uR(t)], pocet: 1, sirka: 0.8, rady: [[8.3, 9.1]], sklo: K.sv(ZED, 0.85), ram: null, parapet: false, sviti: 0, od: 0.04 });
    // oblá atika a trojúhelníkový štít nad rizalitem
    K.profil(F, RA, RB, [[0, E], [5.03, E], [5.03, E + 1.1], [4.2, E + 1.45], [2.5, E + 1.6], [0.8, E + 1.45], [0, E + 1.1]], 0.5, DET, { od: -0.4 });
    K.stit(F, RA, RB, E + 1.5, 1.9, ZED, 'troj', { tl: 0.5, od: -0.55, lem: DET });
    K.okna(F, RA, RB, { pozice: [2.5], pocet: 1, sirka: 0.9, rady: [[E + 1.8, E + 2.0]], oblouk: 'pul', sklo: SKLO, ram: RAM, ramS: 0.08, parapet: false, od: -0.03 });
  };
  prucelí(-1, -8.88, -10.37, 1);                                 // zahradní JJZ (terén ~2,3 m výš, suterén pod zemí)
  prucelí(1, 9.37, 10.37, 0);                                    // uliční SSV

  // ===== 3) boční fasády =====
  for (const e of K.hrany(F, HLAVNI)) {
    if (Math.abs(e.n[0]) > 0.7 || e.L < 2) continue;
    const z = { rozestup: 3.0, sirka: 1.15, okraj: 1.0, sklo: SKLO, ram: RAM, ramS: 0.11, pricle: RAM, od: 0.05 };
    if (e.L < 4) { delete z.rozestup; z.pocet = 1; z.okraj = 0.4; }
    K.okna(F, e.A, e.B, { ...z, rady: R.slice(0, 3) });
    K.okna(F, e.A, e.B, { ...z, rady: R.slice(3), oblouk: 'pul' });
  }
  // vstupní přístavek na ZSZ (fotka 01, vpravo vzadu)
  {
    const s0 = -5.45, s1 = -2.66, t0 = 6.3, t1 = 7.62, h0 = Math.min(K.vyskaF(F, s0, t1), K.vyskaF(F, s1, t1)), h1 = h0 + 3.6;
    K.box(F, s0, s1, t0, t1, K.dno, h1, ZED);
    K.dvere(F, [s1, t1], [s0, t1], 1.4, 1.2, h0 + 2.4, { h0, oblouk: 'pul', barva: '#4a3426', ram: DET, ramS: 0.2 });
    K.sedlo(F, s0, s1, t0, t1, h1, 1.0, TASKY, { osa: 't', valba: [0, 0.8], presah: 0.25, stit: false });
  }

  // ===== 4) mansardová střecha s vikýři =====
  K.mansarda(F, -8.88, 9.38, -7.13, 6.31, E, 3.4, 1.2, 1.9, TASKY, { presah: 0.4 });
  const vik = (s, t, a) => K.vikyr(F, s, t, a, 1.5, 1.9, E + 0.45, 2.1, DET, PLECH, { ram: RAM });
  for (const t of [4.4, -5.0]) { vik(-8.88 + 0.15, t, Math.PI / 2); vik(9.38 - 0.15, t, -Math.PI / 2); }
  for (const s of [-5.0, 0.0, 5.0]) { vik(s, 6.31 - 0.15, 0); vik(s, -7.13 + 0.15, Math.PI); }
  // komíny
  for (const [s, t] of [[-3.5, 2.6], [3.8, -3.2], [6.2, 3.0]]) K.box(F.sub(s, t), -0.5, 0.5, -0.4, 0.4, E + 3.5, E + 6.6, '#e9e6df', { top: '#5b5a57' });
}
