// Dům Vřídelní 79 (hotel), řadový dům mezi bílým domem čp. 588 (SZ) a krémovým domem čp. 80 (JV). Žlutokrémová fasáda
// se světlejší štukovou výzdobou, 5 os, přízemí s obchody, nad ním dlouhý balkon přes celé průčelí, 3 patra, bohatá hlavní
// římsa, nad ní podkrovní patro s okny a dvěma štítovými vikýři (nad krajními dvojicemi os), mezi nimi uprostřed věžička
// s tmavou bání, lucernou a špičkou. Červená tašková střecha s hřebenem podél ulice, vzadu nižší křídlo se šedou střechou.
// Bok nad nižším čp. 80 je holá štítová zeď (na fotce s nápisem hotelu, nápis vynechán).
// Podle: fotka 070 (OD Baťa 04, šikmo od kolonády, střední jistota), ortofoto (dva červené štíty k ulici, tmavá báň mezi
// nimi, šedá zadní střecha), laser DMP 1G (hřeben ~23,7 m nad ulicí, 400 m n. m.). Zadní křídlo a boky jsou odhad.
// Rámec G: s podél ulice od SZ rohu (čp. 588) k JV (čp. 80), t od uliční čáry dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1405.89, 1323.21), ang = Math.atan2(1311.91 - 1323.21, 1412.66 - 1405.89);
  const G0 = K.svet.sub(O[0], O[1], ang), ZU = K.vyska(...G0.xy(6.6, -1.5)) - M.g;
  const G = K.svet.sub(O[0], O[1], ang, ZU), DNO = K.dno - ZU - 0.5;
  const ring = (i) => K.ccw(M.data.budovy[i].ring.map(([x, y]) => G.st(...w(x, y))));
  const PF = ring(1), PR = ring(0);                                // uliční dům, zadní křídlo
  const KP = (Q, s, t) => K.vPolygonu(s, t, Q);

  const ZED = '#e6d6a4', STUK = '#f3ead0', SOKL = '#8f8a80', SKLO = '#3c4652', SKLO2 = '#2c3a3c', ZAB = '#33363a';
  const STRECHA = K.C.tasky, ZADNI = '#6e7176', BAN = '#3f4246', DVERE = '#4a4038';
  const L = 13.17, E = 16.4, HA = 19.6, HR = 23.7, TR = 7.6;      // šířka průčelí, hlavní římsa, okap podkroví, hřeben, hloubka hřebene

  // ===== hmota
  K.hranol(G, PF, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, PF, 0.5, HA, ZED, { vicko: false });
  K.hranol(G, PR, DNO, HA - 0.6, ZED, { vicko: false });
  K.rimsa(G, PF, E - 0.6, 0.6, 0.45, STUK);
  K.rimsa(G, PF, 4.4, 0.45, 0.2, STUK);
  K.rimsa(G, PR, HA - 0.9, 0.3, 0.15, STUK);
  // okna na volných stěnách (ne k sousedům, ne mezi oběma díly)
  for (const [Q, Q2, h1] of [[PF, PR, HA], [PR, PF, HA - 0.6]]) {
    for (const e of K.hrany(G, Q)) {
      if (e.L < 2.5 || e.soused > 0.5 || e.n[1] < -0.9) continue;
      const m = [(e.A[0] + e.B[0]) / 2 + e.n[0] * 0.7, (e.A[1] + e.B[1]) / 2 + e.n[1] * 0.7];
      if (KP(Q2, m[0], m[1])) continue;
      const n = Math.max(1, Math.round(e.L / 2.7)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
      K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.95, rady: [[5.4, 7.4], [9.0, 11.0], [12.6, 14.6], [16.9, 18.4]].filter((r) => r[1] < h1 - 0.5), sklo: SKLO, ram: null, parapet: false });
    }
  }

  // ===== průčelí (vnějšek vpravo = −t)
  const A = [0, 0], B = [L, 0], POZ = [1.3, 3.55, 6.58, 9.6, 11.85];
  // parter: obchody, vstup do hotelu uprostřed
  for (const s of [0.2, 2.45, 5.2, 7.95, 10.7, 12.97]) K.box(G, s - 0.2, s + 0.2, -0.15, 0, 0.5, 4.4, STUK);
  K.okna(G, A, B, { pozice: [1.32, 3.82, 9.33, 11.83], pocet: 4, sirka: 1.9, rady: [[0.6, 3.7]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.7 });
  K.dvere(G, A, B, 6.58, 1.6, 3.4, { barva: DVERE, ram: STUK, ramS: 0.15 });
  // dlouhý balkon nad parterem
  K.box(G, 0.3, L - 0.3, -1.1, 0, 4.85, 5.05, STUK, { top: K.sv(STUK, 0.95) });
  K.box(G, 0.3, L - 0.3, -1.08, -1.02, 5.95, 6.02, ZAB);
  for (let s = 0.35; s < L - 0.3; s += 0.3) K.box(G, s - 0.015, s + 0.015, -1.07, -1.03, 5.05, 5.95, ZAB);
  // středový arkýřový rizalit s malým balkonem ve 2. patře
  K.box(G, 5.55, 7.6, -0.3, 0, 5.05, E - 0.6, ZED);
  K.box(G, 5.7, 7.45, -0.95, 0, 8.6, 8.8, STUK, { top: K.sv(STUK, 0.95) });
  K.box(G, 5.7, 7.45, -0.93, -0.88, 9.65, 9.72, ZAB);
  // okna pater se šambránami, v 1. patře s frontony, ve 3. patře půlkruhová v rizalitu
  const okna = (poz, rady, o = {}) => K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka: 1.05, rady, sklo: SKLO, ram: STUK, ramS: 0.15, parapet: true, pricle: '#f6f1e2', ...o });
  const BOK = [1.3, 3.55, 9.6, 11.85];
  okna(BOK, [[5.4, 7.5], [9.0, 11.1], [12.6, 14.6]]);
  okna([6.58], [[5.4, 7.5], [9.0, 11.1]], { od: 0.34 });
  okna([6.58], [[12.6, 14.3]], { od: 0.34, oblouk: 'pul' });
  for (const u of BOK) K.profil(G, [u - 0.75, 0], [u + 0.75, 0], [[0, 7.7], [1.5, 7.7], [0.75, 8.2]], 0.18, STUK, { od: -0.18 });
  for (const u of POZ) K.box(G, u - 0.6, u + 0.6, -0.2, 0, 4.85 + 0.2 + 0.25, 5.4 - 0.15, STUK);   // parapetní zrcadla
  K.box(G, 0, 0.3, -0.1, 0, 4.4, E - 0.6, STUK); K.box(G, L - 0.3, L, -0.1, 0, 4.4, E - 0.6, STUK);    // nárožní lizény
  // podkrovní patro nad římsou: okna ve všech osách
  okna(POZ, [[16.9, 18.6]], { sirka: 0.9, parapet: false });
  K.box(G, 0, L, -0.25, 0, HA - 0.3, HA, STUK);

  // ===== střecha: sedlo s hřebenem podél ulice, vzadu valba nad křídlem
  K.sedlo(G, 0, L, 0, 2 * TR, HA, HR - HA, STRECHA, { presah: 0.35, stit: ZED });
  {
    const ss = PR.map((p) => p[0]), ts = PR.map((p) => p[1]);
    const s0 = Math.min(...ss) + 0.5, s1 = Math.max(...ss) - 0.5, t0 = Math.max(2 * TR - 0.5, Math.min(...ts) + 0.3), t1 = Math.max(...ts) - 0.4;
    if (t1 > t0 + 1) K.valba(G, s0, s1, t0, t1, HA - 0.6, 2.4, ZADNI, { presah: 0.2 });
  }
  // štítové vikýře nad krajními dvojicemi os
  for (const [u0, u1] of [[0.4, 4.45], [8.7, 12.75]]) {
    const W = u1 - u0, hS = HA + 0.4, hV = HA + 2.8;
    K.box(G, u0, u1, 0, 3.0, HA - 0.3, hS, ZED);
    K.profil(G, [u0, 0], [u1, 0], [[0, HA - 0.3], [W, HA - 0.3], [W, hS], [W / 2, hV], [0, hS]], 0.25, ZED, { od: -0.25 });
    K.lem(G, [u0, 0], [u1, 0], [[0, hS], [W / 2, hV], [W, hS]], STUK, 0.14, 0.3, -0.1);
    K.okna(G, [u0, 0], [u1, 0], { pozice: [W / 2], pocet: 1, sirka: 0.8, rady: [[hS + 0.1, hS + 1.2]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false, od: 0.3 });
    K.sedlo(G, u0, u1, -0.25, 3.4, hS, hV - hS, STRECHA, { osa: 't', presah: 0.15, stit: false });
  }
  // věžička s tmavou bání, lucernou a špičkou
  {
    const s = 6.58, t = 2.4;
    K.box(G, s - 1.2, s + 1.2, t - 1.2, t + 1.2, HA - 0.3, HR + 0.3, ZED, { top: STUK });
    K.okna(G.sub(s, t), [1.2, -1.2], [-1.2, -1.2], { pocet: 1, sirka: 0.8, rady: [[HA + 0.6, HA + 2.4]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false });
    K.box(G, s - 1.35, s + 1.35, t - 1.35, t + 1.35, HR + 0.1, HR + 0.4, STUK);
    K.jehlan(G, s, t, 1.75, 0.75, HR + 0.4, HR + 1.6, 4, BAN, { rot: Math.PI / 4, buf: 'R' });
    K.box(G, s - 0.55, s + 0.55, t - 0.55, t + 0.55, HR + 1.6, HR + 2.7, '#ece6d6');
    K.jehlan(G, s, t, 0.95, 0, HR + 2.7, HR + 3.8, 4, BAN, { rot: Math.PI / 4, buf: 'R' });
    K.box(G, s - 0.04, s + 0.04, t - 0.04, t + 0.04, HR + 3.8, HR + 4.6, BAN);
  }
  // komíny
  K.box(G, 2.2, 2.8, 9.5, 10.1, HR - 1.5, HR + 1.0, '#c9c2ae', { top: '#4e4a45' });
  K.box(G, 10.5, 11.1, 9.0, 9.6, HR - 1.5, HR + 1.0, '#c9c2ae', { top: '#4e4a45' });
}
