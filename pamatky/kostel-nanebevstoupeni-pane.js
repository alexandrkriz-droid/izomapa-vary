// Kostel Nanebevstoupení Páně, Stará Role (novorománský, žluté omítky s bílými lizénami a obloučkovými vlysy). Modelář: modelar-r.
// Hala lodi s červenou taškovou střechou, k ulici (VSV) průčelí s vestavěnou hranolovou věží: tři patra, čtyři štítky
// s hodinami, rohové fiálky a osmiboká jehlice; na ZJZ nižší presbytář s půlkruhovou apsidou, po stranách sakristie,
// na hřebeni lodi u presbytáře sanktusník. Podle fotek z Commons (01, 05, 08, 09, 10), ortofota a laseru
// (hřeben lodi ~18 m, věž max 35,7 m). Rámec K.F: s podél lodi (+s = ZJZ k apsidě), t napříč (+t = JJV, strana k mapě).
export default function (M, K) {
  const G = K.F;
  const ZL = '#d6b862', ZL2 = '#c9aa55', BI = '#ebe6da', BI2 = '#d9d3c4', SOKL = '#a39e92';
  const TASKY = '#a64b31', TASKY2 = '#9a4430', JEHLA = '#7f4b3f', SKLO = '#3a4250', ZALUZ = '#4a3a30', ZLATO = '#c9a54a', ZEL = '#3a3b3e';
  const D = K.dno, HS = 0.8;
  const TC = 1.0;                                   // osa kostela (t)
  const HE = 10.0, V = 8.0;                         // okap a výška střechy lodi (hřeben 18 m)

  // ---------- pomocné ----------
  const hmota = (s0, s1, t0, t1, h1, col = ZL) => {
    K.box(G, s0, s1, t0, t1, D, HS, SOKL);
    K.box(G, s0, s1, t0, t1, HS, h1, col);
  };
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  // lizény na zdi A -> B (vnějšek vpravo) v pozicích u
  const lizeny = (A, B, poz, h0, h1, w = 0.8) => K.pilastry(G, A, B, poz, w, 0.12, h0, h1, BI);
  // bílá římsa (pás) a obloučkový vlys pod ní na zdi A -> B
  const vlys = (A, B, h, krok = 0.75, od = 0.25, do_ = null) => {
    const L = delka(A, B), u1 = do_ ?? L - od;
    K.pilastry(G, A, B, [L / 2], L + 0.3, 0.22, h - 0.35, h, BI);
    const poz = []; for (let u = od + krok / 2; u < u1; u += krok) poz.push(u);
    K.pilastry(G, A, B, poz, 0.2, 0.1, h - 0.75, h - 0.35, BI);
  };
  // kruhové okno na zdi A -> B: střed u, výška h, poloměr r
  const kruh = (F, A, B, u, h, r) => {
    const L = delka(A, B), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const P = (x, z, k) => [A[0] + d[0] * (u + x) + n[0] * k, A[1] + d[1] * (u + x) + n[1] * k, h + z];
    for (let i = 0; i < 12; i++) {
      const a0 = i / 12 * Math.PI * 2, a1 = (i + 1) / 12 * Math.PI * 2, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      K.tri('X', F, P(0, 0, 0.05), P(c0 * r, s0 * r, 0.05), P(c1 * r, s1 * r, 0.05), SKLO, [0.4, 1, 0, 0]);
      K.quad('X', F, P(c0 * r, s0 * r, 0.08), P(c1 * r, s1 * r, 0.08), P(c1 * r * 1.25, s1 * r * 1.25, 0.08), P(c0 * r * 1.25, s0 * r * 1.25, 0.08), BI);
    }
  };
  const hOkna = (A, B, o) => K.okna(G, A, B, { sirka: 1.25, oblouk: 'pul', sklo: SKLO, ram: BI, ramS: 0.18, sviti: 0.2, ...o });
  const dOkna = (A, B, o) => K.okna(G, A, B, { sirka: 0.5, oblouk: 'pul', sklo: SKLO, ram: BI, ramS: 0.12, sviti: 0.15, rady: [[1.7, 3.1]], ...o });

  // stromy mapy uvnitř a těsně u zdí pryč
  for (const b of M.budovy) {
    const PO = K.odsad(K.ccw(b.p), 1.5);
    for (let x = M.ram.x - 25; x <= M.ram.x + 25; x += 1.5) for (let y = M.ram.y - 25; y <= M.ram.y + 25; y += 1.5)
      if (K.vPolygonu(x, y, PO)) K.stromyPryc(K.svet, x, y, 1.1);
  }

  // ---------- rozměry (podle půdorysu z dat) ----------
  const NV = { s0: -16.6, s1: 9.2, t0: -7.4, t1: 9.2 };          // loď
  const PR = { s0: -20.8, s1: -16.6, t0: TC - 7.2, t1: TC + 7.2 }; // průčelní trakt s věží (užší)
  const CH = { s0: 9.2, s1: 15.7, t0: TC - 4.8, t1: TC + 4.8 };   // presbytář, apsida za ním (r = 4.8)
  const SJ = { s0: 9.2, s1: 15.4, t0: CH.t1, t1: 9.2 };            // sakristie JJV
  const SS = { s0: 9.2, s1: 15.4, t0: -7.6, t1: CH.t0 };           // sakristie SSZ
  const VZ = { s0: -21.1, s1: -14.9, t0: TC - 3.1, t1: TC + 3.1 }; // věž
  const vs = (VZ.s0 + VZ.s1) / 2;

  // ---------- loď ----------
  hmota(NV.s0, NV.s1, NV.t0, NV.t1, HE);
  {
    const nb = 5, bw = (NV.s1 - NV.s0) / nb;
    const poz = Array.from({ length: nb + 1 }, (_, i) => i * bw);           // lizény mezi poli (u od A)
    const stred = Array.from({ length: nb }, (_, i) => (i + 0.5) * bw);
    // JJV (k mapě): A = ZJZ roh, B = VSV roh
    const A = [NV.s1, NV.t1], B = [NV.s0, NV.t1];
    lizeny(A, B, poz, HS, HE - 0.3, 1.0);
    K.pilastry(G, A, B, [(NV.s1 - NV.s0) / 2], NV.s1 - NV.s0, 0.16, 4.3, 4.7, BI);   // kordonová římsa
    hOkna(A, B, { pozice: stred, pocet: nb, rady: [[5.6, 8.0]] });
    dOkna(A, B, { pozice: stred.flatMap((u) => [u - 0.4, u + 0.4]), pocet: nb * 2 });
    vlys(A, B, HE, 0.75, 0.3);
    // SSZ (odvrácená): jednodušeji, boční předsíň uprostřed
    const A2 = [NV.s0, NV.t0], B2 = [NV.s1, NV.t0];
    lizeny(A2, B2, poz, HS, HE - 0.3, 1.0);
    K.pilastry(G, A2, B2, [(NV.s1 - NV.s0) / 2], NV.s1 - NV.s0, 0.16, 4.3, 4.7, BI);
    hOkna(A2, B2, { pozice: stred, pocet: nb, rady: [[5.6, 8.0]] });
    dOkna(A2, B2, { pozice: stred.flatMap((u) => [u - 0.4, u + 0.4]), pocet: nb * 2, vynech: [4, 5] });
    K.pilastry(G, A2, B2, [(NV.s1 - NV.s0) / 2], NV.s1 - NV.s0 + 0.3, 0.2, HE - 0.35, HE, BI);
  }
  K.sedlo(G, NV.s0, NV.s1, NV.t0, NV.t1, HE, V, TASKY, { presah: 0.45, stit: ZL });
  // ZJZ štít lodi nad presbytářem: bílé lemování a kruhové okénko
  {
    const A = [NV.s1, NV.t0], B = [NV.s1, NV.t1], L = delka(A, B);
    K.lem(G, A, B, [[-0.2, HE - 0.1], [L / 2, HE + V + 0.05], [L + 0.2, HE - 0.1]], BI, 0.22, 0.35, -0.05);
    kruh(G, A, B, (TC - NV.t0), HE + 5.6, 0.7);
    K.pilastry(G, A, B, [0.5, L - 0.5], 1.0, 0.12, HS, HE - 0.3, BI);
  }
  // boční předsíň na SSZ
  {
    const s0 = -6.0, s1 = -1.0, t0 = -9.2, t1 = NV.t0;
    hmota(s0, s1, t0, t1, 4.3);
    K.dvere(G, [s0, t0], [s1, t0], 2.5, 1.4, 2.7, { oblouk: 'pul', barva: '#4a3426', ram: BI, ramS: 0.25 });
    K.sedlo(G, s0, s1, t0, t1 + 0.5, 4.3, 2.3, TASKY2, { osa: 't', presah: 0.3, stit: ZL });
  }

  // ---------- průčelní trakt (VSV, k ulici) ----------
  hmota(PR.s0, PR.s1, PR.t0, PR.t1, HE);
  {
    const A = [PR.s0, PR.t1], B = [PR.s0, PR.t0], L = delka(A, B);          // průčelí (vnějšek −s)
    lizeny(A, B, [0.4, L - 0.4], HS, HE - 0.3, 0.9);
    K.pilastry(G, A, B, [L / 2], L, 0.16, 4.3, 4.7, BI);
    hOkna(A, B, { pozice: [2.3, L - 2.3], pocet: 2, rady: [[5.6, 8.0]] });
    dOkna(A, B, { pozice: [1.9, 2.7, L - 2.7, L - 1.9], pocet: 4 });
    const S = [PR.s1, PR.t1], T = [PR.s0, PR.t1];                              // bok traktu k JJV
    hOkna(S, T, { pocet: 1, rady: [[5.6, 8.0]] });
    dOkna(S, T, { pozice: [1.7, 2.5], pocet: 2 });
    vlys(S, T, HE, 0.75, 0.3);
    const S2 = [PR.s0, PR.t0], T2 = [PR.s1, PR.t0];
    hOkna(S2, T2, { pocet: 1, rady: [[5.6, 8.0]] });
  }
  K.sedlo(G, PR.s0, PR.s1 + 0.6, PR.t0, PR.t1, HE, 6.6, TASKY, { presah: 0.4, stit: ZL });
  K.lem(G, [PR.s0, PR.t1], [PR.s0, PR.t0], [[-0.2, HE - 0.1], [(PR.t1 - PR.t0) / 2, HE + 6.65], [PR.t1 - PR.t0 + 0.2, HE - 0.1]], BI, 0.22, 0.35, -0.05);
  // portál s předsíňkou a štítkem před věží
  {
    const s0 = PR.s0 - 1.3, s1 = VZ.s0 + 0.1, t0 = TC - 2.2, t1 = TC + 2.2;
    hmota(s0, s1, t0, t1, 5.0);
    K.dvere(G, [s0, t1], [s0, t0], 2.2, 2.0, 3.4, { oblouk: 'pul', barva: '#3b2c22', ram: BI, ramS: 0.35 });
    K.sedlo(G, s0, s1, t0, t1, 5.0, 2.0, TASKY2, { osa: 't', presah: 0.25, stit: ZL });
    K.lem(G, [s0, t1], [s0, t0], [[-0.2, 4.9], [2.2, 7.05], [4.6, 4.9]], BI, 0.2, 0.3, -0.05);
    K.schody(G, s0 - 1.2, s0, t0 - 0.3, t1 + 0.3, D, 0.15, 3, SOKL);
  }

  // ---------- věž ----------
  {
    const H1 = 10.6, H2 = 17.2, H3 = 24.0;
    const patro = (w, h0, h1) => {                                             // patro věže: zeď, rohové lizény, vlys pod římsou
      const hw = w / 2, Q = [[vs - hw, TC - hw], [vs + hw, TC - hw], [vs + hw, TC + hw], [vs - hw, TC + hw]];
      K.box(G, vs - hw, vs + hw, TC - hw, TC + hw, h0, h1, ZL);
      for (let i = 0; i < 4; i++) {
        const A = Q[i], B = Q[(i + 1) % 4];
        K.pilastry(G, A, B, [0.45, w - 0.45], 0.9, 0.1, h0, h1 - 0.3, BI);
        vlys(A, B, h1, 0.7, 0.9, w - 0.9);
      }
      K.rimsa(G, Q, h1 - 0.1, 0.35, 0.3, BI);
      return Q;
    };
    K.box(G, VZ.s0, VZ.s1, VZ.t0, VZ.t1, D, HS, SOKL);
    const Q1 = patro(6.2, HS, H1);
    kruh(G, Q1[3], Q1[0], 3.1, 7.6, 1.0);                                       // rozeta v průčelí nad portálem
    const Q2 = patro(5.9, H1, H2);
    for (let i = 0; i < 4; i++) hOkna(Q2[i], Q2[(i + 1) % 4], { pocet: 1, sirka: 0.9, rady: [[12.4, 15.2]] });
    const Q3 = patro(5.6, H2, H3);
    for (let i = 0; i < 4; i++) K.okna(G, Q3[i], Q3[(i + 1) % 4], { pocet: 2, sirka: 0.75, rozestup: 1.15, rady: [[18.6, 21.6]], oblouk: 'pul', sklo: ZALUZ, ram: BI, ramS: 0.15, parapet: false, sviti: 0 });
    // štítky s hodinami, rohové fiálky, osmiboká jehlice
    const hw = 2.7, Q4 = [[vs - hw, TC - hw], [vs + hw, TC - hw], [vs + hw, TC + hw], [vs - hw, TC + hw]];
    K.box(G, vs - hw, vs + hw, TC - hw, TC + hw, H3, H3 + 0.3, BI2);
    for (let i = 0; i < 4; i++) {
      const A = Q4[i], B = Q4[(i + 1) % 4];
      K.stit(G, A, B, H3 + 0.3, 3.4, ZL, 'troj', { tl: 0.3, od: -0.3, lem: BI });
      K.hodiny(G, A, B, hw, H3 + 1.6, 0.55, { od: 0.05, cifernik: '#f0ead8', ram: '#2c2c2c' });
    }
    K.sedlo(G, vs - hw, vs + hw, TC - hw + 0.3, TC + hw - 0.3, H3 + 0.3, 3.4, JEHLA, { presah: 0.05, stit: false });
    K.sedlo(G, vs - hw + 0.3, vs + hw - 0.3, TC - hw, TC + hw, H3 + 0.3, 3.4, JEHLA, { osa: 't', presah: 0.05, stit: false });
    for (const [ds, dt] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const s = vs + ds * (hw - 0.15), t = TC + dt * (hw - 0.15);
      K.box(G, s - 0.25, s + 0.25, t - 0.25, t + 0.25, H3, H3 + 1.3, BI);
      K.jehlan(G, s, t, 0.3, 0, H3 + 1.3, H3 + 2.1, 4, BI2, { buf: 'X' });
    }
    K.jehlan(G, vs, TC, 2.45, 0, H3 + 0.3, 36.4, 8, JEHLA, { rot: Math.PI / 8 });
    K.koule(G, vs, TC, 36.1, 0.28, '#6f8a6a');
    K.kriz(G, vs, TC, 36.6, 1.5, ZEL);
  }

  // ---------- presbytář s apsidou ----------
  const HC = 9.2, VC = 5.3;
  hmota(CH.s0, CH.s1, CH.t0, CH.t1, HC);
  const r = (CH.t1 - CH.t0) / 2, AP = [];
  for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i * Math.PI / 8; AP.push([CH.s1 + Math.cos(a) * r, TC + Math.sin(a) * r]); }
  K.hranol(G, AP, D, HS, SOKL, { vicko: false });
  K.hranol(G, AP, HS, HC, ZL, { vicko: false });
  for (let i = 0; i < 8; i++) {
    const A = AP[i], B = AP[i + 1];
    if (i % 2 === 1 || i === 0 || i === 7) K.pilastry(G, A, B, [0.05], 0.5, 0.12, HS, HC - 0.3, BI);
    if (i % 2 === 0) { hOkna(A, B, { pocet: 1, sirka: 0.9, rady: [[5.4, 7.6]], okraj: 0.3 }); dOkna(A, B, { pocet: 1, okraj: 0.3 }); }
    K.pilastry(G, A, B, [delka(A, B) / 2], delka(A, B) + 0.15, 0.2, HC - 0.35, HC, BI);
    K.pilastry(G, A, B, [delka(A, B) / 2], delka(A, B) + 0.1, 0.14, 4.3, 4.7, BI);
  }
  // boky presbytáře nad sakristiemi
  hOkna([CH.s1, CH.t1], [CH.s0, CH.t1], { pocet: 1, sirka: 1.0, rady: [[6.0, 8.0]] });
  hOkna([CH.s0, CH.t0], [CH.s1, CH.t0], { pocet: 1, sirka: 1.0, rady: [[6.0, 8.0]] });
  K.pilastry(G, [CH.s1, CH.t1], [CH.s0, CH.t1], [(CH.s1 - CH.s0) / 2], CH.s1 - CH.s0, 0.2, HC - 0.35, HC, BI);
  K.sedlo(G, CH.s0 - 0.6, CH.s1, CH.t0, CH.t1, HC, VC, TASKY, { presah: 0.4, stit: false });
  {                                                                               // apsida: půlkužel s vrcholem na ose
    const top = [CH.s1, TC, HC + VC], p = 0.4, hE = HC - p * VC / r;
    const AO = AP.map(([s, t]) => { const dx = s - CH.s1, dy = t - TC, l = Math.hypot(dx, dy) || 1; return [s + dx / l * p, t + dy / l * p, hE]; });
    const aw = [1, G.P(0, 0, HC + VC)[1], G.P(0, 0, hE)[1], 0];
    for (let i = 0; i < 8; i++) K.tri('R', G, AO[i], AO[i + 1], top, TASKY, aw);
  }
  // sakristie po stranách presbytáře (pultové střechy k presbytáři)
  for (const [S, ven] of [[SJ, 1], [SS, -1]]) {
    const HSA = 4.6;
    hmota(S.s0, S.s1, S.t0, S.t1, HSA);
    const tv = ven > 0 ? S.t1 : S.t0, tin = ven > 0 ? S.t0 : S.t1;
    const A = ven > 0 ? [S.s1, tv] : [S.s0, tv], B = ven > 0 ? [S.s0, tv] : [S.s1, tv];
    lizeny(A, B, [0.4, S.s1 - S.s0 - 0.4], HS, HSA - 0.2, 0.7);
    dOkna(A, B, { pozice: [2.0, 2.7, 3.5, 4.2], pocet: 4, rady: [[1.8, 3.3]] });
    const E = ven > 0 ? [S.s1, tin] : [S.s1, tv], F2 = ven > 0 ? [S.s1, tv] : [S.s1, tin];
    dOkna(E, F2, { pocet: 1, rady: [[1.8, 3.3]] });
    K.pilastry(G, A, B, [(S.s1 - S.s0) / 2], S.s1 - S.s0 + 0.2, 0.15, HSA - 0.3, HSA, BI);
    // pultová střecha: od vnější zdi (HSA) k presbytáři (HSA + 2.4)
    const p = 0.35, h1 = HSA + 2.4, tO = tv + ven * p, hO = HSA - p * 2.4 / Math.abs(S.t1 - S.t0);
    const q = [[S.s0 - p, tO, hO], [S.s1 + p, tO, hO], [S.s1 + p, tin, h1], [S.s0 - p, tin, h1]];
    if (ven > 0) K.quad('R', G, q[1], q[0], q[3], q[2], TASKY2); else K.quad('R', G, q[0], q[1], q[2], q[3], TASKY2);
    for (const s of [S.s0, S.s1]) K.tri('X', G, [s, tv, HSA], [s, tin, HSA], [s, tin, h1], ZL);
  }

  // ---------- sanktusník na hřebeni lodi u presbytáře ----------
  {
    const s = 6.6, h0 = HE + V - 1.2;
    K.valec(G, s, TC, 0.75, h0, HE + V + 0.9, 8, '#a35a44', { rot: Math.PI / 8 });
    K.valec(G, s, TC, 0.6, HE + V + 0.9, HE + V + 2.4, 8, BI, { rot: Math.PI / 8 });
    K.jehlan(G, s, TC, 0.85, 0, HE + V + 2.4, HE + V + 5.8, 8, '#a04a34', { rot: Math.PI / 8 });
    K.kriz(G, s, TC, HE + V + 5.8, 0.9, ZEL);
  }
}
