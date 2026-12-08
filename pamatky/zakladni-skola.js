// Základní škola (Libušina 1032, dnes ZŠ jazyků), historizující školní budova kolem 1900, kulturní památka ÚSKP 12650/4-4929.
// Model podle fotky z Commons („ZS jazyku.jpg“, průčelí od JZ), ortofota ČÚZK a výšek z dat (laser medián 21.3 / p90 22.4 m).
// Rámec K.F: +s = k ZJZ (západní čelo, vidět z mapy), +t = k JJV (hlavní průčelí do Libušiny ulice, vidět z mapy),
// −t = dvůr a hřiště. Hmota: dvě křídla (hloubka 11.3 m) se středním rizalitem (průčelí vystupuje o 2.3 m), vzadu
// dvorní trakt se schodišťovým přístavkem. Okrová omítka, šedý sokl se suterénními okny, 3 podlaží, valbové střechy
// z červených tašek, nad rizalitem atika s balustrádou a štítek s hodinami, dva portály.
export default function (M, K) {
  const F = K.F;
  const ZED = '#d8c089', TRIM = '#e8dbb4', SOKL = '#8b857a', SKLO = '#4d5866', SKLO2 = '#343c47';
  const TASKY = '#a85a3c', PLOCHA = '#8a8e93', DVERE = '#5a3d28';
  const E = 18.0;                                      // hlavní římsa

  const P = [[18.0, -2.0], [36.8, -2.0], [36.8, 9.3], [13.1, 9.3], [13.1, 11.6], [-13.1, 11.6], [-13.1, 9.3], [-36.8, 9.3], [-36.8, -1.9],
    [-18.0, -1.9], [-18.0, -9.3], [-8.5, -9.3], [-8.5, -12.0], [8.5, -12.0], [8.5, -9.3], [18.0, -9.3]];

  // pás (kordon) na jedné zdi
  const pas = (a, b, h, v, od, col) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L];
    const Q = (p, k, z) => [p[0] + n[0] * k, p[1] + n[1] * k, z];
    K.quad('X', F, Q(a, od, h), Q(b, od, h), Q(b, od, h + v), Q(a, od, h + v), col);
    K.quad('X', F, Q(a, 0, h + v), Q(b, 0, h + v), Q(b, od, h + v), Q(a, od, h + v), col);
  };

  // ===== zdi a fasády
  K.hranol(F, P, K.dno, 3.6, SOKL, { vicko: false });
  K.hranol(F, P, 3.6, E, ZED, { vicko: false });
  for (const e of K.hrany(F, P)) {
    if (e.L < 2.0 || e.soused > 0.5) continue;
    const vid = e.divak > 0.05, riz = e.n[1] > 0.9 && e.A[1] > 11;          // čelo středního rizalitu
    const zp = { rozestup: 3.1, okraj: 1.3, sklo: SKLO, parapet: false, ramS: 0.15 };
    if (e.L < 3) zp.pocet = 1;
    K.okna(F, e.A, e.B, { ...zp, sirka: 1.0, rady: [[-1.8, -0.3], [1.7, 2.9]], sklo: SKLO2, ram: null });
    if (riz) {
      // rizalit: portály na krajích, okna s frontonky v 1. patře, pilastry
      K.okna(F, e.A, e.B, { ...zp, pocet: 7, okraj: 3.6, sirka: 1.3, rady: [[4.4, 7.0]], ram: TRIM, vynech: [] });
      K.okna(F, e.A, e.B, { ...zp, pocet: 9, okraj: 1.6, sirka: 1.3, rady: [[8.9, 11.6]], oblouk: 'seg', ram: TRIM, ramS: 0.2 });
      K.okna(F, e.A, e.B, { ...zp, pocet: 9, okraj: 1.6, sirka: 1.25, rady: [[13.2, 15.8]], ram: TRIM });
      for (const u of [1.5, e.L - 1.5]) K.dvere(F, e.A, e.B, u, 1.7, 6.6, { h0: 1.8, oblouk: 'pul', barva: DVERE, ram: TRIM, ramS: 0.4 });
      for (const sg of [-1, 1]) for (let k = 0; k < 4; k++) K.box(F.sub(sg * 11.6, 11.6), -1.3 + k * 0.1, 1.3 - k * 0.1, 0, 1.8 - k * 0.4, K.dno, 1.8 - k * 0.45, '#9a948a');
      K.pilastry(F, e.A, e.B, [0.3, 3.1, e.L - 3.1, e.L - 0.3], 0.6, 0.25, 3.6, E - 0.6, TRIM);
      continue;
    }
    K.okna(F, e.A, e.B, { ...zp, sirka: 1.3, rady: [[4.4, 7.0]], ram: vid ? TRIM : null });
    K.okna(F, e.A, e.B, { ...zp, sirka: 1.3, rady: [[8.9, 11.6]], oblouk: vid ? 'seg' : 0, ram: vid ? TRIM : null });
    K.okna(F, e.A, e.B, { ...zp, sirka: 1.25, rady: [[13.2, 15.8]], ram: vid ? TRIM : null });
    if (vid) { pas(e.A, e.B, 12.0, 0.2, 0.08, TRIM); pas(e.A, e.B, 16.3, 0.6, 0.06, TRIM); }
  }
  K.rimsa(F, P, 3.5, 0.25, 0.12, '#a39b8c');
  K.rimsa(F, P, 7.8, 0.4, 0.15, TRIM);
  K.rimsa(F, P, E - 0.7, 0.7, 0.6, TRIM);
  // nárožní bosáž (lizény) na rozích křídel
  for (const [s, t] of [[36.8, 9.3], [36.8, -2.0], [-36.8, 9.3], [-36.8, -1.9], [13.1, 11.6], [-13.1, 11.6]])
    K.box(F.sub(s, t), -0.45, 0.45, -0.45, 0.45, 3.6, E - 0.7, TRIM);

  // ===== střechy
  K.sedlo(F, 8.6, 36.8, -2.0, 9.3, E, 5.0, TASKY, { valba: [0, true], presah: 0.5, stit: false });
  K.sedlo(F, -36.8, -8.6, -1.9, 9.3, E, 5.0, TASKY, { valba: [true, 0], presah: 0.5, stit: false });
  K.mansarda(F, -13.1, 13.1, -2.0, 11.6, E, 5.0, 4.6, 0.25, TASKY, { presah: 0.5, horni: PLOCHA });
  K.sedlo(F, -18.0, 18.0, -9.3, -1.0, E, 3.9, TASKY, { valba: [true, true], presah: 0.5 });
  K.sedlo(F, -8.5, 8.5, -12.0, -8.0, E - 1.0, 2.2, TASKY, { osa: 's', valba: [true, true], presah: 0.4 });
  // vikýře na křídlech do ulice
  for (const sg of [1, -1]) for (let u = 17; u < 35; u += 6.2) {
    const s = sg * u, G = F.sub(s, 8.4, 0);
    K.box(G, -0.7, 0.7, -1.6, 0, E + 0.3, E + 1.7, ZED);
    K.okna(G, [0.7, 0], [-0.7, 0], { pocet: 1, sirka: 0.8, rady: [[E + 0.5, E + 1.4]], sklo: SKLO2, ram: null, parapet: false });
    K.sedlo(G, -0.7, 0.7, -1.8, 0.25, E + 1.7, 0.6, TASKY, { osa: 't', presah: 0.12, stit: ZED, tasky: false });
  }

  // ===== rizalit: atika s balustrádou, štítek s hodinami a vázami
  {
    K.box(F, -13.1, 13.1, 10.9, 11.7, E, E + 0.35, TRIM);
    K.balustrada(F, [12.8, 11.4], [-12.8, 11.4], E + 0.35, 0.85, TRIM, { krok: 0.45 });
    for (const s of [-12.8, -6.5, 6.5, 12.8]) { K.box(F.sub(s, 11.4), -0.3, 0.3, -0.3, 0.3, E + 0.35, E + 1.4, TRIM); K.koule(F, s, 11.4, E + 1.4, 0.25, TRIM); }
    const sa = [3.0, 11.5], sb = [-3.0, 11.5];
    K.box(F, -3.0, 3.0, 9.8, 11.5, E, E + 2.0, ZED);
    K.stit(F, sa, sb, E + 2.0, 1.8, ZED, 'pul', { tl: 0.6, od: -0.6, lem: TRIM });
    K.hodiny(F, sa, sb, 3.0, E + 1.9, 0.75, { od: 0.05, cifernik: '#efe8d4', ram: '#a88f55' });
    K.koule(F, 0, 11.2, E + 3.85, 0.3, TRIM);
    K.box(F.sub(0, 11.2), -0.05, 0.05, -0.05, 0.05, E + 4.4, E + 5.0, '#4a4440');
  }
  // komíny
  for (const [s, t] of [[-30, 3.6], [-20, 3.6], [20, 3.6], [30, 3.6], [-12, -5.6], [12, -5.6]]) K.box(F.sub(s, t), -0.45, 0.45, -0.45, 0.45, E + 3, E + 6.0, '#b9ab8e', { top: '#5a554e' });
}
