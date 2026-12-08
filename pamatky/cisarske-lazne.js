// Císařské lázně (Lázně I, Mariánskolázeňská 306), Fellner & Helmer 1895. Model podle fotek z Commons, ortofota a laseru DMP 1G.
// Rámec K.F: s podél osy budovy (+s = k JV, k zadní zaoblené apsidě a věži; −s = hlavní průčelí do parku k SZ),
// t napříč (−t = JZ, boční fasáda k Teplé a parkovišti = hlavní pohled mapy; +t = SV k Mariánskolázeňské).
// Hmoty: přední trakt (s −29..−14.7) s centrálním pavilonem a velkou císařskou kupolí (laser 31 m), dva nárožní pavilony
// s kupolkami (laser ~24 m), kolem kryté haly (dvora) prstenec křídel s mansardou (hřeben laser 21.6 m, 4 m od vnější zdi)
// zakončený apsidou, za ní hranolová věž s lucernou (laser 27.5 m).
export default function (M, K) {
  const ZED = '#e1d4b7', TRIM = '#eee6d1', SOKL = '#b5aa93', BOS = '#d2c4a5';
  const ROOF = '#6e7781', DOME = '#5d6772', CREST = '#3e444b', HALA = '#5b5e62', SKLO = '#46525f', RAM = '#5a3f2e', LOG = '#3b3f45';
  const F = K.F, SQ = Math.SQRT2;
  const rect = (s0, s1, t0, t1) => [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
  const EW = 16.0;                                   // hlavní římsa křídel a předního traktu

  // vodorovný pás (kordon) na jedné zdi A -> B
  const pas = (A, B, h, v, od, col) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    const Q = (P, k, z) => [P[0] + n[0] * k, P[1] + n[1] * k, z];
    K.quad('X', F, Q(A, od, h), Q(B, od, h), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', F, Q(A, 0, h + v), Q(B, 0, h + v), Q(B, od, h + v), Q(A, od, h + v), col);
  };
  const usek = (A, B, u0, u1) => {                    // část zdi A -> B mezi u0 a u1 (m od A)
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    return [[A[0] + d[0] * u0, A[1] + d[1] * u0], [A[0] + d[0] * u1, A[1] + d[1] * u1]];
  };
  // střecha jako „loft“ odsazených prstenců polygonu: prof [[odsazení dovnitř, výška], ...]
  const loft = (P0, prof, col, o = {}) => {
    const P = K.ccw(P0), R = prof.map(([d]) => (d === 0 ? P : K.odsad(P, -d))), n = P.length;
    const top = Math.max(...prof.map((q) => q[1])), bot = Math.min(...prof.map((q) => q[1]));
    const aw = o.tasky === false ? undefined : [1, F.P(0, 0, top)[1], F.P(0, 0, bot)[1], 0];
    for (let k = 0; k + 1 < prof.length; k++) for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, h0 = prof[k][1], h1 = prof[k + 1][1];
      K.quad('R', F, [...R[k][i], h0], [...R[k][j], h0], [...R[k + 1][j], h1], [...R[k + 1][i], h1], col, aw);
    }
    return R[R.length - 1];
  };
  // standardní fasáda křídla: přízemí se segmentovými okny a bosáží, kordon, patro s vysokými obloukovými okny a pilastry
  const fasada = (A, B, vid, o = {}) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    if (L < 2) return;
    const sp = o.sp ?? 2.9, okr = o.okraj ?? 1.0, w = 1.75;
    const zp = { rozestup: sp, okraj: okr, sklo: SKLO, parapet: false };
    K.okna(F, A, B, { ...zp, rady: [[2.4, 5.0]], sirka: 1.5, oblouk: 'seg', ram: vid ? TRIM : null, ramS: 0.14 });
    K.okna(F, A, B, { ...zp, rady: [[8.0, 12.3]], sirka: w, oblouk: 'pul', ram: vid ? TRIM : null, ramS: 0.16, pricle: vid ? RAM : false });
    pas(A, B, 6.6, 0.45, 0.22, TRIM);                                   // kordon nad přízemím
    pas(A, B, 7.05, 0.22, 0.1, TRIM);                                   // parapetní pás patra
    if (vid) {
      K.pasy(F, A, B, 1.3, 6.6, 0.7, BOS);                              // bosáž přízemí
      pas(A, B, 14.0, 0.5, 0.08, BOS);                                  // vlys pod římsou
      const n = Math.max(1, Math.floor((L - 2 * okr + sp - w) / sp)), u0 = n > 1 ? (L - sp * (n - 1)) / 2 : L / 2, poz = [];
      for (let i = -1; i < n; i++) { const u = u0 + (i + 0.5) * sp; if (u > 0.3 && u < L - 0.3) poz.push(u); }
      K.pilastry(F, A, B, poz, 0.55, 0.2, 7.3, 14.5, TRIM);
    }
  };
  // segmentový (půlkruhový) štít nárožního pavilonu nad zdí A -> B
  const stitPul = (A, B, h, v) => K.stit(F, A, B, h, v, ZED, 'pul', { tl: 0.6, lem: TRIM });
  // čtvercová „císařská“ kupole: profil [[poloviční šířka, výška]] zdola nahoru
  const ckupole = (s, t, h0, prof, col) => K.rotace(F, s, t, h0, prof.map(([w, h]) => [w * SQ, h]), 4, col, { rot: Math.PI / 4, buf: 'R' });
  const hrebinek = (s, t, w, h, v) => {                                 // kovaný hřebínek kolem plošiny na vrcholu kupole
    const C = [[s - w, t - w], [s + w, t - w], [s + w, t + w], [s - w, t + w]];
    for (let i = 0; i < 4; i++) K.balustrada(F, C[i], C[(i + 1) % 4], h, v, CREST, { krok: 0.45, sokl: false });
  };
  const spice = (s, t, h, v, r = 0.12) => {
    K.jehlan(F, s, t, r * 2.2, r, h, h + v * 0.35, 6, CREST, { buf: 'X' });
    K.box(F.sub(s, t), -r * 0.6, r * 0.6, -r * 0.6, r * 0.6, h + v * 0.35, h + v, CREST);
    K.koule(F, s, t, h + v * 0.55, r * 1.6, K.C.zlato);
  };

  // ======== 1) prstenec křídel kolem kryté haly, zakončený apsidou ========
  const PW = [[-14.7, -20.3], [17.0, -20.3], [21.2, -19.2], [24.1, -17.7], [26.9, -15.4], [29.8, -11.5], [30.8, -9.4], [31.7, -5.4],
    [31.7, 5.7], [30.8, 9.7], [28.5, 13.9], [26.8, 15.8], [25.2, 17.2], [22.5, 18.8], [17.0, 20.4], [-14.7, 20.4]];
  K.hranol(F, PW, K.dno, 1.3, SOKL, { vicko: false });
  K.hranol(F, PW, 1.3, EW, ZED, { vicko: false });
  K.rimsa(F, PW, EW - 0.6, 0.6, 0.6, TRIM);
  for (const e of K.hrany(F, PW)) {
    if (e.n[0] < -0.9) continue;                                          // přední hrana je uvnitř předního traktu
    if (e.n[0] > 0.9 && Math.abs(e.A[1]) < 6) continue;                   // čelo apsidy zakrývá blok věže
    const vid = e.divak > 0.05;
    if (e.L < 6) {                                                         // apsida: v každém poli jedno okno, mezi poli sloupy/pilastry
      fasada(e.A, e.B, vid, { okraj: 0.6, sp: 9 });
      if (vid) K.pilastry(F, e.A, e.B, [0.3], 0.7, 0.35, 1.3, 14.5, TRIM);
    } else fasada(e.A, e.B, vid);
  }
  // mansarda křídel: strmá vnější plocha, hřeben 4 m od zdi (laser 21.6 m), mírná plocha dovnitř k hale
  const IN = loft(PW, [[-0.35, EW - 0.1], [1.4, 19.8], [4.0, 21.6], [9.5, 17.2]], ROOF);
  // krytá hala uvnitř (ortofoto: tmavá plochá střecha), vnitřní zdi křídel do haly
  const HH = 16.0, IC = K.ccw(IN);
  for (let i = 0; i < IC.length; i++) { const j = (i + 1) % IC.length; K.zed(F, IC[j], IC[i], HH, 17.2, '#d6c9ad', 11); }
  K.deska(F, IC, HH, HALA);
  K.deska(F, K.odsad(IC, -6.5), HH + 0.6, '#4e5257');                     // střední vyvýšená část střechy haly
  // vikýře na mansardě (na fotkách řada vikýřů s obloučky), jen na stranách k divákovi a do ulice
  for (const e of K.hrany(F, PW)) {
    if (e.L < 6 || e.n[0] < -0.9) continue;
    const L = e.L, d = [(e.B[0] - e.A[0]) / L, (e.B[1] - e.A[1]) / L], ang = Math.atan2(e.n[1], e.n[0]) - Math.PI / 2, nn = Math.floor((L - 3) / 5.8);
    for (let q = 0; q < nn; q++) {
      const u = L / 2 + (q - (nn - 1) / 2) * 5.8, s = e.A[0] + d[0] * u + e.n[0] * 0.05, t = e.A[1] + d[1] * u + e.n[1] * 0.05;
      K.vikyr(F, s, t, ang, 1.4, 1.6, EW + 0.05, 1.9, TRIM, DOME, { ram: TRIM });
    }
  }
  // boční rizality u přechodu do apsidy (s 10..17)
  for (const sg of [-1, 1]) {
    const t0 = sg * 20.3, t1 = sg * 22.0, P = sg < 0 ? rect(10.1, 17.0, t1, t0) : rect(10.1, 17.0, t0, t1);
    K.hranol(F, P, K.dno, 1.3, SOKL, { vicko: false });
    K.hranol(F, P, 1.3, EW + 0.8, ZED, { vicko: TRIM });
    K.rimsa(F, P, EW + 0.2, 0.6, 0.5, TRIM);
    const A = sg < 0 ? [10.1, t1] : [17.0, t1], B = sg < 0 ? [17.0, t1] : [10.1, t1];
    fasada(A, B, sg < 0, { sp: 2.6, okraj: 0.9 });
    stitPul(A, B, EW + 0.8, 2.2);
  }

  // ======== 2) přední trakt (s −29..−14.7) s nárožními pavilony ========
  const FB = rect(-29.0, -14.7, -25.8, 25.8);
  K.hranol(F, FB, K.dno, 1.3, SOKL, { vicko: false });
  K.hranol(F, FB, 1.3, EW, ZED, { vicko: false });
  K.rimsa(F, FB, EW - 0.6, 0.6, 0.6, TRIM);
  // střecha předního traktu bez nárožních pavilonů (ty mají vlastní kupolky)
  const FBR = [[-29.0, -19.4], [-19.4, -19.4], [-19.4, -25.8], [-14.7, -25.8], [-14.7, 25.8], [-19.4, 25.8], [-19.4, 19.4], [-29.0, 19.4]];
  const FBI = loft(FBR, [[-0.35, EW - 0.1], [1.4, 19.8], [3.4, 21.7]], ROOF);
  K.deska(F, FBI, 21.7, K.sv(ROOF, 0.92), { buf: 'R' });
  // vikýře (oválná „volská oka“ – v mapě stačí malé vikýře) na přední mansardě po stranách centrálního pavilonu
  for (const sg of [-1, 1]) for (const t of [9.0, 12.5, 16.0]) K.vikyr(F, -29.05, sg * t, Math.PI / 2, 1.3, 1.6, EW + 0.05, 1.8, TRIM, DOME, { ram: TRIM });
  for (const s of [-17.2]) K.vikyr(F, s, -25.85, Math.PI, 1.3, 1.6, EW + 0.05, 1.8, TRIM, DOME, { ram: TRIM });

  // JZ bok předního traktu (k divákovi): pavilon (s −29..−19.4) a krátký úsek do křídla
  {
    const A = [-29.0, -25.8], B = [-14.7, -25.8];
    const [pA, pB] = usek(A, B, 0, 9.6), [qA, qB] = usek(A, B, 9.6, 14.3);
    K.okna(F, pA, pB, { pocet: 1, sirka: 2.0, rady: [[2.2, 5.2]], oblouk: 'pul', sklo: SKLO, ram: TRIM, parapet: false });
    K.okna(F, pA, pB, { pocet: 1, sirka: 2.2, rady: [[8.0, 12.6]], oblouk: 'pul', sklo: SKLO, ram: TRIM, pricle: RAM, parapet: false });
    K.okna(F, pA, pB, { pozice: [1.4, 8.2], pocet: 2, sirka: 0.8, rady: [[8.6, 11.4]], sklo: SKLO, ram: TRIM, parapet: false });
    K.okna(F, qA, qB, { pocet: 1, sirka: 1.6, rady: [[2.4, 5.0]], oblouk: 'seg', sklo: SKLO, ram: TRIM, parapet: false });
    K.okna(F, qA, qB, { pocet: 1, sirka: 1.75, rady: [[8.0, 12.3]], oblouk: 'pul', sklo: SKLO, ram: TRIM, pricle: RAM, parapet: false });
    pas(A, B, 6.6, 0.45, 0.22, TRIM); pas(A, B, 14.0, 0.5, 0.08, BOS);
    K.pasy(F, A, B, 1.3, 6.6, 0.7, BOS);
    K.pilastry(F, A, B, [0.35, 2.6, 7.0, 9.3], 0.7, 0.3, 1.3, 15.4, TRIM);    // nárožní pilastry pavilonu (laser: výstupky u t = ±27)
  }
  // SV bok (odvrácený): jednodušší
  fasada([-14.7, 25.8], [-29.0, 25.8], false, { sp: 3.2 });
  // zadní strana předního traktu u nároží (t ±20.4..25.8)
  for (const [A, B] of [[[-14.7, -25.8], [-14.7, -20.4]], [[-14.7, 20.4], [-14.7, 25.8]]]) fasada(A, B, false, { okraj: 0.8 });

  // hlavní průčelí (s = −29, normála −s): úseky od t = 25.8 k −25.8
  {
    const A = [-29.0, 25.8], B = [-29.0, -25.8];
    for (const [u0, u1] of [[6.4, 19.6], [32.0, 45.2]]) {                      // boční úseky s lodžiemi v přízemí a třemi okny v patře
      const [a, b] = usek(A, B, u0, u1);
      K.quad('X', F, [a[0] - 0.05, a[1], 1.4], [b[0] - 0.05, b[1], 1.4], [b[0] - 0.05, b[1], 6.4], [a[0] - 0.05, a[1], 6.4], LOG);
      K.sloupy(F, [a[0] - 0.9, a[1] - 0.8], [b[0] - 0.9, b[1] + 0.8], 4, 1.4, 6.5, 0.32, TRIM);
      K.box(F, a[0] - 1.3, a[0] + 0.02, Math.min(a[1], b[1]), Math.max(a[1], b[1]), 6.5, 7.0, TRIM);
      K.balustrada(F, [a[0] - 1.1, a[1]], [b[0] - 1.1, b[1]], 7.0, 0.85, TRIM, { krok: 0.6, sokl: false });
      K.okna(F, a, b, { pocet: 3, okraj: 2.2, sirka: 2.1, rady: [[8.0, 12.6]], oblouk: 'pul', sklo: SKLO, ram: TRIM, pricle: RAM, parapet: false });
      pas(a, b, 14.0, 0.5, 0.08, BOS);
    }
    for (const [u0, u1] of [[0, 6.4], [45.2, 51.6]]) {                         // čela nárožních pavilonů: portál, okno s balkonem
      const [a, b] = usek(A, B, u0, u1);
      K.okna(F, a, b, { pocet: 1, sirka: 2.0, rady: [[1.4, 5.4]], oblouk: 'pul', sklo: LOG, ram: TRIM, ramS: 0.3, parapet: false });
      K.okna(F, a, b, { pocet: 1, sirka: 1.5, rady: [[8.2, 12.2]], sklo: SKLO, ram: TRIM, pricle: RAM, parapet: false });
      K.balustrada(F, [a[0] - 0.7, a[1] + Math.sign(b[1] - a[1]) * 1.2], [b[0] - 0.7, b[1] - Math.sign(b[1] - a[1]) * 1.2], 7.0, 0.85, TRIM, { krok: 0.6 });
      pas(a, b, 6.6, 0.45, 0.22, TRIM); K.pasy(F, a, b, 1.3, 6.6, 0.7, BOS);
      K.pilastry(F, a, b, [0.35, 6.05], 0.7, 0.3, 1.3, 15.4, TRIM);
    }
  }

  // nárožní pavilony: vyšší atika, půlkruhové štíty na průčelí a na boku, čtvercová kupolka s lucernou a špicí
  for (const sg of [-1, 1]) {
    const t0 = sg < 0 ? -25.8 : 19.4, t1 = sg < 0 ? -19.4 : 25.8, P = rect(-29.0, -19.4, t0, t1), HP = 17.6;
    K.hranol(F, P, EW - 0.6, HP, ZED, { vicko: K.sv(ROOF, 0.9), vickoBuf: 'R' });
    K.rimsa(F, P, HP - 0.55, 0.55, 0.55, TRIM);
    const front = sg < 0 ? [[-29.0, -19.4], [-29.0, -25.8]] : [[-29.0, 25.8], [-29.0, 19.4]];
    const bok = sg < 0 ? [[-29.0, -25.8], [-19.4, -25.8]] : [[-19.4, 25.8], [-29.0, 25.8]];
    stitPul(front[0], front[1], HP, 2.2);
    stitPul(bok[0], bok[1], HP, 2.4);
    const tc = sg * 22.6, sc = -24.6, hb = 18.6;
    ckupole(sc, tc, hb, [[3.1, 0], [3.2, 0.35], [2.95, 1.2], [2.45, 2.5], [1.8, 3.6], [1.25, 4.4], [1.1, 4.7]], DOME);
    K.deska(F, rect(sc - 1.1, sc + 1.1, tc - 1.1, tc + 1.1), hb + 4.7, DOME, { buf: 'R' });
    K.box(F.sub(sc, tc), -0.6, 0.6, -0.6, 0.6, hb + 4.7, hb + 5.6, DOME);       // lucerna
    hrebinek(sc, tc, 1.0, hb + 4.7, 0.5);
    spice(sc, tc, hb + 5.6, 2.8, 0.1);
    // oválná okénka (volská oka) v kupolce na čele a boku
    K.okna(F, ...(sg < 0 ? [[sc - 3.0, tc + 1], [sc - 3.0, tc - 1]] : [[sc - 3.0, tc + 1], [sc - 3.0, tc - 1]]), { pocet: 1, sirka: 0.9, rady: [[hb + 1.2, hb + 1.7]], oblouk: 'pul', sklo: SKLO, ram: TRIM, parapet: false, od: 0.1 });
  }

  // ======== 3) centrální vstupní pavilon s velkou kupolí ========
  {
    const P = rect(-34.6, -21.0, -6.2, 6.2), HC = 18.0, HA = 20.2;
    K.hranol(F, P, K.dno, 1.6, SOKL, { vicko: false });
    K.hranol(F, P, 1.6, HA, ZED, { vicko: K.sv(ROOF, 0.9), vickoBuf: 'R' });
    K.rimsa(F, P, HC - 0.6, 0.6, 0.75, TRIM);
    K.rimsa(F, P, HA - 0.35, 0.35, 0.35, TRIM);
    K.rimsa(F, P, 7.0, 0.5, 0.3, TRIM);
    const A = [-34.6, 6.2], B = [-34.6, -6.2];                                 // průčelí
    for (const u of [2.4, 6.2, 10.0]) K.dvere(F, A, B, u, 1.7, 5.2, { h0: 1.8, barva: RAM, ram: TRIM, ramS: 0.25 });
    K.okna(F, A, B, { pozice: [2.4, 6.2, 10.0], pocet: 3, sirka: 2.3, rady: [[8.4, 13.4]], oblouk: 'pul', sklo: SKLO, ram: TRIM, pricle: RAM, parapet: false });
    K.pilastry(F, A, B, [0.5, 4.3, 8.1, 11.9], 0.8, 0.35, 7.5, 17.4, TRIM);
    K.pasy(F, A, B, 1.6, 7.0, 0.7, BOS);
    K.balustrada(F, [-35.3, 5.6], [-35.3, -5.6], 7.5, 0.9, TRIM, { krok: 0.6 });
    K.box(F, -35.5, -34.6, -6.0, 6.0, 7.0, 7.5, TRIM);
    // atika s nápisovými deskami
    K.profil(F, [-34.7, 4.8], [-34.7, -4.8], [[0, 15.0], [9.6, 15.0], [9.6, 16.2], [0, 16.2]], 0.15, TRIM, { od: 0 });
    // boky pavilonu (JZ je vidět): okno v patře, okno v přízemí
    for (const [a, b] of [[[-34.6, -6.2], [-29.0, -6.2]], [[-29.0, 6.2], [-34.6, 6.2]]]) {
      K.okna(F, a, b, { pocet: 1, sirka: 2.0, rady: [[8.4, 13.2]], oblouk: 'pul', sklo: SKLO, ram: TRIM, pricle: RAM, parapet: false });
      K.okna(F, a, b, { pocet: 1, sirka: 1.4, rady: [[2.6, 5.4]], oblouk: 'seg', sklo: SKLO, ram: TRIM, parapet: false });
      K.pasy(F, a, b, 1.6, 7.0, 0.7, BOS);
    }
    // schodiště a sochy na podstavcích po stranách (výstupky v datech u s −38)
    K.schody(F, -38.3, -34.6, -5.6, 5.6, 0, 1.6, 6, '#c9c2b3');
    for (const sg of [-1, 1]) {
      K.box(F, -38.3, -35.0, sg * 6.0 - 0.7, sg * 6.0 + 0.7, K.dno, 2.6, SOKL, { top: TRIM });
      K.socha(F, -36.6, sg * 6.0, 2.6, 2.3, '#e4ded0', { a: Math.PI, ruka: true });
    }
    // velká čtvercová kupole (laser 31 m) s kartušemi, plošinou, hřebínkem a špicí
    const sc = -27.8, hb = HA;
    ckupole(sc, 0, hb, [[6.2, 0], [6.35, 0.45], [6.0, 1.7], [5.25, 3.8], [4.3, 5.9], [3.3, 7.7], [2.5, 8.9], [2.3, 9.3]], DOME);
    const top = hb + 9.3;
    K.deska(F, rect(sc - 2.3, sc + 2.3, -2.3, 2.3), top, DOME, { buf: 'R' });
    hrebinek(sc, 0, 2.2, top, 0.9);
    for (const [ds, dt] of [[-2.1, -2.1], [2.1, -2.1], [2.1, 2.1], [-2.1, 2.1]]) spice(sc + ds, dt, top, 1.6, 0.08);
    K.box(F.sub(sc, 0), -0.5, 0.5, -0.5, 0.5, top, top + 1.4, CREST);
    spice(sc, 0, top + 1.4, 4.2, 0.12);
    // kartuše se znakem na čele kupole a v bocích (oblouková deska stojící na patě kupole)
    const kart = (a, b, w, v) => {
      const p = [[0, hb - 0.2], [w, hb - 0.2]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * Math.PI; p.push([w / 2 + Math.cos(q) * w / 2, hb + v + Math.sin(q) * w * 0.45]); }
      K.profil(F, a, b, p, 0.7, TRIM, { od: -0.9 });
    };
    kart([sc - 6.15, 2.3], [sc - 6.15, -2.3], 4.6, 3.0);
    kart([sc - 1.8, -6.15], [sc + 1.8, -6.15], 3.6, 2.2);
    kart([sc + 1.8, 6.15], [sc - 1.8, 6.15], 3.6, 2.2);
    K.okna(F, [sc - 6.6, 1.0], [sc - 6.6, -1.0], { pocet: 1, sirka: 1.2, rady: [[hb + 1.0, hb + 2.3]], sklo: '#a8443a', ram: K.C.zlato, ramS: 0.2, parapet: false, sviti: 0 });   // znak
  }

  // ======== 4) blok věže za apsidou ========
  {
    const P = rect(31.7, 38.3, -5.4, 5.6), H = EW - 0.4;
    K.hranol(F, P, K.dno, 1.3, SOKL, { vicko: false });
    K.hranol(F, P, 1.3, H, ZED, { vicko: false });
    K.rimsa(F, P, H - 0.6, 0.6, 0.5, TRIM);
    K.sedlo(F, 31.7, 38.3, -5.4, 5.6, H, 2.2, ROOF, { osa: 't', valba: true, presah: 0.3 });
    for (const e of K.hrany(F, P)) if (e.n[0] > -0.9) fasada(e.A, e.B, e.divak > 0.05, { okraj: 0.8, sp: 3.0 });
    // hranolová věž s hodinami, osmibokou lucernou a bání (laser 27.5 m; špice z fotek)
    const sc = 35.0, tc = 0.1, w = 2.3, H0 = H + 1.0, H1 = 25.0;
    const T = rect(sc - w, sc + w, tc - w, tc + w);
    K.hranol(F, T, H0 - 2, H1, ZED, { vicko: false });
    K.rimsa(F, T, H1 - 0.5, 0.5, 0.45, TRIM);
    for (let i = 0; i < 4; i++) {
      const a = T[i], b = T[(i + 1) % 4];
      K.okna(F, a, b, { pocet: 1, sirka: 1.3, rady: [[H1 - 4.6, H1 - 1.6]], oblouk: 'pul', sklo: '#2e343b', ram: TRIM, parapet: false, sviti: 0 });
      K.hodiny(F, a, b, w, H0 + 2.0, 0.95);
      K.pilastry(F, a, b, [0.3, 2 * w - 0.3], 0.6, 0.2, H0 - 1, H1 - 0.5, TRIM);
    }
    K.valec(F, sc, tc, 1.75, H1, H1 + 2.6, 8, ZED);
    K.rimsa(F.sub(sc, tc), Array.from({ length: 8 }, (_, i) => [Math.cos(i / 8 * Math.PI * 2) * 1.75, Math.sin(i / 8 * Math.PI * 2) * 1.75]), H1 + 2.2, 0.4, 0.3, TRIM);
    K.rotace(F, sc, tc, H1 + 2.6, [[2.0, 0], [1.9, 0.8], [1.4, 1.8], [0.7, 2.6], [0.3, 3.0]], 8, DOME, { buf: 'R' });
    spice(sc, tc, H1 + 5.6, 2.6, 0.1);
  }
}
