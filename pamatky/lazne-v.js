// Lázně V. (Alžbětiny lázně, Smetanovy sady), 1904–1906, Max Wolf (?). Model podle fotek z Commons, ortofota ČÚZK
// a výšek z dat (laser medián 14.7 m, p90 16.7 m; laser.json chybí).
// Napárování: obě části c786c222 (západní a východní půlka) tvoří jeden blok kolem dvora s krytým bazénem (ortofoto).
// Rámec K.F: +s = k SSV (az 31°), −s = k JJZ (boční trakt k parkovišti = hlavní pohled mapy), +t = k ZSZ (zadní trakt),
// −t = k VJV (hlavní průčelí do Smetanových sadů s kašnou, nárožní pavilony se sloupovými lodžiemi, středový
// konvexní rizalit s atikou a červenou kopulí na tamburu, malé červené věžičky).
// Hmoty: 3 podlaží nad tmavým žulovým soklem, hlavní římsa ~12.8 m, mansardová střecha z tašek s volskými oky ~16.6 m,
// pavilony s valbou ~18.8 m, kopule ~25 m. Ve dvoře nízká hala bazénu se světle šedou střechou.
export default function (M, K) {
  const F = K.F, kd = F.kDivakovi;
  const ZED = '#ebe6da', TRIM = '#dbd4c4', SOKL = '#6c6862', SOKL2 = '#8e887c', SKLO = '#4c5866', SKLO2 = '#343c47';
  const TASKY = '#a6533a', TOPR = '#8d4834', CERV = '#a9442f', LOG = '#7d7a74', HALA = '#b9bdc0', HALAZ = '#e4e0d6';
  const E = 12.8, MV = 3.8, MK = 3.2;                // okap, výška a odsazení mansardy

  // ===== půdorys: dvě části z dat (zjednodušené), štítky hran: v = vnější fasáda, h = hlavní průčelí, d = dvůr, x = styk částí
  const A = [[-2.8, 29.6, 'v'], [-30.2, 29.6, 'v'], [-38.9, 27.6, 'v'], [-35.0, -1.6, 'v'], [-35.8, -12.2, 'v'], [-36.4, -21.1, 'h'],
    [-28.4, -22.4, 'h'], [-27.1, -13.6, 'h'], [-16.5, -15.1, 'h'], [-13.5, -16.2, 'h'], [-10.8, -19.1, 'h'], [-7.1, -19.8, 'h'], [-5.1, -19.4, 'h'],
    [-2.8, -18.1, 'x'], [-2.8, -1.5, 'd'], [-25.7, 1.2, 'd'], [-28.7, 16.4, 'd'], [-2.8, 15.4, 'x']];
  const B = [[-2.8, 29.6, 'x'], [-2.8, 15.4, 'd'], [10.8, 15.5, 'd'], [20.2, 16.3, 'd'], [23.9, 14.4, 'd'], [15.5, -3.9, 'd'], [13.7, -4.7, 'd'],
    [-2.8, -1.5, 'x'], [-2.8, -18.1, 'h'], [11.4, -19.5, 'h'], [10.2, -28.3, 'h'], [18.3, -29.6, 'h'], [19.7, -20.8, 'v'], [21.3, -15.4, 'v'],
    [23.3, -10.7, 'v'], [32.4, 10.5, 'v'], [36.8, 18.2, 'v'], [38.9, 24.6, 'v'], [26.8, 29.6, 'v']];
  const pol = (Q) => Q.map((q) => [q[0], q[1]]);

  // odsazení polygonu (proti směru hodin) s vlastní vzdáleností pro každou hranu (d > 0 = dovnitř)
  const odsadHrany = (P, d) => {
    const n = P.length, Ls = [];
    for (let i = 0; i < n; i++) {
      const a = P[i], b = P[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
      Ls.push({ p: [a[0] - u[1] * d[i], a[1] + u[0] * d[i]], u });
    }
    return P.map((q, i) => {
      const l1 = Ls[(i + n - 1) % n], l2 = Ls[i], c = l1.u[0] * l2.u[1] - l1.u[1] * l2.u[0];
      if (Math.abs(c) < 1e-3) return l2.p;
      const w = [l2.p[0] - l1.p[0], l2.p[1] - l1.p[1]], k = (w[0] * l2.u[1] - w[1] * l2.u[0]) / c;
      return [l1.p[0] + l1.u[0] * k, l1.p[1] + l1.u[1] * k];
    });
  };
  // pás (kordon) na jedné zdi
  const pas = (a, b, h, v, od, col) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L];
    const Q = (P, k, z) => [P[0] + n[0] * k, P[1] + n[1] * k, z];
    K.quad('X', F, Q(a, od, h), Q(b, od, h), Q(b, od, h + v), Q(a, od, h + v), col);
    K.quad('X', F, Q(a, 0, h + v), Q(b, 0, h + v), Q(b, od, h + v), Q(a, od, h + v), col);
  };

  for (const Q of [A, B]) {
    const P = pol(Q), tag = Q.map((q) => q[2]);
    // ===== zdi
    K.hranol(F, P, K.dno, 1.4, SOKL2, { vicko: false });
    K.hranol(F, P, 1.4, E, ZED, { vicko: false });
    for (const e of K.hrany(F, P)) {
      const tg = tag[e.i], vid = e.divak > 0.05;
      if (tg === 'x' || e.soused > 0.5) continue;
      if (tg === 'd') { if (e.L > 3) K.okna(F, e.A, e.B, { rozestup: 3.3, okraj: 1.2, sirka: 1.3, rady: [[3.5, 5.8], [7.2, 9.5], [10.5, 12.0]], sklo: SKLO, ram: null, parapet: false, sviti: 0.2 }); continue; }
      if (e.L < 2.2) continue;
      const zp = { rozestup: 3.3, okraj: 1.2, sklo: SKLO, parapet: false, ramS: 0.14 };
      if (tg === 'v') {
        // boční a zadní trakty: vysoký tmavý žulový sokl se suterénními okny, 3 podlaží (foto 07, 08)
        K.hranol(F, [e.A, e.B, [e.B[0] + e.n[0] * 0.25, e.B[1] + e.n[1] * 0.25], [e.A[0] + e.n[0] * 0.25, e.A[1] + e.n[1] * 0.25]], K.dno, 3.4, SOKL, { vicko: SOKL });
        K.okna(F, e.A, e.B, { ...zp, sirka: 1.1, rady: [[1.9, 3.0]], sklo: SKLO2, ram: null, od: 0.29 });
        K.okna(F, e.A, e.B, { ...zp, sirka: 1.4, rady: [[4.1, 6.4], [7.4, 9.8]], ram: vid ? TRIM : null, pricle: vid ? '#e9e4d8' : false });
        K.okna(F, e.A, e.B, { ...zp, sirka: 1.3, rady: [[10.6, 12.0]], ram: vid ? TRIM : null });
        pas(e.A, e.B, 3.4, 0.25, 0.3, TRIM);
        if (vid) { pas(e.A, e.B, 6.9, 0.3, 0.12, TRIM); pas(e.A, e.B, 10.0, 0.18, 0.08, TRIM); }
      } else {
        // hlavní průčelí: dvě vysoká podlaží, přízemí s obloukovými okny (foto 02, 03, 06)
        K.okna(F, e.A, e.B, { ...zp, rozestup: 3.4, sirka: 1.6, rady: [[2.2, 5.4]], oblouk: e.L < 6 ? 'pul' : 0, ram: TRIM, pricle: '#e9e4d8' });
        K.okna(F, e.A, e.B, { ...zp, rozestup: 3.4, sirka: 1.6, rady: [[6.9, 10.0]], ram: TRIM, pricle: '#e9e4d8' });
        pas(e.A, e.B, 6.2, 0.3, 0.15, TRIM);
        pas(e.A, e.B, 10.7, 0.5, 0.1, TRIM);
      }
    }
    K.rimsa(F, P, E - 0.5, 0.5, 0.55, TRIM);
    // ===== mansarda: strmá dolní část z tašek, nahoře plochá (styk částí bez sklonu)
    const In = odsadHrany(P, tag.map((t) => (t === 'x' ? 0 : MK)));
    const aw = [1, F.P(0, 0, E + MV)[1], F.P(0, 0, E)[1], 0], n = P.length;
    for (let i = 0; i < n; i++) {
      if (tag[i] === 'x') continue;
      const j = (i + 1) % n;
      K.quad('R', F, [...P[i], E], [...P[j], E], [...In[j], E + MV], [...In[i], E + MV], TASKY, aw);
    }
    K.deska(F, In, E + MV, TOPR, { buf: 'R' });
    // volská oka (vikýře) na mansardě
    for (const e of K.hrany(F, P)) {
      const tg = tag[e.i];
      if (tg === 'x' || tg === 'd' || e.L < 6 || e.soused > 0.5) continue;
      const a = Math.atan2(-e.n[0], e.n[1]), d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L];
      const m = Math.floor((e.L - 3) / 6.6);
      for (let k = 0; k <= m; k++) {
        const u = e.L / 2 + (k - m / 2) * 6.6;
        const s = e.A[0] + d[0] * u - e.n[0] * 0.9, t = e.A[1] + d[1] * u - e.n[1] * 0.9, G = F.sub(s, t, a);
        K.box(G, -0.7, 0.7, -1.8, 0, E + 0.4, E + 1.7, ZED);
        K.okna(G, [0.7, 0], [-0.7, 0], { pocet: 1, sirka: 0.8, rady: [[E + 0.65, E + 1.2]], oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false, od: 0.03 });
        K.rotace(G, 0, -0.9, E + 1.7, [[1.0, 0], [0.75, 0.35], [0.1, 0.6]], 6, TASKY, { buf: 'R' });
      }
    }
  }

  // ===== nárožní pavilony hlavního průčelí: valba, sloupová lodžie přes dvě podlaží (foto 03, 06)
  const pavilon = (s, t) => {
    const G = F.sub(s, t, -0.16);
    K.valba(G, -4.1, 4.1, -4.45, 4.6, E + 0.5, 5.5, TASKY, { presah: 0.45 });
    K.box(G, -4.15, 4.15, -4.5, 4.65, E - 0.5, E + 0.5, ZED, { top: TRIM });
    // lodžie: tmavé pozadí, 4 sloupy, kladí, balkon
    K.box(G, -3.4, 3.4, -4.62, -4.45, 1.4, 10.4, LOG);
    K.sloupy(G, [-3.1, -5.1], [3.1, -5.1], 4, 1.4, 10.4, 0.36, '#f1ede4', { patka: TRIM, hlavice: TRIM });
    K.box(G, -3.8, 3.8, -5.6, -4.45, 10.4, E - 0.5, ZED, { top: TRIM });
    K.balustrada(G, [-3.4, -5.0], [3.4, -5.0], 6.0, 1.0, '#f1ede4', { krok: 0.5 });
    // volské oko v čele valby
    K.box(G, -0.8, 0.8, -4.3, -2.8, E + 0.9, E + 2.4, ZED);
    K.okna(G, [-0.8, -4.3], [0.8, -4.3], { pocet: 1, sirka: 1.0, rady: [[E + 1.2, E + 1.7]], oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false });
    K.rotace(G, 0, -3.5, E + 2.4, [[1.1, 0], [0.8, 0.4], [0.1, 0.7]], 6, TASKY, { buf: 'R' });
  };
  pavilon(-31.75, -17.35);
  pavilon(14.85, -24.55);

  // ===== středový rizalit: konvexní arkýř se třemi portály, atika s balustrádou a vázami, vyšší střecha a kopule
  {
    const G = F.sub(-8.6, -12.2, -0.16);
    K.valba(G, -6.5, 6.5, -5.5, 5.0, E, 5.0, TASKY, { presah: 0.3 });
    // atika nad obloukem průčelí
    const Ob = [[-13.5, -16.2], [-10.8, -19.1], [-7.1, -19.8], [-5.1, -19.4], [-2.8, -18.1]];
    for (let i = 0; i + 1 < Ob.length; i++) {
      const a = Ob[i], b = Ob[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L];
      K.balustrada(F, [a[0] + n[0] * 0.2, a[1] + n[1] * 0.2], [b[0] + n[0] * 0.2, b[1] + n[1] * 0.2], E, 1.0, '#f1ede4', { krok: 0.45 });
      K.koule(F, a[0] + n[0] * 0.2, a[1] + n[1] * 0.2, E + 1.0, 0.3, '#ece7dc');
    }
    // vstupní portály (3 obloukové dveře) a schodiště
    for (const [a, b] of [[Ob[1], Ob[2]], [Ob[2], Ob[3]]]) K.dvere(F, a, b, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, 1.6, 4.0, { oblouk: 'pul', barva: SKLO2, ram: TRIM });
    for (let k = 0; k < 4; k++) K.box(F.sub(-8.4, -20.2, -0.16), -5 + k * 0.3, 5 - k * 0.3, -2.4 + k * 0.6, 0.3, K.dno, 0.3 * (k + 1), '#9c968b');
    // tambur s oválnými okny, kopule, lucerna a hrot (foto 02, 06)
    const s = -8.6, t = -13.2, h0 = E + 3.6;
    K.valec(F, s, t, 2.3, h0, h0 + 3.0, 12, CERV);
    K.okna(F.sub(s, t), [2.32, 0.6], [2.32, -0.6], { pocet: 1, sirka: 0.8, rady: [[h0 + 1.0, h0 + 1.9]], oblouk: 'pul', sklo: SKLO2, ram: '#d9d2c2', ramS: 0.1, parapet: false });
    K.okna(F.sub(s, t), [-0.6, -2.32], [0.6, -2.32], { pocet: 1, sirka: 0.8, rady: [[h0 + 1.0, h0 + 1.9]], oblouk: 'pul', sklo: SKLO2, ram: '#d9d2c2', ramS: 0.1, parapet: false });
    K.rimsa(F.sub(s, t), Array.from({ length: 12 }, (_, i) => [Math.cos(i / 12 * Math.PI * 2) * 2.3, Math.sin(i / 12 * Math.PI * 2) * 2.3]), h0 + 3.0, 0.25, 0.25, '#d9d2c2');
    K.kupole(F, s, t, 2.45, h0 + 3.25, 1.7, CERV, { n: 12, buf: 'R' });
    K.valec(F, s, t, 0.7, h0 + 4.9, h0 + 6.1, 8, CERV);
    K.jehlan(F, s, t, 0.85, 0.05, h0 + 6.1, h0 + 7.0, 8, CERV);
    K.box(F.sub(s, t), -0.05, 0.05, -0.05, 0.05, h0 + 6.9, h0 + 9.0, '#4a4440');
  }

  // ===== malé červené věžičky (lucerny) na nárožích (foto 03, 07, 08)
  const vezicka = (s, t, h) => {
    K.box(F.sub(s, t), -1.0, 1.0, -1.0, 1.0, h - 1.0, h, TASKY);
    K.valec(F, s, t, 0.85, h, h + 1.6, 8, CERV);
    for (const [a, b] of [[[0.86, 0.35], [0.86, -0.35]], [[-0.35, -0.86], [0.35, -0.86]], [[-0.86, -0.35], [-0.86, 0.35]], [[0.35, 0.86], [-0.35, 0.86]]])
      K.okna(F.sub(s, t), a, b, { pocet: 1, sirka: 0.4, rady: [[h + 0.4, h + 1.2]], oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false });
    K.jehlan(F, s, t, 1.05, 0.05, h + 1.6, h + 3.4, 8, CERV);
    K.box(F.sub(s, t), -0.04, 0.04, -0.04, 0.04, h + 3.3, h + 4.3, '#4a4440');
  };
  vezicka(-25.6, -14.4, E + 3.4);
  vezicka(9.6, -19.0, E + 3.4);
  vezicka(-32.4, -9.0, E + 3.4);
  vezicka(-34.0, 24.4, E + 3.4);
  vezicka(31.5, 21.8, E + 3.4);

  // komíny
  for (const [s, t] of [[-34, 10], [-20, 22], [0, 24], [18, 22], [30, 4], [-22, -6], [6, -10]]) K.box(F.sub(s, t), -0.4, 0.4, -0.4, 0.4, E + 2.5, E + MV + 1.0, '#d6cfc2', { top: '#5a554e' });

  // ===== hala krytého bazénu ve dvoře (ortofoto: světle šedá střecha se světlíky)
  {
    const G = F.sub(-1.3, 8.0, 0.106), P = [[-16.2, -4.9], [16.2, -4.9], [16.2, 4.9], [-16.2, 4.9]];
    K.hranol(G, P, K.dno, 6.6, HALAZ, { st: 3, vicko: false });
    K.sedlo(G, -16.2, 16.2, -4.9, 4.9, 6.6, 0.9, HALA, { presah: 0.25, tasky: false, valba: [0.9, 0.9] });
    for (let s = -13; s <= 13; s += 3.25) K.box(G, s - 0.7, s + 0.7, -1.2, 1.2, 7.0, 7.6, '#a3aeb5', { top: '#b9c4ca' });
  }
}
