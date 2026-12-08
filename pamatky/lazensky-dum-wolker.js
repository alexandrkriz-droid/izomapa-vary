// Lázeňský dům Wolker (Tržiště 35/19), přestavba K. Ernstberger kolem 1930; samostatně stojící blok mezi Tržištěm a terasou
// Vřídelní kolonády. Bývalé sousední domy (Bílý lev čp. 36 na JZ, dům na SV) jsou zbořené, proto jsou JZ i SV stěna slepé štítové
// zdi. Model podle fotek z Commons (05: pohled ze zámecké věže na SV stěnu a průčelí do Tržiště, 01: JZ stěna (velkoplošná reklama se nekreslí)
// a zadní průčelí k Vřídelní kolonádě, fotky Atlanticu 01/04/09 se stejnou stěnou v pozadí), ortofota a laseru DMP 1G
// (střecha 24.4–25.9 m, schodišťová nástavba ~26 m).
// Rámec K.F: +s = k JZ (stánek U Bílého lva, hlavní pohled mapy), −t = k SZ (ulice Tržiště), +t = k JV (Vřídelní kolonáda).
// Pozor: fotka na Wikidatech (žlutý dům s vikýři) je jiný dům, Tržiště č. o. 35 na protější straně.
export default function (M, K) {
  const F = K.F;
  const ZED = '#dccbc2', ZED2 = '#d2c0b7', TRIM = '#ece3d9', SOKL = '#9a8c83', SKLO = '#4a5562', SKLO2 = '#343c47';
  const STRECHA = '#8a503f', STRECHA2 = '#7c665c', PLECH = '#6b6e72', KOV = '#3a3a3c';
  const STENA = '#e2d4cc';
  const E = 20.5, HT = 25.1, KM = 3.0;               // okap, plochý vršek mansardy, odsazení mansardy

  const P = [[-9.69, -9.23], [9.2, -8.47], [9.69, 9.23], [-8.39, 9.23]];   // N, W, S, E roh (z dat)
  const [N, Wr, S, Er] = P;
  const ULICE = { A: N, B: Wr }, JZ = { A: Wr, B: S }, ZADNI = { A: S, B: Er }, SV = { A: Er, B: N };
  const RADY = [[5.5, 7.3], [8.7, 10.5], [11.9, 13.7], [15.1, 16.9], [18.2, 19.8]];
  const smer = (W) => { const L = Math.hypot(W.B[0] - W.A[0], W.B[1] - W.A[1]); return { L, d: [(W.B[0] - W.A[0]) / L, (W.B[1] - W.A[1]) / L] }; };
  const bod = (W, u, k = 0) => { const { d } = smer(W); return [W.A[0] + d[0] * u + d[1] * k, W.A[1] + d[1] * u - d[0] * k]; };   // k > 0 ven

  // ===== 1) hmota
  K.hranol(F, P, K.dno, 0.8, SOKL, { vicko: false });
  K.hranol(F, P, 0.8, E, ZED, { vicko: false });
  K.rimsa(F, P, 4.5, 0.35, 0.15, TRIM);
  K.rimsa(F, P, E - 0.5, 0.5, 0.45, TRIM);

  // ===== 2) průčelí do Tržiště (SZ): obchody v přízemí, 5 pater, lizény s medailony, balkony v krajní ose u SV rohu
  {
    const { L } = smer(ULICE), poz = [1.6, 4.5, 7.4, 10.3, 13.2, 16.1].map((u) => u * L / 18.9);
    K.okna(F, ULICE.A, ULICE.B, { pozice: [2.2, 6.6, 11.0, 15.4], pocet: 4, sirka: 3.2, rady: [[0.5, 3.9]], sklo: SKLO2, ram: '#5b5048', ramS: 0.2, parapet: false, sviti: 0.6 });
    K.okna(F, ULICE.A, ULICE.B, { pozice: poz, pocet: 6, sirka: 1.25, rady: RADY, sklo: SKLO, ram: TRIM, ramS: 0.14, parapet: true, pricle: TRIM });
    K.pilastry(F, ULICE.A, ULICE.B, [0.35, 3.05, 5.95, 8.85, 11.75, 14.65, 17.55].map((u) => u * L / 18.9), 0.45, 0.1, 4.9, E - 0.6, TRIM);
    for (const h of [7.8, 11.0, 14.2]) for (const u of [5.95, 11.75]) {          // medailony mezi okny
      const [s, t] = bod(ULICE, u * L / 18.9, 0.12); K.box(F.sub(s, t), -0.3, 0.3, -0.3, 0.3, h, h + 0.6, TRIM);
    }
    for (const h of [8.5, 11.7, 14.9]) {                                            // balkony v ose u rohu
      const G = F.sub(...bod(ULICE, poz[0]), Math.atan2(smer(ULICE).d[1], smer(ULICE).d[0]));
      K.box(G, -1.0, 1.0, -0.9, 0, h - 0.2, h, TRIM);
      K.balustrada(G, [-1.0, -0.85], [1.0, -0.85], h, 0.9, KOV, { krok: 0.22, sokl: false });
    }
  }

  // ===== 3) zadní průčelí k Vřídelní kolonádě (JV): okna, balkony, arkádové lodžie u V rohu
  {
    const { L } = smer(ZADNI), poz = [1.6, 4.5, 7.4, 10.3, 13.2, 16.4];
    K.okna(F, ZADNI.A, ZADNI.B, { pozice: poz, pocet: 6, sirka: 1.2, rady: [[1.0, 3.6]], oblouk: 'pul', sklo: SKLO2, ram: TRIM, ramS: 0.15, parapet: false });
    K.okna(F, ZADNI.A, ZADNI.B, { pozice: poz, pocet: 6, sirka: 1.2, rady: RADY, sklo: SKLO, ram: TRIM, ramS: 0.13, parapet: true, vynech: [5] });
    K.okna(F, ZADNI.A, ZADNI.B, { pozice: [16.4], pocet: 1, sirka: 1.9, rady: RADY.slice(0, 4), oblouk: 'pul', sklo: '#3a3f47', ram: TRIM, ramS: 0.2, parapet: false });   // lodžie
    K.pilastry(F, ZADNI.A, ZADNI.B, [0.3, 15.0, L - 0.3], 0.5, 0.15, 4.9, E - 0.6, TRIM);
    for (const h of [8.4, 11.6, 14.8]) {
      const G = F.sub(...bod(ZADNI, poz[1]), Math.atan2(smer(ZADNI).d[1], smer(ZADNI).d[0]));
      K.box(G, -1.1, 1.1, -1.0, 0, h - 0.25, h, TRIM);
      K.balustrada(G, [-1.1, -0.95], [1.1, -0.95], h, 0.9, KOV, { krok: 0.22, sokl: false });
    }
  }

  // ===== 4) slepé štítové zdi: SV s lizénami a slepými okny (foto 05), JZ k divákovi jednobarevná, bez reklamy a bez oken
  {
    const { L } = smer(SV);
    K.pilastry(F, SV.A, SV.B, [0.3, L / 3, 2 * L / 3, L - 0.3], 0.6, 0.08, 0.8, E - 0.6, ZED2);
    K.okna(F, SV.A, SV.B, { pozice: [L / 6, L / 2, 5 * L / 6], pocet: 3, sirka: 1.4, rady: [[6.5, 8.4], [10.5, 12.4], [14.5, 16.4]], sklo: K.sv(ZED, 0.92), ram: null, parapet: false, sviti: 0, od: 0.02 });
  }
  {
    const { L } = smer(JZ);
    K.quad('X', F, [...bod(JZ, 0, 0.01), 0.8], [...bod(JZ, L, 0.01), 0.8], [...bod(JZ, L, 0.01), E], [...bod(JZ, 0, 0.01), E], STENA);
    // štítová zeď nad okapem: od ulice po sklonu mansardy, pak rovně až k JV rohu (foto 01)
    K.profil(F, JZ.A, JZ.B, [[0, E], [L, E], [L, HT + 0.3], [KM + 0.3, HT + 0.3], [0, E + 0.4]], 0.45, STENA, { od: -0.44 });
    // velkoplošná reklama na zdi se záměrně nekreslí (přání uživatele): zeď jednobarevná, bez oken
  }

  // ===== 5) mansarda (tašky) na SZ, JV a SV straně, plochý vršek; JZ strana svislá ke štítové zdi
  const I = [[N[0] + KM, N[1] + KM], [Wr[0] - 0.4, Wr[1] + KM], [S[0] - 0.4, S[1] - KM], [Er[0] + KM, Er[1] - KM]];
  const aw = [1, F.P(0, 0, HT)[1], F.P(0, 0, E)[1], 0];
  const pr = 0.3, O = [[N[0] - pr, N[1] - pr], [Wr[0], Wr[1] - pr], [S[0], S[1] + pr], [Er[0] - pr, Er[1] + pr]];
  for (const i of [0, 2, 3]) { const j = (i + 1) % 4; K.quad('R', F, [...O[i], E], [...O[j], E], [...I[j], HT], [...I[i], HT], STRECHA, aw); }
  K.quad('X', F, [...Wr, E], [...S, E], [...I[2], HT], [...I[1], HT], STENA);   // vnitřek za štítovou zdí
  K.deska(F, I, HT, STRECHA2, { buf: 'R' });
  // nízká valbová střecha nad vrškem (laser p90 25.9 m), u štítové zdi štít
  K.sedlo(F, -6.6, 8.9, -5.4, 6.1, HT, 0.9, STRECHA, { valba: [2.5, 0], presah: 0, stit: STENA });
  // prosklený světlík nad schodištěm a dvorkem (ortofoto)
  K.jehlan(F, 1.5, 1.0, 2.6, 0.8, HT + 0.5, HT + 1.4, 4, '#7f9aa8', { buf: 'X', vicko: true });
  // schodišťová nástavba s obloukovou stříškou (foto 05, laser 26.1 m)
  K.box(F, -7.6, -4.4, -4.2, -0.4, HT, HT + 1.8, TRIM);
  K.sedlo(F, -7.6, -4.4, -4.2, -0.4, HT + 1.8, 0.6, PLECH, { osa: 's', presah: 0.1, stit: TRIM, tasky: false });

  // vikýře v mansardě do ulice a do kolonády, na rohu u ulice zaoblený štítek (foto 05)
  const vikyr = (W, u, w, oblouk) => {
    const { d } = smer(W), n = [d[1], -d[0]], [s, t] = bod(W, u, -0.9);
    const G = F.sub(s, t, Math.atan2(-n[0], n[1]));
    K.box(G, -w / 2, w / 2, -1.6, 0.9, E, E + 2.6, TRIM);
    K.okna(G, [w / 2, 0.9], [-w / 2, 0.9], { pocet: 1, sirka: w * 0.6, rady: [[E + 0.6, E + 2.2]], sklo: SKLO, ram: null, parapet: false, od: 0.02 });
    if (oblouk) K.stit(G, [w / 2, 0.92], [-w / 2, 0.92], E + 2.6, 1.1, TRIM, 'pul', { tl: 0.3, od: -0.3, rimsa: false });
    else K.sedlo(G, -w / 2, w / 2, -1.7, 1.0, E + 2.6, 0.7, STRECHA, { osa: 't', presah: 0.1, stit: TRIM, tasky: false });
  };
  for (const u of [4.5, 7.4, 10.3, 13.2]) vikyr(ULICE, u, 1.5, false);
  vikyr(ULICE, 16.2, 2.4, true);
  for (const u of [4.5, 10.3]) vikyr(ZADNI, u, 1.5, false);
  vikyr(ZADNI, 1.8, 2.4, true);

  // komíny
  for (const [s, t] of [[-6.0, 5.0], [3.5, -4.5], [6.0, 4.5]]) K.box(F.sub(s, t), -0.4, 0.4, -0.35, 0.35, HT - 0.5, HT + 1.4, '#b8a49a', { top: '#4e4a45' });
}
