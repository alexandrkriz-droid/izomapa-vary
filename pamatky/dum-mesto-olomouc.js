// Dům Město Olomouc, Husovo náměstí 297/6 – pozdně barokní hrázděný dům z 1. pol. 18. stol., samostatně ve svahu nad Novou loukou.
// Stojí na skalní terase s mohutnými kamennými opěrnými zdmi (fotky 02, 03), asi 8,5 m nad ulicí; terén mapy je tu vyhlazený
// skoro na úroveň ulice, proto model stojí na kamenném podstavci (terén z laseru DMP 1G 389,8 m n. m. proti ~381,2 u Nové louky).
// Hlavní dům: přízemí a patro s (iluzivním) hrázděním – tmavé trámy na bílé omítce, v přízemí půlkruhové okno s mříží a vstup,
// sedlová střecha z hnědých tašek s hřebenem rovnoběžně s jižním průčelím a vikýřky. Na východ nižší křídlo s přistavěným patrem
// a dřevěným balkonem pod přesahem střechy (foto 05). Podle fotek z Commons (01, 04 jižní průčelí, 05 křídlo), ortofota a laseru
// (medián 11,1, p90 13,2 m nad terénem). Rámec K.F: +s = k ZSZ, −s = křídlo (VJV), +t = jih (k Mariánskolázeňské), −t = sever.
export default function (M, K) {
  const F = K.F;
  const BILA = '#ece8de', TRAM = '#4a3a2e', KAMEN = '#9a9283', KAMEN2 = '#857d70', TASKY = '#8a4a36', SKLO = '#36414b';
  const DREVO = '#8a6446', DVERE = '#5a3a26';
  const Zt = 7.8;                                  // skalní terasa nad terénem mapy (laser)
  const z = (h) => Zt + h;
  const EH = z(7.3), RH = z(13.3), EK = z(6.4);   // okap a hřeben hlavního domu, okap křídla

  // ===== kamenný podstavec (opěrné zdi terasy) a terasa před jižním průčelím
  const P = K.pudorys(0, F);
  K.hranol(F, P, K.dno, Zt, KAMEN, { vicko: false });
  for (const e of K.hrany(F, P)) if (e.L > 1) K.pasy(F, e.A, e.B, K.dno, Zt, 0.7, KAMEN2);
  K.rimsa(F, P, Zt - 0.25, 0.25, 0.15, '#a39b8c');
  K.box(F, -0.35, 9.0, 6.16, 7.6, K.dno, Zt + 0.05, KAMEN, { top: '#a39b8c' });
  K.box(F, -8.2, -0.35, 3.4, 4.8, K.dno, Zt + 0.05, KAMEN, { top: '#a39b8c' });
  for (const [a, b] of [[[9.0, 7.6], [-0.35, 7.6]], [[-0.35, 4.8], [-8.2, 4.8]]]) K.pasy(F, a, b, K.dno, Zt, 0.7, KAMEN2, { od: 0.02 });
  for (const [a, b] of [[[9.0, 7.55], [-0.35, 7.55]], [[-0.35, 4.75], [-8.2, 4.75]]]) K.balustrada(F, a, b, Zt, 1.0, '#3b3836', { krok: 0.5, sokl: false });

  // ===== hlavní dům (s −0,4..9, t −6..6,2)
  const H = [[-0.42, -6.1], [9.0, -6.02], [9.0, 6.16], [-0.35, 6.16]];
  K.hranol(F, H, Zt, EH, BILA, { vicko: false });
  // hrázdění: vodorovné trámy (práh, paždí, vazný trám) a sloupky / vzpěry na zdi A -> B
  const hrazdeni = (A, B, h0, h1, krok, vzpery) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ang = Math.atan2(B[1] - A[1], B[0] - A[0]), G = F.sub(A[0], A[1], ang);
    for (const h of [h0, (h0 + h1) / 2 - 0.4, h1 - 0.2]) K.box(G, 0, L, -0.06, 0.02, h, h + 0.2, TRAM);
    for (let u = 0.1; u <= L; u += L / Math.round(L / krok)) K.box(G, u - 0.1, u + 0.1, -0.06, 0.02, h0, h1, TRAM);
    for (const u of vzpery) K.tram(G, [u, -0.04, h0 + 0.2], [u + 1.3, -0.04, (h0 + h1) / 2 - 0.4], 0.18, 0.06, TRAM);
  };
  const JA = [9.0, 6.16], JB = [-0.35, 6.16];      // jižní průčelí (vnějšek +t)
  hrazdeni(JA, JB, z(3.5), EH, 1.55, [0.25, 7.6]);
  hrazdeni(JA, JB, z(0.05), z(3.5), 1.55, [0.25]);
  K.okna(F, JA, JB, { pozice: [1.4, 4.6, 7.8], pocet: 3, sirka: 0.95, rady: [[z(4.5), z(5.9)]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: true });
  K.okna(F, JA, JB, { pozice: [7.7], pocet: 1, sirka: 1.7, rady: [[z(0.6), z(2.1)]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.15, parapet: false, pricle: '#2f2c2a' });
  K.okna(F, JA, JB, { pozice: [2.6], pocet: 1, sirka: 0.9, rady: [[z(0.9), z(2.4)]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: true });
  K.dvere(F, JA, JB, 5.0, 1.15, z(2.3), { h0: Zt, barva: DVERE, ram: BILA, ramS: 0.12 });
  // západní štít, severní a východní strana (střídmě)
  const ZA = [9.0, -6.02], ZB = [9.0, 6.16];
  hrazdeni(ZA, ZB, z(3.5), EH, 1.55, [0.3, 10.5]);
  K.okna(F, ZA, ZB, { pozice: [3.0, 9.0], pocet: 2, sirka: 0.9, rady: [[z(4.5), z(5.8)], [z(1.0), z(2.3)]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: true });
  K.okna(F, [-0.42, -6.1], [9.0, -6.02], { rozestup: 2.6, sirka: 0.9, rady: [[z(1.0), z(2.3)], [z(4.5), z(5.8)]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  // střecha: sedlová, hřeben podél s, štíty na koncích, vikýřky na jižní ploše
  K.sedlo(F, -0.4, 9.0, -6.06, 6.16, EH, RH - EH, TASKY, { osa: 's', presah: 0.45, stit: BILA });
  for (const [a, b] of [[[9.0, -6.06], [9.0, 6.16]], [[-0.4, 6.16], [-0.4, -6.06]]]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]), G = F.sub(a[0], a[1], ang);
    K.tram(G, [0.3, -0.05, EH], [L / 2, -0.05, RH - 0.5], 0.2, 0.06, TRAM); K.tram(G, [L - 0.3, -0.05, EH], [L / 2, -0.05, RH - 0.5], 0.2, 0.06, TRAM);
    K.box(G, L / 2 - 0.1, L / 2 + 0.1, -0.06, 0.02, EH, RH - 0.5, TRAM);
  }
  for (const s of [2.2, 6.6]) K.vikyr(F, s, 4.6, 0, 1.3, 1.6, z(8.4), 1.6, BILA, TASKY);
  K.box(F, 4.2, 4.8, -1.5, -0.9, z(10.5), RH + 0.9, '#9a6a55', { top: '#3d3936' });

  // ===== východní křídlo s patrem a dřevěným balkonem (s −8,2..−0,4, t −2,3..3,4)
  const W = [[-0.4, -2.3], [-0.4, 3.35], [-8.2, 3.5], [-8.95, 0.82], [-8.99, -2.34]];
  K.hranol(F, W, Zt, EK, BILA, { vicko: false });
  const BA = [-0.4, 3.35], BB = [-8.2, 3.5];
  K.okna(F, BA, BB, { pozice: [1.6, 5.2, 6.6], pocet: 3, sirka: 1.0, rady: [[z(0.9), z(2.3)]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, pricle: '#2f2c2a' });
  K.dvere(F, BA, BB, 3.5, 1.1, z(2.3), { h0: Zt, barva: DVERE, ram: BILA, ramS: 0.12 });
  K.okna(F, BA, BB, { pozice: [2.0, 4.0, 6.0], pocet: 3, sirka: 1.0, rady: [[z(3.9), z(5.4)]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  K.okna(F, [-8.2, 3.5], [-8.99, -2.34], { pozice: [2.0, 4.2], pocet: 2, sirka: 0.9, rady: [[z(1.0), z(2.3)], [z(3.9), z(5.2)]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  // balkon: deska na trámcích, dřevěné zábradlí, sloupky nesoucí přesah střechy
  K.box(F, -8.1, -0.5, 3.45, 4.75, z(3.0), z(3.2), BILA);
  for (const s of [-7.5, -5.5, -3.5, -1.5]) K.box(F, s - 0.1, s + 0.1, 3.45, 4.75, z(2.8), z(3.0), TRAM);
  K.box(F, -8.1, -0.5, 4.62, 4.72, z(3.2), z(4.25), DREVO);
  for (const s of [-8.0, -5.4, -2.9, -0.6]) K.box(F, s - 0.08, s + 0.08, 4.55, 4.71, z(3.2), EK, DREVO);
  K.sedlo(F, -9.0, -0.4, -2.34, 4.9, EK, 2.0, TASKY, { osa: 's', presah: 0.2, stit: BILA });
}
