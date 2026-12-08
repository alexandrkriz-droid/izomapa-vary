// Vila Liberty (Watzka), Krále Jiřího 1106, Karlovy Vary – secesní vila (kolem 1900). Modelář: modelar-r.
// Béžová omítka na kamenném (rustikovaném) soklu, tři patra s římsami, strmá valbová střecha z červených tašek.
// K ulici (JZ) střední rizalit s hrázděným štítem a balkonem, na jižním nároží polygonální arkýř s nástavbou nad hlavní římsou
// a měděnou zvonovitou bání se štíhlou hrotnicí; na východním nároží štíhlá věžička s tmavou bání. K JV (k cestě) bohatě
// zdobený vykrojený štít s okulem a lodžie s arkádami; k SV a SZ menší rizality. Rámec K.F: +s ≈ JZ (ulice, k divákovi),
// +t ≈ JV (cesta, lodžie), −s ≈ SV, −t ≈ SZ. Podle fotek z Commons (02, 04, 06 – JZ a JV strana), ortofota (báně na J a V nároží)
// a laseru (hřeben ~25,5 m nad terénem, dům na svahu k ulici).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e4d0ae', ZED2 = '#d9c3a0', BILA = '#efe6d2', SOKL = '#8e7d68', TASKY = '#9e4630', TASKY2 = '#8f3f2c';
  const MED = '#6e6a52', MED2 = '#4f5752', SKLO = '#3d4753', HRAZ = '#7a3a2c', TMAVA = '#3a3330';
  const D = K.dno, HS = 2.8, E = 18.4, V = 7.0;                     // sokl, hlavní okap, výška střechy (hřeben ~25,4 m)
  const RADY = [[4.6, 6.9], [9.4, 11.7], [14.2, 16.5]];

  const P = K.pudorys(0, F, 0.2);
  // ===== hmota =====
  K.hranol(F, P, D, HS, SOKL, { vicko: false });
  K.hranol(F, P, HS, E, ZED, { vicko: false });
  K.rimsa(F, P, HS - 0.2, 0.3, 0.15, ZED2);
  K.rimsa(F, P, 8.3, 0.35, 0.2, BILA);
  K.rimsa(F, P, 13.1, 0.35, 0.2, BILA);
  K.rimsa(F, P, E - 0.45, 0.45, 0.45, BILA);

  // ===== okna po hranách =====
  const JZ_A = [9.47, -2.7], JZ_B = [9.47, 1.65];                    // čelo rizalitu k ulici (vnějšek +s)
  const JV_A = [4.45, 8.14], JV_B = [-4.4, 8.14];                    // čelo rizalitu k JV (vnějšek +t)
  for (const e of K.hrany(F, P)) {
    if (e.L < 1.4) continue;
    const vid = e.divak > -0.2;
    const o = { sirka: 1.1, okraj: 1.0, sklo: SKLO, ram: vid ? BILA : ZED2, ramS: 0.14, pricle: vid ? BILA : false, parapet: vid, sviti: 0.3 };
    if (e.L < 3.0) { o.pocet = 1; o.okraj = 0.2; } else o.rozestup = 2.5;
    // okna v soklu (suterén) jen na ulici
    if (e.n[0] > 0.7) K.okna(F, e.A, e.B, { ...o, rady: [[0.9, 2.1]], ram: null, parapet: false, sklo: '#34393f' });
    K.okna(F, e.A, e.B, { ...o, rady: [RADY[0]] });
    K.okna(F, e.A, e.B, { ...o, rady: [RADY[1]], oblouk: vid ? 'pul' : 0 });
    K.okna(F, e.A, e.B, { ...o, rady: [RADY[2]] });
  }

  // ===== jižní nárožní arkýř (polovina osmiúhelníku přes roh) s nástavbou a měděnou bání =====
  const arkyr = (sc, tc, r, h1, rot) => {
    const N = 8, O = Array.from({ length: N }, (_, i) => [sc + Math.cos(rot + i / N * Math.PI * 2) * r, tc + Math.sin(rot + i / N * Math.PI * 2) * r]);
    K.hranol(F, O, D, HS, SOKL, { vicko: false });
    K.hranol(F, O, HS, h1, ZED, { vicko: false });
    K.rimsa(F, O, 8.3, 0.35, 0.2, BILA); K.rimsa(F, O, 13.1, 0.35, 0.2, BILA); K.rimsa(F, O, E - 0.45, 0.45, 0.4, BILA);
    K.rimsa(F, O, h1 - 0.45, 0.45, 0.4, BILA);
    return O;
  };
  {
    const sc = 7.45, tc = 5.7, r = 2.55;
    const O = arkyr(sc, tc, r, E + 3.4, Math.PI / 8);
    for (let i = 0; i < 8; i++) {
      const A = O[i], B = O[(i + 1) % 8], mx = (A[0] + B[0]) / 2 - sc, my = (A[1] + B[1]) / 2 - tc;
      if (mx < -0.3 && my < -0.3) continue;                               // stěny uvnitř domu
      const nr = [RADY[0], [RADY[1][0], RADY[1][1]], RADY[2], [E + 0.6, E + 2.4]];
      nr.forEach((rr, k) => K.okna(F, A, B, { pocet: 1, sirka: 0.95, rady: [rr], oblouk: k === 1 || k === 3 ? 'pul' : 0, sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA, sviti: 0.3 }));
    }
    // bohatě zdobené parapetní pole (jen světlejší pás) a báně
    K.cibule(F, sc, tc, r + 0.15, E + 3.4, 3.6, MED, { n: 8 });
    K.valec(F, sc, tc, 0.12, E + 6.6, E + 9.6, 6, MED2);
    K.koule(F, sc, tc, E + 7.6, 0.2, MED);
  }
  // východní nároží: štíhlá věžička s tmavou bání
  {
    const sc = -7.7, tc = 6.1, r = 1.45;
    const O = arkyr(sc, tc, r, E + 0.3, Math.PI / 8);
    for (let i = 0; i < 8; i++) {
      const A = O[i], B = O[(i + 1) % 8], mx = (A[0] + B[0]) / 2 - sc, my = (A[1] + B[1]) / 2 - tc;
      if (mx > 0.2 || my < 0.2) continue;
      K.okna(F, A, B, { pocet: 1, sirka: 0.55, rady: [RADY[1], RADY[2]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
    }
    K.cibule(F, sc, tc, r + 0.1, E + 0.3, 2.8, MED2, { n: 8 });
    K.valec(F, sc, tc, 0.1, E + 2.8, E + 5.6, 6, MED2);
  }

  // ===== střechy =====
  K.sedlo(F, -8.65, 8.7, -7.9, 7.0, E, V, TASKY, { valba: true, presah: 0.5 });
  // rizalit k ulici (JZ): hrázděný štít s balkonem
  K.box(F, 8.7, 9.47, -2.7, 1.65, E - 0.45, E, BILA);
  K.sedlo(F, 2.0, 9.47, -3.05, 2.0, E, 5.6, TASKY2, { valba: [2.5, 0], presah: 0.55, stit: ZED });
  {
    const tm = (JZ_A[1] + JZ_B[1]) / 2, L = JZ_B[1] - JZ_A[1];
    K.profil(F, JZ_A, JZ_B, [[0, E], [L / 2, E + 5.4], [L, E]], 0.2, ZED, { od: 0.02 });
    // hrázdění: trámy po obrysu, sloupky a vzpěry
    K.lem(F, [9.72, -3.15], [9.72, 2.1], [[0, E - 0.1], [2.62, E + 5.6], [5.25, E - 0.1]], HRAZ, 0.25, 0.25, 0.0);
    for (const dt of [-1.3, 0, 1.3]) {
      const hTop = E + 5.4 * (1 - Math.abs(dt) / (L / 2)) - 0.2;
      K.box(F, 9.7, 9.8, tm + dt - 0.09, tm + dt + 0.09, E + 0.1, hTop, HRAZ);
    }
    K.box(F, 9.7, 9.8, JZ_A[1] + 0.3, JZ_B[1] - 0.3, E + 2.4, E + 2.55, HRAZ);
    K.okna(F, JZ_A, JZ_B, { pocet: 2, sirka: 0.8, rady: [[E + 0.4, E + 2.1]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.26, okraj: 1.2 });
    // balkon s červeným dřevěným zábradlím
    K.box(F, 9.47, 10.4, JZ_A[1] + 0.2, JZ_B[1] - 0.2, E - 0.25, E, BILA);
    K.balustrada(F, [10.3, JZ_A[1] + 0.2], [10.3, JZ_B[1] - 0.2], E, 0.9, HRAZ, { krok: 0.3, sokl: false });
  }
  // rizalit k JV: vykrojený (vlnitý) secesní štít s okulem
  K.sedlo(F, -4.4, 4.45, 1.0, 8.14, E, 5.0, TASKY2, { osa: 't', valba: [2.0, 0], presah: 0.45, stit: ZED });
  K.stit(F, JV_A, JV_B, E, 5.6, ZED, 'vlna', { tl: 0.4, od: -0.1, lem: BILA });
  K.okna(F, JV_A, JV_B, { pocet: 3, sirka: 0.75, rady: [[E + 0.4, E + 2.0]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, okraj: 2.6 });
  // lodžie s arkádami v přízemí a 1. patře na JV (tmavé oblouky)
  K.okna(F, [-4.4, 8.14], [-8.6, 7.1], { pocet: 3, sirka: 1.0, rady: [[HS + 0.2, HS + 3.2], [HS + 5.0, HS + 8.0]], oblouk: 'pul', sklo: '#4b4038', ram: BILA, ramS: 0.18, parapet: false, sviti: 0 });
  // severní rizality: nízké štítky
  K.sedlo(F, -9.46, -6.0, -2.64, 1.77, E, 4.2, TASKY2, { valba: [0, 2.2], presah: 0.45, stit: ZED });
  K.sedlo(F, -2.53, 2.59, -8.13, -5.0, E, 4.2, TASKY2, { osa: 't', valba: [0, 2.2], presah: 0.45, stit: ZED });

  // komíny
  for (const [s, t] of [[-1.2, -3.2], [2.6, 3.8], [-3.6, 3.0]]) {
    K.box(F, s - 0.45, s + 0.45, t - 0.45, t + 0.45, E + 3.5, E + V + 0.6, '#b8836a');
    K.box(F, s - 0.55, s + 0.55, t - 0.55, t + 0.55, E + V + 0.6, E + V + 0.8, BILA);
  }
}
