// Dům Mickiewicz (Maison Moderne), Nová louka 287/9, Karlovy Vary – pozdní secese, 1908–09 (J. Kubíček).
// Řadový dům na Nové louce průčelím k řece Teplé (na SZ, od mapy odvrácené): 4 osy, ve středních dvou hranolový arkýř mezi bílými
// pilastry, který probíhá až nad střechu a končí prolamovaným štítem; mezonetová obchodní galerie v přízemí, balkony v krajních osách
// (v 1. patře balustráda na římse, ve 2. a 3. patře segmentové s litinovým zábradlím), nad korunní římsou po stranách vikýře se štíty
// ve tvaru oslího hřbetu, červená tašková střecha. Za uličním traktem dvorek, boční spojovací křídla a dvorní trakt s valbou.
// Podle fotek z Commons (01–03 průčelí, 04 shora z protějšího svahu: řada Nová louka 3–5–7–9), ortofota a laseru DMP 1G
// (vrchol 409,4 m n. m. ≈ 29,2 m nad nábřežím 380,2; 30. 12. 2026 opravena výška střechy a dvorních traktů, dřív počítáno od
// špatné úrovně). Půdorys z dat převeden do rámce G: s podél průčelí od SV rohu k JZ (0..12,4), t dovnitř (k JV).
export default function (M, K) {
  const OX = M.ram.x - M.data.ram.x, OY = M.ram.y - M.data.ram.y;
  const NE = [1340.42 + OX, 733.82 + OY], WC = [1330.12 + OX, 726.98 + OY];
  const G = K.ramec(NE[0], NE[1], M.g, Math.atan2(WC[1] - NE[1], WC[0] - NE[0]));
  const ZED = '#ddd4d0', BILA = '#efebe5', SOKL = '#8e8983', SKLO = '#3d4955', SKLO2 = '#2d353e', ZEL = '#2e3532', TASKY = '#9c4a30';
  const DVOR = '#d8cfc6', PLOCHA = '#6a6c6f';
  const Z0 = 0.12 - M.g, z = (h) => Z0 + h;
  const L = 12.36, E = z(20.2), D = 12.85;                             // délka průčelí, korunní římsa, hloubka uličního traktu
  const box = (s0, s1, t0, t1, h0, h1, col, o) => K.box(G, s0, s1, t0, t1, h0, h1, col, o);
  const A = [0, 0], B = [L, 0];

  // ===== hmoty: dvorní části do z(16), uliční trakt do římsy
  const ZAD = [[3.84, D], [9.1, D], [9.02, 18.77], [13.84, 18.82], [13.54, 24.6], [0.06, 24.45], [0.1, 18.64], [2.63, 18.53], [3.89, 17.46]];
  K.hranol(G, ZAD, K.dno, z(27.7), DVOR, { st: 11, vicko: PLOCHA });
  const PRED = [[0, 0], [L, 0], [11.81, 9.55], [11.12, 9.52], [10.83, D], [0.05, D]];
  K.hranol(G, PRED, K.dno, z(0.4), SOKL, { vicko: false });
  K.hranol(G, PRED, z(0.4), E, ZED, { vicko: false });
  // dvorní trakt (t 18,6..24,6): valbová tašková střecha
  K.valba(G, 0.1, 13.6, 18.7, 24.5, z(27.6), 1.6, TASKY, { presah: 0.3 });

  // ===== přízemí: mezonetová galerie s výlohami (do z(7,2)), kordonová římsa
  K.okna(G, A, B, { pozice: [2.1, 6.0], pocet: 2, sirka: 3.1, rady: [[z(0.5), z(3.6)], [z(4.2), z(6.6)]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.8, pricle: BILA });
  K.dvere(G, A, B, 10.3, 1.4, z(3.0), { h0: z(0.1), barva: '#3a2c25', ram: BILA, ramS: 0.15 });
  K.okna(G, A, B, { pozice: [10.3], pocet: 1, sirka: 2.2, rady: [[z(4.2), z(6.6)]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false });
  box(0, L, -0.45, 0.02, z(7.0), z(7.4), BILA);

  // ===== arkýř ve středních osách (s 3,5..8,5) s pilastry, až do štítu
  const R0 = 3.5, R1 = 8.5, RV = 0.6;
  box(R0 + 0.6, R1 - 0.6, -RV, 0.02, z(7.4), E, ZED);
  for (const s of [R0, R1 - 0.6]) box(s, s + 0.6, -RV - 0.05, 0.02, z(7.4), z(22.3), BILA);
  const RA = [R0 + 0.6, -RV], RB = [R1 - 0.6, -RV];
  K.okna(G, RA, RB, { pozice: [1.05, 2.75], pocet: 2, sirka: 0.95, rady: [[z(8.3), z(10.1)]], oblouk: 'seg', sklo: SKLO, ram: BILA, ramS: 0.1, parapet: true, pricle: BILA });
  K.okna(G, RA, RB, { pozice: [1.05, 2.75], pocet: 2, sirka: 0.95, rady: [[z(12.2), z(13.9)], [z(15.9), z(17.5)], [z(20.6), z(21.9)]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: BILA });
  for (const h of [z(11.4), z(15.1)]) box(R0 + 0.6, R1 - 0.6, -RV - 0.08, -RV + 0.02, h, h + 0.15, BILA);
  // secesní ornament pod římsou arkýře (tmavá kovová kartuš)
  box(4.7, 7.3, -RV - 0.1, -RV + 0.02, z(18.9), z(19.25), ZEL);
  box(5.6, 6.4, -RV - 0.1, -RV + 0.02, z(18.45), z(18.9), ZEL);
  // prolamovaný štít nad arkýřem
  const W = R1 - R0, sp = [[0, 0], [0, 2.4], [0.4, 2.7], [1.0, 3.3], [1.45, 4.2], [1.6, 4.9], [1.85, 5.15], [2.5, 5.3], [3.15, 5.15], [3.4, 4.9], [3.55, 4.2], [4.0, 3.3], [4.6, 2.7], [5.0, 2.4], [5.0, 0]];
  K.profil(G, [R1, -RV], [R0, -RV], sp.map(([u, h]) => [u * W / 5, E + h * 1.25]), 0.5, ZED, { od: -0.05 });
  K.lem(G, [R1, -RV], [R0, -RV], sp.slice(1, -1).map(([u, h]) => [u * W / 5, E + h * 1.25]), BILA, 0.15, 0.65, -0.12);
  box(R0, R1, -RV, 4.0, E - 0.4, z(22.3), ZED);                          // hmota arkýře nad střechou
  K.sedlo(G, R0, R1, -RV + 0.3, 4.6, z(22.3), 3.0, TASKY, { osa: 't', presah: 0.15, stit: false });

  // ===== krajní osy: okna, balustráda na římse přízemí, segmentové balkony s litinovým zábradlím
  for (const [s0, s1, u] of [[0.4, 3.4, 1.95], [8.7, 11.9, 10.25]]) {
    K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: 1.9, rady: [[z(8.3), z(10.1)]], oblouk: 'seg', sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: BILA });
    K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: 1.9, rady: [[z(12.2), z(13.9)], [z(15.9), z(17.5)]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: BILA });
    K.balustrada(G, [s0, -0.55], [s1, -0.55], z(7.4), 0.85, BILA, { krok: 0.3 });
    for (const h of [z(11.25), z(15.2)]) {
      const Gb = G.sub(u, 0, 0);
      K.jehlan(Gb, 0, 0, 1.25, 1.25, h - 0.25, h, 8, BILA, { buf: 'X', rot: Math.PI / 8, vicko: true });
      K.jehlan(Gb, 0, 0, 1.2, 1.2, h, h + 0.95, 8, ZEL, { buf: 'X', rot: Math.PI / 8 });
    }
    box(s0, s1, -0.2, 0.02, z(14.7), z(14.85), BILA);
  }
  // korunní římsa
  box(0, L, -0.6, 0.02, E - 0.45, E, BILA);
  box(L - 0.02, L + 0.25, 0, D, E - 0.4, E, BILA);

  // ===== střecha uličního traktu: mansardová, tašky; vikýře se štíty ve tvaru oslího hřbetu
  // strmá uliční plocha a mírné zadní, výšky z laseru: okap 20, zlom 28,2 (t 6), hřeben 29,2 (t 9), vzadu 28,3
  const SP = [[-0.25, E - 0.05], [6, z(28.2)], [9, z(29.2)], [D, z(28.3)]];
  for (let i = 0; i < 3; i++) { const [a, ha] = SP[i], [b, hb] = SP[i + 1]; K.quad('R', G, [-0.02, a, ha], [L + 0.02, a, ha], [L + 0.02, b, hb], [-0.02, b, hb], TASKY); }
  const BOK = [[0, E - 0.5], [D, E - 0.5], [D, z(28.2)], [9, z(29.1)], [6, z(28.1)], [0, E + 0.1]];
  K.profil(G, [0, 0], [0, D], BOK, 0.15, ZED, { od: -0.15 }); K.profil(G, [L, 0], [L, D], BOK, 0.15, ZED, { od: 0 });
  K.quad('X', G, [L, D, E - 0.5], [0, D, E - 0.5], [0, D, z(28.3)], [L, D, z(28.3)], ZED);
  const oslik = [[0, 0], [0, 1.6], [0.25, 1.85], [0.55, 1.95], [0.85, 2.15], [1.05, 2.55], [1.2, 2.75], [1.35, 2.55], [1.55, 2.15], [1.85, 1.95], [2.15, 1.85], [2.4, 1.6], [2.4, 0]];
  for (const u of [1.95, 10.25]) {
    const s0 = u - 1.2;
    box(s0, s0 + 2.4, 0.05, 2.6, E - 0.2, E + 1.7, ZED);
    K.profil(G, [s0 + 2.4, 0.05], [s0, 0.05], oslik.map(([q, h]) => [q, E + h - 0.2]), 0.3, ZED, { od: 0 });
    K.lem(G, [s0 + 2.4, 0.05], [s0, 0.05], oslik.slice(1, -1).map(([q, h]) => [q, E + h - 0.2]), BILA, 0.12, 0.45, -0.08);
    K.okna(G, [s0 + 2.4, 0.0], [s0, 0.0], { pozice: [0.7, 1.7], pocet: 2, sirka: 0.6, rady: [[E + 0.3, E + 1.4]], oblouk: 'seg', sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false });
    K.sedlo(G, s0, s0 + 2.4, 0.3, 2.8, E + 1.4, 1.2, TASKY, { osa: 't', presah: 0.1, stit: false });
  }
  // komíny
  for (const [s, t] of [[0.6, 8.5], [11.6, 8.0]]) box(s - 0.35, s + 0.35, t - 0.45, t + 0.45, z(27.5), z(30.4), '#9b6a55', { top: '#3d3936' });
}
