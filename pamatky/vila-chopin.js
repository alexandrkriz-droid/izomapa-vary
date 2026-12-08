// Vila Chopin (Krále Jiřího 1000, Westend): historizující vila s hrázděním. Modelář: modelar-j.
// Žlutá omítka, kamenné podnoží, tmavě červené hrázdění ve štítech a v nejvyšším patře, oranžové taškové střechy, cihlové
// zdobené komíny. Jižní křídlo se štítem k JZ (hrázděný „rybí kost“) a polygonálním arkýřem na JV fasádě, uprostřed JV fasády
// štítový rizalit s kulatým okénkem a balkony, vedle něj válcová věž s kuželovou střechou (nápis vynechán), severovýchodní křídlo
// s červeně natřeným posledním patrem a hrázděným příčným štítem. Podle fotek z Commons (01 a 03 od J a JV, 06 od JZ, 07 a 08 od JV),
// ortofota a laseru (medián 19,5 m, p90 22,3 m, max 23,8 m). Rámec K.F: +s = JZ (k divákovi), +t = JV (ulice Krále Jiřího),
// −s = SV, −t = SZ.
export default function (M, K) {
  const F = K.F;
  const ZED = '#e8d59c', ZED2 = '#dcc78c', DEK = '#f1e6c4', SOKL = '#837a6c', HRAZ = '#74302a', CERV = '#8d3d33';
  const TASKY = '#b45a3a', TASKY2 = '#a65034', SKLO = '#3f4650', RAM = '#f3efe6', PLECH = '#5d6468', CIHLA = '#94392d';
  const E = 15.6;                                                   // okap
  const R = [[2.0, 4.0], [5.5, 7.4], [9.0, 10.9], [12.4, 14.2]];   // okna po patrech (přízemí na vysokém podnoží)
  const P = K.pudorys(0, F, 0.3);

  // ===== pomocné =====
  const usek = (A, B, u) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return [A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L]; };
  // trám na zdi A -> B (vnějšek vpravo): z bodu (u0, h0) do (u1, h1), šířka w
  const tram = (A, B, u0, h0, u1, h1, w = 0.2, od = 0.06, col = HRAZ) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const Q = (u, h) => [A[0] + d[0] * u + n[0] * od, A[1] + d[1] * u + n[1] * od, h];
    const du = u1 - u0, dh = h1 - h0, l = Math.hypot(du, dh) || 1, pu = -dh / l * w / 2, ph = du / l * w / 2;
    K.quad('X', F, Q(u0 + pu, h0 + ph), Q(u0 - pu, h0 - ph), Q(u1 - pu, h1 - ph), Q(u1 + pu, h1 + ph), col);
  };
  // hrázděné pásmo na zdi (h0..h1): sloupky po krok, ližiny, v polích šikmé vzpěry
  const hrazdeni = (A, B, h0, h1, krok = 1.3, okna = []) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = Math.max(1, Math.round(L / krok)), k = L / n;
    tram(A, B, 0, h0, L, h0, 0.22); tram(A, B, 0, h1, L, h1, 0.22);
    for (let i = 0; i <= n; i++) tram(A, B, i * k, h0, i * k, h1, 0.2);
    for (let i = 0; i < n; i++) {
      const u = i * k, uc = u + k / 2;
      if (okna.some((q) => Math.abs(q - uc) < k * 0.6)) continue;
      if (i % 2) tram(A, B, u, h0, u + k, h1, 0.16); else tram(A, B, u + k, h0, u, h1, 0.16);
    }
  };
  // hrázděný štít (trojúhelník nad zdí A -> B od výšky h, výška v): svislé sloupky a „rybí kost“
  const stitHraz = (A, B, h, v, od = 0.06) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), hh = (u) => h + v * (1 - Math.abs(u - L / 2) / (L / 2));
    tram(A, B, 0, h, L, h, 0.24, od); tram(A, B, L / 2, h, L / 2, h + v - 0.2, 0.2, od);
    tram(A, B, 0.1, h + 0.1, L / 2, h + v - 0.05, 0.24, od); tram(A, B, L - 0.1, h + 0.1, L / 2, h + v - 0.05, 0.24, od);
    for (const f of [0.22, 0.36]) { tram(A, B, L * f, h, L * f, hh(L * f) - 0.15, 0.17, od); tram(A, B, L * (1 - f), h, L * (1 - f), hh(L * (1 - f)) - 0.15, 0.17, od); }
    for (let z = h + 1.2; z < h + v - 1.0; z += 1.1) {               // rybí kost ke středovému sloupku
      const u = Math.min(L / 2 - 0.4, L / 2 * (z - 0.8 - h) / v + 0.45);
      tram(A, B, u, z - 0.8, L / 2, z + 0.2, 0.15, od); tram(A, B, L - u, z - 0.8, L / 2, z + 0.2, 0.15, od);
    }
    tram(A, B, 0, h + 1.8, L, h + 1.8, 0.18, od);
  };
  const okno = (A, B, poz, rady, o = {}) => K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: o.w ?? 1.15, rady, sklo: SKLO, ram: o.ram === undefined ? DEK : o.ram, ramS: 0.13, pricle: RAM, parapet: o.parapet ?? true, od: o.od ?? 0.05, oblouk: o.oblouk, sviti: 0.3 });
  const balkon = (A, B, u, w, h, hl, col = HRAZ) => {
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), G = F.sub(...usek(A, B, u), ang);
    K.box(G, -w / 2, w / 2, -hl, 0, h - 0.25, h, DEK);
    K.balustrada(G, [-w / 2, -hl + 0.08], [w / 2, -hl + 0.08], h, 0.95, col, { krok: 0.22, sokl: false });
    K.balustrada(G, [-w / 2 + 0.08, 0], [-w / 2 + 0.08, -hl + 0.08], h, 0.95, col, { krok: 0.22, sokl: false });
    K.balustrada(G, [w / 2 - 0.08, -hl + 0.08], [w / 2 - 0.08, 0], h, 0.95, col, { krok: 0.22, sokl: false });
  };

  // ===== 1) hmota: kamenné podnoží, omítka, římsy =====
  K.hranol(F, P, K.dno, 1.3, SOKL, { vicko: false });
  K.hranol(F, P, 1.3, E, ZED, { vicko: false });
  K.rimsa(F, P, 1.2, 0.25, 0.12, ZED2);
  K.rimsa(F, P, 4.75, 0.25, 0.1, DEK);
  K.rimsa(F, P, 8.3, 0.22, 0.08, DEK);
  K.rimsa(F, P, E - 0.3, 0.3, 0.35, DEK);

  // ===== 2) okna na všech hranách (hlavní fasády výše dostanou detaily navíc) =====
  for (const e of K.hrany(F, P)) {
    if (e.L < 2.2 || e.soused > 0.5) continue;
    const n = Math.max(1, Math.round(e.L / 3.0)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    const vid = e.divak > -0.2, w = e.L < 3.5 ? Math.min(1.0, e.L * 0.4) : 1.15;
    okno(e.A, e.B, poz, R.slice(0, 3), { w, ram: vid ? DEK : null, parapet: vid });
    okno(e.A, e.B, poz, [R[3]], { w, ram: null, parapet: false });
    if (e.L > 3.5) K.okna(F, e.A, e.B, { pozice: poz, pocet: n, sirka: w * 0.6, rady: [[0.35, 0.95]], sklo: SKLO, ram: null, parapet: false, sviti: 0.1 });   // sklepní okénka
  }

  // ===== 3) jižní křídlo: hrázděný štít k JZ, arkýř na JV =====
  const SJ0 = -0.5, SJ1 = 12.12, TJ0 = -0.1, TJ1 = 9.6, VJ = 7.2;
  {
    const A = [SJ1, -0.11], B = [12.44, 9.56];                            // JZ štítová zeď (vnějšek +s)
    hrazdeni(A, B, R[3][0] - 0.6, E, 1.25, [3.4, 6.3]);
    balkon(A, B, 4.85, 4.4, R[3][0] - 0.5, 0.9);
    K.stit(F, A, B, E - 0.05, VJ, ZED, 'troj', { tl: 0.3, od: -0.15, rimsa: false });
    stitHraz(A, B, E, VJ - 0.3, 0.2);
    okno(A, B, [4.0, 5.7], [[E + 0.6, E + 2.2]], { w: 0.9, ram: HRAZ, parapet: false, od: 0.22 });
  }
  // arkýř na JV fasádě u jižního rohu (od 1. patra hrázděný)
  {
    const s0 = 8.3, s1 = 12.4, t0 = 9.2, t1 = 10.72, H = E - 0.4;
    const Q = [[s0, t0], [s1, t0], [s1, t1 - 0.6], [s1 - 0.6, t1], [s0 + 0.6, t1], [s0, t1 - 0.6]];
    K.hranol(F, Q, K.dno, 1.3, SOKL, { vicko: false });
    K.hranol(F, Q, 1.3, H, ZED, { vicko: false });
    for (const e of K.hrany(F, Q)) {
      if (e.n[1] < 0.3 || e.L < 0.5) continue;
      okno(e.A, e.B, [e.L / 2], R, { w: Math.min(1.25, e.L * 0.55), od: 0.06 });
      hrazdeni(e.A, e.B, R[2][1] + 0.3, H, 0.8, [e.L / 2]);
      K.okna(F, e.A, e.B, { pozice: [e.L / 2], pocet: 1, sirka: e.L * 0.75, rady: [[R[3][0] - 1.1, R[3][0] - 0.3]], sklo: HRAZ, ram: null, parapet: false, sviti: 0, od: 0.08 });
    }
    K.rimsa(F, Q, H - 0.2, 0.25, 0.25, DEK);
    K.valba(F, s0 + 0.1, s1 - 0.1, t0 - 0.4, t1 - 0.1, H, 1.1, PLECH, { presah: 0.25, tasky: false });
    // hrázděný vikýř nad arkýřem
    K.vikyr(F, (s0 + s1) / 2, 8.8, 0, 2.2, 1.6, E + 0.6, 2.2, ZED, TASKY2, { ram: HRAZ });
  }

  // ===== 4) střední část (k JZ ustoupená) s menším štítem a úzkým rizalitem s nástavcem =====
  const SM0 = -0.5, SM1 = 8.49, TM0 = -8.0, TM1 = 0.2, VM = 5.6;
  {
    const A = [8.19, -7.85], B = [8.49, -0.1];
    hrazdeni(A, B, R[3][0] - 0.6, E, 1.2, [2.2, 5.6]);
    K.stit(F, A, B, E - 0.05, VM, ZED, 'troj', { tl: 0.3, od: -0.15, rimsa: false });
    stitHraz(A, B, E, VM - 0.3, 0.2);
    for (const h of [R[1][0] - 0.4, R[2][0] - 0.4]) balkon(A, B, 5.6, 2.6, h, 1.1);
    // úzký rizalit u SZ nároží (nástavec nad okapem se štítkem)
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), G = F.sub(...usek(A, B, 1.5), ang);
    K.box(G, -1.25, 1.25, -0.45, 0.6, K.dno, E + 3.4, ZED);
    K.box(G, -1.4, 1.4, -0.6, 0.7, E + 3.4, E + 3.7, DEK);
    K.stit(G, [1.25, -0.45], [-1.25, -0.45], E + 3.7, 1.0, ZED, 'troj', { tl: 1.0, od: -0.05, lem: DEK });
    K.okna(G, [1.25, -0.45], [-1.25, -0.45], { pocet: 1, sirka: 0.9, rady: [[E + 0.8, E + 2.6]], oblouk: 'pul', sklo: SKLO, ram: DEK, ramS: 0.12, parapet: false, od: 0.05 });
  }

  // ===== 5) JV fasáda: štítový rizalit s kulatým okénkem, válcová věž =====
  {
    const s0 = -0.9, s1 = 2.2, t1 = 10.72, A = [s1, t1], B = [s0, t1];
    K.box(F, s0, s1, 9.0, t1, K.dno, 1.3, SOKL);
    K.box(F, s0, s1, 9.0, t1, 1.3, E + 1.2, ZED);
    okno(A, B, [1.55], R, { w: 1.3 });
    for (const h of [R[2][0] - 0.4, R[3][0] - 0.4]) balkon(A, B, 1.55, 2.8, h, 0.8, '#3a3430');
    K.stit(F, A, B, E + 1.2, 3.6, ZED, 'troj', { tl: 2.0, od: -1.9, lem: DEK });
    K.sedlo(F, s0, s1, 7.6, t1, E + 1.2, 3.4, TASKY, { osa: 't', presah: 0.25, stit: false });
    K.okna(F, A, B, { pozice: [1.55], pocet: 1, sirka: 0.7, rady: [[E + 2.5, E + 3.15]], oblouk: 'pul', sklo: SKLO, ram: DEK, ramS: 0.12, parapet: false, od: 0.15 });
    // vstupní terasa se schodištěm před rizalitem
    K.box(F, -3.5, 2.6, t1, t1 + 2.2, K.dno, 1.3, SOKL, { top: '#a39a8a' });
    K.balustrada(F, [2.6, t1 + 2.1], [-3.5, t1 + 2.1], 1.3, 0.9, '#3a3430', { krok: 0.25, sokl: false });
  }
  {
    const s = -2.55, t = 8.4, r = 2.0, H1 = E + 3.6;
    const O = Array.from({ length: 12 }, (_, i) => [s + Math.cos(i / 12 * Math.PI * 2) * r, t + Math.sin(i / 12 * Math.PI * 2) * r]);
    K.hranol(F, O, K.dno, 1.3, SOKL, { vicko: false });
    K.hranol(F, O, 1.3, H1, ZED, { vicko: false });
    K.rimsa(F, O, 4.75, 0.25, 0.1, DEK); K.rimsa(F, O, 8.3, 0.22, 0.08, DEK);
    K.rimsa(F, O, E - 0.3, 0.3, 0.2, DEK); K.rimsa(F, O, H1 - 0.35, 0.35, 0.3, DEK);
    K.hrany(F, O).forEach((e, i) => {
      if (e.n[1] < 0.2 && e.n[0] > -0.5) return;                    // do domu
      if (i % 2 === 0) okno(e.A, e.B, [e.L / 2], R.slice(1), { w: 0.85, od: 0.05 });
      okno(e.A, e.B, [e.L / 2], [[E + 0.7, E + 2.3]], { w: 0.6, oblouk: 'pul', ram: DEK, parapet: false });
    });
    K.jehlan(F, s, t, r + 0.45, 0.01, H1, H1 + 5.6, 12, TASKY, { rot: 0 });
    K.koule(F, s, t, H1 + 5.4, 0.22, '#3a3d40');
    K.box(F.sub(s, t), -0.04, 0.04, -0.04, 0.04, H1 + 5.7, H1 + 6.6, '#3a3d40');
  }

  // ===== 6) SV křídlo: červené poslední patro, hrázděný příčný štít k JV =====
  {
    const A = [-1.95, 5.46], B = [-12.35, 5.47];                     // JV zeď SV křídla
    K.okna(F, A, B, { pocet: 1, pozice: [5.2], sirka: 10.4, rady: [[R[3][0] - 0.7, E - 0.3]], sklo: CERV, ram: null, parapet: false, sviti: 0, od: 0.03 });
    okno(A, B, [1.6, 4.2, 7.0, 9.0], [R[3]], { w: 1.15, ram: null, parapet: false, od: 0.07 });
    K.stit(F, [-6.4, 5.47], B, E - 0.05, 6.4, ZED, 'troj', { tl: 0.3, od: -0.15, rimsa: false });
    stitHraz([-6.4, 5.47], B, E, 6.1, 0.2);
    K.sedlo(F, -12.35, -6.4, -2.0, 5.47, E, 6.4, TASKY, { osa: 't', presah: 0.4, stit: false });
    okno([-6.4, 5.47], B, [2.95], [[E + 1.0, E + 2.6]], { w: 1.2, ram: HRAZ, parapet: false, od: 0.22 });
    // SZ fasáda (k divákovi z boku): hrázděné pásmo pod okapem, dřevěné balkony
    const C = [-11.77, -10.35], D = [-1.72, -10.4];
    hrazdeni(C, D, R[3][0] - 0.6, E, 1.4, [1.7, 5.0, 8.3]);
    for (const h of [R[1][0] - 0.4, R[2][0] - 0.4]) balkon(C, D, 5.0, 3.0, h, 1.0);
  }

  // ===== 7) střechy =====
  K.sedlo(F, -12.35, SM0, -10.4, 5.46, E, 7.9, TASKY, { valba: [4.5, 0], presah: 0.45, stit: false });       // hlavní (SV) hmota
  K.sedlo(F, SM0, SM1, TM0, TM1, E, VM, TASKY, { presah: 0.4, stit: false });                               // střední část
  K.sedlo(F, SJ0, SJ1, TJ0, TJ1, E, VJ, TASKY, { presah: 0.45, stit: false });                              // jižní křídlo
  // vikýře
  K.vikyr(F, -8.5, -10.0, Math.PI, 1.5, 1.6, E + 0.8, 1.7, ZED, TASKY2, { ram: DEK });
  K.vikyr(F, -4.0, -10.0, Math.PI, 1.5, 1.6, E + 0.8, 1.7, ZED, TASKY2, { ram: DEK });
  K.vikyr(F, 4.5, 9.2, 0, 1.4, 1.5, E + 1.0, 1.6, ZED, TASKY2, { ram: DEK });
  K.vikyr(F, -4.5, 4.9, 0, 1.4, 1.5, E + 1.6, 1.6, ZED, TASKY2, { ram: DEK });
  // zdobené cihlové komíny se žlutými poli
  const komin = (s, t, h0, h1) => {
    const G = F.sub(s, t);
    K.box(G, -0.65, 0.65, -0.5, 0.5, h0, h1, CIHLA);
    K.box(G, -0.4, 0.4, -0.52, 0.52, h1 - 1.9, h1 - 0.6, ZED2);
    K.box(G, -0.52, 0.52, -0.4, 0.4, h1 - 1.9, h1 - 0.6, ZED2);
    K.box(G, -0.8, 0.8, -0.65, 0.65, h1, h1 + 0.3, CIHLA, { top: '#3b3533' });
  };
  komin(3.2, 4.8, E + 3.0, 23.8);
  komin(-6.0, -1.0, E + 4.0, 25.0);
  komin(-10.0, 0.5, E + 3.0, 23.6);
  komin(5.5, -4.5, E + 2.5, 22.4);
}
