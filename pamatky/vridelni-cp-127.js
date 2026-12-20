// Vřídelní 127, nízký dvoupodlažní dům na severním konci jižního bloku (za uličkou od domu čp. 100), JV soused je vysoký
// růžový dům čp. 128. Krémově bílá fasáda se sedmi osami malých oken v lištách, tmavě žlutá korunní římsa, strmá červenohnědá
// tašková sedlová střecha s hřebenem podél ulice, k severu volný štít s okny, na přední ploše tři vikýře se stříškou.
// Model podle fotky z Commons (01 = ulice 043, šikmo od severu přes lávku: tvar střechy, vikýře, osy), ortofota (červenohnědá
// tašková střecha) a laseru DMP 1G (p90 9,7 m). Parter zakrytý stromy je odhad.
// Rámec G: s podél ulice od SZ rohu (u uličky) k JV (čp. 128), t od uliční čáry dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1536.0, 1177.51), ANG = Math.atan2(1165.46 - 1177.51, 1545.1 - 1536.0);
  // rámec na úrovni ulice před průčelím (M.g je střed terénu pod domem, na svahu výš než chodník)
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(6)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 15.1, D = 9.3;

  const ZED = '#efe9d8', BILA = '#f7f4ea', RIMSA = '#d7b66a', SOKL = '#9a958a', SKLO = '#3b4552', SKLO2 = '#2c343e';
  const STRECHA = '#8f4632', DVERE = '#4a3426', PLOCHA = '#6a5a52';
  const EP = 3.7, E = 7.2, V = 4.6;                                   // parter, okap, výška střechy

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: PLOCHA });
  K.rimsa(G, P, EP - 0.3, 0.3, 0.15, BILA);
  K.rimsa(G, P, E - 0.45, 0.45, 0.4, RIMSA);
  K.sedlo(G, 0, L, 0, D, E, V, STRECHA, { presah: 0.4, stit: ZED });

  for (const e of K.hrany(G, P)) {                                   // volné boční a zadní stěny
    if (e.L < 2.0 || e.soused > 0.4 || e.n[1] < -0.9) continue;
    const n = Math.max(1, Math.round(e.L / 2.2)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.9, rady: [[1.0, 2.8], [4.6, 6.4]], sklo: SKLO, ram: e.divak > 0 ? BILA : null, ramS: 0.12, parapet: false });
  }
  // okna ve štítu k uličce (SZ)
  K.okna(G, [0, D], [0, 0], { pozice: [D / 2 - 1.1, D / 2 + 1.1], pocet: 2, sirka: 0.8, rady: [[E + 0.6, E + 1.9]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });

  // ===== průčelí k řece
  const A = [0, 0], B = [L, 0], OSY = Array.from({ length: 7 }, (_, i) => 1.6 + i * 1.98);
  K.okna(G, A, B, { pozice: [1.6, 4.6, 10.5, 13.5], pocet: 4, sirka: 1.9, rady: [[0.6, 3.0]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.8 });
  K.dvere(G, A, B, 7.55, 1.2, 2.8, { barva: DVERE, ram: BILA, ramS: 0.14 });
  K.okna(G, A, B, { pozice: OSY, pocet: 7, sirka: 0.9, rady: [[4.4, 6.2]], sklo: SKLO, ram: BILA, ramS: 0.13, parapet: true, pricle: BILA });
  for (const u of OSY) K.box(G, u - 0.6, u + 0.6, -0.12, 0, 6.35, 6.5, BILA);   // lišty nad okny
  // tři vikýře se stříškou
  for (const s of [3.6, 7.55, 11.5]) K.vikyr(G, s, 1.0, Math.PI, 1.3, 1.6, E + 0.5, 1.3, BILA, STRECHA, { ram: null });
  K.box(G, 5.0, 5.6, 5.6, 6.2, E + 2.5, E + V + 0.8, '#d2cbbd', { top: '#4e4a45' });
}
