// Dům Čajkovskij (Spa Hotel Čajkovskij Palace, Sadová 964 + 963/44), Karlovy Vary. Model podle ortofota ČÚZK (fotky z Commons
// tuhle stavbu neukazují, laser DMP 1G je starší než dnešní stav – medián u země, proto výšky odhadem podle ortofota a sousedů).
// Rámec K.F: +s = k ZSZ (horní silnice Krále Jiřího), −s = k JV (dolní Sadová), +t = k JZ (k divákovi mapy), −t = k SV (zahrada).
// Tři části: horní blok u silnice (mansardová břidlicová střecha s vikýři, světlík v hřebeni, nárožní věžička na Z rohu, rizalit k JZ),
// spojovací křídlo se zelenou střechou a dolní historizující vila k Sadové (strmé střechy s bílými štíty a vikýři).
export default function (M, K) {
  const F = K.F, kd = F.kDivakovi;
  const ZED = '#ece3cf', ZED2 = '#e4d8bf', LIS = '#f6f1e6', SOKL = '#a89c88', BRIDL = '#4b5058', BRIDL2 = '#565b63';
  const VSTR = '#61554f', SKLO = '#4b5a6a', SKLO2 = '#34404d', ZELEN = '#6f8a4e', KOV = '#3c3e42';

  // ---------- pomocné: vikýře na šikmé ploše (zeď A→B v rámci G, vnějšek vpravo) ----------
  const vikyre = (G, e, h, n, w, zed, str) => {
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], a = Math.atan2(-e.n[0], e.n[1]);
    for (let k = 0; k < n; k++) {
      const u = e.L * (k + 0.5) / n, s = e.A[0] + d[0] * u + e.n[0] * 0.05, t = e.A[1] + d[1] * u + e.n[1] * 0.05;
      const H = G.sub(s, t, a);
      K.box(H, -w / 2, w / 2, -1.6, 0, h, h + 1.9, zed);
      K.okna(H, [w / 2, 0], [-w / 2, 0], { pocet: 1, sirka: w * 0.6, rady: [[h + 0.3, h + 1.6]], sklo: SKLO, ram: null, parapet: false });
      K.sedlo(H, -w / 2, w / 2, -1.7, 0.2, h + 1.9, 0.9, str, { osa: 't', presah: 0.12, stit: zed, tasky: false });
    }
  };
  const okna = (P, rady, o = {}) => {
    for (const e of K.hrany(F, P)) {
      if (e.L < 2.2) continue;
      const vid = e.divak > -0.25;
      for (const [i, r] of rady.entries()) K.okna(F, e.A, e.B, { rady: [r], rozestup: o.rozestup || 3.0, sirka: o.sirka || 1.15, okraj: 0.9,
        sklo: i === 0 ? SKLO2 : SKLO, ram: vid ? LIS : null, ramS: 0.13, parapet: vid, oblouk: vid && o.oblouk && o.oblouk[i] ? o.oblouk[i] : 0 });
    }
  };

  // ========== 1) horní blok u silnice ==========
  const PH = [[1.0, -10.0], [18.6, -9.7], [19.1, -10.0], [21.9, -9.2], [22.9, -7.4], [22.1, -4.7], [21.5, -4.4], [16.1, 14.5], [15.6, 14.8],
    [12.9, 14.1], [2.3, 14.8], [2.1, 11.9], [1.0, 11.9]];
  const E1 = 14.6, HM = 19.6;
  K.hranol(F, PH, K.dno, 1.0, SOKL, { vicko: false });
  K.hranol(F, PH, 1.0, E1, ZED, { vicko: false });
  okna(PH, [[1.6, 3.4], [4.9, 6.8], [8.3, 10.1], [11.6, 13.3]], { oblouk: ['seg', 0, 0, 0] });
  K.rimsa(F, PH, 4.2, 0.3, 0.18, LIS);
  K.rimsa(F, PH, E1 - 0.6, 0.6, 0.45, LIS);
  for (const e of K.hrany(F, PH)) if (e.divak > -0.25 && e.L > 6) K.pilastry(F, e.A, e.B, [0.5, e.L - 0.5], 0.9, 0.12, 1.0, E1 - 0.6, LIS);
  // mansarda: strmá spodní část, plochý vršek s dlouhým světlíkem podél t (ortofoto)
  {
    const A = K.ccw(K.odsad(PH, 0.3)), I = K.odsad(PH, -2.3), n = A.length;
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; K.quad('R', F, [...A[i], E1], [...A[j], E1], [...I[j], HM], [...I[i], HM], BRIDL, [1, F.P(0, 0, HM)[1], F.P(0, 0, E1)[1], 0]); }
    K.deska(F, I, HM, BRIDL2, { buf: 'R' });
    K.box(F, 10.6, 12.0, -6.5, 10.0, HM, HM + 0.6, '#8fa4b0', { top: '#a6b9c3' });
    for (const e of K.hrany(F, PH)) if (e.L > 5) vikyre(F, e, E1 + 0.2, Math.max(1, Math.round(e.L / 4.2)), 1.5, LIS, BRIDL);
  }
  // rizalit k JZ s vyšší jehlancovou střechou
  K.box(F, 3.4, 9.6, 12.6, 15.2, K.dno, E1 + 0.6, ZED2);
  K.okna(F, [9.6, 15.2], [3.4, 15.2], { rady: [[1.6, 3.4], [4.9, 6.8], [8.3, 10.1], [11.6, 13.3]], pocet: 2, sirka: 1.2, okraj: 1.2, sklo: SKLO, ram: LIS, ramS: 0.13 });
  K.rimsa(F, [[3.4, 12.6], [9.6, 12.6], [9.6, 15.2], [3.4, 15.2]], E1, 0.6, 0.4, LIS);
  K.jehlan(F, 6.5, 12.4, 4.9, 0.6, E1 + 0.6, HM + 2.6, 4, BRIDL, { rot: Math.PI / 4, vicko: true });
  // nárožní věžička na Z rohu (ortofoto: kulatý roh u silnice)
  {
    const s = 15.4, t = 12.6, r = 2.7;
    K.valec(F, s, t, r, K.dno, E1 + 1.6, 12, ZED);
    const G = F.sub(s, t);
    for (let i = 0; i < 6; i++) {
      const a0 = (i + 0.5) / 6 * Math.PI * 2, a1 = (i + 1.5) / 6 * Math.PI * 2;
      const A = [Math.cos(a0) * r, Math.sin(a0) * r], B = [Math.cos(a1) * r, Math.sin(a1) * r], nn = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      if ((nn[0] * kd[0] + nn[1] * kd[1]) / r < -0.3) continue;
      K.okna(G, B, A, { pocet: 1, sirka: 0.9, rady: [[4.9, 6.8], [8.3, 10.1], [11.6, 13.3], [E1 + 0.1, E1 + 1.3]], sklo: SKLO, ram: null, parapet: false, od: 0.0 });
    }
    K.rimsa(G, Array.from({ length: 12 }, (_, i) => [Math.cos(i / 12 * Math.PI * 2) * r, Math.sin(i / 12 * Math.PI * 2) * r]), E1 - 0.6, 0.6, 0.35, LIS);
    K.rotace(F, s, t, E1 + 1.6, [[3.0, 0], [2.6, 1.4], [1.6, 3.0], [0.6, 4.6], [0.08, 6.0]], 12, BRIDL, { buf: 'R' });
    K.box(G, -0.05, 0.05, -0.05, 0.05, E1 + 7.4, E1 + 8.6, KOV);
  }

  // ========== 2) spojovací křídlo se zelenou střechou ==========
  const PL = [[-6.7, 12.7], [-7.0, 4.4], [-5.9, 4.3], [-5.5, 3.8], [0.2, 3.3], [-0.2, -1.8], [-2.9, -11.2], [-1.1, -13.0], [2.6, -14.7],
    [6.3, -14.8], [9.3, -13.9], [8.9, -12.5], [1.0, -10.0], [1.0, 11.9], [2.1, 11.9]];
  const EL = 6.4;
  K.hranol(F, PL, K.dno, EL, ZED2, { vicko: ZELEN, vickoBuf: 'R' });
  for (const e of K.hrany(F, PL)) {
    if (e.L < 3 || e.divak < -0.3) continue;
    K.okna(F, e.A, e.B, { rady: [[0.6, 2.6], [3.6, 5.6]], rozestup: 2.2, sirka: 1.6, okraj: 0.6, sklo: SKLO2, ram: null, parapet: false });
  }
  K.rimsa(F, PL, EL - 0.3, 0.4, 0.2, LIS);

  // ========== 3) dolní vila k Sadové ==========
  const PV = [[-7.0, 4.4], [-6.7, 12.7], [-6.5, 14.2], [-11.1, 14.5], [-11.3, 12.5], [-20.4, 13.5], [-21.4, 12.2], [-21.1, 11.0], [-22.0, 0.5],
    [-22.9, -10.4], [-8.2, -14.0], [-7.2, -0.6]];
  const EV = 10.6;
  K.hranol(F, PV, K.dno, -1.9, SOKL, { vicko: false });
  K.hranol(F, PV, -1.9, EV, ZED, { vicko: false });
  for (const e of K.hrany(F, PV)) {
    if (e.L < 2.2 || e.soused > 0.5) continue;
    const vid = e.divak > -0.25, ram = vid ? LIS : null;
    const zp = { rozestup: 2.7, sirka: 1.1, okraj: 0.9, sklo: SKLO, ram, ramS: 0.13, parapet: vid };
    if (e.L < 4) { delete zp.rozestup; zp.pocet = 1; }
    K.okna(F, e.A, e.B, { ...zp, rady: [[-1.3, 0.6]], oblouk: vid ? 'pul' : 0, sklo: SKLO2 });
    K.okna(F, e.A, e.B, { ...zp, rady: [[2.0, 4.0], [5.4, 7.3]], oblouk: vid ? 'seg' : 0 });
    K.okna(F, e.A, e.B, { ...zp, rady: [[8.5, 9.9]] });
    if (vid && e.L > 4) K.pasy(F, e.A, e.B, -1.9, 1.3, 0.55, K.sv(ZED, 0.9));
  }
  K.rimsa(F, PV, 1.2, 0.3, 0.2, LIS);
  K.rimsa(F, PV, 4.6, 0.2, 0.12, LIS);
  K.rimsa(F, PV, EV - 0.5, 0.5, 0.45, LIS);
  // hlavní střecha: sedlo s hřebenem podél t (od dolní ulice ke svahu), valby na koncích, zalomená podle obou dílů
  K.sedlo(F, -21.6, -7.2, -12.6, 13.6, EV, 6.2, VSTR, { osa: 't', valba: [3.5, 3.5], presah: 0.35 });
  // příčné štíty s bílým lemem: k Sadové (−s, JV) a k divákovi (+t, JZ)
  const stitVila = (G, w, d, hv) => {   // G: rámec štítu, štít na +t konci (čelo), hloubka d dovnitř (−t)
    K.box(G, -w / 2, w / 2, -d, 0, EV - 0.5, EV + 0.2, ZED);
    K.sedlo(G, -w / 2, w / 2, -d, 0.0, EV, hv, VSTR, { osa: 't', presah: 0.3, stit: ZED });
    K.lem(G, [w / 2 + 0.3, 0.32], [-w / 2 - 0.3, 0.32], [[0, EV - 0.02], [w / 2 + 0.3, EV + hv + 0.05], [w + 0.6, EV - 0.02]], LIS, 0.2, 0.25, -0.1);
    K.okna(G, [w / 2, 0], [-w / 2, 0], { pocet: 2, sirka: 0.8, okraj: w * 0.25, rady: [[EV + 0.4, EV + 1.9]], oblouk: 'pul', sklo: SKLO, ram: LIS, ramS: 0.1, parapet: false });
  };
  for (const t of [-7.5, 0.5, 8.0]) stitVila(F.sub(-21.7, t, -Math.PI / 2), 4.6, 5.0, 4.4);     // čelo k −s (Sadová)
  for (const s of [-18.0, -10.6]) stitVila(F.sub(s, 13.4, 0), 4.4, 5.0, 4.2);                    // čelo k +t (divák)
  stitVila(F.sub(-15, -13.0, Math.PI), 4.4, 4.0, 4.0);                                            // k −t (zahrada)
  // vikýře na hlavní střeše mezi štíty
  for (const [s, t, a] of [[-19.6, 4.3, -Math.PI / 2], [-19.6, -3.6, -Math.PI / 2], [-9.0, -4.0, Math.PI / 2], [-9.0, 4.0, Math.PI / 2]]) {
    const H = F.sub(s, t, a);
    K.box(H, -0.75, 0.75, -1.4, 0, EV + 1.0, EV + 2.6, LIS);
    K.okna(H, [0.75, 0], [-0.75, 0], { pocet: 1, sirka: 0.8, rady: [[EV + 1.3, EV + 2.3]], sklo: SKLO, ram: null, parapet: false });
    K.sedlo(H, -0.75, 0.75, -1.5, 0.15, EV + 2.6, 0.9, VSTR, { osa: 't', presah: 0.1, stit: LIS, tasky: false });
  }
  // komíny
  for (const [s, t] of [[-14.5, 6.5], [-14.5, -6.0], [8.0, -2.0], [14.0, 6.0]]) K.box(F.sub(s, t), -0.4, 0.4, -0.4, 0.4, s < 0 ? EV + 4.5 : HM - 0.4, s < 0 ? EV + 7.0 : HM + 1.3, '#d8cdbb', { top: '#4e4a45' });
}
