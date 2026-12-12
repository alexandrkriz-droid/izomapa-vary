// Restaurace Pod Kaštanem, Hory č. 37. Modelář: modelar-27a.
// Dvoupodlažní dům se sedlovou střechou (hřeben ZJZ–VSV), na jižním průčelí dva příčné štíty s okny, bílá omítka, oranžová
// okna v patře, přízemí s kamenným obkladem schované pod hlubokou plechovou markýzou zahrádky s dřevěným mřížovým plotem;
// na východě přízemní přístavek (1b82d66a) s pultovou střechou, dveřmi a oknem. Dva nerezové komínové průduchy.
// Podle Alexových fotek (fotky/pod-kastanem-hory: jih se zahrádkou, východ od parkoviště), fotky z Commons 01, ortofota (poloha štítů, markýza) a laseru (hřeben 9,0 m, medián 7,4 m).
// Rámec K.F: s podél domu (+s = VSV), t napříč (+t = SSZ, −t = jižní průčelí k parkovišti).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const ZED = '#e8e5de', KAMEN = '#76675a', STR = '#6d6863', STR2 = '#a04b3b', RAM = '#e2d5bd', DREVOO = '#8a4f2a', ZELENA = '#5ea85a', OBKLAD = '#9a6640', SKLO = '#323a43', PLECH = '#a9adb0';
  const MARK = '#5b636b', DREVO = '#5e4432', SOKL = '#8b8378';
  const S0 = -10.5, S1 = 10.5, T0 = -3.22, T1 = 6.35;        // hlavní dům
  const EH = 5.5, VR = 3.5, TM = (T0 + T1) / 2;                // okap, výška střechy (hřeben 9,0 m)

  for (let s = S0; s <= S1; s += 3) for (let t = T0 - 5; t <= T1; t += 3) K.stromyPryc(F, s, t, 2.2);

  // ---------- hlavní dům ----------
  const P = [[S0, T0], [S1, T0], [S1, T1], [S0, T1]];
  K.hranol(F, P, D, 0.85, OBKLAD, { vicko: false });               // hnědý keramický obklad soklu (fotky Alexe)
  K.hranol(F, P, 0.85, EH, ZED, { vicko: false });
  const okno = (A, B, u, w, h0 = 3.95, h1 = 5.05) => K.okna(F, A, B, { pozice: [u], pocet: 1, rady: [[h0, h1]], sirka: w, sklo: SKLO, ram: RAM, ramS: 0.18, pricle: DREVOO, parapet: true, sviti: 0.3, od: 0.05 });
  // jižní průčelí: přízemí obložené kamenem s velkými okny (pod markýzou), v patře okna; štíty
  { const A = [S0, T0], B = [S1, T0];
    K.profil(F, A, B, [[0.1, 0.4], [14.2, 0.4], [14.2, 3.3], [0.1, 3.3]], 0.06, KAMEN, { od: 0 });
    K.okna(F, A, B, { pozice: [2.0, 4.6, 7.2, 10.6, 12.6], pocet: 5, rady: [[1.0, 2.7]], sirka: 1.5, sklo: SKLO, ram: '#4a3a2e', ramS: 0.1, parapet: false, sviti: 0.5, od: 0.1 });
    K.dvere(F, A, B, 9.0, 1.1, 2.4, { barva: '#4a3a2e', ram: '#3a2e25', ramS: 0.1, od: 0.1 });
    okno(A, B, 3.5, 1.0); okno(A, B, 12.0, 1.0); okno(A, B, 19.6, 0.7); }
  // západní štítová stěna (k divákovi)
  { const A = [S0, T1], B = [S0, T0], L = T1 - T0;
    okno(A, B, 2.6, 1.0); okno(A, B, 6.6, 1.0); okno(A, B, 4.6, 0.8, 1.2, 2.4); okno(A, B, 7.6, 0.8, 1.2, 2.4);
    okno(A, B, L / 2, 0.8, 6.3, 7.2); }
  // severní (zadní) a východní strana jednodušeji
  K.okna(F, [S1, T1], [S0, T1], { rady: [[1.2, 2.4], [3.95, 5.05]], rozestup: 3.4, okraj: 1.8, sirka: 1.0, sklo: SKLO, ram: RAM, ramS: 0.1, parapet: true, sviti: 0.3, od: 0.05 });
  K.okna(F, [S1, T0], [S1, T1], { rady: [[4.0, 5.2]], pozice: [5.0, 6.6], pocet: 2, sirka: 0.9, sklo: SKLO, ram: ZELENA, ramS: 0.16, pricle: DREVOO, parapet: true, sviti: 0.3, od: 0.05 });
  K.okna(F, [S1, T0], [S1, T1], { rady: [[0.95, 2.6]], pozice: [3.0, 7.9], pocet: 2, sirka: 1.0, sklo: SKLO, ram: ZELENA, ramS: 0.16, pricle: DREVOO, parapet: false, sviti: 0.3, od: 0.05 });
  K.rimsa(F, P, EH - 0.15, 0.15, 0.08, '#d8d4cb');
  K.sedlo(F, S0, S1, T0, T1, EH, VR, STR, { presah: 0.45, stit: ZED });

  // ---------- příčné štíty na jižní straně (stejná omítka, trojúhelníkový větrací otvor) ----------
  for (const [sc, w] of [[-1.6, 4.6], [4.6, 4.2]]) {
    const vg = 3.1, t1 = TM - 0.6, tf = T0 - 0.5;                 // štít mírně předsazený, okap hlavní střechy přeruší
    K.box(F, sc - w / 2, sc + w / 2, tf, T0 + 0.1, 3.3, EH, ZED);
    K.box(F, sc - w / 2, sc + w / 2, T0, t1, EH - 0.2, EH, ZED);
    K.sedlo(F, sc - w / 2, sc + w / 2, tf, t1, EH, vg, STR2, { osa: 't', presah: 0.3, stit: ZED });
    const A = [sc - w / 2, tf], B = [sc + w / 2, tf];
    okno(A, B, w / 2, w > 4.4 ? 2.3 : 1.6);
    K.profil(F, A, B, [[w / 2 - 0.4, EH + 1.6], [w / 2 + 0.4, EH + 1.6], [w / 2, EH + 2.2]], 0.04, '#4f7a4a', { od: 0.02 });
  }
  // nerezové komínové průduchy
  for (const [s, t] of [[-6.4, -1.0], [1.6, -1.6]]) { K.valec(F, s, t, 0.22, EH, TM < t ? EH + VR + 0.8 : EH + 2.6 + 1.0, 8, PLECH); K.valec(F, s, t, 0.3, EH + 3.6, EH + 3.75, 8, PLECH); }

  // ---------- východní přízemní přístavek s pultovou střechou ----------
  { const a = 3.85, b = 10.5, t0 = -6.35, t1 = T0;
    const Q = [[a, t0], [b, t0], [b, t1], [a, t1]];
    K.hranol(F, Q, D, 0.85, OBKLAD, { vicko: false });
    K.hranol(F, Q, 0.85, 2.9, ZED, { vicko: false });
    const A = [a, t0], B = [b, t0];
    K.dvere(F, A, B, 2.2, 1.0, 2.25, { barva: DREVOO, ram: '#d9d5cc', ramS: 0.12, od: 0.05 });
    K.okna(F, A, B, { pozice: [5.0], pocet: 1, rady: [[1.0, 2.3]], sirka: 1.3, sklo: SKLO, ram: RAM, ramS: 0.1, pricle: DREVOO, sviti: 0.3, od: 0.05 });
    K.okna(F, [b, t0], [b, t1], { pocet: 1, rady: [[1.0, 2.3]], sirka: 1.0, sklo: SKLO, ram: RAM, ramS: 0.1, sviti: 0.3, od: 0.05 });
    const p = 0.35, h0 = 2.85, h1 = 3.6, PS = [a - p, b + p];
    K.quad('R', F, [PS[0], t0 - p, h0], [PS[1], t0 - p, h0], [PS[1], t1, h1], [PS[0], t1, h1], '#7b6b5e');
    K.quad('X', F, [PS[0], t0 - p, h0 - 0.12], [PS[1], t0 - p, h0 - 0.12], [PS[1], t0 - p, h0], [PS[0], t0 - p, h0], '#6a5c50');
    for (const s of [a - p, b + p]) K.tri('X', F, [s, t0, 2.9], [s, t1, 2.9], [s, t1, h1], ZED); }

  // ---------- markýza zahrádky před přízemím: plechová střecha na sloupcích, dřevěný mřížový plot ----------
  { const a = -8.3, b = 3.75, t0 = -7.7, t1 = T0, hz = 3.45, hp = 2.6;
    K.quad('X', F, [a, t0, hp], [b, t0, hp], [b, t1, hz], [a, t1, hz], MARK);
    K.quad('X', F, [a, t1, hz - 0.05], [b, t1, hz - 0.05], [b, t0, hp - 0.05], [a, t0, hp - 0.05], K.sv(MARK, 0.8));
    K.box(F, a, b, t0 - 0.08, t0, hp - 0.22, hp, PLECH);
    for (let s = a + 0.1; s <= b; s += (b - a - 0.2) / 4) K.box(F, s - 0.07, s + 0.07, t0 + 0.05, t0 + 0.19, K.vyskaF(F, s, t0) - 0.2, hp, '#4a4f55');
    for (let i = 0; i < 12; i++) { const s0 = a + (b - a) * i / 12, s1 = a + (b - a) * (i + 1) / 12;
      K.balustrada(F, [s0, t0 - 0.3], [s1, t0 - 0.3], K.vyskaF(F, (s0 + s1) / 2, t0 - 0.3), 1.0, DREVO, { krok: 0.3, sokl: false }); }
    K.deska(F, [[a, t0], [b, t0], [b, t1], [a, t1]], Math.max(K.vyskaF(F, a, t0), K.vyskaF(F, b, t0)) + 0.05, '#9a9288'); }
}
