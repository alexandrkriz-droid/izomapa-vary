// Lanovka Imperial – horní stanice, Libušina 1155 (pod hotelem Imperial). Modelář: modelar-k.
// Historizující budova se secesními prvky: přízemí a 1. patro v cihlově červené omítce s cihlovými nárožními pilíři
// na soklu z hrubého hnědého kamene, krémové hrázděné 2. patro s tmavými trámy, polygonální arkýř na JV nároží
// (světlá horní část, vlastní valbová stříška), nad ním štít do JJV s hlubokými přesahy, mohutná valba s volským
// okem nad V křídlem, štíhlá pruhovaná hranatá věžička (komín) u jižního křídla, přízemní jižní křídlo s valbou
// a proskleným vikýřem, na SZ plochá nižší část (nástupiště / strojovna, světlá střecha).
// Podle fotky uživatele (fotky/lanovka-imperial-horni/stanice-01, pohled od JV: JJV a VSV strany), ortofota ČÚZK
// (členění střech, plochá světlá SZ část, jižní křídlo se světlíkem) a laseru DMP 1G (hřeben ~18,8 m, štít
// nad arkýřem ~17 m, SZ část ~6 m). Strana k ZJZ (k zahradní restauraci) a SSZ bez fotky – dopočteny ve stylu.
// Rámec F = K.F: +s = SSZ, −s = JJV, +t = ZJZ (k divákovi mapy), −t = VSV.
export default function (M, K) {
  // vlastní rámec = rám samotné stanice (b3c8dc3d), h = 0 na úrovni vstupu z JJV (terén klesá k SSZ a k ZJZ)
  const RS = { x: 1593.87, y: 706.0, a: 1.9294 }, D = M.data.ram, DZ = 1.2;
  const F = K.ramec(M.ram.x + RS.x - D.x, M.ram.y + RS.y - D.y, M.g + DZ, RS.a);
  const DNO = K.dno - DZ;
  const CERV = '#a4604c', CERV2 = '#955745', CIHLA = '#8c4a36', KREM = '#e0cfa6', KREM2 = '#d2bf93';
  const TRAM = '#4b382b', KAMEN = '#6f5c4a', TASKY = '#b25a3b', TASKY2 = '#a5533a', SKLO = '#3e4854', RAM = '#f1ede3';
  const PLOCHA = '#cfccc4', PODHLED = '#4a3a2e';
  const E = 12.0;                                            // okap hlavní hmoty nad M.g
  const R0 = [1.3, 3.9], R1 = [5.6, 7.8], R2 = [9.5, 11.6];  // okna: přízemí, 1. patro, 2. patro
  const strany = (P) => K.ccw(P).map((A, i, Q) => [A, Q[(i + 1) % Q.length]]);
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const vidi = (A, B) => { const L = delka(A, B), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L]; return n[0] * F.kDivakovi[0] + n[1] * F.kDivakovi[1]; };

  // ===== půdorysy (z dat b3c8dc3d, rozdělené podle ortofota a fotky) =====
  const PC = [[-7.12, 4.28], [-6.72, -3.57], [-6.1, -7.04], [-5.06, -7.99], [-2.98, -8.03], [-2.64, -12.09], [9.9, -11.1],
    [9.82, -7.01], [11.29, -6.91], [10.59, 2.62], [9.12, 2.49], [8.86, 5.75], [5.6, 5.5], [5.4, 11.6], [0.71, 11.72], [-7.0, 11.15]];
  const PS = [[-15.69, 3.53], [-7.12, 4.28], [-7.0, 11.15], [-12.89, 10.61], [-13.03, 12.53], [-16.45, 12.25]];   // jižní křídlo
  const PN = [[5.6, 5.5], [8.86, 5.75], [16.44, 6.37], [16.01, 12.34], [5.4, 11.6]];                            // plochá SZ část

  for (let s = -17; s <= 17; s += 2) for (let t = -12; t <= 13; t += 2) K.stromyPryc(F, s, t, 1.4);

  // okna jen nad terénem
  const okna = (A, B, o) => {
    const L = delka(A, B), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    const g = Math.max(K.vyskaF(F, A[0] + d[1] * 0.6, A[1] - d[0] * 0.6), K.vyskaF(F, B[0] + d[1] * 0.6, B[1] - d[0] * 0.6));
    const rady = o.rady.filter(([h0]) => h0 > g + 0.3);
    if (rady.length) K.okna(F, A, B, { sklo: SKLO, ram: null, parapet: true, pricle: RAM, ...o, rady });
  };
  // hrázdění: tmavé trámy na zdi A -> B mezi h0 a h1 (svislé po krok, vodorovné nahoře a dole, mezi okny)
  const hrazdi = (A, B, h0, h1, krok = 1.6) => {
    const L = delka(A, B), ang = Math.atan2(B[1] - A[1], B[0] - A[0]), G = F.sub(A[0], A[1], ang);
    K.box(G, 0, L, -0.09, 0.02, h0, h0 + 0.2, TRAM);
    K.box(G, 0, L, -0.09, 0.02, h1 - 0.2, h1, TRAM);
    const n = Math.max(1, Math.round(L / krok));
    for (let i = 0; i <= n; i++) { const u = Math.min(L - 0.09, Math.max(0.09, L * i / n)); K.box(G, u - 0.09, u + 0.09, -0.09, 0.02, h0, h1, TRAM); }
  };
  // cihlové nárožní pilíře na kamenném soklu
  const pilir = (s, t, w = 0.9, h1 = 8.6) => {
    const G = F.sub(s, t);
    K.box(G, -w / 2 - 0.1, w / 2 + 0.1, -w / 2 - 0.1, w / 2 + 0.1, DNO, 2.6, KAMEN, { top: K.sv(KAMEN, 1.1) });
    K.box(G, -w / 2, w / 2, -w / 2, w / 2, 2.6, h1, CIHLA, { top: KREM });
    K.box(G, -w / 2 - 0.08, w / 2 + 0.08, -w / 2 - 0.08, w / 2 + 0.08, 4.6, 4.95, KREM);
  };

  // ===== 1) hlavní hmota =====
  K.hranol(F, PC, DNO, 0.9, KAMEN, { vicko: false });
  K.hranol(F, PC, 0.9, 8.75, CERV, { vicko: false });
  K.hranol(F, PC, 8.75, E, KREM, { vicko: false });
  K.rimsa(F, PC, 0.85, 0.15, 0.08, K.sv(KAMEN, 1.15));
  K.rimsa(F, PC, 4.6, 0.35, 0.12, KREM);                   // kordon nad přízemím
  K.rimsa(F, PC, 8.55, 0.3, 0.12, KREM2);                  // kordon pod hrázděným patrem
  for (const [A, B] of strany(PC)) {
    const L = delka(A, B); if (L < 2.5) continue;
    const vid = vidi(A, B) > -0.2;
    hrazdi(A, B, 8.85, E - 0.1, 1.5);
    const n = Math.max(1, Math.round((L - 1.4) / 3.0));
    okna(A, B, { rady: [R0], pocet: n, sirka: L < 5 ? 0.75 : 1.05, okraj: 1.1, pricle: vid ? RAM : false });
    okna(A, B, { rady: [R1], pocet: n, sirka: 1.15, okraj: 1.1 });
    okna(A, B, { rady: [R2], pocet: n, sirka: 1.0, okraj: 1.1 });
  }
  // nárožní pilíře (fotka: VSV strana a JJV nároží, ZJZ podle zubů v půdorysu z dat)
  for (const [s, t] of [[-2.7, -11.75], [9.6, -10.8], [-2.95, -7.75], [-6.85, 3.9], [4.95, 12.0], [0.95, 11.95], [-6.8, 11.0], [10.95, -6.6], [10.3, 2.3]]) pilir(s, t);

  // polygonální arkýř na JV nároží: krémová horní část (fotka), štíhlá vysoká okna v přízemí
  const PB = [[-6.72, -3.57], [-6.1, -7.04], [-5.06, -7.99], [-2.98, -8.03]];
  for (let i = 0; i + 1 < PB.length; i++) {
    const [A, B] = [PB[i], PB[i + 1]];
    K.box(F.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0])), 0, delka(A, B), -0.06, 0.0, 8.75, E, KREM);
    okna(A, B, { rady: [[1.2, 4.0]], pocet: 2, sirka: 0.45, okraj: 0.5, pricle: false });
  }

  // ===== 2) jižní přízemní křídlo s valbou a proskleným vikýřem =====
  const ES = 5.0;
  K.hranol(F, PS, DNO, 0.8, KAMEN, { vicko: false });
  K.hranol(F, PS, 0.8, ES, CERV, { vicko: false });
  K.rimsa(F, PS, 2.6, 0.22, 0.06, KREM2);                  // světlý pás (fotka)
  K.rimsa(F, PS, ES - 0.3, 0.3, 0.2, KREM);
  for (const [s, t] of [[-15.95, 3.95], [-16.0, 11.85], [-12.95, 12.1]]) pilir(s, t, 0.8, ES - 0.3);
  for (const [A, B] of strany(PS)) {
    const L = delka(A, B); if (L < 3 || Math.abs(A[0] + 7.06) < 0.2) continue;
    if (L > 7.5 && vidi(A, B) < 0) {                          // VSV strana (fotka): dveře – okno – dveře
      K.dvere(F, A, B, 1.6, 1.0, 2.3, { barva: '#4a3328', ram: KREM2, ramS: 0.1 });
      K.dvere(F, A, B, L - 1.6, 1.0, 2.3, { barva: '#4a3328', ram: KREM2, ramS: 0.1 });
      okna(A, B, { rady: [[1.1, 2.9]], pozice: [L / 2], pocet: 1, sirka: 1.1 });
    } else okna(A, B, { rady: [[1.1, 3.4]], pocet: Math.max(1, Math.round((L - 1) / 2.6)), sirka: 1.1, okraj: 1.0 });
  }
  K.sedlo(F, -16.45, -7.0, 3.6, 11.1, ES, 3.6, TASKY, { valba: [true, 0], presah: 0.55 });
  K.box(F, -16.6, -12.8, 10.9, 12.7, ES - 0.25, ES - 0.05, PODHLED);
  K.sedlo(F, -16.45, -12.95, 10.8, 12.6, ES - 0.4, 0.9, TASKY, { osa: 's', valba: [true, true], presah: 0.3 });
  K.vikyr(F, -11.6, 4.1, Math.PI, 2.0, 1.6, ES - 0.1, 1.3, CERV, '#7d8a92', { ram: RAM });   // vikýř s proskleným zastřešením
  K.quad('X', F, [-13.0, 7.3, ES + 2.2], [-11.4, 7.3, ES + 2.2], [-11.4, 8.4, ES + 2.75], [-13.0, 8.4, ES + 2.75], '#6d7f8c');  // světlík

  // ===== 3) plochá SZ část (nástupiště / strojovna) =====
  K.hranol(F, PN, DNO, 0.8, KAMEN, { vicko: false });
  K.hranol(F, PN, 0.8, 5.6, CERV, { vicko: PLOCHA });
  K.rimsa(F, PN, 5.6, 0.45, 0.15, KREM);
  for (const [A, B] of strany(PN)) {
    const L = delka(A, B); if (L < 4 || Math.abs(A[0] - 5.6) < 0.3 && Math.abs(B[0] - 8.86) < 0.3) continue;
    okna(A, B, { rady: [[1.4, 4.2]], rozestup: 2.8, sirka: 1.2, okraj: 1.2 });
  }
  for (const [s, t] of [[16.1, 6.75], [15.7, 11.95], [5.8, 11.6]]) pilir(s, t, 0.8, 5.6);

  // ===== 4) střechy hlavní hmoty: tašky, hluboké přesahy s tmavým podhledem =====
  const podhled = (s0, s1, t0, t1, h, p) => K.box(F, s0 - p, s1 + p, t0 - p, t1 + p, h - 0.32, h - 0.12, PODHLED);
  // hlavní valba (hřeben napříč, ~18,6 m)
  podhled(-6.4, 9.9, -7.2, 11.4, E, 0.8);
  K.sedlo(F, -6.4, 9.9, -7.2, 11.4, E, 5.7, TASKY, { osa: 't', valba: [true, true], presah: 0.8 });
  // VSV blok s mohutnou valbou (ortofoto: světlá strmá jehlanová střecha) a volským okem
  podhled(-3.0, 6.0, -12.1, -2.8, E, 1.0);
  K.sedlo(F, -3.0, 6.0, -12.1, -2.8, E, 6.4, TASKY2, { valba: [true, true], presah: 1.0 });
  K.sedlo(F, 5.6, 10.0, -11.2, -6.6, E, 4.2, TASKY, { valba: [true, true], presah: 0.8 });
  { // volské oko na JJV svahu
    const G = F.sub(-1.2, -7.4, Math.PI / 2);
    K.jehlan(G, 0, 0, 0.75, 0.0, E + 2.4, E + 3.25, 6, TASKY2, { rot: 0 });
    K.okna(F, [-2.15, -6.6], [-2.15, -8.2], { pocet: 1, sirka: 0.9, rady: [[E + 2.45, E + 2.85]], oblouk: 'seg', sklo: SKLO, ram: null, parapet: false, od: 0 });
  }
  // štít do JJV nad vstupní stranou (fotka: hluboký přesah, tmavé trámy, ~17 m)
  podhled(-7.15, -1.0, -3.6, 4.3, E, 0.9);
  K.sedlo(F, -7.15, -1.0, -3.6, 4.3, E, 4.0, TASKY, { osa: 's', valba: [0, true], presah: 0.9, stit: KREM });
  {
    const A = [-7.15, 4.3], B = [-7.15, -3.6];
    K.profil(F, A, B, [[0, E], [3.95, E + 4.0], [7.9, E]], 0.15, KREM, { od: -0.05 });
    hrazdi(A, B, E, E + 0.2, 1.3);
    for (const u of [1.3, 2.6, 3.95, 5.3, 6.6]) { const hh = E + 4.0 * (1 - Math.abs(u - 3.95) / 3.95); K.box(F.sub(-7.15, 4.3 - u, -Math.PI / 2), -0.08, 0.08, -0.14, 0.02, E, hh - 0.1, TRAM); }
    K.okna(F, A, B, { pocet: 2, sirka: 0.8, okraj: 2.6, rady: [[E + 0.6, E + 2.3]], sklo: SKLO, ram: null, pricle: RAM, parapet: false });
    K.box(F, -7.45, -7.2, -0.12, 0.12, E + 3.6, E + 5.0, TRAM);   // vrcholová makovice / hrot štítu
  }
  // valbová stříška arkýře (nižší, fotka)
  podhled(-6.9, -2.9, -8.1, -3.3, E, 0.5);
  K.sedlo(F, -6.9, -2.9, -8.1, -3.3, E - 0.3, 3.0, TASKY, { osa: 't', valba: [true, true], presah: 0.5 });
  // ZJZ štít k zahradě (bez fotky, ve stylu JJV štítu)
  podhled(-1.0, 5.2, 5.0, 12.4, E, 0.9);
  K.sedlo(F, -1.0, 5.2, 5.0, 12.4, E, 4.3, TASKY, { osa: 't', valba: [true, 0], presah: 0.9, stit: KREM });
  {
    const A = [5.2, 12.4], B = [-1.0, 12.4];
    K.box(F, -1.0, 5.2, 11.75, 12.4, 8.75, E, KREM);      // štítová hmota mírně předsunutá
    K.box(F, -1.0, 5.2, 11.75, 12.4, 0.9, 8.75, CERV);
    K.box(F, -1.0, 5.2, 11.75, 12.4, DNO, 0.9, KAMEN);
    hrazdi(A, B, 8.85, E - 0.1, 1.55);
    K.profil(F, A, B, [[0, E], [3.1, E + 4.3], [6.2, E]], 0.15, KREM, { od: -0.05 });
    for (const u of [1.55, 3.1, 4.65]) { const hh = E + 4.3 * (1 - Math.abs(u - 3.1) / 3.1); K.box(F.sub(5.2 - u, 12.4), -0.08, 0.08, -0.02, 0.14, E, hh - 0.1, TRAM); }
    okna(A, B, { rady: [R0], pocet: 2, sirka: 1.05, okraj: 1.4 });
    okna(A, B, { rady: [R1, R2], pocet: 2, sirka: 1.15, okraj: 1.4 });
    K.okna(F, A, B, { pocet: 1, sirka: 1.0, rady: [[E + 0.6, E + 2.4]], sklo: SKLO, ram: null, pricle: RAM, parapet: false });
  }
  // prosklené plochy na střeše (ortofoto: šedé světlíky na ZJZ svahu)
  K.quad('X', F, [0.0, 6.5, E + 2.1], [5.0, 6.5, E + 2.1], [5.0, 3.0, E + 4.3], [0.0, 3.0, E + 4.3], '#7b858c');

  // ===== 5) štíhlá pruhovaná věžička (komín) u jižního křídla =====
  {
    const s = -8.0, t = 5.6, w = 1.4, H1 = 17.6;
    const G = F.sub(s, t);
    K.box(G, -w / 2, w / 2, -w / 2, w / 2, ES - 0.5, H1, KREM);
    for (const [h0, h1] of [[ES + 0.6, ES + 4.2], [ES + 5.0, ES + 5.5], [H1 - 3.0, H1 - 2.5]]) K.box(G, -w / 2 - 0.03, w / 2 + 0.03, -w / 2 - 0.03, w / 2 + 0.03, h0, h1, CIHLA);
    K.box(G, -w / 2 - 0.15, w / 2 + 0.15, -w / 2 - 0.15, w / 2 + 0.15, H1, H1 + 0.3, KREM2, { top: '#55504a' });
  }
  // komíny
  for (const [s, t] of [[3.5, 1.5], [-3.5, 8.0], [7.5, -8.5]]) K.box(F.sub(s, t), -0.4, 0.4, -0.4, 0.4, E + 2.5, E + 6.8, CIHLA, { top: '#4a3f38' });

  // ===== 6) terasa restaurace před ZJZ stranou (oid 48faf5d3: v datech budova, na ortofotu dlážděná terasa se slunečníky,
  // pavilon s tmavou střechou a nízká budova s oranžovou střechou; laser medián 6,7 m nad níž položeným terénem = slunečníky
  // na terase v úrovni přízemí stanice) =====
  const TL = -0.4, DLAZBA = '#b3ab9c', ZEL = '#3d3f40', TRAVA = '#6f8a4e';
  const PT = [[-14.04, 22.35], [-12.89, 10.61], [5.18, 12.53], [4.34, 19.41], [-0.12, 19.18], [-0.5, 23.81], [-3.6, 23.5],
    [-3.9, 30.6], [-1.3, 30.9], [-1.34, 34.47], [-23.31, 32.6], [-22.23, 21.61]];
  K.hranol(F, PT, DNO, TL, KAMEN, { vicko: DLAZBA });
  K.deska(F, [[-23.0, 30.6], [-23.2, 32.5], [-4.0, 34.1], [-3.8, 31.9]], TL + 0.03, TRAVA);   // pás trávníku (ortofoto)
  for (const [A, B] of strany(PT)) {
    const L = delka(A, B); if (L < 1.5 || (A[1] < 13 && B[1] < 13)) continue;            // ne podél stanice
    K.balustrada(F, A, B, TL, 1.0, ZEL, { krok: 0.9, sokl: false });
  }
  // slunečníky (v zimě sklizené)
  if (K.sezona !== 'winter') for (const [s, t] of [[-6.5, 30.0], [-7.4, 26.6], [-11.9, 29.6], [-11.9, 25.7], [-6.7, 20.0], [-10.4, 19.9]]) {
    K.box(F.sub(s, t), -0.06, 0.06, -0.06, 0.06, TL, TL + 2.6, '#8a8276');
    K.jehlan(F, s, t, 1.85 * Math.SQRT2, 0, TL + 2.15, TL + 2.85, 4, '#e6dcc2', { buf: 'X' });
  }
  // pavilon s tmavou valbou
  K.hranol(F, [[-22.3, 24.6], [-15.2, 24.6], [-15.2, 29.9], [-22.3, 29.9]], TL, TL + 2.7, '#8f8272', { vicko: false });
  for (const [A, B] of [[[-15.2, 24.6], [-15.2, 29.9]], [[-15.2, 29.9], [-22.3, 29.9]]]) K.okna(F, A, B, { rady: [[TL + 0.4, TL + 2.4]], rozestup: 1.6, sirka: 1.2, okraj: 0.5, sklo: SKLO, ram: null, parapet: false });
  K.sedlo(F, -22.3, -15.2, 24.6, 29.9, TL + 2.7, 1.9, '#4e5257', { valba: [true, true], presah: 0.4 });
  // nízká budova s oranžovou valbou na SSZ okraji terasy
  {
    const g = Math.min(K.vyskaF(F, 3.8, 31.2), K.vyskaF(F, 3.8, 23.6)), EO = TL + 3.0;
    K.hranol(F, [[-3.6, 23.5], [3.9, 24.2], [3.7, 31.4], [-3.9, 30.6]], DNO, EO, CERV, { vicko: false });
    K.rimsa(F, [[-3.6, 23.5], [3.9, 24.2], [3.7, 31.4], [-3.9, 30.6]], EO - 0.25, 0.25, 0.15, KREM);
    okna([3.9, 24.2], [3.7, 31.4], { rady: [[g + 1.2, g + 2.8], [TL + 0.9, TL + 2.5]].filter(([a]) => a < EO - 0.5), pocet: 3, sirka: 1.0, okraj: 1.0 });
    okna([-3.9, 30.6], [-3.6, 23.5], { rady: [[TL + 0.9, TL + 2.5]], pocet: 2, sirka: 1.0, okraj: 1.5 });
    K.sedlo(F, -3.75, 3.8, 23.85, 31.0, EO, 2.6, TASKY, { osa: 't', valba: [true, true], presah: 0.45 });
  }
}
