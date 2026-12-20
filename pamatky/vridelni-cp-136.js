// Dům Pasha (Vřídelní 136/55), secesní nájemní dům mezi žlutým domem čp. 135 (S) a růžovým domem čp. 137 (J). Světle šedá
// omítka s červenými štukovými ornamenty (rozety, oblouky mezi okny 3. patra), světlý dvoupodlažní parter s 5 obloukovými
// výklady v dřevěných rámech a mezaninem, 3 patra po 5 osách, balkony s bílým zábradlím (přes celou šíři nad parterem,
// uprostřed a po stranách ve 2. patře, uprostřed ve 3. patře), okna 3. patra obloukově zaklenutá. Nad hlavní římsou tři
// zvlněné štítové vikýře s červenými ornamenty a trojicí oken, za nimi tmavá mansarda a plochá plechová střecha (ortofoto).
// Model podle fotek z Commons (01, 02 čelně: výšky pater a osy, 03 od jihu podél řeky), ortofota a laseru DMP 1G
// (medián 22, p90 23,5 m). Cedule „na prodej“ a nápisy vynechány. Zadní (východní) strana je odhad.
// Rámec G: s podél ulice od S rohu (soused čp. 135) k J (čp. 137), t od uliční čáry dovnitř bloku (k V), h nad M.g.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const A0 = [1594.16, 1080.19], B0 = [1594.59, 1069.08];
  const O = w(...A0), G = K.svet.sub(O[0], O[1], Math.atan2(B0[1] - A0[1], B0[0] - A0[0]));
  const L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));

  const ZED = '#d9d9d4', STUK = '#eeeeea', CERV = '#a54a40', PARTER = '#d3d9dc', SOKL = '#8f9396', SKLO = '#3e4854';
  const DREVO = '#b58a50', ZAB = '#f2f2ee', MANS = '#565c63', PLECH = '#b9bcbd';
  const E = 20.0, HM = 23.0, TM = 2.8;

  // ===== hmota: zdi do hlavní římsy, za mansardou plochá plechová střecha
  K.hranol(G, P, K.dno, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: false });
  K.hranol(G, P.map(([s, t]) => [s, Math.max(t, TM)]), E, HM, '#8d9296', { vicko: PLECH, vickoBuf: 'R' });
  K.rimsa(G, P, E - 0.45, 0.45, 0.4, STUK);
  // tmavá mansarda nad průčelím (od římsy k ploché střeše)
  const awm = [1, G.P(0, 0, HM)[1], G.P(0, 0, E)[1], 0];
  K.quad('R', G, [-0.02, -0.3, E], [L + 0.02, -0.3, E], [L + 0.02, TM, HM], [-0.02, TM, HM], MANS, awm);
  for (const s of [-0.02, L + 0.02]) K.tri('X', G, [s, 0, E], [s, TM, E], [s, TM, HM], ZED);

  // zadní a volné boční stěny (odhad)
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || (Math.abs(e.A[1]) < 0.4 && Math.abs(e.B[1]) < 0.4)) continue;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[2.0, 3.8], [9.0, 10.8], [12.8, 15.0], [17.4, 19.2]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí (vnějšek vpravo = −t)
  const F0 = [0, 0], F1 = [L, 0], POZ = [1.2, 3.4, 5.6, 7.75, 9.85];
  // parter + mezanin: světlý, 5 obloukových výkladců v dřevěných rámech, vstup s dřevěnými dveřmi vpravo
  K.box(G, 0, L, -0.06, 0, 0.3, 7.6, PARTER);
  K.okna(G, F0, F1, { pozice: [1.1, 3.3, 5.5, 7.6], pocet: 4, sirka: 1.6, rady: [[0.5, 3.2]], sklo: SKLO, ram: DREVO, ramS: 0.12, parapet: false, sviti: 0.7, od: 0.1 });
  K.dvere(G, F0, F1, 9.75, 1.0, 2.7, { barva: DREVO, ram: STUK, ramS: 0.12, od: 0.1 });
  K.okna(G, F0, F1, { pozice: [1.1, 3.3, 5.5, 7.6, 9.75], pocet: 5, sirka: 1.6, rady: [[4.3, 6.3]], oblouk: 'seg', sklo: '#4a5560', ram: DREVO, ramS: 0.12, parapet: false, sviti: 0.4, od: 0.1 });
  // okna pater
  const okna = (rady, o = {}) => K.okna(G, F0, F1, { pozice: POZ, pocet: 5, sirka: 0.95, rady, sklo: SKLO, ram: STUK, ramS: 0.14, parapet: true, pricle: STUK, ...o });
  okna([[8.9, 10.8]]); okna([[12.6, 15.0]]); okna([[17.2, 19.1]], { oblouk: 'pul' });
  // červené oblouky mezi okny 3. patra, rozety nad nimi a oválky ve 2. patře
  for (let i = 0; i <= 5; i++) {
    const s = i === 0 ? 0.2 : i === 5 ? L - 0.2 : (POZ[i - 1] + POZ[i]) / 2;
    K.box(G, s - 0.15, s + 0.15, -0.08, 0, 16.6, 18.6, CERV);
    if (i > 0 && i < 5) K.box(G, s - 0.22, s + 0.22, -0.1, 0, 19.2, 19.6, CERV);
  }
  for (const s of [3.4, 7.75]) for (const h of [11.6, 15.6]) K.box(G, s - 1.0, s - 0.75, -0.06, 0, h - 0.2, h + 0.2, CERV);
  K.box(G, 0, L, -0.12, 0, 16.3, 16.5, STUK);
  // balkony s bílým zábradlím
  const balkon = (a, b, h, hl = 1.0) => {
    K.box(G, a, b, -hl, 0, h - 0.3, h, STUK, { top: K.sv(STUK, 0.95) });
    K.box(G, a, b, -hl + 0.02, -hl + 0.08, h + 0.95, h + 1.02, ZAB);
    for (const [p, q] of [[a, a + 0.05], [b - 0.05, b]]) K.box(G, p, q, -hl + 0.02, 0, h, h + 1.0, ZAB);
    for (let s = a + 0.3; s < b - 0.1; s += 0.3) K.box(G, s - 0.02, s + 0.02, -hl + 0.03, -hl + 0.07, h, h + 0.95, ZAB);
    K.box(G, a, b, -hl - 0.02, -hl + 0.02, h - 0.35, h - 0.25, '#3c5a86');           // modrá plachta pod balkonem
  };
  balkon(0.05, L - 0.05, 7.9, 0.9);
  balkon(2.4, 8.75, 11.6); balkon(0.55, 1.85, 11.6, 0.8); balkon(9.2, 10.5, 11.6, 0.8);
  balkon(2.4, 8.75, 16.2);

  // ===== tři zvlněné štítové vikýře s červenými ornamenty a trojicí oken
  for (const sc of [1.75, 5.55, 9.35]) {
    const W = 3.3, a = sc - W / 2;
    K.box(G, a + 0.05, a + W - 0.05, -0.1, 2.0, E, 22.6, ZED);
    const prof = [[0, E], [W, E], [W, 22.6], [W - 0.25, 23.4], [W - 0.7, 24.0], [W / 2, 24.6], [0.7, 24.0], [0.25, 23.4], [0, 22.6]];
    K.profil(G, [a, -0.1], [a + W, -0.1], prof, 0.3, STUK, { od: -0.25 });
    K.okna(G, [a, -0.4], [a + W, -0.4], { pozice: [W / 2 - 0.75, W / 2, W / 2 + 0.75], pocet: 3, sirka: 0.6, rady: [[20.5, 22.2]], sklo: SKLO, ram: null, parapet: false });
    K.profil(G, [a, -0.4], [a + W, -0.4], [[0.7, 22.75], [W - 0.7, 22.75], [W - 0.9, 23.6], [W / 2, 24.1], [0.9, 23.6]], 0.05, CERV, { od: 0.02 });
    for (const u of [0.15, W - 0.15]) K.box(G, a + u - 0.2, a + u + 0.2, -0.5, -0.1, E, 22.8, STUK);   // boční pilířky
  }
  // komíny a technika na ploché střeše (ortofoto)
  K.box(G, 3.0, 3.6, 6.0, 6.6, HM, HM + 1.3, '#c2c0ba', { top: '#4e4a45' });
  K.box(G, 7.2, 7.8, 9.0, 9.6, HM, HM + 1.3, '#c2c0ba', { top: '#4e4a45' });
  K.box(G, 4.0, 6.5, 11.0, 13.0, HM, HM + 0.9, '#9fa3a6', { top: '#8a8e91' });
}
