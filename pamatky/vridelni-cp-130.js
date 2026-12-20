// Dům Vřídelní 130, řadový dům mezi šedým domem čp. 129 (SZ) a žlutým secesním domem se štítem čp. 131 (JV). Okrově žlutá
// hladká omítka (meziválečná přestavba), parter s restaurací, 5 pater po třech osách se širokými okny, kovové balkony
// v krajních osách (1.–4. patro), v 5. patře hluboký balkon přes celou šíři, nahoře nízké podkrovní patro s malými okny
// a plochá červená plechová střecha (ortofoto).
// Model podle fotky ulice 128 z Commons (= fotka 01, od JZ z lávky), 172 (od severu), ortofota a laseru DMP 1G. Laser má
// u tohoto domu chybný terén (392 m n. m. ze svahu za domem místo ~378,5), medián 10,4 m nad ním odpovídá ~24 m nad ulicí.
// Zadní strana je odhad.
// Rámec G: s podél ulice od SZ rohu (soused čp. 129) k JV (čp. 131), t od uliční čáry dovnitř bloku (k SV), h nad M.g.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const A0 = [1558.6, 1148.36], B0 = [1565.68, 1139.13];
  const O = w(...A0), G = K.svet.sub(O[0], O[1], Math.atan2(B0[1] - A0[1], B0[0] - A0[0]));
  const L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));

  const ZED = '#d8c07c', ZED2 = '#cbb06a', SVETLA = '#e6d9b0', SOKL = '#8f8a7e', SKLO = '#3e4854', SKLO2 = '#2e3640';
  const ZAB = '#2b2d30', STRECHA = '#8e4a3a', BILA = '#f0ede6';
  const E = 23.4;

  // ===== hmota
  K.hranol(G, P, K.dno, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: STRECHA, vickoBuf: 'R' });
  K.rimsa(G, P, E - 0.3, 0.3, 0.35, SVETLA);
  K.rimsa(G, P, 4.4, 0.3, 0.12, SVETLA);
  K.hranol(G, K.odsad(P, -0.25), E, E + 0.4, ZED2, { vicko: false });
  K.box(G, 3.5, 5.0, 7.0, 8.5, E, E + 1.2, '#b9b2a2', { top: '#6a6a68' });
  K.box(G, 0.3, 1.0, 8.0, 8.7, E, E + 1.5, '#c9c0a8', { top: '#4e4a45' });

  // zadní volné stěny (odhad)
  const RADY = [[5.3, 7.1], [8.5, 10.3], [11.7, 13.5], [14.9, 16.7], [18.1, 19.9]];
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || (Math.abs(e.A[1]) < 0.3 && Math.abs(e.B[1]) < 0.3)) continue;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.1, rady: RADY, sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí (vnějšek vpravo = −t)
  const F0 = [0, 0], F1 = [L, 0], POZ = [2.5, 5.8, 9.4];
  K.okna(G, F0, F1, { pozice: [2.5, 6.4], pocet: 2, sirka: 3.0, rady: [[0.5, 3.6]], sklo: SKLO2, ram: '#5d4b3c', ramS: 0.1, parapet: false, sviti: 0.8 });
  K.dvere(G, F0, F1, 9.6, 1.3, 2.9, { barva: '#4a3a2e', ram: SVETLA, ramS: 0.12 });
  for (const [h0, h1] of RADY) K.okna(G, F0, F1, { pozice: POZ, pocet: 3, sirka: 1.6, rady: [[h0, h1]], sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false, pricle: BILA });
  K.okna(G, F0, F1, { pozice: [1.6, 3.4, 8.2, 10.0], pocet: 4, sirka: 0.9, rady: [[21.2, 22.4]], sklo: SKLO, ram: BILA, ramS: 0.07, parapet: false });
  // balkony s kovovým zábradlím
  const balkon = (a, b, h, hl = 0.8) => {
    K.box(G, a, b, -hl, 0, h - 0.2, h, SVETLA);
    K.box(G, a, b, -hl, -hl + 0.05, h + 0.9, h + 0.97, ZAB);
    for (let s = a + 0.05; s < b; s += 0.22) K.box(G, s - 0.015, s + 0.015, -hl + 0.01, -hl + 0.04, h, h + 0.92, ZAB);
    for (const [p, q] of [[a, a + 0.05], [b - 0.05, b]]) K.box(G, p, q, -hl, 0, h, h + 0.97, ZAB);
  };
  for (const [h0] of RADY.slice(0, 3)) balkon(1.4, 3.6, h0 - 0.15);
  for (const [h0] of RADY.slice(0, 4)) balkon(8.1, 10.7, h0 - 0.15);
  balkon(0.2, L - 0.2, RADY[4][0] - 0.15, 1.2);
  K.box(G, 0, L, -0.15, 0, 20.75, 20.95, SVETLA);                 // římsa pod podkrovním patrem
}
