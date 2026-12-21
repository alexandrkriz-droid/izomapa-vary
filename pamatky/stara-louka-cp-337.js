// Stará louka 337, krémový řadový dům (podle Commons nejspíš Bílá holubice) mezi krémovým domem 336 (JZ) a domem
// Petr Veliký 338 (SV). Narůžověle krémové průčelí o 4 osách k řece s jemnou pásovanou omítkou: parter s tmavě červeným
// a hnědým obchodním portálem, 1. patro s kovanými zábradlíčky, ve 2. patře okna s bohatými segmentovými nadokenními
// římsami a uprostřed balkon s kovaným zábradlím na konzolách, ve 3. patře maskarony, konzolová korunní římsa ~17 m;
// tmavá břidlicová střecha se čtyřmi vikýři k ulici, hřeben ~20,7 m, vzadu nižší okap do svahu.
// Podle fotek z Commons (03 obě krémové domy čelně, 01–02 v řadě), ortofota (šedá střecha) a laseru DMP 1G
// (chodník ~380,6 m n. m., hřeben ~401,3, zadní okap ~397). Nápisy vynechány.
// Rámec G: s podél ulice od JZ rohu (dům 336) k SV, t dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1294.7, 766.2), ANG = Math.atan2(771.9 - 766.2, 1301.4 - 1294.7);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 2, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 2);
  const zs = Math.min(0, Math.min(ul(1), ul(8)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 8.8, D = 15.0;

  const ZED = '#ead6c8', BILA = '#f4eee4', SOKL = '#9d968b', SKLO = '#3c4550', SKLO2 = '#2e353d';
  const PORTAL = '#7a3a34', HNEDA = '#5a3d2e', BRIDL = '#4a5058', PLOCHA = '#6d6a66', KOV = '#3a3a3a';
  const E = 17.0;
  const orez = (Q, d, vpred) => {
    const inn = (p) => (vpred ? p[1] <= d : p[1] >= d), out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length];
      if (inn(a)) out.push(a);
      if (inn(a) !== inn(b)) { const k = (d - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * k, d]); }
    }
    return out;
  };
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3), PF = orez(P, D, true), PZ = orez(P, D, false);

  if (PZ.length >= 3) K.hranol(G, PZ, DNO, 15.6, '#ddcbbd', { vicko: PLOCHA });     // malý zadní přístavek
  K.hranol(G, PF, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, PF, 0.3, E, ZED, { vicko: false });
  const A = [0, 0], B = [L, 0], OSY = [1.3, 3.35, 5.45, 7.5];
  const pas = (h, v, k, col = BILA, u0 = 0.05, u1 = L - 0.05) => K.box(G, u0, u1, -k, 0, h, h + v, col);
  // parter
  K.box(G, 0.1, 4.6, -0.2, 0, 0.3, 3.9, PORTAL);
  K.box(G, 4.7, L - 0.1, -0.2, 0, 0.3, 3.9, HNEDA);
  K.okna(G, A, B, { pozice: [2.3, 6.6], pocet: 2, sirka: 3.0, rady: [[0.5, 3.0]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.85, od: 0.22 });
  pas(3.9, 0.5, 0.25, '#ece6da');
  // patra
  K.pasy(G, A, B, 4.4, 16.0, 0.55, K.sv(ZED, 0.95));
  const RADY = [[5.1, 7.1], [8.8, 10.7], [12.6, 14.5]];
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 0.95, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.18, parapet: true, pricle: '#f6f3ea' });
  for (const u of OSY) {
    K.box(G, u - 0.55, u + 0.55, -0.1, -0.06, 5.1, 5.6, K.mix(KOV, ZED, 0.55));                                  // zábradlíčka 1. patra
    const p = [[0, 11.0], [1.7, 11.0], [1.7, 11.3]];
    for (let i = 1; i < 8; i++) { const k = 1 - i / 8; p.push([1.7 * k, 11.3 + Math.sin(Math.PI * k) * 0.45]); }
    p.push([0, 11.3]);
    K.profil(G, [u - 0.85, 0], [u + 0.85, 0], p, 0.18, BILA, { od: 0 });                                          // nadokenní římsy 2. patra
    K.box(G, u - 0.2, u + 0.2, -0.12, 0, 14.75, 15.3, BILA);                                                      // maskarony
  }
  K.box(G, 2.2, 6.6, -0.8, 0, 8.4, 8.6, BILA);                                                                    // balkon 2. patra
  for (const s of [2.5, 4.4, 6.3]) K.box(G, s - 0.12, s + 0.12, -0.7, 0, 7.9, 8.4, BILA);
  for (let s = 2.3; s < 6.55; s += 0.22) K.box(G, s - 0.025, s + 0.025, -0.78, -0.74, 8.6, 9.4, KOV);
  K.box(G, 2.25, 6.55, -0.8, -0.72, 9.4, 9.5, KOV);
  pas(7.8, 0.25, 0.12); pas(12.0, 0.2, 0.1);
  for (let u = 0.35; u < L - 0.2; u += 0.62) K.box(G, u - 0.12, u + 0.12, -0.45, 0, 15.8, 16.4, BILA);           // konzoly
  pas(16.4, 0.6, 0.55, BILA, 0, L);
  // zadní strana do svahu
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.n[1] < 0.7) continue;
    K.okna(G, e.A, e.B, { pocet: 2, sirka: 0.9, rady: RADY, sklo: SKLO, ram: null, parapet: false, okraj: 1.0 });
  }
  // břidlicová střecha: strmý líc s vikýři k ulici, hřeben ~6 m za průčelím, pozvolný sklon dozadu
  const HR = 20.7, TR = 6.0;
  const S0 = -0.15, S1 = L + 0.15;
  K.quad('R', G, [S0, -0.3, E], [S1, -0.3, E], [S1, TR, HR], [S0, TR, HR], BRIDL, [1, G.P(0, 0, HR)[1], G.P(0, 0, E)[1], 0]);
  K.quad('R', G, [S1, D - 0.1, E - 0.6], [S0, D - 0.1, E - 0.6], [S0, TR, HR], [S1, TR, HR], BRIDL, [1, G.P(0, 0, HR)[1], G.P(0, 0, E)[1], 0]);
  for (const s of [0.05, L - 0.05]) K.tri('X', G, [s, 0, E], [s, D - 0.1, E - 0.6], [s, TR, HR - 0.1], ZED);
  for (const s of OSY) K.vikyr(G, s, 0.75, Math.PI, 1.3, 1.6, E + 0.6, 1.6, '#3f454c', BRIDL, { ram: BILA });
  K.box(G, 6.2, 6.9, 8.0, 8.7, 18.5, 21.4, '#d8cdb4', { top: '#4e4a45' });   // komín
}
