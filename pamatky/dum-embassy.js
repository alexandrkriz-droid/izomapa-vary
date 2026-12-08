// Dům Embassy (Nová louka 296/21, dříve Fürst Reuß-Greiz), řadový lázeňský dům u Teplé, fasáda z počátku 20. století.
// Model podle fotek z Commons (průčelí 02, 03, 09, šikmo 05, 08), ortofota a laseru DMP 1G.
// POZOR: původně byl napárován na sousední úzký dům 0ec8d180 (Nová louka 295, bílá plochá střecha, ~24 m); podle Wikipedie
// je Embassy čp. 296 = budova d9b252b1 s červenou taškovou střechou (ortofoto), oids a bod opraveny.
// Rámec K.F: −s = k SSZ (průčelí do Nové louky a k Teplé), +s = k JJV (dvorní křídla do svahu), +t = k VSV (soused 0ec8d180),
// −t = k ZJZ (soused 5170fa54 se zelenou plechovou střechou).
// Průčelí 13,4 m, 6 os: přízemí s tmavě hnědými dřevěnými portály (hotel, restaurace) a kamenným vstupem s točenými sloupy,
// 1. patro růžové s tmavě červenými kartušemi nad okny, 2. patro s režným cihlovým zdivem mezi okny, římsa, balustráda,
// uprostřed volutový štít „HOTEL“ s oválným okénkem, po stranách strmá červená tašková střecha s obloukovými vikýři ve dvou řadách.
// Výšky od chodníku (fotka 02, šířka 13,4 m): římsa ~12 m, štít ~19 m, hřeben ~18 m (laser medián 17,6, p90 20,0).
export default function (M, K) {
  const F = K.F;
  const RUZ = '#dfb2aa', BILA = '#f2eee6', CIHLA = '#a65b42', DREVO = '#4b2c24', ORN = '#7a3030', TASKY = '#a5492f';
  const SOKL = '#8f877a', SKLO = '#45505d', SKLO2 = '#2c2a28', KAMEN = '#cdbf9f';

  const P = K.pudorys(0, F, 0.3);
  const H = K.hrany(F, P);
  const fr = H.filter((e) => e.L > 8).reduce((a, e) => ((e.A[0] + e.B[0]) < (a.A[0] + a.B[0]) ? e : a));
  const FA = fr.A, FB = fr.B, FL = fr.L, d = [(FB[0] - FA[0]) / FL, (FB[1] - FA[1]) / FL], n = fr.n;
  const bod = (u, k = 0) => [FA[0] + d[0] * u + n[0] * k, FA[1] + d[1] * u + n[1] * k];
  const m0 = bod(FL / 2, 2.5), hs = Math.min(0.3, K.vyskaF(F, m0[0], m0[1]));
  const z = (h) => hs + h;
  const E = z(12.0), H0 = z(4.2);
  const sF = Math.min(FA[0], FB[0]);                          // čáry průčelí v s
  const sB = sF + 10.5;                                       // hloubka předního domu

  // ===== 1) hmota: přízemí přes celý půdorys, nad ním přední dům a dvorní křídla kolem dvora =====
  K.hranol(F, P, K.dno, z(0.4), SOKL, { vicko: false });
  K.hranol(F, P, z(0.4), H0, RUZ, { vicko: false });
  const tMin = Math.min(...P.map((q) => q[1])), tMax = Math.max(...P.map((q) => q[1])), sMax = Math.max(...P.map((q) => q[0]));
  // přední dům (zdi po půdorysu oříznutém do hloubky sB)
  const orez = (Pg, s0, s1) => {
    let out = Pg;
    for (const [lim, sg] of [[s0, 1], [s1, -1]]) {
      const inp = out; out = [];
      for (let i = 0; i < inp.length; i++) {
        const a = inp[(i + inp.length - 1) % inp.length], b = inp[i], ina = (a[0] - lim) * sg >= 0, inb = (b[0] - lim) * sg >= 0;
        const x = () => { const k = (lim - a[0]) / (b[0] - a[0]); return [lim, a[1] + (b[1] - a[1]) * k]; };
        if (inb) { if (!ina) out.push(x()); out.push(b); } else if (ina) out.push(x());
      }
    }
    return out;
  };
  const Pf = orez(P, -99, sB);
  K.hranol(F, Pf, H0, E, RUZ, { vicko: false });
  K.rimsa(F, Pf, H0 - 0.3, 0.35, 0.2, BILA);
  K.rimsa(F, Pf, E - 0.55, 0.55, 0.45, BILA);
  // dvorní křídla (nižší, jednodušší): boční podél sousedů a zadní; dvůr s proskleným stropem nad přízemím
  const wk = 4.4, hk = z(11.0);
  const kr = [[sB, sMax - 4.5, tMin + 0.2, tMin + wk], [sB, sMax - 0.3, tMax - wk, tMax - 0.2], [sMax - 4.5, sMax - 0.4, tMin + 1.8, tMax - 0.2]];
  for (const [s0, s1, t0, t1] of kr) {
    const Q = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
    K.hranol(F, Q, H0, hk, '#d9b7ad', { st: 11, vicko: false });
    K.rimsa(F, Q, hk - 0.4, 0.4, 0.3, BILA);
  }
  K.sedlo(F, sB - 0.3, sMax - 4.5, tMin + 0.2, tMin + wk, hk, 2.6, TASKY, { osa: 's', presah: 0.3, stit: '#d9b7ad' });
  K.sedlo(F, sB - 0.3, sMax - 0.3, tMax - wk, tMax - 0.2, hk, 2.6, TASKY, { osa: 's', presah: 0.3, stit: '#d9b7ad' });
  K.sedlo(F, sMax - 4.5, sMax - 0.4, tMin + 1.8, tMax - wk, hk, 2.4, TASKY, { osa: 't', presah: 0.3, stit: '#d9b7ad' });
  K.deska(F, [[sB, tMin + wk], [sMax - 4.5, tMin + wk], [sMax - 4.5, tMax - wk], [sB, tMax - wk]], H0 + 0.1, '#8fa0ad', { buf: 'R' });

  // okna na volných bočních hranách (štítové zdi u sousedů bez oken)
  for (const e of H) {
    if (e === fr || e.L < 2.5 || e.soused > 0.5) continue;
    K.okna(F, e.A, e.B, { rady: [[z(1.2), z(3.4)], [z(5.2), z(7.2)], [z(8.6), z(10.4)]], rozestup: 2.7, sirka: 1.0, sklo: SKLO, ram: e.divak > 0 ? BILA : null, ramS: 0.12, parapet: false });
  }

  // ===== 2) průčelí =====
  const A = bod(0, 0.02), B = bod(FL, 0.02), ang = Math.atan2(d[1], d[0]);
  const osy = Array.from({ length: 6 }, (_, i) => (0.95 + i * 2.3) * FL / 13.4);
  const uc = (osy[2] + osy[3]) / 2;
  // přízemí: tmavé dřevěné portály po stranách vstupu
  for (const [u0, u1] of [[0.15, uc - 1.4], [uc + 1.4, FL - 0.15]]) {
    const G = F.sub(...bod(u0, 0), ang);
    K.box(G, 0, u1 - u0, -0.25, 0.02, z(0.4), z(3.9), DREVO);
    K.box(G, 0.3, u1 - u0 - 0.3, -0.28, -0.24, z(2.9), z(3.6), '#3a221c');           // tabule s nápisem
  }
  K.okna(F, bod(0, 0.27), bod(FL, 0.27), { pozice: [0.5 + (uc - 1.4) * 0.25, 0.5 + (uc - 1.4) * 0.7, uc + 1.4 + (FL - uc - 1.4) * 0.3, uc + 1.4 + (FL - uc - 1.4) * 0.75], pocet: 4, sirka: 1.5, rady: [[z(0.9), z(2.6)]], sklo: SKLO2, ram: '#6b4434', ramS: 0.1, parapet: false });
  // vstup: kamenný portál s točenými sloupy a obloukem
  K.dvere(F, A, B, uc, 1.6, z(3.0), { oblouk: 'pul', barva: '#2f2522', ram: KAMEN, ramS: 0.45, h0: z(0.4) });
  K.sloupy(F, bod(uc - 1.15, 0.3), bod(uc + 1.15, 0.3), 2, z(0.4), z(3.7), 0.2, KAMEN);
  // patra
  K.okna(F, A, B, { pozice: osy, pocet: 6, sirka: 1.15, rady: [[z(5.0), z(7.3)]], sklo: SKLO, ram: BILA, ramS: 0.18, parapet: true, pricle: BILA });
  for (const u of osy) {                                                                 // tmavě červené kartuše
    const a = bod(u - 0.55, 0.06), b = bod(u + 0.55, 0.06);
    K.stit(F, a, b, z(7.55), 0.55, ORN, 'pul', { tl: 0.12, od: 0, rimsa: false });
  }
  K.rimsa(F, [bod(0, 0), bod(FL, 0), bod(FL, -0.5), bod(0, -0.5)], z(8.25), 0.4, 0.15, BILA);
  // 2. patro: režné cihly mezi okny
  K.profil(F, A, B, [[0.1, z(8.65)], [FL - 0.1, z(8.65)], [FL - 0.1, z(11.35)], [0.1, z(11.35)]], 0.03, CIHLA);
  K.okna(F, bod(0, 0.05), bod(FL, 0.05), { pozice: osy, pocet: 6, sirka: 1.15, rady: [[z(8.9), z(10.9)]], sklo: SKLO, ram: BILA, ramS: 0.2, parapet: false, pricle: BILA });
  K.pasy(F, A, B, H0, z(8.2), 0.45, K.sv(RUZ, 0.93));

  // ===== 3) střecha: strmá červená valba podél ulice, uprostřed volutový štít =====
  const tA = Math.min(FA[1], FB[1]), tB = Math.max(FA[1], FB[1]);
  K.sedlo(F, sF + 0.1, sB, Math.max(tA, tMin), Math.min(tB, tMax), E, 6.2, TASKY, { osa: 't', valba: [3.2, 3.2], presah: 0.35 });
  // balustráda nad římsou po stranách štítu
  for (const [u0, u1] of [[0.6, uc - 2.5], [uc + 2.5, FL - 0.6]]) K.balustrada(F, bod(u0, 0.05), bod(u1, 0.05), E, 0.75, BILA, { krok: 0.3 });
  // štít: hmota za ním, okna, nápis, oválné okénko, volutový obrys
  {
    const w = 4.8, a = bod(uc - w / 2, 0.15), b = bod(uc + w / 2, 0.15);
    K.hranol(F, K.ccw([a, b, bod(uc + w / 2, -3.4), bod(uc - w / 2, -3.4)]), E - 0.3, z(15.0), RUZ, { vicko: false });
    K.sedlo(F.sub(...bod(uc, -2.0), ang - Math.PI / 2), -1.6, 1.6, -w / 2 - 0.1, w / 2 + 0.1, z(15.0), 3.6, TASKY, { osa: 's', presah: 0.15, stit: false });
    K.okna(F, a, b, { pocet: 2, sirka: 1.05, okraj: 1.1, rady: [[z(12.6), z(14.3)]], sklo: SKLO, ram: BILA, ramS: 0.15, parapet: false });
    K.stit(F, a, b, z(14.9), 4.2, RUZ, 'vlna', { tl: 0.45, od: -0.3, lem: BILA });
    K.okna(F, bod(0, 0.2), bod(FL, 0.2), { pozice: [uc], pocet: 1, sirka: 0.45, rady: [[z(17.2), z(17.7)]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
    K.profil(F, a, b, [[1.4, z(15.6)], [w - 1.4, z(15.6)], [w - 1.4, z(16.1)], [1.4, z(16.1)]], 0.05, BILA, { od: 0.2 });
    K.pilastry(F, a, b, [0.35, w - 0.35], 0.55, 0.35, E, z(16.0), BILA);
  }
  // obloukové vikýře ve dvou řadách (fotka 02: dole nad krajními osami, nahoře o kus dovnitř)
  for (const [u, k, h] of [[osy[0] + 0.2, -1.0, z(12.4)], [osy[5] - 0.2, -1.0, z(12.4)], [osy[1] - 0.2, -3.0, z(14.6)], [osy[4] + 0.2, -3.0, z(14.6)]]) {
    const G = F.sub(...bod(u, k), ang - Math.PI / 2);                                      // +s vikýře = ven z průčelí
    K.box(G, -1.6, 0.3, -0.7, 0.7, h, h + 1.5, RUZ);
    K.okna(G, [0.32, -0.7], [0.32, 0.7], { pocet: 1, sirka: 0.8, rady: [[h + 0.2, h + 1.1]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
    K.rotace(G, -0.6, 0, h + 1.5, [[0.95, 0], [0.75, 0.4], [0.05, 0.7]], 6, TASKY, { buf: 'R' });
  }
  // komíny
  for (const [u, k] of [[1.4, -6.5], [FL - 1.6, -6.5], [uc, -8.5]]) {
    const c = bod(u, k); K.box(F.sub(c[0], c[1], ang), -0.45, 0.45, -0.35, 0.35, z(15.5), z(18.6), '#cdb4a6', { top: '#4f4642' });
  }
}
