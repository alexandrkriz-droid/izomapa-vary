// Rezidence Moser (Chebská 398), Karlovy Vary – lomený 7podlažní bytový dům u Ohře s nízkým přízemním pavilonem.
// Podle vlastních fotek Alexe (moser-16 letecky od JZ, moser-17 od západu přes pavilon) a ortofota. Laser DMP 1G je starší
// než stavba (0 bodů budovy), výšku beru z fotek: přízemí ~3,3 m + 6 pater po ~2,95 m, atika ~21,4 m (pavilon ~4,2 m).
// Rámec F = rám z json: +s ≈ ZSZ (podél pavilonu a severního křídla A), +t ≈ JJZ (k parkovišti a k divákovi mapy).
// Křídlo A (s −2..29, t −24..−7): na jižní straně průběžné balkony se skleněným zábradlím, západní čelo nahoře žluté.
// Křídlo B (od lomu k JV): na JZ fasádě sloupce balkonů ve žlutých zapuštěných polích a žlutý pás schodiště, jižní čelo
// se žlutým svislým pásem. Pavilon: západní žlutá část a bílá část se zaobleným koncem. Nápisy a loga vynechány.
export default function (M, K) {
  const F = K.ramec(M.ram.x, M.ram.y, M.g, M.data.ram.a), D = K.dno;
  const ZED = '#dcdad4', ZED2 = '#cfccc6', ZLUTA = '#ddcf98', ZLUTA2 = '#cfc08a', SEDA = '#a9a7ad';
  const SKLO = '#45525f', SKLO2 = '#33404c', RAM = '#eeece6', ZABR = '#a8c4bf', ZABR2 = '#93b0ab';
  const STR = '#b9b8b3', STR2 = '#a9a8a3';
  const HP = 3.3, KP = 2.95, NP = 6, HA = HP + KP * NP + 0.4;     // atika ~21,4
  const fb = (i) => HP + KP * i;
  const RADY = [[0.9, 2.5], ...Array.from({ length: NP }, (_, i) => [fb(i) + 0.9, fb(i) + 2.35])];
  const RADY_P = RADY.slice(1);
  const edge = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return { A, B, L, G: F.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0])) }; };

  // ---------- vysoká hmota (křídla A + B) ----------
  const T = [[-11.2, -24.1], [29.3, -20.7], [28.2, -7.0], [-1.6, -7.9], [-39.6, 24.1], [-51.6, 9.9]];
  K.hranol(F, T, D, HA - 0.4, ZED, { st: 5, vicko: STR, vickoBuf: 'R' });
  K.rimsa(F, T, HA - 0.4, 0.4, 0.05, RAM);
  // odvrácené strany (sever k silnici, východ k řece): okna ze shaderu
  for (const [A, B] of [[[-11.2, -24.1], [29.3, -20.7]], [[-51.6, 9.9], [-11.2, -24.1]]]) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L * 0.05, -(B[0] - A[0]) / L * 0.05];
    K.zed(F, [A[0] + n[0], A[1] + n[1]], [B[0] + n[0], B[1] + n[1]], D, HA - 0.45, ZED, 1);
  }

  // ---------- křídlo A, jižní fasáda: průběžné balkony ----------
  {
    const e = edge([28.2, -7.0], [-1.6, -7.9]);
    K.okna(F, e.A, e.B, { rady: RADY_P, rozestup: 2.0, sirka: 1.0, okraj: 0.8, sklo: SKLO, ram: null, parapet: false });
    for (let i = 0; i < NP; i++) {
      const z = fb(i);
      K.box(e.G, 0.3, e.L - 0.3, -1.5, 0, z - 0.2, z, ZED2);                       // deska
      K.box(e.G, 0.3, e.L - 0.3, -1.5, -1.42, z, z + 1.05, ZABR);                  // sklo
    }
    for (let u = 0.3; u <= e.L; u += 4.1) K.box(e.G, u - 0.12, u + 0.12, -1.5, 0, HP + 0.2, HA - 0.6, ZED);   // dělicí stěnky
    K.box(e.G, 0, e.L, -0.04, 0, D, HP - 0.1, SEDA);                              // sokl přízemí
  }
  // ---------- křídlo A, západní čelo: nahoře žluté, dole šedé ----------
  {
    const e = edge([29.3, -20.7], [28.2, -7.0]);
    K.box(e.G, 0, e.L, -0.05, 0, D, HA - 5.5, SEDA);
    K.box(e.G, 0, e.L, -0.05, 0, HA - 5.5, HA - 0.4, ZLUTA);
    K.okna(F, e.A, e.B, { pozice: [e.L - 2.2, e.L - 4.4], pocet: 2, sirka: 0.9, rady: RADY_P.slice(0, 4), sklo: SKLO, ram: RAM, ramS: 0.08, parapet: false });
  }

  // ---------- křídlo B, JZ fasáda: balkony ve žlutých polích, žlutý pás schodiště ----------
  {
    const e = edge([-1.6, -7.9], [-39.6, 24.1]);
    const bays = [4.5, 12.5, 30.5, 38.5, 45.5], stair = 21.5;
    const okna = [];
    for (let u = 1.6; u < e.L - 1; u += 2.0) if (!bays.some((b) => Math.abs(u - b) < 2.4) && Math.abs(u - stair) > 1.8) okna.push(u);
    K.okna(F, e.A, e.B, { pozice: okna, pocet: okna.length, sirka: 0.9, rady: RADY, sklo: SKLO, ram: RAM, ramS: 0.08, parapet: false });
    K.box(e.G, stair - 1.4, stair + 1.4, -0.12, 0, D, HA, ZLUTA);                  // schodišťový pás
    K.okna(F, e.A, e.B, { pozice: [stair], pocet: 1, sirka: 1.2, rady: RADY_P.map(([a, b]) => [a + 1.2, b + 1.0]), sklo: SKLO, ram: null, parapet: false, od: 0.16 });
    for (const b of bays) {
      K.box(e.G, b - 1.9, b + 1.9, -0.06, 0, HP, HA - 0.5, ZLUTA);
      K.okna(F, e.A, e.B, { pozice: [b - 0.8, b + 0.8], pocet: 2, sirka: 0.9, rady: RADY_P.map(([a, c]) => [a - 0.75, c]), sklo: SKLO, ram: null, parapet: false, od: 0.1 });
      for (let i = 0; i < NP; i++) {
        const z = fb(i);
        K.box(e.G, b - 1.8, b + 1.8, -1.4, 0, z - 0.2, z, ZED2);
        K.box(e.G, b - 1.75, b + 1.75, -1.4, -1.32, z, z + 1.05, ZABR);
        K.box(e.G, b - 1.8, b - 1.72, -1.4, 0, z, z + 1.05, ZABR2);
        K.box(e.G, b + 1.72, b + 1.8, -1.4, 0, z, z + 1.05, ZABR2);
      }
    }
    K.box(e.G, 0, e.L, -0.04, 0, D, 0.6, SEDA);
  }
  // ---------- křídlo B, jižní čelo: žlutý svislý pás, okna ----------
  {
    const e = edge([-39.6, 24.1], [-51.6, 9.9]);
    K.box(e.G, 3.0, 6.2, -0.08, 0, D, HA, ZLUTA);
    K.okna(F, e.A, e.B, { pozice: [1.4, 4.6, 8.6, 11.0, 13.4, 15.8], pocet: 6, sirka: 0.9, rady: RADY, sklo: SKLO, ram: RAM, ramS: 0.08, parapet: false, od: 0.1 });
  }

  // ---------- střecha ----------
  for (const [s, t, w, d, h] of [[20, -15, 3, 2.2, 1.6], [6, -16, 2.2, 2.2, 1.2], [-18, -2, 3, 2.4, 1.6], [-34, 12, 2, 2, 1.1], [-8, -16, 1.6, 1.6, 2.4]])
    K.box(F, s - w / 2, s + w / 2, t - d / 2, t + d / 2, HA - 0.4, HA - 0.4 + h, '#b0b2b3', { top: '#c4c5c4' });

  // ---------- přízemní pavilon ----------
  const HPV = 4.2;
  // bílá část se zaobleným koncem (s 11..28, t −7..24)
  const kruh = [];
  for (let k = 0; k <= 10; k++) { const a = Math.PI * k / 10; kruh.push([18.9 + Math.cos(a) * 7.2, 17.3 + Math.sin(a) * 6.8]); }
  const PBc = [[12.9, -7.0], [27.6, -7.0], [26.1, 17.3], ...kruh.slice(1, 10), [11.7, 17.3]];
  K.hranol(F, PBc, D, HPV, '#e5e4df', { vicko: STR2, vickoBuf: 'R' });
  K.rimsa(F, PBc, HPV - 0.25, 0.25, 0.08, RAM);
  for (const e of K.hrany(F, PBc)) {
    if (e.divak < -0.2) continue;
    if (e.L > 3) K.okna(F, e.A, e.B, { rady: [[1.0, 2.6]], rozestup: 2.4, sirka: 1.1, sklo: SKLO2, ram: RAM, ramS: 0.08, parapet: false, sviti: 0.4 });
    else K.okna(F, e.A, e.B, { pocet: 1, sirka: 1.0, rady: [[1.0, 2.6]], sklo: SKLO2, ram: RAM, ramS: 0.08, parapet: false, sviti: 0.4 });
  }
  // žlutá západní část
  const PYc = [[27.1, 6.5], [51.6, 8.6], [51.4, 12.3], [43.5, 18.9], [26.15, 17.4], [26.6, 6.5]];
  K.hranol(F, PYc, D, HPV, ZLUTA, { vicko: STR2, vickoBuf: 'R' });
  K.rimsa(F, PYc, HPV - 0.25, 0.25, 0.08, ZLUTA2);
  {
    const e = edge([43.5, 18.9], [26.15, 17.4]);                                     // jižní (k parkovišti) – okna a dveře
    K.okna(F, e.A, e.B, { pozice: [2.0, 5.2, 8.4, 11.6, 14.6], pocet: 5, sirka: 1.7, rady: [[0.9, 2.7]], sklo: SKLO2, ram: RAM, ramS: 0.1, parapet: false, sviti: 0.4 });
    const w = edge([51.4, 12.3], [43.5, 18.9]);
    K.okna(F, w.A, w.B, { pozice: [2.0, 5.6], pocet: 2, sirka: 1.6, rady: [[0.9, 2.7]], sklo: SKLO2, ram: RAM, ramS: 0.1, parapet: false });
    K.dvere(F, w.A, w.B, 8.2, 1.6, 2.4, { barva: SKLO2, ram: RAM, ramS: 0.1 });
  }
  K.box(F, 36, 39, 10, 13, HPV, HPV + 1.0, '#aeb0b1');                               // vzduchotechnika
}
