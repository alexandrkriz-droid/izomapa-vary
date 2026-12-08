// Dům Romance (Württemberger Hof, později Puškin), Tržiště 384/37, 1898, K. Haybäck, německá pozdní gotika a renesance.
// Hluboký řadový dům mezi Egerländer Hofem / Perunem (S, nižší, oid a767e425) a nižším domem Tržiště 35 (J). Průčelí do Tržiště míří
// na V (od mapy odvrácené): žlutá omítka, světlejší střední rizalit s obloučkovými okny a vysokým štítem (volutová ramena,
// stupňovitý vrchol s fiálou, nika se sochou rytíře), boční díly s věžičkovými vikýři (jehlanové stříšky z glazovaných tašek)
// a stupňovitými štíty na bocích. Střecha je velká mansarda: červené tašky po obvodu (s vikýři), nahoře břidlice se světlíkem
// dvora uprostřed, na jihu prosklená střecha (ortofoto). Dům stojí ve svahu: Tržiště je ~4,7 m pod M.g, zadní strana ~3,4 m nad.
// Mapa vidí hlavně jižní a západní (dvorní) zdi a střechu – ty jsou podle ortofota a fotky 05, bez fotek zblízka (střídmě).
// Podle fotek z Commons (03, 04, 06 průčelí, 05, 08, 09 řada domů z výšky, 01, 07 šikmo), ortofota a laseru (střecha ~18 m nad M.g).
// Napárování: oid 91ef05af (Tržiště 384); Wikidata ukazovala na a767e425 = Tržiště 386 (Perun / Egerländer Hof, schválený model).
// Rámec K.F: +s = V (Tržiště), −s = Z (svah), +t = S (Perun), −t = J.
export default function (M, K) {
  const F = K.F;
  const ZLUTA = '#d9b25c', ZLUTA2 = '#ecd99c', OKR = '#cfa462', KREM = '#efe2b9', CERV = '#a9563b', BRID = '#50565d';
  const SKLO = '#3f4b57', SKLO2 = '#2d343c', PORTAL = '#87483b', SPIR = '#5d5347', KOMIN = '#a0624c', DVUR = '#2f3032';
  const HS = -4.7, z = (h) => HS + h;                    // chodník Tržiště (vůči M.g)
  const E = z(17.1), MH = E + 4.0, TOP = z(22.5);        // okap, horní hrana mansardy, vrchol střechy

  // půdorys z dat (oid 91ef05af), proti směru hodin
  const P = [[-16.79, 8.5], [-16.12, -8], [-10.01, -8.5], [-3.17, -8.17], [-3.23, -7.22], [-4.22, -7.28], [-4.34, -4.87], [-0.89, -4.63],
    [-0.69, -7.4], [16.28, -7.94], [16.79, 8.5], [-2.34, 7.16]];
  const FA = [16.28, -7.94], FB = [16.79, 8.5];          // průčelí (J konec -> S konec), vnějšek na V
  // zdi: průčelí žluté, ostatní okrové
  for (let i = 0; i < P.length; i++) {
    const A = P[i], B = P[(i + 1) % P.length];
    K.quad(null, F, [...A, K.dno], [...B, K.dno], [...B, E], [...A, E], i === 9 ? ZLUTA : OKR);
  }
  const dirOf = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return { L, d: [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ang: Math.atan2(B[1] - A[1], B[0] - A[0]) }; };
  const subOn = (A, B, u) => { const { d, ang } = dirOf(A, B); return F.sub(A[0] + d[0] * u, A[1] + d[1] * u, ang); };   // s' podél zdi, −t' ven
  const G0 = subOn(FA, FB, 0), L = dirOf(FA, FB).L;
  const R0 = 4.45, R1 = 12.05, RC = (R0 + R1) / 2;      // střední rizalit (u od jižního konce)

  // ===== průčelí (V)
  K.box(G0, 0, L, -0.25, 0.02, K.dno, z(4.4), PORTAL);                                        // přízemí hotelu (vstupy, okna)
  K.okna(F, FA, FB, { pozice: [2.2, 6.3, 10.2, 14.3], pocet: 4, sirka: 2.0, rady: [[z(0.8), z(3.6)]], oblouk: 'seg', sklo: SKLO2, ram: KREM, ramS: 0.15, parapet: false, sviti: 0.7, od: 0.27 });
  K.box(G0, R0, R1, -0.35, 0.02, z(4.4), z(19.15), ZLUTA2);                                  // světlejší rizalit
  K.box(G0, 0, L, -1.3, 0.02, z(4.2), z(4.5), '#7a7f80');                                     // skleněná stříška nad terasou
  const okna = (poz, rady, o = {}, k = 0) => K.okna(G0, [0, -k], [L, -k], { pozice: poz, pocet: poz.length, sirka: 1.25, rady, sklo: SKLO, ram: KREM, ramS: 0.18, pricle: '#f3efe4', ...o });
  // boční díly: 1. patro velké segmentové okno, 2. patro dvojice obloukových oken se sloupkem, 3. patro dvojice / segmentové s balkonem
  for (const u of [2.2, 14.3]) {
    okna([u], [[z(5.0), z(7.3)]], { sirka: 2.3, oblouk: 'seg' });
    okna([u - 0.65, u + 0.65], [[z(8.6), z(10.6)], [z(12.4), z(14.3)]], { sirka: 1.0, oblouk: 'pul' });
  }
  K.box(subOn(FA, FB, 2.2), -1.2, 1.2, -0.7, 0.02, z(11.6), z(12.3), KREM);                 // balkonek s balustrádou (vlevo)
  K.balustrada(subOn(FA, FB, 2.2), [-1.1, -0.6], [1.1, -0.6], z(12.3), 0.8, KREM, { krok: 0.28 });
  // rizalit: velká obloučková okna, balkony s kovaným zábradlím, nika se sochou ve štítu
  okna([RC - 1.7, RC + 1.7], [[z(5.0), z(7.3)], [z(8.7), z(10.8)]], { sirka: 2.2, oblouk: 'seg' }, 0.35);
  okna([RC - 1.7, RC + 1.7], [[z(12.3), z(14.2)]], { sirka: 2.2, oblouk: 'pul', ram: '#e8c070' }, 0.35);
  okna([RC - 1.5, RC + 1.5], [[z(17.6), z(19.3)]], { sirka: 1.1 }, 0.35);
  for (const [h, k] of [[z(4.5), 0.9], [z(11.5), 1.0]]) {
    K.box(G0, RC - 3.0, RC + 3.0, -0.35 - k, -0.3, h - 0.3, h, KREM);
    K.box(G0, RC - 3.0, RC + 3.0, -0.35 - k, -0.29 - k, h + 0.85, h + 0.92, '#2d2f33');
    for (let u = RC - 2.9; u < RC + 3.0; u += 0.25) K.box(G0, u - 0.025, u + 0.025, -0.35 - k, -0.3 - k, h, h + 0.9, '#2d2f33');
  }
  for (const [h, v] of [[z(7.9), 0.3], [z(11.3), 0.25], [z(15.0), 0.3], [E - 0.45, 0.45]]) { K.box(G0, 0, R0, -0.3, 0.02, h, h + v, KREM); K.box(G0, R1, L, -0.3, 0.02, h, h + v, KREM); }
  K.box(G0, RC - 0.45, RC + 0.45, -0.4, -0.3, z(17.3), z(19.6), K.sv(ZLUTA2, 0.75));          // nika
  K.socha(subOn(FA, FB, RC), 0, -0.55, z(17.4), 1.7, '#5a5650', { a: -Math.PI / 2 });

  // ===== mansardová střecha po obvodu (tašky), nahoře břidlice, uprostřed světlík dvora
  const MP = [[-16.79, 8.5], [-16.12, -8], [16.28, -7.94], [16.79, 8.5], [-2.34, 7.16]];
  const D0 = K.odsad(MP, 0.3), D1 = K.odsad(MP, -2.6), D2 = K.odsad(MP, -5.6);
  const aw = [1, F.P(0, 0, MH)[1], F.P(0, 0, E)[1], 0], aw2 = [1, F.P(0, 0, TOP)[1], F.P(0, 0, MH)[1], 0];
  for (let i = 0; i < MP.length; i++) {
    const j = (i + 1) % MP.length;
    K.quad('R', F, [...D0[i], E - 0.15], [...D0[j], E - 0.15], [...D1[j], MH], [...D1[i], MH], CERV, aw);
    K.quad('R', F, [...D1[i], MH], [...D1[j], MH], [...D2[j], TOP], [...D2[i], TOP], BRID, aw2);
  }
  K.deska(F, D2, TOP, K.sv(BRID, 1.08), { buf: 'R' });
  K.box(F, -2.2, 3.0, -1.8, 1.8, TOP - 2.5, TOP + 0.03, DVUR);                                 // světlík dvora (tmavý)
  K.box(F, 2.6, 9.6, -7.5, -5.2, MH - 0.6, MH - 0.2, '#9aa6ad');                               // prosklená střecha na jihu
  // vikýře v mansardě (Z a J strana jsou od mapy vidět)
  const vikyr = (s, t, a, w = 1.4) => {
    const G = F.sub(s, t, a);
    K.box(G, -w / 2, w / 2, -1.8, 0, E + 0.4, E + 2.3, KREM);
    K.okna(G, [w / 2, 0], [-w / 2, 0], { pocet: 1, sirka: w * 0.6, rady: [[E + 0.7, E + 2.0]], sklo: SKLO, ram: null, parapet: false });
    K.sedlo(G, -w / 2, w / 2, -1.8, 0.15, E + 2.3, 0.7, CERV, { osa: 't', presah: 0.12, stit: KREM });
  };
  for (const t of [-5.0, -1.7, 1.6, 4.9]) vikyr(-15.6, t, Math.PI / 2);            // západ
  for (const s of [-12.0, -6.5, 6.0, 11.0]) vikyr(s, -7.0, Math.PI);                           // jih
  for (const s of [-12.0, -6.5, 1.0, 7.0]) vikyr(s, 7.3, 0);                                   // sever
  for (const [s, t, h] of [[-9.0, 5.0, TOP + 1.3], [-9.0, -5.3, TOP + 1.3], [6.0, 4.5, TOP + 1.0], [5.0, -4.3, TOP + 1.0]])
    K.box(F, s - 0.4, s + 0.4, t - 0.5, t + 0.5, MH, h, KOMIN, { top: '#3d3936' });

  // ===== přední trakt: sedlo nad rizalitem kolmo k ulici, vysoký štít, věžičkové vikýře, stupňovité boční štíty
  const [sR, tR] = [FA[0] + (FB[0] - FA[0]) * RC / L, FA[1] + (FB[1] - FA[1]) * RC / L];
  const GR = subOn(FA, FB, RC);
  K.sedlo(F, sR - 8.0, sR + 0.05, tR - 3.8, tR + 3.8, E, 5.2, CERV, { osa: 's', presah: 0.2, stit: false });
  const GP = [[0, E - 0.1], [0, z(19.2)], [0.6, z(19.9)], [1.2, z(19.6)], [1.2, z(20.2)], [2.7, z(22.9)], [2.9, z(22.9)], [2.9, z(24.3)], [3.2, z(24.3)],
    [3.2, z(25.6)], [3.8, z(26.2)], [4.4, z(25.6)], [4.4, z(24.3)], [4.7, z(24.3)], [4.7, z(22.9)], [4.9, z(22.9)], [6.4, z(20.2)], [6.4, z(19.6)],
    [7.0, z(19.9)], [7.6, z(19.2)], [7.6, E - 0.1]];
  const SA = subOn(FA, FB, R0), PA = [0, 0], PB = [R1 - R0, 0];
  K.profil(SA, PA, PB, GP, 0.5, ZLUTA2, { od: -0.15 });
  K.lem(SA, PA, PB, GP.slice(1, -1), KREM, 0.15, 0.6, -0.2);
  K.jehlan(GR, 0, -0.1, 0.18, 0.02, z(26.1), z(27.4), 6, '#7a6a4a', { buf: 'X' });
  K.okna(SA, PA, PB, { pozice: [3.8], pocet: 1, sirka: 0.8, rady: [[z(21.2), z(22.5)]], sklo: SKLO, ram: KREM, ramS: 0.12, parapet: false, od: 0.37 });
  for (const u of [2.0, 14.5]) {                                                              // věžičkové vikýře
    const G = subOn(FA, FB, u);
    K.box(G, -0.75, 0.75, -0.05, 1.6, E - 0.2, E + 2.1, ZLUTA);
    K.okna(G, [-0.75, -0.05], [0.75, -0.05], { pocet: 1, sirka: 0.8, rady: [[E + 0.4, E + 1.8]], sklo: SKLO, ram: KREM, ramS: 0.12, parapet: false });
    K.jehlan(G, 0, 0.75, 1.15, 0, E + 2.1, E + 5.4, 4, SPIR, { rot: Math.PI / 4 });
    K.jehlan(G, 0, 0.75, 0.05, 0.02, E + 5.4, E + 6.1, 4, '#3a3a38', { buf: 'X' });
  }
  for (const [A, B] of [[[FA[0] - 4.2, FA[1] + 0.05], [FA[0], FA[1]]], [[FB[0], FB[1]], [FB[0] - 4.2, FB[1] - 0.25]]]) {   // stupňovité štíty na bocích
    const Ld = Math.hypot(B[0] - A[0], B[1] - A[1]), up = A[0] < B[0];
    const pr = [[0, E - 0.1]]; const n = 5;
    for (let i = 0; i < n; i++) {
      const u0 = Ld * i / n, u1 = Ld * (i + 1) / n, h = MH + 0.4 - (MH + 0.4 - E - 0.4) * (up ? (i + 1) / n : (n - i) / n);
      pr.push([u0, h], [u1, h]);
    }
    pr.push([Ld, E - 0.1]);
    K.profil(F, A, B, pr.filter((q, i) => i === 0 || Math.abs(q[0] - pr[i - 1][0]) + Math.abs(q[1] - pr[i - 1][1]) > 1e-6), 0.45, ZLUTA, { od: -0.45 });
  }

  // ===== jižní a západní (dvorní) strany: okna v patrech nad terénem / nad sousedem
  const ZR = [[z(8.7), z(10.7)], [z(12.4), z(14.3)]];
  K.okna(F, P[0], P[1], { rady: ZR, rozestup: 2.9, sirka: 1.15, sklo: SKLO, ram: KREM, ramS: 0.13, parapet: true });
  K.okna(F, P[1], P[2], { rady: ZR, pocet: 2, sirka: 1.15, sklo: SKLO, ram: KREM, ramS: 0.13, parapet: true });
  K.okna(F, P[2], P[3], { rady: ZR, pocet: 2, sirka: 1.15, sklo: SKLO, ram: KREM, ramS: 0.13, parapet: true });
  K.okna(F, P[8], P[9], { rady: [[z(12.4), z(14.3)]], pozice: [2.0, 5.0, 8.0], pocet: 3, sirka: 1.15, sklo: SKLO, ram: KREM, ramS: 0.13, parapet: true });
  K.rimsa(F, P, E - 0.4, 0.4, 0.3, KREM);
}
