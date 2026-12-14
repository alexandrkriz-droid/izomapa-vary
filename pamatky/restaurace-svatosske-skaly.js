// Výletní restaurace Jan Svatoš, Údolí 49 (u Svatošských skal, levý břeh Ohře). Modelář: modelar-c.
// Podle fotek z Commons (01, 02 od lávky: kamenná budova se štítem a tmavou střechou, před ní k řece prosklená veranda;
// 03: západní štít „Jan Svatoš“ – režné kamenné zdivo, obloukové okna s cihlovým ostěním, kulaté okno, dřevěné krakorce
// pod přesahem; jižní boční stěna s řadou vysokých obloukových oken) a ortofota ČÚZK (tmavá střecha, valba na východě,
// západní nižší křídlo, dvorek v jihozápadním výklenku půdorysu). Laser budovu nemá (0 bodů), výšky z fotek: hlavní hala
// okap 7 m, hřeben ~12 m (data top − base 12 m), západní křídlo okap 4,2 m.
// Rámec K.F: s podél delší strany (+s ≈ VJV), t napříč (+t ≈ SSV k řece, −t k lesu = k divákovi mapy).
// Za budovou je svah s lesem, který ji od JZ zakrývá (z mapy je vidět hlavně střecha): stromy odebrané jen na dvorku
// a v úzkém pruhu za jižní stěnou (na ortofotu skalnatá holina a dvorek), větší průsek by v lese působil uměle.
export default function (M, K) {
  const F = K.F, D = K.dno;
  const KAMEN = '#aaa293', KAMEN2 = '#9b9384', SOKL = '#7f786c', CIHLA = '#94573b', STRECHA = '#4f555d', DREVO = '#7a4b2d',
    DREVO2 = '#a8784c', SKLO = '#3a4552', VERANDA = '#c9cfd3', ZABRADLI = '#9a6a40';

  // ---------- hlavní kamenná hala: s −1..24,3 × t −7,5..4,6, okap 7 m, štít na západ (do dvorku), valba na východ ----------
  const H0 = [-1, 24.3, -7.5, 4.6], EH = 7.0, VH = 5.0;
  const PH = [[H0[0], H0[2]], [H0[1], H0[2]], [H0[1], H0[3]], [H0[0], H0[3]]];
  K.hranol(F, PH, D, 0.6, SOKL, { vicko: false });
  K.hranol(F, PH, 0.6, EH, KAMEN, { vicko: false });
  K.pasy(F, [H0[0], H0[3]], [H0[0], H0[2]], 0.6, EH, 0.55, KAMEN2);                      // řádkové kamenné zdivo (štít)
  K.pasy(F, [H0[0], H0[2]], [H0[1], H0[2]], 0.6, EH, 0.55, KAMEN2);                      // jižní stěna
  K.sedlo(F, H0[0], H0[1], H0[2], H0[3], EH, VH, STRECHA, { osa: 's', valba: [0, 4.5], presah: 0.9, stit: KAMEN });
  // západní štít (foto 03): přízemí velké obloukové okno a dveře, patro dvě oblouková okna, vpravo kulaté okno
  const WA = [H0[0], H0[3]], WB = [H0[0], H0[2]];                                        // líc na západ (−s), u od severu
  K.okna(F, WA, WB, { pozice: [3.2, 9.0], sirka: 1.5, rady: [[1.2, 3.6]], oblouk: 'pul', sklo: SKLO, ram: CIHLA, ramS: 0.18, pricle: DREVO, parapet: false });
  K.okna(F, WA, WB, { pozice: [4.2, 5.8], sirka: 0.9, rady: [[4.6, 6.0]], oblouk: 'pul', sklo: SKLO, ram: CIHLA, ramS: 0.14, parapet: false });
  const kolo = (t, h, r, od, col) => { for (let i = 0; i < 12; i++) { const a0 = i / 12 * Math.PI * 2, a1 = (i + 1) / 12 * Math.PI * 2;
    K.tri('X', F, [H0[0] - od, t, h], [H0[0] - od, t - Math.cos(a0) * r, h + Math.sin(a0) * r], [H0[0] - od, t - Math.cos(a1) * r, h + Math.sin(a1) * r], col); } };
  kolo(H0[2] + 3.4, 5.3, 0.6, 0.05, CIHLA); kolo(H0[2] + 3.4, 5.3, 0.42, 0.08, SKLO);    // kulaté okno
  K.okna(F, WA, WB, { pozice: [6.05], sirka: 0.7, rady: [[8.6, 9.4]], oblouk: 'pul', sklo: SKLO, ram: CIHLA, ramS: 0.1, parapet: false });   // větrací okénko ve štítu
  // dřevěné krakorce pod přesahem štítu (šikmé vzpěry)
  for (const u of [0.6, 3.0, 9.1, 11.5]) {
    const t = H0[3] - u, hz = EH + (u < 6.05 ? u : 12.1 - u) * VH / 6.05;
    K.tram(F, [H0[0] - 0.05, t, hz - 1.4], [H0[0] - 0.85, t, hz - 0.1], 0.18, 0.18, DREVO);
  }
  // jižní stěna (k lesu a k divákovi): řada vysokých obloukových oken ve výklencích, nad nimi malá okna
  const SA = [H0[0], H0[2]], SB = [H0[1], H0[2]];
  K.okna(F, SA, SB, { rozestup: 3.1, okraj: 1.6, sirka: 1.4, rady: [[1.0, 4.3]], oblouk: 'pul', sklo: SKLO, ram: CIHLA, ramS: 0.16, pricle: DREVO, parapet: false });
  K.okna(F, SA, SB, { rozestup: 6.2, okraj: 3.0, sirka: 0.8, rady: [[5.4, 6.3]], sklo: SKLO, ram: CIHLA, ramS: 0.1, parapet: false });
  // severní (k řece) a východní stěna jednodušeji
  K.okna(F, [H0[1], H0[3]], [H0[0], H0[3]], { rozestup: 3.1, okraj: 1.6, sirka: 1.3, rady: [[1.0, 4.0], [5.0, 6.2]], oblouk: 'seg', sklo: SKLO, ram: CIHLA, ramS: 0.12, parapet: false });
  K.okna(F, [H0[1], H0[2]], [H0[1], H0[3]], { rozestup: 3.0, okraj: 2.0, sirka: 1.2, rady: [[1.0, 3.8], [4.8, 6.1]], oblouk: 'seg', sklo: SKLO, ram: CIHLA, ramS: 0.12, parapet: false });
  // střešní okna a komín (ortofoto: světlá střešní okna na jižní ploše)
  for (const s of [6, 11, 16, 20]) K.box(F, s - 0.4, s + 0.4, H0[2] + 1.6, H0[2] + 2.6, EH + 1.2, EH + 2.25, '#6f7f8e');
  K.box(F, 13.6, 14.4, -0.4, 0.4, EH + 2, EH + VH + 1.0, '#6e6259', { top: '#3a3a3a' });

  // ---------- severní přístavek k řece (prosklená veranda se světlou plechovou střechou), s −1..12 × t 4,6..7,6 ----------
  const PV = [[-1, 4.6], [12, 4.6], [12, 7.6], [-1, 7.6]];
  K.hranol(F, PV, D, 0.9, SOKL, { vicko: false });
  K.hranol(F, PV, 0.9, 3.6, DREVO2, { vicko: false });
  K.okna(F, [12, 7.6], [-1, 7.6], { rozestup: 1.6, okraj: 0.5, sirka: 1.3, rady: [[1.1, 3.2]], sklo: SKLO, ram: null, parapet: false, sviti: 0.4 });
  K.quad('R', F, [-1.3, 7.9, 3.7], [12.3, 7.9, 3.7], [12.3, 4.4, 4.6], [-1.3, 4.4, 4.6], VERANDA);

  // ---------- západní křídlo: nižší, kamenné přízemí, dřevěný štít s oranžovohnědým podbitím (foto 03 vlevo) ----------
  const W0 = [-24.3, -1, -1.7, 6.6], EW = 4.2, VW = 3.4;
  const PW = [[W0[0], W0[2]], [W0[1], W0[2]], [W0[1], W0[3]], [W0[0], W0[3]]];
  K.hranol(F, PW, D, 0.5, SOKL, { vicko: false });
  K.hranol(F, PW, 0.5, EW, KAMEN, { vicko: false });
  K.pasy(F, [W0[0], W0[2]], [W0[1], W0[2]], 0.5, EW, 0.5, KAMEN2);
  K.sedlo(F, W0[0], W0[1], W0[2], W0[3], EW, VW, STRECHA, { osa: 's', presah: 0.8, stit: DREVO2 });
  K.okna(F, [W0[0], W0[2]], [W0[1], W0[2]], { rozestup: 3.2, okraj: 1.8, sirka: 1.1, rady: [[1.1, 3.0]], oblouk: 'seg', sklo: SKLO, ram: CIHLA, ramS: 0.12, parapet: false });
  K.okna(F, [W0[0], W0[3]], [W0[0], W0[2]], { pozice: [2.6, 5.7], sirka: 1.1, rady: [[1.1, 3.0]], sklo: SKLO, ram: DREVO, ramS: 0.12, parapet: false });
  K.okna(F, [W0[0], W0[3]], [W0[0], W0[2]], { pozice: [4.15], sirka: 0.8, rady: [[4.8, 5.9]], sklo: SKLO, ram: DREVO, ramS: 0.1, parapet: false });
  K.okna(F, [W0[1], W0[3]], [W0[0], W0[3]], { rozestup: 2.0, okraj: 0.8, sirka: 1.5, rady: [[1.0, 3.3]], sklo: SKLO, ram: DREVO, ramS: 0.1, parapet: false, sviti: 0.4 });
  // podbití přesahu na západním štítu (oranžovohnědé prkno)
  const wm = (W0[2] + W0[3]) / 2;
  for (const [a, b] of [[W0[2] - 0.8, wm], [W0[3] + 0.8, wm]]) {
    const ha = EW - 0.8 * VW / ((W0[3] - W0[2]) / 2), hb = EW + VW;
    K.tram(F, [W0[0] - 0.75, a, ha - 0.12], [W0[0] - 0.75, b, hb - 0.12], 0.2, 0.25, DREVO);
  }

  // ---------- dvorek s kamennou opěrnou zdí a branou v jihozápadním výklenku ----------
  const zd = (s0, t0, s1, t1, h) => { const a = Math.atan2(t1 - t0, s1 - s0), L = Math.hypot(s1 - s0, t1 - t0); K.box(F.sub(s0, t0, a), 0, L, -0.3, 0.3, D, h, '#8f8577'); };
  zd(-24.3, -7.9, -3.2, -7.9, 1.2);                                                       // zídka na jižní hraně dvorku
  zd(-24.3, -7.9, -24.3, -1.7, 1.2);
  K.box(F, -3.2, -2.4, -8.3, -7.5, D, 2.0, '#8f8577');                                     // kamenný pilíř brány
  K.box(F, -1.0 - 0.5, -1.0, -8.3, -7.5, D, 2.0, '#8f8577');

  // ---------- stromy: dvorek a pruh za jižní stěnou pryč (ortofoto: holina), ať je budova od JZ vidět ----------
  for (let s = -30; s <= 27; s += 3) for (let t = -13; t <= -2; t += 3) {
    if (t > -7.5 && s > -1) continue;
    K.stromyPryc(F, s, t, 3);
  }
  for (let s = -36; s <= -24; s += 3) for (let t = -14; t <= 8; t += 3) K.stromyPryc(F, s, t, 3);
}
