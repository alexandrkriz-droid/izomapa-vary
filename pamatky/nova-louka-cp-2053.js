// Nová louka 2053 (hotel Dvořák a sousední průčelí): novostavba za čtyřmi různými průčelími pod společnou zelenou plechovou střechou.
// Od SV (Mickiewicz 287) k JZ (Rich II 295): béžový dům s dvěma prosklenými arkýři, šedobílý s lomenými arkýři a obloukovými vikýři,
// bílo-oranžový s obloukem v atice, krémově žlutý historizující s balkony a štukovými vikýři. Vzadu k Divadelní nízká terasa,
// garáž s obloukovou šedou střechou, blok vzduchotechniky a menší bílý dům se zelenou stříškou.
// Podle fotek z Commons (079 z výšky od JZ, 239, 258, 178), ortofota a laseru DMP 1G po buňkách. Zadní stěny jsou odhad.
// Rámec G: s podél průčelí od SV rohu k JZ (0..46,5), t dovnitř bloku (k JV), h nad chodníkem Nové louky.
// Divadelní je ve skutečnosti o 20 m výš než Nová louka, terén mapy to nemá: zadní část proto stojí na terénu mapy (výšky nad Divadelní).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const L = 46.47, O = [1330.12 - OX, 726.98 - OY], ANG = Math.atan2(698.77 - 726.98, 1293.19 - 1330.12);
  const S0 = K.svet.sub(O[0], O[1], ANG);
  const ul = (s, t = -1.5) => { const [x, y] = S0.xy(s, t); return K.vyska(x, y); };
  const Z = Math.min(ul(2), ul(24), ul(44), ul(50)), G = K.svet.sub(O[0], O[1], ANG, Z - M.g), DNO = Math.min(M.b - Z, -0.5);
  const box = (s0, s1, t0, t1, h0, h1, c, o) => K.box(G, s0, s1, t0, t1, h0, h1, c, o);
  const A = [0, 0], B = [L, 0];
  const E = 20.2, HM = 23.4;                                         // hlavní římsa, horní hrana mansard
  const BEZ = '#ddd5c6', TRAV = '#c9b3a5', SED = '#d9dde1', BILA = '#ebe9e5', ORA = '#c97b55', ZLU = '#e8d5a2', STUK = '#efe8d8';
  const SKLO = '#4b5a68', SKLO2 = '#2f3a45', BRID = '#5a6066', BRID2 = '#474c52', ZEL = '#6e9384', ZEL2 = '#7aa393', SPARA = '#5c7c6f';
  const SOKL = '#8f8a82', ZAD = '#ddd9cf', KOV = '#3a3c40', PLECH = '#666b70', DLAZ = '#c4bcaf';
  const N1 = 10.7, N2 = 23.2, N3 = 35.2, T1 = 13.3, T2 = 18.8;       // hranice průčelí, hloubka kratší (SV) a hlavní části

  // ===== hmota
  const PM = [[0, 0], [L, 0], [L - 0.1, T2], [N1, T2], [N1, T1], [0, T1]];
  K.hranol(G, PM, DNO, 0.6, SOKL, { vicko: false });
  K.hranol(G, PM, 0.6, E, ZAD, { vicko: false });
  const prof = [[0.9, HM], [6.5, 26.2], [12.5, 26.8], [T2, 26.0]];   // řez střechy (laser)
  const hT = (t) => { for (let i = 1; i < prof.length; i++) if (t <= prof[i][0]) { const [a, b] = [prof[i - 1], prof[i]]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); } return 26.0; };
  const TE = hT(T1);
  K.profil(G, [L, 0], [L - 0.1, T2], [[0, E], [0.9, HM], [6.5, 26.2], [12.5, 26.8], [T2, 26.0], [T2, E]], 0.3, ZAD, { od: -0.3 });
  K.profil(G, [0, T1], [0, 0], [[0, E], [0, TE], [T1 - 12.5, 26.8], [T1 - 6.5, 26.2], [T1 - 0.9, HM], [T1, E]], 0.3, ZAD, { od: -0.3 });
  K.profil(G, [N1, T2], [N1, T1], [[0, E], [0, 26.0], [T2 - T1, TE], [T2 - T1, E]], 0.3, ZAD, { od: -0.3 });
  K.quad('X', G, [L - 0.1, T2, E], [N1, T2, E], [N1, T2, 26.0], [L - 0.1, T2, 26.0], ZAD);
  K.quad('X', G, [N1, T1, E], [0, T1, E], [0, T1, TE], [N1, T1, TE], ZAD);

  // ===== zelená plechová střecha po čtyřech polích, falce, vyvýšené dělicí hřbety
  for (const [s0, s1, te] of [[0, N1, T1], [N1, N2, T2], [N2, N3, T2], [N3, L, T2]]) {
    const pr = [...prof.filter((q) => q[0] < te), [te, hT(te)]];
    for (let i = 1; i < pr.length; i++) {
      const [ta, ha] = pr[i - 1], [tb, hb] = pr[i], c = i === 1 ? ZEL : i === 2 ? ZEL2 : K.mix(ZEL, ZEL2, 0.5);
      const a = i === 1 ? ta - 0.35 : ta, b = i === pr.length - 1 ? tb + 0.3 : tb;
      K.quad('R', G, [s0, a, ha + 0.02], [s1, a, ha + 0.02], [s1, b, hb + 0.02], [s0, b, hb + 0.02], c);
      const n = Math.round((s1 - s0) / 0.95);
      for (let k = 1; k < n; k++) { const s = s0 + (s1 - s0) * k / n; K.quad('R', G, [s - 0.06, a, ha + 0.06], [s + 0.06, a, ha + 0.06], [s + 0.06, b, hb + 0.06], [s - 0.06, b, hb + 0.06], SPARA); }
      K.quad('R', G, [s0, b - 0.1, hb + 0.07], [s1, b - 0.1, hb + 0.07], [s1, b + 0.1, hb + 0.07], [s0, b + 0.1, hb + 0.07], SPARA);
      if (s0 > 0) K.tram(G, [s0, a, ha + 0.12], [s0, b, hb + 0.12], 0.35, 0.4, K.sv(ZEL2, 1.08), { buf: 'R', aw: [0, 0, 0, 0] });
    }
    box(s0, s1, 0.4, 0.62, HM - 0.25, HM + 0.02, SPARA);
  }
  for (const [s0, s1] of [[17.2, 22.6], [35.6, 40.8]]) {             // vyvýšené světlíky: zelený hřbet, vpředu šikmé zasklení
    box(s0, s1, 8.4, 12.6, 26.2, 27.35, ZEL, { top: ZEL2 });
    K.quad('X', G, [s0, 6.9, 26.35], [s1, 6.9, 26.35], [s1, 8.4, 27.35], [s0, 8.4, 27.35], PLECH);
    for (let k = 0; k < 4; k++) { const w = (s1 - s0) / 4, a = s0 + w * k + 0.15, b = a + w - 0.3; K.quad('X', G, [a, 7.05, 26.52], [b, 7.05, 26.52], [b, 8.3, 27.36], [a, 8.3, 27.36], '#3b444c', [0.2, 1, 0, 0]); }
  }
  for (const [s, t, h] of [[8.0, 8.2, 1.3], [6.6, 6.8, 0.9], [44.8, 8.6, 1.3], [33.4, 11.2, 0.7], [14.6, 12.2, 0.7], [44.9, 5.8, 0.8], [27.6, 14.6, 0.5], [40.6, 14.8, 0.5]])
    box(s - 0.35, s + 0.35, t - 0.35, t + 0.35, hT(t) - 0.2, hT(t) + h, '#b9b6ae', { top: PLECH });

  // lomený arkýř / arkýř s oknem na každé stěně
  const arkyr = (sc, w, wf, d, h0, h1, rady, zed, o = {}) => {
    const Q = [[sc - w / 2, 0], [sc - wf / 2, -d], [sc + wf / 2, -d], [sc + w / 2, 0]];
    K.hranol(G, Q, h0, h1, zed, { vicko: o.vicko || zed });
    for (let i = 0; i < 3; i++) {
      const l = Math.hypot(Q[i + 1][0] - Q[i][0], Q[i + 1][1] - Q[i][1]);
      K.okna(G, Q[i], Q[i + 1], { pocet: 1, sirka: l - (o.kraj ?? 0.35), rady, sklo: SKLO, ram: BILA, ramS: 0.09, parapet: false, pricle: BILA });
    }
    K.hranol(G, K.ccw([[sc - wf / 2, 0], [sc - wf / 2, -d * 0.5], [sc + wf / 2, -d * 0.5], [sc + wf / 2, 0]]), h0 - 0.7, h0, K.sv(zed, 0.88));
  };
  const celo = (s0, s1, h0, h1, c, d = 0.05) => box(s0, s1, -d, 0, h0, h1, c);
  const mans = (s0, s1, c) => K.quad('R', G, [s0, -0.25, E], [s1, -0.25, E], [s1, 0.75, HM - 0.05], [s0, 0.75, HM - 0.05], c, [1, G.P(0, 0, HM)[1], G.P(0, 0, E)[1], 0]);
  // vikýř s obloukem (vytažený profil), líc v rovině průčelí
  const vikOb = (sc, w, h0, h1, zed, strecha, sirka) => {
    const p = [[0, h0], [w, h0], [w, h1 - w * 0.28]];
    for (let i = 1; i < 8; i++) { const a = Math.PI * i / 8; p.push([w / 2 + Math.cos(a) * w / 2, h1 - w * 0.28 + Math.sin(a) * w * 0.28]); }
    p.push([0, h1 - w * 0.28]);
    K.profil(G, [sc - w / 2, 0], [sc + w / 2, 0], p, 2.2, zed, { od: -2.15, bok: strecha });
    K.okna(G, [sc - w / 2, -0.05], [sc + w / 2, -0.05], { pocet: 1, sirka, rady: [[h0 + 0.5, h1 - w * 0.28 - 0.1]], oblouk: 'seg', sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: BILA });
  };

  // ===== (1) béžový dům s travertinovým parterem a dvěma prosklenými arkýři
  celo(0, N1, 0.6, 6.2, TRAV, 0.08); celo(0, N1, 6.2, E, BEZ);
  K.okna(G, A, B, { pozice: [2.6, 5.2, 8.0], pocet: 3, sirka: 1.9, rady: [[0.7, 3.9]], sklo: SKLO2, ram: KOV, ramS: 0.1, parapet: false, sviti: 0.8, od: 0.12 });
  K.okna(G, A, B, { pozice: [0.95], pocet: 1, sirka: 0.7, rady: [[1.2, 3.6], [6.7, 9.0]], sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false, od: 0.1 });
  for (const s of [3.7, 8.2]) arkyr(s, 3.6, 1.7, 0.95, 5.6, 19.5, [[6.4, 9.4], [10.7, 13.0], [14.0, 16.2], [17.1, 19.1]], TRAV);
  mans(0, N1, BRID);
  for (const s of [3.7, 8.2]) { box(s - 1.05, s + 1.05, 0.0, 2.2, E, 22.9, BEZ, { top: BRID }); K.okna(G, A, B, { pozice: [s], pocet: 1, sirka: 1.6, rady: [[E + 0.6, 22.5]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: BILA }); }
  box(0, N1, -0.35, 0, E - 0.4, E, BEZ);

  // ===== (2) šedobílý dům s lomenými arkýři a obloukovými vikýři
  celo(N1, N2, 0.6, 4.8, '#cfc8bf', 0.08); celo(N1, N2, 4.8, E, SED);
  K.okna(G, A, B, { pozice: [13.0, 16.9, 20.8], pocet: 3, sirka: 2.0, rady: [[0.5, 4.0]], sklo: SKLO2, ram: KOV, ramS: 0.14, parapet: false, sviti: 0.8, od: 0.12 });
  const RG = [[6.2, 8.2], [10.1, 12.0], [13.7, 15.6], [17.2, 19.1]];
  for (const s of [12.9, 21.0]) {
    arkyr(s, 3.8, 1.9, 0.95, 9.4, E, RG.slice(1), SED, { kraj: 0.3 });
    K.okna(G, A, B, { pozice: [s], pocet: 1, sirka: 1.7, rady: [RG[0]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: true, pricle: BILA, od: 0.07 });
  }
  K.okna(G, A, B, { pozice: [16.3, 17.6], pocet: 2, sirka: 0.85, rady: RG, oblouk: 'seg', sklo: SKLO, ram: BILA, ramS: 0.09, parapet: true, od: 0.07 });
  mans(N1, N2, BRID2);
  for (const s of [12.9, 16.95, 21.0]) vikOb(s, 2.1, E - 0.1, 23.3, SED, BRID, 1.35);
  box(N1, N2, -0.2, 0, E - 0.25, E, SED);

  // ===== (3) bílo-oranžový dům: prosklený vstup, oranžové 1. patro a vystouplé dvojice oken, atika s obloukem
  celo(N2, N3, 0.6, 4.7, BILA, 0.08); celo(N2, N3, 4.7, 9.3, ORA, 0.08); celo(N2, N3, 9.3, HM - 0.3, BILA, 0.05);
  const OS = [25.3, 29.2, 33.1];
  K.okna(G, A, B, { pozice: OS, pocet: 3, sirka: 2.2, rady: [[0.5, 4.0]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.8, od: 0.12 });
  box(26.4, 32.0, -1.9, -0.05, 4.1, 4.25, '#aebfc4');               // skleněná stříška nad vstupem
  K.okna(G, A, B, { pozice: OS, pocet: 3, sirka: 1.6, rady: [[5.9, 8.1]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: true, pricle: BILA, od: 0.1 });
  for (const s of OS) {
    box(s - 1.15, s + 1.15, -0.5, 0, 9.3, 16.1, ORA);
    K.okna(G, [s - 1.15, -0.5], [s + 1.15, -0.5], { pocet: 1, sirka: 1.4, rady: [[10.3, 12.1], [13.7, 15.6]], sklo: SKLO, ram: K.sv(ORA, 0.8), ramS: 0.1, parapet: false, pricle: BILA });
    celo(s - 1.15, s + 1.15, 20.4, 22.9, ORA, 0.12);
  }
  K.okna(G, A, B, { pozice: OS, pocet: 3, sirka: 1.3, rady: [[17.3, 19.0]], sklo: SKLO, ram: '#c9c7c4', ramS: 0.12, parapet: false, od: 0.08 });
  K.okna(G, A, B, { pozice: OS, pocet: 3, sirka: 1.4, rady: [[20.7, 22.3]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: BILA, od: 0.14 });
  {
    const w = N3 - N2, p = [[0, E], [w, E], [w, HM]]; for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; p.push([w / 2 + Math.cos(a) * 1.7, HM + Math.sin(a) * 1.2]); } p.push([0, HM]);
    K.profil(G, [N2, 0], [N3, 0], p, 0.45, BILA, { od: -0.45 });
    K.lem(G, [N2, 0], [N3, 0], p.slice(2), '#d9d6d1', 0.15, 0.7, -0.5);
    box(N2, N3, 0.4, 1.0, E, HM - 0.05, BILA);
  }

  // ===== (4) krémově žlutý historizující dům: štuk, balustrády v 1. patře, dlouhé kované balkony ve 2., mansarda se štukovými vikýři
  celo(N3, L, 0.6, E, ZLU);
  const C4 = [37.3, 40.85, 44.4];
  K.okna(G, A, B, { pozice: [C4[0], C4[2]], pocet: 2, sirka: 2.2, rady: [[0.9, 4.4]], sklo: SKLO2, ram: BILA, ramS: 0.15, parapet: false, pricle: BILA, sviti: 0.7, od: 0.07 });
  K.dvere(G, A, B, C4[1], 1.4, 3.4, { h0: 0.3, oblouk: 'pul', barva: '#4a4038', ram: BILA, ramS: 0.3, od: 0.07 });
  for (const sc of [C4[0], C4[2]]) {
    K.pilastry(G, A, B, [sc - 1.55, sc, sc + 1.55], 0.3, 0.16, 6.2, 18.9, STUK);
    K.okna(G, A, B, { pozice: [sc - 0.78, sc + 0.78], pocet: 2, sirka: 0.95, rady: [[6.8, 9.0], [11.2, 13.3], [15.4, 17.5]], sklo: SKLO, ram: STUK, ramS: 0.13, parapet: false, pricle: BILA, od: 0.07 });
    box(sc - 1.75, sc + 1.75, -0.35, 0, 9.5, 9.85, STUK); box(sc - 1.75, sc + 1.75, -0.35, 0, 18.0, 18.35, STUK);
    K.stit(G, [sc - 1.7, 0], [sc + 1.7, 0], 14.1, 0.8, STUK, 'pul', { tl: 0.3, od: 0 });
    box(sc - 1.95, sc + 1.95, -1.1, 0, 5.6, 5.85, STUK); K.balustrada(G, [sc - 1.9, -1.0], [sc + 1.9, -1.0], 5.85, 0.95, STUK, { krok: 0.35 });
    box(sc - 2.0, sc + 2.0, -1.25, 0, 10.5, 10.75, STUK);
    for (const [a, b] of [[[sc - 1.95, -1.2], [sc + 1.95, -1.2]], [[sc - 1.95, 0], [sc - 1.95, -1.2]], [[sc + 1.95, -1.2], [sc + 1.95, 0]]]) K.balustrada(G, a, b, 10.75, 1.0, KOV, { krok: 0.3, sokl: false });
  }
  K.okna(G, A, B, { pozice: [C4[1]], pocet: 1, sirka: 1.05, rady: [[6.8, 9.0], [11.2, 13.3], [15.4, 17.5]], sklo: SKLO, ram: STUK, ramS: 0.22, parapet: false, pricle: BILA, od: 0.07 });
  box(C4[1] - 0.95, C4[1] + 0.95, -0.8, 0, 14.5, 14.7, STUK); K.balustrada(G, [C4[1] - 0.9, -0.75], [C4[1] + 0.9, -0.75], 14.7, 0.95, KOV, { krok: 0.3, sokl: false });
  box(N3, L, -0.3, 0, 4.9, 5.2, STUK); box(N3, L, -0.25, 0, 18.7, 19.3, STUK); box(N3, L, -0.7, 0, 19.6, E, STUK); box(N3, L, -0.8, 0, E, E + 0.15, BRID2);
  mans(N3, L, BRID2);
  for (const [sc, w, h] of [[C4[0] - 0.1, 1.7, 23.3], [C4[1], 2.7, 24.2], [C4[2] + 0.1, 1.7, 23.3]]) {
    const p = [[0, E], [w, E], [w, h - 1.2], [w * 0.8, h - 0.9], [w * 0.74, h - 0.3], [w * 0.62, h], [w * 0.38, h], [w * 0.26, h - 0.3], [w * 0.2, h - 0.9], [0, h - 1.2]];
    K.profil(G, [sc - w / 2, 0], [sc + w / 2, 0], p, 0.45, STUK, { od: -0.3 });
    box(sc - w * 0.4, sc + w * 0.4, 0.3, 2.4, E, h - 0.7, BRID);
    K.okna(G, [sc - w / 2, -0.15], [sc + w / 2, -0.15], { pocet: 1, sirka: w * 0.4, rady: [[E + 0.5, E + 1.7]], oblouk: 'pul', sklo: SKLO, ram: '#fbf6ea', ramS: 0.12, parapet: false });
    for (const q of [-1, 1]) box(sc + q * w * 0.5 - 0.17, sc + q * w * 0.5 + 0.17, -0.3, 0.2, E, h - 1.0, STUK);
  }
  for (const s of [N1, N2, N3]) box(s - 0.08, s + 0.08, -0.2, 0, 0.4, E, KOV);   // svody mezi průčelími

  // ===== zadní stěna hlavního bloku (odhad) a nižší terasový trakt před ní
  const zadni = (a, b, n, rady, kraj) => K.okna(G, a, b, { pocet: n, okraj: kraj ?? 1.6, sirka: 1.25, rady, sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  const HT = 13.5;
  zadni([L - 0.1, T2], [N1, T2], 11, [[14.6, 16.5], [17.9, 19.8], [21.2, 23.1]]);
  zadni([N1, T1], [0, T1], 3, [[11.2, 13.1], [14.6, 16.5], [17.9, 19.8], [21.2, 23.1]]);
  const TR = [[N1, T2], [L - 0.2, T2], [L - 0.4, 25.8], [N1, 25.8]];
  K.hranol(G, TR, DNO, HT, ZAD, { vicko: ZEL, vickoBuf: 'R' });
  box(15.4, 26.3, T2 + 1.0, 22.6, HT, HT + 0.12, '#9d8d78');         // obytná terasa
  K.balustrada(G, [15.4, 22.7], [26.3, 22.7], HT, 1.0, KOV, { krok: 0.6, sokl: false });
  K.quad('R', G, [N1, 23.2, HT + 0.7], [L - 0.4, 23.2, HT + 0.7], [L - 0.4, 26.1, HT + 0.1], [N1, 26.1, HT + 0.1], '#5f726b');
  K.quad('X', G, [N1, 23.2, HT], [L - 0.4, 23.2, HT], [L - 0.4, 23.2, HT + 0.7], [N1, 23.2, HT + 0.7], SPARA);
  zadni([L - 0.4, 25.8], [N1, 25.8], 11, [[3.8, 5.7], [7.1, 9.0], [10.4, 12.3]]);
  box(0.6, N1, T1, 17.5, DNO, 10.1, ZAD, { top: PLECH });

  // ===== zadní nízká část u Divadelní: výšky nad místním terénem mapy
  const R = (h) => h - 20.5 + (ul(L - 25, 52) - Z);                  // h z laseru (nad 380 m n. m.), Divadelní 400,5
  const o = (P) => P.map(([s, t]) => [L - s, t]);
  const TZ = R(20.2);
  K.hranol(G, o([[0.4, 25.8], [36, 25.8], [35.6, 27.8], [36, 32.7], [37.4, 32.7], [37.4, 30.8], [42.7, 30.9], [44.6, 31.8], [46, 33.4], [46.5, 35.7], [46.6, 39.6], [48.3, 40.9], [51.2, 45.8], [49.3, 46.1], [48.9, 44.7], [31.1, 47.5], [28, 48.2], [22.1, 49.1], [12.5, 50.9], [-1, 44.8], [-1.2, 36.4], [0.4, 36.4]]), DNO, TZ, '#b9b4aa', { vicko: DLAZ });
  const oblouk = (cs, ct, r0, r1, a0, a1, n, h0, h1) => {            // oblouková zeď rampy s plechovou stříškou
    const b = (r, a) => [cs + Math.cos(a) * r, ct + Math.sin(a) * r];
    for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, c = a0 + (a1 - a0) * (i + 1) / n; K.hranol(G, o([b(r0, a), b(r1, a), b(r1, c), b(r0, c)]), h0, h1, '#d2cdc3', { vicko: PLECH, vickoBuf: 'R' }); }
  };
  oblouk(21, 34, 3.6, 6.2, -Math.PI, 0, 14, TZ - 0.3, TZ + 1.3);
  oblouk(3.6, 34, 3.4, 5.9, -Math.PI / 2, 0, 7, TZ - 0.3, TZ + 1.3);
  oblouk(41.6, 36.4, 2.8, 5.0, -Math.PI * 0.75, 0, 10, TZ - 0.3, TZ + 1.3);
  box(L - 35.6, L - 31, 29.2, 32.7, DNO, TZ + 2.4, ZAD); K.valba(G, L - 35.6, L - 31, 29.2, 32.7, TZ + 2.4, 0.7, ZEL, { presah: 0.2 });
  // garáž se zahnutou šedou střechou
  const GA = o([[15.2, 33.5], [22, 34.6], [28, 35.2], [33, 36.2], [38, 38.4], [42, 41], [44.8, 43.8], [42.6, 45.4], [38.5, 43.8], [34, 41.9], [30.5, 41.4], [15.2, 41.6]]);
  K.hranol(G, K.odsad(GA, -0.5), DNO, R(24.0), '#cfcac0', { vicko: false });
  K.hranol(G, GA, R(23.7), R(24.3), '#74797d', { vicko: PLECH, vickoBuf: 'R' });
  // blok vzduchotechniky
  const VZ = [L - 31, L - 19.5, 41.5, 47.3];
  box(...VZ, DNO, R(25.4), '#c8c4bb', { top: PLECH }); K.rimsa(G, [[VZ[0], VZ[2]], [VZ[1], VZ[2]], [VZ[1], VZ[3]], [VZ[0], VZ[3]]], R(25.2), 0.5, 0.25, '#6f757a');
  box(VZ[0] + 0.8, VZ[1] - 0.8, 43.6, 46.4, R(25.4), R(26.4), '#e4e4e0');
  for (let i = 0; i < 5; i++) for (const t of [44.3, 45.7]) K.valec(G, VZ[0] + 1.8 + i * 1.97, t, 0.5, R(26.4), R(26.5), 8, '#3f4448');
  for (const s of [VZ[0] + 2.2, VZ[0] + 5.7, VZ[0] + 9.2]) box(s - 1.3, s + 1.3, 47.25, 47.36, R(20.9), R(23.4), '#7e8286');
  // bílý dům se zelenou valbovou stříškou a nižším šedým přístavkem
  const D = [L - 15.2, L - 8.2, 30.3, 47.5];
  box(...D, DNO, R(27.7), '#e3e0d8'); K.valba(G, ...D, R(27.7), 1.5, ZEL2, { osa: 't', presah: 0.3 });
  box(L - 8.2, L - 3.7, 34, 46.2, DNO, R(23.6), '#dcd8cf');
  K.quad('R', G, [L - 8.2, 33.8, R(24.4)], [L - 3.5, 33.8, R(23.6)], [L - 3.5, 46.4, R(23.6)], [L - 8.2, 46.4, R(24.4)], '#83878a');
  zadni([D[1], D[2]], [D[1], D[3]], 5, [[R(25.0), R(26.7)]]);
  zadni([L - 3.7, 34], [L - 3.7, 46.2], 4, [[R(21.4), R(22.9)]]);
  zadni([D[1], D[3]], [D[0], D[3]], 3, [[R(21.6), R(23.2)], [R(25.0), R(26.7)]], 1.2);
}
