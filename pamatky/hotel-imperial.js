// Hotel Imperial (Libušina 1212), 1912. Model podle fotek z Commons (dnešní stav i pohlednice 1914–1940), ortofota a laseru DMP 1G.
// Rámec K.F: s podél hotelu (+s = k VSV), t napříč (+t = k SSZ, do zahrady s parterem; −t = k údolí a terasám).
// Hmota: dlouhý trakt (s ±61, t −15.4..0.9) se středním vyšším blokem, na koncích šikmá křídla ohnutá do zahrady (konkávní
// zahradní průčelí), na zalomeních velké válcové věže s červenými kuželi a na zahradní straně nižší okrouhlé věžice.
// Výšky nad M.g podle laseru: okap středních traktů ~24.5 m, krajních ~27 m, hřebeny ~31 m, střední blok ~35 m, kupolka ~38 m,
// kužely věží laser zachytil do 40 m (špici míjí) → špice ~44 m.
export default function (M, K) {
  const F = K.F;
  const ZED = '#e6dfcb', RIMSA = '#f2ede0', SOKL = '#bdb39c', PISKOVEC = '#b9a27c';
  const RED = '#ab563b', RED2 = '#9e4d35', TMAVA = '#62615e', KUPOLE = '#5d686c';
  const SKLO = '#4b5868', SKLO2 = '#2f3a47', ZLATO = '#cdb26a';
  const E_MID = 24.5, E_OUT = 27, E_C = 29.5;

  // vodorovný pás (kordon, římsa) na jedné zdi A -> B
  const pas = (G, A, B, h, v, od, col) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    const Q = (P, k, z) => [P[0] + n[0] * k, P[1] + n[1] * k, z];
    K.quad('X', G, Q(A, od, h), Q(B, od, h), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', G, Q(A, 0, h + v), Q(B, 0, h + v), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', G, Q(A, 0, h), Q(B, 0, h), Q(B, od, h), Q(A, od, h), K.sv(col, 0.8));
  };
  // řady oken pater do okapu E (přízemí zvlášť)
  const rady = (E) => { const r = []; for (let h = 5.6; h + 2.0 <= E - 2.2; h += 3.4) r.push([h, h + 2.0]); return r; };
  // fasáda jedné zdi: okna, kordon nad přízemím, hlavní římsa
  const fasada = (G, A, B, E, vid, o = {}) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    if (L < 2.2) return;
    const zp = { rozestup: o.rozestup ?? 3.1, sirka: 1.25, okraj: o.okraj ?? 1.0, sklo: SKLO, parapet: false };
    K.okna(G, A, B, { ...zp, rady: rady(E), ram: vid ? RIMSA : null, ramS: 0.14 });
    if (o.prizemi !== false) K.okna(G, A, B, { ...zp, rady: [[1.3, 3.7]], sirka: 1.6, oblouk: vid ? 'seg' : 0, sklo: SKLO2, ram: vid ? RIMSA : null, ramS: 0.14 });
    pas(G, A, B, 4.4, 0.35, 0.15, RIMSA);
    pas(G, A, B, E - 0.7, 0.7, 0.55, RIMSA);
    if (vid) K.pasy(G, A, B, 0.6, 4.3, 0.7, K.sv(ZED, 0.9));
  };
  const zedAB = (G, A, B, h0, h1, col) => K.quad('X', G, [...A, h0], [...B, h0], [...B, h1], [...A, h1], col);
  const kruh = (r, n, rot = 0) => Array.from({ length: n }, (_, i) => [Math.cos(rot + i / n * Math.PI * 2) * r, Math.sin(rot + i / n * Math.PI * 2) * r]);

  // ===== 1) zdi dlouhého traktu a šikmých křídel po hranách půdorysu z dat (střední blok zvlášť) =====
  const P = K.pudorys(0, F, 0.3);
  for (const e of K.hrany(F, P)) {
    const sm = (e.A[0] + e.B[0]) / 2, tm = (e.A[1] + e.B[1]) / 2;
    if (Math.abs(e.A[0]) < 10.6 && Math.abs(e.B[0]) < 10.6) continue;              // střední blok
    const E = Math.abs(sm) > 38.4 ? E_OUT : E_MID;
    zedAB(F, e.A, e.B, K.dno, 0.8, SOKL);
    zedAB(F, e.A, e.B, 0.8, E, ZED);
    const vez = tm > 1.2 && Math.abs(sm) > 37.5 && Math.abs(sm) < 46;               // okrouhlé věžice do zahrady – okna mají samy
    if (!vez) fasada(F, e.A, e.B, E, e.divak > 0.05);
  }
  // příčné zdi mezi nižšími a vyššími trakty (nad střechou středních traktů)
  for (const sg of [-1, 1]) {
    const s = sg * 38.4, A = [s, sg < 0 ? 0.9 : -15.4], B = [s, sg < 0 ? -15.4 : 0.9];
    zedAB(F, A, B, E_MID - 1, E_OUT, ZED);
    pas(F, A, B, E_OUT - 0.7, 0.7, 0.4, RIMSA);
  }

  // ===== 2) střechy =====
  // střední trakty: nesouměrné sedlo, k údolí (−t) červené tašky, do zahrady tmavá plechová / skleněná plocha (ortofoto)
  const sedloAsym = (s0, s1, t0, t1, hA, hB, tr, hr) => {
    const p = 0.45, awA = [1, F.P(0, 0, hr)[1], F.P(0, 0, hA)[1], 0];
    K.quad('R', F, [s0, t0 - p, hA - 0.25], [s1, t0 - p, hA - 0.25], [s1, tr, hr], [s0, tr, hr], RED, awA);
    K.quad('R', F, [s1, t1 + p, hB - 0.15], [s0, t1 + p, hB - 0.15], [s0, tr, hr], [s1, tr, hr], TMAVA);
  };
  sedloAsym(-38.4, -10.3, -15.4, 0.9, E_MID, 26.5, -7.0, 31.0);
  sedloAsym(10.3, 38.4, -15.4, 0.9, E_MID, 26.5, -7.0, 31.0);
  // vikýře v červené ploše k údolí
  for (const sg of [-1, 1]) for (let s = 13.6; s < 36; s += 6.2) K.vikyr(F, sg * s, -13.6, Math.PI, 1.6, 1.4, E_MID + 0.6, 1.8, RIMSA, RED2, { ram: RIMSA });
  // krajní trakty: mansarda (valbové konce)
  K.mansarda(F, -60.6, -38.4, -15.9, 0.9, E_OUT, 3.0, 2.0, 1.6, RED, { horni: RED2 });
  K.mansarda(F, 38.4, 60.6, -15.9, 0.9, E_OUT, 3.0, 2.0, 1.6, RED, { horni: RED2 });
  // šikmá křídla do zahrady: valba (rámec natočený o ±135°)
  for (const sg of [-1, 1]) {
    const d0 = 35, d1 = 57.65, n0 = -44.05, n1 = -28.85, dc = (d0 + d1) / 2, nc = (n0 + n1) / 2;
    const sc = sg * (-dc + nc) / Math.SQRT2, tc = (dc + nc) / Math.SQRT2;
    const GA = F.sub(sc, tc, sg < 0 ? 3 * Math.PI / 4 : Math.PI / 4);
    const hl = (d1 - d0) / 2, hw = (n1 - n0) / 2;
    K.valba(GA, -hl, hl, -hw, hw, E_OUT, 4.6, RED, { presah: 0.4 });
    // vikýře na čele křídla (+s v rámci GA = konec křídla)
    for (const q of [-3.2, 3.2]) K.vikyr(GA, hl - 1.3, q, -Math.PI / 2, 1.6, 1.4, E_OUT + 0.5, 1.8, RIMSA, RED2, { ram: RIMSA });
  }

  // ===== 3) střední blok (vyšší, kupolka), zahradní pavilon se segmentovým štítem, lodžie a portikus =====
  {
    const s0 = -10.3, s1 = 9.9, t0 = -17.4, t1 = 5.0;
    const Pc = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
    K.hranol(F, Pc, K.dno, E_C, ZED, { vicko: false });
    for (const e of K.hrany(F, Pc)) if (e.n[0] === 0 || Math.abs(e.n[0]) < 0.5) fasada(F, e.A, e.B, E_C, e.divak > 0.05, { rozestup: 2.9 });
    // boky středního bloku nad střechou traktů
    for (const [A, B] of [[[s0, t1], [s0, t0]], [[s1, t0], [s1, t1]]]) {
      K.okna(F, A, B, { rady: [[25.2, 27.2]], rozestup: 3.0, sirka: 1.2, sklo: SKLO, ram: RIMSA, ramS: 0.14, parapet: false, okraj: 2 });
      pas(F, A, B, E_C - 0.7, 0.7, 0.55, RIMSA);
    }
    K.mansarda(F, s0, s1, t0, t1, E_C, 3.4, 2.0, 2.0, RED, { horni: RED2 });
    // arkýř k údolí (balkony)
    const Pb = [[-3.5, -19.4], [3.2, -19.4], [3.2, -17.4], [-3.5, -17.4]];
    K.hranol(F, Pb, K.dno, E_C - 1.2, ZED, { vicko: RIMSA });
    fasada(F, [-3.5, -19.4], [3.2, -19.4], E_C - 1.2, true, { rozestup: 2.2, okraj: 1.0 });
    for (let h = 8.2; h < 26; h += 3.4) K.box(F, -4.0, 3.7, -20.3, -19.4, h - 0.25, h, RIMSA);
    K.balustrada(F, [-3.5, -19.6], [3.2, -19.6], E_C - 1.2, 0.9, RIMSA, { krok: 0.6 });
    // kupolka s lucernou a stožárem (ortofoto: tmavá báň uprostřed, laser ~37 m)
    const ks = -1.0, kt = -6.0, hk = E_C + 3.4 + 0.8;
    K.valec(F, ks, kt, 3.4, hk - 1.4, hk + 1.0, 12, ZED);
    K.rimsa(F.sub(ks, kt), kruh(3.4, 12), hk + 0.7, 0.35, 0.25, RIMSA);
    K.kupole(F, ks, kt, 3.7, hk + 1.05, 2.6, KUPOLE, { n: 12, m: 5, buf: 'R' });
    K.valec(F, ks, kt, 0.9, hk + 3.5, hk + 5.0, 8, RIMSA);
    K.jehlan(F, ks, kt, 1.1, 0.05, hk + 5.0, hk + 5.8, 8, KUPOLE);
    K.box(F.sub(ks, kt), -0.06, 0.06, -0.06, 0.06, hk + 5.8, hk + 8.8, '#d8d6cf');

    // zahradní pavilon (foto 01, 02): vyšší střed se segmentovým štítem
    const pv0 = -5.0, pv1 = 4.5, pt1 = 8.1, Hp = 31.0;
    const Pp = [[pv0, t1], [pv1, t1], [pv1, pt1], [pv0, pt1]];
    K.hranol(F, Pp, K.dno, Hp, ZED, { vicko: false });
    K.okna(F, [pv1, pt1], [pv0, pt1], { rady: [...rady(Hp - 1.5).filter((r) => r[0] > 10), [Hp - 4.6, Hp - 2.6]], pocet: 3, sirka: 1.3, okraj: 2.0, sklo: SKLO, ram: RIMSA, ramS: 0.15, parapet: false });
    K.pilastry(F, [pv1, pt1], [pv0, pt1], [0.5, 9.0], 0.9, 0.3, 9.0, Hp - 0.6, RIMSA);
    pas(F, [pv1, pt1], [pv0, pt1], Hp - 0.6, 0.6, 0.5, RIMSA);
    K.stit(F, [pv1, pt1 + 0.2], [pv0, pt1 + 0.2], Hp, 3.4, ZED, 'pul', { tl: 0.6, lem: RIMSA });
    K.okna(F, [pv1, pt1 + 0.3], [pv0, pt1 + 0.3], { rady: [[Hp + 0.6, Hp + 1.6]], pocet: 1, sirka: 1.4, oblouk: 'pul', sklo: SKLO, ram: RIMSA, parapet: false });
    K.sedlo(F, pv0, pv1, t1 - 3, pt1, Hp, 3.4, RED, { osa: 't', presah: 0.2, valba: [1.5, 0], stit: false });
    // nápis HOTEL IMPERIAL (tmavá páska pod štítem)
    K.box(F, -3.2, 2.7, pt1, pt1 + 0.12, Hp - 1.9, Hp - 1.45, '#8c7a55');
    // lodžie po stranách pavilonu (zahradní strana, laser ~22 m)
    for (const [a0, a1] of [[s0, pv0], [pv1, s1]]) {
      const Pl = [[a0, t1], [a1, t1], [a1, pt1], [a0, pt1]];
      K.hranol(F, Pl, K.dno, 22.0, ZED, { vicko: '#b8ae98' });
      K.okna(F, [a1, pt1], [a0, pt1], { rady: rady(22.0).concat([[19.0, 20.6]]).slice(1), pocet: 1, sirka: 3.6, sklo: SKLO2, ram: null, parapet: false });
      for (let h = 8.6; h < 22; h += 3.4) K.box(F, a0 + 0.3, a1 - 0.3, pt1, pt1 + 0.25, h - 0.95, h - 0.1, RIMSA);
      K.balustrada(F, [a1, pt1 - 0.1], [a0, pt1 - 0.1], 22.0, 0.9, RIMSA, { krok: 0.7 });
    }
    // portikus se sloupy a terasou nad ním, pískovcová podnož se schodištěm do zahrady (foto 01, 02)
    const Hb = 3.6, Ht = 9.0;
    K.hranol(F, [[-9.5, pt1], [9.0, pt1], [9.0, 13.4], [-9.5, 13.4]], K.dno, Hb, PISKOVEC, { vicko: '#cfc6b2' });
    K.pasy(F, [9.0, 13.4], [-9.5, 13.4], 0, Hb, 0.6, K.sv(PISKOVEC, 0.85));
    K.dvere(F, [9.0, 13.4], [-9.5, 13.4], 5.4, 1.6, 2.6, { oblouk: 'pul', barva: '#3a3530', ram: K.sv(PISKOVEC, 0.9), ramS: 0.2 });
    K.dvere(F, [9.0, 13.4], [-9.5, 13.4], 13.1, 1.6, 2.6, { oblouk: 'pul', barva: '#3a3530', ram: K.sv(PISKOVEC, 0.9), ramS: 0.2 });
    for (const sg of [-1, 1]) {
      const sx = sg < 0 ? -9.5 : 9.0, G = F.sub(sx, 13.4, 0);
      K.box(G, sg < 0 ? -3.4 : 0, sg < 0 ? 0 : 3.4, -5.3, 0, 0, 1.2, PISKOVEC);
      K.box(G, sg < 0 ? -2.4 : 0, sg < 0 ? 0 : 2.4, -5.3, -1.0, 1.2, 2.4, PISKOVEC);
      K.box(G, sg < 0 ? -1.2 : 0, sg < 0 ? 0 : 1.2, -5.3, -2.0, 2.4, Hb, PISKOVEC);
    }
    K.balustrada(F, [-9.5, 13.3], [9.0, 13.3], Hb, 0.9, RIMSA, { krok: 0.6 });
    K.box(F, pv0, pv1, pt1, 11.6, Ht - 0.9, Ht, RIMSA);
    K.box(F, pv0 + 0.3, pv1 - 0.3, pt1, 11.3, Hb, Hb + 0.05, '#7a7062');
    K.sloupy(F, [pv0 + 0.5, 11.1], [pv1 - 0.5, 11.1], 4, Hb, Ht - 0.9, 0.35, RIMSA);
    K.balustrada(F, [pv1, 11.5], [pv0, 11.5], Ht, 0.9, RIMSA, { krok: 0.6 });
    K.balustrada(F, [pv0, pt1], [pv0, 11.5], Ht, 0.9, RIMSA, { krok: 0.6 });
    K.balustrada(F, [pv1, 11.5], [pv1, pt1], Ht, 0.9, RIMSA, { krok: 0.6 });
  }

  // ===== 4) věže: velké válcové s kuželem (laser: vrcholy 39–40 m) a nižší okrouhlé věžice do zahrady =====
  const vez = (s, t, r, h0, h1, rady_, o = {}) => {
    const G = F.sub(s, t, 0), Pk = kruh(r, 12);
    K.hranol(G, Pk, h0, h1, ZED, { vicko: false });
    const kd = G.kDivakovi;
    for (const e of K.hrany(G, Pk)) {
      const vid = e.n[0] * kd[0] + e.n[1] * kd[1] > -0.2;
      K.okna(G, e.A, e.B, { rady: rady_, pocet: 1, sirka: 0.95, sklo: SKLO, ram: vid ? RIMSA : null, ramS: 0.12, parapet: false, vynech: o.vynech && o.vynech(e) ? [0] : null });
    }
    K.rimsa(G, Pk, h1 - 0.7, 0.7, 0.45, RIMSA);
    if (o.kordon) K.rimsa(G, Pk, 4.4, 0.35, 0.15, RIMSA);
    return G;
  };
  for (const [s, t] of [[-47.5, -2.5], [48.5, -3.0]]) {
    vez(s, t, 4.6, E_OUT - 2, 34.0, [[29.6, 31.9]]);
    K.jehlan(F, s, t, 5.15, 0.04, 33.9, 44.2, 16, RED, { rot: 0 });
    K.valec(F, s, t, 0.35, 43.6, 44.6, 6, RIMSA);
    K.koule(F, s, t, 44.6, 0.3, ZLATO);
    K.box(F.sub(s, t), -0.05, 0.05, -0.05, 0.05, 45.1, 46.4, ZLATO);
  }
  for (const [s, t] of [[-42.3, 2.6], [42.0, 2.8]]) {
    vez(s, t, 4.3, K.dno, E_OUT + 0.6, [[1.3, 3.7], ...rady(E_OUT + 0.6)], { kordon: true, vynech: (e) => e.n[1] < -0.5 });
    // zvonovitá červená stříška s vikýřkem (foto 01)
    const h = E_OUT + 0.6;
    K.rotace(F, s, t, h, [[4.75, 0], [4.4, 0.9], [3.6, 2.0], [2.4, 2.9], [1.2, 3.5], [0.05, 3.9]], 12, RED, { buf: 'R' });
    K.vikyr(F, s + 0.0, t + 3.1, 0, 1.3, 1.1, h + 0.5, 1.4, RIMSA, RED2, { ram: RIMSA });
    K.valec(F, s, t, 0.25, h + 3.8, h + 4.6, 6, RIMSA);
    K.koule(F, s, t, h + 4.6, 0.25, ZLATO);
  }
  // komíny na hřebenech (foto 09)
  for (const s of [-33, -24, -16, 16, 24, 33, -55, 55]) K.box(F.sub(s, -6.4), -0.5, 0.5, -0.5, 0.5, 29.5, 32.4, '#cfc4ad', { top: '#5a554e' });

  // ===== 5) balkony ve svislých řadách na středních traktech (foto 01, 09, 10) =====
  const balkony = (A, B, kazde, patra) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ang = Math.atan2(B[1] - A[1], B[0] - A[0]), w = 1.25, roz = 3.1;
    const n = Math.max(1, Math.floor((L - 2 + roz - w) / roz)), u0 = (L - roz * (n - 1)) / 2;
    for (let i = 0; i < n; i++) {
      if (i % kazde !== 1) continue;
      const u = u0 + i * roz, G = F.sub(A[0] + Math.cos(ang) * u, A[1] + Math.sin(ang) * u, ang);
      for (const h of patra) {
        K.box(G, -1.45, 1.45, -1.05, 0.02, h - 0.22, h, RIMSA);
        K.box(G, -1.45, 1.45, -1.05, -0.9, h, h + 0.95, RIMSA);
      }
    }
  };
  const PATRA = [8.1, 11.5, 14.9, 18.3];
  balkony([-38.4, -15.4], [-10.2, -15.4], 3, PATRA);
  balkony([9.9, -15.3], [38.1, -15.3], 3, PATRA);
  balkony([-10.3, 0.9], [-38.3, 0.9], 2, PATRA);
  balkony([38.8, 0.9], [10.0, 0.9], 2, PATRA);
}
