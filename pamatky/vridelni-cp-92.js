// Dům Vřídelní 92 (hotel Astoria), široký řadový dům mezi modrošedým čp. 89 (SZ) a bílým domem Tři lilie čp. 94 (JV).
// Světle okrová omítka s bohatou štukovou výzdobou (naznačeno šambránami, frontony, kordony), 5 os (krajní a střední
// s dvojicemi oken), vysoké přízemí s výlohami, hotelovým vstupem uprostřed a světlým kladím, 3 vysoká patra
// (1. patro s půlkruhově zaklenutými okny a balkony s kuželkovou balustrádou v krajních osách), hlavní římsa,
// břidlicová mansarda s plochým vrchem a pěti vikýřovými štíty v líci průčelí (krajní vyšší). Nápis a vlajky vynechány.
// Podle: fotky 01 a 02 (čelně od kolonády; výšky z poměrů, celkem ~24 m), 03 (vstup z chodníku), 04–06; ortofoto,
// laser DMP 1G (vrch rovně ~23,9 m nad terénem ≈ 401 m n. m.).
// Rámec G: s podél ulice od SZ rohu (čp. 89) k JV (čp. 94), t od uliční čáry dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1466.6, 1243.08), ang = Math.atan2(1230.98 - 1243.08, 1477.17 - 1466.6);
  const G0 = K.svet.sub(O[0], O[1], ang), ZU = K.vyska(...G0.xy(8.0, -1.5)) - M.g;
  const G = K.svet.sub(O[0], O[1], ang, ZU), DNO = K.dno - ZU - 0.5;
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));

  const ZED = '#e8c99c', STUK = '#f5e8cc', PARTER = '#dcbf92', SOKL = '#9a8f7e', SKLO = '#3c4652', SKLO2 = '#2e3640';
  const STRECHA = '#5c6563', DVERE = '#4a3a2c';
  const L = 16.07, TD = 15.3, E = 20.4, V1 = 2.6, K1 = 1.2, V2 = 1.2;  // průčelí, hloubka mansardy, římsa, mansarda

  // ===== hmota
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: STRECHA });
  K.rimsa(G, P, E - 0.7, 0.7, 0.5, STUK);
  K.rimsa(G, P, 5.2, 0.6, 0.25, STUK);
  K.rimsa(G, P, 10.5, 0.25, 0.12, STUK);
  K.rimsa(G, P, 15.1, 0.25, 0.12, STUK);
  const RADY = [[6.6, 8.9], [11.4, 13.7], [15.9, 17.9]];
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || e.n[1] < -0.9) continue;
    const n = Math.max(1, Math.round(e.L / 3.0)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: RADY, sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí (vnějšek vpravo = −t)
  const A = [0, 0], B = [L, 0], OSY = [2.4, 5.4, 8.03, 10.65, 13.65];
  const PARY = [2.4, 8.03, 13.65], JEDN = [5.4, 10.65];
  const dvo = (osy) => osy.flatMap((u) => [u - 0.5, u + 0.5]);
  // parter: světlejší podklad, výlohy mezi pilastry, vstup uprostřed
  K.box(G, 0, L, -0.12, 0, 0.5, 5.2, PARTER);
  K.pilastry(G, A, B, [0.3, 3.9, 6.75, 9.3, 12.15, 15.77], 0.5, 0.2, 0.5, 5.2, STUK);
  K.okna(G, A, B, { pozice: [2.1, 5.3, 10.75, 13.95], pocet: 4, sirka: 2.4, rady: [[1.0, 3.9]], sklo: SKLO2, ram: STUK, ramS: 0.12, parapet: false, sviti: 0.8, od: 0.16 });
  K.dvere(G, A, B, 8.03, 1.9, 3.9, { barva: DVERE, ram: STUK, ramS: 0.2, oblouk: 'seg', od: 0.16 });
  // patra
  const okna = (poz, rady, o = {}) => K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka: 0.8, rady, sklo: SKLO, ram: STUK, ramS: 0.16, parapet: true, pricle: STUK, ...o });
  okna(dvo(PARY), [RADY[0]], { oblouk: 'pul' }); okna(JEDN, [RADY[0]], { oblouk: 'pul', sirka: 1.1 });
  okna(dvo([8.03]), [RADY[1]]); okna([2.4, 5.4, 10.65, 13.65], [RADY[1]], { sirka: 1.1 });
  okna(dvo(PARY), [RADY[2]]); okna(JEDN, [RADY[2]], { sirka: 1.1 });
  // frontony / kartuše nad okny 2. patra a nad okny 1. patra
  for (const u of OSY) {
    K.profil(G, [u - 1.0, 0], [u + 1.0, 0], [[0, 13.95], [2.0, 13.95], [1.0, 14.6]], 0.22, STUK, { od: -0.22 });
    K.box(G, u - 0.45, u + 0.45, -0.2, 0, 9.55, 10.25, STUK);
  }
  // balkony s balustrádou v krajních osách (1. a 2. patro)
  for (const u of [2.4, 13.65]) for (const h of [6.3, 11.1]) {
    K.box(G, u - 1.1, u + 1.1, -0.85, 0, h - 0.25, h, STUK, { top: K.sv(STUK, 0.95) });
    K.box(G, u - 1.1, u + 1.1, -0.85, -0.7, h, h + 0.9, STUK, { top: K.sv(STUK, 0.95) });
  }

  // ===== mansarda a vikýřové štíty v líci průčelí
  K.mansarda(G, 0, L, 0, TD, E, V1, K1, V2, STRECHA, { presah: 0.25 });
  OSY.forEach((u, i) => {
    const kraj = i === 0 || i === 4, W = kraj ? 2.3 : 1.6, u0 = u - W / 2, hS = E + (kraj ? 2.9 : 2.3);
    K.box(G, u0, u0 + W, 0, 1.6, E - 0.3, hS, ZED);
    K.okna(G, [u0, 0], [u0 + W, 0], { pozice: kraj ? [W / 2 - 0.45, W / 2 + 0.45] : [W / 2], pocet: kraj ? 2 : 1, sirka: 0.75, rady: [[E + 0.4, hS - 0.5]], oblouk: kraj ? 0 : 'seg', sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false, od: 0.04 });
    K.stit(G, [u0, 0.02], [u0 + W, 0.02], hS, kraj ? 1.1 : 0.7, ZED, kraj ? 'vlna' : 'pul', { tl: 0.25 });
    K.sedlo(G, u0, u0 + W, -0.05, 1.8, hS, kraj ? 1.0 : 0.6, STRECHA, { osa: 't', presah: 0.08, stit: false });
  });
  K.box(G, 4.0, 4.7, 9.0, 9.7, E + V1 + V2 - 0.3, E + V1 + V2 + 1.1, '#cdbf9f', { top: '#4e4a45' });
  K.box(G, 12.0, 12.7, 10.0, 10.7, E + V1 + V2 - 0.3, E + V1 + V2 + 1.1, '#cdbf9f', { top: '#4e4a45' });
}
