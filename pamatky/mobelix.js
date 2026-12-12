// Möbelix, Obchodní 102, Jenišov (Karlovy Vary) – prodejna nábytku. Modelář: modelar-27c.
// BEZ FOTKY (Commons nic nevrátil) a bez laseru (stavba je novější než DMP 1G) – podle ortofota ČÚZK, výška z dat (9 m),
// vzhled odhadnut. Plochá hala ~81 × 84 m se zkoseným JV rohem a výřezem na SZ, světle šedá střecha se spárou dilatace,
// světlíky v rastru, jednotky vzduchotechniky; vstup na severní fasádě u parkoviště s přístřeškem (ortofoto),
// na západě rampy a vrata pro kamiony. Fasády světle šedý plech, tlumeně červený pás pod atikou u vstupu. Žádná loga ani nápisy.
// Rámec G: s ≈ východ, t ≈ sever (natočení rámu + 90°), souřadnice z půdorysu dat.
export default function (M, K) {
  const G = K.ramec(M.ram.x, M.ram.y, M.g, M.ram.a + Math.PI / 2), D = K.dno;
  const PLECH = '#d4d5d2', PLECH2 = '#c6c8c6', SPARA = '#b6b9b8', SOKL = '#7b7f81', ATIKA = '#a9adb0', CERV = '#a4504a';
  const STRECHA = '#d3d4d0', SPOJ = '#a9acab', SKLO = '#3b4651', SKLO2 = '#56636f', TECH = '#c0c3c4', TECH2 = '#9ca2a6', VRATA = '#7e8489';
  const Z0 = -0.3, H = Z0 + 9.0;
  const g = (s, t) => K.vyskaF(G, s, t);
  const P = K.pudorys(0, G, 0.3);

  K.hranol(G, P, D, H, PLECH, { vicko: false });
  for (const e of K.hrany(G, P)) {
    const off = (p, k = 0.04) => [p[0] + e.n[0] * k, p[1] + e.n[1] * k];
    if (e.L > 4) K.pasy(G, e.A, e.B, Z0 + 1.0, H - 1.4, 1.2, SPARA, { od: 0.02 });
    K.quad('X', G, [...off(e.A), D], [...off(e.B), D], [...off(e.B), Z0 + 0.8], [...off(e.A), Z0 + 0.8], SOKL);
    K.quad('X', G, [...off(e.A), H - 1.3], [...off(e.B), H - 1.3], [...off(e.B), H - 0.5], [...off(e.A), H - 0.5], e.n[1] > 0.9 || e.n[0] > 0.9 ? CERV : PLECH2);
  }
  K.rimsa(G, P, H - 0.5, 0.5, 0.06, ATIKA, { top: '#9aa0a3' });
  K.deska(G, K.odsad(P, -0.25), H - 0.2, STRECHA, { buf: 'R' });
  K.box(G, 6.6, 7.4, -42, 42, H - 0.2, H - 0.05, SPOJ);                 // spára dilatace (ortofoto)

  // ---------- světlíky a vzduchotechnika (ortofoto) ----------
  for (const s of [-21, -7.5, 21, 33]) for (const t of [-34, -21, -8, 9, 21, 33]) {
    if (s > 0 && K.hash(s, t) < 0.45) continue;
    K.box(G, s - 0.8, s + 0.8, t - 0.8, t + 0.8, H - 0.2, H + 0.4, '#e9eae6', { top: '#a9b7bf' });
  }
  const tech = (s, t, w, d, v, col = TECH) => K.box(G, s - w / 2, s + w / 2, t - d / 2, t + d / 2, H - 0.2, H + v, col, { top: K.sv(col, 1.06) });
  tech(15.5, 1.5, 6, 9, 2.4); tech(11, 6, 6, 2.2, 1.2, TECH2); tech(16.3, 22, 4, 6, 1.8); tech(12, 25.5, 12, 1.0, 0.6, TECH2); tech(24, -28, 3.5, 4.5, 1.6);

  // ---------- severní fasáda: vstup s prosklením a přístřeškem ----------
  const N = [[40.8, 42.1], [-31.8, 42.1]];
  K.okna(G, N[0], N[1], { rady: [[Z0 + 0.2, Z0 + 4.2]], pozice: [10, 14, 18, 22, 26, 30], pocet: 6, sirka: 3.6, sklo: SKLO, ram: '#8f969b', ramS: 0.08, parapet: false, sviti: 0.5 });
  K.box(G, 6, 32, 42.1, 46.5, Z0 + 4.4, Z0 + 4.8, '#9ea4a8', { top: '#b9bdbf' });
  for (const s of [7, 15.5, 23, 31]) K.box(G, s - 0.15, s + 0.15, 46.0, 46.3, Math.min(Z0, g(s, 46)) - 0.3, Z0 + 4.4, '#8f969b');
  // východ: výlohy k parkovišti a k venkovní expozici
  K.okna(G, [40.8, -33.2], [40.8, 42.1], { rady: [[Z0 + 0.6, Z0 + 3.6]], rozestup: 6, sirka: 3.2, okraj: 6, sklo: SKLO2, ram: null, parapet: false, sviti: 0.3 });
  // jih (vidět z mapy): pás oken nahoře, jinak plná stěna
  K.okna(G, [-40.7, -42.1], [29.4, -42.1], { rady: [[Z0 + 6.0, Z0 + 7.0]], rozestup: 5, sirka: 3.0, okraj: 4, sklo: SKLO2, ram: null, parapet: false, sviti: 0.15 });
  // západ: vrata ramp pro kamiony (ortofoto: nákladní auta u západní fasády)
  K.okna(G, [-40.8, 12.3], [-40.7, -42.1], { rady: [[Math.max(Z0 - 0.2, g(-42, -20)), Z0 + 3.6]], pozice: [10, 15, 20, 25, 30], pocet: 5, sirka: 3.0, sklo: VRATA, ram: SOKL, ramS: 0.12, parapet: false, sviti: 0 });
  K.box(G, -43.5, -40.8, -30, 8, Z0 + 3.8, Z0 + 4.1, '#9ea4a8', { top: '#b9bdbf' });   // stříška nad rampami
}
