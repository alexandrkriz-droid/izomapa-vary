// Hotel Carlsbad Plaza (Mariánskolázeňská 23), komplex pěti lázeňských domů 1888–1910 (Rudolfshof, Quirinal, Moskau, Neapel, Florencie).
// Model podle fotek z Commons (01–09), ortofota a laseru DMP 1G. Rámec K.F: +s = k SZ (podél ulice), +t = k JZ (do ulice, k divákovi).
// Hmota: uliční křídlo podél prohnuté ulice (5 podlaží + mansarda s bohatými volutovými štíty), zadní křídlo do svahu (Škroupova),
// spojovací blok na SZ konci a uprostřed, mezi nimi dva dvory se zahradami (ortofoto). Na JV nároží arkýřová věž s bání a špicí.
// Výšky: laser max 10 m nad mediánem terénu 403 m n. m. ≈ 413 m n. m. = ~23 m nad ulicí (sousední Kaiserbad 22 m nad ulicí).
export default function (M, K) {
  const F = K.F;
  const RUZ = '#d8a18c', ZLUTA = '#e3d09d', ORN = '#efe1bf', SOKL = '#a9a396', SOKL2 = '#8f897d';
  const BRID = '#4b525b', BRID2 = '#3f454d', SKLO = '#4b5868', SKLO2 = '#2f3a47', ZAB = '#5b534c', ZAHRADA = '#7c8c5c';
  const EH = 15.0, MV = 4.6, MK = 1.6;             // okap (nad M.g), mansarda: výška a odsazení

  const zedAB = (G, A, B, h0, h1, col) => K.quad('X', G, [...A, h0], [...B, h0], [...B, h1], [...A, h1], col);
  // vodorovný pás (kordon, římsa) na zdi A -> B, vnějšek vpravo
  const pas = (G, A, B, h, v, od, col) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    const Q = (P, k, z) => [P[0] + n[0] * k, P[1] + n[1] * k, z];
    K.quad('X', G, Q(A, od, h), Q(B, od, h), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', G, Q(A, 0, h + v), Q(B, 0, h + v), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', G, Q(A, 0, h), Q(B, 0, h), Q(B, od, h), Q(A, od, h), K.sv(col, 0.8));
  };
  // mansarda nad libovolným půdorysem: strmý pás od okapu dovnitř o k, nahoře plochá tmavá deska
  const mansardaP = (P, h, v, k, col, top) => {
    const A = K.ccw(P), I = K.odsad(A, -k), O = K.odsad(A, 0.25), n = A.length;
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; K.quad('R', F, [...O[i], h - 0.1], [...O[j], h - 0.1], [...I[j], h + v], [...I[i], h + v], col); }
    K.deska(F, I, h + v, top, { buf: 'R' });
  };

  // ===== půdorysy částí (s, t) – podle půdorysu z dat a ortofota =====
  const ULICE = [[40.1, 29.0], [36.1, 27.3], [22.1, 21.2], [7.5, 17.4], [3.4, 16.0], [-4.7, 16.9], [-17.9, 18.3], [-34.0, 21.8], [-44.1, 29.0], [-54.3, 15.0], [-49.1, 12.4], [-39.6, 8.6],
    [-30, 5.5], [-17, 3], [-4, 2], [4, 2], [9, 3], [23, 7.5], [37, 13.5]];
  const ZADNI = [[54.3, -2.3], [43.7, -5.2], [35.8, -9.8], [30.4, -12.3], [15.6, -17.5], [9.8, -18.2], [-1.9, -18.5], [-17.5, -27.3], [-22.1, -29.0], [-30.0, -29.0], [-34.1, -27.1], [-53.3, -9.9],
    [-46, -3.5], [-36, -16], [-29, -19], [-22.5, -19], [-20, -17], [-4, -8.5], [9.5, -8.2], [13, -7.8], [27, -3], [32, -0.5], [41, 4], [50, 6]];
  const SZBLOK = [[54.3, -2.3], [40.1, 29.0], [37, 13.5], [41, 4], [43.7, -5.2]];
  const STRED = [[9, 3], [4, 2], [-4, 2], [-17, 3], [-20, -17], [-4, -8.5], [9.5, -8.2]];
  const DVUR1 = [[9, 3], [9.5, -8.2], [13, -7.8], [27, -3], [32, -0.5], [41, 4], [37, 13.5], [23, 7.5]];
  const DVUR2 = [[-17, 3], [-30, 5.5], [-39.6, 8.6], [-41.8, -1.1], [-46, -3.5], [-36, -16], [-29, -19], [-22.5, -19], [-20, -17]];

  // ===== 1) vnější zdi po půdorysu z dat =====
  const P = K.pudorys(0, F, 0.3);
  for (const e of K.hrany(F, P)) {
    const sm = (e.A[0] + e.B[0]) / 2, tm = (e.A[1] + e.B[1]) / 2;
    const ulice = e.divak > 0.1 && tm > 7 && e.soused < 0.5;
    const col = sm > 12 ? ZLUTA : RUZ;
    if (!ulice) { K.zed(F, e.A, e.B, K.dno, EH, col, e.soused > 0.5 ? 5 : 11); pas(F, e.A, e.B, EH - 0.6, 0.6, 0.4, ORN); continue; }
    // uliční průčelí: úroveň chodníku pod hranou
    const hl = K.vyskaF(F, (e.A[0] + e.B[0]) / 2 + e.n[0] * 2, (e.A[1] + e.B[1]) / 2 + e.n[1] * 2);
    zedAB(F, e.A, e.B, K.dno, hl + 1.1, SOKL);
    zedAB(F, e.A, e.B, hl + 1.1, EH, col);
    K.pasy(F, e.A, e.B, hl + 1.1, hl + 4.6, 0.55, K.sv(col, 0.88));
    if (e.L < 2.5) continue;
    const zp = { rozestup: 2.6, sirka: 1.15, okraj: 1.0, sklo: SKLO, parapet: false, ram: ORN, ramS: 0.16 };
    K.okna(F, e.A, e.B, { ...zp, rady: [[hl + 1.5, hl + 3.9]], sirka: 1.3, oblouk: 'pul', sklo: SKLO2 });
    const rady = []; for (let h = hl + 5.8; h + 2.1 <= EH - 1.0; h += 3.55) rady.push([h, h + 2.1]);
    K.okna(F, e.A, e.B, { ...zp, rady: rady.slice(0, 1), oblouk: 'pul' });
    K.okna(F, e.A, e.B, { ...zp, rady: rady.slice(1) });
    pas(F, e.A, e.B, hl + 4.7, 0.4, 0.2, ORN);                       // kordon nad přízemím
    pas(F, e.A, e.B, EH - 0.75, 0.75, 0.6, ORN);                     // hlavní římsa
    // balkony s litinovým zábradlím (1. a 3. patro, foto 02) – ve střední části každého úseku
    for (const hb of [hl + 5.2, hl + 12.3]) {
      const L = e.L, d = [(e.B[0] - e.A[0]) / L, (e.B[1] - e.A[1]) / L], n = e.n;
      const Q = (u, k, z) => [e.A[0] + d[0] * u + n[0] * k, e.A[1] + d[1] * u + n[1] * k, z];
      const u0 = L * (hb > hl + 8 ? 0.3 : 0.18), u1 = L - u0;
      K.quad('X', F, Q(u0, 0.9, hb), Q(u1, 0.9, hb), Q(u1, 0.9, hb + 0.25), Q(u0, 0.9, hb + 0.25), ORN);
      K.quad('X', F, Q(u0, 0, hb + 0.25), Q(u1, 0, hb + 0.25), Q(u1, 0.9, hb + 0.25), Q(u0, 0.9, hb + 0.25), K.sv(ORN, 0.9));
      K.quad('X', F, Q(u0, 0, hb), Q(u1, 0, hb), Q(u1, 0.9, hb), Q(u0, 0.9, hb), K.sv(ORN, 0.7));
      K.quad('X', F, Q(u0, 0.88, hb + 0.25), Q(u1, 0.88, hb + 0.25), Q(u1, 0.88, hb + 1.0), Q(u0, 0.88, hb + 1.0), ZAB);
    }
  }

  // ===== 2) dvory: zahrady a zdi do dvora =====
  K.deska(F, DVUR1, 0.6, ZAHRADA);
  K.deska(F, DVUR2, 3.0, ZAHRADA);
  for (const D of [DVUR1, DVUR2]) {
    const A = K.ccw(D).reverse();                                    // po směru hodin = vnějšek (zeď do dvora) vpravo
    for (let i = 0; i < A.length; i++) {
      const a = A[i], b = A[(i + 1) % A.length];
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.5) continue;
      K.zed(F, a, b, K.dno, EH, RUZ, 11);
      pas(F, a, b, EH - 0.6, 0.6, 0.35, ORN);
    }
  }

  // ===== 3) střechy: mansardy (břidlice) nad křídly =====
  for (const Q of [ULICE, ZADNI, SZBLOK, STRED]) mansardaP(Q, EH, MV, MK, BRID, BRID2);

  // ===== 4) volutové štíty s vikýřovou střechou a vikýře v mansardě na uličním průčelí =====
  const ul = K.hrany(F, K.ccw(ULICE)).filter((e) => e.divak > 0.1 && (e.A[1] + e.B[1]) / 2 > 9 && e.L > 6);
  let k = 0;
  const vel0 = (q) => q % 3 !== 1;
  for (const e of ul) {
    const ang = Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]), G = F.sub(e.A[0], e.A[1], ang);   // v G: s podél hrany, −t = ven
    const n = Math.max(1, Math.round(e.L / 10.5)), krok = e.L / n;
    for (let i = 0; i < n; i++, k++) {
      const u = krok * (i + 0.5), w = vel0(k) ? 7.0 : 5.6, vel = vel0(k), v = vel ? 7.0 : 5.4;
      const sm = e.A[0] + (e.B[0] - e.A[0]) * (u / e.L), col = sm > 12 ? ZLUTA : RUZ;
      // štítová zeď nad římsou s okny
      K.box(G, u - w / 2, u + w / 2, 0.0, 2.6, EH - 0.2, EH + 1.2, col);
      K.stit(G, [u - w / 2, -0.05], [u + w / 2, -0.05], EH + 1.2, v - 1.2, col, vel ? 'vlna' : 'troj', { tl: 0.45, lem: ORN });
      K.okna(G, [u - w / 2, -0.3], [u + w / 2, -0.3], { rady: [[EH + 0.5, EH + 2.4]], pocet: vel ? 3 : 2, sirka: 0.95, okraj: 1.0, sklo: SKLO, ram: ORN, ramS: 0.12, parapet: false, oblouk: vel ? 'pul' : 0 });
      K.sedlo(G, u - w / 2 + 0.2, u + w / 2 - 0.2, 0.2, 4.0, EH + 1.0, v - 1.2, BRID, { osa: 't', presah: 0.15, stit: false });
      if (vel) { K.jehlan(G, u, -0.25, 0.22, 0.02, EH + v + 0.1, EH + v + 1.6, 4, BRID2); }
      // vikýř mezi štíty
      if (i < n - 1 || e.L > 14) {
        const uv = u + krok / 2;
        if (uv < e.L - 1.8) {
          K.box(G, uv - 0.85, uv + 0.85, 0.3, 2.6, EH + 0.2, EH + 2.5, ORN);
          K.okna(G, [uv - 0.85, 0.28], [uv + 0.85, 0.28], { rady: [[EH + 0.6, EH + 2.1]], pocet: 1, sirka: 0.9, sklo: SKLO, ram: null, parapet: false });
          K.sedlo(G, uv - 0.85, uv + 0.85, 0.1, 2.8, EH + 2.5, 0.9, BRID, { osa: 't', presah: 0.12, stit: ORN });
        }
      }
    }
  }


  // komíny na hřebenech mansard
  for (const [s, t] of [[30, 12], [18, 9], [5, 6], [-10, 7], [-24, 9.5], [-36, 13], [-47, 16], [36, -5], [20, -10], [3, -12], [-14, -18], [-28, -22], [-42, -14], [47, 6]])
    K.box(F, s - 0.5, s + 0.5, t - 0.7, t + 0.7, EH + MV - 0.2, EH + MV + 1.3, '#8a7f74', { top: '#3a3633' });
  // hlavní vchod se zelenou markýzou (Quirinal, foto 02, 06)
  { const hl = K.vyskaF(F, 0, 19); K.box(F, -2.2, 2.2, 16.6, 19.0, hl + 3.1, hl + 3.6, '#3f5c47'); K.box(F, -1.9, 1.9, 18.7, 18.9, hl + 3.6, hl + 4.3, '#3f5c47'); }

  // ===== 5) arkýřová nárožní věž s bání a špicí (JV nároží, foto 05, 09) =====
  {
    const vs = -42.6, vt = 26.4, r = 2.6, G = F.sub(vs, vt);
    const okt = Array.from({ length: 8 }, (_, i) => [Math.cos((i + 0.5) / 8 * Math.PI * 2) * r, Math.sin((i + 0.5) / 8 * Math.PI * 2) * r]);
    const hl = K.vyskaF(F, vs + 1, vt + 3);
    K.hranol(G, okt, hl + 4.8, EH + 4.0, RUZ, { vicko: false });
    for (const e of K.hrany(G, okt)) {
      if (e.divak < -0.3) continue;
      const rr = []; for (let h = hl + 5.8; h + 2.1 <= EH + 3.0; h += 3.55) rr.push([h, h + 2.0]);
      K.okna(G, e.A, e.B, { rady: rr, pocet: 1, sirka: 0.9, sklo: SKLO, ram: ORN, ramS: 0.12, parapet: false });
    }
    K.rimsa(G, okt, hl + 4.4, 0.4, 0.2, ORN);
    K.rimsa(G, okt, EH - 0.75, 0.75, 0.4, ORN);
    K.rimsa(G, okt, EH + 3.6, 0.45, 0.3, ORN);
    K.rotace(G, 0, 0, EH + 4.05, [[r * 1.05, 0], [r * 1.0, 0.8], [r * 0.82, 2.0], [r * 0.45, 3.0], [r * 0.22, 3.4]], 8, BRID, { rot: Math.PI / 8 });
    K.valec(G, 0, 0, 0.55, EH + 7.4, EH + 8.6, 8, BRID2);
    K.jehlan(G, 0, 0, 0.6, 0.02, EH + 8.6, EH + 13.5, 8, BRID, { rot: Math.PI / 8 });
    K.box(G, -0.05, 0.05, -0.05, 0.05, EH + 13.5, EH + 14.6, '#c9b46c');
  }

  // menší špičaté věžičky na SZ konci (žlutá část, foto 01)
  for (const [s, t] of [[31.5, 22.4], [17, 17.4]]) {
    K.vez(F, s, t - 1.2, 2.2, 2.2, EH, EH + 3.0, ZLUTA, { okna: { rady: [[EH + 0.7, EH + 2.3]], sklo: SKLO, ram: ORN, parapet: false } });
    K.jehlan(F, s, t - 1.2, 1.75, 0.02, EH + 3.0, EH + 6.8, 4, BRID);
  }
}
