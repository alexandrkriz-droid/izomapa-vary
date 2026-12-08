// Hlavní pošta (T. G. Masaryka 559), historizující budova c. k. pošty z doby kolem 1900. Model podle fotek z Commons
// (01, 05, 06, 08, 10: nárožní pavilon s vypouklým průčelím, mansardou s hodinami a plošinou se zábradlím, dvě věžičky
// s lucernou a špicí, cihlově červené lizény a pásy s okrovými a bílými poli; 02–04 pohlednice 1904–1908),
// ortofota a mřížky laseru DMP 1G (všechny třídy: střechy křídel 20–29 m, kulatá věž ve dvoře 31–36 m, přístavek 11 m).
// Rámec K.F: +s = JJV (ke Kosmos / Zahradní), −s = SSZ (nároží s pavilonem), +t = VSV (uliční průčelí podél Teplé),
// −t = ZJZ (dvůr, soused T. G. Masaryka 541). Mapa vidí hlavně dvorní (ZJZ) stranu, střechy, věže a nárožní pavilon.
export default function (M, K) {
  const F = K.F;
  const ZED = '#b5654c', OKR = '#dcc394', BILA = '#ece4d2', SOKL = '#8f8a82', SLATE = '#4d535c', SLATE2 = '#40464e';
  const SKLO = '#45525f', PLECH = '#5b6168', DVUR = '#8d8a85';
  const E = 20.0;                                   // hlavní římsa křídel (laser: okap ~20, hřebeny 27–29)
  const P = K.pudorys(0, F, 0.3);
  const TC = [-0.3, -4.3], TR = 4.3;                 // kulatá věž ve dvoře (výstupek půdorysu, laser 31–36 m)

  // ===== 1) zdi podle půdorysu z dat =====
  const prist = (m) => m[0] > 11.5 && m[1] < 0.2;                                    // přístavek k JJV (laser 11 m)
  const vez = (m) => Math.hypot(m[0] - TC[0], m[1] - TC[1]) < TR + 1.2 && m[1] < -3.5;
  const radyOken = (h) => [[1.6, 4.3], [6.4, 8.9], [10.7, 13.0], [14.8, 17.1]].filter((q) => q[1] < h - 1);
  const fasada = (A, B, h, vid, ulice) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    if (L < 2.2) return;
    const zp = { rozestup: 3.0, okraj: 1.2, sirka: 1.3, sklo: SKLO, ram: vid || ulice ? BILA : null, ramS: 0.17, parapet: vid || ulice };
    if (L < 4) zp.pocet = 1;
    const rady = radyOken(h);
    K.okna(F, A, B, { ...zp, rady: rady.slice(0, 1), oblouk: ulice ? 'pul' : 0 });
    K.okna(F, A, B, { ...zp, rady: rady.slice(1), pricle: vid || ulice ? BILA : false, oblouk: 0 });
    if (ulice && L > 6) {
      K.pasy(F, A, B, 0.9, 5.4, 0.55, K.sv(ZED, 0.86));                                // bosáž přízemí
      const n = Math.max(1, Math.floor((L - 2.4 + 3.0 - 1.3) / 3.0)), u0 = n > 1 ? (L - 3.0 * (n - 1)) / 2 : L / 2, poz = [];
      for (let i = -1; i < n; i++) { const u = u0 + (i + 0.5) * 3.0; if (u > 0.4 && u < L - 0.4) poz.push(u); }
      K.pilastry(F, A, B, poz, 0.75, 0.1, 5.6, h - 0.6, ZED);                         // cihlově červené lizény mezi okry (foto 01, 08)
    }
  };
  for (const e of K.hrany(F, P)) {
    const m = [(e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2];
    if (vez(m)) continue;
    const h = prist(m) ? 11.0 : E;
    K.zed(F, e.A, e.B, K.dno, 0.9, SOKL, 5);
    const ulice = e.soused <= 0.5 && (e.n[1] > 0.6 || (e.n[0] < -0.6 && m[0] < -10));
    K.zed(F, e.A, e.B, 0.9, Math.min(h, 5.6), ZED, 5);
    if (h > 5.6) K.zed(F, e.A, e.B, 5.6, h, ulice ? OKR : ZED, 5);
    if (e.soused > 0.5) continue;
    fasada(e.A, e.B, h, e.divak > 0, ulice);
  }
  // zadní zeď uličního křídla nad přístavkem
  K.zed(F, [12.7, 0.8], [23.3, 0.8], 10.5, E, ZED, 5);
  K.okna(F, [12.7, 0.8], [23.3, 0.8], { rozestup: 3.0, okraj: 1.2, sirka: 1.3, rady: [[11.6, 13.4], [14.8, 17.1]], sklo: SKLO, ram: BILA, ramS: 0.16, pricle: BILA });
  K.deska(F, [[12.7, 0.8], [12.0, -2.3], [15.0, -16.8], [25.6, -14.5], [23.3, 0.8]], 11.0, DVUR);
  K.rimsa(F, [[12.7, 0.6], [12.0, -2.3], [15.0, -16.8], [25.6, -14.5], [23.3, 0.6]], 10.6, 0.4, 0.2, OKR);
  // římsy: kordon nad přízemím, hlavní římsa (celý půdorys mimo přístavek)
  const Pw = P.filter((q) => !(q[0] > 12.5 && q[1] < 0.2));
  K.rimsa(F, Pw, 5.2, 0.4, 0.2, OKR);
  K.rimsa(F, Pw, E - 0.6, 0.6, 0.55, BILA);

  // ===== 2) střechy křídel (strmé břidlicové, střešní okna) =====
  const strecha = (G, s0, s1, t0, t1, valba) => K.sedlo(G, s0, s1, t0, t1, E, 7.4, SLATE, { valba, presah: 0.5, stit: false });
  strecha(F, -12.0, 23.0, 0.8, 15.8, [0, 7.5]);                                      // uliční křídlo
  const nA = [-25.6, -7.9], nD = [0.586, 0.81];
  const GN = F.sub(nA[0], nA[1], Math.atan2(nD[1], nD[0]));                         // severní křídlo (s od souseda k pavilonu)
  strecha(GN, 0, 16.5, -14.6, 0, [0, 0]);
  // střešní okna na dvorních (viditelných) plochách
  const okno = (G, s, t, h) => K.box(G, s - 0.45, s + 0.45, t - 0.55, t + 0.55, h, h + 0.25, PLECH, { top: SKLO });
  for (let s = -8; s < 20; s += 3.6) okno(F, s, 3.3, E + 2.4);
  for (let s = -8; s < 20; s += 3.6) okno(F, s, 13.3, E + 2.4);
  for (let s = 2; s < 15; s += 3.6) okno(GN, s, -12.0, E + 2.4);
  for (const [s, t] of [[-2, 8.3], [8, 8.3], [16, 8.3]]) K.box(F, s - 0.5, s + 0.5, t - 0.45, t + 0.45, E + 5.5, E + 8.6, '#7a5446');
  K.box(GN, 7.5, 8.5, -7.8, -6.8, E + 5.5, E + 8.6, '#7a5446');

  // ===== 3) nárožní pavilon (vypouklé průčelí, mansarda s hodinami a plošinou se zábradlím) =====
  const pA = [-18.0, 6.4], pB = [-11.7, 13.5];
  const GP = F.sub((pA[0] + pB[0]) / 2, (pA[1] + pB[1]) / 2, Math.atan2(pB[1] - pA[1], pB[0] - pA[0]));
  const PH = E + 1.6, w = 5.6;
  const PP = [[-w, -11], [w, -11], [w, 0], [-w, 0]];
  K.hranol(GP, PP, K.dno, 0.9, SOKL, { vicko: false });
  K.hranol(GP, PP, 0.9, PH, ZED, { vicko: false });
  // vypouklé průčelí: polygonální výstupek s pilastry (foto 08, 10)
  const bow = [];
  for (let i = 0; i <= 6; i++) { const a = Math.PI * i / 6; bow.push([-Math.cos(a) * 4.2, Math.sin(a) * 1.3]); }
  K.hranol(GP, [...bow, [4.2, -0.2], [-4.2, -0.2]], 0.9, PH, OKR, { vicko: false, zed: OKR });
  for (let i = 0; i < 6; i++) {
    K.okna(GP, bow[i + 1], bow[i], { pocet: 1, sirka: 0.95, rady: [[6.4, 8.9], [10.7, 13.0]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.14, parapet: false });
    K.okna(GP, bow[i + 1], bow[i], { pocet: 1, sirka: 0.95, rady: [[1.8, 4.3], [14.8, 17.1]], sklo: SKLO, ram: BILA, ramS: 0.14, parapet: false });
  }
  K.rimsa(GP, PP, PH - 0.6, 0.6, 0.6, BILA);
  K.balustrada(GP, [-4.4, 1.2], [4.4, 1.2], PH, 0.9, BILA, { krok: 0.45 });
  K.mansarda(GP, -w + 0.6, w - 0.6, -10.4, 0.4, PH, 6.2, 1.7, 0.6, SLATE2, { presah: 0.35 });
  const TOP = PH + 6.8;
  K.balustrada(GP, [-w + 2.3, -1.3], [w - 2.3, -1.3], TOP - 0.1, 0.9, '#3a3f45', { krok: 0.35, sokl: false });
  K.balustrada(GP, [-w + 2.3, -8.7], [w - 2.3, -8.7], TOP - 0.1, 0.9, '#3a3f45', { krok: 0.35, sokl: false });
  // vikýř s hodinami a štítkem (foto 01, 10)
  K.box(GP, -1.4, 1.4, -1.0, 0.6, PH, PH + 4.6, BILA);
  K.stit(GP, [-1.4, 0.6], [1.4, 0.6], PH + 4.6, 1.3, BILA, 'troj', { tl: 0.3, od: -0.3, lem: OKR });
  K.hodiny(GP, [-1.4, 0.6], [1.4, 0.6], 1.4, PH + 2.7, 0.75, { od: 0.05 });

  // věžičky s cibulovitou stříškou, lucernou a špicí: dvě u pavilonu, dvě na koncích křídel (foto 01)
  const vezicka = (G, s, t, h0, vys, spice) => {
    const q = 1.75, Pk = [[-q, -q], [q, -q], [q, q], [-q, q]], Gt = G.sub(s, t);
    K.hranol(Gt, Pk, PH - 2, h0, ZED, { vicko: ZED });
    for (let i = 0; i < 4; i++) K.okna(Gt, Pk[i], Pk[(i + 1) % 4], { pocet: 1, sirka: 0.8, rady: [[h0 - 2.6, h0 - 0.9]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
    K.stit(Gt, [q, q], [-q, q], h0, 1.4, ZED, 'troj', { tl: 0.25, od: -0.1, lem: BILA });
    K.rimsa(Gt, Pk, h0 - 0.4, 0.4, 0.25, BILA);
    if (spice) {
      K.rotace(Gt, 0, 0, h0, [[2.2, 0], [1.9, 0.8], [1.0, 1.9], [0.7, 2.4]], 8, SLATE2, { rot: Math.PI / 8 });
      K.valec(Gt, 0, 0, 0.7, h0 + 2.4, h0 + 3.8, 8, '#3f4449');                       // lucerna
      K.rotace(Gt, 0, 0, h0 + 3.8, [[0.9, 0], [0.55, 0.6], [0.35, 1.4], [0.05, vys - 3.8]], 8, SLATE2);
      K.koule(Gt, 0, 0, h0 + vys - 0.6, 0.18, '#a78d55');
    } else {
      K.jehlan(Gt, 0, 0, 2.6, 0.05, h0, h0 + vys, 4, SLATE2);
    }
  };
  vezicka(GP, -w + 0.6, -1.4, E + 4.6, 9.5, true);
  vezicka(GP, w - 0.6, -1.4, E + 4.6, 9.5, true);
  vezicka(F, 20.6, 14.0, E + 3.6, 6.0, false);                                       // JJV konec uličního křídla
  vezicka(GN, 2.0, -1.9, E + 3.6, 6.0, false);                                       // konec severního křídla u souseda

  // ===== 4) kulatá věž ve dvoře (laser 31–36 m, na ortofotu kužel s dlouhým stínem) =====
  K.valec(F, TC[0], TC[1], TR, K.dno, 0.9, 16, SOKL, { vicko: false });
  K.jehlan(F, TC[0], TC[1], TR, TR, 0.9, E + 6.5, 16, ZED, { buf: 'X' });
  for (const h of [5.2, E - 0.6, E + 6.0]) K.rotace(F, TC[0], TC[1], h, [[TR + 0.3, 0], [TR + 0.3, 0.5]], 16, BILA, { buf: 'X' });
  {
    const G = F.sub(TC[0], TC[1]);
    for (let i = 0; i < 16; i++) {
      const a0 = i / 16 * Math.PI * 2, a1 = (i + 1) / 16 * Math.PI * 2;
      if (i % 2) continue;
      const A = [Math.cos(a0) * (TR + 0.01), Math.sin(a0) * (TR + 0.01)], B = [Math.cos(a1) * (TR + 0.01), Math.sin(a1) * (TR + 0.01)];
      K.okna(G, A, B, { pocet: 1, sirka: 0.8, rady: [[7.0, 8.8], [11.0, 12.8], [15.0, 16.8], [E + 2.0, E + 4.2]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, od: 0.05 });
    }
  }
  K.jehlan(F, TC[0], TC[1], TR + 0.5, 0.05, E + 6.5, E + 15.0, 16, SLATE2);
  K.kriz(F, TC[0], TC[1], E + 14.8, 1.2, '#6c7178');
}
