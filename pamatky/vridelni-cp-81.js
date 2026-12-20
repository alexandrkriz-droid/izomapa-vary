// Dům Vřídelní 81, nízký řadový dům mezi krémovým čp. 80 (SZ) a obchodním domem Baťa čp. 82 (JV). Okrová / lososová hladká
// omítka, 4 osy, parter obložený tmavým leštěným kamenem (výloha vlevo, hnědé dveře vpravo), nad ním 3 řady oken
// v olivově béžových šambránách se zaoblenými rohy, korunní římsa, strmá červená plechová střecha s drážkami a třemi
// vikýři (šedé čelo, červená stříška), komín u Bati.
// Podle: fotky 05 (z výšky od kolonády, poměry výšek k Baťovi 23 m), 01–04, 069 (od řeky), ortofoto, laser DMP 1G
// (medián 14 m, p90 15,5 m; max 18,8 m patří hraně vyššího čp. 82).
// Rámec G: s podél ulice od SZ rohu (čp. 80) k JV (Baťa), t od uliční čáry dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1416.55, 1304.52), ang = Math.atan2(1297.39 - 1304.52, 1421.29 - 1416.55);
  const G0 = K.svet.sub(O[0], O[1], ang), ZU = K.vyska(...G0.xy(4.3, -1.5)) - M.g;
  const G = K.svet.sub(O[0], O[1], ang, ZU), DNO = K.dno - ZU - 0.5;
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));

  const ZED = '#d9a377', RAM = '#d3c89a', SOKL = '#4d5052', SKLO = '#3c4652', SKLO2 = '#2e3640', DVERE = '#6a3a2a';
  const STRECHA = '#a8574b', VIK = '#8e9294';
  const L = 8.56, E = 12.2, HR = 15.8, TR = 4.0;                  // šířka průčelí, korunní římsa, hřeben, hloubka hřebene

  // ===== hmota
  K.hranol(G, P, DNO, 2.2, SOKL, { vicko: false });               // kamenný parter (i na bocích, jednoduše)
  K.hranol(G, P, 2.2, E, ZED, { vicko: false });
  K.rimsa(G, P, E - 0.35, 0.35, 0.3, K.sv(ZED, 1.08));
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || e.n[1] < -0.9) continue;
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.9, rady: [[2.6, 4.1], [5.6, 7.1], [8.7, 10.2]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí (vnějšek vpravo = −t)
  const A = [0, 0], B = [L, 0], POZ = [1.15, 3.2, 5.25, 7.3];
  K.okna(G, A, B, { pozice: [2.4], pocet: 1, sirka: 3.8, rady: [[0.3, 1.95]], sklo: SKLO2, ram: '#2f3133', ramS: 0.08, parapet: false, sviti: 0.8 });
  K.box(G, 0.4, 4.4, -0.6, 0, 1.95, 2.15, '#2b2c2e');              // markýza obchodu
  K.dvere(G, A, B, 7.1, 1.1, 2.1, { barva: DVERE, ram: '#3d3f41', ramS: 0.1 });
  K.okna(G, A, B, { pozice: POZ, pocet: 4, sirka: 1.0, rady: [[2.6, 4.2], [5.6, 7.2], [8.7, 10.3]], sklo: SKLO, ram: RAM, ramS: 0.2, parapet: true, pricle: '#f2efe6' });

  // ===== střecha, vikýře, komíny
  K.sedlo(G, 0, L, 0, 2 * TR, E, HR - E, STRECHA, { presah: 0.3, stit: ZED, tasky: false });
  for (const u of [1.3, 4.28, 7.2]) K.vikyr(G, u, 0.9, Math.PI, 1.3, 1.8, E + 0.5, 1.6, VIK, STRECHA, { ram: '#e8e6e0' });
  K.box(G, 7.6, 8.2, 3.2, 3.8, HR - 1.2, HR + 1.6, '#b8aea0', { top: '#4e4a45' });
  K.box(G, 3.9, 4.5, 6.0, 6.6, HR - 1.6, HR + 0.9, '#b8aea0', { top: '#4e4a45' });
}
