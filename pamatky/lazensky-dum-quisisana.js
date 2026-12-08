// Quisisana Palace, Mariánskolázeňská 298/3, 1888, novorenesanční lázeňský dům na nábřeží Teplé. Průčelí k řece (JZ, k divákovi mapy):
// červená omítka s krémovými pásy (bosáž), krémové šambrány a římsy. 5 úseků: krajní osy, mírně předstupující rizality (karyatidy
// v přízemí, vstup v pravém), uprostřed čtyřosá lodžie přes 4 patra se sloupy (balustrády v 1. a 2. patře, kovová zábradlí ve 3. a 4.)
// a markýzami. Nad korunní římsou trojúhelné štíty nad krajními osami a rizality, za nimi dvě nárožní věžičky s mansardovou
// břidlicovou střechou, volskými oky a mřížkou, plochá střecha se světlíky. Nápis hotelu na střeše záměrně vynechán.
// Podle fotek z Commons (03, 08 průčelí čelně, 06, 09 šikmo, 01, 04, 05 z dálky, 07 detail karyatid), ortofota a laseru (střecha ~25 m).
// Rámec K.F: průčelí je hrana UA (SZ konec) -> UB (JV konec), vnějšek k JZ; terén rovný (M.g = chodník).
export default function (M, K) {
  const F = K.F;
  const RED = '#c9705a', KREM = '#e8d5ab', KREM2 = '#d9c296', SLOUP = '#d8b680', SOKL = '#d8c39a', SKLO = '#3e4a57', SKLO2 = '#2d343c';
  const KOV = '#3d4845', BRID = '#4c535c', PLECH = '#8e969b', STRECHA = '#73777b', MARKYZA = '#e9e6dc';
  const E = 24.4;                                     // korunní římsa (fotka 09 × laser 25 m)

  // půdorys z dat (oid b91b9543), proti směru hodin; průčelí = poslední hrana UA -> UB
  const UA = [14.03, -10.3], UB = [9.77, 10.3];
  const L = Math.hypot(UB[0] - UA[0], UB[1] - UA[1]), d = [(UB[0] - UA[0]) / L, (UB[1] - UA[1]) / L], n = [d[1], -d[0]];
  const ang = Math.atan2(d[1], d[0]);
  const X = (u, k = 0) => [UA[0] + d[0] * u + n[0] * k, UA[1] + d[1] * u + n[1] * k];   // bod na průčelí (k > 0 ven)
  const G0 = F.sub(UA[0], UA[1], ang);                                                // s' podél průčelí, −t' ven
  const SEK = { r0: 2.5, l0: 6.6, l1: 14.4, r1: 18.5 }, LH = 1.9;                     // rizality a lodžie (hloubka LH)
  const ZADNI = [UB, [3.01, 7.15], [-3.73, 8.21], [-4.55, 7.6], [-7.16, 10.3], [-14.02, 5.27], [-13.07, 1.36], [-7.23, 2.55], [-4.74, -9.99], [4.3, -9.56], UA];
  const P = [...ZADNI, X(SEK.l0), X(SEK.l0, -LH), X(SEK.l1, -LH), X(SEK.l1)];
  const P0 = [...ZADNI];
  const ZADNIBARVA = '#d2bf9b';                                                       // dvorní strany (bez fotek) střídmě
  for (let i = 0; i < P.length; i++) {
    const A = P[i], B = P[(i + 1) % P.length], prucel = i >= ZADNI.length - 1;
    K.quad(null, F, [...A, K.dno], [...B, K.dno], [...B, E], [...A, E], prucel ? RED : ZADNIBARVA);
  }
  K.box(G0, SEK.l0, SEK.l1, 0, LH + 0.05, K.dno, 7.0, RED);                           // přízemí pod lodžií
  K.deska(F, P0, E + 0.3, STRECHA);

  const pasyBox = (u0, u1, k, h0, h1, krok = 0.56, t = 0.2) => {                         // krémové pásy bosáže na červené
    for (let h = h0 + krok / 2; h < h1 - 0.1; h += krok) K.box(G0, u0, u1, -k - 0.03, -k + 0.02, h, h + t, KREM2);
  };
  const okna = (poz, rady, o = {}, k = 0) => K.okna(G0, [0, -k], [L, -k], { pozice: poz, pocet: poz.length, sirka: 1.25, rady, sklo: SKLO, ram: KREM, ramS: 0.22, pricle: '#f3efe4', ...o });
  const pas = (h, v, k, u0 = 0, u1 = L, col = KREM) => K.box(G0, u0, u1, -k, 0.02, h, h + v, col);
  const zabradli = (u0, u1, k, h, v = 1.0) => {
    K.box(G0, u0, u1, -k, -k + 0.07, h + v - 0.07, h + v, KOV);
    for (let u = u0 + 0.1; u < u1; u += 0.22) K.box(G0, u - 0.025, u + 0.025, -k, -k + 0.05, h, h + v, KOV);
  };
  const balustrada = (u0, u1, k, h) => K.balustrada(G0, [u0, -k + 0.14], [u1, -k + 0.14], h, 0.9, SLOUP, { krok: 0.3 });

  // ===== sokl, krajní osy a rizality
  pas(K.dno, -K.dno + 1.9, 0.05, 0, L, SOKL);
  K.okna(G0, [0, -0.06], [L, -0.06], { pozice: [1.25, 4.55, 8.0, 10.0, 12.0, 16.45, 19.75], pocet: 7, sirka: 0.9, rady: [[0.35, 1.3]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.1 });
  const RZ = [[SEK.r0, SEK.l0], [SEK.l1, SEK.r1]], RK = 0.45;
  for (const [u0, u1] of RZ) K.box(G0, u0, u1, -RK, 0.02, K.dno, E, RED);
  pasyBox(0, SEK.r0, 0, 1.9, E - 1.0); pasyBox(SEK.r1, L, 0, 1.9, E - 1.0);
  for (const [u0, u1] of RZ) { pasyBox(u0, u0 + 0.9, RK, 1.9, E - 1.0); pasyBox(u1 - 0.9, u1, RK, 1.9, E - 1.0); }
  const RADY = [[2.3, 5.5], [8.2, 10.9], [13.5, 16.0], [18.2, 20.2], [22.1, 23.8]];
  const KR = [1.25, L - 1.25], RC = [(SEK.r0 + SEK.l0) / 2, (SEK.l1 + SEK.r1) / 2];
  okna(KR, RADY, { parapet: true });
  for (const u of RC) {
    const G = F.sub(...X(u), ang);
    K.box(G, -1.25, 1.25, -RK - 0.08, -RK + 0.02, 1.9, E - 1.0, KREM);                 // krémový rám rizalitu
    K.okna(G, [-2.05, -RK - 0.08], [2.05, -RK - 0.08], { pozice: [2.05], pocet: 1, sirka: 1.25, rady: RADY.slice(1), sklo: SKLO, ram: KREM2, ramS: 0.2, pricle: '#f3efe4', od: 0.02 });
    for (const [h0, h1] of RADY.slice(1, 3)) K.stit(G, [-1.0, -RK - 0.1], [1.0, -RK - 0.1], h1 + 0.25, 0.55, KREM, 'troj', { tl: 0.25, od: 0, rimsa: false });
    zabradli(u - 1.2, u + 1.2, RK + 0.75, 17.3); zabradli(u - 1.2, u + 1.2, RK + 0.7, 21.2, 0.95);
    for (const h of [17.0, 21.0]) K.box(G, -1.25, 1.25, -RK - 0.75, -RK, h, h + 0.3, KREM);
  }
  // přízemí rizalitů: velké okno (vlevo) / vstup (vpravo) mezi karyatidami na konzolách
  K.okna(F.sub(...X(RC[0]), ang), [-2.05, -RK - 0.08], [2.05, -RK - 0.08], { pozice: [2.05], pocet: 1, sirka: 1.4, rady: [RADY[0]], sklo: SKLO, ram: KREM2, ramS: 0.2, pricle: '#f3efe4', od: 0.02 });
  K.dvere(F.sub(...X(RC[1]), ang), [-2.05, -RK - 0.08], [2.05, -RK - 0.08], 2.05, 1.3, 4.8, { h0: 0.9, barva: '#e8e2d2', ram: KREM2, ramS: 0.25, od: 0.02 });
  for (const u of RC) for (const du of [-1.45, 1.45]) {
    const G = F.sub(...X(u + du, RK + 0.35), ang);
    K.box(G, -0.3, 0.3, -0.25, 0.25, 1.9, 2.5, KREM);
    K.socha(G, 0, 0, 2.5, 2.3, '#eee6d2', { a: Math.PI / 2 });
    K.box(G, -0.35, 0.35, -0.3, 0.3, 4.75, 5.3, KREM);
  }
  for (const u of KR) {                                                                // frontony nad okny krajních os
    const G = F.sub(...X(u), ang);
    for (const h of [10.9, 16.0]) K.stit(G, [-0.95, -0.05], [0.95, -0.05], h + 0.3, 0.55, KREM, 'troj', { tl: 0.25, od: 0, rimsa: false });
    zabradli(u - 0.9, u + 0.9, 0.5, 21.2, 0.95);
  }

  // ===== lodžie: zadní stěna s okny, desky pater s balustrádami / zábradlími, sloupy, markýzy
  const LOP = [SEK.l0 + 0.98, SEK.l0 + 2.93, SEK.l0 + 4.88, SEK.l0 + 6.83];
  K.box(G0, SEK.l0, SEK.l1, LH - 0.06, LH - 0.02, 7.0, E - 0.6, '#9b5a49');             // zadní stěna lodžie ve stínu
  okna(LOP, RADY.slice(1), { sirka: 1.15, ram: KREM2, parapet: false }, LH - 0.08);
  for (const [h, typ] of [[7.0, 'b'], [12.4, 'b'], [17.2, 'k'], [21.2, 'k']]) {
    K.box(G0, SEK.l0, SEK.l1, -0.25, LH, h - 0.45, h, KREM);
    if (typ === 'b') balustrada(SEK.l0, SEK.l1, 0.15, h); else zabradli(SEK.l0 + 0.1, SEK.l1 - 0.1, 0.12, h);
  }
  for (const h of [11.4, 16.4, 20.4]) pas(h, 0.6, 0.3, SEK.l0, SEK.l1, KREM2);
  for (let i = 0; i < 5; i++) {
    const u = SEK.l0 + 0.12 + i * (SEK.l1 - SEK.l0 - 0.24) / 4, [s, t] = X(u, -0.15);
    for (const [h0, h1] of [[7.0, 11.4], [12.4, 16.4], [17.2, 20.4], [21.2, E - 0.6]]) K.sloupy(F, [s, t], [s, t], 1, h0, h1, 0.27, SLOUP);
  }
  for (const u of LOP) for (const h1 of [10.9, 16.0, 20.2, 23.8]) {                    // markýzy
    const G = F.sub(...X(u), ang);
    K.quad('X', G, [-0.85, LH - 0.1, h1 + 0.2], [0.85, LH - 0.1, h1 + 0.2], [0.85, -0.05, h1 - 0.7], [-0.85, -0.05, h1 - 0.7], MARKYZA);
  }
  // přízemí pod lodžií: kavárna s velkými okny, sloupky
  K.okna(G0, [0, -0.02], [L, -0.02], { pozice: LOP, pocet: 4, sirka: 1.5, rady: [[2.1, 5.4]], sklo: SKLO, ram: KREM, ramS: 0.18, parapet: false, sviti: 0.7, pricle: '#f3efe4' });
  for (let i = 0; i < 3; i++) K.pilastry(G0, [0, 0], [L, 0], [SEK.l0 + 1.95 * (i + 1)], 0.35, 0.15, 1.9, 6.4, SLOUP);
  pas(6.35, 0.6, 0.45);

  // ===== římsy a korunní římsa
  for (const [h, v, k] of [[6.4, 0.55, 0.35], [11.5, 0.3, 0.2], [16.5, 0.3, 0.2], [20.6, 0.3, 0.2]]) {
    pas(h, v, k, 0, SEK.r0); pas(h, v, k, SEK.r1, L);
    for (const [u0, u1] of RZ) pas(h, v, RK + k, u0, u1);
  }
  pas(E - 0.6, 0.35, 0.45, 0, L); pas(E - 0.25, 0.55, 0.85, 0, L, KREM2);
  for (const [u0, u1] of RZ) pas(E - 0.6, 0.9, RK + 0.6, u0 - 0.1, u1 + 0.1, KREM2);
  for (let u = 0.3; u < L; u += 0.6) K.box(G0, u - 0.08, u + 0.08, -0.75, 0.02, E - 0.6, E - 0.25, KREM);
  // atika a štíty nad krajními osami a rizality
  pas(E + 0.3, 0.55, 0.05, 0, L, RED);
  for (const [u, w, k] of [[KR[0], 2.4, 0], [KR[1], 2.4, 0], [RC[0], 3.6, RK], [RC[1], 3.6, RK]]) {
    const G = F.sub(...X(u, k), ang);
    K.box(G, -w / 2, w / 2, -0.35, 0.5, E + 0.3, E + 1.0, KREM);
    K.stit(G, [-w / 2 - 0.1, -0.4], [w / 2 + 0.1, -0.4], E + 1.0, w > 3 ? 1.1 : 0.85, KREM, 'troj', { tl: 0.4, od: 0, lem: KREM });
  }

  // ===== nárožní věžičky nad rizality: mansarda z břidlice, římsa, mřížka, špice
  for (const u of RC) {
    const [s, t] = X(u, -2.3), G = F.sub(s, t, ang), w = 2.0;
    K.box(G, -w, w, -w, w, E, E + 1.2, KREM);
    const h0 = E + 1.2, h1 = E + 4.0, w1 = w - 0.55, aw = [1, G.P(0, 0, h1)[1], G.P(0, 0, h0)[1], 0];
    const C = [[-w, -w], [w, -w], [w, w], [-w, w]], C1 = C.map(([a, b]) => [a * w1 / w, b * w1 / w]), Cm = C.map(([a, b]) => [a * (w - 0.12) / w, b * (w - 0.12) / w]);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      K.quad('R', G, [...C[i], h0], [...C[j], h0], [...Cm[j], h0 + 1.8], [...Cm[i], h0 + 1.8], BRID, aw);
      K.quad('R', G, [...Cm[i], h0 + 1.8], [...Cm[j], h0 + 1.8], [...C1[j], h1], [...C1[i], h1], BRID, aw);
    }
    K.box(G, -w1 - 0.12, w1 + 0.12, -w1 - 0.12, w1 + 0.12, h1, h1 + 0.35, PLECH);
    K.box(G, -w1 + 0.1, w1 - 0.1, -w1 + 0.1, w1 - 0.1, h1 + 0.35, h1 + 0.45, BRID);
    for (const [a, b] of [[[-w1, -w1], [w1, -w1]], [[w1, -w1], [w1, w1]], [[w1, w1], [-w1, w1]], [[-w1, w1], [-w1, -w1]]]) K.balustrada(G, a, b, h1 + 0.35, 0.55, KOV, { krok: 0.25, sokl: false });
    K.jehlan(G, 0, 0, 0.12, 0.04, h1 + 0.35, h1 + 2.4, 6, KOV, { buf: 'X' });
    K.koule(G, 0, 0, h1 + 1.2, 0.16, PLECH);
    // volské oko na plochách k ulici a do stran
    for (const [a, b] of [[[-0.55, -w - 0.08], [0.55, -w - 0.08]]]) {
      K.box(G, -0.6, 0.6, -w - 0.35, -w + 0.4, h0 + 0.2, h0 + 1.45, BRID);
      K.okna(G, a.map((q, i) => i ? q - 0.27 : q), b.map((q, i) => i ? q - 0.27 : q), { pocet: 1, sirka: 0.6, rady: [[h0 + 0.45, h0 + 0.9]], oblouk: 'pul', sklo: SKLO, ram: PLECH, ramS: 0.1, parapet: false });
    }
  }

  // ===== plochá střecha: světlíky (ortofoto), komíny
  for (const [s, t] of [[4.5, -2.0], [2.0, 2.0], [-2.0, -3.5], [-6.0, 6.0]]) K.box(F, s - 0.7, s + 0.7, t - 0.7, t + 0.7, E + 0.3, E + 0.7, '#9aa4ab');
  for (const [s, t] of [[0.5, -8.5], [-9.5, 4.0], [5.5, 6.5]]) K.box(F, s - 0.4, s + 0.4, t - 0.5, t + 0.5, E + 0.3, E + 2.0, KREM2, { top: '#3d3936' });

  // ===== dvorní a boční strany (od mapy odvrácené): jednoduché řady oken
  for (const e of K.hrany(F, P0)) {
    if (e.L < 3 || e.soused > 0.5 || (Math.abs(e.A[0] - UA[0]) < 0.01 && Math.abs(e.A[1] - UA[1]) < 0.01)) continue;
    if (e.divak > 0.5 || (e.A[1] < -9 && e.B[1] < -9)) continue;                     // průčelí a štítová zeď k SZ sousedovi
    K.okna(F, e.A, e.B, { rady: RADY.slice(0, 5), rozestup: 2.6, sirka: 1.1, sklo: SKLO, ram: '#efe6d2', ramS: 0.12, parapet: false });
  }
}
