// Anglikánský kostel sv. Lukáše, Karlovy Vary, Zámecký vrch (O. Mothes, 1877). Modelář: modelar-i.
// Novogotický kostel z režných cihel na kamenném soklu, břidlicové střechy, křížová dispozice s věží nad křížením:
// břidlicový hranol, krémová (natřená) zvonice s fiálami a břidlicová jehlice. Severní štít s rozetou a předsíní
// k ulici, na východě polygonální apsida, na západě malá osmiboká věžička, u jižního ramene nízká sakristie.
// Rámec G: s = východ, t = sever, střed opsaného obdélníku. Podle fotek z Commons (01, 03, 04, 07), ortofota, laseru (hřebeny ~13 m).
export default function (M, K) {
  const G = K.ramec(M.ram.x, M.ram.y, M.g, 0);
  const CIHLA = '#9a5242', CIHLA2 = '#8c4a3c', KAMEN = '#7a6e5c', PISK = '#c4b08a', BRID = '#4a5059', BRID2 = '#41464e';
  const KREM = '#d8c890', KREM2 = '#c2b27a', SKLO = '#39404a', ZLATO = '#c9a54a';
  const D = K.dno, HS = 1.3;                  // spodek zdí, výška kamenného soklu
  const HE = 7.4, V = 5.6;                    // okap lodi a ramen, výška střechy (hřeben ~13 m)

  // ---------- pomocné ----------
  const zed = (s0, s1, t0, t1, h1, col = CIHLA) => {          // cihelná hmota na kamenném soklu
    K.box(G, s0, s1, t0, t1, D, HS, KAMEN);
    K.box(G, s0, s1, t0, t1, HS, h1, col);
    K.box(G, s0 - 0.08, s1 + 0.08, t0 - 0.08, t1 + 0.08, HS - 0.15, HS, PISK);   // krycí deska soklu
  };
  // kruhové okno (rozeta) na zdi A -> B (vnějšek vpravo), střed u, výška h, poloměr r
  const rozeta = (A, B, u, h, r) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const P = (x, z, k) => [A[0] + d[0] * (u + x) + n[0] * k, A[1] + d[1] * (u + x) + n[1] * k, h + z];
    const N = 16, S = K.c(SKLO), RM = K.c(PISK);
    for (let i = 0; i < N; i++) {
      const a0 = i / N * Math.PI * 2, a1 = (i + 1) / N * Math.PI * 2, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      K.tri('X', G, P(0, 0, 0.05), P(c0 * r, s0 * r, 0.05), P(c1 * r, s1 * r, 0.05), S, [0.4, 1, 0, 0]);
      K.quad('X', G, P(c0 * r, s0 * r, 0.08), P(c1 * r, s1 * r, 0.08), P(c1 * r * 1.13, s1 * r * 1.13, 0.08), P(c0 * r * 1.13, s0 * r * 1.13, 0.08), RM);
      K.quad('X', G, P(c0 * r * 0.38, s0 * r * 0.38, 0.07), P(c1 * r * 0.38, s1 * r * 0.38, 0.07), P(c1 * r * 0.45, s1 * r * 0.45, 0.07), P(c0 * r * 0.45, s0 * r * 0.45, 0.07), RM);
    }
    for (let i = 0; i < 8; i++) {                               // kružba: paprsky
      const a = i / 8 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), q = 0.05;
      K.quad('X', G, P(c * r * 0.42 - s * q, s * r * 0.42 + c * q, 0.07), P(c * r * 0.42 + s * q, s * r * 0.42 - c * q, 0.07),
        P(c * r + s * q, s * r - c * q, 0.07), P(c * r - s * q, s * r + c * q, 0.07), RM);
    }
  };
  // kamenné krytí štítu (nad střechou) a fiála / kříž na vrcholu: zeď A -> B, okap h, výška v
  const stitKryti = (A, B, h, v, kriz = true) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    K.lem(G, A, B, [[-0.3, h - 0.25], [L / 2, h + v + 0.1], [L + 0.3, h - 0.25]], PISK, 0.3, 0.7, -0.4);
    const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    K.box(G.sub(m[0], m[1]), -0.3, 0.3, -0.3, 0.3, h + v, h + v + 0.7, PISK);
    if (kriz) K.kriz(G, m[0], m[1], h + v + 0.7, 1.3, PISK);
    for (const p of [A, B]) {                                    // fiálky na patách štítu
      K.box(G.sub(p[0], p[1]), -0.3, 0.3, -0.3, 0.3, h - 0.4, h + 0.5, PISK);
      K.jehlan(G, p[0], p[1], 0.3, 0, h + 0.5, h + 1.4, 4, PISK, { buf: 'X' });
    }
  };
  // šikmý opěrák u zdi: pata (s, t), směr ven (ns, nt), výška h
  const operak = (s, t, ns, nt, h, w = 0.7, k = 0.8) => {
    const a = Math.atan2(nt, ns), F2 = G.sub(s, t, a);
    K.box(F2, 0, k, -w / 2, w / 2, D, HS, KAMEN);
    K.box(F2, 0, k * 0.75, -w / 2, w / 2, HS, h * 0.6, CIHLA2);
    K.box(F2, 0, k * 0.45, -w / 2, w / 2, h * 0.6, h, CIHLA2);
    K.quad('X', F2, [k * 0.45, -w / 2, h], [k * 0.45, w / 2, h], [0, w / 2, h + 0.7], [0, -w / 2, h + 0.7], PISK);
  };
  const lancety = (A, B, o) => K.okna(G, A, B, { sirka: 0.95, oblouk: 'lom', sklo: SKLO, ram: PISK, ramS: 0.14, sviti: 0.15, ...o });

  // stromy mapy, které by stály ve zdech (do 2 m od půdorysu z dat), pryč
  {
    const PO = K.odsad(K.ccw(M.budovy[0].p), 2.0);
    let n = 0;
    for (let x = M.ram.x - 20; x <= M.ram.x + 20; x += 1.5) for (let y = M.ram.y - 15; y <= M.ram.y + 15; y += 1.5)
      if (K.vPolygonu(x, y, PO)) n += K.stromyPryc(K.svet, x, y, 1.1);
  }

  // ---------- rozměry dílů (podle půdorysu z dat) ----------
  const NV = { s0: -10.6, s1: -2.6, t0: -4.25, t1: 4.25 };      // loď (západní rameno)
  const KR = { s0: -2.6, s1: 6.2 };                              // křížení a příčná ramena
  const TN = 7.2, TS = -8.6;                                     // čela severního a jižního ramene
  const CH = { s0: 6.2, s1: 11.6, t0: -4.4, t1: 2.7 };           // presbytář
  const tc = (CH.t0 + CH.t1) / 2, cw = (CH.t1 - CH.t0) / 2;
  const SA = { s0: 6.2, s1: 9.6, t0: -8.8, t1: -4.4 };           // sakristie

  // ---------- zdi ----------
  zed(NV.s0, NV.s1, NV.t0, NV.t1, HE);
  zed(KR.s0, KR.s1, TS, TN, HE);
  zed(CH.s0, CH.s1, CH.t0, CH.t1, HE - 0.6);
  zed(SA.s0, SA.s1, SA.t0, SA.t1, 4.2, CIHLA2);
  // apsida: polovina osmiúhelníku na východě
  const AP = [];
  for (let i = 0; i <= 4; i++) { const a = -Math.PI / 2 + i * Math.PI / 4; AP.push([CH.s1 + Math.cos(a) * cw * 0.98, tc + Math.sin(a) * cw]); }
  K.hranol(G, AP, D, HS, KAMEN, { vicko: false });
  K.hranol(G, AP, HS, HE - 0.9, CIHLA, { vicko: false });
  for (let i = 0; i < 4; i++) {
    lancety(AP[i], AP[i + 1], { pocet: 1, sirka: 0.8, rady: [[2.6, 5.2]] });
    if (i > 0) operak(AP[i][0], AP[i][1], Math.cos(-Math.PI / 2 + i * Math.PI / 4), Math.sin(-Math.PI / 2 + i * Math.PI / 4), 5.2, 0.6, 0.7);
  }

  // ---------- okna a opěráky ----------
  // loď: jih a sever 2 okna, západní štít vysoké lancetové okno nad věžičkou není – kruhové okénko
  lancety([NV.s0, NV.t0], [NV.s1, NV.t0], { pocet: 2, rady: [[3.0, 5.8]], okraj: 1.6 });
  lancety([NV.s1, NV.t1], [NV.s0, NV.t1], { pocet: 2, rady: [[3.0, 5.8]], okraj: 1.6 });
  for (const s of [NV.s0 + 0.35, (NV.s0 + NV.s1) / 2]) { operak(s, NV.t0, 0, -1, 5.6); operak(s, NV.t1, 0, 1, 5.6); }
  rozeta([NV.s0, NV.t1], [NV.s0, NV.t0], (NV.t1 - NV.t0) / 2, HE + 2.3, 0.9);
  // presbytář: 2 okna na každé straně
  lancety([CH.s0, CH.t0], [CH.s1, CH.t0], { pocet: 2, rady: [[3.0, 5.4]], okraj: 1.2 });
  lancety([CH.s1, CH.t1], [CH.s0, CH.t1], { pocet: 2, rady: [[3.0, 5.4]], okraj: 1.2 });
  // příčná ramena: velká rozeta ve štítu, pod ní dvojice úzkých oken; boky ramen po jednom okně
  const AN = [KR.s1, TN], BN = [KR.s0, TN], AS = [KR.s0, TS], BS = [KR.s1, TS];
  const kw = KR.s1 - KR.s0;
  rozeta(AN, BN, kw / 2, HE + 0.9, 1.65);
  rozeta(AS, BS, kw / 2, HE + 0.9, 1.65);
  lancety(AS, BS, { pocet: 2, sirka: 0.7, rady: [[2.4, 5.0]], okraj: 2.9 });
  lancety([KR.s0, NV.t1], [KR.s0, TN], { pocet: 1, rady: [[2.8, 5.6]] });
  lancety([KR.s0, TS], [KR.s0, NV.t0], { pocet: 1, rady: [[2.8, 5.6]] });
  lancety([KR.s1, CH.t1], [KR.s1, TN], { pocet: 1, rady: [[2.8, 5.6]] });
  for (const [s, t, ns, nt] of [[KR.s0, TS, -0.7, -0.7], [KR.s1, TS, 0.7, -0.7], [KR.s0, TN, -0.7, 0.7], [KR.s1, TN, 0.7, 0.7]]) operak(s, t, ns, nt, 6.0, 0.8, 1.0);
  // sakristie: okénka na jih a východ
  K.okna(G, [SA.s0, SA.t0], [SA.s1, SA.t0], { pocet: 2, sirka: 0.7, rady: [[2.0, 3.3]], oblouk: 'seg', sklo: SKLO, ram: PISK, ramS: 0.12, okraj: 0.9 });
  K.okna(G, [SA.s1, SA.t0], [SA.s1, SA.t1], { pocet: 1, sirka: 0.7, rady: [[2.0, 3.3]], oblouk: 'seg', sklo: SKLO, ram: PISK, ramS: 0.12 });

  // ---------- severní předsíň k ulici (dřevěný štít, břidlice) ----------
  {
    const s0 = 0.3, s1 = 3.5, t1 = TN + 2.0;
    zed(s0, s1, TN, t1, 3.1);
    K.dvere(G, [s1, t1], [s0, t1], (s1 - s0) / 2, 1.5, 2.6, { oblouk: 'pul', barva: '#4a3426', ram: PISK, ramS: 0.2 });
    K.sedlo(G, s0, s1, TN - 0.2, t1, 3.1, 2.3, BRID, { osa: 't', presah: 0.4, stit: CIHLA });
    K.lem(G, [s1 + 0.4, t1 + 0.4], [s0 - 0.4, t1 + 0.4], [[0, 2.85], [(s1 - s0) / 2 + 0.4, 5.4], [s1 - s0 + 0.8, 2.85]], '#4a3a2e', 0.22, 0.3, -0.15);
  }

  // ---------- střechy (břidlice) ----------
  K.sedlo(G, NV.s0, KR.s0 + kw / 2, NV.t0, NV.t1, HE, V, BRID, { presah: 0.35, stit: CIHLA });
  K.sedlo(G, KR.s0, KR.s1, TS, TN, HE, V * (kw / 2) / ((NV.t1 - NV.t0) / 2), BRID, { osa: 't', presah: 0.35, stit: CIHLA });
  K.sedlo(G, KR.s0 + kw / 2, CH.s1, CH.t0, CH.t1, HE - 0.6, V * cw / 4.25, BRID, { presah: 0.35, stit: CIHLA });
  // apsida: polovina jehlanu (vrchol na ose presbytáře)
  {
    const h = HE - 0.9, vv = V * cw / 4.25 - 0.4, top = [CH.s1, tc, h + vv], hE = h - 0.35 * vv / cw;
    const AO = AP.map(([s, t]) => { const dx = s - CH.s1, dy = t - tc, l = Math.hypot(dx, dy) || 1; return [s + dx / l * 0.35, t + dy / l * 0.35, hE]; });
    for (let i = 0; i < 4; i++) K.tri('R', G, AO[i], AO[i + 1], top, BRID);
  }
  K.sedlo(G, SA.s0, SA.s1, SA.t0, SA.t1, 4.2, 2.4, BRID2, { valba: [0, 2.2], presah: 0.3, stit: CIHLA2 });
  // kamenné krytí štítů
  stitKryti([NV.s0, NV.t1], [NV.s0, NV.t0], HE, V);
  stitKryti(AN, BN, HE, V * (kw / 2) / 4.25);
  stitKryti(AS, BS, HE, V * (kw / 2) / 4.25);
  stitKryti([CH.s1, CH.t1], [CH.s1, CH.t0], HE - 0.6, V * cw / 4.25, false);

  // ---------- západní osmiboká věžička ----------
  {
    const s = NV.s0 - 2.1, t = 0.55, r = 2.15, N = 8, rot = Math.PI / 8;
    const O = Array.from({ length: N }, (_, i) => [s + Math.cos(rot + i / N * Math.PI * 2) * r, t + Math.sin(rot + i / N * Math.PI * 2) * r]);
    K.hranol(G, O, D, HS, KAMEN, { vicko: false });
    K.hranol(G, O, HS, 6.4, CIHLA, { vicko: false });
    for (let i = 0; i < N; i++) {
      const A = O[i], B = O[(i + 1) % N], mx = (A[0] + B[0]) / 2;
      if (mx < NV.s0 - 0.6) K.okna(G, A, B, { pocet: 1, sirka: 0.45, rady: [[3.2, 4.6]], oblouk: 'lom', sklo: SKLO, ram: PISK, ramS: 0.1, okraj: 0.3 });
    }
    K.rimsa(G, O, 6.2, 0.3, 0.15, PISK);
    K.jehlan(G, s, t, r + 0.25, 0, 6.5, 10.2, N, BRID, { rot });
    K.kriz(G, s, t, 10.2, 1.0, PISK);
  }

  // ---------- věž nad křížením ----------
  {
    const s = KR.s0 + kw / 2, t = 0, w = 3.8, top = HE + V;                  // hřeben ~13 m
    // břidlicový hranol (jehlanovitě se zužující sokl věže nad hřebeny)
    K.jehlan(G, s, t, w / 2 * Math.SQRT2 + 0.2, (w / 2 - 0.25) * Math.SQRT2, top - 2.2, top + 1.6, 4, BRID);
    K.box(G.sub(s, t), -(w / 2 - 0.25), w / 2 - 0.25, -(w / 2 - 0.25), w / 2 - 0.25, top - 2.0, top + 1.6, BRID2);
    // krémová zvonice: patro s ochozem, rohové fiály, lancetová okna (žaluzie)
    const h0 = top + 1.6, h1 = h0 + 3.6, hw = 1.45;
    K.box(G.sub(s, t), -1.95, 1.95, -1.95, 1.95, h0, h0 + 0.35, KREM2);                       // podlaha ochozu
    K.box(G.sub(s, t), -hw, hw, -hw, hw, h0 + 0.35, h1, KREM);
    const Q = [[s - hw, t - hw], [s + hw, t - hw], [s + hw, t + hw], [s - hw, t + hw]];
    for (let i = 0; i < 4; i++) {
      const A = Q[i], B = Q[(i + 1) % 4];
      K.okna(G, A, B, { pocet: 2, sirka: 0.7, rady: [[h0 + 1.0, h1 - 1.1]], oblouk: 'lom', sklo: '#3b3a36', ram: KREM2, ramS: 0.1, okraj: 0.6, parapet: false, sviti: 0 });
      K.stit(G, A, B, h1 - 0.3, 1.5, KREM, 'troj', { tl: 0.18, od: 0.05, lem: KREM2 });                 // štítky (vimperky) nad okny
    }
    for (const [ds, dt] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {                               // fiály a ochoz
      K.box(G.sub(s + ds * 1.75, t + dt * 1.75), -0.22, 0.22, -0.22, 0.22, h0 + 0.35, h1 + 0.4, KREM);
      K.jehlan(G, s + ds * 1.75, t + dt * 1.75, 0.26, 0, h1 + 0.4, h1 + 1.9, 4, KREM, { buf: 'X' });
    }
    for (let i = 0; i < 4; i++) {
      const A = [s + [-1, 1, 1, -1][i] * 1.75, t + [-1, -1, 1, 1][i] * 1.75], B = [s + [1, 1, -1, -1][i] * 1.75, t + [-1, 1, 1, -1][i] * 1.75];
      K.balustrada(G, A, B, h0 + 0.35, 0.8, KREM, { krok: 0.35, sokl: false });
    }
    // jehlice: osmiboká břidlicová s krémovými fiálkami u paty a zlatou makovicí s křížem
    K.box(G.sub(s, t), -1.25, 1.25, -1.25, 1.25, h1, h1 + 0.3, KREM2);
    K.jehlan(G, s, t, 1.3, 0, h1 + 0.3, h1 + 8.4, 8, BRID, { rot: Math.PI / 8 });
    for (const [ds, dt] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) K.jehlan(G, s + ds * 0.95, t + dt * 0.95, 0.18, 0, h1 + 0.3, h1 + 1.5, 4, KREM, { buf: 'X' });
    K.koule(G, s, t, h1 + 8.1, 0.22, ZLATO);
    K.kriz(G, s, t, h1 + 8.5, 1.4, ZLATO);
  }
}
