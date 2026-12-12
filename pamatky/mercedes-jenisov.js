// Mercedes-Benz Karlovy Vary (autosalon), Daimlerova 202, Jenišov. Modelář: modelar-27c.
// BEZ FOTKY (Commons nic nevrátil) – podle ortofota ČÚZK a laseru DMP 1G (ploché střechy, medián 8 m, max 9,8 m),
// vzhled odhadnut. Východní blok = showroom (vyšší, prosklený k silnici na jih a k parkovišti na východ), západní křídlo
// = servis a sklad (vrata na severu ke dvoru, pás oken na jihu). Bílá střecha, fotovoltaika na jižní polovině křídla,
// světlíky a vzduchotechnika podle ortofota. Fasády stříbrošedý hliníkový obklad, tmavý sokl. Žádná loga ani nápisy.
// Rámec G = rám z dat: +s ≈ východoseverovýchod, +t ≈ severoseverozápad. Půdorys z dat bez drobných výstupků (sloupky).
export default function (M, K) {
  const G = K.ramec(M.ram.x, M.ram.y, M.g, M.ram.a), D = K.dno;
  const OBKLAD = '#cfd2d3', OBKLAD2 = '#c2c6c8', SPARA = '#b1b5b7', SOKL = '#6d7175', ANTR = '#4d5257', ATIKA = '#a7acaf';
  const STRECHA = '#dfdfdb', FV = '#2f3a4a', FV2 = '#3c4859', SKLO = '#39454f', SKLO2 = '#56636f', VRATA = '#8a9095', TECH = '#c2c5c6';
  const Z0 = 1.0, HZ = Z0 + 8.0, HV = Z0 + 8.8, SX = 13.5;
  const g = (s, t) => K.vyskaF(G, s, t);
  const P = [[-41.3, -5.8], [-14.3, -5.9], [-14.3, -11.3], [16.3, -11.4], [16.3, -22.4], [21.4, -22.5], [21.4, -21.1], [40.2, -21.2],
    [40.3, 21.2], [11.1, 21.3], [11.0, 16.2], [-41.2, 16.2]];
  const orez = (Q, f) => {
    const out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out;
  };
  const ZW = orez(P, (q) => SX - q[0]), VB = orez(P, (q) => q[0] - SX);

  const blok = (Q, h, o = {}) => {
    K.hranol(G, Q, D, h, o.zed || OBKLAD, { vicko: false });
    for (const e of K.hrany(G, Q)) {
      if (Math.abs(e.A[0] - SX) < 0.01 && Math.abs(e.B[0] - SX) < 0.01) continue;   // vnitřní spoj dílů
      const off = (p, k = 0.04) => [p[0] + e.n[0] * k, p[1] + e.n[1] * k];
      if (o.sklo && o.sklo(e)) {
        K.okna(G, e.A, e.B, { rady: [[Z0 + 0.15, h - 1.6]], rozestup: 2.6, sirka: 2.45, okraj: 1.2, sklo: SKLO, ram: '#8c9399', ramS: 0.07, parapet: false, sviti: 0.6, od: 0.05 });
        K.quad('X', G, [...off(e.A, 0.1), h - 1.5], [...off(e.B, 0.1), h - 1.5], [...off(e.B, 0.1), h], [...off(e.A, 0.1), h], o.lem || OBKLAD2);
      } else if (e.L > 3) K.pasy(G, e.A, e.B, Z0 + 0.8, h - 0.5, 1.2, SPARA, { od: 0.02 });
      K.quad('X', G, [...off(e.A), D], [...off(e.B), D], [...off(e.B), Z0 + 0.4], [...off(e.A), Z0 + 0.4], SOKL);
    }
    K.rimsa(G, Q, h - 0.4, 0.4, 0.05, o.atika || ATIKA);
    K.deska(G, K.odsad(Q, -0.2), h - 0.15, STRECHA, { buf: 'R' });
  };
  // showroom: prosklený na jih (k silnici), východ a sever (k parkovištím)
  blok(VB, HV, { sklo: (e) => e.L > 4 && e.n[0] > -0.5, atika: ANTR, lem: ANTR });
  blok(ZW, HZ);

  // ---------- západní křídlo: okna na jihu, vrata na severu a západě ----------
  for (const e of K.hrany(G, ZW)) {
    if (e.L < 5 || Math.abs(e.A[0] - SX) < 0.01) continue;
    const z = Math.max(Z0, g((e.A[0] + e.B[0]) / 2 + e.n[0] * 2, (e.A[1] + e.B[1]) / 2 + e.n[1] * 2));
    if (e.n[1] < -0.5) {
      K.okna(G, e.A, e.B, { rady: [[Z0 + 0.8, Z0 + 3.2]], rozestup: 3.0, sirka: 2.4, okraj: 1.5, sklo: SKLO2, ram: null, parapet: false, sviti: 0.35 });
      K.okna(G, e.A, e.B, { rady: [[Z0 + 4.6, Z0 + 6.6]], rozestup: 3.0, sirka: 2.4, okraj: 1.5, sklo: SKLO2, ram: null, parapet: false, sviti: 0.3 });
    }
    if (e.n[1] > 0.5) K.okna(G, e.A, e.B, { rady: [[z, Z0 + 4.2]], rozestup: 5.0, sirka: 3.6, okraj: 3, sklo: VRATA, ram: SOKL, ramS: 0.1, parapet: false, sviti: 0 });
    if (e.n[0] < -0.5) K.okna(G, e.A, e.B, { rady: [[z, Z0 + 4.2]], pocet: 2, sirka: 3.6, okraj: 4, sklo: VRATA, ram: SOKL, ramS: 0.1, parapet: false, sviti: 0 });
  }
  // přístřešek vstupu na jihovýchodním nároží showroomu
  K.box(G, 22, 34, -25.2, -21.2, Z0 + 4.3, Z0 + 4.7, ANTR, { top: '#7f858a' });

  // ---------- střecha: fotovoltaika, světlíky, vzduchotechnika (ortofoto) ----------
  const fv = (s0, s1, t0, t1, h) => {
    for (let t = t0; t + 1.6 <= t1 + 0.01; t += 2.2) {
      const G2 = G;
      K.quad('X', G2, [s0, t, h + 0.25], [s1, t, h + 0.25], [s1, t + 1.6, h + 0.75], [s0, t + 1.6, h + 0.75], FV, [0, 1, 1, 0]);
      K.quad('X', G2, [s1, t + 1.6, h + 0.75], [s0, t + 1.6, h + 0.75], [s0, t + 1.6, h + 0.25], [s1, t + 1.6, h + 0.25], FV2);
    }
  };
  fv(-12, 12, -10.6, -2.5, HZ - 0.15); fv(-40, -15, -5.2, -1.0, HZ - 0.15); fv(-3, 11, -1.2, 1.0, HZ - 0.15);
  for (const [s, t, w, d] of [[6.3, 5.5, 9, 3.6], [-23.5, 4.5, 9, 4.5], [-31.5, 3.5, 3.5, 2.5]]) K.box(G, s - w / 2, s + w / 2, t - d / 2, t + d / 2, HZ - 0.15, HZ + 0.45, '#e8e9e5', { top: '#a9b7bf' });
  K.box(G, 17.5, 23, 13.5, 18.5, HV - 0.15, HV + 1.4, TECH, { top: '#d0d3d4' });
  K.box(G, 25, 28, 12, 14, HV - 0.15, HV + 0.9, TECH);
}
