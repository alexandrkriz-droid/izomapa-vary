// Dopravní podnik Karlovy Vary – vozovna (garážová hala autobusů), Sportovní ul. Modelář: modelar-j.
// BEZ FOTKY – podle ortofota ČÚZK a laseru DMP 1G (fotky z Commons ukazují jen autobusy, ne halu).
// Velká plochá hala ~61 × 90 m s plochou světle šedou střechou ve výšce ~9,1 m (laser), pět pásů obloukových světlíků
// napříč halou (dva jižní širší a vyšší, tři severní úzké), na jižním konci nižší pás zázemí (~7,5 m, tmavá plochá
// střecha). Fasády střídmě: světle šedý plechový obklad, pás oken nahoře, na západní straně k odstavné ploše řada vrat
// (na ortofotu pravidelné stíny po ~4,5 m). Žádné nápisy ani loga.
// Rámec G: s podél delší osy (+s = sever, −s = jih), t napříč (+t = západ k odstavné ploše, −t = východ);
// souřadnice natvrdo v rámu z jsonu přes posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const G = K.ramec(M.data.ram.x - OX, M.data.ram.y - OY, M.g, M.data.ram.a), D = K.dno;
  const PLECH = '#b7babb', PLECH_TM = '#9fa3a5', SOKL = '#7b7d7d', STR = '#c4c6c4', STR_J = '#6f7273', SVETLIK = '#dfe2df';
  const SKLO = '#3d4853', VRATA = '#a9aeb2', ZAZEMI = '#c9c4b6', TECH = '#9da2a5';
  const H = 9.1, HJ = 7.5, SJ = -40.0;                         // hala, jižní pás zázemí

  const S0 = -50.27, S1 = 50.26, T0 = -30.4, T1 = 30.58;
  // ---------- hala ----------
  const HALA = [[SJ, T0], [S1, T0], [S1, T1], [SJ, T1]];
  K.hranol(G, HALA, D, 0.6, SOKL, { vicko: false });
  K.hranol(G, HALA, 0.6, H, PLECH, { vicko: STR, vickoBuf: 'R' });
  K.rimsa(G, HALA, H - 0.35, 0.55, 0.06, PLECH_TM);                 // atika / oplechování
  // ---------- jižní pás zázemí ----------
  const ZJ = [[S0, T0], [SJ, T0], [SJ, T1], [S0, T1]];
  K.hranol(G, ZJ, D, 0.6, SOKL, { vicko: false });
  K.hranol(G, ZJ, 0.6, HJ, ZAZEMI, { vicko: STR_J, vickoBuf: 'R' });
  K.rimsa(G, ZJ, HJ - 0.3, 0.45, 0.06, PLECH_TM);

  // ---------- okna a vrata ----------
  const ok = (A, B, o) => K.okna(G, A, B, { sklo: SKLO, ram: null, parapet: false, sviti: 0.25, ...o });
  // hala: pás oken nahoře na delších stranách a na severu
  ok([S1, T1], [SJ, T1], { rady: [[6.4, 7.9]], rozestup: 3.0, sirka: 2.6, okraj: 1.0 });           // západ (vnějšek vpravo)
  ok([SJ, T0], [S1, T0], { rady: [[6.4, 7.9]], rozestup: 3.0, sirka: 2.6, okraj: 1.0 });           // východ
  // vrata pro autobusy na západní straně (s ≈ 0 … 49)
  for (let s = 2.7; s < 49; s += 4.55) {
    const u = S1 - s;                                                      // vzdálenost od A = [S1, T1]
    K.okna(G, [S1, T1], [SJ, T1], { pozice: [u], pocet: 1, sirka: 3.6, rady: [[0, 4.6]], sklo: VRATA, ram: PLECH_TM, ramS: 0.18, parapet: false, sviti: 0 });
  }
  // vrata na východní straně (vjezd z ulice, dvě)
  for (const s of [-30, 10]) K.okna(G, [SJ, T0], [S1, T0], { pozice: [s - SJ], pocet: 1, sirka: 4.0, rady: [[0, 4.6]], sklo: VRATA, ram: PLECH_TM, ramS: 0.18, parapet: false, sviti: 0 });
  // zázemí: dvě řady oken na jižní, západní a východní straně
  ok([S0, T1], [S0, T0], { rady: [[1.0, 2.6], [4.2, 5.8]], rozestup: 3.2, sirka: 1.8, okraj: 1.5 });  // jih
  ok([SJ, T1], [S0, T1], { rady: [[1.0, 2.6], [4.2, 5.8]], rozestup: 3.2, sirka: 1.8, okraj: 1.2 });  // západ
  ok([S0, T0], [SJ, T0], { rady: [[1.0, 2.6], [4.2, 5.8]], rozestup: 3.2, sirka: 1.8, okraj: 1.2 });  // východ
  // stěna haly nad zázemím (jižní štít haly mezi 7,5 a 9,1 m)
  K.okna(G, [SJ, T1], [SJ, T0], { rady: [[HJ + 0.2, H - 0.5]], rozestup: 3.0, sirka: 2.4, okraj: 1.5, sklo: SKLO, ram: null, parapet: false, sviti: 0.2 });

  // ---------- světlíky: obloukové pásy napříč (podle ortofota) ----------
  const svetlik = (sc, w, t0, t1, v) => {
    const n = 5, pr = [];
    for (let i = 0; i <= n; i++) { const a = Math.PI * i / n; pr.push([sc - Math.cos(a) * w / 2, H + 0.25 + Math.sin(a) * v]); }
    K.box(G, sc - w / 2 - 0.15, sc + w / 2 + 0.15, t0 - 0.15, t1 + 0.15, H, H + 0.25, PLECH_TM);
    for (let i = 0; i < n; i++) {
      const [sa, ha] = pr[i], [sb, hb] = pr[i + 1];
      K.quad('R', G, [sa, t0, ha], [sb, t0, hb], [sb, t1, hb], [sa, t1, ha], i < n / 2 ? K.sv(SVETLIK, 0.95) : SVETLIK);
      K.tri('X', G, [sc, t0, H + 0.25], [sa, t0, ha], [sb, t0, hb], K.sv(SVETLIK, 0.88));
      K.tri('X', G, [sc, t1, H + 0.25], [sb, t1, hb], [sa, t1, ha], K.sv(SVETLIK, 0.88));
    }
  };
  svetlik(-31.2, 6.4, -24.5, 23.6, 1.9);
  svetlik(-13.7, 6.4, -24.5, 23.6, 1.6);
  for (const sc of [4.2, 22.0, 40.0]) svetlik(sc, 3.4, -24.5, 23.6, 0.7);
  // technika na střeše (dvě skříně u osy)
  K.box(G, -4.6, -3.0, -9.2, -7.6, H, H + 1.1, TECH, { top: '#878c8f' });
  K.box(G, -1.2, 0.4, -9.2, -7.6, H, H + 1.1, '#a5553f', { top: '#8a4a37' });
}
