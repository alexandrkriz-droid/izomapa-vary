// Tržiště 382 (severní díl, oid 969b7046): meruňkový/okrový dům se šedou mansardou mezi hotelem Romance (S) a úzkým červeným
// domem U Sedmi planet (J, vlastní model dum-cp-382). Průčelí do Tržiště míří na východ (z mapy odvrácené): přízemí s výlohami
// obchodů, tři patra po čtyřech osách v bílých šambránách, kordony, hlavní římsa ~14 m, strmá šedá mansarda s vikýři do ulice
// a plochým vrškem (ortofoto: tmavá plochá střecha). Jižní zeď nad domem U Sedmi planet hladká, zadní strana do dvora
// (z mapy vidět) bez fotek: odhad – okrová omítka s okny v patrech a jednoduchými šambránami.
// Podle fotek z Commons (02 dům v řadě z kolonády, 01, 03, 04 šikmo; nízká jistota přiřazení, ale poloha v řadě Romance –
// tento dům – U Sedmi planet sedí s ortofotem), ortofota a laseru DMP 1G (p98 15,8 m nad průměrným terénem; ulice leží
// níž, vršek ~18,4 m nad chodníkem – srovnáno s hřebenem domu U Sedmi planet).
// Rámec G: s podél ulice od JV rohu (U Sedmi planet) k SV rohu (Romance), t dovnitř bloku na západ, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1474.47, 985.2), ANG = Math.atan2(995.54 - 985.2, 1473.86 - 1474.47);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(5), ul(9.5)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);

  const ZED = '#dcb68c', BILA = '#f1e8d8', SOKL = '#8f857a', SKLO = '#3b4552', SKLO2 = '#2c343e', MANS = '#575c63', VRSEK = '#4d5258';
  const EP = 4.3, E = 14.0, V1 = 3.6, KM = 1.1;

  const [JV, SV, SZ, JZ] = K.doRamu(G, [w(1474.47, 985.2), w(1473.86, 995.54), w(1459.08, 995.1), w(1460.1, 984.76)]);
  const P = K.ccw([JV, SV, SZ, JZ]), L = SV[0];
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: false });
  K.rimsa(G, P, EP - 0.35, 0.35, 0.2, BILA);
  K.rimsa(G, P, E - 0.5, 0.5, 0.5, BILA);
  for (const h of [7.6, 10.9]) K.rimsa(G, P, h, 0.15, 0.06, BILA);
  const RADY = [[5.2, 7.1], [8.5, 10.4], [11.7, 13.3]];

  // ===== průčelí do Tržiště (V): výlohy, 4 osy
  const A = [0, 0], B = [L, 0], OSY = [1.6, 4.0, 6.4, 8.8];
  K.okna(G, A, B, { pozice: [1.9, 5.2, 8.5], pocet: 3, sirka: 2.4, rady: [[0.7, 3.5]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.8 });
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.05, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.14, parapet: true, pricle: BILA });
  // ===== zadní strana do dvora (Z): odhad
  {
    const Le = Math.hypot(JZ[0] - SZ[0], JZ[1] - SZ[1]);
    K.okna(G, SZ, JZ, { pozice: [1.6, 4.0, 6.4, 8.8].map((u) => u * Le / L), pocet: 4, sirka: 1.0, rady: RADY, sklo: SKLO, ram: K.sv(ZED, 1.12), ramS: 0.12, parapet: false });
  }

  // ===== mansarda po půdorysu s plochým vrškem, vikýře do ulice a do dvora
  const Pin = K.ccw(K.odsad(P, -KM)), Pk = K.ccw(P);
  const aw = [1, G.P(0, 0, E + V1)[1], G.P(0, 0, E)[1], 0];
  for (let i = 0; i < Pk.length; i++) { const j = (i + 1) % Pk.length; K.quad('R', G, [...Pk[i], E], [...Pk[j], E], [...Pin[j], E + V1], [...Pin[i], E + V1], MANS, aw); }
  K.hranol(G, Pin, E + V1, E + V1 + 0.6, VRSEK, { vicko: VRSEK, vickoBuf: 'R' });
  for (const [P0, P1, us] of [[JV, SV, OSY], [SZ, JZ, [2.6, 7.6]]]) {
    const Le = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), d = [(P1[0] - P0[0]) / Le, (P1[1] - P0[1]) / Le], n = [d[1], -d[0]], a = Math.atan2(n[1], n[0]) - Math.PI / 2;
    for (const u of us) K.vikyr(G, P0[0] + d[0] * u - n[0] * 0.2, P0[1] + d[1] * u - n[1] * 0.2, a, 1.2, 1.4, E + 0.5, 1.6, ZED, MANS, { ram: BILA });
  }
  K.box(G, 3.0, 3.8, 9.5, 10.3, E + V1, E + V1 + 2.0, ZED, { top: '#4e4a45' });                     // komín
}
