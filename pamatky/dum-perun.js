// Dům Perun = Chebský dvůr (Stadt Hannover, Egerländer Hof), Tržiště 386/39. Raný pavlačový dům (jádro pozdní baroko, podoba z r. 1830,
// dvorní křídla 1856, J. Madera). Přední dům do Tržiště: bílé (lehce mátové) sedmiosé průčelí s párovým oknem uprostřed, v 1. patře okna
// ve slepých arkádách, v přízemí zelená litinová prosklená veranda na terase nad ulicí; valbová střecha z červených tašek s pěti vikýři.
// Za ním dvorní křídla kolem prosklené dvorany a zadní křídlo na horní terase (od parkoviště jen přízemní).
// Podle fotek z Commons (01–05: průčelí od V a z Vřídla), ortofota a laseru DMP 1G (okap ~11,9 m a hřeben ~16,7 m nad ulicí,
// dvorní křídla hřeben ~14 m, zadní křídlo hřeben ~3,5 m nad horní terasou).
// Rámec G: s = k V (ven z průčelí, průčelí na s = 0), t = k S podél Tržiště; h nad M.g (ulice před domem je na h ≈ −3,7).
export default function (M, K) {
  const dx = M.data.ram.x - M.ram.x, dy = M.data.ram.y - M.ram.y;
  const G = K.ramec(1468.77 - dx, 1022.17 - dy, M.g, 0.2075);

  const ZED = '#e2e7dd', TRIM = '#f3f4ef', SOKL = '#b9b4a6', ZELEN = '#3c6252', SKLO = '#3f4b57', SKLO2 = '#2c353e';
  const TASKY = '#a3513b', TASKY2 = '#94493a', VIKYR = '#9c3c2e', PLOCHA = '#7c5248', ZADNI = '#ddd8cb';
  const HF = -3.7;                 // ulice před průčelím
  const E = 8.2, HR = 13.1;        // okap a hřeben předního domu
  const EW = 11.9, HRW = 15.0;     // zadní křídlo na horní terase

  // ===== půdorys (bez parkoviště na horní terase), v rámci G
  const P = [[0, -10.37], [0, 10.37], [-4.77, 10.98], [-5.27, 9.51], [-10.21, 7.93], [-18.92, 8.91], [-32, 10.21], [-32, -6.03], [-20.31, -8.77]];
  const W = [[-24, -7.91], [-24, 9.42], [-32, 10.21], [-32, -6.03]];
  K.hranol(G, P, K.dno, E, ZED, { vicko: false });
  K.hranol(G, W, E - 0.5, EW, ZADNI, { vicko: false });
  K.deska(G, P, E - 0.05, PLOCHA, { buf: 'R' });

  // ===== průčelí do Tržiště (A -> B = od J k S, vnějšek +s)
  const A = [0, -10.37], B = [0, 10.37], L = 20.74;
  const tl = (u, h0, h1, k, col) => K.quad('X', G, [k, -10.37 + u, h0], [k, -10.37 + u, h1], [k, -10.37 + u + 0.001, h1], [k, -10.37 + u + 0.001, h0], col);
  const pas = (h, v, k, u0 = 0, u1 = L) => { K.box(G, 0, k, -10.37 + u0, -10.37 + u1, h, h + v, TRIM); };
  K.box(G, 0, 0.06, -10.37, 10.37, K.dno, HF + 1.0, SOKL);
  const OSY = [1.8, 4.6, 7.4, 13.4, 16.2, 19.0], PAR = [9.75, 11.0];
  // 1. patro: okna ve slepých arkádách (lizény a půlkruhové oblouky)
  K.okna(G, A, B, { pozice: [...OSY, ...PAR], pocet: 8, sirka: 0.95, rady: [[1.75, 3.55]], sklo: SKLO, ram: TRIM, ramS: 0.12, parapet: true, pricle: TRIM });
  for (const u of OSY) {
    const r = 1.2, h0 = 3.75, prof = [];
    for (let i = 0; i <= 10; i++) { const a = Math.PI * (1 - i / 10); prof.push([u + Math.cos(a) * r, h0 + Math.sin(a) * r]); }
    K.lem(G, A, B, [[u - r, 0.8], [u - r, h0], ...prof.slice(1, -1), [u + r, h0], [u + r, 0.8]], TRIM, 0.16, 0.1, 0.0);
  }
  pas(0.6, 0.3, 0.14);                     // kordon nad přízemím
  pas(4.95, 0.18, 0.1);                    // pás pod 2. patrem
  // 2. patro
  K.okna(G, A, B, { pozice: [...OSY, ...PAR], pocet: 8, sirka: 0.95, rady: [[5.35, 6.95]], sklo: SKLO, ram: TRIM, ramS: 0.12, parapet: true, pricle: TRIM });
  // hlavní římsa
  K.box(G, 0, 0.4, -10.37, 10.37, E - 0.45, E, TRIM);
  K.box(G, 0, 0.25, -10.37, 10.37, E - 0.7, E - 0.45, K.sv(TRIM, 0.93));
  // nápisy Chebský dvůr / Egerländer Hof (zelené pásky nad párovým oknem a nad verandou)
  K.box(G, 0, 0.05, -10.37 + 8.9, -10.37 + 11.9, 4.15, 4.55, ZELEN);
  K.box(G, 0, 0.05, -10.37 + 9.0, -10.37 + 11.8, 0.95, 1.25, ZELEN);

  // ===== přízemí: terasa a zelená litinová veranda (sklo v rámech)
  const VD = 2.7, VT0 = -9.9, VT1 = 7.6, V0 = HF + 1.0, V1 = 0.35;
  K.box(G, 0, VD + 0.5, -10.37, 9.0, K.dno, V0, '#c9c2b2');                      // kamenná terasa
  K.box(G, 0, 0.05, -10.37, 10.37, V0, 0.6, '#8e8a80');                            // zeď za verandou (ve stínu)
  K.okna(G, [VD, VT0], [VD, VT1], { pocet: 7, sirka: 2.1, okraj: 0.3, rady: [[V0 + 0.7, V1 - 0.35]], oblouk: 'seg', sklo: SKLO2, ram: ZELEN, ramS: 0.12, parapet: false, sviti: 0.7, od: 0.02 });
  K.box(G, 0.02, VD, VT0, VT1, V0, V0 + 0.7, ZELEN);                                // sokl verandy
  for (let i = 0; i <= 7; i++) { const t = VT0 + (VT1 - VT0) * i / 7; K.box(G, VD - 0.1, VD + 0.1, t - 0.1, t + 0.1, V0, V1, ZELEN); }
  for (const t of [VT0, VT1]) K.quad('X', G, [0, t, V0], [VD, t, V0], [VD, t, V1], [0, t, V1], SKLO2);
  K.quad('X', G, [VD + 0.15, VT0 - 0.15, V1], [VD + 0.15, VT1 + 0.15, V1], [0, VT1 + 0.15, V1 + 0.45], [0, VT0 - 0.15, V1 + 0.45], '#46574f');   // střecha verandy
  K.box(G, VD, VD + 0.18, VT0 - 0.15, VT1 + 0.15, V1 - 0.3, V1, ZELEN);
  K.dvere(G, A, B, 19.0, 1.3, HF + 3.6, { h0: V0, barva: '#33302b', ram: TRIM, ramS: 0.15 });   // vchod vpravo

  // ===== střecha předního domu: valba z červených tašek, hřeben podél ulice
  K.sedlo(G, -12.5, 0, -10.07, 8.6, E, HR - E, TASKY, { osa: 't', valba: [3.4, 3.4], presah: 0.3 });
  // klínek u severního nároží (půdorys tu přesahuje za hřeben k Heluanu)
  K.quad('R', G, [0.3, 8.6, E - 0.24], [0.3, 10.37, E - 0.24], [-4.6, 10.37, HR - 3.0], [-4.6, 8.6, HR - 3.0], TASKY);
  // vikýře: pět červených sedlových vikýřů do Tržiště
  for (const t of [-7.6, -3.9, 0.6, 4.3, 7.4]) K.vikyr(G, -1.25, t, -Math.PI / 2, 1.9, 2.3, E + 0.35, 1.55, VIKYR, TASKY, { ram: TRIM });
  // střešní okna do dvora
  for (const t of [-5.5, -1.5, 2.5]) K.box(G, -9.6, -8.6, t - 0.4, t + 0.4, E + 3.2, E + 3.45, SKLO2);
  // komíny
  for (const [s, t] of [[-6.4, -3.0], [-6.0, 4.2]]) K.box(G, s - 0.35, s + 0.35, t - 0.45, t + 0.45, HR - 1.2, HR + 1.0, '#b6aa98', { top: '#4e4a45' });

  // ===== dvorní křídla (pavlače, 1856) kolem prosklené dvorany
  K.sedlo(G, -24, -12.5, 4.5, 8.5, E, 2.2, TASKY2, { osa: 's', presah: 0.2, stit: false });
  K.sedlo(G, -23.6, -12.5, -8.5, -2.5, E, 2.4, TASKY2, { osa: 's', presah: 0.2, stit: false });
  // prosklená střecha dvorany
  K.box(G, -23, -16.3, -2.5, 4.5, E - 0.05, E + 0.15, '#6f7478');
  K.deska(G, [[-22.7, -2.2], [-16.6, -2.2], [-16.6, 4.2], [-22.7, 4.2]], E + 0.2, '#56697a');
  for (let s = -22; s < -16.6; s += 1.2) K.box(G, s - 0.05, s + 0.05, -2.2, 4.2, E + 0.2, E + 0.28, '#4a4f53');

  // ===== zadní křídlo na horní terase (k parkovišti přízemní, dvě řady oken nad dvorem)
  K.sedlo(G, -32, -24, -5.9, 9.5, EW, HRW - EW, TASKY, { osa: 't', presah: 0.3, stit: ZADNI });
  for (const t of [-1.5, 4.5]) K.vikyr(G, -30.2, t, Math.PI / 2, 1.3, 1.6, EW + 0.2, 1.2, VIKYR, TASKY, { ram: TRIM });
  // západní stěna k parkovišti
  const ZA = [-32, 10.21], ZB = [-32, -6.03];
  K.okna(G, ZA, ZB, { rozestup: 2.6, sirka: 0.9, okraj: 1.2, rady: [[8.5, 10.4]], sklo: SKLO, ram: TRIM, ramS: 0.1, parapet: true });
  K.box(G, -32.05, -32, -6.03, 10.21, EW - 0.35, EW, TRIM);
  // východní stěna zadního křídla nad střechami dvorních křídel (okna do dvorany)
  K.okna(G, [-24, -7.9], [-24, 9.42], { rozestup: 2.4, sirka: 0.8, okraj: 1.0, rady: [[E + 0.9, E + 2.6]], sklo: SKLO, ram: TRIM, ramS: 0.1, parapet: false });
}
