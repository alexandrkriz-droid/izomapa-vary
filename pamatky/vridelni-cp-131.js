// Dům Vřídelní 131, úzký secesní dům mezi žlutým domem čp. 130 (SZ) a domem Püchner čp. 132 (JV). Světle žlutá omítka
// s bohatým štukem, parter s obchodem, 3 patra po třech osách: uprostřed arkýř s trojdílnými okny a kovaný balkon pod ním,
// v krajních osách okna (ve 3. patře zaklenutá), hlavní římsa, nad ní vysoký volutový štít s nikou a sochou uprostřed
// a dva menší štítové vikýře po stranách. Za štítem oranžová valbová střecha s hřebenem kolmo k ulici (ortofoto),
// zadní část domu pod tmavou střechou.
// Model podle fotek z Commons (01, 02 = čelně z lávky vedle Püchneru, výšky odměřeny vůči němu; ulice 128 a 172),
// ortofota a laseru DMP 1G (medián 21,4, p90 23,6, p98 24,2 m – vrchol štítu se sochou laser mine). Zadní strana je odhad.
// Rámec G: s podél ulice od SZ rohu (soused čp. 130) k JV (Püchner), t od uliční čáry dovnitř bloku (k SV), h nad M.g.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const A0 = [1565.68, 1139.13], B0 = [1570.99, 1130.9];
  const O = w(...A0), G = K.svet.sub(O[0], O[1], Math.atan2(B0[1] - A0[1], B0[0] - A0[0]));
  const L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));

  const ZED = '#dcc98c', STUK = '#efe6c8', SOKL = '#958e7c', SKLO = '#3e4854', SKLO2 = '#2e3640', ZAB = '#2b2d30';
  const TASKY = '#b8693f', TMAVA = '#56595d';
  const E = 19.2, TF = 10.0;

  // ===== hmota: zdi, přední oranžová střecha (hřeben kolmo k ulici, valba nad štítem), zadní tmavá
  K.hranol(G, P, K.dno, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: TMAVA });
  K.rimsa(G, P, E - 0.5, 0.5, 0.45, STUK);
  K.rimsa(G, P, 5.6, 0.35, 0.15, STUK);
  K.sedlo(G, 0, L, 0, TF, E, 4.2, TASKY, { osa: 't', valba: [3.0, 0], presah: 0.25, stit: ZED });
  K.sedlo(G, 0.4, 10.0, TF, 20.4, E, 2.4, TMAVA, { osa: 't', presah: 0.2, valba: [0, true] });

  // zadní volné stěny (odhad)
  const RADY = [[6.7, 8.7], [10.5, 12.5], [14.3, 16.5]];
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || (Math.abs(e.A[1]) < 0.3 && Math.abs(e.B[1]) < 0.3)) continue;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.6, 3.6], ...RADY], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí (vnějšek vpravo = −t)
  const F0 = [0, 0], F1 = [L, 0], S0 = 3.35, S1 = 6.45, V = 0.6;
  K.okna(G, F0, F1, { pozice: [1.6, 4.9], pocet: 2, sirka: 2.4, rady: [[0.5, 4.2]], sklo: SKLO2, ram: '#5d4b3c', ramS: 0.1, parapet: false, sviti: 0.8 });
  K.dvere(G, F0, F1, 8.2, 1.2, 3.0, { barva: '#4a3a2e', ram: STUK, ramS: 0.15 });
  // krajní osy
  const okna = (rady, o = {}) => K.okna(G, F0, F1, { pozice: [1.6, 8.2], pocet: 2, sirka: 1.05, rady, sklo: SKLO, ram: STUK, ramS: 0.15, parapet: true, pricle: STUK, ...o });
  okna([RADY[0]]); okna([RADY[1]]); okna([RADY[2]], { oblouk: 'pul' });
  for (const s of [1.6, 8.2]) for (const h of [9.05, 12.85]) K.box(G, s - 0.8, s + 0.8, -0.2, 0, h, h + 0.25, STUK);   // nadokenní římsy
  // střední osa: trojdílná okna v 1. patře, nad nimi arkýř přes 2. a 3. patro
  K.okna(G, F0, F1, { pozice: [S0 + 0.55, (S0 + S1) / 2, S1 - 0.55], pocet: 3, sirka: 0.75, rady: [RADY[0]], sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false, pricle: STUK });
  K.box(G, S0, S1, -V, 0, 9.6, 17.2, ZED, { top: STUK });
  K.box(G, S0 - 0.1, S1 + 0.1, -V - 0.12, 0, 9.35, 9.65, STUK);
  K.box(G, S0 - 0.1, S1 + 0.1, -V - 0.15, 0, 17.0, 17.3, STUK);
  K.okna(G, [S0, -V], [S1, -V], { pocet: 3, sirka: 0.75, okraj: 0.45, rady: [[10.5, 12.5], [14.3, 16.3]], sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false, pricle: STUK });
  for (const [a, b] of [[[S0, 0], [S0, -V]], [[S1, -V], [S1, 0]]]) K.okna(G, a, b, { pocet: 1, sirka: 0.35, okraj: 0.1, rady: [[10.5, 12.5], [14.3, 16.3]], sklo: SKLO, ram: null, parapet: false });
  // kovaný balkon pod arkýřem (1. patro)
  { const a = S0 - 0.2, b = S1 + 0.2, h = 9.0;
    K.box(G, a, b, -0.8, -V, h - 0.2, h, STUK);
    K.box(G, a, b, -0.82, -0.77, h + 0.88, h + 0.95, ZAB);
    for (let s = a + 0.05; s < b; s += 0.2) K.box(G, s - 0.015, s + 0.015, -0.81, -0.78, h, h + 0.9, ZAB); }

  // ===== štíty: střední volutový s nikou a sochou, dva menší štítové vikýře po stranách
  const stitPos = [[S0 - 0.3, S1 + 0.3, 6.0, 'vlna'], [0.35, 2.85, 3.0, 'pul'], [6.95, 9.45, 3.0, 'pul']];
  for (const [a, b, v, tvar] of stitPos) {
    K.stit(G, [a, -0.05], [b, -0.05], E, v, ZED, tvar, { lem: STUK, tl: 0.45, od: -0.3 });
    K.box(G, a + 0.1, b - 0.1, -0.05, 2.2, E, E + Math.min(v, 3.0) * 0.75, ZED, { top: TASKY });
  }
  K.okna(G, [S0 - 0.3, -0.4], [S1 + 0.3, -0.4], { pocet: 3, sirka: 0.6, okraj: 0.9, rady: [[19.8, 21.6]], sklo: SKLO, ram: STUK, ramS: 0.08, parapet: false });
  K.box(G, (S0 + S1) / 2 - 0.35, (S0 + S1) / 2 + 0.35, -0.42, -0.3, 22.4, 24.0, '#cdbb7e');                         // nika
  K.socha(G.sub((S0 + S1) / 2, -0.55, 0, 0), 0, 0, 22.4, 1.4, STUK);
  K.koule(G, (S0 + S1) / 2, -0.05, E + 6.0, 0.22, STUK);
  for (const [a, b] of [[0.35, 2.85], [6.95, 9.45]]) K.okna(G, [a, -0.4], [b, -0.4], { pocet: 2, sirka: 0.55, okraj: 0.6, rady: [[19.8, 21.3]], sklo: SKLO, ram: null, parapet: false });
  K.box(G, 1.2, 1.8, 13.0, 13.6, E + 1.5, E + 3.6, '#c9c0a8', { top: '#4e4a45' });
}
