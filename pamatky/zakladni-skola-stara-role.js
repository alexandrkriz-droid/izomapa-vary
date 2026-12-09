// Základní škola Stará Role (Školní 310). Modelář: modelar-s.
// Podle fotek z Commons „Stará Role základní Škola leden 2024 (1)“ (severovýchodní nároží z křižovatky), „Zs stara role“
// (totéž nároží v roce 2010, ještě okrová s reliéfem) a „(2)“ (z dálky od severozápadu), ortofota ČÚZK a laseru DMP 1G
// (hlavní křídlo hřeben ~19 m, střední vyšší část se strmou valbou ~21 m, jižní křídlo ~17 m nad terénem).
// Půdorys L: hlavní křídlo podél Školní (s −33,5..33,5, hloubka 18 m) s vyšší střední částí do ulice a křídlo na
// východním konci k jihu (s −33,5..−23, t až 22,4). Tři podlaží, světlá šedobéžová omítka, okna v pásech střídaná se
// světlými poli, šedý sokl, nízké valbové střechy z červenohnědého plechu, střední část se strmou vínovou valbou.
// Dvorní strany (k jihozápadu, vidět z mapy) bez fotek: dopočítané ve stylu uliční a východní fasády. Nápisy vynechány.
// Rámec K.F: s k západo-severozápadu (−33,5 = východní konec), t k jiho-jihozápadu (−22,4 = ulice, 22,4 = jižní konec křídla).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const ZED = '#d7cfbe', PAN = '#ece7da', SOKL = '#8d939a', STR = '#97523e', STR2 = '#87413a', SKLO = '#44505c', RAM = '#f4f2ec', KOMIN = '#a8927d';
  const RADY = [[1.6, 3.8], [5.5, 7.7], [9.4, 11.6]], E = 13.3;
  // pás oken: světlý podklad řady a okna se sloupkem střídaná se světlými poli
  const pas = (A, B, o = {}) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ok = o.okraj ?? 1.4, rz = o.rozestup ?? 2.7, w = o.sirka ?? 1.25;
    const n = o.pocet ?? Math.max(1, Math.floor((L - 2 * ok - w) / rz) + 1), sp = n > 1 ? (o.pocet ? (L - 2 * ok - w) / (n - 1) : rz) : 0;
    const a0 = (L - sp * (n - 1)) / 2;
    const poz = Array.from({ length: n }, (_, i) => a0 + i * sp).filter((u) => !(o.vynech && o.vynech(u)));
    for (const [h0, h1] of o.rady || RADY) {
      for (const u of poz) K.profil(F, A, B, [[u - w / 2 - 0.2, h0 - 0.25], [u + w / 2 + (o.panel ?? 1.1), h0 - 0.25], [u + w / 2 + (o.panel ?? 1.1), h1 + 0.2], [u - w / 2 - 0.2, h1 + 0.2]], 0.04, PAN, { od: 0.0 });
      K.okna(F, A, B, { pozice: poz, pocet: poz.length, rady: [[h0, h1]], sirka: w, sklo: SKLO, ram: RAM, ramS: 0.07, pricle: RAM, parapet: false, sviti: 0.3, od: 0.06 });
    }
    return poz;
  };
  const strecha = (P) => K.rimsa(F, P, E - 0.35, 0.35, 0.45, '#e2ddd2', { top: STR });

  // ---------- hlavní křídlo ----------
  const s0 = -33.5, s1 = 33.5, tU = -21.6, tD = -3.7;
  const HP = [[s0, tU], [s1, tU], [s1, tD], [s0, tD]];
  K.hranol(F, HP, D, 0.7, SOKL, { vicko: false });
  K.hranol(F, HP, 0.7, E, ZED, { vicko: false });
  strecha(HP);
  // ulice (sever): dvě části po stranách vyšší střední části, nízká okna suterénu
  for (const [a, b] of [[[s0 + 0.0, tU], [-8.8, tU]], [[8.6, tU], [s1, tU]]]) {
    pas(a, b, { okraj: 1.6 });
    K.okna(F, a, b, { rozestup: 2.7, okraj: 1.6, sirka: 1.0, rady: [[-0.55, 0.35]], sklo: SKLO, ram: null, parapet: false, sviti: 0 });
  }
  // dvůr (jih): pás oken po celé délce (bez úseku u křídla), vchod se stříškou
  pas([s1, tD], [-23.0, tD], { okraj: 1.6, rady: RADY.slice(1) });
  pas([s1, tD], [-23.0, tD], { okraj: 1.6, rady: RADY.slice(0, 1), vynech: (u) => u > 25.6 && u < 29.4 });
  K.dvere(F, [s1, tD], [-23.0, tD], 27.5, 2.4, 2.9, { barva: '#5d6a73', ram: PAN, ramS: 0.2 });
  K.box(F, 3.5, 8.5, tD, tD + 1.8, 3.2, 3.4, '#7d8388', { top: '#9aa0a4' });
  // východní čelo (s −33,5) a navazující východní strana křídla: u severního nároží slepý pilíř
  pas([s0, 22.4], [s0, tU], { okraj: 1.6, vynech: (u) => u > 36.2 });
  // západní čelo
  pas([s1, tU], [s1, tD], { okraj: 2.2, rozestup: 3.0 });
  K.sedlo(F, s0, s1, tU, tD, E, 5.3, STR, { valba: true, presah: 0.45 });
  for (const s of [-18, 21]) K.box(F, s - 0.45, s + 0.45, -9.0, -8.2, E + 2.5, E + 6.4, KOMIN, { top: K.sv(KOMIN, 0.7) });

  // ---------- vyšší střední část do ulice ----------
  { const a = -8.8, b = 8.6, t0 = -22.4, t1 = -10.5, P = [[a, t0], [b, t0], [b, t1], [a, t1]];
    K.hranol(F, P, D, 0.7, SOKL, { vicko: false });
    K.hranol(F, P, 0.7, E + 0.4, ZED, { vicko: false });
    K.rimsa(F, P, E + 0.05, 0.35, 0.45, '#e2ddd2', { top: STR2 });
    // ulice: husté úzké okno schodišťové haly v pásech, vstup uprostřed se stříškou
    pas([a, t0], [b, t0], { okraj: 1.4, rozestup: 1.65, sirka: 1.0, panel: 0.45 });
    K.dvere(F, [a, t0], [b, t0], 8.7, 2.4, 2.9, { barva: '#5d6a73', ram: PAN, ramS: 0.25, h0: -0.6 });
    K.box(F, -2.2, 2.2, t0 - 1.8, t0, 3.0, 3.25, '#7d8388', { top: '#9aa0a4' });
    K.schody(F.sub(0, t0, Math.PI / 2), -1.6, 0, -1.9, 1.9, K.vyskaF(F, 0, t0 - 1.6) - 0.2, -0.6, 3, SOKL);
    pas([b, t0], [b, t1 + 0.1], { okraj: 0.6, pocet: 1, rady: RADY });
    pas([a, t1 + 0.1], [a, t0], { okraj: 0.6, pocet: 1, rady: RADY });
    K.sedlo(F, a, b, t0, t1, E + 0.4, 7.0, STR2, { valba: true, presah: 0.45 }); }

  // ---------- jižní křídlo na východním konci ----------
  { const a = -33.5, b = -23.0, t0 = tD, t1 = 22.4, P = [[a, t0 - 0.5], [b, t0 - 0.5], [b, t1], [a, t1]];
    K.hranol(F, P, D, 0.7, SOKL, { vicko: false });
    K.hranol(F, P, 0.7, E, ZED, { vicko: false });
    strecha(P);
    pas([b, t0], [b, t1], { okraj: 1.6 });                                  // dvorní (západní) strana
    pas([b, t1], [a, t1], { okraj: 1.6, rozestup: 3.0 });                     // jižní čelo
    K.sedlo(F, a, b, -12.0, t1, E, 3.0, STR, { osa: 't', valba: [0, 5.25], presah: 0.45, stit: false });
    K.box(F, -28.7, -27.8, 14.0, 14.8, E + 1.5, E + 4.6, KOMIN, { top: K.sv(KOMIN, 0.7) }); }
}
