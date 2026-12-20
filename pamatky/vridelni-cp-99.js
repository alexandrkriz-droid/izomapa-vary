// Vřídelní 99, nízký dvoupodlažní dům v řadě mezi vysokým domem čp. 98 (SZ) a malým klínovým domem čp. 100 (JV) na
// jižní špici severního bloku. Bílá omítka, parter s výlohami a vstupem, v patře tři okna v šambránách, nad korunní římsou
// balustrádová atika s malým obloučkovým štítkem uprostřed, za ní plochá střecha. Model podle laseru DMP 1G (medián 8,8 m),
// ortofota (světlá plochá střecha) a vzdálené fotky z Commons 01 (= ulice 043, bílý nízký dům s balustrádou; jistota nízká,
// může jít i o čp. 100). Členění fasády je odhad podle stylu sousedů.
// Rámec G: s podél ulice od SZ rohu (čp. 98) k JV (čp. 100), t od uliční čáry dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1513.36, 1189.95), ANG = Math.atan2(1185.02 - 1189.95, 1518.72 - 1513.36);
  // rámec na úrovni ulice před průčelím (M.g je střed terénu pod domem, na svahu výš než chodník)
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(6)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 7.28;

  const ZED = '#eeebe2', BILA = '#f7f5ee', SOKL = '#9a958a', SKLO = '#3b4552', SKLO2 = '#2c343e', PLOCHA = '#a3a29d', DVERE = '#4a3426';
  const EP = 3.9, E = 7.9, HB = 8.85;                                 // parter, korunní římsa, vršek balustrády

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: PLOCHA });
  K.rimsa(G, P, EP - 0.35, 0.35, 0.2, BILA);
  K.rimsa(G, P, E - 0.45, 0.45, 0.4, BILA);
  // atika po obvodu (vpředu balustráda, jinde plná)
  K.hranol(G, K.odsad(P, -0.05), E, HB - 0.15, ZED, { vicko: false });
  K.hranol(G, K.odsad(P, -0.3), E, HB - 0.15, ZED, { vicko: false });
  K.rimsa(G, K.odsad(P, -0.05), HB - 0.15, 0.15, 0.08, BILA);

  for (const e of K.hrany(G, P)) {                                   // zadní a volné boční stěny
    if (e.L < 2.5 || e.soused > 0.4 || e.n[1] < -0.9) continue;
    const n = Math.max(1, Math.round(e.L / 2.5)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.2, 3.0], [4.8, 6.6]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí k řece
  const A = [0, 0], B = [L, 0];
  K.okna(G, A, B, { pozice: [1.6, 5.6], pocet: 2, sirka: 2.2, rady: [[0.6, 3.2]], sklo: SKLO2, ram: BILA, ramS: 0.14, parapet: false, sviti: 0.8 });
  K.dvere(G, A, B, 3.65, 1.1, 2.9, { barva: DVERE, ram: BILA, ramS: 0.14 });
  K.okna(G, A, B, { pozice: [1.5, 3.65, 5.8], pocet: 3, sirka: 1.0, rady: [[4.6, 6.6]], sklo: SKLO, ram: BILA, ramS: 0.15, parapet: true, pricle: BILA });
  K.pilastry(G, A, B, [0.15, L - 0.15], 0.3, 0.1, EP, E - 0.45, BILA);
  // balustráda (plné pole se stínem kuželek) a obloučkový štítek uprostřed
  K.box(G, 0.4, L - 0.4, -0.1, -0.02, E + 0.2, HB - 0.2, '#dcd9cf');
  const Wd = 2.2, u0 = L / 2 - Wd / 2, p = [[0, E], [Wd, E]];
  for (let i = 0; i <= 8; i++) { const k = 1 - i / 8; p.push([Wd * k, HB + Math.sin(Math.PI * k) * 0.9]); }
  K.profil(G, [u0, 0], [u0 + Wd, 0], p, 0.25, ZED, { od: 0 });
  K.lem(G, [u0, 0], [u0 + Wd, 0], p.slice(2), BILA, 0.1, 0.35, -0.05);
  K.box(G, L / 2 - 0.35, L / 2 + 0.35, -0.3, -0.25, HB - 0.2, HB + 0.4, '#cfcabd');   // kartuše
}
