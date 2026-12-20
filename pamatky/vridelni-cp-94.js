// Vřídelní 94 (hotel Tři lilie), novobarokní nájemní dům v řadě mezi Astorií čp. 92 (SZ) a domem Pasteur čp. 95 (JV).
// Bílá štuková fasáda k řece o třech pásech: po stranách pásy se dvěma okny a vypouklými balkony s bílou balustrádou
// (1.–3. patro), uprostřed čtyři okna s kovanými balkony; krémový parter s výlohami a mezaninem s kovaným zábradlím.
// Nad hlavní římsou podkroví v šedozelené plechové mansardě: dva boční štítové vikýře s obloučkem a vysoký středový štít
// s oválným okénkem, dvěma tmavými báněmi po stranách a špicí. Za předním domem plochá zadní hmota (laser ~24 m).
// Model podle fotek z Commons (01 čelně: výšky pater a štíty, 03 se sousedy), ortofota a laseru DMP 1G (medián 23,8 m).
// Nápisy vynechány. Rámec G: s podél ulice od SZ rohu (Astoria) k JV, t od uliční čáry dovnitř bloku (k SV), h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1477.17, 1230.98), ANG = Math.atan2(1221.27 - 1230.98, 1485.8 - 1477.17);
  // rámec na úrovni ulice před průčelím (M.g je střed terénu pod domem, na svahu výš než chodník)
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(6)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 12.99, D = 9.5;                                         // šířka průčelí, hloubka předního domu

  const BILA = '#ecebe5', STUK = '#f6f5f0', KREM = '#e6dcc0', SOKL = '#9a958a', SKLO = '#3b4552', SKLO2 = '#2c343e';
  const MANS = '#6b7a77', BAN = '#3d464e', ZAB = '#33363a', ZADNI = '#d2cfc6', PLOCHA = '#4f4e4b', DREVO = '#5a3426';
  const EP = 6.0, E = 17.8, HM = 22.4, HT = 23.6;                    // parter, hlavní římsa, zlom mansardy, vršek

  // půdorys z dat v rámci G a jeho rozdělení na přední dům (t < D) a zadní hmotu
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  const orez = (Q, d, vpred) => {                                   // ořez polygonu polorovinou t <= d (vpred) / t >= d
    const inn = (p) => (vpred ? p[1] <= d : p[1] >= d), out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length];
      if (inn(a)) out.push(a);
      if (inn(a) !== inn(b)) { const k = (d - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * k, d]); }
    }
    return out;
  };
  const PF = orez(P, D, true), PZ = orez(P, D, false);

  // ===== zadní plochá hmota
  const HZ = 21.8;
  K.hranol(G, PZ, DNO, HZ, ZADNI, { vicko: PLOCHA });
  K.rimsa(G, PZ, HZ, 0.35, 0.05, '#cfcbc1');
  for (const e of K.hrany(G, PZ)) {
    if (e.L < 2.5 || e.soused > 0.4 || Math.abs(e.A[1] - D) + Math.abs(e.B[1] - D) < 0.2) continue;
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.5, 3.2], [7.2, 8.9], [10.8, 12.5], [14.4, 16.1], [18.0, 19.7]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== přední dům: hmota
  K.hranol(G, PF, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, PF, 0.4, EP, KREM, { vicko: false });
  K.hranol(G, PF, EP, E, BILA, { vicko: false });
  K.rimsa(G, PF, EP - 0.4, 0.4, 0.3, STUK);
  K.rimsa(G, PF, E - 0.5, 0.5, 0.5, STUK);

  // kované zábradlí: tmavé madlo a světlejší výplň (mřížka se na mapě slije)
  const mriz = (s0, s1, t, h, v = 1.0) => {
    K.box(G, s0, s1, t - 0.05, t, h + v - 0.08, h + v, ZAB);
    K.box(G, s0, s1, t - 0.03, t, h, h + v - 0.08, K.mix(ZAB, BILA, 0.45));
    for (const s of [s0, s1 - 0.06]) K.box(G, s, s + 0.06, t - 0.05, t, h, h + v, ZAB);
  };
  const A = [0, 0], B = [L, 0];                                     // průčelí, vnějšek vpravo = −t (k řece)
  // parter: výlohy v tmavých dřevěných rámech, vstup vlevo, mezanin s kovaným zábradlím
  K.okna(G, A, B, { pozice: [4.4, 7.6, 10.6], pocet: 3, sirka: 2.6, rady: [[0.6, 3.3]], sklo: SKLO2, ram: DREVO, ramS: 0.15, parapet: false, sviti: 0.8 });
  K.dvere(G, A, B, 1.6, 1.3, 2.9, { barva: DREVO, ram: STUK, ramS: 0.15 });
  K.okna(G, A, B, { pozice: [1.4, 2.6, 4.4, 5.8, 7.2, 8.6, 10.4, 11.6], pocet: 8, sirka: 0.95, rady: [[3.9, 5.3]], sklo: SKLO, ram: DREVO, ramS: 0.08, parapet: false });
  K.box(G, 0.3, L - 0.3, -0.75, 0, 3.6, 3.75, STUK);                // podesta mezaninu
  mriz(0.3, L - 0.3, -0.7, 3.75);                                  // kované zábradlí

  // patra: boční pásy s vypouklými balkony, střed se čtyřmi okny
  const SL = [0.35, 3.65], SP = [9.35, 12.65], BOK = [1.3, 2.65, 10.35, 11.7], STR = [4.4, 5.65, 7.35, 8.6];
  const RADY = [[7.0, 9.2], [10.6, 12.8], [14.2, 16.5]];
  K.okna(G, A, B, { pozice: BOK, pocet: 4, sirka: 1.0, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.14, parapet: false, pricle: STUK });
  K.okna(G, A, B, { pozice: STR, pocet: 4, sirka: 1.0, rady: RADY.slice(0, 2), sklo: SKLO, ram: STUK, ramS: 0.14, parapet: false, pricle: STUK });
  K.okna(G, A, B, { pozice: STR, pocet: 4, sirka: 1.0, rady: [[14.2, 16.0]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.14, parapet: false });
  // lizény mezi pásy a konzoly pod balkony
  K.pilastry(G, A, B, [0.2, 3.75, 9.25, 12.8], 0.35, 0.12, EP, E - 0.5, STUK);
  for (const [a, b] of [SL, SP]) for (const h of [EP, 9.6, 13.2]) {
    K.box(G, a, b, -0.85, 0, h, h + 0.22, STUK, { top: K.sv(STUK, 0.96) });   // deska balkonu
    K.box(G, a + 0.1, b - 0.1, -0.85, -0.6, h + 0.22, h + 1.05, STUK);       // balustráda (plná)
    K.box(G, a + 0.1, b - 0.1, -0.87, -0.6, h + 0.42, h + 0.85, '#dedcd4');   // stín kuželek
    K.box(G, a + 0.6, b - 0.6, -0.5, 0, h - 0.5, h, STUK);                  // konzola
  }
  for (const h of [9.6, 13.2]) {                                    // kované balkony ve středu
    K.box(G, 3.9, 9.1, -0.6, 0, h, h + 0.18, STUK);
    mriz(3.9, 9.1, -0.55, h + 0.18, 0.95);
  }

  // ===== podkroví: mansarda, terasa nad římsou, štíty
  K.mansarda(G, 0.05, L - 0.05, 0.6, D - 0.1, E, HM - E, 1.4, HT - HM, MANS, { presah: 0.1 });
  K.box(G, 3.8, 9.2, -0.4, 0.6, E, E + 0.95, STUK);                 // balustráda terasy uprostřed
  for (const [a, b] of [SL, SP]) mriz(a + 0.2, b - 0.2, -0.3, E, 0.95);
  // boční štítové vikýře s obloučkem
  for (const [a, b] of [SL, SP]) {
    const u0 = a + 0.3, u1 = b - 0.3, Wd = u1 - u0, p = [[0, E], [Wd, E], [Wd, 20.9]];
    for (let i = 1; i < 8; i++) { const k = 1 - i / 8; p.push([Wd * k, 20.9 + Math.sin(Math.PI * k) * 1.2]); }
    p.push([0, 20.9]);
    K.box(G, u0, u1, 0.3, 2.6, E, 21.4, BILA, { top: MANS });
    K.profil(G, [u0, 0.3], [u1, 0.3], p, 0.3, BILA, { od: 0 });
    K.lem(G, [u0, 0.0], [u1, 0.0], p.slice(2), STUK, 0.14, 0.25, -0.05);
    K.okna(G, [u0, 0], [u1, 0], { pozice: [Wd * 0.3, Wd * 0.7], pocet: 2, sirka: 0.9, rady: [[18.6, 20.4]], sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false, pricle: STUK, od: 0.04 });
    K.box(G, u0 + Wd / 2 - 0.4, u0 + Wd / 2 + 0.4, -0.08, 0, 21.0, 21.6, STUK);   // štuková kartuše
  }
  // středový štít s oválným okénkem, bočními báněmi a špicí
  {
    const s0 = 3.8, s1 = 9.2, Wd = s1 - s0, A2 = [s0, 0.6], B2 = [s1, 0.6];
    K.box(G, s0, s1, 0.6, 3.4, E, 22.6, BILA, { top: MANS });
    const prof = [[0, E], [Wd, E], [Wd, 21.6], [Wd - 0.9, 22.2], [Wd - 1.4, 22.9], [Wd - 1.5, 24.2], [1.5, 24.2], [1.4, 22.9], [0.9, 22.2], [0, 21.6]];
    K.profil(G, A2, B2, prof, 0.4, BILA, { od: 0 });
    K.lem(G, A2, B2, prof.slice(2), STUK, 0.14, 0.3, -0.06);
    K.okna(G, A2, B2, { pozice: [0.9, 2.1, 3.3, 4.5], pocet: 4, sirka: 0.85, rady: [[18.7, 20.6]], sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false, pricle: STUK, od: 0.44 });
    K.box(G, s0 + 1.2, s1 - 1.2, 0.1, 0.2, 21.0, 21.6, STUK);       // vlys
    K.box(G, s0 + Wd / 2 - 0.4, s0 + Wd / 2 + 0.4, 0.1, 0.2, 22.6, 23.5, SKLO2);   // oválné okénko
    K.box(G, s0 + Wd / 2 - 0.55, s0 + Wd / 2 + 0.55, 0.12, 0.2, 22.45, 22.6, STUK);
    K.box(G, s0 + Wd / 2 - 0.55, s0 + Wd / 2 + 0.55, 0.12, 0.2, 23.5, 23.65, STUK);
    K.profil(G, [s0 + 1.4, 0.6], [s1 - 1.4, 0.6], [[0, 24.2], [Wd - 2.8, 24.2], [(Wd - 2.8) / 2, 25.0]], 0.45, STUK, { od: 0 });
    for (const s of [s0 - 0.1, s1 + 0.1]) K.kupole(G, s, 1.6, 1.05, 20.6, 1.5, BAN, { n: 10, m: 4 });   // tmavé báně
    K.jehlan(G, s0 + Wd / 2, 1.8, 0.5, 0, 24.6, 27.2, 6, BAN);        // špice
    K.box(G, s0 + Wd / 2 - 0.55, s0 + Wd / 2 + 0.55, 1.25, 2.35, 23.6, 24.6, BAN);
  }
  // komíny
  K.box(G, 1.2, 1.8, 7.0, 7.6, HT - 0.2, HT + 1.3, '#d4d0c6', { top: '#4e4a45' });
  K.box(G, 11.0, 11.6, 7.4, 8.0, HT - 0.2, HT + 1.3, '#d4d0c6', { top: '#4e4a45' });
}
