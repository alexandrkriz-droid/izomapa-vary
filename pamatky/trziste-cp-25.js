// Tržiště 25: úzký bílý nárožní dům mezi lázeňským hotelem Purkyně (J) a uličkou k nábřeží (S), dlouhý od ulice až k řece.
// Do Tržiště tři osy: parter s žulovou rustikou a výlohou, nad ním omítkový pás, tři patra (střední osa s balkonky, ve 3. patře
// oblouková okna s archivoltami), zubořez a hlavní římsa ~17,8 m. Nad průčelím barokně vlnitý štít se dvěma obloukovými okny,
// nástavec s kulatým okulem (hodinami) a mušlí nahoře. Za štítem strmá břidlicová mansarda s vikýři k uličce, k řece hladší.
// Boční fasáda do uličky je bílá s okny ve všech patrech a pilastry, jižní zeď k Purkyni bez oken.
// Podle fotek z Commons (02, 03 průčelí čelně, 05, 06 štít a mansarda, 01 shora), ortofota (šedá břidlicová mansarda)
// a laseru DMP 1G (medián 23,3 m = vršek mansardy). Výšky pater podle srovnání s Purkyní na jejích fotkách.
// Rámec G: s podél ulice od SZ nároží (ulička) k JZ rohu (Purkyně), t dovnitř bloku k řece, h nad chodníkem.
// Drobný zalom průčelí z dat (~1 m) je vyrovnaný do přímky – dům má rovné průčelí.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1549.44, 1069.64), ANG = Math.atan2(1063.47 - 1069.64, 1550.46 - 1549.44);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(5)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);

  const BILA = '#eeece4', STUK = '#f7f6f0', ZULA = '#a9a79f', SKLO = '#3e4b5a', SKLO2 = '#2c343e', BRID = '#4d535b';
  const ZAB = '#2f3134', DVERE = '#4a3426', HODINY = '#34373a';
  const EP = 4.8, E = 17.8, MT = 23.4;                              // parter, hlavní římsa, vršek mansardy

  // půdorys z dat bez drobného zalomu průčelí: SZ, JZ, JV (řeka), SV (řeka)
  const P = K.ccw(K.doRamu(G, [w(1549.44, 1069.64), w(1550.46, 1063.47), w(1568.52, 1068.87), w(1566.4, 1078.54)]));
  const [SZ, JZ, JV, SV] = K.doRamu(G, [w(1549.44, 1069.64), w(1550.46, 1063.47), w(1568.52, 1068.87), w(1566.4, 1078.54)]);
  const L = JZ[0];
  K.hranol(G, P, DNO, 0.3, ZULA, { vicko: false });
  K.hranol(G, P, 0.3, E, BILA, { vicko: false });
  K.rimsa(G, P, EP - 0.4, 0.4, 0.2, STUK);
  K.rimsa(G, P, E - 0.5, 0.5, 0.5, STUK);
  const RADY = [[5.9, 8.0], [9.6, 11.7], [13.3, 15.3]];
  // boční fasáda do uličky (S): okna ve všech patrech, pilastry; k řece jednoduše; zeď k Purkyni (J) bez oken
  for (const [A, B, uli] of [[SV, SZ, true], [JV, SV, false]]) {
    const Le = Math.hypot(B[0] - A[0], B[1] - A[1]), n = Math.max(1, Math.round(Le / 2.6)), poz = Array.from({ length: n }, (_, i) => Le * (i + 0.5) / n);
    K.okna(G, A, B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.2, 3.4], ...RADY], sklo: SKLO, ram: uli ? STUK : null, ramS: 0.12, parapet: false });
    if (uli) K.pilastry(G, A, B, poz.slice(0, -1).map((u, i) => (u + poz[i + 1]) / 2).filter((_, i) => i % 2 === 0), 0.4, 0.1, EP, E - 0.5, STUK);
  }

  // ===== průčelí do Tržiště (3 osy)
  const A = [0, 0], B = [L, 0], OSY = [1.2, L / 2, L - 1.2];
  K.box(G, 0.05, L - 0.05, -0.12, 0, 0.3, 3.7, ZULA);
  for (let h = 0.9; h < 3.6; h += 0.6) K.box(G, 0.05, L - 0.05, -0.15, -0.1, h, h + 0.07, K.sv(ZULA, 0.85));
  K.dvere(G, A, B, 1.3, 1.1, 2.8, { barva: SKLO2, ram: STUK, ramS: 0.12, od: 0.17 });
  K.okna(G, A, B, { pozice: [4.0], pocet: 1, sirka: 2.4, rady: [[0.6, 3.3]], sklo: SKLO2, ram: STUK, ramS: 0.12, parapet: false, sviti: 0.8, od: 0.17 });
  K.okna(G, A, B, { pozice: OSY, pocet: 3, sirka: 1.0, rady: RADY.slice(0, 2), sklo: SKLO, ram: STUK, ramS: 0.14, parapet: true, pricle: STUK, vynech: [] });
  K.okna(G, A, B, { pozice: OSY, pocet: 3, sirka: 1.0, rady: [RADY[2]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.16, parapet: true });
  for (const h of [9.0, 12.6]) K.box(G, 0.1, L - 0.1, -0.1, 0, h, h + 0.2, STUK);                     // kordony
  K.pilastry(G, A, B, [0.25, 2.1, L - 2.1, L - 0.25], 0.35, 0.1, EP, E - 0.5, STUK);
  K.box(G, 0.1, L - 0.1, -0.12, 0, E - 1.2, E - 0.5, K.sv(STUK, 0.95));                              // zubořez
  for (let u = 0.3; u < L - 0.2; u += 0.5) K.box(G, u - 0.1, u + 0.1, -0.22, -0.1, E - 1.1, E - 0.7, STUK);
  for (const h of [5.5, 9.2]) {                                                                        // balkonky ve střední ose
    K.box(G, L / 2 - 1.0, L / 2 + 1.0, -0.6, 0, h - 0.2, h, STUK);
    K.box(G, L / 2 - 1.0, L / 2 + 1.0, -0.6, -0.55, h, h + 1.0, ZAB);
  }
  K.box(G, L / 2 - 0.6, L / 2 + 0.6, -0.2, -0.15, 13.3, 14.2, ZAB);                                  // francouzské okno 3. patra

  // ===== mansarda po půdorysu (strmá spodní část, nahoře plochá) s vikýři k uličce
  const k = 1.3, Pin = K.ccw(K.odsad(P, -k)), Pk = K.ccw(P);
  const aw = [1, G.P(0, 0, MT)[1], G.P(0, 0, E)[1], 0];
  for (let i = 0; i < Pk.length; i++) { const j = (i + 1) % Pk.length; K.quad('R', G, [...Pk[i], E], [...Pk[j], E], [...Pin[j], MT - 0.4], [...Pin[i], MT - 0.4], BRID, aw); }
  K.hranol(G, Pin, MT - 0.4, MT, BRID, { vicko: K.sv(BRID, 1.1), vickoBuf: 'R' });
  {                                                                                                    // vikýře v severním svahu (k uličce)
    const Ln = Math.hypot(SZ[0] - SV[0], SZ[1] - SV[1]), d = [(SZ[0] - SV[0]) / Ln, (SZ[1] - SV[1]) / Ln], nr = [d[1], -d[0]];
    const a = Math.atan2(nr[1], nr[0]) - Math.PI / 2;
    for (const u of [4.5, 8.5, 12.5, 16.5]) {
      if (u > Ln - 3) continue;
      K.vikyr(G, SV[0] + d[0] * u - nr[0] * 0.15, SV[1] + d[1] * u - nr[1] * 0.15, a, 1.3, 1.4, E + 0.7, 1.7, BILA, BRID, { ram: STUK });
    }
  }
  // ===== vlnitý štít do ulice s okny, nástavcem, okulem (hodiny) a mušlí
  const S0 = 0.5, S1 = L - 0.5;
  K.box(G, S0, S1, 0.0, 1.6, E, E + 3.6, BILA, { top: BRID });
  K.stit(G, [S0, 0], [S1, 0], E, 3.8, BILA, 'vlna', { tl: 0.5, lem: STUK });
  K.okna(G, [S0, 0], [S1, 0], { pozice: [1.75, L - 2.75], pocet: 2, sirka: 0.9, rady: [[E + 0.5, E + 1.9]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.12, parapet: false, od: 0.3 });
  const C0 = L / 2 - 1.2, C1 = L / 2 + 1.2;
  K.box(G, C0, C1, -0.25, 1.0, E + 3.3, E + 5.0, BILA);
  K.box(G, C0 - 0.15, C1 + 0.15, -0.35, 1.1, E + 5.0, E + 5.2, STUK);
  K.stit(G, [C0, 0], [C1, 0], E + 5.2, 1.0, BILA, 'pul', { tl: 0.5, lem: STUK });
  K.hodiny(G, A, B, L / 2, E + 4.15, 0.55, { cifernik: '#eae6da', ram: HODINY, od: 0.3 });
  K.koule(G, L / 2, 0.3, E + 6.15, 0.18, K.C.plech);
}
