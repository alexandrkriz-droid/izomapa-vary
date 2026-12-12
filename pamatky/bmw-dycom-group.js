// BMW DyCom Group, Jenišov 187 (Karlovy Vary) – autosalon se servisem. Modelář: modelar-27c.
// BEZ FOTKY (Commons nic nevrátil) – podle ortofota ČÚZK a laseru DMP 1G (ploché střechy 6–6,9 m), vzhled odhadnut.
// Dva díly z dat: hlavní budova (severovýchodní část s bílou střechou = showroom, jihozápadní část se šedou střechou
// = servis) a nižší jižní díl 5,4 m (servis/příjem vozů). Showroom prosklený k silnici a parkovišti (SV a JV) pod tmavou
// atikou, servis světle šedý plech se sekčními vraty na západní straně (ortofoto: auta čekající u západní fasády).
// Žádná loga ani nápisy. Rámec G = rám z dat: +s ≈ severovýchod, +t ≈ severozápad.
export default function (M, K) {
  const G = K.ramec(M.ram.x, M.ram.y, M.g, M.ram.a), D = K.dno;
  const PLECH = '#d3d5d4', SPARA = '#b7bbbb', SOKL = '#6f7376', ANTR = '#4a4f55', ATIKA = '#a9adb0';
  const BILA = '#e2e2de', SEDA = '#a8abab', SEDA2 = '#9a9e9f', SKLO = '#3a4652', SKLO2 = '#566370', VRATA = '#8a9095', TECH = '#c2c5c6';
  const Z0 = -0.3, HS = Z0 + 6.6, HV = Z0 + 6.1, HJ = Z0 + 5.4, SR = 1.0;   // SR = hranice showroom | servis (s)
  const g = (s, t) => K.vyskaF(G, s, t);
  const orez = (Q, f) => {
    const out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out;
  };
  const [P1, P2] = [0, 1].map((i) => K.pudorys(i, G, 0.3));
  const SH = orez(P1, (q) => q[0] - SR), SV = orez(P1, (q) => SR - q[0]);

  // hmota: sokl, zdi, atika a střecha; o.sklo = prosklení dole na hranách, kde vrátí true
  const blok = (Q, h, strecha, o = {}) => {
    K.hranol(G, Q, D, h, o.zed || PLECH, { vicko: false });
    for (const e of K.hrany(G, Q)) {
      if (e.soused > 0.6) continue;
      const off = (p, k = 0.04) => [p[0] + e.n[0] * k, p[1] + e.n[1] * k];
      if (o.sklo && o.sklo(e)) {
        K.okna(G, e.A, e.B, { rady: [[Z0 + 0.15, h - 1.5]], rozestup: 2.5, sirka: 2.35, okraj: 1.3, sklo: SKLO, ram: '#7c838a', ramS: 0.07, parapet: false, sviti: 0.6, od: 0.05 });
        K.quad('X', G, [...off(e.A, 0.1), h - 1.4], [...off(e.B, 0.1), h - 1.4], [...off(e.B, 0.1), h], [...off(e.A, 0.1), h], ANTR);
      } else if (e.L > 3) K.pasy(G, e.A, e.B, Z0 + 1.0, h - 0.6, 1.0, SPARA, { od: 0.02 });
      K.quad('X', G, [...off(e.A), D], [...off(e.B), D], [...off(e.B), Z0 + 0.15], [...off(e.A), Z0 + 0.15], SOKL);
    }
    K.rimsa(G, Q, h - 0.35, 0.35, 0.05, o.atika || ATIKA);
    K.deska(G, K.odsad(Q, -0.2), h - 0.15, strecha, { buf: 'R' });
  };
  blok(SH, HS, BILA, { atika: ANTR, sklo: (e) => (e.n[0] > 0.5 || e.n[1] < -0.5 || (e.n[1] > 0.5 && e.A[0] > 3)) && e.L > 4 });
  blok(SV, HV, SEDA);
  blok(P2, HJ, SEDA2);

  // servis: sekční vrata na jihozápadní straně (k divákovi), okna dílen
  for (const e of [...K.hrany(G, SV), ...K.hrany(G, P2)]) {
    if (e.soused > 0.6 || e.L < 6) continue;
    const h = e.n[0] < -0.5 ? Z0 + 3.8 : 0;
    if (h) K.okna(G, e.A, e.B, { rady: [[Math.max(Z0, g((e.A[0] + e.B[0]) / 2 - 1, (e.A[1] + e.B[1]) / 2)), h]], rozestup: 4.6, sirka: 3.4, okraj: 1.6, sklo: VRATA, ram: SOKL, ramS: 0.1, parapet: false, sviti: 0 });
    if (e.n[1] < -0.5) K.okna(G, e.A, e.B, { rady: [[Z0 + 4.2, Z0 + 5.0]], rozestup: 3.0, sirka: 2.2, okraj: 2, sklo: SKLO2, ram: null, parapet: false, sviti: 0.3 });
    if (e.n[1] > 0.5) K.okna(G, e.A, e.B, { rady: [[Z0 + 3.6, Z0 + 4.8]], rozestup: 3.0, sirka: 2.0, okraj: 2, sklo: SKLO2, ram: null, parapet: false, sviti: 0.3 });
  }
  // vzduchotechnika (ortofoto: drobné prvky na střechách)
  for (const [s, t, w, d, h] of [[-10, 4, 3, 2, HV], [-16, -8, 2, 2, HV], [8, 4, 4, 2.5, HS], [-8, -14, 2, 1.5, HJ]]) K.box(G, s - w / 2, s + w / 2, t - d / 2, t + d / 2, h - 0.15, h + 0.9, TECH, { top: '#d0d3d4' });
}
