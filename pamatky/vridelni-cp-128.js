// Vřídelní 128, neorenesanční nájemní dům v jižním bloku mezi nízkým domem čp. 127 (SZ) a vysokým domem čp. 129 (JV).
// Pudrově růžová fasáda se šesti osami oken po dvojicích mezi bílými lizénami, bílé kordony, nadokenní římsy (v 1. patře
// trojúhelníkové, ve 2. segmentové), parapetní pole, parter s výlohami, bohatá hlavní římsa a šedá mansardová střecha se třemi
// obloučkovými vikýři. SZ boční stěna nad nízkým čp. 127 je volná růžová s komínem a malými okny v horním patře.
// Model podle fotek z Commons (01 = ulice 172: levý okraj čelně šikmo, 02 = 043: SZ boční stěna a vikýře), ortofota (šedá
// střecha se světlíky) a laseru DMP 1G (vršek střechy ~400–402 m n. m., tj. ~21–22 m nad ulicí; medián v podkladu je
// zkreslený svahem za domem). Rámec G: s podél ulice od SZ rohu (čp. 127) k JV (čp. 129), t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1545.1, 1165.46), ANG = Math.atan2(1153.91 - 1165.46, 1553.89 - 1545.1);
  // rámec na úrovni ulice před průčelím (M.g je střed terénu pod domem, na svahu výš než chodník)
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(6)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 14.51, D = 12.6;

  const ZED = '#e4c5bd', BILA = '#f4efe7', SOKL = '#9a928a', SKLO = '#3b4552', SKLO2 = '#2c343e';
  const STRECHA = '#5c6168', PLOCHA = '#6a6c6e', DVERE = '#4a3426';
  const EP = 4.5, E = 18.3;                                           // parter, hlavní římsa

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: PLOCHA });
  K.rimsa(G, P, EP - 0.45, 0.45, 0.25, BILA);
  K.rimsa(G, P, E - 0.7, 0.7, 0.6, BILA);
  K.mansarda(G, 0.05, L - 0.05, 0.05, D, E, 3.0, 1.3, 0.9, STRECHA, { presah: 0.15 });

  const RADY = [[5.5, 7.6], [9.0, 11.1], [12.5, 14.6], [15.9, 17.6]];
  for (const e of K.hrany(G, P)) {                                   // boční a zadní stěny
    if (e.L < 2.5 || e.n[1] < -0.9) continue;
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    if (e.soused > 0.4) {                                            // nad nízkým čp. 127 jen malá okna v horním patře
      if (e.sv === 'SZ' || e.sv === 'Z' || e.sv === 'S') K.okna(G, e.A, e.B, { pozice: [e.L * 0.3, e.L * 0.7], pocet: 2, sirka: 0.8, rady: [[16.0, 17.4]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
      continue;
    }
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.5, 3.2], ...RADY], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí k řece
  const A = [0, 0], B = [L, 0], OSY = [1.55, 3.3, 6.4, 8.15, 11.25, 13.0];
  K.okna(G, A, B, { pozice: [2.4, 7.25, 12.1], pocet: 3, sirka: 2.9, rady: [[0.6, 3.6]], sklo: SKLO2, ram: BILA, ramS: 0.14, parapet: false, sviti: 0.8 });
  K.dvere(G, A, B, 4.85, 1.2, 3.2, { barva: DVERE, ram: BILA, ramS: 0.16 });
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 1.05, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.15, parapet: true, pricle: BILA });
  for (const u of OSY) {
    K.profil(G, [u - 0.75, 0], [u + 0.75, 0], [[0, 7.8], [1.5, 7.8], [0.75, 8.35]], 0.16, BILA, { od: 0 });
    K.profil(G, [u - 0.72, 0], [u + 0.72, 0], [[0, 11.3], [1.44, 11.3], [1.1, 11.5], [0.72, 11.58], [0.34, 11.5]], 0.16, BILA, { od: 0 });
    for (const [h0] of RADY.slice(0, 3)) K.box(G, u - 0.6, u + 0.6, -0.06, 0, h0 - 0.75, h0 - 0.2, K.sv(ZED, 1.07));   // parapetní pole
  }
  for (const h of [8.6, 12.1, 15.5]) K.box(G, 0.1, L - 0.1, -0.08, 0, h, h + 0.18, BILA);   // kordony
  K.pilastry(G, A, B, [0.2, 4.85, 9.7, L - 0.2], 0.45, 0.12, EP, E - 0.7, BILA);
  K.box(G, 0.1, L - 0.1, -0.1, 0, E - 1.1, E - 0.7, K.sv(ZED, 1.05));                 // vlys pod římsou

  // tři obloučkové vikýře v mansardě (růžové s bílým lemem)
  for (const s of [2.4, 7.25, 12.1]) {
    const Wd = 1.8, u0 = s - Wd / 2, p = [[0, E], [Wd, E], [Wd, E + 2.0]];
    for (let i = 1; i < 8; i++) { const k = 1 - i / 8; p.push([Wd * k, E + 2.0 + Math.sin(Math.PI * k) * 0.7]); }
    p.push([0, E + 2.0]);
    K.box(G, u0, u0 + Wd, 0.5, 2.3, E, E + 2.4, ZED, { top: STRECHA });
    K.profil(G, [u0, 0.5], [u0 + Wd, 0.5], p, 0.15, ZED, { od: 0 });
    K.lem(G, [u0, 0.5], [u0 + Wd, 0.5], p.slice(2), BILA, 0.1, 0.3, -0.05);
    K.okna(G, [u0, 0.35], [u0 + Wd, 0.35], { pocet: 1, sirka: 0.95, rady: [[E + 0.4, E + 2.0]], oblouk: 'seg', sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  }
  // komín na SZ boční stěně (viditelný nad čp. 127) a druhý vzadu
  K.box(G, 0.1, 0.9, 8.0, 8.9, E - 1.0, E + 5.2, ZED, { top: '#4e4a45' });
  K.box(G, 9.0, 9.7, 9.5, 10.2, E + 2.0, E + 4.8, '#d0c2bc', { top: '#4e4a45' });
}
