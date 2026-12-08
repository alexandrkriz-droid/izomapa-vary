// Karlovy Vary dolní nádraží (Západní 2080), modernistická budova 70. let. Model podle fotek z Commons (01 administrativní budova
// od kolejí, 02/04/09 hala od kruhového objezdu, 08 severní konec od kolejí), ortofota ČÚZK a laseru DMP 1G (střechy ~16,5–18 m).
// Rámec G = K.F pootočený o 5,3°, aby hrany z dat byly rovnoběžné s osami: +s = k západu, +t = k jihu.
// - hala (s −18,7..0, t −24..25,5): spodní podlaží autobusového nádraží, galerie, pás prosklené haly, tmavá atika, nízká stříbrná
//   žebrovaná střecha s nápisem KARLOVY VARY, kamenný blok s hodinami a severní část „Taneční centrum / Bistro“;
// - oblouková rampa / galerie kolem kruhového objezdu na východě (podle půdorysu z dat) a přístřešek nad jižní větví;
// - bílá administrativní budova podél kolejí (s 0..50, t −22..−9): pásová okna s tmavými parapety a svislými žebry, nástavba
//   schodiště s červeným rámem, přístřešek nástupiště 1 na severní straně.
export default function (M, K) {
  // pevný rámec ve světových souřadnicích (rám v json se mění s počtem napárovaných budov), převod na místní souřadnice čtverce
  const ox = M.ram.x - M.data.ram.x, oy = M.ram.y - M.data.ram.y;
  const G = K.ramec(152.6 + ox, 1749.38 + oy, M.g, -3.0932 + 0.093);
  const hlavni = M.budovy.find((b) => b.p.length > 20) || M.budovy[0];
  const DNO = K.dno;
  const BILA = '#e8e8e3', SEDA = '#9fa2a3', ATIKA = '#686c70', KAMEN = '#a9a7a0', STRECHA = '#b9bcbc', SKLO = '#8a9cab', SKLO2 = '#4b5866';
  const BETON = '#b8b5ad', ASFALT = '#6e7073', ZABR = '#5b6166', PAN = '#5f6468', CERV = '#a8473a';
  const zed = (A, B, h0, h1, col) => K.quad('X', G, [...A, h0], [...B, h0], [...B, h1], [...A, h1], col);
  const zed2 = (A, B, h0, h1, col) => { zed(A, B, h0, h1, col); zed(B, A, h0, h1, col); };      // tenká deska z obou stran
  const okna = (A, B, o) => K.okna(G, A, B, { sklo: SKLO2, parapet: false, ram: null, ...o });
  // pás prosklení: hustě vedle sebe tabule (mezera = sloupek)
  const sklo = (A, B, h0, h1, krok, col, rady = 2) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = Math.max(1, Math.round(L / krok)), r = [];
    for (let i = 0; i < rady; i++) r.push([h0 + (h1 - h0) * i / rady + 0.08, h0 + (h1 - h0) * (i + 1) / rady - 0.08]);
    K.okna(G, A, B, { pocet: n, sirka: L / n - 0.18, okraj: 0.09 + (L / n - 0.18) / 2 - (L / n - 0.18) / 2, rady: r, sklo: col, ram: null, parapet: false, sviti: 0.5 });
  };

  // ===================== 1) hala =====================
  const s0 = -18.7, s1 = 0, tN = -24, tS = 25.5;
  const HS = 4.5, HG = 8.6, HT = 14.2, HA = 15.6;            // spodní podlaží, galerie, vršek skla, vršek atiky
  K.hranol(G, [[s0, tN], [s1, tN], [s1, tS], [s0, tS]], DNO, HA, BILA, { vicko: STRECHA });
  // spodní podlaží (autobusy, pokladny): ustoupené prosklení, tmavé
  const Z = [[s1, tN + 15], [s1, tS]], J = [[s1, tS], [s0, tS]], V = [[s0, tS], [s0, -2.5]];
  for (const [A, B] of [Z, J, V]) {
    zed(A, B, DNO, HS, SEDA);
    okna(A, B, { rady: [[0.3, 3.6]], rozestup: 3.0, sirka: 2.6, okraj: 0.4, sklo: SKLO2 });
    zed(A, B, HS - 0.9, HS, BETON);                              // čelo stropní desky
    // galerie: výlohy
    okna(A, B, { rady: [[HS + 0.3, HG - 0.5]], rozestup: 2.4, sirka: 2.2, okraj: 0.2, sklo: '#55636f' });
    sklo(A, B, HG + 0.3, HT, 1.75, SKLO, 2);                     // pás haly
    zed(A, B, HG - 0.4, HG + 0.3, ATIKA);
    zed(A, B, HT, HA, ATIKA);                                    // tmavá atika (fasádní pás)
  }
  // konzolová stříška nad galerií (východ a jih) a nad spodním podlažím na západě
  K.box(G, s0 - 3.2, s0, -2.5, tS, HG - 0.45, HG - 0.15, BETON, { top: '#cfccc5' });
  K.box(G, s0 - 3.2, s1, tS, tS + 2.2, HG - 0.45, HG - 0.15, BETON, { top: '#cfccc5' });
  K.box(G, s1, s1 + 2.6, -9, tS, HS - 0.6, HS - 0.3, BETON, { top: '#cfccc5' });
  // stříbrný žebrovaný plechový lem (šikmý) kolem ploché střechy
  { const o = [[s0 - 0.2, tN - 0.2], [s1 + 0.2, tN - 0.2], [s1 + 0.2, tS + 0.2], [s0 - 0.2, tS + 0.2]], k = 1.5;
    const I = [[s0 + k, tN + k], [s1 - k, tN + k], [s1 - k, tS - k], [s0 + k, tS - k]];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('X', G, [...o[i], HA], [...o[j], HA], [...I[j], HA + 1.3], [...I[i], HA + 1.3], i % 2 ? '#c2c5c5' : STRECHA); }
    K.deska(G, I, HA + 1.3, '#a7aaab', { buf: 'R' }); }
  // nápis KARLOVY VARY na střeše (čelem k východu, ke kruhovému objezdu), na rámu
  { const text = 'KARLOVY VARY', s = -14.5, t0 = 16, w = 1.0, krok = 1.4;
    K.box(G, s - 0.08, s + 0.08, t0 - 0.4, t0 - krok * text.length, HA + 0.6, HA + 1.0, '#7b7f82');
    for (let i = 0; i < text.length; i++) if (text[i] !== ' ') K.box(G, s - 0.15, s + 0.15, t0 - i * krok - w, t0 - i * krok, HA + 1.0, HA + 2.8, '#f4f3ee');
    K.box(G, s - 0.1, s + 0.1, t0 - text.length * krok - 1.6, t0 - text.length * krok + 0.1, HA + 1.2, HA + 2.0, '#f4f3ee'); }   // „dolní nádraží“
  // kamenný blok s hodinami (východní fasáda, mezi halou a severní částí)
  K.box(G, s0 - 0.4, s0 + 6, -8.5, -2.5, DNO, HA + 0.4, KAMEN, { top: '#8f8e89' });
  K.hodiny(G, [s0 - 0.4, -2.5], [s0 - 0.4, -8.5], 3.0, 12.0, 0.9, { cifernik: KAMEN, ram: '#3d3d3b' });
  // severní část „Taneční centrum / Bistro“ (bílá, prosklený horní pás s barevnými písmeny)
  const VS = [[s0, -8.5], [s0, tN]], NS = [[s0, tN], [s1, tN]];
  for (const [A, B] of [VS, NS]) {
    okna(A, B, { rady: [[0.6, 3.4]], rozestup: 2.6, sirka: 2.2, okraj: 0.6, sklo: SKLO2 });
    okna(A, B, { rady: [[HS + 0.6, HG - 0.7]], rozestup: 2.6, sirka: 2.2, okraj: 0.6, sklo: '#55636f' });
    sklo(A, B, HG + 0.4, HT - 0.4, 1.6, '#c9c37a', 3);
    zed(A, B, HT, HA, ATIKA);
  }
  K.profil(G, [s0, -15], [s0, -20], [[0, HT + 0.3], [5, HT + 0.3], [5, HT + 1.1], [0, HT + 1.1]], 0.05, CERV, { od: 0.15 });   // BISTRO

  // ===================== 2) rampa / galerie kolem kruhového objezdu (půdorys z dat) =====================
  const ring = hlavni.p.map(([x, y]) => G.st(x, y));
  const RP = K.ccw(ring.slice(5, 38));
  const HD = 4.6;
  K.hranol(G, RP, HD - 1.0, HD, BETON, { vicko: ASFALT });
  // zábradlí po vnějších hranách rampy (ne podél haly)
  for (const e of K.hrany(G, RP)) {
    const sm = (e.A[0] + e.B[0]) / 2;
    if (sm > -20.5 && sm < -17) continue;
    zed2(e.A, e.B, HD, HD + 1.05, ZABR);
  }
  // podpěry pod rampou (po vnitřním oblouku)
  for (let i = 14; i <= 36; i += 3) { const [s, t] = ring[i]; K.box(G, s - 0.35, s + 0.35, t - 0.35, t + 0.35, DNO, HD - 1.0, BETON); }
  // přístřešek nad jižní větví rampy
  K.box(G, -40.4, -18.7, 24.8, 28.4, 8.2, 8.6, BETON, { top: '#cfccc5' });
  for (const s of [-38, -32, -26]) for (const t of [25.2, 28]) K.box(G, s - 0.15, s + 0.15, t - 0.15, t + 0.15, HD, 8.2, ZABR);
  // jižní lávka / galerie podél ulice (s −18,5..26,6, t 25,4..31,2; budova aeac76cf z dat): ochoz na úrovni galerie se
  // zábradlím, nad ním dlouhá stříška na sloupcích (fotka 04 vlevo)
  K.box(G, -18.5, 26.6, 25.6, 31.0, HD - 0.9, HD, BETON, { top: '#8e8f8f' });
  zed2([-18.5, 31.0], [26.6, 31.0], HD, HD + 1.05, ZABR);
  K.box(G, -18.5, 26.6, 25.4, 31.2, 8.0, 8.4, '#c9c7c0', { top: '#bdbcb7' });
  for (let s = -15; s < 26; s += 6) {
    K.box(G, s - 0.18, s + 0.18, 30.4, 30.76, HD, 8.0, ZABR);
    K.box(G, s - 0.3, s + 0.3, 27.9, 28.5, DNO, HD - 0.9, BETON);
  }

  // ===================== 3) administrativní budova podél kolejí =====================
  const a0 = 0, a1 = 50, aN = -22.2, aJ = -8.9, HAD = 15.2;
  K.hranol(G, [[a0, aN], [a1, aN], [a1, aJ], [a0, aJ]], DNO, HAD, BILA, { vicko: '#8d8f90' });
  K.rimsa(G, [[a0, aN], [a1, aN], [a1, aJ], [a0, aJ]], HAD - 0.1, 0.7, 0.05, '#efefea');
  const pat = [[4.6, 7.6], [8.0, 11.0], [11.4, 14.4]];
  // dlouhé fasády (jih k autobusům, sever ke kolejím): tmavé parapetní pásy, pásová okna, svislá bílá žebra
  for (const [A, B] of [[[a1 - 12, aJ], [a0, aJ]], [[a0, aN], [a1 - 12, aN]]]) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    for (const [h0, h1] of pat) {
      K.profil(G, A, B, [[0, h0 - 0.9], [L, h0 - 0.9], [L, h1 + 0.2], [0, h1 + 0.2]], 0.05, PAN, { od: 0.02 });
      okna(A, B, { rady: [[h0 + 0.1, h1 - 0.2]], rozestup: 1.55, sirka: 1.4, okraj: 0.6, sklo: SKLO2, od: 0.1 });
    }
    K.pilastry(G, A, B, Array.from({ length: Math.floor(L / 4.6) }, (_, i) => 2.3 + i * 4.6), 0.3, 0.45, 3.2, 14.6, '#f2f2ee');
    okna(A, B, { rady: [[0.8, 3.4]], rozestup: 3.0, sirka: 2.0, okraj: 1.0, sklo: SKLO2 });
  }
  // západní kostka (s 38..50): bílá s okny po dvojicích
  for (const [A, B] of [[[a1, aN], [a1, aJ]], [[a1, aJ], [a1 - 12, aJ]], [[a1 - 12, aN], [a1, aN]]]) {
    okna(A, B, { rady: [[1.0, 3.2], [5.0, 7.0], [8.6, 10.6], [12.0, 14.0]], rozestup: 2.4, sirka: 1.6, okraj: 1.6, sklo: SKLO, ram: '#f6f6f2', ramS: 0.1 });
  }
  // nástavba schodiště s červeným rámem prosklení (na severní hraně u západní kostky)
  K.box(G, 33, 38, aN + 0.2, aN + 5.5, HAD, HAD + 3.0, BILA, { top: '#8d8f90' });
  K.profil(G, [33, aN + 0.15], [38, aN + 0.15], [[0, HAD + 0.2], [5, HAD + 0.2], [5, HAD + 2.8], [0, HAD + 2.8]], 0.05, '#4d5966', { od: 0.0 });
  K.box(G, 32.9, 38.1, aN + 0.05, aN + 5.6, HAD + 2.8, HAD + 3.1, CERV, { top: '#8d8f90' });
  // přístřešek nástupiště 1 (severní strana, tmavá stříška na sloupech)
  K.box(G, 2, 37, aN - 4.6, aN, 3.6, 4.0, '#4b4e51', { top: '#55585b' });
  for (let s = 4; s < 37; s += 6) K.box(G, s - 0.12, s + 0.12, aN - 3.6, aN - 3.36, DNO, 3.6, '#3d4043');
  K.profil(G, [10, aN - 4.65], [16, aN - 4.65], [[0, 4.0], [6, 4.0], [6, 4.8], [0, 4.8]], 0.08, '#2f5f8a', { od: 0 });   // tabule „Karlovy Vary“

  // ===================== 4) přístřešky autobusových nástupišť (budovy „shelter“ z dat) =====================
  for (const b of M.budovy) {
    if (b === hlavni || b.p.length !== 4) continue;
    const P = b.p.map(([x, y]) => G.st(x, y));
    const ss = P.map((q) => q[0]), tt = P.map((q) => q[1]);
    const a0 = Math.min(...ss), a1 = Math.max(...ss), b0 = Math.min(...tt), b1 = Math.max(...tt);
    if (a1 - a0 > 40) continue;                                  // jižní galerie (aeac76cf) je výše
    const h = K.vyskaF(G, (a0 + a1) / 2, (b0 + b1) / 2) + 3.1;
    K.box(G, a0, a1, b0, b1, h, h + 0.3, '#d9d4c4', { top: '#d3cdbb' });
    const tm = b1 - b0 > 3 ? (b0 + b1) / 2 : b0 + 0.4;
    for (let s = a0 + 0.8; s < a1; s += 3.2) K.box(G, s - 0.1, s + 0.1, tm - 0.1, tm + 0.1, h - 3.6, h, '#55595c');
    K.quad('X', G, [a0 + 0.5, tm, h - 2.6], [a1 - 0.5, tm, h - 2.6], [a1 - 0.5, tm, h - 0.2], [a0 + 0.5, tm, h - 0.2], '#8fa3b0');   // zadní prosklená stěna
    K.quad('X', G, [a1 - 0.5, tm, h - 2.6], [a0 + 0.5, tm, h - 2.6], [a0 + 0.5, tm, h - 0.2], [a1 - 0.5, tm, h - 0.2], '#8fa3b0');
  }
}
