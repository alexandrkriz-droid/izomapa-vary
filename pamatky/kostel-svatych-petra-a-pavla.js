// Evangelický kostel sv. Petra a Pavla (dnes Církev československá husitská), Mariánskolázeňská 3, Karlovy Vary (G. Heine, 1856).
// Modelář: modelar-r. Romantický historizující kostel: krémová omítka se světle zelenými (mátovými) lizénami, obloučkovými vlysy
// a šambránami. Na západě široký průčelní blok s nízkým štítem a nárožními pilíři s jehlanci, z průčelí vystupuje hranolová
// věž (portál se stříškou, vysoké okno, nad hlavní římsou zvonice s hodinami, štítky s okulusy a osmiboká břidlicová jehlice).
// Za průčelím delší a nižší loď s půlkruhově zaklenutými okny a břidlicovou střechou, na východě polygonální závěr.
// Rámec K.F: +s ≈ VJV (závěr), −s ≈ ZSZ (průčelí k parkovišti), −t ≈ JJZ (k řece, k divákovi).
// Podle fotek z Commons (01 JZ pohled od řeky, 05 průčelí, 06 jih přes řeku), ortofota a laseru (věž ~20 m, jehlice ≥ 24,4 m).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e6d4b0', ZED2 = '#dcc9a4', MAT = '#a9c9b6', MAT2 = '#97b8a5', SOKL = '#a39a88';
  const BRID = '#4a5059', BRID2 = '#555b63', SKLO = '#3a434e', ZALUZ = '#3b3833', DVERE = '#4a3426', ZLATO = '#c9a54a';
  const D = K.dno, HS = 0.6;

  // ---------- rozměry (z půdorysu dat) ----------
  const FB = { s0: -18.3, s1: -12.7, t0: -8.0, t1: 8.0, h: 9.8, v: 2.0 };     // průčelní blok
  const NV = { s0: -12.7, s1: 15.75, t0: -6.6, t1: 6.6, h: 7.4, v: 3.0 };    // loď
  const TW = { s0: -19.2, s1: -14.4, t0: -2.4, t1: 2.4, h: 13.5 };           // dolní část věže
  const ZV = { s0: -18.9, s1: -14.7, t0: -2.1, t1: 2.1, h: 18.0 };           // zvonice

  // stromy mapy v půdorysu pryč
  {
    const PO = K.odsad(K.ccw(M.budovy[0].p), 1.5);
    for (let x = M.ram.x - 24; x <= M.ram.x + 24; x += 1.5) for (let y = M.ram.y - 16; y <= M.ram.y + 16; y += 1.5)
      if (K.vPolygonu(x, y, PO)) K.stromyPryc(K.svet, x, y, 1.1);
  }

  // ---------- pomocné ----------
  const blok = (s0, s1, t0, t1, h1, col = ZED) => {
    K.box(F, s0, s1, t0, t1, D, HS, SOKL);
    K.box(F, s0 + 0.03, s1 - 0.03, t0 + 0.03, t1 - 0.03, HS, h1, col);
  };
  // kruhové okno na zdi A -> B (vnějšek vpravo), střed u, výška h, poloměr r
  const okulus = (A, B, u, h, r, sklo = SKLO) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const P = (x, z, k) => [A[0] + d[0] * (u + x) + n[0] * k, A[1] + d[1] * (u + x) + n[1] * k, h + z];
    const N = 12;
    for (let i = 0; i < N; i++) {
      const a0 = i / N * Math.PI * 2, a1 = (i + 1) / N * Math.PI * 2, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      K.tri('X', F, P(0, 0, 0.05), P(c0 * r, s0 * r, 0.05), P(c1 * r, s1 * r, 0.05), sklo, [0.3, 1, 0, 0]);
      K.quad('X', F, P(c0 * r, s0 * r, 0.08), P(c1 * r, s1 * r, 0.08), P(c1 * r * 1.3, s1 * r * 1.3, 0.08), P(c0 * r * 1.3, s0 * r * 1.3, 0.08), MAT);
    }
  };
  // obloučkový vlys (zuby) pod římsou / po šikmé hraně štítu: zeď A -> B, od výšky h0 (u A) do h1 (u B)
  const vlys = (A, B, h0, h1, krok = 0.55) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const prof = [];
    for (let u = 0; u <= L + 1e-6; u += krok) { const h = h0 + (h1 - h0) * u / L; prof.push([u, h]); }
    K.lem(F, A, B, prof, MAT, 0.22, 0.12, 0.02);
    for (let u = krok / 2; u < L - 0.1; u += krok) {
      const h = h0 + (h1 - h0) * u / L;
      K.profil(F, A, B, [[u - 0.12, h - 0.45], [u + 0.12, h - 0.45], [u + 0.12, h], [u - 0.12, h]], 0.08, MAT, { od: 0.0 });
    }
  };
  // nárožní pilíř s jehlancem: střed (s, t), šířka w, vršek pilíře h, špička hv
  const pilir = (s, t, w, h, hv) => {
    K.box(F, s - w / 2, s + w / 2, t - w / 2, t + w / 2, D, HS, SOKL);
    K.box(F, s - w / 2, s + w / 2, t - w / 2, t + w / 2, HS, h, MAT);
    K.box(F, s - w / 2 - 0.06, s + w / 2 + 0.06, t - w / 2 - 0.06, t + w / 2 + 0.06, h - 0.25, h, MAT2);
    K.jehlan(F, s, t, w / 2 * Math.SQRT2, 0, h, hv, 4, BRID2);
  };
  const okna = (A, B, o) => K.okna(F, A, B, { oblouk: 'pul', sklo: SKLO, ram: MAT, ramS: 0.22, sviti: 0.2, ...o });

  // ================= loď =================
  blok(NV.s0, NV.s1, NV.t0, NV.t1, NV.h);
  K.rimsa(F, [[NV.s0, NV.t0], [NV.s1, NV.t0], [NV.s1, NV.t1], [NV.s0, NV.t1]], NV.h - 0.35, 0.35, 0.3, MAT);
  {
    const JA = [NV.s0, NV.t0], JB = [NV.s1, NV.t0], SA = [NV.s1, NV.t1], SB = [NV.s0, NV.t1];
    const poz = [2.6, 7.2, 11.8, 16.4, 21.0, 25.6];
    okna(JA, JB, { pozice: poz, pocet: poz.length, sirka: 1.35, rady: [[2.4, 5.6]] });
    okna(SA, SB, { pozice: poz, pocet: poz.length, sirka: 1.35, rady: [[2.4, 5.6]] });
    const liz = [0.3, 4.9, 9.5, 14.1, 18.7, 23.3, 28.15];
    K.pilastry(F, JA, JB, liz, 0.55, 0.1, HS, NV.h - 0.35, MAT);
    K.pilastry(F, SA, SB, liz, 0.55, 0.1, HS, NV.h - 0.35, MAT);
    vlys(JA, JB, NV.h - 0.35, NV.h - 0.35);
  }
  // východní polygonální závěr (sakristie / apsida)
  const AP = [[NV.s1 - 0.1, -3.5], [17.5, -3.6], [19.17, -1.44], [19.17, 1.41], [17.25, 3.53], [NV.s1 - 0.1, 3.55]];
  K.hranol(F, AP, D, HS, SOKL, { vicko: false });
  K.hranol(F, AP, HS, 5.6, ZED, { vicko: false });
  for (let i = 1; i < 4; i++) okna(AP[i], AP[i + 1], { pocet: 1, sirka: 0.9, rady: [[2.2, 4.0]] });
  K.rimsa(F, AP, 5.3, 0.3, 0.25, MAT);
  {
    const top = [NV.s1, 0, 7.6], hE = 5.6;
    const AO = K.odsad(AP, 0.3);
    for (let i = 0; i + 1 < AO.length; i++) K.tri('R', F, [...AO[i], hE], [...AO[i + 1], hE], top, BRID);
    K.tri('R', F, [...AO[AO.length - 1], hE], [...AO[0], hE], top, BRID);
  }
  // střecha lodi: sedlová, na východě valba
  K.sedlo(F, NV.s0, NV.s1, NV.t0, NV.t1, NV.h, NV.v, BRID, { valba: [0, 3.2], presah: 0.4, stit: ZED });

  // ================= průčelní blok =================
  blok(FB.s0, FB.s1, FB.t0, FB.t1, FB.h);
  {
    const ZA = [FB.s0, FB.t1], ZB = [FB.s0, FB.t0];                 // západní průčelí (A sever -> B jih)
    // boční vchody s půlkruhovým záklenkem a okulusy nad nimi
    for (const u of [3.3, 12.7]) {
      K.dvere(F, ZA, ZB, u, 1.5, 3.0, { oblouk: 'pul', barva: DVERE, ram: MAT, ramS: 0.3 });
      okulus(ZA, ZB, u, 6.1, 0.62);
    }
    // štít průčelí: obloučkový vlys po šikmých hranách, nízký štít nad střechou
    const vr = FB.h + FB.v;
    K.profil(F, ZA, ZB, [[0, FB.h - 0.2], [8, vr + 0.35], [16, FB.h - 0.2]], 0.35, ZED, { od: -0.2 });
    vlys(ZA, [FB.s0, 0], FB.h - 0.3, vr + 0.05);
    vlys([FB.s0, 0], ZB, vr + 0.05, FB.h - 0.3);
    K.lem(F, ZA, ZB, [[-0.2, FB.h + 0.1], [8, vr + 0.45], [16.2, FB.h + 0.1]], MAT, 0.2, 0.55, -0.25);
    // boky bloku: jih a sever po okulu a vysokém okně
    const JA = [FB.s0, FB.t0], JB = [FB.s1, FB.t0], SA = [FB.s1, FB.t1], SB = [FB.s0, FB.t1];
    for (const [A, B] of [[JA, JB], [SA, SB]]) {
      okna(A, B, { pozice: [1.7], pocet: 1, sirka: 1.1, rady: [[2.6, 6.2]] });
      okulus(A, B, 3.9, 6.6, 0.55);
      vlys(A, B, FB.h - 0.35, FB.h - 0.35);
    }
    K.rimsa(F, [[FB.s0, FB.t0], [FB.s1, FB.t0], [FB.s1, FB.t1], [FB.s0, FB.t1]], FB.h - 0.35, 0.35, 0.3, MAT);
    // nárožní pilíře s jehlanci (západní vyšší, východní menší)
    pilir(FB.s0 + 0.05, FB.t0 - 0.05, 0.95, FB.h + 1.6, FB.h + 3.4);
    pilir(FB.s0 + 0.05, FB.t1 + 0.05, 0.95, FB.h + 1.6, FB.h + 3.4);
    pilir(FB.s1 + 0.05, FB.t0 - 0.05, 0.8, FB.h + 0.9, FB.h + 2.4);
    pilir(FB.s1 + 0.05, FB.t1 + 0.05, 0.8, FB.h + 0.9, FB.h + 2.4);
  }
  K.sedlo(F, FB.s0, FB.s1 + 0.6, FB.t0, FB.t1, FB.h, FB.v, BRID, { presah: 0.25, stit: ZED2 });

  // ================= věž =================
  blok(TW.s0, TW.s1, TW.t0, TW.t1, TW.h);
  {
    const VA = [TW.s0, TW.t1], VB = [TW.s0, TW.t0];                 // západní líc věže
    const JA = [TW.s0, TW.t0], JB = [FB.s0, TW.t0];
    // lizény na nárožích věže
    for (const t of [TW.t0 + 0.3, TW.t1 - 0.3]) K.box(F, TW.s0 - 0.1, TW.s0 + 0.5, t - 0.32, t + 0.32, HS, TW.h - 0.4, MAT);
    K.box(F, TW.s0 - 0.1, FB.s0, TW.t0 - 0.1, TW.t0 + 0.5, HS, TW.h - 0.4, MAT);
    K.box(F, TW.s0 - 0.1, FB.s0, TW.t1 - 0.5, TW.t1 + 0.1, HS, TW.h - 0.4, MAT);
    // hlavní portál se štítovou stříškou
    K.dvere(F, VA, VB, 2.4, 1.6, 3.5, { oblouk: 'pul', barva: DVERE, ram: MAT, ramS: 0.3, od: 0.6 });
    K.box(F, TW.s0 - 0.6, TW.s0, -1.35, -0.95, HS, 3.9, MAT);
    K.box(F, TW.s0 - 0.6, TW.s0, 0.95, 1.35, HS, 3.9, MAT);
    K.sedlo(F, TW.s0 - 0.7, TW.s0 + 0.05, -1.4, 1.4, 3.9, 1.0, BRID2, { osa: 's', presah: 0.1, stit: MAT });
    // vysoké okno nad portálem
    okna(VA, VB, { pozice: [2.4], pocet: 1, sirka: 1.15, rady: [[5.8, 9.6]], ramS: 0.3, pricle: '#5e6a63' });
    okna(JA, JB, { pozice: [2.4], pocet: 1, sirka: 0.9, rady: [[6.2, 9.4]] });
    // římsa s vlysem nad dolní částí věže
    vlys(VA, VB, TW.h - 0.4, TW.h - 0.4, 0.5);
    vlys(JA, JB, TW.h - 0.4, TW.h - 0.4, 0.5);
    K.box(F, TW.s0 - 0.2, TW.s1 + 0.2, TW.t0 - 0.2, TW.t1 + 0.2, TW.h - 0.3, TW.h, MAT2);
  }
  // zvonice
  {
    K.box(F, ZV.s0, ZV.s1, ZV.t0, ZV.t1, TW.h, ZV.h, ZED);
    const Q = [[ZV.s0, ZV.t1], [ZV.s0, ZV.t0], [ZV.s1, ZV.t0], [ZV.s1, ZV.t1]];        // proti směru hodin
    for (let i = 0; i < 4; i++) {
      const A = Q[i], B = Q[(i + 1) % 4];
      K.okna(F, A, B, { pocet: 1, sirka: 0.95, rady: [[15.0, 17.0]], oblouk: 'pul', sklo: ZALUZ, ram: MAT, ramS: 0.2, parapet: false, sviti: 0 });
      K.hodiny(F, A, B, 2.1, 14.2, 0.42, { ram: MAT2, cifernik: '#f2eee2' });
      K.stit(F, A, B, ZV.h, 1.7, ZED, 'troj', { tl: 0.25, od: -0.12, lem: MAT });
      okulus(A, B, 2.1, ZV.h + 0.65, 0.3, MAT2);
      vlys(A, B, ZV.h - 0.3, ZV.h - 0.3, 0.45);
    }
    for (const [s, t] of [[ZV.s0, ZV.t0], [ZV.s0, ZV.t1], [ZV.s1, ZV.t0], [ZV.s1, ZV.t1]]) K.box(F, s - 0.22, s + 0.22, t - 0.22, t + 0.22, TW.h, ZV.h, MAT);
    const sc = (ZV.s0 + ZV.s1) / 2;
    K.jehlan(F, sc, 0, 2.15, 0, ZV.h + 0.1, 25.6, 8, BRID, { rot: Math.PI / 8 });
    K.koule(F, sc, 0, 25.4, 0.22, ZLATO);
    K.kriz(F, sc, 0, 25.8, 1.3, ZLATO);
  }
}
