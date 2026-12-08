// Vila Preciosa (Krále Jiřího 1137/13), Josef Waldert a Alfred Bayer 1902–1903, novorenesance.
// Model podle fotky z Commons 01 (nároží: vypouklý rizalit, rohové lodžie, rizalit s věží), dvou pohlednic z r. 1910 (02, 03),
// popisu z Wikipedie (mansardová zvalbená střecha, trojboký rizalit s věží s přilbovitou střechou a hrotnicí, rustika dole,
// lizény nahoře), ortofota a laseru DMP 1G (medián 22,0 m, p90 22,6 m = plochý vršek mansardy).
// Rámec K.F: +s = k SZ, −s = k JV (vypouklý rizalit s volutovým štítem), +t = k JZ (zahrada, k divákovi), −t = k SV (trojboký
// rizalit s věží); lodžie v rohovém zářezu na východním nároží mezi nimi (pořadí podle fotky 01).
export default function (M, K) {
  const F = K.F, kd = F.kDivakovi;
  const OKR = '#d3bb8d', OKR2 = '#c4aa79', SVET = '#ece2c6', SOKL = '#9a8f7e', BRIDL = '#4d525a', BRIDL2 = '#5a5f66';
  const SKLO = '#46525f', SKLO2 = '#323d49', KOV = '#2e2d2c';
  const E = 16.6, HM = 22.4, PARTER = 5.0;
  const RADY = [[1.7, 3.8], [6.0, 8.2], [9.5, 11.7], [13.0, 15.0]];

  const P = K.pudorys(0, F, 0.35);

  // ===== 1) zdi: sokl, rustika v přízemí, okrová patra s lizénami =====
  K.hranol(F, P, K.dno, 0.9, SOKL, { vicko: false });
  K.hranol(F, P, 0.9, PARTER, OKR2, { vicko: false });
  K.hranol(F, P, PARTER, E, OKR, { vicko: false });
  for (const e of K.hrany(F, P)) {
    if (e.L < 1.4) continue;
    const vid = e.divak > -0.35, ram = vid ? SVET : null;
    const zp = { rozestup: 2.6, sirka: 1.1, okraj: 0.9, sklo: SKLO, ram, ramS: 0.14, parapet: vid, pricle: vid ? SVET : false };
    if (e.L < 3.6) { delete zp.rozestup; zp.pocet = 1; zp.okraj = 0.4; }
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[0]], oblouk: vid ? 'pul' : 0, sklo: SKLO2 });
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[1]], oblouk: vid ? 'seg' : 0 });
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[2], RADY[3]] });
    if (vid && e.L > 3) {
      K.pasy(F, e.A, e.B, 0.9, PARTER, 0.5, K.sv(OKR2, 0.86));
      K.pilastry(F, e.A, e.B, [0.35, e.L - 0.35], 0.6, 0.1, PARTER + 0.3, E - 0.7, SVET);
    }
  }
  K.rimsa(F, P, 0.9, 0.2, 0.12, SVET);
  K.rimsa(F, P, PARTER, 0.35, 0.22, SVET);
  K.rimsa(F, P, 8.9, 0.15, 0.1, SVET);
  K.rimsa(F, P, E - 0.4, 0.5, 0.55, SVET);

  // ===== 2) rohové lodžie na východním nároží (zářez v datech): podesty, balustrády, rohový pilíř =====
  {
    const s0 = -11.0, s1 = -5.3, t0 = -10.4, t1 = -5.0;
    for (const h of [PARTER - 0.1, 8.6, 12.1]) {
      K.box(F, s0, s1, t0, t1, h - 0.25, h, SVET);
      K.balustrada(F, [s0, t1], [s0, t0], h, 1.0, SVET, { krok: 0.32 });
      K.balustrada(F, [s0, t0], [s1, t0], h, 1.0, SVET, { krok: 0.32 });
    }
    K.box(F, s0, s0 + 0.8, t0, t0 + 0.8, K.dno, E - 0.4, OKR);                   // rohový pilíř
    K.box(F, s0, s1, t0, t1, E - 0.9, E - 0.4, OKR);                             // nadpraží pod římsou
    K.deska(F, [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], 0.9, SOKL);
  }
  // malá terasa v kroku k jihu (s ≈ −7.3..−4.4, t ≈ −0.4..1.2)
  K.box(F, -7.3, -4.4, -0.4, 1.3, PARTER - 0.25, PARTER, SVET);
  K.balustrada(F, [-7.3, 1.3], [-4.4, 1.3], PARTER, 1.0, SVET, { krok: 0.32 });

  // ===== 3) mansardová zvalbená střecha (břidlice) s plochým vrškem, vikýře, volutové štíty =====
  const R = [[-11.0, -10.4], [10.6, -10.4], [10.6, 10.9], [-2.2, 10.9], [-2.2, 1.2], [-11.0, 1.2]];
  const RI = K.odsad(R, -2.0), RO = K.odsad(R, 0.35);
  for (let i = 0; i < R.length; i++) {
    const j = (i + 1) % R.length;
    K.quad('R', F, [...RO[i], E], [...RO[j], E], [...RI[j], HM], [...RI[i], HM], BRIDL, [1, F.P(0, 0, HM)[1], F.P(0, 0, E)[1], 0]);
  }
  K.deska(F, RI, HM, BRIDL2, { buf: 'R' });
  K.deska(F, [[-4.4, 1.2], [-1.9, 1.2], [-1.9, 3.2], [-4.4, 3.2]], E + 0.1, BRIDL2, { buf: 'R' });
  for (const e of K.hrany(F, RI)) if (e.L > 3) K.balustrada(F, e.A, e.B, HM, 0.6, KOV, { krok: 0.5, sokl: false });   // kovový hřebínek
  // vikýře s půlkruhovým oknem
  const vikyr = (s, t, a) => {
    const G = F.sub(s, t, a);
    K.box(G, -0.75, 0.75, -1.5, 0, E + 0.2, E + 2.5, SVET);
    K.okna(G, [0.75, 0], [-0.75, 0], { pocet: 1, sirka: 0.85, rady: [[E + 0.5, E + 1.8]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, od: 0.02 });
    K.sedlo(G, -0.75, 0.75, -1.6, 0.15, E + 2.5, 0.8, BRIDL, { osa: 't', presah: 0.1, stit: SVET, tasky: false });
  };
  const A90 = Math.PI / 2;
  for (const s of [7.6, -0.2]) vikyr(s, 10.6, 0);                      // JZ křídlo
  for (const t of [-7.5, -3.5, 1.0, 5.5]) vikyr(10.3, t, -A90);         // SZ
  for (const s of [8.4, -2.0]) vikyr(s, -10.1, Math.PI);                // SV (Krále Jiřího)
  for (const s of [-6.0, -9.2]) vikyr(s, 0.9, 0);                       // nad krokem k jihu
  // volutové štíty na mansardě
  const stit = (A, B, v) => {
    K.stit(F, A, B, E - 0.3, v, OKR, 'vlna', { tl: 0.45, od: -0.3, lem: SVET });
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const c = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], G = F.sub(c[0], c[1], Math.atan2(n[1], n[0]));
    K.okna(G, [0.3, 0.9], [0.3, -0.9], { pocet: 2, sirka: 0.7, okraj: 0.2, rady: [[E + 0.4, E + 2.0]], oblouk: 'pul', sklo: SKLO, ram: SVET, ramS: 0.1, parapet: false });
    K.sedlo(G, -3.5, -0.3, -L / 2 + 0.2, L / 2 - 0.2, E - 0.3, v * 0.8, BRIDL, { osa: 's', presah: 0.1, stit: false, tasky: false });
  };
  stit([5.8, 11.0], [1.0, 11.0], 4.6);          // JZ, střed křídla do zahrady
  stit([-11.6, -0.6], [-11.6, -4.4], 4.2);     // JV, volutový štít nad vypouklým rizalitem (fotka 01, Wikipedie)
  // vypouklý rizalit s balkony na JV (uliční průčelí podle Wikipedie, vedle rohových lodžií)
  {
    const tc = -2.5, w = 2.1, k = 0.9, n = 6, A = [];
    for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + i / n * Math.PI; A.push([-11.0 - Math.cos(a) * k, tc - Math.sin(a) * w]); }
    K.hranol(F, A, K.dno, PARTER, OKR2, { vicko: false });
    K.hranol(F, A, PARTER, E - 0.4, OKR, { vicko: false });
    for (let i = 1; i < n - 1; i++) K.okna(F, A[i], A[i + 1], { pocet: 1, sirka: 0.7, okraj: 0.1, rady: RADY, sklo: SKLO, ram: null, parapet: false, od: 0.03 });
    for (const h of [PARTER, 8.6, 12.1]) {
      K.box(F, -12.4, -11.0, tc - 2.2, tc + 2.2, h - 0.25, h, SVET);
      K.balustrada(F, [-12.35, tc + 2.2], [-12.35, tc - 2.2], h, 1.0, KOV, { krok: 0.25, sokl: false });
    }
    K.rimsa(F, A.concat([[-11.0, tc - w]]), E - 0.4, 0.4, 0.2, SVET);
  }

  // ===== 4) trojboký rizalit s věží na SV průčelí (boční ulice; data mají v tom místě výstupek) =====
  {
    const sB = 3.3, tB = -10.45;
    const T = [[sB - 1.9, tB + 0.05], [sB - 0.7, tB - 1.3], [sB + 0.7, tB - 1.3], [sB + 1.9, tB + 0.05]];
    K.hranol(F, T, K.dno, PARTER, OKR2, { vicko: false });
    K.hranol(F, T, PARTER, E + 0.3, OKR, { vicko: false });
    for (const e of K.hrany(F, T)) if (e.L > 1 && e.L < 2.5) K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.8, okraj: 0.3, rady: RADY, sklo: SKLO, ram: SVET, ramS: 0.12, parapet: false });
    K.rimsa(F, T, E - 0.4, 0.5, 0.4, SVET);
    // osmiboká věž nad římsou
    const s = sB, t = tB - 0.3, r = 1.85, n = 8, H0 = E - 0.4, H1 = E + 4.4;
    const O = Array.from({ length: n }, (_, i) => [s + Math.cos((i + 0.5) / n * Math.PI * 2) * r, t + Math.sin((i + 0.5) / n * Math.PI * 2) * r]);
    K.hranol(F, O, H0, H1, OKR, { vicko: false });
    for (const e of K.hrany(F, O)) if (e.n[0] * kd[0] + e.n[1] * kd[1] > -0.5) K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.6, okraj: 0.2, rady: [[H0 + 1.4, H0 + 3.6]], oblouk: 'pul', sklo: SKLO2, ram: SVET, ramS: 0.08, parapet: false });
    K.rimsa(F, O, H1 - 0.4, 0.4, 0.3, SVET);
    // přilbovitá střecha, hrotnice s makovicí a korouhví
    K.rotace(F, s, t, H1, [[2.15, 0], [2.1, 0.7], [1.8, 1.7], [1.25, 2.7], [0.7, 3.5], [0.3, 4.3], [0.1, 5.0]], n, BRIDL, { buf: 'R', rot: Math.PI / n });
    K.koule(F, s, t, H1 + 5.0, 0.22, '#7a7466');
    K.box(F.sub(s, t), -0.05, 0.05, -0.05, 0.05, H1 + 5.4, H1 + 7.2, KOV);
    K.box(F.sub(s, t), -0.03, 0.03, -0.45, 0.1, H1 + 6.4, H1 + 6.9, KOV);
  }

  // komíny
  for (const [s, t] of [[-6.5, -6.0], [2.0, -6.5], [6.5, 3.0], [-6.5, -1.5]]) K.box(F.sub(s, t), -0.4, 0.4, -0.45, 0.45, HM - 0.3, HM + 1.5, '#cfc0a2', { top: '#4e4a45' });
}
