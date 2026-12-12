// Dům s pamětní deskou Josefa Loschmidta, Počerny 10. Modelář: modelar-27b. BEZ FOTKY (Commons nemá nic z Počeren kromě dubu).
// Podle ortofota ČÚZK (hnědá sedlová střecha s hřebenem podél domu, na východě světlá plochá část, malý přístavek na západním
// čele) a laseru DMP 1G (hřeben 10,6 m v západní části, východní část ~7,5 m). Vzhled odhadnut ve stylu vesnických domů
// Karlovarska: světlá okrová omítka, šedý sokl, bílá okna, hnědé tašky. Pamětní deska jen jako bronzová tabule bez nápisu.
// Rámec K.F: s podél domu (+s = ZJZ, západní štít), t napříč (+t = JJV, k parkovišti a návsi).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const ZED = '#e4d7b8', SOKL = '#8e8a82', STR = '#7f4f3c', SKLO = '#3d4652', RAM = '#f1eee6', PLOCHA = '#a9a8a2', BRONZ = '#56685c';
  const S0 = -6.8, S1 = 10.2, T0 = -3.8, T1 = 4.0, E = 6.2, V = 4.4;

  // hlavní dům
  const R = [[S0, T0], [S1, T0], [S1, T1], [S0, T1]];
  K.hranol(F, R, D, 0.6, SOKL, { vicko: false });
  K.hranol(F, R, 0.6, E, ZED, { vicko: false });
  K.rimsa(F, R, E - 0.3, 0.3, 0.2, K.sv(ZED, 1.05));
  K.sedlo(F, S0, S1, T0, T1, E, V, STR, { presah: 0.45, stit: ZED });
  const rady = [[1.2, 2.6], [3.9, 5.3]];
  const okna = (A, B, poz, r = rady) => K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: 1.1, rady: r, sklo: SKLO, ram: RAM, ramS: 0.1, parapet: true, pricle: RAM, sviti: 0.3, od: 0.04 });
  okna([S1, T1], [S0, T1], [1.6, 4.2, 6.6, 11.0, 13.6, 15.6]);       // jižní strana
  okna([S0, T0], [S1, T0], [1.6, 4.4, 7.2, 10.0, 12.8, 15.4]);       // severní strana k cestě
  okna([S1, T0], [S1, T1], [1.1, 6.7]);                              // západní štít (přístavek uprostřed)
  okna([S1, T0], [S1, T1], [2.6, 5.2], [[7.0, 8.2]]);                // podkroví ve štítu
  K.dvere(F, [S1, T1], [S0, T1], 8.8, 1.1, 2.3, { barva: '#5a4634', ram: K.sv(ZED, 0.88), ramS: 0.12 });
  // pamětní deska vedle dveří (bez nápisu)
  K.okna(F, [S1, T1], [S0, T1], { pozice: [9.9], pocet: 1, sirka: 0.6, rady: [[1.5, 2.25]], sklo: BRONZ, ram: '#cfc8b8', ramS: 0.06, parapet: false, sviti: 0, od: 0.06 });

  // východní plochá část
  const Q = [[-11.8, -4.1], [S0, -4.1], [S0, 4.2], [-11.8, 4.2]];
  K.hranol(F, Q, D, 0.6, SOKL, { vicko: false });
  K.hranol(F, Q, 0.6, 7.2, ZED, { vicko: PLOCHA });
  K.rimsa(F, Q, 7.0, 0.25, 0.15, '#9a9994');
  okna([S0, 4.2], [-11.8, 4.2], [1.6, 3.6]);
  okna([-11.8, -4.1], [S0, -4.1], [1.6, 3.6]);
  okna([-11.8, 4.2], [-11.8, -4.1], [2.2, 4.2, 6.2]);

  // přístavek (zádveří) na západním čele
  K.box(F, S1 - 0.1, 11.75, -1.5, 2.35, D, 0.6, SOKL);
  K.box(F, S1 - 0.1, 11.75, -1.5, 2.35, 0.6, 2.9, ZED);
  K.sedlo(F, S1 - 0.1, 11.75, -1.5, 2.35, 2.9, 0.9, STR, { presah: 0.25, stit: ZED });
  K.dvere(F, [11.75, -1.5], [11.75, 2.35], 1.9, 1.0, 2.2, { barva: '#5a4634', ram: null });

  // komíny
  K.box(F, 2.0, 2.6, -0.9, -0.3, E + 2.5, E + V + 0.8, '#9b8b78', { top: '#4f4f4f' });
  K.box(F, 7.2, 7.8, 0.4, 1.0, E + 2.5, E + V + 0.8, '#9b8b78', { top: '#4f4f4f' });
}
