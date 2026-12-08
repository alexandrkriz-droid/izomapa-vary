// Vila Fink (Krále Jiřího 1181), historismus s hradními motivy. Modelář: modelar-k.
// Krémově žlutá omítka, světlejší šambrány a římsy, oranžovočervené taškové střechy. K ulici (JZ, −s): vlevo (SZ, +t) hranolová
// věž se strmou jehlanovou střechou, vikýři a obloučkovým vlysem pod římsou (nahoře trojice lomených oken), vpravo (JV, −t)
// křídlo se stupňovitým štítem, pod ním půlválcový arkýř s balkonem a dřevěnou stříškou, mezi nimi úsek s balkony.
// Za věží mansardová střecha s vikýři, na SZ nižší křídlo s terasou, vzadu (SV) plochá přístavba skoro v úrovni terénu.
// U ulice (asi 14 m před průčelím) brána „Villa Fink“ se dvěma věžičkami s černými kužely (nápis vynechán).
// Podle fotek z Commons (01–07, Zorka Sojka, Dobroš), ortofota a laseru (medián 21,4 m, max 25,5 m; přístavba ~0 m).
// Rámec K.F: −s = JZ (ulice, k divákovi), +s = SV, +t = SZ (vila Dieterle), −t = JV.
export default function (M, K) {
  const F = K.F;
  const ZED = '#e8d3a0', ZED2 = '#e0c992', SVETLA = '#f2e7c9', SOKL = '#a2998a', TASKY = '#b65b38', TASKY2 = '#a44f31';
  const BRIDLICE = '#3a3f44', SKLO = '#433c36', RAM = '#6e4a33', KOV = '#2c2b2b', STRISKA = '#6f6156';
  const E = 17.0, ET = 18.3;                                    // okap hlavní hmoty, okap věže
  const R = [[2.9, 4.9], [6.5, 8.6], [10.1, 12.2], [13.6, 15.6]]; // okna po patrech (přízemí … 3. patro)
  const SW = -14.22;                                            // uliční průčelí

  // ===== půdorysy (s, t) =====
  const HLAVNI = [[SW, 4.71], [SW, -7.75], [3.22, -8.12], [5.09, -6.19], [4.89, -3.0], [4.75, 5.5], [-3.88, 5.6], [-3.93, 8.07],
    [-8.74, 8.01], [-8.73, 5.64], [-13.45, 5.58]];
  const NIZKE = [[-2.6, 5.5], [4.75, 5.5], [4.62, 8.11], [-2.61, 8.12]];
  const PRISTAVBA = [[4.89, -3.0], [15.56, -2.96], [15.49, 6.42], [4.63, 6.33]];

  // ===== 1) hmoty =====
  K.hranol(F, HLAVNI, K.dno, 2.1, SOKL, { vicko: false });
  K.hranol(F, HLAVNI, 2.1, E, ZED, { vicko: false });
  K.rimsa(F, HLAVNI, 2.1, 0.2, 0.08, SVETLA);
  K.rimsa(F, HLAVNI, E - 0.45, 0.45, 0.4, SVETLA);
  // věž vyšší o kus zdi s obloučkovým vlysem
  const VEZ = [[SW, -0.3], [-7.6, -0.3], [-7.6, 5.62], [-13.45, 5.58], [SW, 4.71]];
  K.hranol(F, VEZ, E - 0.45, ET, ZED, { vicko: false });
  K.rimsa(F, VEZ, ET - 0.35, 0.35, 0.45, SVETLA);
  for (const e of K.hrany(F, VEZ)) {
    if (e.n[0] > 0.5) continue;                                  // strana do domu
    const n = Math.max(1, Math.round(e.L / 0.75));
    K.okna(F, e.A, e.B, { pocet: n, sirka: e.L / n * 0.62, okraj: e.L / n * 0.5, rady: [[ET - 1.05, ET - 0.75]], oblouk: 'pul', sklo: K.sv(ZED, 0.8), ram: null, parapet: false, sviti: 0, od: 0.02 });
    K.box(F.sub((e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2, Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0])), -e.L / 2, e.L / 2, -0.12, 0.02, ET - 1.25, ET - 1.12, SVETLA);
  }
  // nižší křídlo na SZ s terasou
  K.hranol(F, NIZKE, K.dno, 2.1, SOKL, { vicko: false });
  K.hranol(F, NIZKE, 2.1, 8.4, ZED, { vicko: '#9a8f80' });
  K.rimsa(F, NIZKE, 8.0, 0.4, 0.3, SVETLA);
  K.balustrada(F, [-2.6, 8.3], [4.6, 8.3], 8.4, 0.9, SVETLA, { krok: 0.35 });
  // plochá přístavba vzadu (střecha v úrovni terénu u domu)
  K.hranol(F, PRISTAVBA, K.dno, 0.25, '#7d776d', { vicko: '#3e464f' });

  // okno s rámem (zeď A -> B, vnějšek vpravo, u od A)
  const okno = (A, B, u, rada, o = {}) => K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: o.w ?? 1.15, rady: [rada], oblouk: o.oblouk, sklo: SKLO, ram: SVETLA, ramS: 0.14, pricle: o.pricle === false ? false : RAM, parapet: true, od: 0.05 });
  const balkon = (A, B, u, w, h, hl) => {
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const G = F.sub(A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L, ang);
    K.box(G, -w / 2, w / 2, -hl, 0, h - 0.25, h, SVETLA);
    K.balustrada(G, [-w / 2, -hl + 0.06], [w / 2, -hl + 0.06], h, 0.95, KOV, { krok: 0.22, sokl: false });
  };

  // ===== 2) uliční průčelí JZ =====
  const UA = [SW, 4.71], UB = [SW, -7.75], uU = (t) => 4.71 - t;
  // věž (t −0.3 … 4.71): přízemí a 1. patro obdélná, 2. patro široké segmentové, 3. patro trojice lomených oken
  {
    const tc = 2.2;
    okno(UA, UB, uU(tc), R[0], { w: 1.3 });
    okno(UA, UB, uU(tc), R[1], { w: 1.6 });
    okno(UA, UB, uU(tc), R[2], { w: 1.8, oblouk: 'seg' });
    K.okna(F, UA, UB, { pozice: [uU(tc + 0.8), uU(tc), uU(tc - 0.8)], pocet: 3, sirka: 0.55, rady: [[R[3][0], R[3][1] - 0.2]], oblouk: 'lom', sklo: SKLO, ram: SVETLA, ramS: 0.1, parapet: false, od: 0.05 });
    K.box(F.sub(SW, tc, Math.PI / 2), -1.4, 1.4, 0, 0.15, R[3][0] - 0.25, R[3][0] - 0.05, SVETLA);
    K.okna(F, UA, UB, { pozice: [uU(tc)], pocet: 1, sirka: 0.7, rady: [[0.7, 1.6]], sklo: SKLO, ram: null, parapet: false });   // suterén
  }
  // úsek s balkony (t −2.4 … −0.3)
  {
    const tc = -1.35;
    for (const r of R) okno(UA, UB, uU(tc), r, { w: 1.0 });
    balkon(UA, UB, uU(tc), 1.7, R[1][0], 0.7);
    balkon(UA, UB, uU(tc), 1.7, R[2][0], 0.7);
    K.okna(F, UA, UB, { pozice: [uU(tc)], pocet: 1, sirka: 0.6, rady: [[0.8, 1.6]], sklo: SKLO, ram: null, parapet: false });
  }
  // půlválcový arkýř pod štítem (t −6.0 … −2.5)
  {
    const tc = -4.25, r = 1.75, ARK = [];
    for (let i = 0; i <= 6; i++) { const a = Math.PI / 2 + i / 6 * Math.PI; ARK.push([SW + Math.cos(a) * r * 0.8, tc + Math.sin(a) * r]); }
    const P = ARK.reverse();
    K.hranol(F, P, K.dno, 2.1, SOKL, { vicko: false });
    K.hranol(F, P, 2.1, 13.2, ZED, { vicko: SVETLA });
    K.rimsa(F, P, 13.0, 0.25, 0.12, SVETLA);
    let okulus = false;
    for (const e of K.hrany(F, P)) {
      if (e.n[0] > 0.3 || e.L < 0.6) continue;
      for (const [i, rr] of R.slice(0, 3).entries()) {
        if (i === 1 && !okulus && Math.abs(e.n[1]) < 0.3 && (okulus = true)) { K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.55, okraj: 0.1, rady: [[7.2, 7.75]], oblouk: 'pul', sklo: SKLO, ram: SVETLA, ramS: 0.08, parapet: false, od: 0.05 }); continue; }   // okulus
        K.okna(F, e.A, e.B, { pocet: 1, sirka: Math.min(0.75, e.L * 0.6), okraj: 0.1, rady: [rr], sklo: SKLO, ram: SVETLA, ramS: 0.08, pricle: RAM, parapet: false, od: 0.05 });
      }
    }
    // balkon na arkýři se zábradlím, za ním lodžie 3. patra a dřevěná stříška na konzolách
    const bal = P.map(([s, t]) => [s, t]);
    for (let i = 0; i + 1 < bal.length; i++) K.balustrada(F, bal[i], bal[i + 1], 13.2, 0.95, KOV, { krok: 0.22, sokl: false });
    K.okna(F, UA, UB, { pozice: [uU(tc)], pocet: 1, sirka: 2.4, rady: [[13.3, 15.9]], oblouk: 'seg', sklo: '#5b4a3a', ram: SVETLA, ramS: 0.18, parapet: false, sviti: 0.2, od: 0.03 });
    K.sedlo(F, SW - 1.9, SW + 0.2, tc - 2.0, tc + 2.0, 16.2, 1.0, STRISKA, { valba: [1.0, 0], presah: 0.15, stit: false, tasky: false });
    for (const tt of [tc - 1.7, tc + 1.7]) K.tram(F, [SW, tt, 15.0], [SW - 1.8, tt, 16.15], 0.14, 0.14, STRISKA);
  }
  // 3. patro vedle lodžie
  for (const t of [-7.0]) for (const r of R) okno(UA, UB, uU(t), r, { w: 0.8 });

  // ===== 3) ostatní fasády (JV a SZ jsou z mapy vidět skoro z boku) =====
  for (const e of K.hrany(F, HLAVNI)) {
    if (e.L < 1.0 || (e.n[0] < -0.9 && e.A[0] < SW + 0.3)) continue;   // uliční průčelí je výše
    const z = { rozestup: 2.9, sirka: 1.05, okraj: 0.9, sklo: SKLO, ram: SVETLA, ramS: 0.12, pricle: e.divak > -0.2 ? RAM : false, parapet: e.divak > -0.2, od: 0.05 };
    if (e.L < 2.6) { delete z.rozestup; z.pocet = 1; z.okraj = 0.2; z.sirka = Math.min(0.9, e.L * 0.5); }
    const veze = e.A[0] < -7.5 && e.B[0] < -7.5;                 // stěny věže a zkosení: obloukem zaklenutá okna
    K.okna(F, e.A, e.B, { ...z, rady: [R[0], R[1], R[3]], oblouk: veze ? 'pul' : 0 });
    K.okna(F, e.A, e.B, { ...z, rady: [R[2]], oblouk: 'seg' });
  }
  for (const e of K.hrany(F, NIZKE)) if (e.L > 3 && e.n[1] > 0.5) K.okna(F, e.A, e.B, { rozestup: 2.6, sirka: 1.0, okraj: 0.8, rady: [R[0], [6.0, 7.6]], sklo: SKLO, ram: SVETLA, ramS: 0.1, od: 0.05 });

  // ===== 4) střechy =====
  // věž: strmý jehlan s vikýři a špicí
  K.sedlo(F, SW, -7.6, -0.3, 5.62, ET, 7.2, TASKY, { valba: true, presah: 0.45 });
  const sv = [(SW - 7.6) / 2, (5.62 - 0.3) / 2];
  K.box(F.sub(sv[0], sv[1] - 0.35), -0.03, 0.03, -0.03, 0.03, ET + 6.8, ET + 8.3, KOV);
  K.koule(F, sv[0], sv[1] - 0.35, ET + 7.6, 0.12, KOV);
  K.vikyr(F, SW + 1.4, sv[1], Math.PI / 2, 1.1, 1.0, ET + 1.0, 1.2, ZED, TASKY2, { ram: SVETLA });
  K.vikyr(F, sv[0], 5.62 - 1.4, 0, 1.1, 1.0, ET + 1.0, 1.2, ZED, TASKY2, { ram: SVETLA });
  K.vikyr(F, sv[0], -0.3 + 1.4, Math.PI, 1.1, 1.0, ET + 1.0, 1.2, ZED, TASKY2, { ram: SVETLA });
  // křídlo se stupňovitým štítem k ulici (hřeben podél s)
  const GA = [SW, -0.3], GB = [SW, -7.8];
  K.sedlo(F, SW, -6.5, -7.95, -0.3, E, 4.4, TASKY, { presah: 0.4, stit: false });
  K.stit(F, GA, GB, E - 0.2, 5.6, ZED, 'stupne', { n: 4, tl: 0.6, od: -0.3, lem: TASKY2 });
  K.okna(F, GA, GB, { pozice: [3.75], pocet: 1, sirka: 0.6, rady: [[E + 1.6, E + 2.0]], oblouk: 'pul', sklo: SKLO, ram: SVETLA, ramS: 0.1, parapet: false, od: 0.35 });
  // hlavní hmota za věží: mansarda s vikýři
  K.mansarda(F, -7.6, 4.95, -8.1, 5.6, E, 3.4, 1.3, 2.4, TASKY, { presah: 0.35 });
  for (const s of [-4.5, -1.0, 2.5]) {
    K.vikyr(F, s, -8.1 + 1.0, Math.PI, 1.3, 1.0, E + 0.6, 1.6, ZED, TASKY2, { ram: SVETLA });
    K.vikyr(F, s, 5.6 - 1.0, 0, 1.3, 1.0, E + 0.6, 1.6, ZED, TASKY2, { ram: SVETLA });
  }
  K.vikyr(F, 4.95 - 1.0, -1.5, -Math.PI / 2, 1.3, 1.0, E + 0.6, 1.6, ZED, TASKY2, { ram: SVETLA });
  // SZ výstupek: valbová stříška do mansardy
  K.sedlo(F, -8.74, -3.93, 4.5, 8.07, E, 3.0, TASKY2, { osa: 't', valba: [0, 1.8], presah: 0.4, stit: false });
  // JV fasáda: stupňovitý štít nad severovýchodní polovinou (pohlednice 1912, laser 23 m) a nárožní věžička na zkoseném V nároží
  {
    const A = [-8.8, -7.86], B = [-1.8, -8.01];
    K.sedlo(F, -8.8, -1.8, -8.0, -2.0, E, 4.6, TASKY, { osa: 't', presah: 0.35, stit: false });
    K.stit(F, A, B, E - 0.2, 5.4, ZED, 'stupne', { n: 3, tl: 0.6, od: -0.3, lem: TASKY2 });
    K.okna(F, A, B, { pozice: [3.15, 3.85], pocet: 2, sirka: 0.5, rady: [[E + 1.2, E + 2.4]], oblouk: 'lom', sklo: SKLO, ram: SVETLA, ramS: 0.08, parapet: false, od: 0.35 });
    const vs = 3.9, vt = -7.0, O = Array.from({ length: 8 }, (_, i) => [vs + Math.cos(i / 8 * Math.PI * 2 + Math.PI / 8) * 1.05, vt + Math.sin(i / 8 * Math.PI * 2 + Math.PI / 8) * 1.05]);
    K.jehlan(F, vs, vt, 0.4, 1.05, E - 4.5, E - 3.3, 8, SVETLA, { buf: 'X', rot: Math.PI / 8 });
    K.hranol(F, O, E - 3.3, E + 1.4, ZED, { vicko: false });
    K.rimsa(F, O, E + 1.1, 0.3, 0.2, SVETLA);
    K.jehlan(F, vs, vt, 1.35, 0.01, E + 1.4, E + 4.6, 8, TASKY, { rot: Math.PI / 8 });
  }
  // komíny
  for (const [s, t, h] of [[-5.5, -6.0, 23.0], [-0.5, 3.8, 24.6], [2.8, -5.0, 22.6]]) {
    K.box(F.sub(s, t), -0.45, 0.45, -0.35, 0.35, h - 3.0, h, ZED2, { top: '#4a4440' });
    K.box(F.sub(s, t), -0.55, 0.55, -0.45, 0.45, h - 0.25, h, SVETLA, { top: '#4a4440' });
  }

  // ===== 5) brána u ulice („Villa Fink“, nápis vynechán) =====
  {
    const sb = -28.5, h0 = K.vyskaF(F, sb, -0.8), G = F.sub(sb, -0.8, 0, h0);
    const pil = (tc) => {
      K.box(G, -0.6, 0.6, tc - 0.6, tc + 0.6, -1.5, 4.9, ZED);
      K.box(G, -0.7, 0.7, tc - 0.7, tc + 0.7, 4.9, 5.15, SVETLA);
      K.box(G, -0.45, 0.45, tc - 0.45, tc + 0.45, 5.15, 6.2, ZED);
      K.okna(G, [-0.46, tc + 0.3], [-0.46, tc - 0.3], { pocet: 1, sirka: 0.18, okraj: 0.05, rady: [[5.4, 5.9]], sklo: KOV, ram: null, parapet: false, sviti: 0 });
      K.jehlan(G, 0, tc, 0.62, 0.01, 6.2, 8.0, 8, BRIDLICE, { rot: Math.PI / 8 });
      K.koule(G, 0, tc, 7.9, 0.1, BRIDLICE);
    };
    pil(-3.0); pil(3.0);
    // oblouk s pásem pod nápisem a taškovou stříškou
    K.profil(G, [0.3, 2.4], [0.3, -2.4], [[0, 3.0], [0.35, 3.55], [0.9, 3.85], [2.4, 3.95], [3.9, 3.85], [4.45, 3.55], [4.8, 3.0], [4.8, 4.9], [0, 4.9]], 0.6, ZED, { od: 0 });
    K.box(G, -0.42, 0.42, -2.4, 2.4, 4.9, 5.05, SVETLA);
    K.sedlo(G, -0.55, 0.55, -2.4, 2.4, 5.05, 0.45, TASKY, { osa: 't', presah: 0.12, stit: false });
    K.box(G, -0.04, 0.04, -2.4, 2.4, -0.2, 2.3, KOV);           // kovaná vrata
  }
}
