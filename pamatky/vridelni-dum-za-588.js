// Dům bez adresy ve Vřídelní, nejsevernější dům řady: mezi budovou I. P. Pavlova 78 (SZ) a domem čp. 588 (JV).
// ODHAD BEZ FOTKY (dům není na žádném záběru z Commons). Navazuje na čp. 588: světlá omítka, parter s výlohou,
// kordon a hlavní římsa ve stejných výškách, 3 patra oken se šambránami (2 osy na úzkém průčelí), strmá červená
// střecha s hřebenem do hloubky bloku (podle ortofota), k ulici zvalbená, se dvěma malými vikýři.
// Podle: ortofoto (červená střecha po celé hloubce parcely), laser DMP 1G (bod u zadní hrany ~396 m n. m. ≈ hřeben
// ~19,6 m nad chodníkem), výšky od chodníku před průčelím jako u čp. 588.
// Rámec G: s podél ulice od SZ rohu k JV rohu (čp. 588), t od uliční čáry dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1397.57, 1337.32), ang = Math.atan2(1331.32 - 1337.32, 1400.83 - 1397.57);
  const G0 = K.svet.sub(O[0], O[1], ang), ZU = K.vyska(...G0.xy(3.4, -1.5)) - M.g;   // h = 0 na chodníku před domem
  const G = K.svet.sub(O[0], O[1], ang, ZU), DNO = K.dno - ZU - 0.5;
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));

  const ZED = '#e3e0d8', STUK = '#f2f0ea', SOKL = '#9d9a93', SKLO = '#3c4652', SKLO2 = '#2e3640', DVERE = '#4a4440';
  const STRECHA = '#9c4a30';
  const L = 6.83, E = 16.0, HR = 19.8, T1 = 21.6;                    // šířka průčelí, římsa (jako čp. 588), hřeben, hloubka střechy

  // ===== hmota
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: STRECHA });
  K.rimsa(G, P, E - 0.5, 0.5, 0.35, STUK);
  K.rimsa(G, P, 4.4, 0.4, 0.15, STUK);
  // jen zadní stěna do svahu (boky stojí u sousedů)
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || e.n[1] < 0.7) continue;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.9, rady: [[8.9, 10.7], [12.4, 14.2]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí k řece (vnějšek vpravo = −t)
  const A = [0, 0], B = [L, 0], POZ = [1.9, 4.93];
  for (const s of [0.25, 3.45, 6.58]) K.box(G, s - 0.25, s + 0.25, -0.15, 0, 0.5, 4.4, STUK);
  K.okna(G, A, B, { pozice: [1.9], pocet: 1, sirka: 2.4, rady: [[0.6, 3.6]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.7 });
  K.dvere(G, A, B, 5.0, 1.4, 3.2, { barva: DVERE, ram: STUK, ramS: 0.12 });
  const okna = (rady) => K.okna(G, A, B, { pozice: POZ, pocet: 2, sirka: 1.1, rady, sklo: SKLO, ram: STUK, ramS: 0.14, parapet: true, pricle: '#f6f6f2' });
  okna([[5.4, 7.3]]); okna([[8.9, 10.8], [12.4, 14.3]]);
  for (const u of POZ) K.box(G, u - 0.8, u + 0.8, -0.2, 0, 7.55, 7.75, STUK);
  K.box(G, 0, 0.35, -0.08, 0, 4.4, E - 0.5, STUK); K.box(G, L - 0.35, L, -0.08, 0, 4.4, E - 0.5, STUK);

  // ===== střecha: hřeben do hloubky, k ulici valba, vzadu štít (do svahu)
  K.sedlo(G, 0, L, 0, T1, E, HR - E, STRECHA, { osa: 't', valba: [2.4, 0], presah: 0.3, stit: ZED });
  for (const u of POZ) K.vikyr(G, u, 0.5, Math.PI, 1.3, 2.0, E + 0.3, 1.6, ZED, STRECHA, { ram: STUK });
  K.box(G, 3.1, 3.7, 12.0, 12.6, E, HR + 0.9, '#c9c6bf', { top: '#4e4a45' });
  K.box(G, 3.1, 3.7, 18.0, 18.6, E, HR + 0.7, '#c9c6bf', { top: '#4e4a45' });
}
