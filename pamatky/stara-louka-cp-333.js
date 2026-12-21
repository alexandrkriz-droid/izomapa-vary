// Stará louka 333, dům Zlatý pelikán, úzký řadový dům mezi domem 332 (JZ) a Maltézským křížem 334 (SV).
// Teple béžové (kávově šedé) neorenesanční průčelí o 4 osách k řece: parter s tmavými dřevěnými portály obchodů a obloukovým
// vstupem, 1. patro v pásované omítce s nadokenními frontony a balkonem s litinovým zábradlím na konzolách, 2. patro s bohatými
// nadokenními římsami, 3. patro s maskami, mohutná konzolová korunní římsa ~17 m. Nad ní tři kamenné nástavce (edikuly):
// dva boční s obloukovým oknem a malou kupolkou, střední širší se dvěma okny a lucernou se špicí; za nimi tmavá střecha.
// Podle fotek z Commons (01 čelně, 02 z nároží vedle Maltézského kříže), ortofota (šedá střecha) a laseru DMP 1G
// (chodník ~380,6 m n. m., nástavce ~400,5, hřeben ~400). Nápisy vynechány.
// Rámec G: s podél ulice od JZ rohu (dům 332) k SV, t dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1262.8, 736.7), ANG = Math.atan2(742.9 - 736.7, 1270.1 - 1262.8);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 2, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 2);
  const zs = Math.min(0, Math.min(ul(1), ul(8)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 9.6, D = 13.0;

  const ZED = '#d8ccb0', KAM = '#bea983', KAM2 = '#cbb993', SOKL = '#9a9180', SKLO = '#3c4550', SKLO2 = '#2e353d';
  const DREVO = '#4a2a20', KOV = '#2c2b2a', STRECHA = '#4c535c', PLOCHA = '#6d6a66';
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

  // zadní nízký přístavek
  K.hranol(G, PZ, DNO, 15.8, '#cfc4a9', { vicko: PLOCHA });
  for (const [Q, rady] of [[PZ, [[11.4, 13.0], [13.8, 15.2]]], [PF, [[16.0, 16.6]]]]) for (const e of K.hrany(G, Q)) {
    if (e.L < 2.5 || e.n[1] < 0.7) continue;
    K.okna(G, e.A, e.B, { pocet: 2, sirka: 0.9, rady, sklo: SKLO, ram: null, parapet: false, okraj: 1.0 });
  }
  // hlavní dům
  K.hranol(G, PF, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, PF, 0.3, E, ZED, { vicko: PLOCHA });
  const A = [0, 0], B = [L, 0], OSY = [1.7, 3.8, 5.8, 7.9];
  const pas = (h, v, k, col = KAM2, u0 = 0.05, u1 = L - 0.05) => K.box(G, u0, u1, -k, 0, h, h + v, col);
  // parter: dva dřevěné portály, obloukový vstup
  K.box(G, 0.1, 5.2, -0.25, 0, 0.3, 3.7, DREVO);
  K.box(G, 6.75, 9.5, -0.25, 0, 0.3, 3.7, DREVO);
  K.okna(G, A, B, { pozice: [1.5, 3.9, 8.1], pocet: 3, sirka: 1.9, rady: [[0.5, 2.4]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.85, od: 0.27 });
  K.dvere(G, A, B, 6.0, 1.3, 2.9, { barva: '#3e261c', ram: KAM, ramS: 0.25, oblouk: 'pul' });
  for (const [a, b] of [[0.2, 5.1], [6.85, 9.4]]) K.quad('X', G, [a, -0.3, 2.9], [b, -0.3, 2.9], [b, -1.3, 2.5], [a, -1.3, 2.5], '#e6e2d8');   // světlé markýzy
  // 1. patro: pásovaná omítka, frontony, balkon
  K.pasy(G, A, B, 3.9, 7.9, 0.5, K.sv(ZED, 0.9));
  pas(3.8, 0.4, 0.15);
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.05, rady: [[5.2, 7.2]], sklo: SKLO, ram: KAM, ramS: 0.2, parapet: false, pricle: '#5a3a2e' });
  for (const u of OSY) K.profil(G, [u - 0.7, 0], [u + 0.7, 0], [[0, 7.5], [1.4, 7.5], [0.7, 8.0]], 0.18, KAM, { od: 0 });
  K.box(G, 2.2, 7.4, -0.9, 0, 4.55, 4.8, KAM);
  for (const s of [2.4, 4.8, 7.2]) K.box(G, s - 0.12, s + 0.12, -0.8, 0, 4.0, 4.55, KAM);
  K.box(G, 2.25, 7.35, -0.85, -0.8, 4.8, 5.65, K.mix(KOV, ZED, 0.5));
  K.box(G, 2.25, 7.35, -0.88, -0.8, 5.65, 5.75, KOV);
  pas(7.9, 0.45, 0.25);
  // 2. patro: okna s bohatou nadokenní římsou
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.05, rady: [[9.1, 11.0]], sklo: SKLO, ram: KAM, ramS: 0.2, parapet: true, pricle: '#5a3a2e' });
  for (const u of OSY) { K.box(G, u - 1.0, u + 1.0, -0.3, 0, 11.75, 12.0, KAM); K.box(G, u - 0.35, u + 0.35, -0.12, 0, 11.1, 11.75, KAM2); }
  // 3. patro s maskami
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.0, rady: [[12.9, 14.6]], sklo: SKLO, ram: KAM, ramS: 0.2, parapet: true, pricle: '#5a3a2e' });
  for (const u of OSY) K.box(G, u - 0.15, u + 0.15, -0.15, 0, 14.9, 15.5, KAM);
  // mohutná konzolová římsa s tmavou oplechovanou hranou
  pas(15.6, 0.25, 0.1);
  for (let u = 0.3; u < L - 0.2; u += 0.45) K.box(G, u - 0.1, u + 0.1, -0.6, 0, 15.9, 16.4, KAM);
  pas(16.4, 0.35, 0.75, KAM2, 0, L);
  pas(16.75, 0.25, 0.85, '#3a3a38', 0, L);

  // střecha za nástavci
  K.sedlo(G, 0.05, L - 0.05, 0.6, D - 0.1, E, 2.7, STRECHA, { presah: 0.1, stit: ZED });
  // tři kamenné nástavce
  const edikula = (s, wd, h1) => {
    K.box(G, s - wd / 2, s + wd / 2, -0.1, 1.6, E, h1, KAM2);
    K.okna(G, [s - wd / 2, -0.1], [s + wd / 2, -0.1], { pocet: wd > 2.5 ? 2 : 1, okraj: 0.7, sirka: 0.6, rady: [[E + 0.15, h1 - 0.75]], oblouk: 'pul', sklo: '#4a3a30', ram: KAM, ramS: 0.1, parapet: false, sviti: 0 });
    K.box(G, s - wd / 2 - 0.15, s + wd / 2 + 0.15, -0.3, 1.75, h1 - 0.3, h1, KAM);
  };
  edikula(1.7, 1.6, 18.8); edikula(7.9, 1.6, 18.8); edikula(4.8, 2.8, 19.1);
  for (const s of [1.7, 7.9]) K.kupole(G, s, 0.75, 0.55, 18.8, 0.45, KAM2, { n: 8, m: 3 });
  K.box(G, 4.1, 5.5, 0.1, 1.4, 19.1, 20.0, KAM2);                    // lucerna
  K.profil(G, [4.0, 0.1], [5.6, 0.1], [[0, 20.0], [1.6, 20.0], [0.8, 20.5]], 0.15, KAM, { od: 0 });
  K.sedlo(G, 4.0, 5.6, 0.0, 1.5, 20.0, 0.5, KAM2, { osa: 't', presah: 0.05, stit: false });
  K.jehlan(G, 4.8, 0.75, 0.15, 0, 20.5, 21.6, 6, KOV, { buf: 'X' });
  K.box(G, 6.6, 7.3, 7.0, 7.7, 18.5, 20.6, '#d0c6ae', { top: '#4e4a45' });   // komín
}
