// Dům Vřídelní 86 (hotel Petr, restaurace), řadový dům mezi hrázděným domem Petr čp. 85 (SZ) a vysokým krémovým čp. 87 (JV).
// Bledě modrošedá omítka s bílými šambránami, 5 os, přízemí s restaurací pod dlouhou světlou markýzou, 3 patra (okna
// s rovnými nadokenními římsami), korunní římsa, strmá červenohnědá tašková střecha s hřebenem podél ulice a třemi bílými
// štítovými vikýři. Nápis hotelu vynechán.
// Podle: fotky 01 a 02 (čelně od kolonády, poměr výšek k domu Petr), 03–09, ortofoto, laser DMP 1G (max 19,9 m, p90 18 m).
// Rámec G: s podél ulice od SZ rohu (dům Petr) k JV (čp. 87), t od uliční čáry dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1444.66, 1270.89), ang = Math.atan2(1262.91 - 1270.89, 1450.8 - 1444.66);
  const G0 = K.svet.sub(O[0], O[1], ang), ZU = K.vyska(...G0.xy(5.0, -1.5)) - M.g;
  const G = K.svet.sub(O[0], O[1], ang, ZU), DNO = K.dno - ZU - 0.5;
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));

  const ZED = '#d2dbe5', BILA = '#f2f3f1', SOKL = '#9a9b98', SKLO = '#3c4652', SKLO2 = '#2e3640', DVERE = '#4a4038';
  const STRECHA = '#8f4c3c', MARKYZA = '#e9e1c8';
  const L = 10.07, E = 16.4, HR = 20.6, TR = 4.6;                 // šířka průčelí, korunní římsa, hřeben, hloubka hřebene

  // ===== hmota
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: false });
  K.rimsa(G, P, E - 0.5, 0.5, 0.4, BILA);
  K.rimsa(G, P, 3.9, 0.35, 0.15, BILA);
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || e.n[1] < -0.9) continue;
    const n = Math.max(1, Math.round(e.L / 2.4)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.9, rady: [[4.6, 6.4], [8.4, 10.2], [12.2, 14.0]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí (vnějšek vpravo = −t)
  const A = [0, 0], B = [L, 0], POZ = [1.1, 3.05, 5.03, 7.0, 8.97];
  K.okna(G, A, B, { pozice: [1.1, 3.05, 7.0, 8.97], pocet: 4, sirka: 1.4, rady: [[0.6, 3.2]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.8 });
  K.dvere(G, A, B, 5.03, 1.4, 3.0, { barva: DVERE, ram: BILA, ramS: 0.15 });
  // dlouhá světlá markýza restaurace
  {
    const a = K.sv(MARKYZA, 0.9);
    K.quad('X', G, [0.1, 0, 3.4], [L - 0.1, 0, 3.4], [L - 0.1, -2.6, 2.7], [0.1, -2.6, 2.7], MARKYZA);
    K.quad('X', G, [0.1, -2.6, 2.7], [L - 0.1, -2.6, 2.7], [L - 0.1, -2.6, 2.4], [0.1, -2.6, 2.4], a);
  }
  // patra: okna v bílých šambránách s rovnou nadokenní římsou
  K.okna(G, A, B, { pozice: POZ, pocet: 5, sirka: 1.05, rady: [[4.6, 6.5], [8.4, 10.3], [12.2, 14.1]], sklo: SKLO, ram: BILA, ramS: 0.13, parapet: true, pricle: BILA });
  for (const h of [6.75, 10.55, 14.35]) for (const u of POZ) K.box(G, u - 0.72, u + 0.72, -0.2, 0, h, h + 0.15, BILA);

  // ===== střecha a vikýře
  K.sedlo(G, 0, L, 0, 2 * TR, E, HR - E, STRECHA, { presah: 0.35, stit: ZED });
  for (const u of [2.1, 5.03, 7.95]) {
    const W = 1.5, G2 = G.sub(u, 0.5, Math.PI);
    K.box(G2, -W / 2, W / 2, -2.2, 0, E - 0.2, E + 2.0, BILA);
    K.okna(G2, [W / 2, 0], [-W / 2, 0], { pocet: 1, sirka: 0.85, rady: [[E + 0.3, E + 1.7]], ram: null, parapet: false, pricle: BILA, sklo: SKLO });
    K.stit(G2, [W / 2 + 0.1, 0.02], [-W / 2 - 0.1, 0.02], E + 2.0, 0.8, BILA, 'troj', { tl: 0.15 });
    K.sedlo(G2, -W / 2, W / 2, -2.4, 0.15, E + 2.0, 0.8, STRECHA, { osa: 't', presah: 0.12, stit: false });
  }
  K.box(G, 6.6, 7.3, 5.8, 6.5, HR - 1.2, HR + 1.1, '#e7e6e1', { top: '#4e4a45' });
}
