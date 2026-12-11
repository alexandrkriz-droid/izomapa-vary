// Nový zámek Dalovice, Hlavní 114 (historizující zámek, světle žluté omítky, bílé římsy a šambrány, břidlicové střechy).
// Modelář: modelar-w. Podle fotek z Commons (02, 03 zahradní průčelí k V, 01, 05 jižní a západní strana, 04 dlouhá
// fasáda), ortofota ČÚZK a laseru DMP 1G (střechy medián 14,6 m, p90 16,5, max 17,2 m nad terénem).
// Hmota: dvoupatrový obdélný blok s nízkou valbou, hlavní římsa ~12 m; na V zahradním průčelí tříosý rizalit s pilastry
// a trojúhelným štítem, po stranách dva vikýře se štítky, na rozích dvě válcové věže s atikovým bubnem a břidlicovou
// helmicí s vikýřky; na JZ rohu vystupující pavilon s balkonem, na SZ nižší pavilon, podél západní strany severní části
// přízemní veranda s terasou a na jihu před vstupem nízká terasa se schody. Odvrácené strany dopočítány ve stylu V a J.
// Rámec G: s podél delší osy (+s = SSZ, −s = JJV), t napříč (+t = ZJZ, −t = VSV zahrada); souřadnice natvrdo v rámu
// z jsonu přes posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const G = K.ramec(M.data.ram.x - OX, M.data.ram.y - OY, M.g, M.data.ram.a), D = K.dno;
  const ZED = '#ecdcab', BI = '#f1ece0', BI2 = '#dcd5c4', SOKL = '#b9b2a2', BRID = '#5a5f67', BRID2 = '#4d5259';
  const SKLO = '#3b4655', DVERE = '#5a4632', KOV = '#3a3b3e', KAMEN = '#c4bcaa';
  const HS = 1.0, HK = 5.3, H = 12.0, VR = 5.0;          // sokl, kordon mezi patry, hlavní římsa, výška valby
  const R1 = [[1.9, 4.3]], R2 = [[6.5, 9.2]];             // okna přízemí a patra

  // ---------- pomocné ----------
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const blok = (P, h1) => {                                // sokl, zdi, kordon, hlavní římsa
    K.hranol(G, P, D, HS, SOKL, { vicko: false });
    K.hranol(G, P, HS, h1, ZED, { vicko: false });
    K.rimsa(G, P, HS - 0.1, 0.15, 0.08, BI2);
    K.rimsa(G, P, HK, 0.3, 0.14, BI);
    K.rimsa(G, P, h1 - 0.7, 0.7, 0.45, BI);
    K.rimsa(G, P, h1 - 1.2, 0.18, 0.08, BI);               // vlys pod římsou
    const Q = K.ccw(P);                                    // nárožní lizény
    for (let i = 0; i < Q.length; i++) { const A = Q[i], B = Q[(i + 1) % Q.length], L = delka(A, B); K.pilastry(G, A, B, [0.3, L - 0.3], 0.6, 0.08, HS, h1 - 1.2, BI2); }
  };
  const obd = (s0, s1, t0, t1) => [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
  // okna se šambránou a nadokenní římsou (patro), nebo s rovným rámem (přízemí)
  const okna = (A, B, o = {}) => {
    const sir = o.sirka ?? 1.15;
    for (const [rady, nad] of [[R1, o.nadP ?? false], [R2, true]]) {
      if (o.jen === 1 && rady === R1) continue;
      if (o.jen === 2 && rady === R2) continue;
      K.okna(G, A, B, { sirka: sir, rady, sklo: SKLO, ram: BI, ramS: 0.17, pricle: o.pricle ?? true, sviti: 0.3, ...o.ok });
      if (nad) {                                           // nadokenní římsa
        const L = delka(A, B), n = o.ok?.pocet, poz = o.ok?.pozice;
        const P = poz || (() => { const k = n ?? 1, sp = k > 1 ? (L - 2 * (o.ok?.okraj ?? 1) - sir) / (k - 1) : 0, u0 = k > 1 ? (L - sp * (k - 1)) / 2 : L / 2; return Array.from({ length: k }, (_, i) => u0 + i * sp); })();
        const vyn = o.ok?.vynech || [];
        K.pilastry(G, A, B, P.filter((_, i) => !vyn.includes(i)), sir + 0.6, 0.18, rady[0][1] + 0.2, rady[0][1] + 0.45, BI);
      }
    }
  };
  // válcová věž: střed (s, t), poloměr r, okna směrem phis (úhel v rámci G, 0 = +s)
  const vez = (s, t, r, phis) => {
    K.valec(G, s, t, r + 0.05, D, HS, 16, SOKL, { vicko: false });
    K.valec(G, s, t, r, HS, H, 16, ZED, { vicko: false });
    const prsten = (h, v, p, col) => K.valec(G, s, t, r + p, h, h + v, 16, col, { vicko: false });
    prsten(HS - 0.1, 0.15, 0.08, BI2); prsten(HK, 0.3, 0.14, BI); prsten(H - 1.2, 0.18, 0.08, BI);
    K.rotace(G, s, t, H - 0.7, [[r + 0.05, 0], [r + 0.45, 0.45], [r + 0.5, 0.7], [r - 0.3, 0.7]], 16, BI, { buf: 'X' });
    for (const ph of phis) {
      const Fw = G.sub(s, t, ph);
      for (const [h0, h1] of [R1[0], R2[0]]) K.okna(Fw, [r + 0.02, -0.6], [r + 0.02, 0.6], { pocet: 1, sirka: 0.95, rady: [[h0, h1]], sklo: SKLO, ram: BI, ramS: 0.15, pricle: true, od: 0.08, sviti: 0.3 });
    }
    // atikový buben s lizénami a helmice s vikýřky
    const rb = r - 0.35, h2 = H + 2.6;
    K.valec(G, s, t, rb, H, h2, 16, ZED, { vicko: false });
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; K.box(G.sub(s + Math.cos(a) * rb, t + Math.sin(a) * rb, a), -0.05, 0.12, -0.22, 0.22, H, h2, BI); }
    K.valec(G, s, t, rb + 0.2, h2 - 0.35, h2, 16, BI, { vicko: false });
    K.rotace(G, s, t, h2, [[rb + 0.25, 0], [rb + 0.05, 0.9], [rb * 0.78, 1.9], [rb * 0.45, 2.7], [0.15, 3.15], [0.02, 3.2]], 12, BRID, { rot: 0 });
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + i * Math.PI / 2, Fv = G.sub(s + Math.cos(a) * (rb - 0.3), t + Math.sin(a) * (rb - 0.3), a);
      K.box(Fv, -0.1, 0.35, -0.3, 0.3, h2 + 0.9, h2 + 1.5, BRID2);
      K.okna(Fv, [0.36, -0.3], [0.36, 0.3], { pocet: 1, sirka: 0.3, rady: [[h2 + 1.0, h2 + 1.35]], oblouk: 'pul', sklo: KOV, ram: null, parapet: false, sviti: 0 });
      K.jehlan(Fv, 0.12, 0, 0.42, 0, h2 + 1.5, h2 + 1.95, 4, BRID2);
    }
    K.box(G.sub(s, t), -0.04, 0.04, -0.04, 0.04, h2 + 3.1, h2 + 5.0, KOV);
  };

  // stromy mapy uvnitř a těsně u zdí pryč
  {
    const PO = K.odsad(K.ccw(M.budovy[0].p), 1.5);
    for (let x = M.ram.x - 26; x <= M.ram.x + 26; x += 1.5) for (let y = M.ram.y - 26; y <= M.ram.y + 26; y += 1.5)
      if (K.vPolygonu(x, y, PO)) K.stromyPryc(K.svet, x, y, 1.1);
  }

  // ---------- rozměry (půdorys z dat, rámec G) ----------
  const HL = { s0: -13.6, s1: 16.1, t0: -7.4, t1: 9.8 };          // hlavní blok
  const RZ = { s0: -4.9, s1: 6.3, t0: -9.7 };                     // zahradní rizalit
  const JZ = { s0: -18.4, s1: HL.s0, t0: 6.4, t1: 12.0 };          // JZ pavilon
  const SZ = { s0: HL.s1, s1: 20.6, t0: 7.6, t1: 12.4 };           // SZ pavilon
  const VE = { s0: 5.3, s1: HL.s1, t0: HL.t1, t1: 12.4 };          // veranda
  const TE = { s0: -20.6, s1: HL.s0, t0: -3.3, t1: 3.4 };          // terasa před vstupem

  // ---------- hlavní blok ----------
  blok(obd(HL.s0, HL.s1, HL.t0, HL.t1), H);
  {
    // V zahradní průčelí: boční pole se sdruženým oknem (rizalit zvlášť)
    for (const [a, b] of [[HL.s0 + 1.1, RZ.s0], [RZ.s1, HL.s1 - 3.1]]) {
      const A = [a, HL.t0], B = [b, HL.t0];
      okna(A, B, { nadP: true, ok: { pozice: [delka(A, B) / 2 - 0.7, delka(A, B) / 2 + 0.7], pocet: 2 }, sirka: 1.15 });
    }
    // J průčelí (k mapě): čtyři osy, vstup ve třetí
    const A = [HL.s0, HL.t1], B = [HL.s0, HL.t0], L = delka(A, B);
    const poz = [L - 4.0, L - 7.0, L - 10.0, L - 13.0].filter((u) => u > 0.8);
    okna(A, B, { ok: { pozice: poz, pocet: poz.length }, jen: 2 });
    okna(A, B, { ok: { pozice: poz, pocet: poz.length, vynech: [2] }, jen: 1 });
    K.dvere(G, A, B, poz[2], 1.6, 3.6, { oblouk: 'seg', barva: DVERE, ram: BI, ramS: 0.3, h0: HS });
    K.pilastry(G, A, B, [poz[2]], 2.6, 0.2, 4.2, 4.6, BI);
    // Z strana (k mapě): jižní část pět os, severní část nad verandou tři osy v patře
    const Z1 = [VE.s0, HL.t1], Z2 = [HL.s0, HL.t1];
    okna(Z1, Z2, { ok: { pocet: 5, okraj: 1.6 } });
    const Z3 = [HL.s1, HL.t1], Z4 = [VE.s0, HL.t1];
    okna(Z3, Z4, { ok: { pocet: 3, okraj: 1.6 }, jen: 2 });
    // S strana (odvrácená)
    const S1 = [HL.s1, HL.t0 + 3.0], S2 = [HL.s1, SZ.t0];
    okna(S1, S2, { ok: { pocet: 3, okraj: 1.4 } });
  }
  K.valba(G, HL.s0, HL.s1, HL.t0, HL.t1, H, VR, BRID, { presah: 0.5 });
  // vikýře se štítky: dva na zahradní straně, dva na západní
  const vikyr = (s, t, a) => {
    const Fv = G.sub(s, t, a), w = 3.2;
    K.box(Fv, -w / 2, w / 2, -1.6, 0.2, H - 0.3, H + 2.6, ZED);
    K.okna(Fv, [w / 2, 0.2], [-w / 2, 0.2], { pozice: [w / 2 - 0.55, w / 2 + 0.55], pocet: 2, sirka: 0.8, rady: [[H + 0.6, H + 2.0]], sklo: SKLO, ram: BI, ramS: 0.12, pricle: true, parapet: false, sviti: 0.25 });
    K.stit(Fv, [w / 2 + 0.1, 0.2], [-w / 2 - 0.1, 0.2], H + 2.6, 1.6, ZED, 'troj', { tl: 0.25, od: -0.2, lem: BI });
    K.sedlo(Fv, -w / 2, w / 2, -3.2, 0.25, H + 2.6, 1.6, BRID2, { osa: 't', presah: 0.25, stit: ZED });
  };
  for (const s of [(HL.s0 + RZ.s0) / 2 + 0.5, (RZ.s1 + HL.s1) / 2 - 1.0]) vikyr(s, HL.t0 + 0.4, Math.PI);   // čelo k −t
  for (const s of [-8.0, 1.5]) vikyr(s, HL.t1 - 0.4, 0);                                                    // čelo k +t

  // ---------- zahradní rizalit se štítem ----------
  {
    const P = obd(RZ.s0, RZ.s1, RZ.t0, HL.t0 + 0.2);
    blok(P, H);
    const A = [RZ.s0, RZ.t0], B = [RZ.s1, RZ.t0], L = delka(A, B);
    const poz = [L / 2 - 2.6, L / 2, L / 2 + 2.6];
    K.pilastry(G, A, B, [0.45, L / 2 - 1.3, L / 2 + 1.3, L - 0.45], 0.7, 0.2, HS, H - 1.2, BI);
    okna(A, B, { ok: { pozice: poz, pocet: 3 }, sirka: 1.1 });
    K.stit(G, A, B, H, 3.4, ZED, 'troj', { tl: 0.4, od: -0.3, lem: BI });
    K.sedlo(G, RZ.s0, RZ.s1, RZ.t0, HL.t0 + 2.5, H, 3.4, BRID, { osa: 't', presah: 0.4, stit: ZED });
    for (const S of [[RZ.s1, RZ.t0, RZ.s1, HL.t0], [RZ.s0, HL.t0, RZ.s0, RZ.t0]]) {
      K.okna(G, [S[0], S[1]], [S[2], S[3]], { pocet: 1, sirka: 0.9, rady: [...R1, ...R2], sklo: SKLO, ram: BI, ramS: 0.15, sviti: 0.3, okraj: 0.6 });
    }
  }

  // ---------- nárožní věže ----------
  vez(-15.3, -9.0, 3.0, [Math.PI, -3 * Math.PI / 4, -Math.PI / 2]);
  vez(16.6, -8.8, 3.0, [0, -Math.PI / 4, -Math.PI / 2]);

  // ---------- JZ pavilon s balkonem ----------
  {
    const P = obd(JZ.s0, JZ.s1 + 0.3, JZ.t0, JZ.t1);
    blok(P, H);
    const A = [JZ.s0, JZ.t1], B = [JZ.s0, JZ.t0], L = delka(A, B);        // čelo k J
    okna(A, B, { ok: { pocet: 1 }, nadP: true });
    K.box(G, JZ.s0 - 1.2, JZ.s0, JZ.t0 + 0.3, JZ.t1 - 0.3, HK - 0.05, HK + 0.3, BI);
    K.balustrada(G, [JZ.s0 - 1.1, JZ.t0 + 0.4], [JZ.s0 - 1.1, JZ.t1 - 0.4], HK + 0.3, 0.9, BI, { krok: 0.3 });
    for (const t of [JZ.t0 + 0.4, JZ.t1 - 0.4]) K.balustrada(G, [JZ.s0 - 1.1, t], [JZ.s0, t], HK + 0.3, 0.9, BI, { krok: 0.3 });
    K.dvere(G, A, B, L / 2, 1.2, 2.9, { barva: SKLO, ram: BI, ramS: 0.17, h0: HK + 0.35 });
    const C = [JZ.s0, JZ.t1], E = [JZ.s1, JZ.t1];                          // bok k Z
    okna(E, C, { ok: { pocet: 1 } });
    okna([JZ.s0, JZ.t0], [JZ.s1, JZ.t0], { ok: { pocet: 1 } });
    K.valba(G, JZ.s0, JZ.s1 + 1.5, JZ.t0, JZ.t1, H, 3.4, BRID, { presah: 0.5 });
  }

  // ---------- SZ pavilon ----------
  {
    const P = obd(SZ.s0 - 0.3, SZ.s1, SZ.t0, SZ.t1);
    blok(P, H);
    okna([SZ.s1, SZ.t1], [SZ.s0, SZ.t1], { ok: { pocet: 1 } });
    okna([SZ.s1, SZ.t0], [SZ.s1, SZ.t1], { ok: { pocet: 1 } });
    K.valba(G, SZ.s0 - 1.5, SZ.s1, SZ.t0, SZ.t1, H, 3.2, BRID, { presah: 0.5 });
  }

  // ---------- přízemní veranda s terasou (Z) ----------
  {
    const P = obd(VE.s0, VE.s1, VE.t0 - 0.2, VE.t1);
    K.hranol(G, P, D, HS, SOKL, { vicko: false });
    K.hranol(G, P, HS, HK, ZED, { vicko: false });
    K.deska(G, P, HK, '#9c7b66');
    K.rimsa(G, P, HK - 0.5, 0.5, 0.25, BI);
    const A = [VE.s1, VE.t1], B = [VE.s0, VE.t1], L = delka(A, B);
    K.pilastry(G, A, B, [0.3, L / 4, L / 2, 3 * L / 4, L - 0.3], 0.5, 0.15, HS, HK - 0.5, BI);
    K.okna(G, A, B, { pozice: [L / 8, 3 * L / 8, 5 * L / 8, 7 * L / 8], pocet: 4, sirka: 1.4, rady: [[1.6, 4.2]], oblouk: 'seg', sklo: SKLO, ram: BI, ramS: 0.12, pricle: true, sviti: 0.3 });
    K.balustrada(G, [VE.s1, VE.t1 - 0.15], [VE.s0, VE.t1 - 0.15], HK, 1.0, BI, { krok: 0.32 });
  }

  // ---------- nízká terasa se schody před jižním vstupem ----------
  {
    const HT = 0.9;
    K.box(G, TE.s0, TE.s1, TE.t0, TE.t1, D, HT, KAMEN);
    K.balustrada(G, [TE.s0 + 0.15, TE.t1 - 0.15], [TE.s1, TE.t1 - 0.15], HT, 0.85, BI, { krok: 0.35 });
    K.balustrada(G, [TE.s1, TE.t0 + 0.15], [TE.s0 + 0.15, TE.t0 + 0.15], HT, 0.85, BI, { krok: 0.35 });
    K.balustrada(G, [TE.s0 + 0.15, TE.t0 + 0.15], [TE.s0 + 0.15, -1.2], HT, 0.85, BI, { krok: 0.35 });
    K.balustrada(G, [TE.s0 + 0.15, 1.2], [TE.s0 + 0.15, TE.t1 - 0.15], HT, 0.85, BI, { krok: 0.35 });
    for (let i = 0; i < 4; i++) K.box(G, TE.s0 - 1.2 + i * 0.3, TE.s0, -1.2, 1.2, D, HT * (i + 1) / 4, KAMEN);
  }
}
