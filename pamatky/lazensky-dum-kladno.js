// Dům Bursa (Börse, později lázeňský dům Kladno, dnes hotel La Bohemia), Stará Louka 375/2, italská novorenesance 1894–1895
// (stavitel Karl Heller), balkony doplněny 1910 a 1922. Úzký čtyřosý řadový dům na začátku Staré Louky u Tržiště mezi domem
// U tří mouřenínů (k SSV) a domem Esplanade (Stará Louka 374, k JJZ). Bílá fasáda se šedomodrými stíny štuku: přízemí s
// obloukovým obchodním portálem, v 1. patře benátská lodžie o čtyřech obloucích nad balustrádovým balkonem, 2. a 3. patro
// s průběžnými balkony s litinovým zábradlím, nad hlavní římsou vysoký stupňovitý edikulový štít s volutami a trojúhelníkovým
// nástavcem, za ním strmá břidlicová sedlová střecha s hřebenem kolmo k ulici.
// Model podle fotek z Commons (01–05, 10: průčelí), ortofota a laseru DMP 1G. Laser na domě dává falešně nízké výšky
// (vztaženo ke svahu za domem); výšky podle sousedů a fotek: římsa ~17.8 m nad ulicí, vrchol štítu ~26 m.
// Rámec K.F: −s = k VJV (ulice, průčelí), +s = k ZSZ (svah, dvůr), −t = k SSV (U tří mouřenínů), +t = k JJZ (Esplanade).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e9e9e5', STIN = '#bcc5cd', TRIM = '#f4f3ef', ZADNI = '#ddd9cf', SKLO = '#465462', SKLO2 = '#2e3640';
  const BRID = '#474d55', KOVANI = '#26282b', PORTAL = '#5a3524', SOKL = '#cfcbc2';
  const ST = -3.3, E = 14.6, HR = 20.2, ER = 13.4, HRR = 17.6;   // ulice, římsa průčelí, hřeben přední střechy, okap a hřeben zadní části

  const P = [[-16.58, -4.57], [17.24, -4.06], [17.32, 4.57], [-17.32, 4.57]];
  const ULICE = { A: P[3], B: P[0] }, ZAD = { A: P[1], B: P[2] }, BOK = { A: P[2], B: [11.88, 4.57] };
  const smer = (W) => { const L = Math.hypot(W.B[0] - W.A[0], W.B[1] - W.A[1]); return { L, d: [(W.B[0] - W.A[0]) / L, (W.B[1] - W.A[1]) / L] }; };
  const bod = (W, u, k = 0) => { const { d } = smer(W); return [W.A[0] + d[0] * u + d[1] * k, W.A[1] + d[1] * u - d[0] * k]; };  // k > 0 ven
  const ramG = (W, u) => { const { d } = smer(W); return F.sub(...bod(W, u), Math.atan2(d[1], d[0])); };   // s' podél zdi, −t' ven
  const LU = smer(ULICE).L, SF = -9.0;                       // SF: konec přední (vysoké) části domu

  // ===== hmota: přední část (k ulici) vyšší, zadní část nižší; zdi od K.dno
  K.hranol(F, [[-17.32, 4.57], [-16.58, -4.57], [SF, -4.4], [SF, 4.57]], K.dno, E, ZED, { vicko: false });
  K.hranol(F, [[SF, 4.57], [SF, -4.4], [17.24, -4.06], [17.32, 4.57]], K.dno, ER, ZADNI, { vicko: false });
  K.quad('X', F, [...bod(ULICE, 0, 0.03), ST], [...bod(ULICE, LU, 0.03), ST], [...bod(ULICE, LU, 0.03), ST + 0.5], [...bod(ULICE, 0, 0.03), ST + 0.5], SOKL);

  // ===== průčelí
  // přízemí: obchodní portál s půlkruhovým dřevěným obloukem (vpravo / k SSV), vlevo hotelový vchod mezi pilastry
  K.okna(F, ULICE.A, ULICE.B, { pozice: [5.6], pocet: 1, sirka: 4.0, rady: [[ST + 0.4, ST + 3.2]], oblouk: 'pul', sklo: PORTAL, ram: '#e2ddd6', ramS: 0.25, parapet: false, sviti: 0 });
  K.okna(F, ULICE.A, ULICE.B, { pozice: [5.6], pocet: 1, sirka: 3.2, rady: [[ST + 0.4, ST + 2.6]], sklo: SKLO2, ram: '#8a2a22', ramS: 0.12, parapet: false, sviti: 0.8, od: 0.07 });
  K.dvere(F, ULICE.A, ULICE.B, 2.2, 1.3, ST + 3.0, { h0: ST + 0.2, oblouk: 'pul', barva: '#2c2a28', ram: TRIM, ramS: 0.3 });
  K.pilastry(F, ULICE.A, ULICE.B, [1.2, 3.25, 8.4], 0.45, 0.18, ST, ST + 4.6, TRIM);
  // balustrádový balkon před lodžií 1. patra
  { const G = ramG(ULICE, LU / 2); K.box(G, -LU / 2 + 0.25, LU / 2 - 0.25, -1.0, 0, ST + 4.6, ST + 5.1, TRIM);
    K.box(G, -LU / 2 + 0.25, LU / 2 - 0.25, -1.0, -0.82, ST + 5.1, ST + 6.1, TRIM, { top: '#f8f7f3' }); }
  // benátská lodžie: čtyři oblouky na sloupcích, za nimi tmavší okna
  K.okna(F, ULICE.A, ULICE.B, { pozice: [1.6, 3.6, 5.6, 7.6], pocet: 4, sirka: 1.55, rady: [[ST + 5.7, ST + 7.9]], oblouk: 'pul', sklo: '#5d6670', ram: TRIM, ramS: 0.22, parapet: false, sviti: 0.4 });
  for (const u of [0.55, 2.6, 4.6, 6.6, 8.6]) K.box(ramG(ULICE, Math.min(LU - 0.2, u)), -0.13, 0.13, -0.25, 0, ST + 5.1, ST + 8.0, TRIM);
  K.quad('X', F, [...bod(ULICE, 0.3, 0.05), ST + 8.6], [...bod(ULICE, LU - 0.3, 0.05), ST + 8.6], [...bod(ULICE, LU - 0.3, 0.05), ST + 9.2], [...bod(ULICE, 0.3, 0.05), ST + 9.2], STIN);
  // 2. a 3. patro: okna, průběžné balkony s litinovým zábradlím na konzolách
  K.okna(F, ULICE.A, ULICE.B, { pozice: [1.6, 3.6, 5.6, 7.6], pocet: 4, sirka: 1.1, rady: [[ST + 9.9, ST + 11.9], [ST + 12.9, ST + 14.7]], sklo: SKLO, ram: STIN, ramS: 0.15, parapet: false, pricle: TRIM });
  for (const h of [ST + 9.4, ST + 12.4]) {
    const G = ramG(ULICE, LU / 2);
    K.box(G, -LU / 2 + 0.3, LU / 2 - 0.3, -1.05, 0, h - 0.25, h, TRIM);
    K.balustrada(G, [-LU / 2 + 0.3, -0.98], [LU / 2 - 0.3, -0.98], h, 1.0, KOVANI, { krok: 0.18, sokl: false });
    for (const s of [-LU / 2 + 0.34, LU / 2 - 0.34]) K.balustrada(G, [s, -0.98], [s, -0.05], h, 1.0, KOVANI, { krok: 0.2, sokl: false });
    for (const s of [-3.6, -1.2, 1.2, 3.6]) K.box(G, s - 0.12, s + 0.12, -0.8, 0, h - 0.75, h - 0.25, STIN);
  }
  // podstřešní pás s malými obloukovými okny a hlavní římsa
  K.okna(F, ULICE.A, ULICE.B, { pozice: [1.6, 3.6, 5.6, 7.6], pocet: 4, sirka: 0.8, rady: [[ST + 15.4, ST + 16.3]], oblouk: 'pul', sklo: SKLO, ram: TRIM, ramS: 0.12, parapet: false });
  K.quad('X', F, [...bod(ULICE, 0, 0.45), E - 0.55], [...bod(ULICE, LU, 0.45), E - 0.55], [...bod(ULICE, LU, 0.45), E], [...bod(ULICE, 0, 0.45), E], TRIM);
  K.quad('X', F, [...bod(ULICE, 0, 0.45), E], [...bod(ULICE, LU, 0.45), E], [...bod(ULICE, LU, 0), E], [...bod(ULICE, 0, 0), E], TRIM);
  K.pilastry(F, ULICE.A, ULICE.B, [0.25, LU - 0.25], 0.45, 0.2, ST + 4.6, E - 0.5, STIN);

  // ===== stupňovitý edikulový štít (dvě patra oken, voluty, trojúhelníkový nástavec s vázou)
  const stit = [[0.2, E], [0.2, E + 1.2], [1.1, E + 1.6], [1.25, E + 3.9], [2.2, E + 4.3], [2.35, E + 6.4], [3.1, E + 6.4],
    [LU / 2, E + 8.2], [LU - 3.1, E + 6.4], [LU - 2.35, E + 6.4], [LU - 2.2, E + 4.3], [LU - 1.25, E + 3.9], [LU - 1.1, E + 1.6], [LU - 0.2, E + 1.2], [LU - 0.2, E]];
  K.profil(F, ULICE.A, ULICE.B, stit, 0.6, ZED, { od: -0.55, bok: STIN });
  K.lem(F, ULICE.A, ULICE.B, [[2.3, E + 6.4], [3.1, E + 6.4], [LU / 2, E + 8.2], [LU - 3.1, E + 6.4], [LU - 2.3, E + 6.4]], TRIM, 0.18, 0.75, 0.0);
  K.lem(F, ULICE.A, ULICE.B, [[1.0, E + 3.9], [LU - 1.0, E + 3.9]], TRIM, 0.18, 0.6, 0.0);
  K.okna(F, ULICE.A, ULICE.B, { pozice: [3.0, 6.1], pocet: 2, sirka: 1.0, rady: [[E + 0.9, E + 3.2]], oblouk: 'seg', sklo: SKLO, ram: STIN, ramS: 0.14, parapet: true, pricle: TRIM, od: 0.1 });
  K.okna(F, ULICE.A, ULICE.B, { pozice: [LU / 2], pocet: 1, sirka: 1.4, rady: [[E + 4.5, E + 6.0]], sklo: SKLO, ram: STIN, ramS: 0.14, parapet: false, pricle: TRIM, od: 0.1 });
  K.pilastry(F, ULICE.A, ULICE.B, [1.55, LU - 1.55, 2.6, LU - 2.6], 0.25, 0.12, E, E + 4.0, STIN);
  K.hodiny(F, ULICE.A, ULICE.B, LU / 2, E + 7.0, 0.35, { cifernik: '#3a3631', ram: TRIM, od: 0.1 });   // kartuš s letopočtem
  { const [s, t] = bod(ULICE, LU / 2, -0.25); K.rotace(F, s, t, E + 8.2, [[0.25, 0], [0.32, 0.3], [0.15, 0.6], [0.05, 1.2]], 6, TRIM, { buf: 'X' }); }
  for (const u of [0.2, LU - 0.2]) { const [s, t] = bod(ULICE, u, -0.25); K.rotace(F, s, t, E + 1.2, [[0.2, 0], [0.25, 0.3], [0.1, 0.7], [0.02, 0.9]], 6, TRIM, { buf: 'X' }); }

  // ===== střechy
  // přední: strmá sedlová, hřeben kolmo k ulici (podél s), za štítem; k sousedům štítové zdi
  K.sedlo(F, ULICE.A[0] + 0.5, SF, -4.5, 4.57, E - 0.1, HR - E, BRID, { presah: 0.05, stit: ZED });
  K.hranol(F, [[SF - 0.3, 4.57], [SF - 0.3, -4.4], [SF + 0.3, -4.4], [SF + 0.3, 4.57]], E - 1.2, E + 0.2, ZED, { vicko: ZED });
  // zadní nižší část: sedlová střecha podél s, světlík (prosklená střecha) u Esplanady, valba do svahu
  K.sedlo(F, SF, 17.28, -4.3, 4.57, ER, HRR - ER, BRID, { valba: [0, 2.5], presah: 0.2, stit: ZADNI });
  K.box(F.sub(2.5, 3.0), -2.6, 2.6, -1.2, 1.2, ER + 0.3, ER + 1.0, '#7d8b96', { top: '#93a3ae' });
  // komíny
  for (const [s, t] of [[-11, 1.5], [-2, -3.3], [8, -3.3]]) K.box(F.sub(s, t), -0.35, 0.35, -0.4, 0.4, (s < SF ? HR : HRR) - 1.6, (s < SF ? HR : HRR) + 0.6, '#a39686', { top: '#4e4a45' });

  // ===== zadní fasáda do svahu a volný kus boku nad dvorem (bez fotek: jednoduchá okna)
  K.okna(F, ZAD.A, ZAD.B, { pocet: 3, okraj: 1.2, sirka: 1.0, rady: [[6.0, 7.7], [9.0, 10.7]], sklo: SKLO, ram: TRIM, ramS: 0.1, parapet: false });
  K.okna(F, BOK.A, BOK.B, { pocet: 2, okraj: 1.0, sirka: 1.0, rady: [[6.0, 7.7], [9.0, 10.7]], sklo: SKLO, ram: TRIM, ramS: 0.1, parapet: false });
}
