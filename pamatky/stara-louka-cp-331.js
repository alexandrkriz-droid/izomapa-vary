// Stará Louka 331, dům Arcivévoda rakouský: úzký klasicistní nájemní dům mezi zeleným čp. 330 (jih) a růžovým čp. 332 (sever).
// Lososově oranžová fasáda s jemnými vodorovnými pásy, 4 osy: parter s obchody (tmavý pás s nápisy jen jako pás, modrá
// a béžová markýza), 3 patra oken v krémových šambránách s rovnými římsami a medailonky, ve 2. patře parapetní pole,
// nad kordonem nízké attikové patro s dvojicemi obloukových okének, hlavní římsa ~19,6 m, nízká tmavá střecha a dva
// sedlové vikýře s oranžovými čely. O patro vyšší než sousedé, hladké boční stěny nad nimi.
// Model podle fotky z Commons 01 (čelně), souhrnných fotek řady, ortofota a laseru DMP 1G (vršek ~402,5 m n. m. = ~21,5 m
// nad ulicí; medián v podkladu je měřen od terénu ve svahu za domem).
// Rámec G: s podél ulice od jižního rohu (u 330) k severnímu (u 332), t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1248.86, 723.99), ANG = Math.atan2(730.34 - 723.99, 1255.84 - 1248.86);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(5), ul(8)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 9.44;

  const ZED = '#e2a27c', KREM = '#efe4cc', SOKL = '#9a8e82', SKLO = '#3b4552', SKLO2 = '#2c343e';
  const STRECHA = '#4a4e55', PAS = '#2a2a2c', MOD = '#2f4f8f';
  const EP = 4.1, E = 19.6;

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.4);
  K.hranol(G, P, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: '#55565a' });
  K.rimsa(G, P, E - 0.9, 0.9, 0.5, KREM);
  K.sedlo(G, -0.05, L + 0.05, 0.0, 15.3, E, 2.6, STRECHA, { presah: 0.3, stit: ZED });

  const RADY = [[4.6, 6.8], [8.6, 10.8], [12.5, 14.6], [15.9, 17.3]];
  for (const e of K.hrany(G, P)) {                                 // zadní stěny do svahu (okna jen nad terénem za domem)
    if (e.L < 2.5 || e.n[1] < -0.9 || e.sv === 'SV' || e.sv === 'JZ' || e.sv === 'V' || e.sv === 'J') continue;
    const [mx, my] = G.xy((e.A[0] + e.B[0]) / 2 + e.n[0] * 1.5, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.5), tz = K.vyska(mx, my) - G.z;
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.5, 3.2], ...RADY].filter(([h0]) => h0 > tz + 0.8), sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí
  const A = [0, 0], B = [L, 0], OSY = [1.45, 3.6, 5.75, 7.9];
  K.okna(G, A, B, { pozice: [1.8, 4.5, 7.1], pocet: 3, sirka: 2.3, rady: [[0.4, 2.9]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.04 });
  K.box(G, 0.4, L - 0.3, -0.1, 0, 3.0, 3.75, PAS);                  // pás s nápisy (bez textu)
  K.box(G, 0.0, 3.4, -1.2, 0, 2.6, 2.85, '#d8d0c2');                  // markýzy
  K.box(G, 3.4, L, -1.3, 0, 2.55, 2.85, MOD);
  K.box(G, 0.0, L, -0.15, 0, EP - 0.25, EP, KREM);
  K.pasy(G, A, B, EP, E - 1.2, 0.5, K.sv(ZED, 0.93));
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.15, rady: RADY.slice(0, 3), sklo: SKLO, ram: KREM, ramS: 0.17, parapet: true, pricle: KREM });
  for (const [, h1] of RADY.slice(0, 3)) for (const u of OSY) {
    K.box(G, u - 0.8, u + 0.8, -0.14, 0, h1 + 0.6, h1 + 0.8, KREM);     // rovné římsy
    K.box(G, u - 0.15, u + 0.15, -0.06, 0, h1 + 0.25, h1 + 0.55, KREM);  // medailonek
  }
  for (const u of OSY) K.box(G, u - 0.7, u + 0.7, -0.06, 0, 11.6, 12.0, KREM);   // parapetní pole 3. patra
  K.box(G, 1.0, L - 1.0, -0.06, 0, 7.4, 7.7, KREM);                  // pás nad 1. patrem
  for (const h of [7.95, 11.4, 15.2]) K.box(G, 0.05, L - 0.05, -0.1, 0, h, h + 0.15, KREM);   // kordony
  K.okna(G, A, B, { pozice: OSY.flatMap((u) => [u - 0.32, u + 0.32]), pocet: 8, sirka: 0.5, rady: [RADY[3]], oblouk: 'pul', sklo: SKLO, ram: KREM, ramS: 0.1, parapet: false });
  // dva sedlové vikýře s oranžovými čely
  for (const u of [2.3, 7.2]) K.vikyr(G, u, 0.7, Math.PI, 1.6, 2.2, E - 0.1, 1.9, ZED, STRECHA, { ram: KREM });
  K.box(G, 4.4, 5.0, 9.0, 9.6, E + 1.0, E + 3.6, '#cfc6b8', { top: '#4e4a45' });     // komín
}
