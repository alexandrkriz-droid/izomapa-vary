// Dům Vřídelní 89, řadový dům mezi úzkým průchodem u čp. 87 (SZ) a hotelem Astoria čp. 92 (JV). Šedomodrá (holubičí)
// omítka s bílými štuky, průčelí ve třech osách (krajní s jedním oknem, střední s dvojicí oken a balkony), přízemí
// s kavárnou a obchodem, 4 patra, ve 2. patře okna s trojúhelníkovými frontony, hlavní římsa, břidlicová mansarda
// s plochým vrchem a třemi bílými vikýři s trojúhelníkovými štítky.
// Podle: fotky 01 a 02 (čelně od kolonády, se sousedy), 03 (šikmo z chodníku), 04; ortofoto, laser DMP 1G (vrch ~24 m
// nad terénem, 401 m n. m., stejně jako Astoria).
// Rámec G: s podél ulice od SZ rohu (průchod) k JV (Astoria), t od uliční čáry dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1460.48, 1250.44), ang = Math.atan2(1243.08 - 1250.44, 1466.6 - 1460.48);
  const G0 = K.svet.sub(O[0], O[1], ang), ZU = K.vyska(...G0.xy(4.8, -1.5)) - M.g;
  const G = K.svet.sub(O[0], O[1], ang, ZU), DNO = K.dno - ZU - 0.5;
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));

  const ZED = '#b9c1cd', STUK = '#eef0f2', SOKL = '#7d8088', SKLO = '#3c4652', SKLO2 = '#2a3038', ZAB = '#2f3134';
  const STRECHA = '#4d545b', DVERE = '#3f3a36';
  const L = 9.57, TD = 11.6, E = 19.2, V1 = 3.4, K1 = 1.2, V2 = 1.4;   // průčelí, hloubka mansardy, římsa, mansarda

  // ===== hmota
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: STRECHA });
  K.rimsa(G, P, E - 0.6, 0.6, 0.45, STUK);
  K.rimsa(G, P, 4.6, 0.45, 0.2, STUK);
  const RADY = [[5.4, 7.4], [8.9, 10.9], [12.4, 14.4], [15.8, 17.6]];
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || e.n[1] < -0.9) continue;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.95, rady: RADY, sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí (vnějšek vpravo = −t)
  const A = [0, 0], B = [L, 0], POZ = [1.55, 4.3, 5.25, 8.0];
  K.box(G, 0, L, -0.1, 0, 0.5, 4.6, '#6f737a');                     // tmavší parter
  K.okna(G, A, B, { pozice: [1.7, 7.9], pocet: 2, sirka: 2.4, rady: [[0.7, 3.9]], sklo: SKLO2, ram: STUK, ramS: 0.1, parapet: false, sviti: 0.8, od: 0.14 });
  K.dvere(G, A, B, 4.78, 1.5, 3.4, { barva: DVERE, ram: STUK, ramS: 0.15, od: 0.14 });
  // střední rizalit s balkony v 1. a 2. patře
  K.box(G, 3.2, 6.35, -0.25, 0, 5.05, E - 0.6, ZED);
  for (const h of [5.25, 8.75]) {
    K.box(G, 3.3, 6.25, -1.0, 0, h - 0.2, h, STUK, { top: K.sv(STUK, 0.95) });
    K.box(G, 3.3, 6.25, -0.98, -0.93, h + 0.92, h + 1.0, ZAB);
    for (let s = 3.35; s < 6.25; s += 0.25) K.box(G, s - 0.015, s + 0.015, -0.97, -0.94, h, h + 0.92, ZAB);
  }
  for (const [poz, od] of [[[1.55, 8.0], 0.04], [[4.3, 5.25], 0.29]]) {
    K.okna(G, A, B, { pozice: poz, pocet: 2, sirka: 0.9, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.14, parapet: true, pricle: STUK, od });
    for (const u of poz) {
      K.profil(G, [u - 0.7, -od + 0.04], [u + 0.7, -od + 0.04], [[0, 11.15], [1.4, 11.15], [0.7, 11.75]], 0.2, STUK, { od: -0.2 });   // frontony 2. patra
      for (const h of [7.65, 14.65]) K.box(G, u - 0.65, u + 0.65, -0.18 - od + 0.04, -od + 0.04, h, h + 0.15, STUK);
    }
  }
  for (const s of [0.15, L - 0.15]) K.box(G, s - 0.15, s + 0.15, -0.12, 0, 4.6, E - 0.6, STUK);   // nárožní lizény

  // ===== břidlicová mansarda a vikýře
  K.mansarda(G, 0, L, 0, TD, E, V1, K1, V2, STRECHA, { presah: 0.25 });
  for (const u of [1.55, 4.78, 8.0]) {
    const W = 1.35, G2 = G.sub(u, 0.45, Math.PI);
    K.box(G2, -W / 2, W / 2, -1.5, 0, E + 0.3, E + 2.2, STUK);
    K.okna(G2, [W / 2, 0], [-W / 2, 0], { pocet: 1, sirka: 0.8, rady: [[E + 0.55, E + 1.95]], ram: null, parapet: false, pricle: STUK, sklo: SKLO });
    K.stit(G2, [W / 2 + 0.1, 0.02], [-W / 2 - 0.1, 0.02], E + 2.2, 0.7, STUK, 'troj', { tl: 0.15 });
    K.sedlo(G2, -W / 2, W / 2, -1.7, 0.15, E + 2.2, 0.7, STRECHA, { osa: 't', presah: 0.1, stit: false });
  }
  K.box(G, 7.6, 8.3, 8.0, 8.7, E + V1 + V2 - 0.3, E + V1 + V2 + 1.1, '#c9c9c4', { top: '#4e4a45' });
}
