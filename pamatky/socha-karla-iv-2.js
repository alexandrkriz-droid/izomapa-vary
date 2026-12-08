// Barokní socha Karla IV. (1739?, snad O. J. Wenda) na průčelí Městské knihovny v ul. I. P. Pavlova, Karlovy Vary. Modelář: modelar-g.
// Pískovcová postava (~2 m) s korunou, říšským jablkem v pravé ruce, dvěma knihami pod levou paží a hermelínovým pláštěm,
// na konzole s kartuší (reliéf Karla IV. na lovu) mezi okny 1. patra úzkého severozápadního průčelí knihovny.
// Budova sama zůstává z dat (oids prázdné); model přidá jen konzolu a sochu na zeď nejbližší budovy.
// Herní cíl („Najdi Karla IV.“): průčelí míří na SZ, od JZ (pohled mapy) je vidět skoro z boku. Socha je proto zvětšená
// ~1,25×, vysunutá na mírně hlubší konzole a pootočená o 35° k jihozápadu, aby byla od JZ čitelná jako postava.
// Podle fotek z Commons (06, 10 průčelí a výška; 01, 07, 08, 09 socha a konzola) a ortofota (bod posunut na střed průčelí).
export default function (M, K) {
  const KAMEN = '#aaa394', KAMEN2 = '#928b7b', KAMEN3 = '#bab4a6';

  // ---------- zeď: nejbližší hrana okolní budovy k bodu (polygon proti směru hodin, vnějšek vpravo) ----------
  let best = 1e9, A = null, B = null;
  for (const o of M.okoli) {
    const P = o.p || o;
    for (let j = 0; j < P.length; j++) {
      const a = P[j], b = P[(j + 1) % P.length], dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy;
      if (L2 < 4) continue;
      const u = Math.max(0, Math.min(1, ((M.bod[0] - a[0]) * dx + (M.bod[1] - a[1]) * dy) / L2));
      const d = Math.hypot(a[0] + dx * u - M.bod[0], a[1] + dy * u - M.bod[1]);
      if (d < best) { best = d; A = a; B = b; }
    }
  }
  if (!A) return;
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), e = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [e[1], -e[0]];   // n = ven
  const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2;
  const aW = Math.atan2(n[0], -n[1]);                                     // rámec u zdi: líc (−t) = ven ze zdi
  const W = K.ramec(mx, my, M.g, aW);
  const zg = K.vyskaF(W, 0, -0.6);                                        // chodník před průčelím

  // ---------- konzola s kartuší (5,2–6,7 m nad chodníkem) ----------
  const h0 = zg + 5.2;
  K.box(W, -0.18, 0.18, -0.45, 0.1, h0, h0 + 0.3, KAMEN2);
  K.box(W, -0.32, 0.32, -0.6, 0.1, h0 + 0.3, h0 + 0.75, KAMEN);
  K.box(W, -0.24, 0.24, -0.64, -0.6, h0 + 0.38, h0 + 0.7, KAMEN2);        // reliéf v kartuši
  K.box(W, -0.42, 0.42, -0.75, 0.1, h0 + 0.75, h0 + 1.25, KAMEN);
  K.box(W, -0.5, 0.5, -0.85, 0.1, h0 + 1.25, h0 + 1.45, KAMEN3);           // deska pod sochou
  const zB = h0 + 1.45;

  // ---------- socha, pootočená k divákovi mapy ----------
  const sm = [1, -1].map((sg) => { const a = aW + sg * 0.6; return [sg, -(Math.sin(a) * -Math.SQRT1_2 + -Math.cos(a) * -Math.SQRT1_2)]; }).sort((p, q) => p[1] - q[1])[0][0];
  const G = K.ramec(...W.xy(0, -0.45), M.g, aW + sm * 0.6);
  const k = 2.5 / 1.8;
  const P = (s, t, v) => [s * k, t * k, zB + v * k];
  const T = (a, b, w, d, c = KAMEN) => K.tram(G, P(...a), P(...b), w * k, d * k, c);
  K.jehlan(G, 0, 0, 0.3 * k, 0.22 * k, zB, zB + 0.95 * k, 8, KAMEN, { buf: 'X', rot: Math.PI / 8 });   // šat
  K.box(G, -0.34 * k, 0.3 * k, -0.05 * k, 0.2 * k, zB + 0.05 * k, zB + 1.4 * k, KAMEN2);             // hermelínový plášť vzadu
  T([-0.3, -0.1, 0.25], [-0.24, -0.05, 1.3], 0.12, 0.2, KAMEN3);                                       // cíp pláště přes levý bok
  K.box(G, -0.19 * k, 0.19 * k, -0.13 * k, 0.13 * k, zB + 0.92 * k, zB + 1.42 * k, KAMEN);            // trup
  K.box(G, -0.27 * k, 0.27 * k, -0.12 * k, 0.17 * k, zB + 1.3 * k, zB + 1.45 * k, KAMEN3);            // hermelínový límec
  K.box(G, -0.1 * k, 0.1 * k, -0.1 * k, 0.1 * k, zB + 1.45 * k, zB + 1.7 * k, KAMEN3);                // hlava
  K.box(G, -0.07 * k, 0.07 * k, -0.14 * k, -0.08 * k, zB + 1.42 * k, zB + 1.55 * k, KAMEN2);          // vous
  K.jehlan(G, 0, 0, 0.12 * k, 0.14 * k, zB + 1.68 * k, zB + 1.84 * k, 8, KAMEN2, { buf: 'X' });       // koruna
  T([0, 0, 1.84], [0, 0, 1.95], 0.04, 0.04, KAMEN2);
  T([0.24, 0, 1.38], [0.32, -0.12, 1.12], 0.1, 0.1);                       // pravá paže
  T([0.32, -0.12, 1.12], [0.3, -0.24, 1.32], 0.09, 0.09);                  // předloktí vzhůru
  K.koule(G, 0.3 * k, -0.25 * k, zB + 1.32 * k, 0.08 * k, KAMEN3);          // říšské jablko
  T([0.3, -0.25, 1.48], [0.3, -0.25, 1.58], 0.03, 0.03, KAMEN3);
  T([-0.24, 0, 1.38], [-0.3, -0.06, 1.0], 0.1, 0.1);                       // levá paže
  K.box(G, -0.42 * k, -0.2 * k, -0.2 * k, 0.04 * k, zB + 0.88 * k, zB + 1.08 * k, KAMEN3);            // dvě knihy pod paží
}
