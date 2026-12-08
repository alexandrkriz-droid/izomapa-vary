// Dům Beseda (Dům Slovanské besedy, Jaltská 1107/14), F. Saller 1902–1903, pozdní secese, kulturní památka ÚSKP 20493/4-4127.
// Model podle fotek z Commons (01, 02: nároží od JZ, 06: pohlednice 1908), popisu z cs Wikipedie a ortofota ČÚZK.
// Rámec K.F: +s = k S (ulice Dr. Engla po levé straně), +t = k Z. Jižní čelo (s = −9.3) do Jaltské, západní čelo (t = +8.8)
// do Dr. Engla, nároží na JZ míří přímo k divákovi mapy. Východní a severní strana jsou štítové zdi k sousedům, ve
// výřezu SV světlík (dvorek). Nárožní rizalit s vysokou hranolovou mansardovou věží z břidlice, do Dr. Engla arkýř přes
// 1. a 2. patro, do Jaltské sdružená okna. Přízemí + 3 patra, mansarda s ozdobnými vikýři; výšky odhadem z fotek
// a z dat (vrchol ~23.6 m nad terénem, laser chybí).
export default function (M, K) {
  const F = K.F;
  const ZED = '#dfae94', TRIM = '#ecd3c1', SOKL = '#b48a76', SKLO = '#4b5563', SKLO2 = '#343c47';
  const BRID = '#4f565f', BRID2 = '#454b53', HREB = '#3a3f45', ARK = '#a4553a';
  const E = 16.6, MV = 3.4, MK = 1.5;

  const P = [[-9.3, -9.0], [4.3, -8.6], [4.6, -7.2], [4.0, -5.0], [4.0, 0.0], [9.3, 0.1], [9.3, 8.8], [-2.9, 8.5], [-2.9, 9.0], [-9.3, 8.8]];
  const H = K.hrany(F, P);
  const ulice = (e) => e.soused < 0.5 && (e.n[0] < -0.9 || e.n[1] > 0.9) && (e.A[0] < -9 || e.A[1] > 8.4);   // čela do ulic

  // pás (kordon) na jedné zdi
  const pas = (a, b, h, v, od, col) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L];
    const Q = (p, k, z) => [p[0] + n[0] * k, p[1] + n[1] * k, z];
    K.quad('X', F, Q(a, od, h), Q(b, od, h), Q(b, od, h + v), Q(a, od, h + v), col);
    K.quad('X', F, Q(a, 0, h + v), Q(b, 0, h + v), Q(b, od, h + v), Q(a, od, h + v), col);
  };

  // ===== zdi
  K.hranol(F, P, K.dno, 0.9, SOKL, { vicko: false });
  K.hranol(F, P, 0.9, E, ZED, { vicko: false });
  const RADY = { gf: [1.4, 3.8], p1: [5.6, 8.0], p2: [9.1, 11.3], p3: [12.7, 14.8] };
  const fasada = (e, poz, o = {}) => {
    const zp = { pozice: poz, pocet: poz.length, sklo: SKLO, parapet: false, ramS: 0.15, ram: TRIM, sirka: 1.15 };
    K.okna(F, e.A, e.B, { ...zp, ram: null, sirka: 0.9, rady: [[0.25, 0.8]], sklo: SKLO2 });
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY.gf], ramS: 0.2 });
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY.p1], pricle: '#efe3d6', vynech: o.vynech1 });
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY.p2], pricle: '#efe3d6', vynech: o.vynech1 });
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY.p3], oblouk: 'pul', sirka: 1.05 });
    // frontonky nad okny 1. patra (kartuše) a lizény mezi okny 1.–2. patra
    const L = e.L, d = [(e.B[0] - e.A[0]) / L, (e.B[1] - e.A[1]) / L];
    poz.forEach((u, i) => {
      if (o.vynech1 && o.vynech1.includes(i)) return;
      const a = [e.A[0] + d[0] * (u - 0.85), e.A[1] + d[1] * (u - 0.85)], b = [e.A[0] + d[0] * (u + 0.85), e.A[1] + d[1] * (u + 0.85)];
      K.stit(F, a, b, RADY.p1[1] + 0.2, 0.45, TRIM, 'pul', { tl: 0.18, od: 0.02, rimsa: false });
    });
    if (o.lizeny) K.pilastry(F, e.A, e.B, o.lizeny, 0.45, 0.12, 4.9, 12.0, TRIM);
    pas(e.A, e.B, 4.5, 0.4, 0.18, TRIM);
    pas(e.A, e.B, 11.9, 0.25, 0.12, TRIM);
    K.pasy(F, e.A, e.B, 0.9, 4.5, 0.55, K.sv(ZED, 0.93));
  };
  for (const e of H) {
    if (e.soused > 0.5 || e.L < 1.5) continue;
    if (e.n[0] < -0.9 && e.A[0] < -9) {                       // jižní čelo do Jaltské (A = nároží)
      fasada(e, [1.5, 3.9, 7.0, 9.4, 11.8, 14.2, 16.5], { vynech1: [1], lizeny: [8.2, 10.6, 13.0, 15.4] });
      K.okna(F, e.A, e.B, { pozice: [3.9], pocet: 1, sirka: 2.1, rady: [RADY.p1, RADY.p2], sklo: SKLO, ram: TRIM, ramS: 0.18, parapet: false, pricle: '#efe3d6' });   // sdružená okna
      K.pilastry(F, e.A, e.B, [0.25, 5.4], 0.5, 0.25, 4.9, E - 0.6, TRIM);
    } else if (e.n[1] > 0.9 && e.A[0] < -2.5 && e.L < 7) {   // rizalit do Dr. Engla (A = vnitřní roh, B = nároží)
      fasada(e, [2.4, 5.4], { vynech1: [0] });
      K.pilastry(F, e.A, e.B, [0.25, e.L - 0.25], 0.5, 0.25, 4.9, E - 0.6, TRIM);
    } else if (e.n[1] > 0.9 && e.L > 7) {                     // západní čelo do Dr. Engla
      fasada(e, [1.4, 3.8, 6.2, 8.6, 11.0], { lizeny: [2.6, 5.0, 7.4, 9.8] });
      K.dvere(F, e.A, e.B, 6.2, 1.4, 3.6, { h0: 0.2, barva: '#5a3d28', ram: TRIM, ramS: 0.25 });
    } else {                                                   // světlík: jednoduchá okna
      K.okna(F, e.A, e.B, { rozestup: 2.6, okraj: 0.8, sirka: 1.0, rady: [RADY.gf, RADY.p1, RADY.p2, RADY.p3], sklo: SKLO, ram: null, parapet: false });
    }
  }
  K.rimsa(F, P, E - 0.6, 0.6, 0.55, TRIM);
  // konzoly pod hlavní římsou na čelech do ulic
  for (const e of H) if (ulice(e)) {
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L];
    for (let u = 0.6; u < e.L - 0.3; u += 1.2) {
      const p = [e.A[0] + d[0] * u + e.n[0] * 0.15, e.A[1] + d[1] * u + e.n[1] * 0.15];
      K.box(F.sub(p[0], p[1]), -0.12, 0.12, -0.12, 0.12, E - 1.2, E - 0.6, TRIM);
    }
  }

  // ===== arkýř do Dr. Engla přes 1. a 2. patro (foto 01, 02)
  {
    const s0 = -6.6, s1 = -4.0, t0 = 9.0, t1 = 9.9;
    K.box(F, s0, s1, t0 - 0.2, t1, 4.6, 12.0, ZED);
    K.jehlan(F, (s0 + s1) / 2, t1 - 0.45, 0.5, 1.6, 3.9, 4.6, 4, TRIM, { buf: 'X' });   // konzola
    const W = [[s1, t1], [s0, t1]];
    K.okna(F, W[0], W[1], { pocet: 1, sirka: 1.2, rady: [[5.6, 7.9], [9.1, 11.2]], oblouk: 'pul', sklo: SKLO, ram: TRIM, ramS: 0.14, parapet: false });
    K.okna(F, [s0, t1], [s0, t0], { pocet: 1, sirka: 0.45, rady: [[5.8, 7.8], [9.3, 11.1]], sklo: SKLO, ram: null, parapet: false });
    K.okna(F, [s1, t0], [s1, t1], { pocet: 1, sirka: 0.45, rady: [[5.8, 7.8], [9.3, 11.1]], sklo: SKLO, ram: null, parapet: false });
    K.box(F, s0 - 0.15, s1 + 0.15, t0 - 0.2, t1 + 0.15, 11.9, 12.2, TRIM);
    K.sedlo(F, s0 - 0.1, s1 + 0.1, t0 - 0.6, t1 + 0.1, 12.2, 0.9, ARK, { valba: [true, true], presah: 0.15 });
  }

  // ===== mansarda z břidlice (štítové zdi k sousedům bez sklonu)
  const odsadHrany = (Q, d) => {
    const n = Q.length, Ls = [];
    for (let i = 0; i < n; i++) {
      const a = Q[i], b = Q[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
      Ls.push({ p: [a[0] - u[1] * d[i], a[1] + u[0] * d[i]], u });
    }
    return Q.map((q, i) => {
      const l1 = Ls[(i + n - 1) % n], l2 = Ls[i], c = l1.u[0] * l2.u[1] - l1.u[1] * l2.u[0];
      if (Math.abs(c) < 1e-3) return l2.p;
      const w = [l2.p[0] - l1.p[0], l2.p[1] - l1.p[1]], k = (w[0] * l2.u[1] - w[1] * l2.u[0]) / c;
      return [l1.p[0] + l1.u[0] * k, l1.p[1] + l1.u[1] * k];
    });
  };
  const Pm = [[-9.3, -9.0], [4.2, -8.6], [4.0, 0.0], [9.3, 0.1], [9.3, 8.8], [-9.3, 8.8]];   // bez drobných zubů
  const sous = [true, false, false, true, false, false];        // štítové zdi k sousedům: východní a severní
  const In = odsadHrany(Pm, sous.map((q) => (q ? 0 : MK)));
  const aw = [1, F.P(0, 0, E + MV)[1], F.P(0, 0, E)[1], 0];
  for (let i = 0; i < Pm.length; i++) {
    const j = (i + 1) % Pm.length;
    if (sous[i]) K.quad('X', F, [...Pm[i], E], [...Pm[j], E], [...In[j], E + MV], [...In[i], E + MV], K.sv(ZED, 0.85));
    else K.quad('R', F, [...Pm[i], E], [...Pm[j], E], [...In[j], E + MV], [...In[i], E + MV], BRID, aw);
  }
  // horní nízký sklon (místo velké ploché střechy), nahoře malá plošina
  const In2 = odsadHrany(In, sous.map((q) => (q ? 0 : 3.0))), aw2 = [1, F.P(0, 0, E + MV + 1.0)[1], F.P(0, 0, E + MV)[1], 0];
  for (let i = 0; i < Pm.length; i++) {
    const j = (i + 1) % Pm.length;
    if (!sous[i]) K.quad('R', F, [...In[i], E + MV], [...In[j], E + MV], [...In2[j], E + MV + 1.0], [...In2[i], E + MV + 1.0], BRID2, aw2);
    else K.quad('X', F, [...In[i], E + MV], [...In[j], E + MV], [...In2[j], E + MV + 1.0], [...In2[i], E + MV + 1.0], K.sv(ZED, 0.85));
  }
  K.deska(F, In2, E + MV + 1.0, BRID2, { buf: 'R' });

  // ozdobné vikýře s volutovými štítky
  const vikyr = (s, t, a, w, v = 2.1) => {
    const G = F.sub(s, t, a);
    K.box(G, -w / 2, w / 2, -1.6, 0, E - 0.2, E + v, TRIM);
    K.okna(G, [w / 2, 0], [-w / 2, 0], { pocet: 1, sirka: w * 0.55, rady: [[E + 0.3, E + v - 0.3]], oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false, od: 0.03 });
    K.stit(G, [w / 2, 0.05], [-w / 2, 0.05], E + v, 0.9, TRIM, 'vlna', { tl: 0.3, od: -0.3, rimsa: false });
    K.sedlo(G, -w / 2, w / 2, -1.7, 0, E + v, 0.55, BRID, { osa: 't', presah: 0.1, stit: false, tasky: false });
  };
  for (const t of [-7.7, -5.3, -2.9, -0.5]) vikyr(-9.0, t, Math.PI / 2, 1.3);       // do Jaltské (čelo k −s)
  for (const s of [-0.9, 1.5, 3.9, 6.3, 8.4]) vikyr(s, 8.5, 0, 1.3);               // do Dr. Engla (čelo k +t)

  // ===== nárožní věž: vysoká hranolová mansarda z břidlice s vikýři a hřebínkem (foto 01, 02, 06)
  {
    const s0 = -9.5, s1 = -3.1, t0 = 2.9, t1 = 9.1, h = E, v = 6.0, k = 1.1;
    const A = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], I = [[s0 + k, t0 + k], [s1 - k, t0 + k], [s1 - k, t1 - k], [s0 + k, t1 - k]];
    const awv = [1, F.P(0, 0, h + v)[1], F.P(0, 0, h)[1], 0];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', F, [...A[i], h], [...A[j], h], [...I[j], h + v], [...I[i], h + v], BRID, awv); }
    K.deska(F, I, h + v, BRID2, { buf: 'R' });
    K.rimsa(F, I, h + v - 0.15, 0.2, 0.15, HREB);
    for (let i = 0; i < 4; i++) K.balustrada(F, I[i], I[(i + 1) % 4], h + v, 0.5, HREB, { krok: 0.5, sokl: false });
    for (const q of I) K.box(F.sub(q[0], q[1]), -0.08, 0.08, -0.08, 0.08, h + v, h + v + 0.9, HREB);
    // vikýře věže: dva do každé ulice
    for (const t of [4.6, 7.4]) vikyr(-9.85, t, Math.PI / 2, 1.4, 2.8);
    for (const s of [-7.9, -5.0]) vikyr(s, 9.45, 0, 1.4, 2.8);
  }

  // komíny
  for (const [s, t] of [[2, -8.3], [8.8, 3], [8.8, 7], [-6, -8.6]]) K.box(F.sub(s, t), -0.4, 0.4, -0.3, 0.3, E + 1.5, E + MV + 1.1, '#c9b3a3', { top: '#5a554e' });
}
