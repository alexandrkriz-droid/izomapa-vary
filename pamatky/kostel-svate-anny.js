// Kostel sv. Anny, Sedlec (barokní, K. I. Dientzenhofer): bílé omítky s červenými rámovými poli (zrcadly), oranžové tašky.
// Loď s valbou na obou koncích a sanktusníkem nad západní valbou, u západního konce boční rizality s malými valbami;
// na východě širší trakt s vlastní valbou (hřeben S–J) a do průčelí vestavěná věž s hodinami, cibulí a lucernou,
// po stranách věže konkávní štítky. Podle fotek z Commons (01, 03, 05, 07, 08, 09), ortofota a laseru (hřeben ~25 m,
// sanktusník ~30 m, věž max 35,9 m). Rámec K.F: s podél lodi (+s = východ k věži), t napříč (+t = sever).
export default function (M, K) {
  const G = K.F, D = K.dno, HS = 0.9;
  const BI = '#e6e1d6', BI2 = '#d6d0c3', CV = '#c4553f', CV2 = '#b44c39', SOKL = '#8f8a80';
  const TASKY = '#b25a36', TASKY2 = '#a85234', CIB = '#3b3d42', SKLO = '#39424f', DVERE = '#8a6a3a', ZLATO = '#c9a54a';
  const HE = 14.5;                                     // hlavní římsa (okap)
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);

  // stromy mapy uvnitř a těsně u zdí pryč
  for (const b of M.budovy) {
    const PO = K.odsad(K.ccw(b.p), 1.5);
    for (let x = M.ram.x - 30; x <= M.ram.x + 30; x += 1.5) for (let y = M.ram.y - 16; y <= M.ram.y + 16; y += 1.5)
      if (K.vPolygonu(x, y, PO)) K.stromyPryc(K.svet, x, y, 1.1);
  }

  // ---------- pomocné ----------
  const zdi = (P, h1) => { K.hranol(G, P, D, HS, SOKL, { vicko: false }); K.hranol(G, P, HS, h1, BI, { vicko: false }); };
  // červené pole (zrcadlo) se zaobleným vrškem na zdi A -> B
  const pole = (A, B, u, w, h0, h1, o = {}) => K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [[h0, h1]], oblouk: o.oblouk ?? 'pul',
    sklo: CV, ram: null, parapet: false, sviti: 0, od: 0.02 });
  const okno = (A, B, u, w, h0, h1, o = {}) => K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [[h0, h1]], oblouk: o.oblouk ?? 'seg',
    sklo: SKLO, ram: BI, ramS: 0.22, parapet: false, sviti: 0.25, od: 0.07, pricle: o.pricle });
  const dvere = (A, B, u, w, v) => K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [[HS, v]], oblouk: 'seg', sklo: DVERE, ram: BI, ramS: 0.25, parapet: false, sviti: 0, od: 0.07 });
  const kruh = (A, B, u, h, r, col = SKLO) => {                             // oválné okénko s bílým rámem
    const L = delka(A, B), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const P = (x, z, k) => [A[0] + d[0] * (u + x) + n[0] * k, A[1] + d[1] * (u + x) + n[1] * k, h + z];
    for (let i = 0; i < 10; i++) {
      const a0 = i / 10 * Math.PI * 2, a1 = (i + 1) / 10 * Math.PI * 2, c0 = Math.cos(a0), s0 = Math.sin(a0) * 1.2, c1 = Math.cos(a1), s1 = Math.sin(a1) * 1.2;
      K.tri('X', G, P(0, 0, 0.08), P(c0 * r, s0 * r, 0.08), P(c1 * r, s1 * r, 0.08), col, [0.2, 1, 0, 0]);
      K.quad('X', G, P(c0 * r, s0 * r, 0.09), P(c1 * r, s1 * r, 0.09), P(c1 * r * 1.35, s1 * r * 1.35, 0.09), P(c0 * r * 1.35, s0 * r * 1.35, 0.09), BI);
    }
  };
  // pole typu A (široké s velkým oknem, okénkem a dveřmi / zrcadlem dole) a B (úzké s menším oknem)
  const poleA = (A, B, u, o = {}) => {
    pole(A, B, u, 3.2, 1.6, 11.2);
    okno(A, B, u, 1.5, 6.6, 10.4, { oblouk: 'pul', pricle: '#5a626c' });
    if (o.dvere) { dvere(A, B, u, 1.3, 3.4); kruh(A, B, u, 4.5, 0.35); }
    else K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: 1.7, rady: [[2.3, 4.6]], sklo: CV2, ram: BI, ramS: 0.2, parapet: false, sviti: 0, od: 0.07 });
  };
  const poleB = (A, B, u, o = {}) => {
    pole(A, B, u, 1.7, 1.6, 11.6);
    okno(A, B, u, 0.9, 7.4, 9.6);
    if (o.kruh !== false) kruh(A, B, u, 2.8, 0.3);
  };

  // ---------- loď (s -23.55 .. 10, valba na obou koncích) ----------
  const NV = { s0: -23.55, s1: 10.0, t0: -8.65, t1: 8.75 };
  const PN = [[NV.s0, NV.t0], [NV.s1, NV.t0], [NV.s1, NV.t1], [NV.s0, NV.t1]];
  zdi(PN, HE);
  {
    // jižní bok (k mapě): od východu k západu střídavě široká a úzká pole
    const A = [-16.0, NV.t0], B = [NV.s1, NV.t0], L = delka(A, B);
    const poz = [2.9, 6.6, 10.2, 13.8, 17.5, 21.6].map((u) => L - u);
    poz.forEach((u, i) => (i % 2 === 0 ? poleA(A, B, u, { dvere: i === 2 }) : poleB(A, B, u)));
    // severní bok (odvrácený), zrcadlově
    const A2 = [NV.s1, NV.t1], B2 = [-16.0, NV.t1], L2 = delka(A2, B2);
    poz.forEach((u, i) => (i % 2 === 0 ? poleA(A2, B2, L2 - u, { dvere: i === 2 }) : poleB(A2, B2, L2 - u)));
    // západní průčelí: úzké, široké s portálem, úzké
    const W0 = [NV.s0, NV.t1], W1 = [NV.s0, NV.t0], LW = delka(W0, W1);
    poleB(W0, W1, 3.4); poleA(W0, W1, LW / 2, { dvere: true }); poleB(W0, W1, LW - 3.4);
    K.pilastry(G, W0, W1, [0.45, LW - 0.45], 0.9, 0.15, HS, HE - 0.4, BI2);
  }
  // boční rizality u západního konce
  for (const [t0, t1, ven] of [[NV.t1 - 0.2, 10.9, 1], [-10.9, NV.t0 + 0.2, -1]]) {
    const s0 = -22.05, s1 = -16.05, P = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
    zdi(P, HE);
    const tv = ven > 0 ? t1 : t0;
    const A = ven > 0 ? [s1, tv] : [s0, tv], B = ven > 0 ? [s0, tv] : [s1, tv];
    poleA(A, B, 3.0);
    K.pilastry(G, A, B, [0.35, 5.65], 0.7, 0.12, HS, HE - 0.4, BI2);
    poleB([s0, ven > 0 ? tv : NV.t0], [s0, ven > 0 ? NV.t1 : tv], ven > 0 ? 1.05 : 1.15, { kruh: false });
    K.rimsa(G, P, HE - 0.45, 0.45, 0.35, BI);
    const k = 3.0;                                                                       // malá valba ven, dovnitř zapuštěná do střechy lodi
    K.sedlo(G, s0, s1, ven > 0 ? 4.5 : t0, ven > 0 ? t1 : -4.5, HE, 3.4, TASKY2, { osa: 't', valba: ven > 0 ? [0, k] : [k, 0], presah: 0.4, stit: false });
  }
  K.rimsa(G, PN, HE - 0.45, 0.45, 0.4, BI);
  const VN = 10.4, hwN = (NV.t1 - NV.t0) / 2;
  K.sedlo(G, NV.s0, NV.s1 + 8.0, NV.t0, NV.t1, HE, VN, TASKY, { valba: [hwN, hwN], presah: 0.45 });
  // vikýřky na jižní střeše
  for (const s of [-8.5, -1.5, 5.0]) {
    const t = -5.6, hR = HE + (t - NV.t0) * VN / hwN;
    K.vikyr(G, s, t, Math.PI, 0.9, 1.4, hR - 0.25, 0.8, BI, TASKY2);
  }

  // ---------- východní trakt (širší, valba s hřebenem S–J) ----------
  const PE = [[9.8, -8.7], [11.2, -10.95], [21.2, -10.9], [22.4, -9.7], [22.4, 7.9], [20.6, 10.95], [11.8, 11.0], [9.6, 8.6]];
  zdi(PE, HE);
  K.rimsa(G, PE, HE - 0.45, 0.45, 0.4, BI);
  {
    // jižní a severní stěna traktu: úzké pole s dveřmi a široké s oknem, okénkem a dveřmi
    const A = [11.2, -10.95], B = [21.2, -10.9], L = delka(A, B);
    poleA(A, B, L - 3.2, { dvere: true }); pole(A, B, L - 7.6, 1.8, 1.6, 11.6); dvere(A, B, L - 7.6, 1.1, 3.2);
    K.pilastry(G, A, B, [0.4, L - 5.4, L - 0.4], 0.8, 0.14, HS, HE - 0.4, BI2);
    const A2 = [20.6, 10.95], B2 = [11.8, 11.0], L2 = delka(A2, B2);
    poleA(A2, B2, 3.0); pole(A2, B2, L2 - 2.3, 1.8, 1.6, 11.6); okno(A2, B2, L2 - 2.3, 0.9, 7.4, 9.6);
    // zkosená nároží
    for (const [P, Q] of [[[21.2, -10.9], [22.4, -9.7]], [[22.4, 7.9], [20.6, 10.95]]]) pole(P, Q, delka(P, Q) / 2, 1.0, 1.6, 11.6);
    // východní průčelí po stranách věže
    const E0 = [22.4, -9.7], E1 = [22.4, 7.9];
    for (const u of [3.3, 14.3]) { pole(E0, E1, u, 2.4, 1.6, 11.6); okno(E0, E1, u, 1.0, 6.8, 9.4); K.okna(G, E0, E1, { pozice: [u], pocet: 1, sirka: 1.3, rady: [[2.0, 4.0]], sklo: CV2, ram: BI, ramS: 0.2, parapet: false, sviti: 0, od: 0.07 }); }
    // konkávní štítky po stranách věže (od nároží k věži)
    const E2 = [22.4, -10.4], E3 = [22.4, 8.6], LE = delka(E2, E3), w0 = 10.4 - 3.4;
    const kriv = (u0, u1, k) => { const p = []; for (let i = 0; i <= 6; i++) { const q = i / 6, u = u0 + (u1 - u0) * q; p.push([u, HE + 0.05 + 4.6 * Math.pow(k ? q : 1 - q, 2.2)]); } return p; };
    K.profil(G, E2, E3, [...kriv(0.4, w0, true), [w0, HE]], 0.45, BI, { od: -0.3 });
    K.profil(G, E2, E3, [[LE - w0 + 0.7, HE], ...kriv(LE - w0 + 0.7, LE - 0.4, false)], 0.45, BI, { od: -0.3 });
    K.lem(G, E2, E3, kriv(0.4, w0, true), BI2, 0.16, 0.6, -0.35);
    K.lem(G, E2, E3, kriv(LE - w0 + 0.7, LE - 0.4, false), BI2, 0.16, 0.6, -0.35);
  }
  K.sedlo(G, 9.8, 22.4, -10.95, 11.0, HE, 7.6, TASKY, { osa: 't', valba: true, presah: 0.45 });

  // ---------- věž (vestavěná do východního průčelí) ----------
  {
    const s0 = 17.2, s1 = 23.5, tw = 3.2, sc = (s0 + s1) / 2, H1 = 25.9;
    const ch = 0.7;                                                                       // zkosená nároží věže nad střechou
    const Q = [[s0, -tw], [s1, -tw], [s1, tw], [s0, tw]];
    K.hranol(G, Q, D, HS, SOKL, { vicko: false });
    K.hranol(G, Q, HS, HE, BI, { vicko: false });
    const Q8 = [[s0 + ch, -tw], [s1 - ch, -tw], [s1, -tw + ch], [s1, tw - ch], [s1 - ch, tw], [s0 + ch, tw], [s0, tw - ch], [s0, -tw + ch]];
    K.hranol(G, Q8, HE, H1, BI, { vicko: BI2 });
    // průčelí věže dole: vysoké pole s portálem, oknem a okénkem
    const A = [s1, -tw], B = [s1, tw];
    pole(A, B, tw, 2.8, 1.6, 13.0);
    dvere(A, B, tw, 1.8, 4.4);
    okno(A, B, tw, 1.4, 7.8, 11.2, { oblouk: 'pul', pricle: '#5a626c' });
    K.pilastry(G, A, B, [0.4, 2 * tw - 0.4], 0.8, 0.16, HS, HE - 0.4, BI2);
    // horní patro: na každé straně pole se zvukovým oknem a hodiny ve vykrojeném štítku
    for (let i = 0; i < 4; i++) {
      const P0 = Q8[2 * i], P1 = Q8[2 * i + 1], L = delka(P0, P1);
      pole(P0, P1, L / 2, 2.4, HE + 2.4, H1 - 1.9);
      K.okna(G, P0, P1, { pozice: [L / 2], pocet: 1, sirka: 1.1, rady: [[HE + 5.3, HE + 8.6]], oblouk: 'pul', sklo: '#3e3530', ram: BI, ramS: 0.2, parapet: false, sviti: 0, od: 0.07 });
      K.stit(G, P0, P1, H1 - 0.05, 1.5, BI, 'pul', { tl: 0.4, od: -0.2, lem: BI2 });
      K.hodiny(G, P0, P1, L / 2, H1 + 0.55, 0.6, { od: 0.25, cifernik: '#2c3550', ram: ZLATO });
      K.pilastry(G, P0, P1, [0.3, L - 0.3], 0.6, 0.12, HE, H1 - 0.3, BI2);
    }
    K.rimsa(G, Q8, H1 - 0.35, 0.35, 0.3, BI);
    // cibule, lucerna, horní cibulka, makovice, kříž
    const z0 = H1 + 0.2;
    K.rotace(G, sc, 0, z0, [[2.7, 0], [3.05, 0.7], [3.0, 1.6], [2.5, 2.6], [1.5, 3.5], [0.8, 4.0], [0.75, 4.3]], 8, CIB, { rot: Math.PI / 8 });
    const zl = z0 + 4.3;
    K.valec(G, sc, 0, 0.95, zl, zl + 0.2, 8, CIB, { rot: Math.PI / 8 });
    for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * Math.PI * 2; K.box(G.sub(sc + Math.cos(a) * 0.82, Math.sin(a) * 0.82, a), -0.1, 0.1, -0.1, 0.1, zl + 0.2, zl + 1.9, CIB); }
    K.valec(G, sc, 0, 0.55, zl + 0.2, zl + 1.9, 8, '#22242a', { rot: Math.PI / 8 });
    K.rotace(G, sc, 0, zl + 1.9, [[1.1, 0], [1.2, 0.25], [1.0, 0.7], [0.55, 1.2], [0.15, 1.7], [0.08, 2.3]], 8, CIB, { rot: Math.PI / 8 });
    K.koule(G, sc, 0, zl + 4.2, 0.22, ZLATO);
    K.kriz(G, sc, 0, zl + 4.6, 1.6, ZLATO);
  }

  // ---------- sanktusník nad západní valbou ----------
  {
    const s = NV.s0 + hwN + 0.1, z0 = HE + VN - 1.2, zt = HE + VN;
    K.box(G, s - 0.75, s + 0.75, -0.75, 0.75, z0, zt + 0.9, CIB);
    K.valec(G, s, 0, 0.85, zt + 0.9, zt + 1.15, 8, CIB, { rot: Math.PI / 8 });
    for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * Math.PI * 2; K.box(G.sub(s + Math.cos(a) * 0.72, Math.sin(a) * 0.72, a), -0.08, 0.08, -0.08, 0.08, zt + 1.15, zt + 2.7, CIB); }
    K.valec(G, s, 0, 0.45, zt + 1.15, zt + 2.7, 8, '#22242a', { rot: Math.PI / 8 });
    K.rotace(G, s, 0, zt + 2.7, [[0.95, 0], [1.0, 0.25], [0.8, 0.7], [0.4, 1.2], [0.1, 1.6], [0.06, 2.2]], 8, CIB, { rot: Math.PI / 8 });
    K.koule(G, s, 0, zt + 4.0, 0.16, ZLATO);
    K.kriz(G, s, 0, zt + 4.3, 1.2, ZLATO);
  }
}
