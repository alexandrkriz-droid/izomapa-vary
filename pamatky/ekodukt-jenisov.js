// Ekodukt Jenišov: zelený most (přesypaný tunel ~45 m) přes dálnici D6. Modelář: modelar-27b.
// Podle ortofota ČÚZK (pás louky ~25 m napříč přes obě vozovky, mezi portály křoviny) a fotky z Commons 01 (jen vzdálený
// pohled, nepoužitelná). Laser ani terén mapy zářez dálnice nemají (silnice v mapě vede po povrchu), proto model jen překryje
// vozovku mezi portály loukou kopírující terén (+0,25 m), středem pás posečené trávy jako na ortofotu, okraje s keři a nízké
// betonové římsy portálů. Rámec K.F (drobná památka): s = východ, t = sever, počátek v bodě Wikidat (střed mostu).
export default function (M, K) {
  const F = K.F;
  const LOUKA = '#6f9447', SENO = '#9aa264', BETON = '#a7a49b';
  const px = (x, y) => [(x - 700) / 15.5, (700 - y) / 15.5];           // pixely ortofota (1400 px, 15,5 px/m) -> s, t
  const KRYT = [px(395, 525), px(1060, 385), px(1125, 800), px(440, 1005)];   // vozovka mezi portály
  const PAS = [px(505, 380), px(845, 300), px(1000, 1100), px(565, 1150)];     // posečený pás louky na koruně
  const h = (s, t) => K.vyskaF(F, s, t) + 0.25;
  const krok = 1.5;
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const [s, t] of KRYT) { x0 = Math.min(x0, s); x1 = Math.max(x1, s); y0 = Math.min(y0, t); y1 = Math.max(y1, t); }
  for (let s = x0; s < x1; s += krok) for (let t = y0; t < y1; t += krok) {
    const cs = s + krok / 2, ct = t + krok / 2;
    if (!K.vPolygonu(cs, ct, KRYT)) continue;
    const col = K.vPolygonu(cs, ct, PAS) ? K.mix(SENO, LOUKA, K.hash(cs, ct) * 0.35) : K.mix(LOUKA, '#5d8240', K.hash(cs, ct));
    K.quad('X', F, [s, t, h(s, t)], [s + krok, t, h(s + krok, t)], [s + krok, t + krok, h(s + krok, t + krok)], [s, t + krok, h(s, t + krok)], col);
  }
  // betonové římsy nad portály (západní a východní), kopírují terén
  for (const [A, B] of [[KRYT[0], KRYT[3]], [KRYT[1], KRYT[2]]]) {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = [A[0] + (B[0] - A[0]) * i / n, A[1] + (B[1] - A[1]) * i / n], b = [A[0] + (B[0] - A[0]) * (i + 1) / n, A[1] + (B[1] - A[1]) * (i + 1) / n];
      const z = Math.min(h(...a), h(...b)) - 0.5, ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      K.box(F.sub(a[0], a[1], ang), 0, L + 0.02, -0.3, 0.3, z, z + 1.3, BETON);
    }
  }
  // křoviny mezi pásem a portály (ortofoto)
  for (const [x, y] of [[470, 470], [455, 640], [480, 820], [520, 950], [930, 480], [980, 620], [1010, 760], [960, 880]]) {
    const [s, t] = px(x, y); K.strom(F, s, t, 4 + K.hash(s, t) * 2.5, false);
  }
  K.stromyPryc(F, ...px(700, 700), 6);
}
