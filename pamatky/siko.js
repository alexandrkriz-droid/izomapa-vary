// SIKO, Jenišov 125 (Karlovy Vary) – prodejna koupelen. Modelář: modelar-27c.
// BEZ FOTKY (Commons nic nevrátil) – podle ortofota ČÚZK a laseru DMP 1G, vzhled odhadnut.
// Areál ze tří dílů z dat (sdílí zdi, jedna stavba): severovýchodní hala s nízkou sedlovou střechou z tmavého plechu
// (laser: hřeben ~10 m v ose, okap ~7 m), na ni na západě navazuje plochý díl 7,3 m a na jihu plochý showroom 7,1 m
// se vstupem a přístřeškem k parkovišti (ortofoto: světlejší střecha, stání před vstupem). Světlé fasády z plechu,
// tlumeně červený pás pod atikou u vstupu, výlohy. Žádná loga ani nápisy.
// Rámec G = rám z dat: +s ≈ západojihozápad, +t ≈ jihojihovýchod.
export default function (M, K) {
  const G = K.ramec(M.ram.x, M.ram.y, M.g, M.ram.a), D = K.dno;
  const PLECH = '#d9dad6', PLECH2 = '#cdcfcc', SPARA = '#babdbc', SOKL = '#7b7f81', ATIKA = '#a9adb0', CERV = '#a4504a';
  const STR_T = '#5d6266', STR_P = '#878b8d', STR_S = '#b4b7b6', SKLO = '#3b4651', SKLO2 = '#56636f', VRATA = '#7e8489', TECH = '#c0c3c4';
  const Z0 = 0.8, g = (s, t) => K.vyskaF(G, s, t);
  // půdorysy z jsonu (ne z M.budovy): v sousedním čtverci u švu jsou ve scéně jen některé díly a pořadí by se posunulo
  const off = [M.data.ram.x - M.ram.x, M.data.ram.y - M.ram.y];
  const plocha = (P) => Math.abs(P.reduce((s, [x0, y0], i) => { const [x1, y1] = P[(i + 1) % P.length]; return s + x0 * y1 - x1 * y0; }, 0) / 2);
  const RING = M.data.budovy.map((b) => b.ring.map(([x, y]) => [x - off[0], y - off[1]])).sort((a, b) => plocha(b) - plocha(a));
  const [PA, PB, PC] = RING.map((r) => K.zjednodus(K.ccw(r.map(([x, y]) => G.st(x, y))), 0.3));
  const HA = Z0 + 7.0, RA = Z0 + 10.0, HB = Z0 + 7.3, HC = Z0 + 7.1;

  const steny = (Q, h, o = {}) => {
    K.hranol(G, Q, D, h, o.zed || PLECH, { vicko: false });
    for (const e of K.hrany(G, Q)) {
      if (e.soused > 0.6) continue;
      const off = (p, k = 0.04) => [p[0] + e.n[0] * k, p[1] + e.n[1] * k];
      if (e.L > 3) K.pasy(G, e.A, e.B, Z0 + 1.0, h - 1.2, 1.1, SPARA, { od: 0.02 });
      K.quad('X', G, [...off(e.A), D], [...off(e.B), D], [...off(e.B), Z0 + 0.7], [...off(e.A), Z0 + 0.7], SOKL);
      if (o.pas) K.quad('X', G, [...off(e.A), h - 1.2], [...off(e.B), h - 1.2], [...off(e.B), h - 0.4], [...off(e.A), h - 0.4], o.pas);
    }
  };
  // ---------- A: severovýchodní hala se sedlovou střechou ----------
  steny(PA, HA);
  {
    // obdélník střechy natočený podle delší osy dílu A (mírně šikmý vůči rámu)
    const [a, b, c, d] = PA, ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const cx = (a[0] + b[0] + c[0] + d[0]) / 4, cy = (a[1] + b[1] + c[1] + d[1]) / 4, L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const W = Math.hypot(d[0] - a[0], d[1] - a[1]), R = G.sub(cx, cy, ang);
    K.sedlo(R, -L / 2, L / 2, -W / 2, W / 2, HA, RA - HA, STR_T, { presah: 0.3, stit: PLECH2, tasky: false });
    for (const sx of [-L / 2 + 0.05, L / 2 - 0.05]) K.box(R, sx - 0.05, sx + 0.05, -W / 2 - 0.3, W / 2 + 0.3, HA - 0.2, HA, ATIKA);
    K.box(R, -6, -4.6, -2.2, -0.8, RA - 1.2, RA + 0.6, TECH);
  }
  // ---------- B: západní plochý díl ----------
  steny(PB, HB, { pas: PLECH2 });
  K.rimsa(G, PB, HB - 0.4, 0.4, 0.05, ATIKA);
  K.deska(G, K.odsad(PB, -0.2), HB - 0.15, STR_P, { buf: 'R' });
  // ---------- C: showroom se vstupem ----------
  steny(PC, HC, { pas: CERV });
  K.rimsa(G, PC, HC - 0.4, 0.4, 0.05, ATIKA);
  K.deska(G, K.odsad(PC, -0.2), HC - 0.15, STR_S, { buf: 'R' });
  K.box(G, 17, 20, 4, 7, HC - 0.15, HC + 1.0, TECH);

  // ---------- okna, vrata, vstup ----------
  const ok = (A, B, o) => K.okna(G, A, B, { sklo: SKLO, ram: '#8f969b', ramS: 0.08, parapet: false, sviti: 0.45, ...o });
  // C jih (k parkovišti): výlohy a vstup s přístřeškem
  const CJ = [[26.8, 12.2], [13, 12.2]];
  ok(CJ[0], CJ[1], { rady: [[Z0 + 0.3, Z0 + 4.0]], rozestup: 3.0, sirka: 2.4, okraj: 1.2 });
  K.box(G, 14, 26, 12.2, 15.2, Z0 + 4.2, Z0 + 4.55, '#9ea4a8', { top: '#b9bdbf' });
  for (const s of [14.6, 25.4]) K.box(G, s - 0.12, s + 0.12, 14.8, 15.1, Math.min(Z0, g(s, 15)) - 0.3, Z0 + 4.2, '#8f969b');
  // C západ: výlohy
  ok([26.8, 1.6], [26.9, 12.2], { rady: [[Z0 + 0.6, Z0 + 3.6]], rozestup: 3.2, sirka: 2.2, okraj: 1.2 });
  // B západ a jih: okna kanceláří nahoře, vrata dole na západě
  ok([31.4, -2.8], [31.4, 1.7], { rady: [[Z0 + 4.2, Z0 + 5.8]], pocet: 1, sirka: 2.4, sviti: 0.2 });
  ok([32.4, -3.1], [32.6, -7.6], { rady: [[Z0 + 4.2, Z0 + 5.8]], pocet: 1, sirka: 2.4, sviti: 0.2 });
  K.okna(G, [31.5, -7.8], [31.5, -12.1], { pocet: 1, sirka: 3.2, rady: [[Z0, Z0 + 3.6]], sklo: VRATA, ram: SOKL, ramS: 0.1, parapet: false, sviti: 0 });
  ok([31.4, 1.7], [26.9, 1.6], { rady: [[Z0 + 4.2, Z0 + 5.8]], pocet: 1, sirka: 2.2, sviti: 0.2 });
  // A jih (dvůr s kamiony): vrata a pás oken
  const AJ = [PA[2], PA[3]];
  K.okna(G, AJ[0], AJ[1], { rady: [[Z0, Z0 + 4.0]], pozice: [10, 20, 32], pocet: 3, sirka: 3.6, sklo: VRATA, ram: SOKL, ramS: 0.12, parapet: false, sviti: 0 });
  ok(AJ[0], AJ[1], { rady: [[Z0 + 4.8, Z0 + 6.0]], rozestup: 3.6, sirka: 2.4, okraj: 3, sklo: SKLO2, sviti: 0.15 });
}
