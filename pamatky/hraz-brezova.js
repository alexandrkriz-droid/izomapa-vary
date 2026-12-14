// Hráz vodní nádrže Březová na Teplé (betonová tížná hráz, po koruně silnice č. 20). Modelář: modelar-c.
// Podle ortofota ČÚZK (orto_70m.jpg, 10 px/m, střed = bod: koruna se silnicí, světlý vzdušní líc pod korunou,
// dvě strojovny s červenohnědou střechou na koncích vzdušního líce, dvě vyhlídkové výspy s lampami na návodní straně)
// a fotek z Commons (02, 03: vzdušní zábradlí z pilířů s obloukovými poli a bílými svislými příčlemi; 05: koruna se
// silnicí, plné betonové zábradlí a vysoké lampy; 06: kamenné obložení břehu). Laser: koruna ~434 m n. m., hladina pod
// hrází ~410 m – terén mapy ale propad pod hrází nemá (obě strany ±1 m), proto koruna leží na terénu mapy (silnice a auta
// mapy zůstávají vidět) a vzdušní líc je jen světlý betonový pás jako na ortofotu. Model nahrazuje obecný šedý blok hráze
// z dat (Overture „dam“, v jsonu ručně jako budovy[0]), který zakrýval silnici.
// Rámec K.F (rám ručně): s podél koruny (+s ≈ VSV), t napříč (+t k nádrži = SSZ, −t po vodě = JJV), t = 0 osa silnice.
export default function (M, K) {
  const F = K.F;
  const BETON = '#c4c1b8', BETON2 = '#aeaba2', BETON3 = '#d6d3ca', BILA = '#e9e7e0', OMITKA = '#d8c89a', STRECHA = '#8d4a36',
    KAMEN = '#8f877a', LAMPA = '#cfd2d4', CHODNIK = '#b9b6ad';
  const z = (s, t) => K.vyskaF(F, s, t);
  const S0 = -82, S1 = 69, KR0 = -48, KR1 = 51;               // koruna i se sypanými konci; betonová hráz mezi strojovnami
  // kus po délce koruny (s0..s1) jako kvádr sledující terén: t0..t1, výška dh0..dh1 nad terénem v ose silnice
  const pas = (s0, s1, t0, t1, dh0, dh1, col, krok = 5) => {
    for (let s = s0; s < s1 - 0.01; s += krok) {
      const e = Math.min(s1, s + krok), m = (s + e) / 2, h = Math.max(z(m, 0), z(m, t0), z(m, t1));
      K.box(F, s, e + 0.02, t0, t1, h + dh0, h + dh1, col);
    }
  };

  // ---------- chodníky a zábradlí na koruně ----------
  pas(S0, S1, 3.5, 7.3, -0.6, 0.18, CHODNIK);                                   // návodní chodník
  pas(S0, S1, -4.7, -3.5, -0.6, 0.18, CHODNIK);                                 // vzdušní chodník
  pas(S0, S1, 7.3, 7.8, -2.0, 1.15, BETON);                                     // plné betonové zábradlí k nádrži
  pas(S0, S1, 7.25, 7.85, 1.05, 1.2, BETON3);                                   // madlo / hlava zábradlí
  // návodní líc: svislá betonová stěna pod zábradlím do vody
  for (let s = S0; s < S1; s += 5) { const h = z(s + 2.5, 0); K.quad('X', F, [s, 7.8, h - 2.5], [s + 5, 7.8, h - 2.5], [s + 5, 7.8, h - 0.4], [s, 7.8, h - 0.4], BETON2); }

  // vzdušní zábradlí (foto 02, 03): pilíře, nad poli obloukové překlady, mezi nimi bílé svislé příčle
  {
    const t0 = -5.1, t1 = -4.7, krok = 3.0;
    pas(KR0, KR1, t0, t1, -0.6, 0.25, BETON);                                   // sokl zábradlí
    for (let s = KR0; s <= KR1 + 0.01; s += krok) {
      const h = z(s, 0);
      K.box(F, s - 0.25, s + 0.25, t0 - 0.05, t1 + 0.05, h, h + 1.45, BETON3);    // pilíř
      if (s + krok > KR1 + 0.01) break;
      const hh = z(s + krok / 2, 0), G = F.sub(s, (t0 + t1) / 2, 0);
      for (let k = 0; k < 6; k++) {                                              // oblouk z 6 dílů
        const a0 = Math.PI * k / 6, a1 = Math.PI * (k + 1) / 6, r = (krok - 0.5) / 2, c = krok / 2;
        K.tram(G, [c - Math.cos(a0) * r, 0, hh + 1.0 + Math.sin(a0) * 0.35], [c - Math.cos(a1) * r, 0, hh + 1.0 + Math.sin(a1) * 0.35], 0.18, 0.3, BETON3);
      }
      K.box(F, s + 0.25, s + krok - 0.25, t0, t1, hh + 1.38, hh + 1.5, BETON3);  // horní hrana mezi pilíři
      for (let q = 0.65; q < krok - 0.5; q += 0.42) K.box(F, s + q - 0.04, s + q + 0.04, -4.95, -4.85, hh + 0.25, hh + 1.05, BILA);
    }
    pas(S0, KR0, t0, t1, -0.6, 1.1, BETON);                                     // na sypaných koncích plné
    pas(KR1, S1, t0, t1, -0.6, 1.1, BETON);
  }

  // ---------- vzdušní líc: světlý betonový pás pod korunou (ortofoto), ukloněný ke strojovnám ----------
  for (let s = KR0 + 6; s < KR1 - 6; s += 3) {
    const e = Math.min(KR1 - 6, s + 3), ta = -5.1, tb = -10.5 - 1.5 * Math.abs((s - 2) / 45);
    // terén mapy pod lícem je skoro rovný: pás nad terénem (horní hrana nad korunou i terénem, pata těsně nad terénem)
    const h0 = Math.max(z(s, 0), z(s, ta)) + 0.3, h1 = Math.max(z(e, 0), z(e, ta)) + 0.3, p0 = z(s, tb) + 0.08, p1 = z(e, tb) + 0.08;
    K.quad('X', F, [e, ta, h1], [s, ta, h0], [s, tb, p0], [e, tb, p1], K.mix(BETON, BETON2, K.hash(s, 3) * 0.6));
    K.quad('X', F, [s, ta, h0], [e, ta, h1], [e, tb, p1], [s, tb, p0], K.mix(BETON, BETON2, K.hash(s, 3) * 0.6));
  }
  // dilatační spáry na líci
  for (let s = KR0 + 9; s < KR1 - 6; s += 9) { const tb = -10.5 - 1.5 * Math.abs((s - 2) / 45); K.tram(F, [s, -5.15, Math.max(z(s, 0), z(s, -5.1)) + 0.34], [s, tb, z(s, tb) + 0.12], 0.14, 0.05, BETON2); }

  // ---------- strojovny / šoupátkové domky na koncích vzdušního líce (ortofoto: červenohnědé valbové střechy) ----------
  for (const [s0, s1, t0, t1] of [[-48.5, -36.5, -15.0, -5.3], [39.0, 51.0, -16.0, -5.3]]) {
    const h = Math.min(z(s0, 0), z(s1, 0)), hd = Math.min(z(s0, t0), z(s1, t0), h);
    const P = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
    K.hranol(F, P, hd - 1.5, h + 0.6, KAMEN, { vicko: false });                // kamenný sokl k vodě
    K.hranol(F, P, h + 0.6, h + 3.6, OMITKA, { vicko: false });
    K.rimsa(F, P, h + 3.5, 0.25, 0.2, BETON3);
    K.valba(F, s0, s1, t0, t1, h + 3.75, 2.0, STRECHA, { presah: 0.4 });
    // okna na jižní (vzdušní) a bočních stranách
    K.okna(F, [s0, t0], [s1, t0], { rozestup: 2.6, okraj: 1.6, sirka: 1.0, rady: [[h + 1.4, h + 2.9]], sklo: '#3c4754', ram: BETON3, ramS: 0.12, parapet: false });
    K.okna(F, [s0, t1], [s0, t0], { rozestup: 2.8, okraj: 1.8, sirka: 1.0, rady: [[h + 1.4, h + 2.9]], sklo: '#3c4754', ram: BETON3, ramS: 0.12, parapet: false });
    K.okna(F, [s1, t0], [s1, t1], { rozestup: 2.8, okraj: 1.8, sirka: 1.0, rady: [[h + 1.4, h + 2.9]], sklo: '#3c4754', ram: BETON3, ramS: 0.12, parapet: false });
  }

  // ---------- vyhlídkové výspy s lampami na návodní straně ----------
  for (const [sa, sb] of [[-46, -37], [39.5, 48.5]]) {
    const h = z((sa + sb) / 2, 0);
    K.box(F, sa, sb, 7.3, 10.6, h - 2.5, h + 0.18, CHODNIK);
    K.box(F, sa - 0.25, sb + 0.25, 10.6, 11.1, h - 2.5, h + 1.15, BETON);
    K.box(F, sa - 0.25, sa + 0.25, 7.8, 10.6, h + 0.18, h + 1.15, BETON);
    K.box(F, sb - 0.25, sb + 0.25, 7.8, 10.6, h + 0.18, h + 1.15, BETON);
    K.quad('X', F, [sa, 11.1, h - 2.5], [sb, 11.1, h - 2.5], [sb, 11.1, h - 0.4], [sa, 11.1, h - 0.4], BETON2);
    // dvě vysoké lampy (foto 05): štíhlý sloup, nahoře svítidlo
    for (const s of [sa + 1.2, sb - 1.2]) {
      K.valec(F, s, 9.9, 0.16, h, h + 8.5, 6, LAMPA);
      K.box(F, s - 0.25, s + 0.25, 9.6, 10.2, h + 8.5, h + 9.0, LAMPA, { aw: [1, 1, 0, 0] });
    }
  }
  // lampy i na vzdušní straně u strojoven (foto 05 – po obou stranách silnice)
  for (const s of [-36, 38.5]) { const h = z(s, 0); K.valec(F, s, -4.1, 0.16, h, h + 8.5, 6, LAMPA); K.box(F, s - 0.25, s + 0.25, -4.4, -3.8, h + 8.5, h + 9.0, LAMPA, { aw: [1, 1, 0, 0] }); }
}
