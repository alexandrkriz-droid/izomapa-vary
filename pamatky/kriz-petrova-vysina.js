// Kříž na vyhlídce Petrova výšina (Vyhlídka Petra Velikého), Karlovy Vary, nad bustou cara Petra Velikého. Modelář: modelar-29a.
// Podle fotek z Commons (01, 04, 06, 07, 10): štíhlý latinský kříž světle šedé / bílé barvy s malou tmavou tabulkou nad
// křížením, stojí na kruhové vyhlídkové plošině na skále, plošinu lemuje kamenná podezdívka a tmavé kované zábradlí.
// Terén mapy skálu vyhlídky (~5 m nad bustou) nemá: kříž stojí na nízkém skalním bloku s plošinou a zábradlím.
// ZÁMĚRNĚ ZVĚTŠENO 1,5× kvůli čitelnosti. Stromy mapy odebrané kolem kříže, kolem busty a v pruhu k divákovi (JZ),
// aby z mapy byl vidět kříž i busta (busta-cara-petra-velikeho.js se nemění). Bod = OSM vyhlídka, sedí na ortofotu.
// Rámec K.F: s = východ, t = sever (počátek v bodě vyhlídky).
export default function (M, K) {
  const F = K.F, k = 1.5;
  const SKALA = '#8a8377', SKALA2 = '#776f64', SKALA3 = '#9c9488', MOS = '#5f6b4c', DLAZBA = '#b9b2a4';
  const KRIZ = '#d8d5cc', KRIZ2 = '#bdb9af', TABULKA = '#35363a', ZELEZO = '#2f3033';
  const BUSTA = [-5.12, 5.61];                                   // busta cara Petra (s, t) vůči bodu vyhlídky

  // ---------- stromy: kolem kříže, kolem busty a pruhy k divákovi (JZ) ----------
  const jz = [-Math.SQRT1_2, -Math.SQRT1_2];
  K.stromyPryc(F, 0, 0, 7);
  K.stromyPryc(F, BUSTA[0], BUSTA[1], 7);
  K.stromyPryc(F, BUSTA[0] * 0.5, BUSTA[1] * 0.5, 6);            // mezi bustou a křížem
  K.stromyPryc(F, BUSTA[0] - 4, BUSTA[1] + 1, 5);                // koruna vlevo od busty (pohled od JZ)
  for (const [s0, t0] of [[0, 0], BUSTA, [BUSTA[0] * 0.5, BUSTA[1] * 0.5]])
    for (let d = 3; d <= 40; d += 3) K.stromyPryc(F, s0 + jz[0] * d, t0 + jz[1] * d, d <= 15 ? 7 : 5);

  // ---------- skalní blok s vyhlídkovou plošinou ----------
  const z = Math.min(...[[0, 0], [1.6, 0], [-1.6, 0], [0, 1.6], [0, -1.6]].map(([s, t]) => K.vyskaF(F, s, t)));
  const R = 1.7 * k, H = 1.4 * k;                                // poloměr plošiny, výška skály nad terénem
  const n = 9, blok = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + 0.2, r = R * (1.12 + 0.1 * Math.sin(i * 2.3)); blok.push([Math.cos(a) * r, Math.sin(a) * r]); }
  K.hranol(F, blok, z - 1.2, z + H * 0.55, SKALA2, { vicko: false });
  K.hranol(F, blok.map(([s, t]) => [s * 0.96, t * 0.96]), z + H * 0.55, z + H - 0.15, SKALA, { vicko: false });
  for (const [s, t, h, r] of [[-1.9 * k, -0.6 * k, 0.7, 0.8], [0.7 * k, -1.8 * k, 0.55, 0.7], [1.8 * k, 0.9 * k, 0.8, 0.75]])
    K.jehlan(F, s, t, r * k, r * k * 0.55, z - 0.4, z + h * k, 5, SKALA3, { buf: 'X', rot: s, vicko: MOS });   // balvany u paty skály
  // plošina: kamenná podezdívka a dlažba, kruh
  const nk = 14, kruh = [];
  for (let i = 0; i < nk; i++) { const a = (i / nk) * Math.PI * 2; kruh.push([Math.cos(a) * R, Math.sin(a) * R]); }
  K.hranol(F, kruh, z + H - 0.35, z + H, SKALA3, { vicko: DLAZBA });
  // kované zábradlí po obvodu: tenké sloupky a madlo (vynechaný vstup ze schodů na SZ)
  const hz = z + H, vz = 0.75 * k, rz = R - 0.1;
  for (let i = 0; i < nk; i++) {
    const a0 = (i / nk) * Math.PI * 2, a1 = ((i + 1) / nk) * Math.PI * 2;
    if (Math.cos((a0 + a1) / 2 - 2.4) > 0.93) continue;           // vstup ze schodů
    const A = [Math.cos(a0) * rz, Math.sin(a0) * rz], B = [Math.cos(a1) * rz, Math.sin(a1) * rz];
    K.tram(F, [A[0], A[1], hz + vz], [B[0], B[1], hz + vz], 0.07, 0.07, ZELEZO);              // madlo
    K.tram(F, [A[0], A[1], hz + vz * 0.25], [B[0], B[1], hz + vz * 0.25], 0.05, 0.05, ZELEZO); // spodní pás
    for (const u of [0, 0.5]) { const s = A[0] + (B[0] - A[0]) * u, t = A[1] + (B[1] - A[1]) * u; K.box(F, s - 0.035, s + 0.035, t - 0.035, t + 0.035, hz, hz + vz, ZELEZO); }
  }

  // ---------- kříž (líc k divákovi, JZ) ----------
  const G = F.sub(0, 0.15, -Math.PI / 4);
  const tl = 0.15 * k, v = 3.6 * k, top = hz + v, hb = hz + v * 0.7, ra = 0.85 * k;
  K.box(G, -tl * 1.6, tl * 1.6, -tl * 1.6, tl * 1.6, hz - 0.05, hz + 0.25 * k, KRIZ2);              // patka
  K.box(G, -tl / 2, tl / 2, -tl / 2, tl / 2, hz + 0.25 * k, top, KRIZ);                              // svislé rameno
  K.box(G, -ra, ra, -tl / 2, tl / 2, hb - tl / 2, hb + tl / 2, KRIZ);                                // příčné rameno
  K.box(G, -0.16 * k, 0.16 * k, -tl / 2 - 0.05, -tl / 2, hb + tl / 2 + 0.05, hb + tl / 2 + 0.3 * k, TABULKA);   // tabulka nad křížením
}
