// Venkovní termální bazén hotelu Thermal (I. P. Pavlova 2002) na skále nad hotelem. Modelář: modelar-x (8. 12. 2026).
// Terasa na skalní stěně se dvěma bazény (horní plavecký s drahami, dolní rekreační o stupeň níž), dlažba, lehátka,
// slunečníky, zábradlí nad skálou; za bazény čtyřpodlažní budova (2 bloky z dat) s tmavými prosklenými pásy, betonovými
// čely stropů a vínově červenou lemovkou střechy, k silnici nízký vstupní přístavek.
// Podle referenční fotky Alexe (pohled od JV konce bazénů – jen lokální podklad), Commons 01, ortofota ČÚZK a mračna DMP 1G
// (terasa 402,3 m n. m., střecha 419,4, silnice 410,7; voda bez odrazů vymezuje bazény s −19,5…28,5 × t −8…4,5).
// Terén mapy skálu nemá (hladký svah), proto je terasa plošina na kamenné/skalní stěně; výšky mapy z = m n. m. − 388,1
// (navázáno na terén mapy u silnice nad budovou). Vlastní rámec G: +s = JV (az 128°, podél bazénů), +t = SV (k silnici),
// −t = JZ (ke skále a k divákovi mapy).
export default function (M, K) {
  const D = M.data.ram, G = K.ramec(M.ram.x + 1211.9 - D.x, M.ram.y + 1608.4 - D.y, M.g, -0.6632);
  const Z = (z) => z - M.g, PI = Math.PI;
  const DLAZBA = '#cfc9bd', OBRUBA = '#e3ded3', SKALA = '#9a9184', SKALA2 = '#847c70', VODA = '#4b93b6', VODA2 = '#5aa7ab', CARA = '#2f6489';
  const BETON = '#a7a198', BETON_TM = '#8b857c', SKLO = '#2d3339', SKLO2 = '#38434d', VINOVA = '#7a3040', ZABRADLI = '#3b3f44';
  const AWS = [0.4, 1, 0, 0], AWV = [0.15, 1, 0, 0];
  const ter = (s, t) => K.vyskaF(G, s, t);                         // terén mapy relativně k M.g
  const T0 = Z(14.2);                                               // dlažba terasy

  // ---------- pomocné ----------
  const pas = (Q, hrany, h0, h1, inset, col, aw) => {
    const O = inset ? K.odsad(Q, -inset) : Q;
    for (const i of hrany) { const j = (i + 1) % Q.length; K.quad('X', G, [...O[i], h0], [...O[j], h0], [...O[j], h1], [...O[i], h1], col, aw); }
  };
  const minTer = (s0, s1, t0, t1) => { let m = 1e9; for (let s = s0; s <= s1 + 0.01; s += (s1 - s0) / 4) for (let t = t0; t <= t1 + 0.01; t += (t1 - t0) / 4) m = Math.min(m, ter(s, t)); return m; };
  // plošina terasy: kvádr do terénu; kde je terén mapy výš než dlažba (mapa nemá skalní terasu), dlažba kopíruje terén
  const plosina = (s0, s1, t0, t1, col = DLAZBA) => {
    K.box(G, s0, s1, t0, t1, Math.min(T0, minTer(s0, s1, t0, t1)) - 1.0, T0, SKALA, { top: col });
    const ns = Math.max(1, Math.round((s1 - s0) / 2)), nt = Math.max(1, Math.round((t1 - t0) / 2));
    const h = (i, j) => { const S = s0 + (s1 - s0) * i / ns, T = t0 + (t1 - t0) * j / nt; return [S, T, Math.max(T0, ter(S, T) + 0.1)]; };
    for (let i = 0; i < ns; i++) for (let j = 0; j < nt; j++) {
      const a = h(i, j), b = h(i + 1, j), c = h(i + 1, j + 1), d = h(i, j + 1);
      if (Math.max(a[2], b[2], c[2], d[2]) > T0 + 0.01) K.quad('X', G, [a[0], a[1], a[2] + 0.02], [b[0], b[1], b[2] + 0.02], [c[0], c[1], c[2] + 0.02], [d[0], d[1], d[2] + 0.02], col);
    }
  };

  // ---------- terasa: dlažba kolem bazénů (bez stromů mapy) ----------
  for (let s = -48; s <= 34; s += 3) for (let t = -16; t <= 11; t += 3) K.stromyPryc(G, s, t, 2.2);
  plosina(-47, 32, -15, -8.4);                                      // pruh nad skálou
  plosina(-47, -28.5, -8.4, -1.5);                                  // před blokem A
  plosina(-28.5, -19.9, -8.4, 10);                                  // SZ konec bazénů
  plosina(28.9, 32, -8.4, 9);                                       // JV konec
  plosina(-19.9, 28.9, 5.7, 9);                                     // SV pruh (dál je trávník s lehátky = terén)
  // skalní stěna pod terasou (JZ strana a JV čelo): nepravidelné plochy z kamene
  {
    const n = 26, s0 = -47, s1 = 32;
    for (let i = 0; i < n; i++) {
      const a = s0 + (s1 - s0) * i / n, b = s0 + (s1 - s0) * (i + 1) / n;
      const oa = -15.2 - 0.6 * K.hash(i, 3), ob = -15.2 - 0.6 * K.hash(i + 1, 3);
      const ga = Math.min(ter(a, oa - 1), T0) - 1.5, gb = Math.min(ter(b, ob - 1), T0) - 1.5;
      K.quad('X', G, [a, oa, ga], [b, ob, gb], [b, -15, T0 - 0.12], [a, -15, T0 - 0.12], i % 3 ? SKALA : SKALA2);
      if (i % 2) K.box(G.sub((a + b) / 2, oa - 0.2, 0.2 * (K.hash(i, 9) - 0.5)), -1.0, 1.0, -0.6, 0.6, ga, (ga + T0) / 2 - 1 + 2 * K.hash(i, 5), SKALA2);
    }
    for (let i = 0; i < 6; i++) {                                    // JV čelo
      const a = -15 + 24 * i / 6, b = -15 + 24 * (i + 1) / 6, oa = 32.2 + 0.5 * K.hash(i, 7), ob = 32.2 + 0.5 * K.hash(i + 1, 7);
      K.quad('X', G, [oa, b, Math.min(ter(oa + 1, b), T0) - 1.5], [ob, a, Math.min(ter(ob + 1, a), T0) - 1.5], [32, a, T0 - 0.12], [32, b, T0 - 0.12], i % 2 ? SKALA : SKALA2);
    }
  }
  // zábradlí nad skálou: madlo, sloupky a skleněná výplň
  {
    const z = (A, B) => {
      const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ang = Math.atan2(B[1] - A[1], B[0] - A[0]), R = G.sub(A[0], A[1], ang);
      K.box(R, 0, L, -0.05, 0.05, T0 + 1.0, T0 + 1.1, ZABRADLI);
      K.quad('X', R, [0, 0, T0 + 0.1], [L, 0, T0 + 0.1], [L, 0, T0 + 1.0], [0, 0, T0 + 1.0], '#8fa3ad', [0, 1, 0, 0]);
      for (let u = 0; u <= L; u += 2.5) K.box(R, u - 0.05, u + 0.05, -0.05, 0.05, T0, T0 + 1.0, ZABRADLI);
    };
    z([-47, -14.8], [31.8, -14.8]); z([31.8, -14.8], [31.8, 9]);
  }

  // ---------- bazény ----------
  {
    const rim = 0.45;
    // horní plavecký bazén (dráhy podél s)
    const P = { s0: -19.5, s1: 18.6, t0: -7.9, t1: 5.3 }, HV = T0 - 0.2;
    K.box(G, P.s0 - rim, P.s1, P.t0 - rim, P.t0, HV - 0.5, T0 + 0.06, OBRUBA);
    K.box(G, P.s0 - rim, P.s1, P.t1, P.t1 + rim, HV - 0.5, T0 + 0.06, OBRUBA);
    K.box(G, P.s0 - rim, P.s0, P.t0, P.t1, HV - 0.5, T0 + 0.06, OBRUBA);
    K.deska(G, [[P.s0, P.t0], [P.s1, P.t0], [P.s1, P.t1], [P.s0, P.t1]], HV + 0.07, VODA, { aw: AWV });
    for (let k = 1; k <= 4; k++) { const t = P.t0 + (P.t1 - P.t0) * k / 5; K.box(G, P.s0 + 1.5, P.s1 - 1.5, t - 0.12, t + 0.12, HV + 0.07, HV + 0.09, CARA, { aw: AWV }); }
    // dělicí stěna (přepad) a dolní rekreační bazén o stupeň níž
    const R = { s0: 18.6 + rim, s1: 28.5, t0: -7.9, t1: 5.3 };
    K.box(G, 18.6, R.s0, P.t0 - rim, P.t1 + rim, T0 - 1.6, T0 + 0.06, OBRUBA);
    K.deska(G, [[R.s0, R.t0], [R.s1, R.t0], [R.s1, R.t1], [R.s0, R.t1]], T0 - 0.45, VODA2, { aw: AWV });
    // obruba dolního bazénu a schůdky dolů z terasy
    for (const [a, b, c, d] of [[R.s0, R.s1 + rim, R.t0 - rim, R.t0], [R.s0, R.s1 + rim, R.t1, R.t1 + rim], [R.s1, R.s1 + rim, R.t0, R.t1]])
      K.box(G, a, b, c, d, T0 - 0.45, T0 - 0.25, OBRUBA);
    // relaxační lavice a madla v dolním bazénu
    K.box(G, R.s0 + 2, R.s1 - 2, -1.6, -0.6, T0 - 0.8, T0 - 0.4, '#8fc3c3', { aw: AWV });
    for (const t of [-6.5, 3.9]) K.box(G, R.s1 - 0.05, R.s1 + 0.05, t - 0.4, t + 0.4, T0 - 0.45, T0 + 0.5, '#c9cdd0');
  }

  // ---------- lehátka a slunečníky ----------
  {
    const lehatko = (s, t, a = 0) => { const R = G.sub(s, t, a); K.box(R, -0.95, 0.95, -0.32, 0.32, T0, T0 + 0.35, '#f1eee7'); K.box(R, 0.55, 0.95, -0.32, 0.32, T0 + 0.35, T0 + 0.75, '#f1eee7'); };
    const slunecnik = (s, t, col = '#5d4a42') => { K.box(G.sub(s, t), -0.05, 0.05, -0.05, 0.05, T0, T0 + 2.3, '#3a3634'); K.jehlan(G, s, t, 1.6, 0, T0 + 2.0, T0 + 2.6, 8, col, { buf: 'X', rot: PI / 8 }); };
    for (let s = -16; s <= 16; s += 2.6) lehatko(s, -11.6, PI / 2);
    for (let s = -44; s <= -32; s += 2.6) lehatko(s, -6.0, PI / 2);
    for (let s = -12; s <= 24; s += 3.2) lehatko(s, 7.6, -PI / 2);
    for (const [s, t] of [[-13, -12.8], [-3, -12.8], [7, -12.8], [-39, -11], [-24, 6], [2, 7.4], [16, 7.4], [30.3, 6.5]]) slunecnik(s, t);
    // trávník s lehátky na SV (terén mapy): pár slunečníků a lehátek na terénu
    for (const [s, t] of [[6, 13], [14, 15], [22, 12.5], [28, 16]]) {
      const h = ter(s, t); K.box(G.sub(s, t), -0.05, 0.05, -0.05, 0.05, h, h + 2.3, '#3a3634'); K.jehlan(G, s, t, 1.6, 0, h + 2.0, h + 2.6, 8, '#5d4a42', { buf: 'X', rot: PI / 8 });
      for (const d of [-1.3, 1.3]) { const R = G.sub(s + d, t - 1.6, -PI / 2), hh = ter(s + d, t - 1.6); K.box(R, -0.95, 0.95, -0.32, 0.32, hh, hh + 0.35, '#f1eee7'); }
    }
  }

  // ---------- budova (bloky z dat, výšky z laseru) ----------
  {
    const A = [[-55.3, -1.5], [-28.5, -1.5], [-28.5, 8.8], [-55.3, 8.8]];
    const B = [[-37, 8.8], [-10, 8.8], [-10, 19.6], [-37, 19.6]];
    const vsechny = [0, 1, 2, 3];
    const dno = (Q) => Math.min(...Q.map(([s, t]) => ter(s, t))) - 2.5;
    for (const Q of [A, B]) {
      const d0 = Math.min(dno(Q), T0 - 0.5);
      pas(Q, vsechny, d0, Z(18.3), 1.2, SKLO, AWS);                 // přízemí u bazénu (ustoupené)
      for (let k = 0; k < 4; k++) {                                  // sloupy přízemí
        const P0 = Q[k], P1 = Q[(k + 1) % 4], L = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), n = Math.round(L / 6);
        for (let i = 1; i < n; i++) { const u = i / n; K.box(G.sub(P0[0] + (P1[0] - P0[0]) * u, P0[1] + (P1[1] - P0[1]) * u), -0.3, 0.3, -0.3, 0.3, d0, Z(18.3), BETON); }
      }
      pas(Q, vsechny, Z(18.3), Z(19.0), -0.3, BETON);
      pas(Q, vsechny, Z(19.0), Z(22.9), 0.5, SKLO2, AWS);
      pas(Q, vsechny, Z(22.9), Z(23.5), 0, BETON);
      pas(Q, vsechny, Z(23.5), Z(26.9), 0.5, SKLO2, AWS);
      pas(Q, vsechny, Z(26.9), Z(27.5), 0, BETON);
      pas(Q, vsechny, Z(27.5), Z(30.4), 0.8, SKLO, AWS);
      pas(Q, vsechny, Z(30.4), Z(31.3), -0.45, VINOVA);
      K.deska(G, K.odsad(Q, 0.45), Z(31.3), '#b8b3aa', { buf: 'R' });
      // vodorovné ploché části mezi pásy (podlahy lodžií) – aby nebylo vidět dovnitř
      for (const [h, i0, i1] of [[Z(19.0), -0.3, 0.5], [Z(23.5), 0, 0.5], [Z(27.5), 0, 0.8]]) {
        const O0 = K.odsad(Q, -i0), O1 = K.odsad(Q, -i1);
        for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; K.quad('X', G, [...O0[k], h], [...O0[j], h], [...O1[j], h], [...O1[k], h], BETON_TM); }
      }
      // sloupky v prosklení
      for (const [h0, h1, inset] of [[Z(19.0), Z(22.9), 0.45], [Z(23.5), Z(26.9), 0.45], [Z(27.5), Z(30.4), 0.75]])
        for (let k = 0; k < 4; k++) {
          const P0 = Q[k], P1 = Q[(k + 1) % 4], L = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), n = Math.round(L / 2.4), d = [(P1[0] - P0[0]) / L, (P1[1] - P0[1]) / L];
          for (let i = 1; i < n; i++) { const u = L * i / n, s = P0[0] + d[0] * u - d[1] * inset, t = P0[1] + d[1] * u + d[0] * inset; K.box(G.sub(s, t, Math.atan2(d[1], d[0])), -0.06, 0.06, -0.06, 0.06, h0, h1, '#5a5e63'); }
        }
      // technika na střeše
      const sc = (Q[0][0] + Q[2][0]) / 2, tc = (Q[0][1] + Q[2][1]) / 2;
      K.box(G, sc - 3, sc + 3, tc - 2, tc + 2, Z(31.3), Z(32.4), '#8c939a');
    }
    // nízký vstupní přístavek u silnice (laser 412,4)
    const L = [[-24, 19.6], [-6.3, 19.6], [-6.3, 29.2], [-24, 29.2]];
    const dl = Math.min(...L.map(([s, t]) => ter(s, t))) - 1;
    pas(L, [0, 1, 2, 3], dl, Z(23.4), 0.6, SKLO, AWS);
    pas(L, [0, 1, 2, 3], Z(23.4), Z(24.3), -0.2, BETON);
    K.deska(G, K.odsad(L, 0.2), Z(24.3), '#b8b3aa', { buf: 'R' });
  }
}
