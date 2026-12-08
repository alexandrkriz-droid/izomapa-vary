// Dům Rubín (Vřídelní 83/11), novobarokní nájemní dům z r. 1897 (letopočet na vlysu), světle šedá omítka s bohatou štukovou
// výzdobou. Průčelí k řece o třech částech: levá a pravá se dvěma okny v patře a balkony s kovaným zábradlím ve všech patrech,
// uprostřed mírně vystouplý rizalit se dvěma okny a vysokým zvoncovitým štítem s trojúhelníkovým nástavcem a vížkou. Přízemí
// s obchody mezi pilíři a vlysem, 3 patra (okna v 1. a 3. patře půlkruhově zaklenutá), podkrovní patro s balkony a dvěma
// menšími štítovými vikýři, plechová mansarda, vzadu plochá střecha.
// Model podle fotek z Commons (02 čelně, 05 od řeky: poměr šířky 10,8 m k výškám pater), ortofota a laseru DMP 1G (střecha
// ~21–23 m). Markýzy a nápisy obchodů vynechány.
// Rámec G: s podél ulice od SZ rohu (soused OD Baťa čp. 82) k JV (dům Petr), t od uliční čáry dovnitř bloku, h nad M.g.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1428.85, 1288.13), G = K.svet.sub(O[0], O[1], Math.atan2(1279.84 - 1288.13, 1435.73 - 1428.85));

  const ZED = '#d5d6d3', STUK = '#e7e7e3', SOKL = '#a9a8a2', SKLO = '#3c4652', SKLO2 = '#2e3640', ZAB = '#2d2f32';
  const PLECH = '#7f878f', STRECHA = '#9a9c9b', DVERE = '#4a4440';
  const L = 10.78, E = 17.6, HA = 20.4, HM = 21.6, TM = 1.4;        // šířka průčelí, hlavní římsa, okap podkroví, mansarda

  const P = [[0.76, 22.1], [0, 0], [L, 0], [11.4, 21.55], [7.79, 21.68], [7.85, 22.69], [4.58, 22.86], [4.52, 21.9]];
  const tZ = (t) => 0.76 * t / 22.1, tS = (t) => L + 0.62 * t / 21.55;

  // ===== hmota
  K.hranol(G, P, K.dno, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: false });
  const PR = [[tZ(TM), TM], [tS(TM), TM], ...P.slice(3), P[0]];
  K.hranol(G, PR, E, HM, ZED, { vicko: STRECHA });
  K.rimsa(G, P, E - 0.45, 0.45, 0.35, STUK);
  K.rimsa(G, P, 4.6, 0.7, 0.25, STUK);

  // zadní a boční stěny: okna jen tam, kde nestojí soused
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || e.n[1] < -0.9) continue;
    const n = Math.max(1, Math.round(e.L / 2.4)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.9, rady: [[1.4, 3.4], [6.0, 8.0], [10.4, 12.4], [14.8, 16.8]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí
  const F0 = [0, 0], F1 = [L, 0];                                   // vnějšek vpravo = −t (k ulici)
  const SL = [0.15, 3.05], SC = [3.05, 6.5], SP = [6.5, 10.65];    // levá část, rizalit, pravá část
  const RV = 0.3;
  // parter: pilíře, výlohy, vstup do domu
  for (const s of [0.45, 3.4, 6.2, 10.35]) K.box(G, s - 0.3, s + 0.3, -0.25, 0, 0.5, 4.6, STUK);
  K.okna(G, F0, F1, { pozice: [1.9, 4.8, 7.6], pocet: 3, sirka: 2.3, rady: [[0.7, 3.7]], sklo: SKLO2, ram: '#bdb9ae', ramS: 0.08, parapet: false, sviti: 0.7 });
  K.dvere(G, F0, F1, 9.3, 1.1, 3.0, { barva: DVERE, ram: STUK, ramS: 0.15 });
  K.box(G, 0, L, -0.3, 0, 4.6, 5.3, STUK);                         // vlys nad parterem

  // rizalit
  K.box(G, SC[0], SC[1], -RV, 0, 5.3, E, ZED);
  K.box(G, SC[0] - 0.08, SC[1] + 0.08, -RV - 0.15, 0, E - 0.45, E, STUK);
  for (const s of [SC[0] + 0.12, SC[1] - 0.12]) K.box(G, s - 0.12, s + 0.12, -RV - 0.06, -RV, 5.3, E - 0.45, STUK);   // nárožní lizény

  // okna po patrech (u = s, protože průčelí začíná v s = 0)
  const okna = (poz, rady, oblouk, od = 0.04, sirka = 0.95) => K.okna(G, F0, F1, { pozice: poz, pocet: poz.length, sirka, rady, oblouk, sklo: SKLO, ram: STUK, ramS: 0.14, parapet: true, pricle: '#f2f2ee', od });
  const BOK = [1.1, 2.15, 7.95, 9.15], STR = [4.2, 5.35];
  okna(BOK, [[6.1, 7.9]], 'pul'); okna(BOK, [[10.5, 12.7]], 0); okna(BOK, [[14.8, 16.6]], 'pul');
  okna(STR, [[6.1, 7.9]], 'pul', RV + 0.04); okna(STR, [[10.5, 12.7]], 0, RV + 0.04); okna(STR, [[14.8, 16.6]], 'pul', RV + 0.04);
  // štukové suprafenestry nad okny 2. patra a kartuše nad okny rizalitu
  for (const [a, b] of [SL, SP]) K.box(G, a + 0.4, b - 0.4, -0.18, 0, 13.0, 13.4, STUK);
  K.box(G, SC[0] + 0.5, SC[1] - 0.5, -RV - 0.18, -RV, 13.0, 13.5, STUK);
  K.box(G, 4.45, 5.1, -RV - 0.2, -RV, 8.7, 9.6, STUK);

  // balkony s kovaným zábradlím (levá a pravá část, 1.–3. patro a podkroví)
  const balkon = ([a, b], h) => {
    K.box(G, a, b, -0.95, 0, h - 0.22, h, STUK, { top: K.sv(STUK, 0.95) });
    K.box(G, a, b, -0.93, -0.88, h + 0.92, h + 1.0, ZAB);
    for (const [p, q] of [[a, a + 0.05], [b - 0.05, b]]) K.box(G, p, q, -0.93, 0, h, h + 1.0, ZAB);
    for (let s = a + 0.25; s < b - 0.1; s += 0.25) K.box(G, s - 0.015, s + 0.015, -0.92, -0.89, h, h + 0.92, ZAB);
    K.box(G, a + 0.05, b - 0.05, -0.92, -0.89, h + 0.05, h + 0.12, ZAB);
  };
  for (const h of [5.3, 9.6, 13.9, E]) { balkon(SL, h); balkon(SP, h); }

  // ===== podkroví: stěna s okny, mansarda, štíty
  K.box(G, 0, L, 0, TM, E, HA, ZED);
  okna([1.1, 2.15, 4.2, 5.35, 7.95, 9.15], [[18.4, 20.0]], 'pul', 0.04, 0.85);
  const awm = [1, G.P(0, 0, HM)[1], G.P(0, 0, HA)[1], 0];
  K.quad('R', G, [-0.05, -0.25, HA], [L + 0.05, -0.25, HA], [tS(TM), TM, HM], [tZ(TM), TM, HM], PLECH, awm);
  K.box(G, 0, L, -0.3, 0, HA - 0.25, HA, STUK);                    // okapní římsa podkroví
  K.tri('X', G, [L, 0, HA], [tS(TM), TM, HM], [tS(TM), TM, HA], ZED);

  // vikýřové štíty nad levou a pravou částí (segmentově zaklenuté, s obloučkem)
  const vikStit = ([a, b]) => {
    const u0 = a + 0.45, u1 = b - 0.45, W = u1 - u0, p = [[0, HA - 0.3]];
    for (let i = 0; i <= 8; i++) { const k = i / 8; p.push([W * k, HA + 0.9 + Math.sin(Math.PI * k) * 0.55]); }
    p.push([W, HA - 0.3]);
    K.profil(G, [u0, 0], [u1, 0], p, 0.35, ZED, { od: -0.35 });
    K.lem(G, [u0, 0], [u1, 0], p.slice(1, -1), STUK, 0.15, 0.3, -0.1);
    K.box(G, u0 + W / 2 - 0.35, u0 + W / 2 + 0.35, -0.06, 0, HA + 0.2, HA + 0.8, '#5f6872');   // oválné okénko
  };
  vikStit(SL); vikStit(SP);
  // zvoncovitý štít rizalitu s trojúhelníkovým nástavcem a vížkou
  {
    const W = SC[1] - SC[0], A = [SC[0], -RV], B = [SC[1], -RV];
    const prof = [[0, E], [W, E], [W, 20.6], [W - 0.2, 21.4], [W - 0.65, 22.2], [W - 0.85, 22.9], [0.85, 22.9], [0.65, 22.2], [0.2, 21.4], [0, 20.6]];
    K.profil(G, A, B, prof, 0.6, ZED, { od: -0.6 });
    K.lem(G, A, B, prof.slice(2), STUK, 0.15, 0.3, -0.1);
    K.okna(G, A, B, { pozice: [1.15, 2.3], pocet: 2, sirka: 0.75, rady: [[18.5, 20.1]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.12, parapet: false, pricle: '#f2f2ee' });
    K.okna(G, A, B, { pozice: [1.25, 2.2], pocet: 2, sirka: 0.55, rady: [[21.0, 21.9]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false });
    const tri = [[0.65, 22.9], [W - 0.65, 22.9], [W / 2, 24.2]];
    K.profil(G, A, B, tri, 0.5, STUK, { od: -0.45 });
    K.box(G, SC[0] + W / 2 - 0.25, SC[0] + W / 2 + 0.25, -RV + 0.1, 0.5 - RV + 0.1, 24.0, 24.6, STUK);
    K.koule(G, SC[0] + W / 2, 0.3 - RV + 0.1, 24.6, 0.18, STUK);
    K.box(G, SC[0] + 0.2, SC[1] - 0.2, RV * 0 + 0.3, TM + 0.5, E, 22.6, ZED, { top: PLECH });   // hmota za štítem
  }
  // komíny
  K.box(G, 7.0, 7.6, 3.0, 3.6, HM, HM + 1.6, '#b7b4ad', { top: '#4e4a45' });
  K.box(G, 2.0, 2.6, 12.0, 12.6, HM, HM + 1.3, '#b7b4ad', { top: '#4e4a45' });
}
