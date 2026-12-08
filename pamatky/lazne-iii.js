// Lázně III (Kurhaus, Mlýnské nábřeží 507), Renner, Hain a Labitzky 1864–1866, raný historismus (okrouhlý oblouk, „anglická gotika“).
// Rámec K.F: s podél nábřeží (+s = k SSZ, k Vojenskému lázeňskému ústavu; −s = k Mlýnské kolonádě), t napříč
// (−t = VSV, průčelí k Teplé; +t = ZJZ, zadní strana do svahu = strana k divákovi mapy).
// Hmoty podle ortofota a laseru: dlouhé průčelní a zadní křídlo s nízkými valbami (hřeben laser ~11.7 m), mezi nimi zasklené
// dvorky, vysoký střední rizalit s fiálami (laser 15.7 m), krajní pavilony s fiálami (laser 14.1 / 14.3 m).
// Za budovou do svahu (stejné oid v datech): nízká přístavba na jižním konci a parkoviště (na ortofotu auta).
// Terén mapy klesá podél nábřeží k SSZ o ~7 m: římsy jsou vodorovné, okna v přízemí se vynechávají tam, kde je terén výš.
export default function (M, K) {
  const ZED = '#ddd2ba', TRIM = '#ece4d1', SOKL = '#a99f8b', ROOF = '#5d636b', ROOF2 = '#545a62', SKLO = '#45515e', DVUR = '#7b6c58';
  const ASF = '#6b6c6a', RAM = '#4f4136';
  const F = K.F;
  const rect = (s0, s1, t0, t1) => [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
  const H0 = 0.3;                                    // podlaha přízemí (terén průčelí uprostřed)
  const EW = H0 + 10.8, EP = H0 + 12.8, EC = H0 + 15.0;

  const pas = (A, B, h, v, od, col) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    const Q = (P, k, z) => [P[0] + n[0] * k, P[1] + n[1] * k, z];
    K.quad('X', F, Q(A, od, h), Q(B, od, h), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', F, Q(A, 0, h + v), Q(B, 0, h + v), Q(B, od, h + v), Q(A, od, h + v), col);
  };
  // okna po jednom: řada se vynechá, kde terén před zdí sahá nad parapet
  const okna = (A, B, rady, o = {}) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 1.5) return;
    const d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]], sp = o.sp ?? 2.8, w = o.sirka ?? 1.3, okr = o.okraj ?? 1.0;
    const cnt = o.pocet ?? Math.max(1, Math.floor((L - 2 * okr + sp - w) / sp)), u0 = (L - sp * (cnt - 1)) / 2;
    const poz = o.pozice || Array.from({ length: cnt }, (_, i) => u0 + i * sp);
    for (const u of poz) {
      const ter = K.vyskaF(F, A[0] + d[0] * u + n[0] * 1.0, A[1] + d[1] * u + n[1] * 1.0);
      const rr = rady.filter(([h0]) => h0 > ter + 0.4);
      if (rr.length) K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: w, rady: rr, oblouk: o.oblouk ?? 'pul', sklo: SKLO, ram: o.ram === undefined ? TRIM : o.ram, ramS: 0.14, parapet: false, pricle: o.pricle ?? false });
    }
  };
  // fiála (štíhlá hranolová věžička s jehlanovou stříškou) – charakteristické „komíny“ na nárožích rizalitů
  const fiala = (s, t, h0, h1, w = 0.9) => {
    K.box(F.sub(s, t), -w / 2, w / 2, -w / 2, w / 2, h0, h1, TRIM);
    K.box(F.sub(s, t), -w / 2 - 0.12, w / 2 + 0.12, -w / 2 - 0.12, w / 2 + 0.12, h1, h1 + 0.25, TRIM);
    K.jehlan(F, s, t, (w / 2 + 0.05) * Math.SQRT2, 0.02, h1 + 0.25, h1 + 0.9, 4, ROOF2);
  };
  // obloukový vlys (Rundbogenfries) pod římsou: v mapě jen tmavší pás s drobnými obloučky naznačenými konzolami
  const vlys = (A, B, h) => { pas(A, B, h, 0.35, 0.12, TRIM); pas(A, B, h - 0.55, 0.18, 0.06, K.sv(ZED, 0.93)); };
  // hmota s fasádou: walls od K.dno, sokl, kordon, okna podle stran
  function blok(P, E, patra, o = {}) {
    K.hranol(F, P, K.dno, H0 + 0.9, SOKL, { vicko: false });
    K.hranol(F, P, H0 + 0.9, E, ZED, { vicko: false });
    K.rimsa(F, P, E - 0.5, 0.5, 0.55, TRIM);
    K.rimsa(F, P, H0 + 4.9, 0.3, 0.15, TRIM);
    for (const e of K.hrany(F, P)) {
      if (e.L < 2 || (o.bez && o.bez(e))) continue;
      const vid = e.divak > 0.05 || o.vsude;
      okna(e.A, e.B, patra, { sp: o.sp, sirka: o.sirka, okraj: o.okraj, ram: vid ? TRIM : null, pricle: vid ? RAM : false });
      if (vid) { vlys(e.A, e.B, E - 1.1); pas(e.A, e.B, H0 + 5.5, 0.18, 0.08, TRIM); }
    }
  }
  const pWing = [[H0 + 1.4, H0 + 3.8], [H0 + 6.1, H0 + 8.5]];

  // ======== 1) hlavní budova ========
  // průčelní křídlo k Teplé a zadní křídlo do svahu (2 podlaží, nízké valby)
  const FW = rect(-35.6, 35.6, -25.0, -13.0), BW = rect(-35.6, 35.6, -3.2, 7.2);
  blok(FW, EW, pWing, { bez: (e) => e.n[1] > 0.9 });
  blok(BW, EW, pWing, { bez: (e) => e.n[1] < -0.9 });
  K.valba(F, -35.6, 35.6, -25.0, -13.0, EW, 2.0, ROOF, { presah: 0.4 });
  K.valba(F, -35.6, 35.6, -3.2, 7.2, EW, 1.8, ROOF, { presah: 0.4 });
  // mezi křídly: nižší spojovací trakty s plochou střechou a dva zasklené dvorky (ortofoto: hnědé světlíky)
  {
    const P = rect(-35.6, 35.6, -13.0, -3.2), h = EW - 1.4;
    K.hranol(F, P, H0, h, ZED, { vicko: ROOF2, vickoBuf: 'R' });
    for (const [s0, s1] of [[-24.5, -10.0], [10.5, 30.0]]) {
      K.hranol(F, rect(s0, s1, -11.2, -4.6), h, h + 0.5, TRIM, { vicko: false });
      K.sedlo(F, s0, s1, -11.2, -4.6, h + 0.5, 1.1, DVUR, { osa: 's', presah: 0.05, tasky: false, stit: TRIM });
    }
  }

  // střední rizalit: přízemí se vstupy, dvě vysoká patra obloukových oken, atika s nápisem LÁZNĚ III, fiály
  {
    const P = rect(-10.7, 11.1, -27.2, 7.4);
    const pC = [[H0 + 1.4, H0 + 4.2], [H0 + 6.2, H0 + 10.0], [H0 + 11.2, H0 + 13.0]];
    blok(P, EC, pC, { sp: 3.0, sirka: 1.5, bez: (e) => e.n[1] < -0.9 });
    K.valba(F, -10.7, 11.1, -27.2, 7.4, EC, 2.4, ROOF, { osa: 't', presah: 0.4 });
    // průčelí k Teplé: vyšší střední část (3 osy) s atikou a štítkem, nápis, balkon
    const A = [-10.7, -27.2], B = [11.1, -27.2];
    K.profil(F, [-5.2, -27.2], [5.6, -27.2], [[0, EC - 0.6], [10.8, EC - 0.6], [10.8, EC + 1.2], [7.4, EC + 1.2], [5.4, EC + 2.3], [3.4, EC + 1.2], [0, EC + 1.2]], 0.5, TRIM, { od: -0.3 });
    K.profil(F, [-3.2, -27.3], [3.6, -27.3], [[0, H0 + 13.6], [6.8, H0 + 13.6], [6.8, H0 + 14.4], [0, H0 + 14.4]], 0.08, '#bfb294', { od: 0 });   // deska s nápisem
    K.box(F, -3.0, 3.4, -28.4, -27.2, H0 + 5.2, H0 + 5.5, TRIM);
    K.balustrada(F, [-3.0, -28.3], [3.4, -28.3], H0 + 5.5, 0.9, '#5a4a3c', { krok: 0.35, sokl: false });
    for (const u of [8.2, 10.9, 13.6]) K.dvere(F, A, B, u, 1.6, H0 + 3.6, { h0: H0, barva: RAM, ram: TRIM, oblouk: 'pul' });
    okna(A, B, [[H0 + 1.4, H0 + 4.2]], { pozice: [2.9, 18.9], sirka: 1.5 });
    okna(A, B, pC.slice(1), { pozice: [2.9, 8.2, 10.9, 13.6, 18.9], sirka: 1.5, pricle: RAM });
    vlys(A, B, EC - 1.1);
    K.pilastry(F, A, B, [0.35, 5.5, 16.3, 21.45], 0.8, 0.25, H0 + 0.9, EC - 0.5, TRIM);
    for (const s of [-10.7, -5.2, 5.6, 11.1]) fiala(s, -27.2, EC - 1.5, EC + (Math.abs(s) < 6 ? 3.4 : 2.4), Math.abs(s) < 6 ? 1.0 : 0.85);
    for (const s of [-10.7, 11.1]) fiala(s, 7.4, EC - 1.5, EC + 2.4, 0.85);
  }

  // krajní pavilony (jižní s novějším vstupem od kolonády, severní), fiály na nárožích
  for (const [s0, s1, t0, t1] of [[-46.0, -35.6, -26.0, 7.2], [35.6, 46.0, -25.0, 5.8]]) {
    const P = rect(s0, s1, t0, t1);
    const pP = [[H0 + 1.4, H0 + 3.8], [H0 + 6.1, H0 + 8.9], [H0 + 10.0, H0 + 11.4]];
    blok(P, EP, pP, { sp: 2.7 });
    K.valba(F, s0, s1, t0, t1, EP, 2.2, ROOF, { osa: 't', presah: 0.4 });
    for (const [s, t] of [[s0, t0], [s1, t0], [s0, t1], [s1, t1]]) fiala(s, t, EP - 1.2, EP + 2.2);
    K.rimsa(F, P, H0 + 9.4, 0.25, 0.12, TRIM);
  }
  // jižní čelo (k kolonádě, vidět z mapy): vstup z roku 1891 a štítek
  {
    const A = [-46.0, 7.2], B = [-46.0, -26.0];
    const ter = K.vyskaF(F, -47, -10);
    K.dvere(F, A, B, 17.2, 2.4, Math.max(ter, H0) + 3.6, { h0: Math.max(ter, H0), barva: RAM, ram: TRIM, oblouk: 'pul' });
    K.profil(F, [-46.0, -5.6], [-46.0, -14.8], [[0, EP - 0.5], [9.2, EP - 0.5], [9.2, EP + 0.9], [6.2, EP + 0.9], [4.6, EP + 2.0], [3.0, EP + 0.9], [0, EP + 0.9]], 0.5, TRIM, { od: -0.3 });
  }
  // komíny na hřebenech
  for (const s of [-28, -18, 18, 28]) for (const t of [-19.0, 2.0]) K.box(F.sub(s, t), -0.4, 0.4, -0.5, 0.5, EW + 1.0, EW + 3.0, '#b9ad97', { top: '#4a4743' });

  // ======== 2) za budovou do svahu ========
  // nízká přístavba na jižním konci (pod stromy), stupňovitě podle svahu
  for (const [s0, s1] of [[-44.7, -34.5], [-34.5, -24.0]]) {
    const P = rect(s0, s1, 7.2, 25.2);
    let hm = -1e9; for (const [s, t] of P) hm = Math.max(hm, K.vyskaF(F, s, t));
    const h = hm + 3.2;
    K.hranol(F, P, K.dno, h, ZED, { vicko: '#6f736f' });
    K.rimsa(F, P, h - 0.35, 0.35, 0.25, TRIM);
    for (const e of K.hrany(F, P)) if (e.divak > 0.05 && e.L > 4) okna(e.A, e.B, [[h - 2.6, h - 0.8]], { oblouk: 0, sp: 3.0, sirka: 1.2 });
  }
  // parkoviště za budovou (ortofoto: řady aut), asfalt sledující terén, opěrná zídka k ulici dole
  {
    const pruhy = [[-24.0, -11.3, 10.4, 27.0], [-11.3, 25.5, 10.6, 21.6], [25.5, 33.6, 10.9, 16.0]];
    for (const [s0, s1, t0, t1] of pruhy) {
      const n = Math.ceil((s1 - s0) / 4);
      for (let i = 0; i < n; i++) {
        const a = s0 + (s1 - s0) * i / n, b = s0 + (s1 - s0) * (i + 1) / n, z = (s, t) => K.vyskaF(F, s, t) + 0.12;
        K.quad('X', F, [a, t0, z(a, t0)], [b, t0, z(b, t0)], [b, t1, z(b, t1)], [a, t1, z(a, t1)], ASF);
      }
    }
    // zídka podél uličky mezi budovou a parkovištěm (t = 10.4)
    for (let s = -24; s < 33.6; s += 4) { const b = Math.min(33.6, s + 4), z = (q) => K.vyskaF(F, q, 10.4); K.quad('X', F, [b, 10.35, z(b) - 0.6], [s, 10.35, z(s) - 0.6], [s, 10.35, z(s) + 0.9], [b, 10.35, z(b) + 0.9], '#bdb39f'); }
    // auta
    const barvy = ['#3d4c63', '#8a8f94', '#e8e6e0', '#5b2a2a', '#2a2b2e', '#a7a9ab'];
    let k = 0;
    for (let s = -21; s < 32; s += 2.6) for (const t of [13.0, 18.6]) {
      if (K.hash(s * 1.3, t) < 0.3 || (t > 16 && (s < -10 || s > 24))) continue;
      const z = K.vyskaF(F, s, t) + 0.12;
      K.box(F.sub(s, t), -0.9, 0.9, -2.1, 2.1, z, z + 0.75, barvy[k % 6], { top: barvy[k % 6] });
      K.box(F.sub(s, t + 0.2), -0.8, 0.8, -1.1, 1.0, z + 0.75, z + 1.35, '#3b4652');
      k++;
    }
  }
}
