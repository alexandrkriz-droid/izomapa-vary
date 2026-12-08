// Pomník Ludwiga van Beethovena, Karlovy Vary (1929, Hugo Uher), u Teplé mezi hotelem Richmond a Poštovním dvorem. Modelář: modelar-g.
// Světlá žulová architektura na půlkruhovém půdorysu, lícem k WJZ (k dlážděnému prostranství): široké schodiště, po stranách
// dva hranolové pilíře s bronzovými reliéfy (dnes repliky), od nich prohnutá křídla zábradlí s okénky k vysokému válcovému
// podstavci s nápisem BEETHOVEN a na něm bronzová socha (2× nadživotní, ~3,6 m) kráčejícího skladatele ve vlajícím plášti,
// pravá ruka sevřená v pěst na hrudi. Socha je herní cíl: zelená patina proti světlé žule, stromy v průhledu k JZ odebrány.
// Podle fotek z Commons (01, 05–09 celek, 04 a 10 socha a podstavec) a ortofota (bod posunut ~0,9 m na podstavec).
export default function (M, K) {
  const ZULA = '#d3cfc4', ZULA2 = '#bdb8ac', ZULA3 = '#e0ddd4';
  const BRONZ = '#5d8a7a', BRONZ2 = '#4c7466', BRONZ3 = '#6c9a89', RELIEF = '#5a5148';
  const G = K.F.sub(0, 0, -0.99);                                            // −t = líc k WJZ (podle ortofota)

  // ---------- terén: architektura ve výšce nejnižšího místa před schody ----------
  const body = [[-6, -3.4], [6, -3.4], [-6, 3], [6, 3], [0, 3.5], [0, -3.4]];
  const zz = body.map(([s, t]) => K.vyskaF(G, s, t)), zmin = Math.min(...zz), z = zmin + 0.05;
  const dno = zmin - 0.8;
  K.stromyPryc(G, 0, 0, 7.5);
  const kd = K.F.kDivakovi;
  for (const d of [9, 13, 17, 21]) K.stromyPryc(K.F, kd[0] * d, kd[1] * d, 4.5);

  // ---------- terasa: půlkruhový půdorys za schody ----------
  const Tccw = [];                                                           // proti směru hodin: zprava přes zadní oblouk doleva
  for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; Tccw.push([Math.cos(a) * 6, -1.2 + Math.sin(a) * 4.6]); }
  K.hranol(G, Tccw, dno, z + 1.0, ZULA2, { vicko: ZULA3 });

  // ---------- schodiště: 6 stupňů po celé šířce mezi pilíři ----------
  const S = G.sub(0, 0, Math.PI / 2);                                        // s' = t (dozadu), t' = −s
  K.schody(S, -3.4, -1.2, -4.55, 4.55, z, z + 1.0, 6, ZULA);
  K.box(G, -4.55, 4.55, -3.4, -1.2, dno, z, ZULA2);

  // ---------- pilíře s reliéfy ----------
  for (const sg of [-1, 1]) {
    const s0 = sg < 0 ? -6.0 : 4.55, s1 = sg < 0 ? -4.55 : 6.0;
    K.box(G, s0, s1, -3.4, -1.2, dno, z + 1.0, ZULA2);                      // líc schodnice
    K.box(G, s0 + 0.05, s1 - 0.05, -3.35, -1.85, z, z + 2.85, ZULA);        // pilíř
    K.box(G, s0 - 0.03, s1 + 0.03, -3.4, -1.8, z + 2.7, z + 2.95, ZULA3);   // krycí deska
    const sm = (s0 + s1) / 2;
    K.box(G, sm - 0.38, sm + 0.38, -3.4, -3.35, z + 0.85, z + 2.45, RELIEF);  // reliéfní deska
    K.box(G, sm - 0.08, sm + 0.08, -3.43, -3.4, z + 1.25, z + 2.25, BRONZ2);  // naznačená postava
  }

  // ---------- prohnutá křídla zábradlí s okénky ----------
  const kridlo = (sg) => {
    const P0 = [sg * 4.6, -1.6], C = [sg * 2.4, -1.4], P1 = [sg * 0.75, 0.2], pts = [];
    for (let i = 0; i <= 8; i++) { const u = i / 8, v = 1 - u; pts.push([v * v * P0[0] + 2 * u * v * C[0] + u * u * P1[0], v * v * P0[1] + 2 * u * v * C[1] + u * u * P1[1]]); }
    return pts;
  };
  const h = z + 1.0;
  for (const sg of [-1, 1]) {
    const p = kridlo(sg);
    for (let i = 0; i + 1 < p.length; i++) {
      const A = p[i], B = p[i + 1];
      K.tram(G, [A[0], A[1], h + 0.2], [B[0], B[1], h + 0.2], 0.32, 0.4, ZULA);      // sokl
      K.tram(G, [A[0], A[1], h + 0.92], [B[0], B[1], h + 0.92], 0.38, 0.18, ZULA3);  // madlo
      K.tram(G, [A[0], A[1], h + 0.4], [A[0], A[1], h + 0.84], 0.26, 0.22, ZULA);    // sloupek mezi okénky
    }
  }

  // ---------- podstavec s nápisem ----------
  const ps = 0, pt = 0.55;
  K.rotace(G, ps, pt, h, [[0.95, 0], [0.95, 0.25], [0.82, 0.35], [0.78, 0.4]], 12, ZULA2, { buf: 'X' });
  K.valec(G, ps, pt, 0.74, h + 0.4, h + 2.2, 12, ZULA);
  K.box(G.sub(ps, pt), -0.5, 0.5, -0.76, -0.66, h + 1.75, h + 1.95, ZULA2);   // plastický nápis (pásek)
  K.rotace(G, ps, pt, h + 2.2, [[0.78, 0], [0.86, 0.12], [0.86, 0.25], [0.8, 0.3]], 12, ZULA3, { buf: 'X' });
  const B0 = h + 2.5;

  // ---------- socha: kráčející Beethoven ve vlajícím plášti (~3,6 m) ----------
  const Q = G.sub(ps, pt, 0), k = 3.6 / 1.8;
  const P = (s, t, v) => [s * k, t * k, B0 + v * k];
  const Tr = (a, b, w, d, c = BRONZ) => K.tram(Q, P(...a), P(...b), w * k, d * k, c);
  K.box(Q, -0.3 * k, 0.3 * k, -0.25 * k, 0.25 * k, B0, B0 + 0.05 * k, BRONZ2);                    // plinta
  Tr([0.09, -0.12, 0.05], [0.08, -0.02, 0.85], 0.11, 0.12, BRONZ2);                                 // pravá noha nakročená vpřed
  Tr([-0.09, 0.14, 0.05], [-0.08, 0.02, 0.85], 0.11, 0.12, BRONZ2);                                 // levá noha vzadu
  K.jehlan(Q, 0, 0.02 * k, 0.3 * k, 0.2 * k, B0 + 0.45 * k, B0 + 1.3 * k, 8, BRONZ, { buf: 'X' });  // šosy kabátu
  K.box(Q, -0.19 * k, 0.19 * k, -0.12 * k, 0.13 * k, B0 + 0.95 * k, B0 + 1.45 * k, BRONZ);         // trup
  K.box(Q, -0.24 * k, 0.24 * k, -0.1 * k, 0.15 * k, B0 + 1.33 * k, B0 + 1.47 * k, BRONZ3);         // ramena, límec
  Tr([-0.1, 0.16, 1.42], [-0.3, 0.5, 0.6], 0.3, 0.07, BRONZ3);                                     // plášť vlající dozadu a vlevo
  Tr([-0.2, 0.12, 1.36], [-0.3, 0.2, 0.7], 0.08, 0.16, BRONZ3);                                     // cíp pláště u levého boku
  K.box(Q, -0.1 * k, 0.1 * k, -0.1 * k, 0.1 * k, B0 + 1.47 * k, B0 + 1.7 * k, BRONZ3);             // hlava
  K.box(Q, -0.13 * k, 0.13 * k, -0.03 * k, 0.16 * k, B0 + 1.55 * k, B0 + 1.76 * k, BRONZ2);        // rozevláté vlasy
  Tr([0.22, 0, 1.38], [0.2, -0.12, 1.12], 0.09, 0.09);                                              // pravá paže
  Tr([0.2, -0.12, 1.12], [0.04, -0.16, 1.28], 0.08, 0.08);                                          // předloktí k hrudi
  K.box(Q, -0.02 * k, 0.1 * k, -0.22 * k, -0.12 * k, B0 + 1.23 * k, B0 + 1.35 * k, BRONZ3);        // pěst
  Tr([-0.22, 0, 1.38], [-0.26, -0.02, 0.85], 0.09, 0.09);                                           // levá paže podél těla
}
