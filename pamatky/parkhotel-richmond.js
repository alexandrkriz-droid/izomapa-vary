// Parkhotel Richmond (Slovenská 567), klasicistní / novorenesanční přestavba kolem 1900. Model podle fotek z Commons (01, 04, 09:
// průčelí od Teplé, tj. od západu), ortofota ČÚZK a laseru DMP 1G.
// Rámec G = K.F pootočený o 3,9° tak, aby hrany z dat byly rovnoběžné s osami: +s = k jihu, +t = k východu (−t = průčelí k řece),
// a snížený o 5 m na úroveň přízemí u řeky (terén pod budovou stoupá od západu −6 m k východu 0 a k severu +5 m vůči M.g).
// Hmota: hlavní trakt (s −17..37) s přízemím a 1. patrem předsazeným k západu (terasy s balustrádami), střední rizalit
// s trojúhelníkovým štítem a deskou RICHMOND, koncové desky PARKHOTEL, atiková balustráda, nízká tmavá valba
// (laser p90 19 / max 20 m nad okolním terénem, tj. ~22 m nad přízemím u řeky).
// Na severu nižší příčné křídlo se západním ramenem a vstupním portikem (laser 16 m), za ním plochá přístavba.
// Na jihu nižší stupňovitá část s terasami a jihovýchodní blok s tmavou střechou (jen podle ortofota, nejisté).
export default function (M, K) {
  const G = K.F.sub(0, 0, 0.06826, -5);
  const ZED = '#e1c88b', RIMSA = '#efe3c1', PIL = '#e8d39d', SOKL = '#b5a687';
  const STRECHA = '#53575c', TERASA = '#d8d3c6', BAL = '#ece6d6', KAMEN = '#cdbf9b', SKLO = '#4a5766', SKLO2 = '#33404d';
  const MUR = '#a39b88', ANEX = '#e9e1cd', PISMO = '#55697c';
  const DNO = K.dno + 5;                                  // spodek zdí v rámci G

  const zed = (A, B, h0, h1, col) => K.quad('X', G, [...A, h0], [...B, h0], [...B, h1], [...A, h1], col);
  // vodorovný pás (kordon, římsa) na zdi A -> B (vnějšek vpravo)
  const pas = (A, B, h, v, od, col) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    const Q = (P, k, z) => [P[0] + n[0] * k, P[1] + n[1] * k, z];
    K.quad('X', G, Q(A, od, h), Q(B, od, h), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', G, Q(A, 0, h + v), Q(B, 0, h + v), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', G, Q(A, 0, h), Q(B, 0, h), Q(B, od, h), Q(A, od, h), K.sv(col, 0.8));
  };
  // obdélníkový blok s0..s1 × t0..t1 (stěny od dna), vrací zdi {Z, J, V, S} jako [A, B] s vnějškem vpravo
  const blok = (s0, s1, t0, t1, h, col, vicko) => {
    K.hranol(G, [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], DNO, h, col, { vicko: vicko ?? col });
    return { Z: [[s0, t0], [s1, t0]], J: [[s1, t0], [s1, t1]], V: [[s1, t1], [s0, t1]], S: [[s0, t1], [s0, t0]] };
  };
  const okna = (AB, o) => K.okna(G, AB[0], AB[1], { sklo: SKLO, parapet: false, ramS: 0.14, ...o });
  const bal = (A, B, h, v = 1.0, krok = 0.55) => K.balustrada(G, A, B, h, v, BAL, { krok });

  // ===================== 1) hlavní trakt =====================
  const E = 20.0;                                         // hlavní římsa nad přízemím
  const MB = [[-17.2, -5], [37, -5], [37, 14.9], [6.3, 14.9], [6.3, 12.1], [-17.2, 12.1]];
  K.hranol(G, MB, DNO, E, ZED, { vicko: STRECHA });
  const WZ = [[-17.2, -5], [37, -5]];                    // západní průčelí nad terasami
  const nOs = 16, rH = [[13.9, 15.6], [17.1, 18.8]];
  // 2. patro: okna s nadokenní římsou (segment), 3. a 4. patro s šambránou
  okna(WZ, { rady: [[10.3, 12.3]], pocet: nOs, sirka: 1.25, okraj: 1.6, ram: RIMSA, oblouk: 'seg', parapet: true });
  okna(WZ, { rady: rH, pocet: nOs, sirka: 1.2, okraj: 1.6, ram: RIMSA });
  // pilastry mezi osami (3. a 4. patro) a kordony
  { const L = 54.2, sp = (L - 3.2 - 1.25) / (nOs - 1), u0 = 1.6 + 0.625, poz = [];
    for (let i = 0; i <= nOs; i++) poz.push(u0 - sp / 2 + i * sp);
    K.pilastry(G, WZ[0], WZ[1], poz.filter((u) => u > 0.3 && u < L - 0.3), 0.55, 0.12, 13.2, E - 0.6, PIL); }
  K.rimsa(G, MB, 13.0, 0.25, 0.15, RIMSA);
  K.rimsa(G, MB, E - 0.6, 0.6, 0.55, RIMSA);
  // východní a jižní strana (jednodušeji; spodní patra na východě jsou ve svahu)
  const rV = [[6.0, 7.8], [10.3, 12.1], [13.9, 15.6], [17.1, 18.8]];
  okna([[37, 14.9], [6.3, 14.9]], { rady: rV, rozestup: 3.3, sirka: 1.2, ram: null });
  okna([[6.3, 12.1], [-17.2, 12.1]], { rady: rV, rozestup: 3.3, sirka: 1.2, ram: null });
  okna([[37, -5], [37, 14.9]], { rady: rH, rozestup: 3.3, sirka: 1.2, ram: RIMSA, okraj: 1.4 });
  // nízká tmavá valba (vidět nad atikou)
  K.valba(G, -17.2, 37, -4.6, 13.6, E + 0.1, 2.2, STRECHA, { presah: 0.1, tasky: false });

  // střední rizalit (pilastry) se štítem a deskou RICHMOND
  const sc = 9.9, rw = 6.8;
  K.pilastry(G, [sc - rw, -5], [sc + rw, -5], [0.4, 1.2, 2 * rw - 1.2, 2 * rw - 0.4], 0.8, 0.3, 9.6, E - 0.6, PIL);
  const RA = [sc - rw, -5.3], RB = [sc + rw, -5.3];
  K.profil(G, RA, RB, [[0, E], [2 * rw, E], [2 * rw, E + 1.8], [0, E + 1.8]], 0.5, RIMSA, { od: -0.2 });
  K.profil(G, [sc - rw * 0.62, -5.3], [sc + rw * 0.62, -5.3], [[0, E + 0.55], [rw * 1.24, E + 0.55], [rw * 1.24, E + 1.25], [0, E + 1.25]], 0.05, PISMO, { od: 0.3 });
  K.stit(G, RA, RB, E + 1.8, 2.4, ZED, 'troj', { tl: 0.5, od: -0.2, lem: RIMSA });
  // koncové desky PARKHOTEL na nárožích
  for (const [a, b] of [[-17.2, -10.6], [30.4, 37]]) {
    K.profil(G, [a, -5.3], [b, -5.3], [[0, E], [b - a, E], [b - a, E + 1.5], [0, E + 1.5]], 0.5, RIMSA, { od: -0.2 });
    K.profil(G, [a + 0.9, -5.3], [b - 0.9, -5.3], [[0, E + 0.45], [b - a - 1.8, E + 0.45], [b - a - 1.8, E + 1.05], [0, E + 1.05]], 0.05, PISMO, { od: 0.3 });
  }
  // atiková balustráda mezi deskami a na jižním konci
  bal([-10.6, -5.2], [sc - rw, -5.2], E, 1.0);
  bal([sc + rw, -5.2], [30.4, -5.2], E, 1.0);
  bal([36.8, -5], [36.8, 14.7], E, 1.0);

  // ===================== 2) terasy před průčelím (přízemí a 1. patro předsazené k západu) =====================
  const T1 = blok(-15.7, 37, -8.5, -5, 9.6, ZED, TERASA);       // 1. patro (vysoká okna na terasu)
  okna(T1.Z, { rady: [[5.8, 8.9]], pocet: nOs, sirka: 1.4, okraj: 1.4, ram: RIMSA, pricle: true });
  pas(T1.Z[0], T1.Z[1], 9.2, 0.4, 0.35, RIMSA);
  bal([-15.5, -8.3], [36.8, -8.3], 9.6, 1.0);
  const T0 = blok(-15.7, 53.3, -12.5, -8.5, 5.0, ZED, TERASA);  // přízemí s restaurací
  okna(T0.Z, { rady: [[0.9, 4.0]], rozestup: 3.3, sirka: 2.3, okraj: 1.4, sklo: SKLO2, ram: RIMSA, ramS: 0.18 });
  zed([-15.7, -12.55], [53.3, -12.55], DNO, 0.5, SOKL);
  pas(T0.Z[0], T0.Z[1], 4.5, 0.5, 0.4, RIMSA);
  // markýzy restaurace (světlé plátno, šikmo)
  for (let s = -12.5; s < 34; s += 6.6) K.quad('X', G, [s, -12.5, 4.0], [s + 5.4, -12.5, 4.0], [s + 5.4, -14.0, 3.3], [s, -14.0, 3.3], '#d6cdbd');
  bal([-15.5, -12.3], [53.1, -12.3], 5.0, 1.0);
  bal([-15.5, -12.3], [-15.5, -8.6], 5.0, 1.0);
  // zahradní terasa restaurace před přízemím (kamenná opěrná zeď k silnici a balustráda, fotka 01)
  K.box(G, -14.5, 37, -16.2, -12.5, DNO, 0.0, MUR, { top: '#c8c0ad' });
  bal([-14.3, -16.0], [36.8, -16.0], 0.0, 1.0, 0.7);

  // ===================== 3) jižní nižší část (podle ortofota) =====================
  const S1 = blok(37, 53.3, -8.5, 7.3, 12.6, KAMEN, TERASA);
  okna(S1.Z, { rady: [[5.6, 7.9], [9.3, 11.4]], rozestup: 3.2, sirka: 1.3, ram: RIMSA });
  okna(S1.J, { rady: [[1.6, 3.9], [5.6, 7.9], [9.3, 11.4]], rozestup: 3.2, sirka: 1.3, ram: RIMSA });
  K.rimsa(G, [[37, -8.5], [53.3, -8.5], [53.3, 7.3], [37, 7.3]], 12.0, 0.6, 0.4, RIMSA);
  bal([37.2, -8.3], [53.1, -8.3], 12.6, 1.0); bal([53.1, -8.3], [53.1, 7.1], 12.6, 1.0);
  const S2 = blok(37, 53.3, 7.3, 20.8, 16.4, ZED, STRECHA);
  okna(S2.J, { rady: [[6.6, 8.4], [9.8, 11.6], [13.0, 14.8]], rozestup: 3.2, sirka: 1.2, ram: RIMSA });
  okna(S2.V, { rady: [[6.6, 8.4], [9.8, 11.6], [13.0, 14.8]], rozestup: 3.2, sirka: 1.2, ram: null });
  K.rimsa(G, [[37, 7.3], [53.3, 7.3], [53.3, 20.8], [37, 20.8]], 15.9, 0.5, 0.4, RIMSA);
  K.valba(G, 37, 53.3, 7.3, 20.8, 16.4, 2.2, STRECHA, { presah: 0.3, tasky: false });
  K.box(G, 44, 48, 15, 18, 17.6, 18.4, '#8fa0ac', { top: '#9fb3c0' });    // prosklený světlík (ortofoto)
  const S3 = blok(53.3, 59.1, -12.5, 7.3, 6.4, KAMEN, TERASA);
  okna(S3.J, { rady: [[1.8, 4.8]], rozestup: 3.3, sirka: 1.6, ram: RIMSA, oblouk: 'pul', sklo: SKLO2 });
  okna(S3.Z, { rady: [[1.0, 4.4]], pocet: 1, sirka: 1.6, ram: RIMSA, oblouk: 'pul', sklo: SKLO2 });
  K.rimsa(G, [[53.3, -12.5], [59.1, -12.5], [59.1, 7.3], [53.3, 7.3]], 5.9, 0.5, 0.35, RIMSA);
  bal([53.5, -12.3], [58.9, -12.3], 6.4, 1.0); bal([58.9, -12.3], [58.9, 7.1], 6.4, 1.0);

  // ===================== 4) severní příčné křídlo se západním ramenem =====================
  const EK = 15.6;
  const KR = [[-34.5, -22.1], [-20.2, -22.1], [-20.2, -5], [-17.2, -5], [-17.2, 24.5], [-35, 25.2], [-35, 10.6], [-29.3, 10.6], [-29.3, -10.1], [-34.5, -10.1]];
  K.hranol(G, KR, DNO, EK, ZED, { vicko: STRECHA });
  K.rimsa(G, KR, EK - 0.55, 0.55, 0.45, RIMSA);
  K.rimsa(G, KR, 4.4, 0.3, 0.15, RIMSA);
  const rK = [[5.6, 7.4], [9.2, 11.0], [12.6, 14.3]];
  const fasK = (A, B, vid, prizemi = true) => {
    okna([A, B], { rady: rK, rozestup: 3.3, sirka: 1.2, okraj: 1.2, ram: vid ? RIMSA : null });
    if (prizemi) okna([A, B], { rady: [[1.0, 3.6]], rozestup: 3.3, sirka: 1.4, okraj: 1.2, ram: vid ? RIMSA : null, oblouk: vid ? 'seg' : 0, sklo: SKLO2 });
  };
  fasK([-34.5, -22.1], [-20.2, -22.1], true);           // čelo ramene k západu
  fasK([-20.2, -22.1], [-20.2, -18.7], true);
  fasK([-17.2, 12.1], [-17.2, 24.5], true, false);        // jižní strana východní části (ve svahu)
  fasK([-17.2, 24.5], [-35, 25.2], false, false);
  fasK([-29.3, 10.6], [-29.3, -10.1], false);
  fasK([-34.5, -10.1], [-34.5, -22.1], false);
  bal([-34.3, -22.3], [-20.4, -22.3], EK, 0.9);
  bal([-20.0, -22.3], [-20.0, -18.9], EK, 0.9);
  K.valba(G, -34.5, -20.2, -22.1, -4, EK, 2.6, STRECHA, { osa: 't', presah: 0.25, tasky: false });
  K.valba(G, -29.3, -17.2, -10.1, 24.5, EK, 2.6, STRECHA, { osa: 't', presah: 0.25, tasky: false });
  K.valba(G, -35, -28, 10.6, 25.2, EK, 2.4, STRECHA, { presah: 0.25, tasky: false });
  // nižší spojka mezi ramenem a hlavním traktem (s −20,2..−15,7, t −12,5..−5)
  const SP = blok(-20.2, -15.7, -12.5, -5, 9.6, ZED, TERASA);
  okna(SP.Z, { rady: [[5.8, 8.9]], pocet: 1, sirka: 1.4, ram: RIMSA });
  bal([-20.0, -12.3], [-15.9, -12.3], 9.6, 1.0);
  // vstupní portikus (sloupy, plochá střecha s balustrádou) v koutě ramene
  K.box(G, -20.2, -15.9, -18.6, -12.5, 4.2, 4.9, RIMSA, { top: TERASA });
  K.sloupy(G, [-19.8, -18.2], [-16.3, -18.2], 3, 0, 4.2, 0.25, RIMSA);
  bal([-20.0, -18.5], [-16.0, -18.5], 4.9, 0.8);
  K.dvere(G, [-20.2, -12.5], [-15.7, -12.5], 2.25, 2.0, 3.4, { barva: K.C.dvere, ram: RIMSA });

  // ===================== 5) severní plochá přístavba (terén tu je o 6–10 m výš než u řeky) =====================
  const AN = [[-58.8, 17.2], [-42.3, 9.7], [-35, 9.7], [-35, 25.2], [-46.9, 25.8], [-52.1, 28.0], [-54.0, 27.6]];
  K.hranol(G, AN, DNO, 16.0, ANEX, { vicko: '#aaaba7' });
  K.rimsa(G, AN, 15.6, 0.4, 0.2, '#f1ece0');
  for (const e of K.hrany(G, AN)) {
    if (e.L < 4) continue;
    K.okna(G, e.A, e.B, { rady: [[8.2, 9.9], [11.2, 12.9], [13.9, 15.2]], rozestup: 3.2, sirka: 1.3, sklo: SKLO, ram: null, parapet: false });
  }
}
