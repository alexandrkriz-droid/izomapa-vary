// Vřídelní 97, nájemní dům v řadě mezi domem čp. 96 (SZ) a domem čp. 98 (JV). Mátově zelená fasáda k řece se čtyřmi osami
// oken v bílých šambránách se segmentovými a trojúhelníkovými nadokenními římsami a ornamentálními pásky, bílé kordony,
// parter obložený modrými kachlemi s výlohami, nad hlavní římsou mírně ustoupené podkrovní patro s plochou střechou a komínem.
// Model podle fotky z Commons (01 = 03 ve složce čp. 94: levá část fasády vedle čp. 96), ortofota (světlá plochá střecha
// vpředu, tmavší zadní část) a laseru DMP 1G (medián 21,3, p90 23,2 m). Pravá část fasády na fotce chybí: počet os a parter
// jsou odhad. Rámec G: s podél ulice od SZ rohu (čp. 96) k JV, t od uliční čáry dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1499.81, 1205.47), ANG = Math.atan2(1198.77 - 1205.47, 1505.55 - 1499.81);
  // rámec na úrovni ulice před průčelím (M.g je střed terénu pod domem, na svahu výš než chodník)
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(6)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 8.82;

  const ZED = '#bcd1ba', BILA = '#eeeee6', SOKL = '#8f948d', SKLO = '#3b4552', SKLO2 = '#2c343e', KACHLE = '#4d6e93';
  const PLOCHA = '#6f7271', ZADNI = '#c9d4c4', DVERE = '#3f3a36';
  const EP = 4.4, E = 19.3, HA = 22.3, TU = 0.7;                       // parter, hlavní římsa, vršek podkroví, ustoupení

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: PLOCHA });
  K.rimsa(G, P, EP - 0.45, 0.45, 0.25, BILA);
  K.rimsa(G, P, E - 0.6, 0.6, 0.5, BILA);
  // ustoupené podkrovní patro (vpředu odsazené, vzadu po celé hloubce)
  const orez = (Q, d) => {
    const inn = (p) => p[1] >= d, out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length];
      if (inn(a)) out.push(a);
      if (inn(a) !== inn(b)) { const k = (d - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * k, d]); }
    }
    return out;
  };
  const PA = orez(P, TU);
  K.hranol(G, K.odsad(PA, -0.15), E, HA, ZADNI, { vicko: PLOCHA });
  K.rimsa(G, K.odsad(PA, -0.15), HA - 0.3, 0.3, 0.2, BILA);

  for (const e of K.hrany(G, P)) {                                   // zadní a volné boční stěny
    if (e.L < 2.5 || e.soused > 0.4 || e.n[1] < -0.9) continue;
    const n = Math.max(1, Math.round(e.L / 2.5)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.5, 3.2], [5.3, 7.1], [8.9, 10.7], [12.5, 14.3], [16.1, 17.9]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí k řece
  const A = [0, 0], B = [L, 0], OSY = [1.35, 3.35, 5.45, 7.45];
  // parter: modré kachle, výlohy a vstup
  K.box(G, 0.1, L - 0.1, -0.06, 0, 0.4, EP - 0.45, KACHLE);
  K.okna(G, A, B, { pozice: [1.9, 6.7], pocet: 2, sirka: 2.6, rady: [[0.6, 3.4]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.8, od: 0.08 });
  K.dvere(G, A, B, 4.3, 1.2, 3.0, { barva: DVERE, ram: BILA, ramS: 0.14, od: 0.08 });
  // patra: okna v bílých šambránách, nadokenní římsy střídavě segmentové a trojúhelníkové
  const RADY = [[5.3, 7.3], [8.9, 10.9], [12.5, 14.5], [16.1, 17.9]];
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.0, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.15, parapet: true, pricle: BILA });
  RADY.forEach(([h0, h1], i) => {
    for (const u of OSY) {
      if (i === 1) K.profil(G, [u - 0.7, 0], [u + 0.7, 0], [[0, h1 + 0.2], [1.4, h1 + 0.2], [0.7, h1 + 0.7]], 0.16, BILA, { od: 0 });
      else if (i < 3) K.profil(G, [u - 0.7, 0], [u + 0.7, 0], [[0, h1 + 0.2], [1.4, h1 + 0.2], [1.1, h1 + 0.42], [0.7, h1 + 0.5], [0.3, h1 + 0.42]], 0.16, BILA, { od: 0 });
      K.box(G, u - 0.55, u + 0.55, -0.05, 0, h0 - 0.75, h0 - 0.35, K.sv(ZED, 1.1));   // ornamentální pásek pod oknem
    }
    K.box(G, 0.1, L - 0.1, -0.08, 0, h0 - 0.3, h0 - 0.14, BILA);                      // kordon v úrovni parapetů
  });
  K.pilastry(G, A, B, [0.15, L - 0.15], 0.3, 0.1, EP, E - 0.6, BILA);
  // okna podkrovního patra
  K.okna(G, [0, TU + 0.15], [L, TU + 0.15], { pozice: OSY, pocet: 4, sirka: 1.0, rady: [[19.9, 21.6]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.04 });
  // komín
  K.box(G, 6.2, 7.0, 5.0, 5.8, HA, HA + 1.6, '#c8c4ba', { top: '#4e4a45' });
}
