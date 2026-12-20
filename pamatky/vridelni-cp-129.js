// Dům Vřídelní 129, úzký (7 m) řadový dům mezi domem čp. 128 (S, oid 3601fed7) a žlutým domem čp. 130 (J). Světle šedá
// omítka, parter s obchodem, 5 pater po třech osách, v pravé (jižní) ose balkony s černým kovaným zábradlím a růžovými
// květinami, hlavní římsa a tmavá břidlicová mansarda s vikýři a komínem.
// Model podle fotek z Commons (01 = ulice 172 od severu podél řeky: šedý dům s balkony a mansardou mezi růžovým domem
// a žlutým domem s balkony), ortofota a laseru DMP 1G (medián 25, p90 26,7 m). Fotka je jen šikmo z dálky: počet os,
// výšky pater, parter a zadní strana jsou odhad podle stylu sousedů.
// Rámec G: s podél ulice od SZ rohu (soused čp. 128) k JV (čp. 130), t od uliční čáry dovnitř bloku (k SV), h nad M.g.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const A0 = [1554.16, 1153.93], B0 = [1558.6, 1148.36];
  const O = w(...A0), G = K.svet.sub(O[0], O[1], Math.atan2(B0[1] - A0[1], B0[0] - A0[0]));
  const L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));

  const ZED = '#d3d5d3', STUK = '#ebebe7', SOKL = '#8f8f8b', SKLO = '#3e4854', SKLO2 = '#2e3640', MANS = '#4c535c';
  const ZAB = '#26282b', KVET = '#b4417a';
  const E = 21.4, D = 14.0;

  // ===== hmota
  K.hranol(G, P, K.dno, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: MANS });
  K.rimsa(G, P, E - 0.5, 0.5, 0.45, STUK);
  K.rimsa(G, P, 4.6, 0.3, 0.15, STUK);
  K.mansarda(G, 0, L, 0, D, E, 3.3, 1.0, 1.0, MANS, { presah: 0.2 });

  // zadní volné stěny (odhad)
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || (Math.abs(e.A[1]) < 0.3 && Math.abs(e.B[1]) < 0.3)) continue;
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[5.4, 7.2], [9.0, 10.8], [12.6, 14.4], [16.2, 18.0], [19.3, 20.7]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí (vnějšek vpravo = −t)
  const F0 = [0, 0], F1 = [L, 0], POZ = [1.25, 3.56, 5.87];
  K.okna(G, F0, F1, { pozice: [2.2], pocet: 1, sirka: 3.0, rady: [[0.5, 3.7]], sklo: SKLO2, ram: '#5b5752', ramS: 0.1, parapet: false, sviti: 0.8 });
  K.dvere(G, F0, F1, 5.6, 1.2, 2.9, { barva: '#4a4440', ram: STUK, ramS: 0.15 });
  const RADY = [[5.4, 7.3], [9.0, 10.9], [12.6, 14.5], [16.2, 18.1], [19.4, 20.8]];
  K.okna(G, F0, F1, { pozice: POZ, pocet: 3, sirka: 1.0, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.13, parapet: true, pricle: STUK });
  for (const h of [8.3, 11.9, 15.5]) K.box(G, 0, L, -0.12, 0, h, h + 0.2, STUK);
  // balkony s kovaným zábradlím a květinami v jižní ose (1.–4. patro)
  for (const [h0] of RADY.slice(0, 4)) {
    const a = 4.9, b = 6.85, h = h0 - 0.1;
    K.box(G, a, b, -0.8, 0, h - 0.18, h, STUK);
    K.box(G, a, b, -0.8, -0.75, h + 0.9, h + 0.97, ZAB);
    for (let s = a + 0.05; s < b; s += 0.24) K.box(G, s - 0.015, s + 0.015, -0.79, -0.76, h, h + 0.92, ZAB);
    for (const [p, q] of [[a, a + 0.05], [b - 0.05, b]]) K.box(G, p, q, -0.8, 0, h, h + 0.97, ZAB);
    K.box(G, a + 0.1, b - 0.1, -0.92, -0.78, h + 0.75, h + 1.12, KVET);
  }
  // ===== vikýře v mansardě a komín u souseda
  for (const s of [1.8, 5.3]) K.vikyr(G, s, 0.3, Math.PI, 1.1, 1.3, E + 0.4, 1.7, ZED, MANS, { ram: STUK });
  K.box(G, 0.2, 1.0, 5.0, 6.2, E + 3.0, E + 6.0, '#c9c6bf', { top: '#4e4a45' });
}
