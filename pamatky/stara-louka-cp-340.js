// Stará louka 340: dvě budovy jednoho čísla popisného v řadě mezi hotelem Palacký 339 (JZ) a domem Madrid 341 (SV).
// JZ díl (oid ef113ba3) = žlutý hotel Corso: kamenný bílý parter se dvěma tmavými markýzami, 4 patra o 6 osách se šambránami,
// kordony a malými kovanými zábradlími, hlavní římsa ~19,5 m, tmavá mansarda s pěti krémovými vikýři (prostřední větší
// s trojúhelníkovým štítem); za předním domem plochá střední část se světlíky a zadní tmavý trakt do svahu.
// SV díl (oid 68f7142c) = dům Jessenius: pudrově růžové průčelí o 4 polích, prosklený parter s mezaninem a zeleným pásem,
// 2 patra širokých oken s vypouklými balkony, 3. patro s 11 obloukovými okny, římsa ~18,3 m, podkrovní patro se zábradlím,
// po stranách dva ploché pavilony, uprostřed pavilon s trojúhelníkovým štítem a kruhovým oknem, červená tašková střecha;
// vzadu do svahu nižší zadní křídlo s taškovou střechou a vikýři, mezi díly schodišťová věž.
// Podle fotek z Commons (01–04 Jessenius čelně, 05–06 žlutý dům), ortofota (tmavá a červená střecha) a laseru DMP 1G
// (chodník ~380,4 m n. m., Jessenius hřeben ~402,8, štít ~403,3, věž ~404,2; žlutý dům v mračnu chybí – stavba je novější,
// výšky odhadnuty z fotek proti Jesseniu a domu Madrid). Rámec G: s podél ulice od JZ rohu (hotel Palacký) k SV, t dovnitř bloku.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1321.31, 786.17), ANG = Math.atan2(794.76 - 786.17, 1332.98 - 1321.31);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 2, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 2);
  const zs = Math.min(0, Math.min(ul(2), ul(16), ul(28)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const poly = (i) => K.zjednodus(K.ccw(K.doRamu(G, M.budovy[i].p)), 0.3);
  const iJ = M.budovy.findIndex((b) => b.p.length > 12), iY = iJ === 0 ? 1 : 0;   // Jessenius má členitější půdorys
  const PJ = poly(iJ), PY = poly(iY);
  const orez = (Q, d, vpred) => {                                    // ořez polygonu přímkou t = d (vpred = část u ulice)
    const inn = (p) => (vpred ? p[1] <= d : p[1] >= d), out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length];
      if (inn(a)) out.push(a);
      if (inn(a) !== inn(b)) { const k = (d - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * k, d]); }
    }
    return out;
  };
  const SKLO = '#3b4552', SKLO2 = '#2c343e', KOMIN = '#9a5040', TMAVA = '#4c535c', TASKY = '#a2543d';
  const SOKL = '#9d968b', PLOCHA = '#6d6a66';
  const oknaBoku = (P, rady, vyjma) => {                              // jednoduchá okna na volných zadních stěnách
    for (const e of K.hrany(G, P)) {
      if (e.L < 2.5 || e.n[1] < 0.5 || vyjma(e)) continue;
      const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
      K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady, sklo: SKLO, ram: null, parapet: false });
    }
  };

  // ================= žlutý dům (hotel Corso), JZ díl =================
  {
    const ZED = '#e7d08c', STUK = '#f1e8c8', PARTER = '#e6e1d6', DVERE = '#2f3033', MARK = '#3a3b3e', VIK = '#efe4c0';
    const E = 19.5, D = 12.0, L = 14.45;
    const PF = orez(PY, D, true), PZ = orez(PY, D, false), PS = orez(PZ, 20.5, true), PR = orez(PZ, 20.5, false);
    K.hranol(G, PF, DNO, 0.3, SOKL, { vicko: false });
    K.hranol(G, PF, 0.3, E, ZED, { vicko: PLOCHA });
    K.hranol(G, PS, DNO, 17.6, '#ddd0a8', { vicko: PLOCHA });            // střední plochá část se světlíky
    K.box(G, 4.0, 10.0, 13.5, 18.5, 17.6, 18.3, '#8da0ad', { top: '#9fb2bf' });
    K.hranol(G, PR, DNO, 18.2, '#ddd0a8', { vicko: PLOCHA });            // zadní trakt do svahu
    K.valba(G, 0.4, 12.0, 21.0, 29.2, 18.2, 2.8, TMAVA, { presah: 0.2 });
    oknaBoku(PR, [[11.2, 12.9], [14.4, 16.1]], () => false);
    // průčelí
    const A = [0, 0], B = [L, 0], OSY = Array.from({ length: 6 }, (_, i) => 1.6 + i * 2.25);
    K.box(G, 0, L, -0.12, 0, 0.3, 5.0, PARTER);                         // kamenný parter
    K.okna(G, A, B, { pozice: [5.0, 9.6], pocet: 2, sirka: 3.6, rady: [[0.4, 3.6]], sklo: SKLO2, ram: DVERE, ramS: 0.25, parapet: false, sviti: 0.8 });
    K.dvere(G, A, B, 1.7, 1.3, 3.2, { barva: DVERE, ram: DVERE, ramS: 0.2 });
    K.dvere(G, A, B, 12.7, 1.3, 3.2, { barva: DVERE, ram: DVERE, ramS: 0.2 });
    for (const s of [5.0, 9.6]) {                                      // markýzy
      const Gm = G.sub(s, 0);
      K.quad('X', Gm, [-2.0, -0.15, 4.1], [2.0, -0.15, 4.1], [2.0, -1.6, 3.3], [-2.0, -1.6, 3.3], MARK);
      K.box(Gm, -2.0, 2.0, -1.62, -1.5, 2.95, 3.3, MARK);
    }
    K.rimsa(G, [[0, -0.1], [L, -0.1], [L, 0.6], [0, 0.6]], 5.0, 0.35, 0.15, STUK);
    const RADY = [[5.9, 7.9], [9.5, 11.4], [13.0, 14.9], [16.6, 18.4]];
    K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 1.15, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.18, parapet: true });
    for (const [h0] of RADY) for (const u of OSY) K.box(G, u - 0.62, u + 0.62, -0.1, 0, h0, h0 + 0.55, '#3d4744');   // kovaná zábradlí
    for (const u of OSY) for (const h of [12.15]) K.box(G, u - 0.85, u + 0.85, -0.18, 0, h, h + 0.25, STUK);           // nadokenní římsy 2. patra
    for (const [h, v] of [[8.6, 0.3], [12.4, 0.35], [15.8, 0.4]]) K.box(G, 0.05, L - 0.05, -0.12, 0, h, h + v, STUK);   // kordony
    K.rimsa(G, PF, E - 0.6, 0.6, 0.45, STUK);
    // mansarda s vikýři
    K.mansarda(G, 0.05, L - 0.1, 0.05, D - 0.1, E, 3.0, 1.2, 1.1, TMAVA, { presah: 0.15 });
    for (const [s, wd, v] of [[2.3, 1.5, 1.9], [4.9, 1.5, 1.9], [7.25, 2.4, 2.3], [9.6, 1.5, 1.9], [12.1, 1.5, 1.9]]) {
      K.box(G, s - wd / 2, s + wd / 2, 0.55, 2.4, E, E + v, VIK, { top: TMAVA });
      K.okna(G, [s - wd / 2, 0.55], [s + wd / 2, 0.55], { pocet: 1, sirka: wd * 0.55, rady: [[E + 0.4, E + v - 0.3]], sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false });
      K.sedlo(G, s - wd / 2, s + wd / 2, 0.4, 2.4, E + v, wd * 0.4, TMAVA, { osa: 't', presah: 0.12, stit: VIK });
    }
    K.box(G, 2.0, 2.7, 8.0, 8.7, E + 2.0, E + 5.0, ZED, { top: '#4e4a45' });   // komín
  }

  // ================= dům Jessenius, SV díl =================
  {
    const ZED = '#ecd7d1', BILA = '#f4f0e9', PARTER = '#e9e5dd', ZELENA = '#5a8c76', ZAB = '#e8e3da';
    const E = 18.3, D = 16.6;
    const PF = orez(PJ, D, true), PZ = orez(PJ, D, false);
    const A = [14.45, 0], B = [31.9, 0.4], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), H = G.sub(A[0], A[1], ang);   // rámec průčelí: u podél, −t ven
    // zadní křídlo do svahu (terén vzadu ~9 m nad chodníkem)
    K.hranol(G, PZ, DNO, 19.4, ZED, { vicko: PLOCHA });
    K.sedlo(G, 12.8, 32.0, 24.4, 33.6, 19.4, 3.0, TASKY, { valba: [2.5, 2.5], presah: 0.3 });
    for (const s of [16.0, 19.6, 23.2, 26.8, 30.0]) K.vikyr(G, s, 32.2, 0, 1.3, 1.4, 19.6, 1.3, ZED, TASKY, { ram: BILA });
    oknaBoku(PZ, [[11.4, 13.0], [14.6, 16.2], [17.6, 19.0]], (e) => e.B[1] < D + 0.5 && e.A[1] < D + 0.5);
    // schodišťová věž mezi díly (laser ~24 m nad ulicí)
    K.box(G, 13.4, 17.0, 12.6, 20.4, 17.6, 22.0, ZED);
    K.valba(G, 13.4, 17.0, 12.6, 20.4, 22.0, 1.8, TASKY, { presah: 0.2 });
    // přední dům
    K.hranol(G, PF, DNO, 0.3, SOKL, { vicko: false });
    K.hranol(G, PF, 0.3, E, ZED, { vicko: PLOCHA });
    K.box(H, 0, L, -0.15, 0, 0.3, 7.0, PARTER);
    K.okna(H, [0, -0.15], [L, -0.15], { pozice: [2.2, 6.4, 11.0, 15.2], pocet: 4, sirka: 3.4, rady: [[0.5, 3.0], [3.9, 6.6]], sklo: SKLO2, ram: BILA, ramS: 0.15, parapet: false, sviti: 0.8 });
    K.box(H, 0, L, -0.9, 0, 6.85, 7.25, ZELENA);                         // zelený pás a balkon nad mezaninem
    K.box(H, 0.4, L - 0.4, -0.85, -0.75, 7.25, 8.1, ZAB);
    const BAY = [2.3, 6.6, 10.85, 15.1];
    K.okna(H, [0, 0], [L, 0], { pozice: BAY, pocet: 4, sirka: 2.5, rady: [[8.2, 10.2], [11.7, 13.7]], sklo: SKLO, ram: BILA, ramS: 0.15, parapet: false, pricle: BILA });
    for (const u of BAY) {
      for (const h of [10.9, 14.5]) {                                  // vypouklé balkony
        K.jehlan(H.sub(u, -0.2), 0, 0, 1.75, 1.75, h - 0.35, h, 10, ZAB, { buf: 'X', vicko: true, rot: 0 });
        K.jehlan(H.sub(u, -0.2), 0, 0, 1.65, 1.65, h, h + 0.95, 10, K.sv(ZAB, 0.93), { buf: 'X', rot: 0 });
      }
      K.box(H, u - 1.5, u + 1.5, -0.25, 0, 10.5, 10.75, ZELENA);         // zelené římsičky nad okny
    }
    K.okna(H, [0, 0], [L, 0], { pocet: 11, okraj: 1.0, sirka: 0.85, rady: [[15.3, 16.9]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: BILA });
    K.pilastry(H, [0, 0], [L, 0], [0.2, 4.45, 8.7, 12.95, L - 0.2], 0.35, 0.1, 7.3, 14.9, K.sv(ZED, 1.04));
    K.rimsa(G, PF, E - 0.6, 0.6, 0.55, BILA);
    // podkroví: červená mansarda, zábradlí, tři pavilony
    K.mansarda(H, 0.1, L - 0.1, 0.3, D - 0.4, E, 3.0, 1.6, 1.4, TASKY, { presah: 0.1 });
    K.box(H, 0.1, L - 0.1, -0.45, -0.38, E, E + 1.0, '#d9d2c6');           // podkrovní zábradlí
    const pav = (u0, u1, hv) => {
      K.box(H, u0, u1, 0.2, 5.0, E, hv, ZED, { top: PLOCHA });
      K.okna(H, [u0, 0.2], [u1, 0.2], { pocet: Math.max(1, Math.round((u1 - u0) / 1.6)), okraj: 0.6, sirka: 0.95, rady: [[E + 0.3, E + 2.6]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: BILA });
      K.pilastry(H, [u0, 0.2], [u1, 0.2], [0.15, u1 - u0 - 0.15], 0.3, 0.08, E, hv - 0.3, BILA);
      K.box(H, u0 - 0.1, u1 + 0.1, 0.05, 5.0, hv - 0.3, hv, BILA);
    };
    pav(0.5, 3.9, 21.5); pav(13.5, 16.9, 21.5); pav(4.3, 12.9, 21.6);
    const s0 = 4.3, s1 = 12.9, Wd = s1 - s0;                              // trojúhelníkový štít s kruhovým oknem
    K.profil(H, [s0 - 0.15, 0.2], [s1 + 0.15, 0.2], [[0, 21.6], [Wd + 0.3, 21.6], [Wd / 2 + 0.15, 23.4]], 0.35, ZED, { od: 0 });
    K.lem(H, [s0 - 0.15, 0.2], [s1 + 0.15, 0.2], [[0, 21.6], [Wd / 2 + 0.15, 23.4], [Wd + 0.3, 21.6]], BILA, 0.15, 0.45, -0.1);
    K.okna(H, [s0, 0.15], [s1, 0.15], { pocet: 1, sirka: 1.1, rady: [[21.85, 22.2]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
    K.sedlo(H, s0, s1, 0.3, 7.5, 21.6, 1.8, TASKY, { osa: 't', presah: 0.1, valba: [0, 2.5], stit: ZED });
    // komíny
    K.box(H, 16.0, 16.7, 6.5, 7.3, 19.5, 23.8, KOMIN, { top: '#4e4a45' });
    K.box(H, 1.0, 1.7, 9.0, 9.8, 19.5, 23.0, KOMIN, { top: '#4e4a45' });
  }
}
