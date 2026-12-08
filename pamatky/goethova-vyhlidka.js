// Goethova vyhlídka, Karlovy Vary (Fellner a Helmer, 1888–1889, rekonstrukce 2017–2018). Modelář: modelar-d.
// Novogotická rozhledna z režných cihel: válcová věž s cimbuřím na krakorcovém vlysu (~24 m, laser p98 24,3 m),
// z plošiny štíhlá horní věžička, pískovcová lucerna s fiálami a kamenný jehlan (celkem ~39 m podle cs Wikipedie).
// U paty restaurace: cihlová budova na žulovém soklu s pískovcovým cimbuřím, mansardová břidlicová střecha s vikýři
// a plochou vyhlídkovou terasou nahoře, schodišťová věžička s jehlanovou střechou u východního vstupu, na západě
// a jihu kamenná terasa se zábradlím. Podle fotek 01, 09, 10 (Commons), ortofota a laseru (DMP 1G).
// Rámec G: s = východ, t = sever, počátek v ose velké věže; kamera mapy od JZ vidí jih (−t) a západ (−s).
export default function (M, K) {
  const D = K.dno;
  const CIHLA = '#a65f4a', CIHLA2 = '#93523f', PISK = '#c8b48e', PISK2 = '#b5a17c', ZULA = '#8b8579', ZULA2 = '#7a746a';
  const BRID = '#4c535c', BRID2 = '#5d656e', MED = '#8a5040', SKLO = '#3d4148', OKENICE = '#5a3a2c', ZELEZO = '#34363a';
  const DLAZBA = '#b9b2a2', SPICE = '#ada28a';
  // počátek: osa věže, světově (2949.8, 1086.2) podle ortofota; přes posun rámu z dat na místní souřadnice čtverce
  const dx = M.data.ram.x - M.ram.x, dy = M.data.ram.y - M.ram.y;
  const G = K.ramec(2949.8 - dx, 1086.2 - dy, M.g, 0);
  const tz = (s, t) => K.vyskaF(G, s, t);

  // ---------- terasa po celém půdorysu z dat (kamenná podezdívka, dlažba, zábradlí) ----------
  const P = K.pudorys(0, G, 0.3);
  let zmax = -99; for (const [s, t] of P) zmax = Math.max(zmax, tz(s, t));
  const HT = Math.max(0.6, zmax + 0.7);                    // podlaha terasy nad M.g
  for (let s = -10; s <= 8; s += 2) for (let t = -5; t <= 12; t += 2) if (K.vPolygonu(s, t, P)) K.stromyPryc(G, s, t, 1.5);
  K.hranol(G, P, D, HT, ZULA, { vicko: DLAZBA });
  K.rimsa(G, P, HT - 0.12, 0.14, 0.08, ZULA2);
  const vBudove = (s, t) => (s > -4.9 && s < 6.4 && t > 3.3 && t < 12.3) || (s > 2.3 && s < 8.1 && t > 0.3 && t < 4.7) || Math.hypot(s, t) < 3.5;
  for (const e of K.hrany(G, P)) {
    const ms = (e.A[0] + e.B[0]) / 2 + e.n[0] * -0.3, mt = (e.A[1] + e.B[1]) / 2 + e.n[1] * -0.3;
    if (e.L < 0.8 || vBudove(ms, mt)) continue;
    const A = [e.A[0] - e.n[0] * 0.15, e.A[1] - e.n[1] * 0.15], B = [e.B[0] - e.n[0] * 0.15, e.B[1] - e.n[1] * 0.15];
    K.balustrada(G, A, B, HT, 1.0, ZELEZO, { krok: 0.3, sokl: false });
  }

  // ---------- restaurace: cihly na žulovém soklu, pískovcové nároží a cimbuří ----------
  const B0 = -4.6, B1 = 6.1, C0 = 3.6, C1 = 12.0, HS = 1.4, HE = 7.6;
  const RB = [[B0, C0], [B1, C0], [B1, C1], [B0, C1]];
  K.hranol(G, RB, D, HS, ZULA, { vicko: false });
  K.hranol(G, RB, HS, HE, CIHLA, { vicko: false });
  K.rimsa(G, RB, HS - 0.1, 0.2, 0.1, PISK2);
  for (const [s, t] of RB) for (let h = HS, i = 0; h < HE - 0.4; h += 0.55, i++) {             // nárožní kvádry (střídavě)
    const k = i % 2 ? 0.45 : 0.8, ss = s < 0 ? 1 : -1, ts = t < 6 ? 1 : -1;
    K.box(G, Math.min(s, s + ss * k), Math.max(s, s + ss * k), Math.min(t, t - ts * 0.06), Math.max(t, t - ts * 0.06), h, h + 0.48, PISK);
    K.box(G, Math.min(s, s - ss * 0.06), Math.max(s, s - ss * 0.06), Math.min(t, t + ts * k), Math.max(t, t + ts * k), h, h + 0.48, PISK);
  }
  const okBl = { sirka: 1.1, rady: [[2.9, 5.5]], oblouk: 'seg', sklo: OKENICE, ram: PISK, ramS: 0.12, pricle: '#4a2f24', sviti: 0.2 };
  K.okna(G, [B0, C1], [B0, C0], { ...okBl, pocet: 3, okraj: 1.6 });                          // západ (k terase)
  K.okna(G, [B1, C0], [B1, C1], { ...okBl, pocet: 3, okraj: 1.6 });                          // východ (hlavní průčelí)
  K.okna(G, [B1, C1], [B0, C1], { ...okBl, pocet: 3, okraj: 2.0 });                          // sever
  K.okna(G, [B0, C0], [B1, C0], { ...okBl, pozice: [1.2], pocet: 1 });                       // jih vedle věže
  for (const [A, B] of [[[B0, C1], [B0, C0]], [[B1, C0], [B1, C1]], [[B0, C0], [B1, C0]]])
    K.okna(G, A, B, { pocet: 3, okraj: 1.8, sirka: 0.6, rady: [[0.35, 0.9]], sklo: SKLO, ram: null, parapet: false, sviti: 0 });   // sklepní okénka
  // pískovcové cimbuří nad korunní římsou
  K.rimsa(G, RB, HE - 0.35, 0.35, 0.18, PISK);
  for (let i = 0; i < 4; i++) {
    const [A, B] = [RB[i], RB[(i + 1) % 4]], L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    const Q = G.sub(A[0], A[1], Math.atan2(d[1], d[0]));
    for (let u = 0.25; u < L - 0.2; u += 0.9) K.box(Q, u, u + 0.5, -0.2, 0.15, HE, HE + 0.45, PISK);
  }
  // mansarda z břidlice a plochá vyhlídková terasa se zábradlím
  const k = 1.6, HM = 10.8, Oc = RB.map(([s, t]) => [s + (s < 0 ? 0.15 : -0.15), t + (t < 6 ? 0.15 : -0.15)]);
  const Ic = RB.map(([s, t]) => [s + (s < 0 ? k : -k), t + (t < 6 ? k : -k)]), awm = [1, G.P(0, 0, HM)[1], G.P(0, 0, HE)[1], 0];
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', G, [...Oc[i], HE], [...Oc[j], HE], [...Ic[j], HM], [...Ic[i], HM], BRID, awm); }
  K.deska(G, Ic, HM, '#8e877b');
  for (let i = 0; i < 4; i++) K.balustrada(G, Ic[i], Ic[(i + 1) % 4], HM, 1.0, ZELEZO, { krok: 0.3, sokl: false });
  const sl = (HM - HE) / k;
  for (const s of [-2.4, 0.6]) K.vikyr(G, B0 + 0.7, 7.8 + (s + 0.9) * 0.9, -Math.PI / 2, 0.8, 0.9, HE + 0.7 * sl - 0.2, 0.9, MED, MED);
  for (const t of [5.4, 7.8, 10.2]) K.vikyr(G, B1 - 0.7, t, Math.PI / 2, 0.8, 0.9, HE + 0.7 * sl - 0.2, 0.9, MED, MED);
  K.box(G, -1.0, -0.2, C1 - 1.2, C1 - 0.4, HM - 0.6, HM + 1.6, CIHLA2);                        // komín
  K.box(G, -1.1, -0.1, C1 - 1.3, C1 - 0.3, HM + 1.6, HM + 1.8, PISK);

  // ---------- schodišťová věžička u východního vstupu ----------
  const V0 = 2.6, V1 = 6.2, W0 = 0.6, W1 = 4.4, HV1 = 9.6, HV2 = 13.6;
  const RV = [[V0, W0], [V1, W0], [V1, W1], [V0, W1]], vc = [(V0 + V1) / 2, (W0 + W1) / 2];
  K.hranol(G, RV, D, HS, ZULA, { vicko: false });
  K.hranol(G, RV, HS, HV1, CIHLA, { vicko: false });
  for (const [s, t] of RV) K.box(G, s - 0.32, s + 0.32, t - 0.32, t + 0.32, HS, HV1, PISK);    // pískovcová nároží
  const ch = 0.75, RO = [[V0 + ch, W0], [V1 - ch, W0], [V1, W0 + ch], [V1, W1 - ch], [V1 - ch, W1], [V0 + ch, W1], [V0, W1 - ch], [V0, W0 + ch]];
  K.hranol(G, RO, HV1, HV2, CIHLA, { vicko: false });
  for (let i = 0; i < 4; i++) {                                                             // trojúhelníkové přechody na nárožích
    const [s, t] = RV[i], a = RO[(2 * i + 7) % 8], b = RO[(2 * i) % 8];
    K.tri('X', G, [s, t, HV1], [a[0], a[1], HV1 + 1.0], [b[0], b[1], HV1 + 1.0], PISK);
    K.tri('X', G, [a[0], a[1], HV1], [s, t, HV1], [a[0], a[1], HV1 + 1.0], PISK);
    K.tri('X', G, [s, t, HV1], [b[0], b[1], HV1], [b[0], b[1], HV1 + 1.0], PISK);
  }
  K.rimsa(G, RO, HV2 - 0.3, 0.35, 0.25, PISK);
  const okV = { pocet: 1, sirka: 0.95, sklo: SKLO, ram: PISK, ramS: 0.12, oblouk: 'pul', sviti: 0.3 };
  K.okna(G, [V0, W0], [V1, W0], { ...okV, rady: [[4.0, 6.0], [10.6, 12.0]] });             // jih
  K.okna(G, [V1, W1], [V0, W1], { ...okV, rady: [[10.6, 12.0]] });
  K.okna(G, [V1, W0], [V1, W1], { ...okV, rady: [[4.6, 6.4], [10.6, 12.0]] });
  K.dvere(G, [V1, W0], [V1, W1], 1.9, 1.3, 2.9, { barva: '#4a3020', ram: PISK, ramS: 0.2 });
  K.schody(G.sub(V1 + 1.6, 1.9, Math.PI), 0, 1.5, -1.2, 1.2, tz(V1 + 1.4, 1.9) - 0.3, HS - 0.4, 3, ZULA);
  K.jehlan(G, vc[0], vc[1], 2.55, 0.12, HV2, HV2 + 5.0, 8, BRID, { rot: Math.PI / 8 });
  K.koule(G, vc[0], vc[1], HV2 + 4.95, 0.12, MED);
  K.box(G.sub(vc[0], vc[1]), -0.04, 0.04, -0.04, 0.04, HV2 + 5.2, HV2 + 6.0, ZELEZO);

  // ---------- velká válcová věž ----------
  const R = 3.0, RD = 3.6, H1 = 17.8, H2 = 18.6, H3 = 23.6, H4 = 24.4, n = 16;
  K.jehlan(G, 0, 0, R + 0.1, R + 0.1, D, HS, n, ZULA, { buf: 'X', rot: 0 });
  K.jehlan(G, 0, 0, R, R, HS, H1, n, CIHLA, { buf: 'X', rot: 0 });
  K.jehlan(G, 0, 0, R + 0.1, R + 0.1, 11.0, 11.25, n, CIHLA2, { buf: 'X', rot: 0 });           // cihlový pás
  K.jehlan(G, 0, 0, R, RD, H1, H2, n, CIHLA2, { buf: 'X', rot: 0 });                            // krakorcový přechod
  K.jehlan(G, 0, 0, RD, RD, H2, H3, n, CIHLA, { buf: 'X', rot: 0, vicko: '#8e877b' });
  const rf = (r) => r * Math.cos(Math.PI / n) + 0.03;
  const naValci = (r, a, h0, h1, w, o = {}) => {
    const Q = G.sub(Math.cos(a) * rf(r), Math.sin(a) * rf(r), a);
    K.okna(Q, [0, -1], [0, 1], { pocet: 1, sirka: w, rady: [[h0, h1]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, sviti: 0.3, ...o });
  };
  for (let i = 0; i < n; i++) {                                                               // obloučkový vlys pod cimbuřím
    const a = (i + 0.5) / n * Math.PI * 2;
    naValci(RD, a, 21.3, 21.9, 0.55, { sklo: CIHLA2, sviti: 0 });
  }
  for (let i = 0; i < 16; i++) {                                                              // cimbuří
    const a = i / 16 * Math.PI * 2, Q = G.sub(Math.cos(a) * (RD - 0.2), Math.sin(a) * (RD - 0.2), a);
    K.box(Q, -0.25, 0.28, -0.38, 0.38, H3, H4, CIHLA);
    K.box(Q, -0.25, 0.3, -0.4, 0.4, H4 - 0.12, H4, PISK);
  }
  for (const a of [-2.4, -1.6, -0.8, 2.9]) for (const [h0, h1] of [[6.2, 7.8], [12.6, 14.2]]) naValci(R, a + (h0 > 10 ? 0.4 : 0), h0, h1, 0.7);
  for (const a of [-2.75, -1.18, 0.39, 1.96]) naValci(RD, a, 19.4, 20.7, 0.8);
  // přístavek (šachta) na jižní straně věže
  const Q = G.sub(0, -R + 0.3, 0);
  K.box(Q, -1.0, 1.0, -1.5, 0, 4.0, 14.6, CIHLA);
  K.box(Q, -1.1, 1.1, -1.6, 0, 3.6, 4.0, PISK2);
  K.sedlo(Q, -1.1, 1.1, -1.7, 0.1, 14.6, 0.8, MED, { osa: 's', presah: 0.1, stit: CIHLA });
  K.okna(Q, [1.0, -1.5], [-1.0, -1.5], { pocet: 1, sirka: 0.5, rady: [[7.0, 8.6], [10.6, 12.2]], sklo: SKLO, ram: PISK, ramS: 0.08, parapet: false });
  // balkon na krakorcích (k severovýchodu, nad restaurací)
  {
    const a = 0.6, B = G.sub(Math.cos(a) * R, Math.sin(a) * R, a);
    K.box(B, -0.2, 1.4, -1.5, 1.5, 16.0, 16.25, PISK);
    for (const t of [-1.1, 0, 1.1]) K.box(B, -0.1, 0.9, t - 0.15, t + 0.15, 15.1, 16.0, PISK2);
    for (const [A2, B2] of [[[1.35, -1.45], [1.35, 1.45]], [[0, -1.45], [1.35, -1.45]], [[1.35, 1.45], [0, 1.45]]]) K.balustrada(B, A2, B2, 16.25, 1.0, ZELEZO, { krok: 0.3, sokl: false });
    naValci(R, a, 16.25, 18.0, 0.9, { oblouk: 0, sklo: '#3a2a22' });
  }

  // ---------- horní štíhlá věžička, lucerna a jehlan ----------
  const ox = 0.4, oy = 0.9, r2 = 1.55, H5 = 30.4, H6 = 31.0, H7 = 33.6, H8 = 38.2;
  K.jehlan(G, ox, oy, r2, r2, H3, H5, 12, CIHLA, { buf: 'X', rot: 0 });
  K.jehlan(G, ox, oy, r2, r2 + 0.3, H5, H6, 12, PISK, { buf: 'X', rot: 0, vicko: true });
  for (const a of [-2.4, -0.9, 0.8, 2.6]) {
    const Q2 = G.sub(ox + Math.cos(a) * (r2 * Math.cos(Math.PI / 12) + 0.03), oy + Math.sin(a) * (r2 * Math.cos(Math.PI / 12) + 0.03), a);
    K.okna(Q2, [0, -1], [0, 1], { pocet: 1, sirka: 0.5, rady: [[26.8, 28.2]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false });
  }
  K.jehlan(G, ox, oy, r2 + 0.05, r2 + 0.05, H6, H7, 8, PISK, { buf: 'X', rot: Math.PI / 8, vicko: true });
  for (let i = 0; i < 8; i++) {                                                               // lomená okna lucerny a fiály
    const a = i / 8 * Math.PI * 2, rr = (r2 + 0.05) * Math.cos(Math.PI / 8) + 0.03;
    const Q2 = G.sub(ox + Math.cos(a) * rr, oy + Math.sin(a) * rr, a);
    K.okna(Q2, [0, -1], [0, 1], { pocet: 1, sirka: 0.45, rady: [[H6 + 0.5, H6 + 1.8]], oblouk: 'lom', sklo: '#2f3238', ram: null, parapet: false, sviti: 0.5 });
    const b = a + Math.PI / 8, rp = r2 + 0.15;
    K.jehlan(G, ox + Math.cos(b) * rp, oy + Math.sin(b) * rp, 0.16, 0.0, H7 - 0.6, H7 + 0.9, 4, PISK2, { buf: 'X' });
  }
  K.jehlan(G, ox, oy, r2 + 0.25, r2 + 0.25, H7 - 0.2, H7 + 0.1, 8, PISK2, { buf: 'X', rot: Math.PI / 8, vicko: true });
  K.jehlan(G, ox, oy, r2 + 0.05, 0.12, H7 + 0.1, H8, 8, SPICE, { rot: Math.PI / 8 });
  K.koule(G, ox, oy, H8 - 0.1, 0.14, MED);
  K.box(G.sub(ox, oy), -0.04, 0.04, -0.04, 0.04, H8 + 0.15, H8 + 1.2, ZELEZO);
  K.box(G.sub(ox, oy), -0.04, 0.04, -0.4, 0.04, H8 + 0.75, H8 + 1.05, ZELEZO);              // korouhev
}
