// Kostel sv. Urbana, Rybáře (pozdně gotický, empírově upraven 1832–33, obnoven po roce 2009). Modelář: modelar-x.
// Podle fotek z Commons (01 jih, 04 od JZ, 05 západní průčelí se schodištěm, 06 sever), ortofota ČÚZK (půdorys, věž
// u západního štítu) a textu Wikipedie (jednolodní kostel s téměř čtvercovou lodí a polygonálním kněžištěm).
// Okrová omítka, bílý sokl, břidlicové valbové střechy, hranolová věž vyrůstající ze západního průčelí (líc věže v líci
// průčelí, nad okapem trojúhelníkový štítek), osmiboká zvonovitá stříška s křížem. Na západě dlouhé kamenné schodiště
// z kopce s bílými pilíři nahoře. Laser (5 m) je kvůli kopci a starému náletu nízko: okap ~5 m, hřeben ~8,5 m, věž ~12,6 m + stříška a kříž (~15,5 m) podle fotek.
// Rámec F: +s ≈ východ (kněžiště), +t ≈ sever (K.F otočený o 180°).
export default function (M, K) {
  const F = K.F.sub(0, 0, Math.PI), DNO = K.dno;
  const ZED = '#d6b05a', ZED2 = '#cfa851', LEM = '#e2c579', SOKL = '#d4d0c4', BRID = '#3e4550', BRID2 = '#454c57';
  const SKLO = '#3b4654', RAM = '#ece6d4', KAMEN = '#a39d90', KAMEN2 = '#bdb7a8';
  const E = 5.0;                                                  // okap lodi i kněžiště
  const S0 = -7.06, S1 = 3.2, T0 = -4.9, T1 = 4.9;               // loď
  const zed = (A, B, h0, h1, col) => K.quad('X', F, [...A, h0], [...B, h0], [...B, h1], [...A, h1], col);
  const okno = (A, B, u, h0, h1, w, o = {}) => K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [[h0, h1]], sklo: SKLO, ram: RAM, ramS: 0.14, parapet: false, pricle: RAM, ...o });

  // ===== loď =====
  const PL = [[S0, T0], [S1, T0], [S1, T1], [S0, T1]];
  K.hranol(F, PL, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(F, PL, 0.5, E, ZED, { vicko: false });
  K.rimsa(F, PL, E - 0.35, 0.35, 0.22, LEM);
  okno([S0, T0], [S1, T0], 6.3, 1.7, 3.7, 1.25);                  // jižní okno
  okno([S1, T1], [S0, T1], 4.4, 1.7, 3.7, 1.25);                  // severní okno
  K.valba(F, S0, S1, T0, T1, E, 3.5, BRID, { valba: [3.6, 4.4], presah: 0.35 });

  // ===== polygonální kněžiště =====
  const PK = [[S1 - 0.3, -2.9], [5.42, -2.88], [7.06, -1.21], [7.04, 1.51], [5.31, 3.15], [S1 - 0.3, 3.14]];
  for (let i = 0; i < PK.length - 1; i++) { zed(PK[i], PK[i + 1], DNO, 0.5, SOKL); zed(PK[i], PK[i + 1], 0.5, E, ZED2); }
  {
    const R = K.odsad(PK, 0.32), top = E + 2.2, rid0 = [S1 - 1.2, 0.1], rid1 = [4.75, 0.1], hE = E - 0.2;
    K.rimsa(F, PK, E - 0.35, 0.35, 0.22, LEM);
    // R je proti směru hodin jako PK: 0 JZ, 1 J-JV, 2 JV, 3 SV, 4 S-SV, 5 SZ
    K.quad('R', F, [R[0][0] - 1.2, R[0][1], hE], [...R[1], hE], [...rid1, top], [...rid0, top], BRID2);
    K.tri('R', F, [...R[1], hE], [...R[2], hE], [...rid1, top], BRID2);
    K.tri('R', F, [...R[2], hE], [...R[3], hE], [...rid1, top], BRID2);
    K.tri('R', F, [...R[3], hE], [...R[4], hE], [...rid1, top], BRID2);
    K.quad('R', F, [...R[4], hE], [R[5][0] - 1.2, R[5][1], hE], [...rid0, top], [...rid1, top], BRID2);
  }

  // ===== věž ze západního průčelí =====
  const v0 = S0, v1 = S0 + 3.2, w = 1.6, EV = 12.6, PV = [[v0, -w], [v1, -w], [v1, w], [v0, w]];
  K.hranol(F, PV, E - 0.5, EV, ZED, { vicko: BRID });
  K.box(F, v0 - 0.12, v0, -w, w, 0.5, E, ZED);                    // mělký rizalit v průčelí pod věží
  K.rimsa(F, PV, 8.6, 0.25, 0.15, LEM);
  K.rimsa(F, PV, EV - 0.4, 0.4, 0.3, LEM);
  K.stit(F, [v0 - 0.1, w + 0.15], [v0 - 0.1, -w - 0.15], E, 0.9, ZED, 'troj', { tl: 0.25, od: 0, lem: LEM });
  for (let i = 0; i < 4; i++) {
    const A = PV[i], B = PV[(i + 1) % 4];
    K.okna(F, A, B, { pozice: [1.6], pocet: 1, sirka: 0.85, rady: [[9.7, 11.3]], oblouk: 'pul', sklo: '#2c333c', ram: LEM, ramS: 0.12, parapet: true, pricle: RAM });
  }
  // osmiboká zvonovitá stříška, makovice a kříž
  K.rotace(F, (v0 + v1) / 2, 0, EV, [[1.75, 0], [1.6, 0.35], [1.25, 0.8], [0.7, 1.15], [0.2, 1.3], [0.05, 1.35]], 8, BRID, { rot: Math.PI / 8 });
  K.koule(F, (v0 + v1) / 2, 0, EV + 1.3, 0.12, '#8a8f8c');
  K.kriz(F, (v0 + v1) / 2, 0, EV + 1.5, 1.1, '#5c5f60');

  // ===== západní průčelí: portál s lunetou, lizény =====
  const A0 = [S0 - 0.12, w], B0 = [S0 - 0.12, -w];
  K.dvere(F, A0, B0, w, 1.35, 2.5, { barva: '#4a3a2c', ram: RAM, ramS: 0.12 });
  K.okna(F, A0, B0, { pozice: [w], pocet: 1, sirka: 1.35, rady: [[2.65, 3.0]], oblouk: 'pul', sklo: '#c9a24f', ram: null, parapet: false, sviti: 0 });   // slepá luneta
  K.pilastry(F, [S0, T1], [S0, T0], [0.3, T1 - T0 - 0.3], 0.6, 0.06, 0.5, E - 0.35, LEM);

  // ===== schodiště z kopce na západě, zídky, bílé pilíře =====
  const sw = 2.0, dl = 7.5, s0 = S0 - 0.3, s1 = s0 - dl;
  const hd = Math.min(0, K.vyskaF(F, s1, 0));
  K.box(F, s0 - 0.6, S0, -sw - 0.4, sw + 0.4, DNO, 0.12, KAMEN2);   // podesta
  K.schody(F.sub(s0 - 0.6 - dl, 0, 0), 0, dl, -sw, sw, hd, 0.12, 14, KAMEN);
  for (const t of [sw + 0.2, -sw - 0.2]) {
    K.tram(F, [s0 - 0.6, t, 0.5], [s0 - 0.6 - dl, t, hd + 0.5], 0.35, 0.7, KAMEN2);
    K.box(F, s0 - 0.95, s0 - 0.3, t - 0.3, t + 0.3, 0, 3.1, '#e3e0d6');
  }
}
