// Vřídelní 98, nájemní dům na jižním konci severního bloku, mezi zeleným domem čp. 97 (SZ) a nízkým domem čp. 99 (JV).
// Světle krémová fasáda k řece s pěti osami prostých oken v bílých šambránách, kordony, parter s výlohami, hlavní římsa a
// strmá červenohnědá tašková střecha s hřebenem podél ulice a třemi štítovými vikýři. Nad nízkým sousedem čp. 99 je
// JV boční stěna volná, v horních patrech s okny (odhad). Model podle vzdálených šikmých fotek z Commons (01 = 195: levý
// okraj, 02 = 043), ortofota (červená tašková střecha s vikýři) a laseru DMP 1G (medián 22,1 m). Jistota fotek nízká:
// barva, počet os a vikýřů jsou odhad podle stylu sousedů. Rámec G: s podél ulice od SZ rohu (čp. 97) k JV, t dovnitř bloku.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1505.55, 1198.77), ANG = Math.atan2(1189.95 - 1198.77, 1513.36 - 1505.55);
  // rámec na úrovni ulice před průčelím (M.g je střed terénu pod domem, na svahu výš než chodník)
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(6)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 11.78;

  const ZED = '#ede2c0', BILA = '#f5f0e0', SOKL = '#9d9586', SKLO = '#3b4552', SKLO2 = '#2c343e';
  const STRECHA = '#8e4a34', DVERE = '#4a3426';
  const EP = 4.3, E = 18.0, V = 5.0, D = 10.2;                       // parter, hlavní římsa, výška střechy, hloubka sedla

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: '#5f5a55' });
  K.rimsa(G, P, EP - 0.45, 0.45, 0.25, BILA);
  K.rimsa(G, P, E - 0.6, 0.6, 0.5, BILA);
  K.sedlo(G, 0, L, 0, D, E, V, STRECHA, { presah: 0.35, stit: ZED });
  K.sedlo(G, 0.6, L - 0.6, D - 1.5, Math.max(...P.map((p) => p[1])), E, 3.2, STRECHA, { presah: 0.2, valba: [0, 0], stit: ZED });

  const RADY = [[5.1, 7.1], [8.6, 10.6], [12.1, 14.1], [15.6, 17.4]];
  for (const e of K.hrany(G, P)) {                                   // boční a zadní stěny
    if (e.L < 2.5 || e.n[1] < -0.9) continue;
    const vys = e.soused > 0.4;                                      // nad nízkým sousedem čp. 99 jen horní patra
    if (vys && e.sv !== 'JV' && e.sv !== 'J' && e.sv !== 'V') continue;
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: vys ? RADY.slice(1) : [[1.5, 3.2], ...RADY], sklo: SKLO, ram: vys ? BILA : null, ramS: 0.12, parapet: false });
  }

  // ===== průčelí k řece
  const A = [0, 0], B = [L, 0], OSY = [1.5, 3.7, 5.9, 8.1, 10.3];
  K.okna(G, A, B, { pozice: [1.9, 5.9, 9.9], pocet: 3, sirka: 2.4, rady: [[0.6, 3.4]], sklo: SKLO2, ram: BILA, ramS: 0.14, parapet: false, sviti: 0.8 });
  K.dvere(G, A, B, 7.9, 1.2, 3.0, { barva: DVERE, ram: BILA, ramS: 0.14 });
  K.okna(G, A, B, { pozice: OSY, pocet: 5, sirka: 1.05, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.15, parapet: true, pricle: BILA });
  for (const [, h1] of RADY.slice(0, 2)) K.okna(G, A, B, { pozice: OSY, pocet: 5, sirka: 1.4, rady: [[h1 + 0.2, h1 + 0.4]], sklo: BILA, ram: null, parapet: false, sviti: 0 });   // nadokenní římsy
  for (const h of [7.9, 11.4, 14.9]) K.box(G, 0.1, L - 0.1, -0.08, 0, h, h + 0.16, BILA);
  K.pilastry(G, A, B, [0.15, L - 0.15], 0.35, 0.1, EP, E - 0.6, BILA);
  // tři štítové vikýře v krémové barvě s taškovou stříškou
  for (const s of [2.6, 5.9, 9.2]) {
    K.box(G, s - 1.0, s + 1.0, 0.3, 2.6, E - 0.3, E + 2.6, ZED);
    K.profil(G, [s - 1.0, 0.3], [s + 1.0, 0.3], [[0, E + 2.6], [2.0, E + 2.6], [1.0, E + 3.6]], 0.15, ZED, { od: 0 });
    K.sedlo(G, s - 1.15, s + 1.15, 0.15, 2.8, E + 2.6, 1.0, STRECHA, { osa: 't', presah: 0.1, stit: false });
    K.okna(G, [s - 1.0, 0.3], [s + 1.0, 0.3], { pocet: 1, sirka: 0.95, rady: [[E + 0.4, E + 2.2]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
  }
  K.box(G, 4.0, 4.6, 6.0, 6.6, E + 3.0, E + V + 1.2, '#c8bfae', { top: '#4e4a45' });
}
