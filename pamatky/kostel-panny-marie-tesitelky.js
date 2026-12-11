// Kostel Panny Marie Utěšitelky (Těšitelky), Dalovice (novorománský, 1898; žluté omítky, krémové lizény a obloučkové vlysy).
// Modelář: modelar-w. Podle fotek z Commons (01, 02, 03, 08, 09) a ortofota ČÚZK. Laser DMP 1G body budovy nemá (mračno
// má kostel celý ve třídě 5 = vegetace, bez věže), výšky proto odhadem z fotek podle dveří a šířky průčelí:
// vstupní křídlo okap 4,6 m / hřeben 7,8 m, loď okap 7,0 / hřeben 13,5 m, věž hranol 13,3 m, zvonice 21,9 m, jehlan 29,6 m.
// Hmota: na SZ (k schodišti od silnice) nižší vstupní křídlo se štítem, portálem se stříškou, kruhovým oknem a sanktusníkem
// na vrcholu štítu; za ním široká loď se štítem k SZ, v SV polovině štítu hranolová věž s balkonem a otevřenou zvonicí
// (dvě patra arkád) a strmým jehlanem; na JV presbytář s polygonálním závěrem a na JZ boku nízká sakristie.
// Rámec G: s podél osy (+s = JV k presbytáři), t napříč (+t = SV, −t = JZ = strana k mapě); souřadnice natvrdo v rámu
// z jsonu přes posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const G = K.ramec(M.data.ram.x - OX, M.data.ram.y - OY, M.g, M.data.ram.a), D = K.dno;
  const ZL = '#e0c066', KR = '#ecdb9e', BI = '#efe6c8', BI2 = '#d9cfae', SOKL = '#a59d8a';
  const TASKY = '#a84f35', TASKY2 = '#9c4831', JEHLA = '#5e3e32', SKLO = '#3a4250', ZALUZ = '#3a302a', ZLATO = '#c9a54a';
  const MED = '#5f8a78', TM = '#2f2f31';
  const HS = 0.6;

  // ---------- pomocné ----------
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const hmota = (s0, s1, t0, t1, h1, col) => { K.box(G, s0, s1, t0, t1, D, HS, SOKL); K.box(G, s0, s1, t0, t1, HS, h1, col); };
  // obloučkový vlys pod římsou na zdi A -> B (bílá páska + drobné konzolky)
  const vlys = (A, B, h, krok = 0.7, od = 0.35) => {
    const L = delka(A, B);
    K.pilastry(G, A, B, [L / 2], L + 0.2, 0.2, h - 0.3, h, BI);
    const poz = []; for (let u = od + krok / 2; u < L - od; u += krok) poz.push(u);
    K.pilastry(G, A, B, poz, 0.16, 0.09, h - 0.65, h - 0.3, BI);
  };
  // vlys pod šikmou hranou štítu (zeď A -> B, štít od výšky h, výška v)
  const vlysStit = (A, B, h, v, krok = 0.75) => {
    const L = delka(A, B);
    for (let u = 0.6; u < L - 0.5; u += krok) {
      const z = h + v * (1 - Math.abs(2 * u / L - 1)) - 0.55;
      if (z < h + 0.3) continue;
      K.pilastry(G, A, B, [u], 0.16, 0.09, z - 0.35, z, BI);
    }
  };
  const lizeny = (A, B, poz, h0, h1, w = 0.7, col = KR) => K.pilastry(G, A, B, poz, w, 0.1, h0, h1, col);
  // kruhové okno se šambránou na zdi A -> B
  const kruh = (A, B, u, h, r, od = 0.05) => {
    const L = delka(A, B), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const P = (x, z, k) => [A[0] + d[0] * (u + x) + n[0] * k, A[1] + d[1] * (u + x) + n[1] * k, h + z];
    for (let i = 0; i < 12; i++) {
      const a0 = i / 12 * Math.PI * 2, a1 = (i + 1) / 12 * Math.PI * 2, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      K.tri('X', G, P(0, 0, od), P(c0 * r, s0 * r, od), P(c1 * r, s1 * r, od), SKLO, [0.35, 1, 0, 0]);
      K.quad('X', G, P(c0 * r, s0 * r, od + 0.03), P(c1 * r, s1 * r, od + 0.03), P(c1 * r * 1.35, s1 * r * 1.35, od + 0.03), P(c0 * r * 1.35, s0 * r * 1.35, od + 0.03), BI);
    }
  };
  const hOkna = (A, B, o) => K.okna(G, A, B, { sirka: 1.2, oblouk: 'pul', sklo: SKLO, ram: BI, ramS: 0.2, sviti: 0.2, ...o });

  // stromy mapy uvnitř a těsně u zdí pryč
  {
    const PO = K.odsad(K.ccw(M.budovy[0].p), 1.5);
    for (let x = M.ram.x - 22; x <= M.ram.x + 22; x += 1.5) for (let y = M.ram.y - 22; y <= M.ram.y + 22; y += 1.5)
      if (K.vPolygonu(x, y, PO)) K.stromyPryc(K.svet, x, y, 1.1);
  }

  // ---------- rozměry (půdorys z dat, rámec G) ----------
  const NV = { s0: -7.8, s1: 8.7, t0: -5.6, t1: 7.3 }, TN = (NV.t0 + NV.t1) / 2, HE = 7.0, VN = 6.5;   // loď
  const PR = { s0: -14.9, s1: -7.8, t0: -2.9, t1: 3.8 }, TP = (PR.t0 + PR.t1) / 2, HP = 4.6, VP = 3.2;   // vstupní křídlo
  const VZ = { s0: -7.8, s1: -2.4, t0: 1.1, t1: 6.5 };                                                  // věž
  const CH = { s0: 8.7, s1: 12.1, t0: -1.0, t1: 4.6 }, TC = (CH.t0 + CH.t1) / 2, HC = 6.0, VC = 3.6;    // presbytář
  const SA = { s0: 8.5, s1: 13.7, t0: -7.3, t1: -1.0 }, HSA = 4.0;                                      // sakristie

  // ---------- loď ----------
  hmota(NV.s0, NV.s1, NV.t0, NV.t1, HE, KR);
  {
    const L = NV.s1 - NV.s0;
    // JZ bok (k mapě): A = SZ roh, B = JV roh; boční vchod u SZ rohu, tři vysoká okna
    const A = [NV.s0, NV.t0], B = [NV.s1, NV.t0];
    lizeny(A, B, [0.35, L - 0.35], HS, HE - 0.6, 0.7);
    K.dvere(G, A, B, 2.3, 1.3, 2.4, { oblouk: 'pul', barva: '#4a3426', ram: BI, ramS: 0.25 });
    kruh(A, B, 2.3, 4.4, 0.45);
    hOkna(A, B, { pozice: [6.6, 10.2, 13.8], pocet: 3, rady: [[2.2, 5.0]], sirka: 1.25 });
    K.okna(G, A, B, { pozice: [5.6, 7.6, 9.2, 11.2, 12.8, 14.8], pocet: 6, rady: [[2.6, 4.6]], sirka: 0.35, sklo: SKLO, ram: BI, ramS: 0.1, parapet: false, sviti: 0.1 });
    vlys(A, B, HE);
    // SV bok (odvrácený)
    const A2 = [NV.s1, NV.t1], B2 = [NV.s0, NV.t1];
    lizeny(A2, B2, [0.35, L - 0.35], HS, HE - 0.6, 0.7);
    hOkna(A2, B2, { pozice: [2.7, 6.3, 9.9, 13.5], pocet: 4, rady: [[2.2, 5.0]] });
    vlys(A2, B2, HE);
  }
  K.sedlo(G, NV.s0, NV.s1, NV.t0, NV.t1, HE, VN, TASKY, { presah: 0.4, stit: KR });
  // SZ štít lodi (JZ polovina vedle věže): kruhová okna a vlys pod hranou
  {
    const A = [NV.s0, NV.t1], B = [NV.s0, NV.t0], L = delka(A, B);
    K.lem(G, A, B, [[-0.2, HE - 0.1], [L / 2, HE + VN + 0.05], [L + 0.2, HE - 0.1]], BI, 0.2, 0.3, -0.05);
    vlysStit(A, B, HE, VN);
    vlys(A, B, HE, 0.7, 0.35);
    kruh(A, B, L - 1.9, 5.0, 0.55);
    kruh(A, B, L - 1.9, 2.4, 0.45);
    lizeny(A, B, [L - 0.35], HS, HE - 0.6, 0.7);
  }
  // JV štít lodi nad presbytářem
  {
    const A = [NV.s1, NV.t0], B = [NV.s1, NV.t1], L = delka(A, B);
    K.lem(G, A, B, [[-0.2, HE - 0.1], [L / 2, HE + VN + 0.05], [L + 0.2, HE - 0.1]], BI, 0.2, 0.3, -0.05);
    vlysStit(A, B, HE, VN);
    kruh(A, B, L / 2, HE + 2.8, 0.6);
  }

  // ---------- vstupní křídlo (SZ) ----------
  hmota(PR.s0, PR.s1, PR.t0, PR.t1, HP, ZL);
  {
    const A = [PR.s0, PR.t1], B = [PR.s0, PR.t0], L = delka(A, B), uc = PR.t1 - TP;   // průčelí (vnějšek −s)
    lizeny(A, B, [0.3, L - 0.3], HS, HP - 0.5, 0.6, BI2);
    K.dvere(G, A, B, uc, 1.4, 2.3, { oblouk: 'pul', barva: '#3f2e24', ram: BI, ramS: 0.3 });
    // betonová stříška nad portálem na dvou konzolách
    const Fd = G.sub(PR.s0, TP, 0);
    K.box(Fd, -1.0, 0, -1.25, 1.25, 2.75, 3.0, BI);
    K.box(Fd, -0.9, 0, -1.25, -0.95, 2.35, 2.75, BI2); K.box(Fd, -0.9, 0, 0.95, 1.25, 2.35, 2.75, BI2);
    kruh(A, B, uc, 3.75, 0.42);
    vlys(A, B, HP, 0.6, 0.3);
    K.lem(G, A, B, [[-0.2, HP - 0.1], [L / 2, HP + VP + 0.05], [L + 0.2, HP - 0.1]], BI, 0.2, 0.3, -0.05);
    vlysStit(A, B, HP, VP, 0.6);
    // JZ bok křídla
    const S = [PR.s0, PR.t0], T = [PR.s1, PR.t0];
    lizeny(S, T, [0.3, PR.s1 - PR.s0 - 0.3], HS, HP - 0.5, 0.6, BI2);
    hOkna(S, T, { pocet: 1, sirka: 1.0, rady: [[1.4, 3.3]] });
    vlys(S, T, HP, 0.6, 0.3);
    const S2 = [PR.s1, PR.t1], T2 = [PR.s0, PR.t1];
    hOkna(S2, T2, { pocet: 1, sirka: 1.0, rady: [[1.4, 3.3]] });
    vlys(S2, T2, HP, 0.6, 0.3);
  }
  K.sedlo(G, PR.s0, PR.s1 + 0.5, PR.t0, PR.t1, HP, VP, TASKY, { presah: 0.35, stit: ZL });
  // sanktusník na vrcholu štítu: podstavec z průčelní zdi, zvonička, měděná stříška, křížek
  {
    const s = PR.s0 + 0.55, h0 = HP + VP - 0.6;
    K.box(G, s - 0.65, s + 0.65, TP - 0.65, TP + 0.65, h0, 9.0, ZL);
    K.box(G, s - 0.75, s + 0.75, TP - 0.75, TP + 0.75, 8.85, 9.05, BI);
    K.box(G, s - 0.55, s + 0.55, TP - 0.55, TP + 0.55, 9.05, 10.4, TM);
    for (const [ds, dt] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) K.box(G, s + ds * 0.5 - 0.09, s + ds * 0.5 + 0.09, TP + dt * 0.5 - 0.09, TP + dt * 0.5 + 0.09, 9.05, 10.4, '#3c3c3e');
    K.box(G, s - 0.68, s + 0.68, TP - 0.68, TP + 0.68, 10.4, 10.6, TM);
    K.rotace(G, s, TP, 10.6, [[0.95, 0], [0.7, 0.4], [0.45, 0.9], [0.12, 1.9], [0.03, 2.1]], 4, MED, { rot: Math.PI / 4, buf: 'X' });
    K.koule(G, s, TP, 12.65, 0.12, ZLATO);
    K.kriz(G, s, TP, 12.85, 0.8, ZLATO);
  }

  // ---------- věž ----------
  {
    const vs = (VZ.s0 + VZ.s1) / 2, vt = (VZ.t0 + VZ.t1) / 2, H1 = 13.3, H2 = 21.6;
    const ctv = (hw) => [[vs - hw, vt - hw], [vs + hw, vt - hw], [vs + hw, vt + hw], [vs - hw, vt + hw]];
    // hranol
    const w1 = VZ.s1 - VZ.s0, Q1 = ctv(w1 / 2);
    K.box(G, VZ.s0, VZ.s1, VZ.t0, VZ.t1, D, HS, SOKL);
    K.box(G, VZ.s0, VZ.s1, VZ.t0, VZ.t1, HS, H1, ZL);
    for (let i = 0; i < 4; i++) {
      const A = Q1[i], B = Q1[(i + 1) % 4];
      lizeny(A, B, [0.35, 1.75, w1 - 1.75, w1 - 0.35], HS, H1 - 0.9, 0.55, BI2);
      K.okna(G, A, B, { pozice: [w1 / 2 - 0.55, w1 / 2 + 0.55], pocet: 2, sirka: 0.38, rady: [[9.6, 11.4]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, sviti: 0 });
      vlys(A, B, H1 - 0.3, 0.55, 0.3);
    }
    // balkon s ochozem
    K.box(G, VZ.s0 - 0.45, VZ.s1 + 0.45, VZ.t0 - 0.45, VZ.t1 + 0.45, H1 - 0.3, H1, BI);
    const Qb = ctv(w1 / 2 + 0.35);
    for (let i = 0; i < 4; i++) K.balustrada(G, Qb[i], Qb[(i + 1) % 4], H1, 1.0, TM, { krok: 0.5, sokl: false });
    // otevřená zvonice: rohové a mezilehlé pilíře, dvě patra arkád
    const w2 = 4.6, hw2 = w2 / 2, Q2 = ctv(hw2);
    K.box(G, vs - hw2 + 0.3, vs + hw2 - 0.3, vt - hw2 + 0.3, vt + hw2 - 0.3, H1, H2, '#4a3e33');   // vnitřek (stín)
    for (let i = 0; i < 4; i++) {
      const A = Q2[i], B = Q2[(i + 1) % 4];
      K.pilastry(G, A, B, [0.3, w2 / 3, 2 * w2 / 3, w2 - 0.3], 0.6, 0.32, H1, H2, ZL);
      K.okna(G, A, B, { pozice: [w2 / 6 + 0.12, w2 / 2, 5 * w2 / 6 - 0.12], pocet: 3, sirka: 0.95, rady: [[H1 + 0.6, H1 + 3.4], [H1 + 4.4, H1 + 7.2]], oblouk: 'pul', sklo: ZALUZ, ram: null, parapet: false, sviti: 0, od: 0.05 });
      K.pilastry(G, A, B, [w2 / 2], w2, 0.34, H1 + 3.7, H1 + 4.0, ZL);           // pás mezi patry
      K.balustrada(G, A, B, H1 + 4.0, 0.8, TM, { krok: 0.45, sokl: false });
    }
    K.box(G, vs - hw2 - 0.25, vs + hw2 + 0.25, vt - hw2 - 0.25, vt + hw2 + 0.25, H2 - 0.45, H2, BI);
    K.box(G, vs - hw2 - 0.4, vs + hw2 + 0.4, vt - hw2 - 0.4, vt + hw2 + 0.4, H2, H2 + 0.25, BI2);
    // strmý jehlan s vikýřky
    const HJ = H2 + 0.25, VJ = 7.4;
    K.jehlan(G, vs, vt, (hw2 + 0.35) * Math.SQRT2, 0, HJ, HJ + VJ, 4, JEHLA);
    for (let i = 0; i < 4; i++) {
      const ang = i * Math.PI / 2, k = hw2 - 0.55;
      const Fv = G.sub(vs + Math.cos(ang) * k, vt + Math.sin(ang) * k, ang - Math.PI / 2);
      K.box(Fv, -0.35, 0.35, -0.2, 0.45, HJ + 1.0, HJ + 1.9, JEHLA);
      K.okna(Fv, [0.35, 0.45], [-0.35, 0.45], { pocet: 1, sirka: 0.3, rady: [[HJ + 1.15, HJ + 1.6]], oblouk: 'pul', sklo: TM, ram: null, parapet: false, sviti: 0 });
      K.sedlo(Fv, -0.35, 0.35, -0.6, 0.5, HJ + 1.9, 0.45, JEHLA, { osa: 't', presah: 0.08, stit: JEHLA, tasky: false });
    }
    K.koule(G, vs, vt, HJ + VJ - 0.2, 0.18, ZLATO);
    K.kriz(G, vs, vt, HJ + VJ + 0.1, 1.4, ZLATO);
  }

  // ---------- presbytář s polygonálním závěrem ----------
  hmota(CH.s0, CH.s1, CH.t0, CH.t1, HC, KR);
  const r = (CH.t1 - CH.t0) / 2, AP = [];
  for (let i = 0; i <= 4; i++) { const a = -Math.PI / 2 + i * Math.PI / 4; AP.push([CH.s1 + Math.cos(a) * r, TC + Math.sin(a) * r]); }
  K.hranol(G, AP, D, HS, SOKL, { vicko: false });
  K.hranol(G, AP, HS, HC, KR, { vicko: false });
  for (let i = 0; i < 4; i++) {
    const A = AP[i], B = AP[i + 1];
    K.pilastry(G, A, B, [0.05], 0.45, 0.1, HS, HC - 0.5, BI2);
    if (i === 1 || i === 2) hOkna(A, B, { pocet: 1, sirka: 0.8, rady: [[2.4, 4.6]], okraj: 0.3 });
    vlys(A, B, HC, 0.6, 0.15);
  }
  hOkna([CH.s0, CH.t1], [CH.s1, CH.t1], { pocet: 1, sirka: 0.9, rady: [[2.4, 4.6]] });
  vlys([CH.s1, CH.t1], [CH.s0, CH.t1], HC, 0.6, 0.2);
  K.sedlo(G, CH.s0 - 0.6, CH.s1, CH.t0, CH.t1, HC, VC, TASKY, { presah: 0.35, stit: false });
  {                                                                     // střecha závěru: půlkužel s vrcholem na ose
    const top = [CH.s1, TC, HC + VC], p = 0.35, hE = HC - p * VC / r;
    const AO = AP.map(([s, t]) => { const dx = s - CH.s1, dy = t - TC, l = Math.hypot(dx, dy) || 1; return [s + dx / l * p, t + dy / l * p, hE]; });
    const aw = [1, G.P(0, 0, HC + VC)[1], G.P(0, 0, hE)[1], 0];
    for (let i = 0; i < 4; i++) K.tri('R', G, AO[i], AO[i + 1], top, TASKY, aw);
  }

  // ---------- sakristie na JZ boku presbytáře ----------
  hmota(SA.s0, SA.s1, SA.t0, SA.t1, HSA, KR);
  {
    const A = [SA.s0, SA.t0], B = [SA.s1, SA.t0], L = delka(A, B);
    lizeny(A, B, [0.3, L - 0.3], HS, HSA - 0.4, 0.55, BI2);
    K.okna(G, A, B, { pozice: [1.6, 3.6], pocet: 2, sirka: 0.9, rady: [[1.5, 3.0]], sklo: SKLO, ram: BI, ramS: 0.14, sviti: 0.2 });
    vlys(A, B, HSA, 0.6, 0.25);
    const E = [SA.s1, SA.t0], F2 = [SA.s1, SA.t1];
    K.okna(G, E, F2, { pocet: 2, sirka: 0.8, rady: [[1.5, 3.0]], sklo: SKLO, ram: BI, ramS: 0.14, sviti: 0.2 });
    vlys(E, F2, HSA, 0.6, 0.25);
    const E2 = [SA.s0, SA.t1], F3 = [SA.s0, SA.t0];
    K.dvere(G, E2, F3, 2.0, 1.0, 2.2, { barva: '#4a3426', ram: BI, ramS: 0.15 });
  }
  K.valba(G, SA.s0, SA.s1, SA.t0, SA.t1 + 0.4, HSA, 2.2, TASKY2, { presah: 0.35 });
}
