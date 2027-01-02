// Kolmá 161: úzký dům na horním konci severní strany, navazuje na dům Na Vyhlídce 160. Čtyři podlaží, světlá omítka, hnědá pultová střecha
// s tenkým šedým okrajem klesající k ulici, na Z holá stěna se světle zeleným pásem a jedním oknem nahoře, zkosený východní roh.
// Podle fotky 019 (Z stěna a sklon střechy, nízké rozlišení), orta (střecha, atika) a laseru. Uliční průčelí není na žádné fotce – odhad.
// Rámec G: s podél ulice od JZ rohu na V, t do svahu, h = výška v mapě (m n. m. − 388, tak sedí ulice v mapě).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1889.88, 1021.25), G = K.ramec(O[0], O[1], 0, Math.atan2(4.19, 16.41)), D = M.b - 1.5;
  const ZED = '#e6e4da', PARTER = '#bdb8ac', ZEL = '#bcd2c0', BILA = '#f4f2ea', SKLO = '#3b4552', STR = '#5f4c48', OKR = '#a9adb0', DVERE = '#5a4636';
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.2);
  const H = ([s, t]) => 70.3 + t * (0.33 - Math.max(0, s) * 0.012);                                     // pult: k ulici 70,3, vzadu na Z 72,4, na V 71
  const B0 = 58.4, n = P.length;
  K.hranol(G, P, D, B0, PARTER, { vicko: false });
  K.hranol(G, P, B0, 70.0, ZED, { vicko: false });
  const Q = K.odsad(P, 0.25), pts = K.odsad(P, 0.25);
  for (let i = 0; i < n; i++) {
    const a = P[i], b = P[(i + 1) % n], c = Q[i], d = Q[(i + 1) % n];
    K.quad('X', G, [...a, 70.0], [...b, 70.0], [...b, H(b)], [...a, H(a)], ZED);
    K.quad('X', G, [...c, H(c) - 0.2], [...d, H(d) - 0.2], [...d, H(d) + 0.15], [...c, H(c) + 0.15], OKR);   // šedý okraj
  }
  // střecha: šikmá plocha nad půdorysem (trojúhelníky z desky s výškou podle sklonu)
  const tr = []; { const S = pts.slice(); let g = 0; const kl = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    while (S.length > 3 && g++ < 50) for (let i = 0; i < S.length; i++) { const a = S[(i + S.length - 1) % S.length], b = S[i], c = S[(i + 1) % S.length];
      if (kl(a, b, c) > 1e-6 && !S.some((q) => q !== a && q !== b && q !== c && kl(a, b, q) >= 0 && kl(b, c, q) >= 0 && kl(c, a, q) >= 0)) { tr.push([a, b, c]); S.splice(i, 1); break; } }
    tr.push(S); }
  for (const [a, b, c] of tr) K.tri('R', G, [...a, H(a) + 0.08], [...b, H(b) + 0.08], [...c, H(c) + 0.08], STR, [0, 0, 0, 0]);
  K.box(G, 0.4, 8.2, 5.2, 5.4, 71.9, 72.6, OKR);                                                       // nízká atika s výdechy vzadu
  for (const [s, t] of [[2.5, 4.6], [5.0, 4.7], [7.4, 4.8], [12.5, 2.2], [15.6, 3.4]]) K.box(G, s, s + 0.5, t, t + 0.5, H([s, t]), H([s, t]) + 0.7, '#9b9c9c');
  // ===== uliční průčelí a zkosený roh
  const A = P.reduce((m, q) => (Math.hypot(...q) < Math.hypot(...m) ? q : m)), B = [16.94, 0], C = [18.61, 1.97], E = [17.95, 6.06];
  const OS = [1.5, 4.2, 6.9, 9.9, 12.6, 15.3], RADY = [[67.1, 69.0], [63.6, 65.7], [60.1, 62.2]], o = { sirka: 1.25, sklo: SKLO, ram: BILA, ramS: 0.15, pricle: BILA };
  K.okna(G, A, B, { ...o, pozice: OS, pocet: 6, rady: RADY });
  K.okna(G, A, B, { ...o, pozice: [1.5, 4.2, 9.9, 12.6], pocet: 4, rady: [[56.9, 58.0]], parapet: false, sviti: 0.6 });
  K.dvere(G, A, B, 6.9, 1.3, 58.1, { h0: 55.4, barva: DVERE, ram: BILA, ramS: 0.18 });
  K.okna(G, B, C, { ...o, pocet: 1, rady: RADY }); K.okna(G, C, E, { ...o, pocet: 2, okraj: 0.6, sirka: 1.0, rady: RADY });
  for (const h of [B0, 62.9]) K.box(G, 0.02, 16.9, -0.12, 0, h, h + 0.22, BILA);
  // západní stěna: zelený pás a okno nahoře u ulice
  const Wz = P.reduce((m, q) => (q[1] - q[0] * 0.9 > m[1] - m[0] * 0.9 ? q : m));
  const a = Math.atan2(A[1] - Wz[1], A[0] - Wz[0]), GW = G.sub(Wz[0], Wz[1], a), L = Math.hypot(A[0] - Wz[0], A[1] - Wz[1]);
  K.box(GW, 0.02, L - 0.02, -0.04, 0, 63.6, 65.2, ZEL);
  K.okna(G, Wz, A, { pozice: [L - 1.6], pocet: 1, sirka: 1.0, rady: [[67.0, 68.7]], sklo: SKLO, ram: BILA, ramS: 0.14 });
}
