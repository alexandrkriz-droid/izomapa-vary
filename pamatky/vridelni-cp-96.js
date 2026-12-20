// Vřídelní 96, úzký nájemní dům v řadě mezi domem Pasteur čp. 95 (SZ) a zeleným domem čp. 97 (JV).
// Světle krémová fasáda o třech osách: parter s výlohami pod římsou se dvěma soškami, 1. a 2. patro s okny pod
// trojúhelníkovými a segmentovými frontony, 3. patro s prostými okny, vlys a hlavní římsa, strmá šedá břidlicová
// sedlová střecha s hřebenem podél ulice a dvěma vikýři. Model podle fotky z Commons (03 ve složce čp. 94: čelně se
// sousedy), ortofota a laseru DMP 1G (medián 18,4, max 21 m). Nápisy obchodů vynechány.
// Rámec G: s podél ulice od SZ rohu (Pasteur) k JV, t od uliční čáry dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1494.76, 1210.94), ANG = Math.atan2(1205.47 - 1210.94, 1499.81 - 1494.76);
  // rámec na úrovni ulice před průčelím (M.g je střed terénu pod domem, na svahu výš než chodník)
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(6)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 7.44;

  const ZED = '#ece2bf', STUK = '#f4eed8', SOKL = '#9d9586', SKLO = '#3b4552', SKLO2 = '#2c343e';
  const STRECHA = '#5b6068', CERV = '#6e2f2a', DVERE = '#4a3426';
  const EP = 4.6, E = 15.8, V = 4.8;                                  // parter, hlavní římsa, výška střechy

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  const D = Math.max(...P.map((p) => p[1]));
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: false });
  K.rimsa(G, P, EP - 0.45, 0.45, 0.3, STUK);
  K.rimsa(G, P, E - 0.55, 0.55, 0.5, STUK);
  K.sedlo(G, -0.02, L + 0.02, 0, D, E, V, STRECHA, { presah: 0.35, stit: ZED });

  // zadní a volné boční stěny: okna jen tam, kde nestojí soused
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.4 || e.n[1] < -0.9) continue;
    const n = Math.max(1, Math.round(e.L / 2.5)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.5, 3.2], [5.4, 7.2], [8.8, 10.6], [12.2, 14.0]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí k řece (A -> B, vnějšek = −t)
  const A = [0, 0], B = [L, 0], OSY = [1.45, 3.72, 6.0];
  // parter: výlohy v tmavě červených rámech, vstup vpravo, nad nimi římsa se dvěma soškami
  K.okna(G, A, B, { pozice: [1.6, 3.9], pocet: 2, sirka: 2.0, rady: [[0.6, 3.4]], sklo: SKLO2, ram: CERV, ramS: 0.14, parapet: false, sviti: 0.8 });
  K.dvere(G, A, B, 6.1, 1.2, 3.0, { barva: DVERE, ram: CERV, ramS: 0.14 });
  for (const s of [3.0, 4.4]) K.socha(G, s, -0.35, EP, 0.9, '#e9e4d6');
  // patra
  K.okna(G, A, B, { pozice: OSY, pocet: 3, sirka: 1.0, rady: [[5.4, 7.4], [8.8, 10.8]], sklo: SKLO, ram: STUK, ramS: 0.14, parapet: true, pricle: STUK });
  K.okna(G, A, B, { pozice: OSY, pocet: 3, sirka: 1.0, rady: [[12.2, 14.0]], sklo: SKLO, ram: STUK, ramS: 0.12, parapet: true, pricle: STUK });
  for (const u of OSY) {
    K.profil(G, [u - 0.75, 0], [u + 0.75, 0], [[0, 7.6], [1.5, 7.6], [0.75, 8.2]], 0.18, STUK, { od: 0 });          // trojúhelníkový fronton
    K.box(G, u - 0.75, u + 0.75, -0.18, 0, 11.0, 11.2, STUK);                                                         // přímá římsa
    K.profil(G, [u - 0.7, 0], [u + 0.7, 0], [[0, 11.2], [1.4, 11.2], [1.05, 11.4], [0.7, 11.47], [0.35, 11.4]], 0.16, STUK, { od: 0 });
  }
  for (const h of [8.25, 11.7]) K.box(G, 0.1, L - 0.1, -0.08, 0, h, h + 0.16, STUK);   // kordony
  K.pilastry(G, A, B, [0.2, L - 0.2], 0.4, 0.1, EP, E - 0.55, STUK);
  K.box(G, 0.4, L - 0.4, -0.05, 0, 14.4, 15.0, K.sv(ZED, 1.03));                          // vlys pod římsou

  // vikýře a komín
  for (const s of [1.7, 5.75]) K.vikyr(G, s, 1.2, Math.PI, 1.4, 1.6, E + 0.6, 1.4, ZED, STRECHA, { ram: STUK });
  K.box(G, 3.4, 4.0, D - 3.0, D - 2.4, E + 2.0, E + V + 1.0, '#cfc6ab', { top: '#4e4a45' });
}
