// Dům Mona Lisa (nábřeží Jana Palacha 1211), Josef Waldert 1911–1912, pozdní secese; zrcadlové dvojče sousedního domu Am Lido
// (schválený model dum-am-lido.js – paleta, výšky a členění převzaty, aby dvojice působila jako jeden celek).
// Model podle fotek z Commons (nároží s věží 03, 04, celek s Am Lido 02, 10, průčelí 01), ortofota a výšek z dat
// (okap ~18 m, laser medián 23.2 / p90 24.4 m; laser.json tentokrát chybí).
// Rámec K.F: −s = k JZ (nábřeží Teplé, hlavní pohled mapy), +t = k SZ (ulice), −t = k JV (společná zeď s Am Lido),
// +s = k SV (soused K. Čapka 1210), kout dvora u +s/−t. Nárožní válcová věž na západním rohu (nábřeží × ulice), vysazená
// na konzole nad parterem, s tmavou zvonovitou helmicí; na obou uličních průčelích segmentový štít, lodžie s balkony,
// lososově červený parter, růžové patro s bílými lizénami, břidlicová mansarda s vikýři.
export default function (M, K) {
  const F = K.F, kd = F.kDivakovi;
  const CERV = '#bd6c64', CERV2 = '#a85a53', RUZ = '#dfaaa2', SVETLA = '#efd9d3', BILA = '#f5eee9';
  const BRIDL = '#4b5057', BRIDL2 = '#585d64', SKLO = '#45525f', SKLO2 = '#33404c', KOV = '#2d2a2a';
  const E = 17.9, HM = 23.4, PARTER = 4.4;
  const RADY = [[5.3, 7.1], [8.6, 10.4], [11.9, 13.7], [15.2, 16.9]];

  // půdorys z dat (zjednodušený), mansarda ustoupená jen k nábřeží a do ulice
  const P = [[12.3, -1.2], [12.4, 11.7], [-12.35, 11.7], [-12.4, -11.7], [2.7, -11.7], [2.75, -4.1], [1.7, -4.1], [1.7, -1.2]];
  const PI = [[12.3, -1.2], [12.4, 9.2], [-9.9, 9.2], [-9.9, -11.7], [2.7, -11.7], [2.75, -4.1], [1.7, -4.1], [1.7, -1.2]];
  const ULICE = { A: P[1], B: P[2] }, REKA = { A: P[2], B: P[3] };   // ulice (SZ, A u souseda → B u věže), nábřeží (JZ, A u věže → B u Am Lido)
  const SPOL = [0, 3];                                                // štítové zdi: soused 1210 a Am Lido (bez oken)

  // ===== 1) hmota a fasády =====
  K.hranol(F, P, K.dno, PARTER, CERV, { vicko: false });
  K.hranol(F, P, PARTER, E, RUZ, { vicko: false });
  for (const e of K.hrany(F, P)) {
    if (SPOL.includes(e.i) || e.soused > 0.5 || e.L < 2) continue;
    const vid = e.divak > -0.3, ram = vid ? BILA : null;
    const zp = { rozestup: 2.5, sirka: 1.15, okraj: 1.2, ram, ramS: 0.14, parapet: vid, pricle: vid ? BILA : false };
    if (e.L < 4) { delete zp.rozestup; zp.pocet = 1; }
    K.okna(F, e.A, e.B, { ...zp, rady: [[1.3, 3.3]], sklo: SKLO2, ram: null });
    K.okna(F, e.A, e.B, { ...zp, rady: RADY, sklo: SKLO });
    if (e.L > 10) {
      K.pasy(F, e.A, e.B, K.dno, PARTER, 0.5, CERV2);                    // rýhovaný parter
      const n = Math.floor((e.L - 2.4) / 2.5), poz = [];
      for (let i = 0; i <= n; i++) poz.push((e.L - n * 2.5) / 2 + i * 2.5 - 1.25);
      K.pilastry(F, e.A, e.B, poz.filter((u) => u > 0.4 && u < e.L - 0.4), 0.45, 0.08, PARTER + 0.4, E - 0.9, BILA);   // bílé lizény
      K.pasy(F, e.A, e.B, E - 1.2, E - 0.3, 0.3, BILA);                  // ornamentální pás pod římsou
      // červená výplňová pole pod okny (foto 03: tmavě červené plochy mezi patry)
      K.okna(F, e.A, e.B, { ...zp, rady: [[7.5, 8.3], [10.8, 11.6], [14.1, 14.9]], sklo: CERV2, ram: null, parapet: false, pricle: false, sviti: 0, od: 0.03 });
    }
  }
  K.rimsa(F, P, PARTER, 0.35, 0.25, BILA);
  K.rimsa(F, P, E - 0.3, 0.45, 0.5, BILA);
  // portál v ulici (foto 06): dřevěné dveře s obloukovým nadsvětlíkem
  K.dvere(F, ULICE.A, ULICE.B, 9.0, 1.5, 3.4, { oblouk: 'seg', barva: '#5a3a30', ram: SVETLA, ramS: 0.2 });

  // ===== 2) mansarda: šikmá k nábřeží a do ulice, ke dvoru a k sousedům svislá, nahoře plocha =====
  for (let i = 0; i < P.length; i++) {
    const j = (i + 1) % P.length;
    const pr = (q) => (q[0] < -12 ? [q[0] - 0.35, q[1]] : q[1] > 11 ? [q[0], q[1] + 0.35] : q);
    if (i === 1 || i === 2) K.quad('R', F, [...pr(P[i]), E], [...pr(P[j]), E], [...PI[j], HM], [...PI[i], HM], BRIDL, [1, F.P(0, 0, HM)[1], F.P(0, 0, E)[1], 0]);
    else K.quad('X', F, [...P[i], E], [...P[j], E], [...PI[j], HM], [...PI[i], HM], SPOL.includes(i) ? BRIDL2 : RUZ);
  }
  K.deska(F, PI, HM, BRIDL2, { buf: 'R' });
  const naZdi = (W, u, k = 0) => {
    const L = Math.hypot(W.B[0] - W.A[0], W.B[1] - W.A[1]), d = [(W.B[0] - W.A[0]) / L, (W.B[1] - W.A[1]) / L], n = [d[1], -d[0]];
    return { d, n, L, p: [W.A[0] + d[0] * u - n[0] * k, W.A[1] + d[1] * u - n[1] * k] };
  };
  // vikýře (mimo štíty)
  const vikyr = (W, u) => {
    const { n, p } = naZdi(W, u, 0.6);
    const G = F.sub(p[0], p[1], Math.atan2(-n[0], n[1]));
    K.box(G, -0.8, 0.8, -1.6, 0, E + 0.3, E + 2.4, SVETLA);
    K.okna(G, [0.8, 0], [-0.8, 0], { pocet: 1, sirka: 0.95, rady: [[E + 0.6, E + 2.1]], sklo: SKLO, ram: null, parapet: false, od: 0.02 });
    K.sedlo(G, -0.8, 0.8, -1.7, 0.15, E + 2.4, 0.8, BRIDL, { osa: 't', presah: 0.1, stit: SVETLA, tasky: false });
  };
  for (const u of [16.4, 20.4]) vikyr(REKA, u);
  for (const u of [3.0, 6.8, 10.8]) vikyr(ULICE, u);

  // ===== 3) segmentové štíty s bílým lemem, červeným polem a okny, za nimi sedlová střecha =====
  const stit = (W, u0, u1, v) => {
    const { d, n } = naZdi(W, 0);
    const A = [W.A[0] + d[0] * u0, W.A[1] + d[1] * u0], B = [W.A[0] + d[0] * u1, W.A[1] + d[1] * u1], L = u1 - u0;
    K.stit(F, A, B, E - 0.3, v, RUZ, 'pul', { tl: 0.5, od: -0.35, lem: BILA });
    K.stit(F, A, B, E - 0.3, v - 1.0, CERV, 'pul', { tl: 0.05, od: 0.17, rimsa: false });
    const c = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], G = F.sub(c[0], c[1], Math.atan2(n[1], n[0]));
    K.okna(G, [0.34, L * 0.25], [0.34, -L * 0.25], { pocet: 2, sirka: 1.0, rady: [[E + 0.4, E + 2.0]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
    K.okna(G, [0.34, 0.6], [0.34, -0.6], { pocet: 1, sirka: 0.8, rady: [[E + 2.5, E + 2.9]], oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false });
    K.sedlo(G, -4.5, -0.3, -L / 2 + 0.2, L / 2 - 0.2, E - 0.3, v * 0.85, BRIDL, { osa: 's', presah: 0.15, stit: false, tasky: false });
  };
  stit(REKA, 3.8, 11.8, 4.8);
  stit(ULICE, 12.6, 20.6, 4.8);

  // ===== 4) lodžie s balkony (zrcadlově k Am Lido, foto 01, 03) =====
  const balkony = (W, u, w) => {
    const { d } = naZdi(W, 0);
    const G = F.sub(W.A[0] + d[0] * u, W.A[1] + d[1] * u, Math.atan2(d[1], d[0]));   // s podél zdi, −t ven
    for (const h of [PARTER, 7.7, 11.0, 14.3]) {
      K.box(G, -w / 2, w / 2, -1.1, 0, h - 0.2, h + 0.05, h === PARTER ? CERV : SVETLA);
      K.balustrada(G, [-w / 2, -1.05], [w / 2, -1.05], h + 0.05, 0.9, KOV, { krok: 0.25, sokl: false });
    }
    K.pilastry(F, W.A, W.B, [u - w / 2 - 0.25, u + w / 2 + 0.25], 0.5, 0.5, PARTER, E - 0.5, SVETLA);
  };
  balkony(REKA, 10.0, 2.6);
  balkony(REKA, 19.4, 2.4);
  balkony(ULICE, 14.4, 2.6);
  balkony(ULICE, 5.8, 2.4);

  // ===== 5) nárožní věž s helmicí, vysazená na konzole nad parterem (foto 03, 04) =====
  {
    const s = -11.85, t = 11.2, r = 2.7, n = 14, HV = 21.8;
    K.jehlan(F, s, t, 0.9, r - 0.4, PARTER - 2.2, PARTER - 1.2, n, CERV2, { buf: 'X' });   // konzola nad parterem (foto 03)
    K.jehlan(F, s, t, r - 0.4, r + 0.15, PARTER - 1.2, PARTER, n, CERV, { buf: 'X' });
    K.valec(F, s, t, r, PARTER, E, n, RUZ);
    K.valec(F, s, t, r - 0.1, E, HV, n, SVETLA);
    const G = F.sub(s, t);
    for (let i = 0; i < 7; i++) {
      const a = (i + 0.5) / 7 * Math.PI * 2, dir = [Math.cos(a), Math.sin(a)];
      if (dir[0] * kd[0] + dir[1] * kd[1] < -0.35) continue;
      const tg = [-dir[1], dir[0]], rr = r - 0.05, w = 0.55;
      const A = [dir[0] * rr + tg[0] * w, dir[1] * rr + tg[1] * w], B = [dir[0] * rr - tg[0] * w, dir[1] * rr - tg[1] * w];
      K.okna(G, B, A, { pocet: 1, sirka: 0.85, okraj: 0.1, rady: [...RADY, [E + 1.0, E + 2.8]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.1 });
    }
    const kruh = (rr) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * Math.PI * 2) * rr, Math.sin(i / n * Math.PI * 2) * rr]);
    K.rimsa(G, kruh(r), PARTER, 0.35, 0.25, BILA);
    K.rimsa(G, kruh(r), E - 0.3, 0.45, 0.4, BILA);
    K.rimsa(G, kruh(r - 0.1), HV - 0.45, 0.45, 0.35, BILA);
    K.rimsa(G, kruh(r), 12.0, 0.6, 0.06, CERV2);                       // červený pás s ornamenty
    K.rimsa(G, kruh(r), 7.5, 0.8, 0.04, CERV2);
    K.rotace(F, s, t, HV, [[2.85, 0], [2.8, 0.5], [2.45, 1.5], [1.9, 2.6], [1.2, 3.6], [0.55, 4.4], [0.12, 4.9]], n, BRIDL, { buf: 'R' });
    K.koule(F, s, t, HV + 4.85, 0.18, '#3a3d42');
  }

  // komíny
  for (const [s, t] of [[-2.0, 6.0], [6.0, 4.0], [-5.0, -6.0]]) K.box(F.sub(s, t), -0.4, 0.4, -0.5, 0.5, HM - 0.3, HM + 1.4, '#c98a82', { top: '#4e4a45' });
}
