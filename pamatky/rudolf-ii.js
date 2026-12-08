// Hotel Rudolf II., Zahradní 999, Karlovy Vary – neorenesanční řadový dům na nábřeží Teplé mezi Humboldt Park Hotelem (JV, oid 320f725f)
// a žlutým domem Zahradní 870 (SZ, oid 16f241ab). Průčelí do Zahradní a k řece míří na SV (od mapy odvrácené), mapa vidí hlavně dvorní
// stranu (zadní zeď hlavního traktu a zadní křídlo podél SZ hranice) a střechy.
// Průčelí 7 os: suterén, vysoké přízemí s půlkruhovými okny a sloupovým portálem v plochém rizalitu, 3 patra s bílými pilastry,
// balkony s kuželkovými balustrádami (krajní dvojice os společné, střední samostatné), nad 2. patrem římsa s trojúhelným frontonem
// a červenými vázami, pod korunní římsou červený vlys. Mansarda: krajní pavilony (2 okna) a 3 vikýře se segmentovými štíty
// a měděnými (patina) segmentovými střechami, mezi nimi balustráda; za nimi břidlicová střecha s cihlovými komíny. Před domem terasa
// s balustrádou, schodištěm a dvěma bílými soškami. Podle fotek uživatele (fotky/rudolf-ii), ortofota a laseru DMP 1G.
// Rámec K.F: +s = SV (ulice, řeka), +t = SZ (žlutý soused), −t = JV (Humboldt). Výšky od ulice před domem (Z0 = −1,7 m pod M.g).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e6caa3', ZED2 = '#dec19b', BILA = '#ece6d8', SPARA = '#d0b993', SOKL = '#9c978d', KAMEN = '#a8a296';
  const RED = '#a85f47', CU = '#77a291', BRID = '#5e6369', MANS = '#666c72', SKLO = '#3b4754', DVERE = '#4b3226', KOMIN = '#9a5a45';
  const DLAZBA = '#8f7464';
  const Z0 = -1.7;                                   // ulice před domem
  const z = (h) => Z0 + h;                           // výška od ulice -> výška nad M.g
  const EAVE = z(20.6), MT = EAVE + 2.9, RS = 5.0, RH = EAVE + 4.8;   // korunní římsa ~18,9 m nad M.g, hřeben ~23,7 (laser max 23,9)

  // ===== hmota: půdorys z dat (hlavní trakt s rizalitem + zadní křídlo podél SZ hranice), proti směru hodin
  const FA = [14.1, -9.11], FB = [14.1, 9.11], RA = [14.85, -1.5], RB = [14.85, 1.5];
  const P = [FA, [14.1, -1.5], RA, RB, [14.1, 1.5], FB, [-14.89, 9.11], [-14.85, 0.69], [-2.1, 0.69], [-2.05, -9.05]];
  K.hranol(F, P, K.dno, z(2.0), SOKL, { vicko: false });
  K.hranol(F, P, z(2.0), EAVE, ZED, { vicko: false });

  const dirOf = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return { L, d: [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ang: Math.atan2(B[1] - A[1], B[0] - A[0]) }; };
  const subOn = (A, B, u) => { const { d, ang } = dirOf(A, B); return F.sub(A[0] + d[0] * u, A[1] + d[1] * u, ang); };   // s' podél zdi, −t' ven
  const pas = (A, B, h, v, k, col = BILA, u0 = 0, u1 = null) => { const { L } = dirOf(A, B); K.box(subOn(A, B, 0), u0, u1 ?? L, -k, 0.02, h, h + v, col); };
  const balkon = (A, B, u0, u1, h, k, kons) => {   // deska, balustráda, konzoly
    const G = subOn(A, B, 0);
    K.box(G, u0, u1, -k, 0.02, h - 0.28, h, BILA);
    K.balustrada(G, [u0 + 0.08, -k + 0.12], [u1 - 0.08, -k + 0.12], h, 0.85, BILA, { krok: 0.32 });
    for (const u of [u0 + 0.08, u1 - 0.08]) K.box(G, u - 0.1, u + 0.1, -k + 0.02, 0.02, h, h + 0.85, BILA);
    if (kons) for (const u of kons) K.box(G, u - 0.15, u + 0.15, -k + 0.15, 0.02, h - 0.95, h - 0.28, BILA);
  };

  // ===== průčelí (FA -> FB, vnějšek +s), 7 os, střední osa na rizalitu
  const OSY = [1.66, 4.11, 6.66, 9.11, 11.56, 14.11, 16.56];
  const BOK = [0, 1, 2, 4, 5, 6];                    // osy na hlavní zdi (3 = rizalit)
  const poz = BOK.map((i) => OSY[i]);
  const oknaF = (rady, o) => {
    K.okna(F, FA, FB, { pozice: poz, pocet: poz.length, sklo: SKLO, ram: BILA, ramS: 0.16, pricle: '#f2efe6', rady, ...o });
    K.okna(F, RA, RB, { pozice: [1.5], pocet: 1, sklo: SKLO, ram: BILA, ramS: 0.16, pricle: '#f2efe6', rady, ...o });
  };
  // suterén a vysoké přízemí (bosáž, půlkruhová okna), portál se sloupy
  K.okna(F, FA, FB, { pozice: poz, pocet: poz.length, sirka: 0.9, rady: [[z(1.15), z(1.8)]], sklo: SKLO, ram: null, parapet: false, sviti: 0.1 });
  K.pasy(F, FA, FB, z(2.0), z(6.8), 0.55, SPARA);
  K.pasy(F, RA, RB, z(2.0), z(6.8), 0.55, SPARA);
  K.okna(F, FA, FB, { pozice: poz, pocet: poz.length, sirka: 1.3, rady: [[z(3.0), z(5.3)]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.2, pricle: '#f2efe6', sviti: 0.5 });
  K.dvere(F, RA, RB, 1.5, 1.5, z(4.8), { h0: z(2.0), oblouk: 'pul', barva: DVERE, ram: BILA, ramS: 0.25 });
  for (const t of [-1.15, 1.15]) K.sloupy(F, [15.35, t], [15.35, t], 1, z(1.0), z(6.75), 0.22, BILA);
  pas(FA, FB, z(6.8), 0.35, 0.28); pas(RA, RB, z(6.8), 0.35, 0.28);
  // 1. a 2. patro: okna s nadokenními římsami, pilastry, balkony
  const PAT = [[z(7.6), z(10.0)], [z(11.7), z(14.1)]];
  oknaF(PAT, { sirka: 1.15, parapet: false });
  for (const [h0, h1] of PAT) {
    const pil = []; for (const u of poz) pil.push(u - 0.95, u + 0.95);
    K.pilastry(F, FA, FB, pil.filter((u) => u < 7.4 || u > 10.8), 0.3, 0.14, h0 - 0.5, h1 + 0.55, BILA);
    K.pilastry(F, RA, RB, [0.3, 2.7], 0.32, 0.16, h0 - 0.5, h1 + 0.55, BILA);
    for (const u of poz) K.box(subOn(FA, FB, u), -0.85, 0.85, -0.22, 0.02, h1 + 0.2, h1 + 0.42, BILA);
    K.box(subOn(RA, RB, 1.5), -0.85, 0.85, -0.22, 0.02, h1 + 0.2, h1 + 0.42, BILA);
  }
  for (const [h, k] of [[z(6.8), 1.0], [z(11.0), 0.7]]) {
    balkon(FA, FB, 0.45, 5.3, h, k, k > 0.9 ? [1.0, 2.9, 4.8] : [0.9, 4.9]);
    balkon(FA, FB, 12.9, 17.75, h, k, k > 0.9 ? [13.4, 15.3, 17.2] : [13.3, 17.3]);
    balkon(FA, FB, 5.85, 7.45, h, 0.55); balkon(FA, FB, 10.75, 12.35, h, 0.55);
    balkon(RA, RB, 0.55, 2.45, h, 0.6);
  }
  pas(FA, FB, z(11.0), 0.25, 0.2, ZED2);
  // římsa nad 2. patrem s frontonem nad střední osou, červené vázy
  pas(FA, FB, z(15.0), 0.5, 0.35); pas(RA, RB, z(15.0), 0.5, 0.42);
  K.stit(F, [14.95, -1.3], [14.95, 1.3], z(15.5), 0.75, BILA, 'troj', { tl: 0.3, od: 0.0 });
  for (const u of OSY) for (const du of [-0.75, 0.75]) {
    const G = subOn(FA, FB, u + du), k = u === 9.11 ? 0.95 : 0.2;
    if (u === 9.11) continue;
    K.box(G, -0.14, 0.14, -k - 0.1, -k + 0.18, z(15.5), z(15.95), RED);
  }
  // 3. patro, červený vlys, korunní římsa
  oknaF([[z(16.1), z(18.2)]], { sirka: 1.1, parapet: true });
  pas(FA, FB, z(18.9), 0.7, 0.08, RED); pas(RA, RB, z(18.9), 0.7, 0.08, RED);
  for (let u = 0.6; u < 18.2; u += 1.2) K.box(subOn(FA, FB, u), -0.08, 0.08, -0.14, 0.02, z(18.9), z(19.6), BILA);
  pas(FA, FB, z(19.6), 0.45, 0.32); pas(FA, FB, z(20.05), 0.55, 0.62);
  pas(RA, RB, z(19.6), 0.45, 0.32); pas(RA, RB, z(20.05), 0.55, 0.62);

  // ===== dvorní a boční strany (střídmě): okna po patrech, kordon, korunní římsa
  const rady = [[z(3.1), z(5.3)], [z(7.6), z(9.9)], [z(11.7), z(13.9)], [z(16.1), z(18.1)]];
  const dvur = (A, B, o) => {
    const { L } = dirOf(A, B), u0 = o.u0 ?? 0, u1 = o.u1 ?? L, n = o.n, sp = (u1 - u0) / n;
    const pz = Array.from({ length: n }, (_, i) => u0 + sp * (i + 0.5));
    const r = rady.filter(([h0]) => h0 > (o.teren ?? -9) + 0.4);
    K.okna(F, A, B, { pozice: pz, pocet: n, sirka: 1.1, rady: r, sklo: SKLO, ram: BILA, ramS: 0.14, parapet: false, pricle: '#f2efe6' });
    pas(A, B, z(6.8), 0.3, 0.18, BILA, u0, u1);
    pas(A, B, z(19.5), 0.75, 0.4, BILA, u0, u1);
  };
  dvur([-2.1, 0.69], [-2.05, -9.05], { n: 4, teren: 0.9 });                  // zadní zeď hlavního traktu (JZ, do dvora)
  dvur([-14.89, 9.11], [-14.85, 0.69], { n: 3, teren: 3.3 });                // čelo zadního křídla (JZ)
  dvur(FB, [-14.89, 9.11], { n: 5, u0: 14.6, u1: 28.6, teren: 3.0 });        // SZ zeď křídla za žlutým sousedem
  dvur([-14.85, 0.69], [-2.1, 0.69], { n: 4, teren: 2.5 });                  // JV zeď křídla do dvora

  // ===== střecha hlavního traktu: strmá mansarda do ulice, mírná horní plocha k hřebeni, zadní plocha do dvora
  const T0 = -9.11, T1 = 9.11, MS = 13.1;
  const aw = [1, F.P(0, 0, RH)[1], F.P(0, 0, EAVE)[1], 0];
  K.quad('R', F, [14.25, T0, EAVE], [14.25, T1, EAVE], [MS, T1, MT], [MS, T0, MT], MANS, aw);
  K.quad('R', F, [MS, T0, MT], [MS, T1, MT], [RS, T1, RH], [RS, T0, RH], BRID, aw);
  K.quad('R', F, [RS, T0, RH], [RS, T1, RH], [-2.4, T1, EAVE - 0.2], [-2.4, T0, EAVE - 0.2], BRID, aw);
  for (const t of [T0, T1]) {                        // požární štíty k sousedům
    K.quad('X', F, [-2.1, t, EAVE], [14.1, t, EAVE], [MS, t, MT], [RS, t, RH], K.sv(ZED, 0.9));
  }
  K.quad('X', F, [14.85, -1.5, EAVE], [14.85, 1.5, EAVE], [14.1, 1.5, EAVE + 0.5], [14.1, -1.5, EAVE + 0.5], MANS);
  // zadní křídlo: sedlo s valbou na konci, hřeben vbíhá do zadní plochy hlavní střechy
  K.sedlo(F, -14.89, 2.3, 0.69, 9.11, EAVE, 3.0, BRID, { osa: 's', valba: [4.2, 0], stit: false, presah: 0.2 });
  // komíny (cihlové, červené)
  for (const [s, t, h] of [[7.2, -6.6, RH - 0.6], [8.3, -1.8, RH - 0.9], [7.0, 3.2, RH - 0.5], [6.4, 7.6, RH - 0.3], [2.5, -4.5, RH - 0.9], [-8.5, 6.2, EAVE + 1.9]])
    K.box(F, s - 0.32, s + 0.32, t - 0.45, t + 0.45, h - 1.6, h + 1.3, KOMIN, { top: '#3d3936' });
  // střešní okna na zadní ploše (ortofoto)
  for (const t of [-5.5, -1.0]) {
    const s0 = 1.2, s1 = 2.4, h = (s) => EAVE - 0.2 + (s + 2.4) / (RS + 2.4) * (RH - EAVE + 0.2) + 0.06;
    K.quad('X', F, [s0, t - 0.5, h(s0)], [s1, t - 0.5, h(s1)], [s1, t + 0.5, h(s1)], [s0, t + 0.5, h(s0)], '#8d969c');
  }

  // ===== mansarda: krajní pavilony a vikýře se segmentovými štíty a měděnými střechami
  const valenec = (G, w, d0, d1, h, v, col, n = 8) => {     // segmentová (válcová) střecha: oblouk přes t, vytažený po s od d1 (vzadu) k d0
    const p = (k) => { const a = Math.PI * (1 - k / n); return [Math.cos(a) * w / 2, h + Math.sin(a) * v]; };
    const awc = [0, 0, 0, 0];
    for (let k = 0; k < n; k++) {
      const [t0, h0] = p(k), [t1, h1] = p(k + 1);
      K.quad('R', G, [d1, t0, h0], [d0, t0, h0], [d0, t1, h1], [d1, t1, h1], col, awc);
      K.tri('R', G, [d1, 0, h], [d1, t0, h0], [d1, t1, h1], K.sv(col, 0.9), awc);
    }
  };
  const nastavba = (tc, w, okna, hv, sw, sv, rv, d) => {
    const G = F.sub(14.12, tc, 0);
    K.box(G, -d, 0, -w / 2, w / 2, EAVE - 0.3, EAVE + hv, ZED);
    for (const t of [-w / 2, w / 2]) K.box(G, -0.25, 0.14, t - 0.16, t + 0.16, EAVE, EAVE + hv, BILA);
    K.okna(G, [0, -w / 2], [0, w / 2], { pozice: okna.map((x) => x + w / 2), pocet: okna.length, sirka: sw, rady: [[EAVE + 0.35, EAVE + hv - 0.85]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.13, parapet: false, pricle: '#f2efe6' });
    K.box(G, -0.2, 0.2, -w / 2 - 0.12, w / 2 + 0.12, EAVE + hv - 0.22, EAVE + hv, BILA);
    K.stit(G, [0, -w / 2 - 0.12], [0, w / 2 + 0.12], EAVE + hv, sv, BILA, 'pul', { tl: 0.25, od: -0.2, rimsa: false });
    valenec(G, w + 0.3, 0.1, -d - 0.4, EAVE + hv - 0.05, rv, CU);
  };
  nastavba(-6.2, 4.7, [-1.22, 1.22], 3.1, 0.95, 0.85, 1.45, 3.3);
  nastavba(6.2, 4.7, [-1.22, 1.22], 3.1, 0.95, 0.85, 1.45, 3.3);
  for (const t of [-2.45, 0, 2.45]) nastavba(t, 1.75, [0], 2.4, 0.85, 0.5, 0.85, 2.6);
  // balkonky s balustrádou na korunní římse mezi pavilony
  for (const [t0, t1] of [[-3.75, -3.4], [-1.5, -0.95], [0.95, 1.5], [3.4, 3.75]]) K.box(F, 14.2, 14.7, t0, t1, EAVE, EAVE + 0.8, BILA);
  K.balustrada(F, [14.55, -3.8], [14.55, 3.8], EAVE, 0.8, BILA, { krok: 0.3 });

  // ===== terasa před domem: balustráda, schodiště, dvě bílé sošky
  K.box(F, 14.1, 17.0, -9.0, 9.0, K.dno, z(1.0), KAMEN, { top: DLAZBA });
  K.balustrada(F, [16.85, -9.0], [16.85, -1.35], z(1.0), 0.95, BILA, { krok: 0.32 });
  K.balustrada(F, [16.85, 1.35], [16.85, 9.0], z(1.0), 0.95, BILA, { krok: 0.32 });
  for (const t of [-8.9, 8.9]) K.balustrada(F, [14.3, t], [16.85, t], z(1.0), 0.95, BILA, { krok: 0.32 });
  K.schody(F, 19.0, 17.0, -1.15, 1.15, K.dno, z(1.0), 7, KAMEN);
  for (const t of [-1.3, 1.3]) {
    K.box(F, 16.6, 19.0, t - 0.15, t + 0.15, K.dno, z(0.9), KAMEN);
    K.box(F, 16.55, 17.15, t - 0.3, t + 0.3, z(1.0), z(2.0), BILA);
    K.socha(F, 16.85, t, z(2.0), 0.9, '#f1eee6', { a: 0 });
  }
}
