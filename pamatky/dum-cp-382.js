// Dům U Sedmi planet (Tržiště 382/33), úzký hluboký barokní dům (po požáru 1759) s červenou fasádou. Modelář: modelar-v.
// Podle fotek z Commons (01, 03–08: průčelí do Tržiště; 02: dům v řadě z kolonády), ortofota ČÚZK a laseru DMP 1G.
// Průčelí je krátká východní strana do ulice: přízemí s výkladcem (vlevo) a vchodem v kamenném oblouku (vpravo), nad ním
// bílý pás se znaky sedmi planet, dvě patra po třech oknech v bílých šambránách (1. patro s klenákem), okapová římsa a
// uprostřed volutový štít s oknem a medailonem. Střecha podle laseru: tašková plocha od okapu nad ulicí stoupá dozadu
// k hřebeni ~18 m nad ulicí, zadní trakt plochý šedý (ortofoto). Jižní a severní stěna u sousedů bez oken (severní
// zadní část volná), zadní strana do dvora bez fotek: odhad ve stylu průčelí. Nápisy a reklama vynechány.
// Rámec: K.svet (s = východ, t = sever), světové souřadnice z jsonu přes posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const S = K.svet, D = K.dno;
  const ZED = '#a9564c', BILA = '#ece6da', SKLO = '#3e4651', RAM = '#9a6a3c', SOKL = '#8e8b85', TASKY = '#9a4d3c', PLOCHA = '#6f7072';
  const hS = K.vyskaF(S, ...w(1476, 982.5)), z = (h) => hS + h;            // výšky od ulice u průčelí
  const OKAP = z(11.0), HREB = z(17.6), PLO = z(16.3);

  const SW = w(1454.8, 979.7), SE = w(1474.7, 980.5), NE = w(1474.5, 985.2), NW = w(1454.6, 984.7);
  const xR = 1461.0;                                                        // hřeben (světové x)
  const lerp = (A, B, k) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
  const naX = (A, B, x) => lerp(A, B, (x - (A[0] + OX)) / (B[0] - A[0]));   // bod na hraně A -> B ve světovém x
  const RS = naX(SW, SE, xR), RN = naX(NW, NE, xR);
  const un = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return [(B[0] - A[0]) / L, (B[1] - A[1]) / L]; };
  const pt = (A, B, u) => { const d = un(A, B); return [A[0] + d[0] * u, A[1] + d[1] * u]; };
  const seg = (A, B) => ({ L: Math.hypot(B[0] - A[0], B[1] - A[1]), G: S.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0])) });

  // ---------- hmota ----------
  K.hranol(S, [SW, SE, NE, NW], D, z(0.8), SOKL, { vicko: false });
  K.quad('X', S, [...SE, z(0.8)], [...NE, z(0.8)], [...NE, OKAP], [...SE, OKAP], ZED);
  const plna = (A, B, h0, h1, c) => K.quad('X', S, [...A, h0], [...B, h0], [...B, h1], [...A, h1], c);
  plna(SW, RS, z(0.8), PLO, K.sv(ZED, 0.93));                              // štítová zeď k Promenádě
  plna(RS, SE, z(0.8), OKAP, K.sv(ZED, 0.93));
  plna(NE, RN, z(0.8), OKAP, K.sv(ZED, 0.93));                      // k severnímu sousedovi
  plna(RN, NW, z(0.8), PLO, ZED);
  plna(NW, SW, D, PLO, ZED);
  K.tri('X', S, [...RS, OKAP], [...SE, OKAP], [...RS, HREB], K.sv(ZED, 0.9));   // boční trojúhelníky pod šikmou střechou
  K.tri('X', S, [...NE, OKAP], [...RN, OKAP], [...RN, HREB], K.sv(ZED, 0.9));

  // ---------- střecha: tašková plocha od okapu k hřebeni, šedá plochá zadní část ----------
  const k = (HREB - OKAP) / Math.hypot(SE[0] - RS[0], SE[1] - RS[1]);
  {
    const p = 0.45, d = un(SE, NE), n = [d[1], -d[0]];
    const E0 = [SE[0] + n[0] * p - d[0] * 0.1, SE[1] + n[1] * p - d[1] * 0.1], E1 = [NE[0] + n[0] * p + d[0] * 0.1, NE[1] + n[1] * p + d[1] * 0.1];
    const aw = [1, S.P(0, 0, HREB)[1], S.P(0, 0, OKAP)[1], 0];
    K.quad('R', S, [...E0, OKAP - p * k], [...E1, OKAP - p * k], [...RN, HREB], [...RS, HREB], TASKY, aw);
    K.quad('R', S, [...RS, HREB], [...RN, HREB], [...RN, PLO], [...RS, PLO], K.sv(TASKY, 0.85), aw);
    const Q = [SW, RS, RN, NW];
    K.deska(S, Q, PLO, PLOCHA, { buf: 'R' });
    for (const [A, B] of [[SW, RS], [RN, NW], [NW, SW]]) { const { L, G } = seg(A, B); K.box(G, 0, L, -0.05, 0.3, PLO, PLO + 0.45, '#8a8580'); }
    K.box(S.sub(...w(1462.2, 983.6)), -0.35, 0.35, -0.3, 0.3, z(14.5), HREB + 0.8, '#8c4f3e', { top: '#5d4036' });
    const xv = 1467.6, hv = OKAP + (1474.6 - xv) * k;                    // malý vikýř na severní půlce plochy
    K.vikyr(S, ...w(xv, 984.1), -Math.PI / 2, 0.9, 1.2, hv - 0.3, 1.0, BILA, TASKY);
  }

  // ---------- průčelí do Tržiště (SE -> NE, od jihu k severu) ----------
  {
    const { L, G } = seg(SE, NE);
    const okno = (u, h0, h1, o = {}) => K.okna(S, SE, NE, { pozice: [u], pocet: 1, sirka: 0.95, rady: [[h0, h1]], sklo: SKLO, ram: BILA, ramS: 0.17, pricle: RAM, sviti: 0.3, ...o });
    // přízemí: výkladec s dřevěným portálem, vchod v oblouku z žuly
    K.okna(S, SE, NE, { pozice: [1.65], pocet: 1, sirka: 2.2, rady: [[z(0.8), z(3.0)]], sklo: '#38404a', ram: '#6e2f2c', ramS: 0.2, parapet: false, sviti: 0.5 });
    K.box(G, 0.4, 2.9, -0.12, 0.02, z(3.0), z(3.35), '#6e2f2c');
    K.dvere(S, SE, NE, L - 0.85, 0.9, z(2.7), { oblouk: 'pul', h0: z(0.25), barva: '#5a2f2a', ram: '#a8a49b', ramS: 0.2 });
    // pás se znaky planet
    K.box(G, -0.02, L + 0.02, -0.1, 0.02, z(3.7), z(4.55), BILA);
    for (let i = 0; i < 7; i++) { const u = 0.45 + i * (L - 0.9) / 6; K.box(G, u - 0.12, u + 0.12, -0.13, -0.09, z(3.98), z(4.3), '#d6a85c'); }
    // 1. patro s klenáky, 2. patro
    for (const u of [0.85, L / 2, L - 0.85]) {
      okno(u, z(5.0), z(6.7));
      K.box(G, u - 0.13, u + 0.13, -0.16, 0.02, z(6.85), z(7.15), BILA);
      okno(u, z(8.3), z(10.2));
    }
    // okapová římsa po stranách štítu
    const g0 = L / 2 - 1.05, g1 = L / 2 + 1.05;
    for (const [a, b] of [[-0.05, g0], [g1, L + 0.05]]) K.box(G, a, b, -0.45, 0.02, OKAP - 0.55, OKAP, BILA, { top: '#3d3f41' });
    // volutový štít s oknem a medailonem
    K.box(G, g0, g1, -0.06, 0.25, OKAP - 0.6, OKAP + 0.2, ZED);
    K.stit(S, pt(SE, NE, g0), pt(SE, NE, g1), OKAP + 0.2, 3.3, ZED, 'vlna', { tl: 0.4, od: -0.3, lem: BILA });
    okno(L / 2, OKAP + 0.55, OKAP + 2.1, { sirka: 0.85, od: 0.14 });
    K.box(G, L / 2 - 0.25, L / 2 + 0.25, -0.12, 0.02, OKAP - 0.45, OKAP + 0.05, '#ddd4bd');
    K.box(G, L / 2 - 0.18, L / 2 + 0.18, -0.16, -0.08, OKAP + 2.5, OKAP + 2.85, BILA);
    // střecha za štítem (sedlo dozadu do hlavní plochy)
    const C = pt(SE, NE, L / 2), H = S.sub(C[0], C[1], Math.atan2(SE[1] - NE[1], SE[0] - NE[0]) - Math.PI / 2);
    K.box(H, 0.05, 3.2, -0.95, 0.95, OKAP, OKAP + 1.9, ZED);
    K.sedlo(H, 0.0, 4.6, -1.0, 1.0, OKAP + 1.9, 1.3, TASKY, { presah: 0.12, stit: false });
  }

  // ---------- zadní strana do dvora (NW -> SW) a volná severní část zadního traktu ----------
  {
    const tz = K.vyskaF(S, ...w(1453.6, 982.2)), rady = [];
    for (let h = tz + 1.0; h + 1.6 < PLO - 0.6; h += 3.1) rady.push([h, h + 1.5]);
    K.okna(S, NW, SW, { pozice: [1.25, 3.75], pocet: 2, sirka: 0.9, rady, sklo: SKLO, ram: BILA, ramS: 0.14, pricle: RAM, sviti: 0.3 });
    K.rimsa(S, [SW, RS, RN, NW], PLO - 0.35, 0.3, 0.2, BILA);
    K.okna(S, RN, NW, { pocet: 2, okraj: 1.4, sirka: 0.9, rady, sklo: SKLO, ram: BILA, ramS: 0.14, pricle: RAM, sviti: 0.3 });
  }
}
