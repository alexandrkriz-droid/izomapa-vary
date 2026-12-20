// Dům Vřídelní 137, nejjižnější dům bloku vedle domu Pasha čp. 136 (S); na jih je volná parcela, takže jižní bok je z mapy
// vidět. Lososově růžová omítka s bílými šambránami a štukovými pásy, parter s velkými výlohami obchodů, 3 patra po 7 osách
// (2. a 1. patro okna s nadokenními římsami, 3. patro okna s půlkruhovými záklenky a štukovými výplněmi mezi nimi), hlavní
// římsa s konzolami, červená mansarda s řadou růžových vikýřů s bílými štítky.
// Model podle fotek z Commons (01 průčelí šikmo z protějšího nábřeží, 04 průčelí od severu s kostelem sv. Máří Magdalény),
// ortofota (červená střecha, vikýře v řadě při ulici, zadní křídlo) a laseru DMP 1G (medián 20,4, p90 22,2 m).
// Jižní bok není na žádné fotce: odhad ve stylu průčelí (stejné římsy a patra, okna bez výzdoby, vikýře v mansardě).
// Rámec G: s podél ulice od S rohu (Pasha) k J, t od uliční čáry dovnitř bloku (k V), h nad M.g.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const A0 = [1594.59, 1069.08], B0 = [1594.07, 1055.07];
  const O = w(...A0), G = K.svet.sub(O[0], O[1], Math.atan2(B0[1] - A0[1], B0[0] - A0[0]));
  const L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));

  const ZED = '#dea594', ZED2 = '#d39484', STUK = '#f2ebe2', SOKL = '#958a82', SKLO = '#3e4854', SKLO2 = '#2e3640';
  const MANS = '#8f3f2d', E = 18.0, D = 15.8;

  // ===== hmota
  K.hranol(G, P, K.dno, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: '#7d4a3c', vickoBuf: 'R' });
  K.rimsa(G, P, E - 0.5, 0.5, 0.45, STUK);
  K.rimsa(G, P, 4.9, 0.35, 0.15, STUK);
  // mansarda nad hlavní hmotou, zadní křídlo (s 8,9–13,5, t 15,8–21,2) s nízkou sedlovou střechou
  K.mansarda(G, 0, L, 0, D, E, 2.8, 1.3, 0.9, MANS, { presah: 0.2 });
  K.sedlo(G, 9.0, 13.5, D, 21.1, E, 1.6, MANS, { osa: 's', presah: 0.2, valba: [0, true] });

  // ===== fasády: průčelí (t = 0) a jižní bok (s ≈ 14); ostatní volné stěny jednoduše
  const okna = (A, B, poz, rady, o = {}) => K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka: 1.0, rady, sklo: SKLO, ram: STUK, ramS: 0.13, parapet: true, pricle: STUK, ...o });
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5) continue;
    const front = Math.abs(e.A[1]) < 0.3 && Math.abs(e.B[1]) < 0.3;
    const jih = !front && e.n[0] > 0.9 && e.L > 15;
    const n = front ? 7 : Math.max(1, Math.round(e.L / (jih ? 2.4 : 2.8)));
    const poz = Array.from({ length: n }, (_, i) => front ? 1.3 + i * (e.L - 2.6) / 6 : e.L * (i + 0.5) / n);
    if (!front && !jih) { K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.6, 3.6], [6.0, 8.0], [9.8, 11.8], [13.6, 15.8]], sklo: SKLO, ram: null, parapet: false }); continue; }
    // parter: výlohy (průčelí), na boku menší okna
    if (front) {
      K.box(G, 0, L, -0.05, 0, 0.3, 4.9, ZED2);
      K.okna(G, e.A, e.B, { pozice: [1.8, 4.6, 9.4, 12.2], pocet: 4, sirka: 2.2, rady: [[0.4, 3.9]], sklo: SKLO2, ram: '#5d4b45', ramS: 0.08, parapet: false, sviti: 0.8, od: 0.09 });
      K.dvere(G, e.A, e.B, 7.0, 1.3, 3.0, { barva: '#3f3a38', ram: STUK, ramS: 0.15, od: 0.09 });
    } else okna(e.A, e.B, poz, [[1.6, 3.6]], { ram: null, pricle: false, parapet: false });
    okna(e.A, e.B, poz, [[6.0, 8.0]]);
    okna(e.A, e.B, poz, [[9.8, 11.8]]);
    okna(e.A, e.B, poz, [[13.6, 15.6]], { oblouk: 'pul' });
    // nadokenní římsy 1. a 2. patra, pásy, konzoly pod hlavní římsou
    const ang = Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]), H = G.sub(e.A[0], e.A[1], ang);
    for (const u of poz) for (const h of [8.25, 12.05]) K.box(H, u - 0.7, u + 0.7, -0.22, 0, h, h + 0.22, STUK);
    for (let i = 0; i + 1 < poz.length; i++) K.box(H, (poz[i] + poz[i + 1]) / 2 - 0.35, (poz[i] + poz[i + 1]) / 2 + 0.35, -0.06, 0, 13.9, 15.5, STUK);
    K.box(H, 0, e.L, -0.12, 0, 9.1, 9.3, STUK);
    K.box(H, 0, e.L, -0.12, 0, 12.9, 13.1, STUK);
    for (let u = 0.5; u < e.L - 0.2; u += 0.95) K.box(H, u - 0.09, u + 0.09, -0.35, 0, E - 1.0, E - 0.5, STUK);
  }

  // ===== vikýře v mansardě: 7 nad osami průčelí, 6 na jižní ploše
  const VZ = ZED, VS = MANS;
  for (let i = 0; i < 7; i++) K.vikyr(G, 1.3 + i * (L - 2.6) / 6, 0.3, Math.PI, 1.1, 1.3, E + 0.3, 1.6, VZ, VS, { ram: STUK });
  for (let i = 0; i < 6; i++) K.vikyr(G, L - 0.3, 1.8 + i * 2.4, -Math.PI / 2, 1.1, 1.3, E + 0.3, 1.6, VZ, VS, { ram: STUK });
  // komíny
  K.box(G, 4.0, 4.6, 7.0, 7.6, E + 2.5, E + 4.6, '#c9b3a8', { top: '#4e4a45' });
  K.box(G, 9.5, 10.1, 9.5, 10.1, E + 2.5, E + 4.6, '#c9b3a8', { top: '#4e4a45' });
}
