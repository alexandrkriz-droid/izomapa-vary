// Tržiště 26, lázeňský hotel Purkyně: nejvyšší dům řady na Tržišti mezi bílým domem čp. 25 (S) a Černým orlem čp. 27 (J),
// zadní strana nad řekou Teplou. Mátově zelená omítka s bílými šambránami a římsami, světlejší modrozelený parter s výlohami
// a mezaninem, nad ním dlouhý balkon přes celé průčelí, v krajních dvojicích os oblé balkony ve 2. a 3. patře, 4 patra
// po ~4 m, zubořez pod hlavní římsou (~22 m) a nad ní dvě ustupující podkrovní patra s tmavými římsami a nízkou střechou,
// na nárožích zlaté vázy. Jižní štítová zeď nad Černým orlem je hladká. Na říční straně arkýř a kamenný sokl.
// Podle fotek z Commons (01, 08 průčelí čelně a se sousedy, 04 říční strana), ortofota (šedozelená střecha) a laseru DMP 1G
// (medián 25,1 m, p98 28,2 m). Výšky pater změřeny na fotce 08 vůči okapu Černého orla.
// Rámec G: s podél ulice od SZ rohu (u čp. 25) k JZ rohu (u Černého orla), t dovnitř bloku (k řece), h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1550.46, 1063.47), ANG = Math.atan2(1049.98 - 1063.47, 1552.49 - 1550.46);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(7), ul(13)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);

  const ZED = '#c9dcc4', PARTER = '#bcd8cc', BILA = '#f0f0e6', SOKL = '#8e8c84', SKLO = '#3b4552', SKLO2 = '#2c343e';
  const RIMSA = '#4a4f52', STRECHA = '#555d5c', PLOCHA = '#66706d', ZAB = '#3a3d40', ZLATO = '#c9a24e', DVERE = '#5a3a2a';
  const EP = 6.1, E = 22.0, A1 = 25.0, A2 = 27.4;                  // parter s mezaninem, hlavní římsa, podkroví 1 a 2

  const P = K.ccw(K.doRamu(G, M.budovy[0].p.map(([x, y]) => [x, y])));
  // vrcholy v G (z dat): SZ (0, 0), JZ (13.64, 0), JV, V, SV – průčelí = hrana SZ -> JZ, vnějšek vpravo (na západ)
  const L = Math.hypot(1552.49 - 1550.46, 1049.98 - 1063.47);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: PLOCHA, vickoBuf: 'R' });
  K.rimsa(G, P, EP - 0.5, 0.5, 0.25, BILA);
  K.rimsa(G, P, E - 0.45, 0.45, 0.55, BILA);
  const RADY = [[7.4, 9.5], [11.4, 13.4], [15.3, 17.2], [19.0, 20.7]];
  for (const e of K.hrany(G, P)) {                                  // říční strana (V); S a J zdi u sousedů hladké
    if (e.L < 3 || e.A[1] < 0.5 && e.B[1] < 0.5) continue;
    if (!(e.sv === 'V' || e.sv === 'SV' || e.sv === 'JV')) continue;
    const n = Math.max(1, Math.round(e.L / 2.4)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.6, 4.2], ...RADY.slice(0, 3)], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí do Tržiště
  const A = [0, 0], B = [L, 0];
  K.box(G, 0.05, L - 0.05, -0.06, 0, 0.4, EP - 0.5, PARTER);
  const PP = Array.from({ length: 7 }, (_, i) => 1.0 + i * (L - 2.0) / 6);
  K.okna(G, A, B, { pozice: PP, pocet: 7, sirka: 1.25, rady: [[0.4, 3.4]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.8, vynech: [0, 3], od: 0.1 });
  for (const u of [PP[0], PP[3]]) K.dvere(G, A, B, u, 1.1, 3.0, { barva: DVERE, ram: BILA, ramS: 0.12, od: 0.1 });
  K.okna(G, A, B, { pozice: PP, pocet: 7, sirka: 1.25, rady: [[3.75, 5.0]], oblouk: 'seg', sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.1 });
  const OSY = [1.35, 2.85, 5.6, 8.05, 10.8, 12.3];
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 1.1, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.14, parapet: true, pricle: BILA });
  for (const h of [10.6, 14.5, 18.3]) K.box(G, 0.1, L - 0.1, -0.08, 0, h, h + 0.18, BILA);              // kordony
  K.box(G, 0.1, L - 0.1, -0.12, 0, E - 1.15, E - 0.45, K.sv(BILA, 0.95));                            // zubořez pod římsou
  for (let u = 0.35; u < L - 0.2; u += 0.55) K.box(G, u - 0.12, u + 0.12, -0.22, -0.1, E - 1.05, E - 0.6, BILA);
  // dlouhý balkon v 1. patře a oblé balkony v krajních dvojicích os
  const balkon = (u0, u1, h, hl) => {
    K.box(G, u0, u1, -hl, 0, h - 0.25, h, BILA);
    K.box(G, u0, u1, -hl, -hl + 0.06, h, h + 1.0, ZAB);
    K.box(G, u0 - 0.03, u0 + 0.03, -hl, 0, h, h + 1.0, ZAB); K.box(G, u1 - 0.03, u1 + 0.03, -hl, 0, h, h + 1.0, ZAB);
  };
  balkon(0.15, L - 0.15, 7.0, 0.9);
  for (const h of [11.0, 14.9]) { balkon(0.55, 3.65, h, 0.95); balkon(9.5, 13.1, h, 0.95); }

  // ===== podkroví 1: ustoupené od ulice a od řeky o 1 m, k sousedům na hraně
  const P1 = K.ccw(P.map(([s, t]) => [s, Math.min(Math.max(t, 1.0), 18.0)]));
  const P1c = K.ccw(K.odsad(P1, -0.05));
  K.hranol(G, P1c, E, A1, ZED, { vicko: PLOCHA, vickoBuf: 'R' });
  K.rimsa(G, P1c, A1 - 0.35, 0.35, 0.45, RIMSA);
  K.okna(G, [0.0, 1.0], [L, 1.0], { pozice: [1.35, 2.85, 5.6, 8.05, 10.8], pocet: 5, sirka: 1.0, rady: [[22.6, 24.3]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
  K.box(G, 9.5, 13.1, 0.05, 0.11, E, E + 1.05, ZAB);                                      // zábradlí terasy

  // ===== podkroví 2: užší hmota uprostřed, nízká valbová střecha
  const S0 = 1.6, S1 = 11.4, T0 = 3.0, T1 = 15.4;
  K.box(G, S0, S1, T0, T1, A1, A2, ZED);
  K.okna(G, [S0, T0], [S1, T0], { pozice: [2.2, 4.0, 6.2, 8.0], pocet: 4, sirka: 1.0, rady: [[25.5, 27.0]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
  K.rimsa(G, [[S0, T0], [S1, T0], [S1, T1], [S0, T1]], A2 - 0.3, 0.3, 0.35, RIMSA);
  K.valba(G, S0, S1, T0, T1, A2, 1.0, STRECHA, { presah: 0.3 });
  // komíny a zlaté vázy na nárožích
  K.box(G, 12.6, 13.4, 9.0, 10.0, A1, A1 + 2.2, '#c8d3c2', { top: '#4e4a45' });
  K.box(G, -1.4, -0.6, 13.0, 14.0, A1, A1 + 2.4, '#c8d3c2', { top: '#4e4a45' });
  for (const [s, t, h] of [[0.6, 1.4, A1], [S1 - 0.3, T0 + 0.3, A2 + 0.3]]) { K.box(G.sub(s, t), -0.2, 0.2, -0.2, 0.2, h, h + 0.3, BILA); K.koule(G, s, t, h + 0.3, 0.35, ZLATO); }
}
