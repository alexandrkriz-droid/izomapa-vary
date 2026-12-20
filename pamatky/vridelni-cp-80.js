// Dům Vřídelní 80, řadový dům mezi hotelem čp. 79 (SZ, vyšší) a lososovým domem čp. 81 (JV). Světlá béžovokrémová hladká
// omítka, 4 osy, přízemí s obchody, 3 patra oken s jednoduchými šambránami, korunní římsa, strmá červená plechová střecha
// s hřebenem podél ulice a třemi vikýři s trojúhelníkovým štítkem.
// Podle: fotky 069 a 070 (OD Baťa 03 a 04, od řeky, střední jistota), ortofoto (přední plocha střechy s vikýři, zadní
// červená plocha), laser DMP 1G (hřeben ~19,6 m nad ulicí; max 23 m patří hraně vyššího čp. 79); římsa o ~1,7 m výš než u čp. 81 (fotka 069).
// Rámec G: s podél ulice od SZ rohu (čp. 79) k JV (čp. 81), t od uliční čáry dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1412.66, 1311.91), ang = Math.atan2(1304.52 - 1311.91, 1416.55 - 1412.66);
  const G0 = K.svet.sub(O[0], O[1], ang), ZU = K.vyska(...G0.xy(4.2, -1.5)) - M.g;
  const G = K.svet.sub(O[0], O[1], ang, ZU), DNO = K.dno - ZU - 0.5;
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));

  const ZED = '#e5d3b4', STUK = '#efe4cf', SOKL = '#8c877e', SKLO = '#3c4652', SKLO2 = '#2e3640', DVERE = '#4a3a30';
  const STRECHA = '#9a4d3f', VIK = '#94473a';
  const L = 8.35, E = 14.0, HR = 19.6, TR = 6.4;                  // šířka průčelí, korunní římsa, hřeben, hloubka hřebene

  // ===== hmota
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: false });
  K.rimsa(G, P, E - 0.45, 0.45, 0.35, STUK);
  K.rimsa(G, P, 3.7, 0.3, 0.12, STUK);
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || e.n[1] < -0.9) continue;
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.9, rady: [[4.4, 6.2], [7.6, 9.4], [10.8, 12.6]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí (vnějšek vpravo = −t)
  const A = [0, 0], B = [L, 0], POZ = [1.2, 3.18, 5.17, 7.15];
  K.box(G, 0, L, -0.08, 0, 0.5, 3.7, '#d8c7a8');                   // parter
  K.okna(G, A, B, { pozice: [1.6, 5.7], pocet: 2, sirka: 2.6, rady: [[0.6, 3.2]], sklo: SKLO2, ram: '#6d5a48', ramS: 0.1, parapet: false, sviti: 0.7, od: 0.1 });
  K.dvere(G, A, B, 3.65, 1.1, 2.7, { barva: DVERE, ram: STUK, ramS: 0.12, od: 0.1 });
  K.box(G, 0.3, 3.0, -0.9, 0, 3.3, 3.45, '#7b3b33');               // markýza nad obchodem
  K.okna(G, A, B, { pozice: POZ, pocet: 4, sirka: 1.05, rady: [[4.4, 6.3], [7.6, 9.5], [10.8, 12.7]], sklo: SKLO, ram: STUK, ramS: 0.15, parapet: true, pricle: '#f4efe4' });

  // ===== střecha a vikýře
  K.sedlo(G, 0, L, 0, 2 * TR, E, HR - E, STRECHA, { presah: 0.3, stit: ZED, tasky: false });
  for (const u of [1.6, 4.17, 6.75]) K.vikyr(G, u, 1.2, Math.PI, 1.3, 2.2, E + 0.6, 1.7, VIK, STRECHA, { ram: '#efe6da' });
  K.box(G, 6.3, 6.9, 7.5, 8.1, HR - 1.0, HR + 0.9, '#c4b8a6', { top: '#4e4a45' });
}
