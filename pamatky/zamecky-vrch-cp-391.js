// Zámecký vrch 391 („růžový klín“ na rozcestí): lososová fasáda s bílými nárožími, šambránami a zubořezem, dřevěný výklad a kovaný balkon přes
// severní čelo, 2 patra nad parterem, tmavá valbová střecha se dvěma zděnými vikýři k severu. Západní zeď je tmavší růžová, skoro bez oken.
// Podle fotek Commons 01–07, ortofota a půdorysu z dat: dům sahá na západ až k horní ulici, úzký severní přístavek 522011a5 je předsazený výklad s balkonem.
// Laser má jen „vegetační“ body (okap ~20,6, vršek 24,6–25). Východní strana je ve skutečnosti o patro nižší ulice, terén mapy ji zčásti skryje.
// h = výška v m n. m. − 392,6; dům je posunutý o 5,8 m nahoru, o tolik je tu vyhlazený terén mapy výš než skutečná ulice. Nápis vynechán.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const G = K.svet.sub(-OX, -OY, 0, 5.8 - M.g), DNO = M.b - 5.8;                            // s = x, t = y světově, h = m n. m. − 392,6
  // posun hran půdorysu dovnitř o d[i] (0 = štítová zeď): vnitřní obrys mansardy
  const dovnitr = (P, d) => P.map((_, i) => {
    const n = P.length, ln = (j) => { const a = P[j], b = P[(j + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return [a[0] - u[1] * d[j], a[1] + u[0] * d[j], u[0], u[1]]; };
    const p = ln((i + n - 1) % n), q = ln(i), D = p[2] * q[3] - p[3] * q[2]; if (Math.abs(D) < 0.05) return [q[0], q[1]];
    const k = ((q[0] - p[0]) * q[3] - (q[1] - p[1]) * q[2]) / D; return [p[0] + p[2] * k, p[1] + p[3] * k];
  });
  const delka = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), naHrane = (a, b) => G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]));   // rámec hrany: s podél, −t ven
  const strecha = (P, d, h0, h1, col, vrch, zed) => {
    const I = dovnitr(P, d), n = P.length;
    P.forEach((a, i) => { const j = (i + 1) % n; K.quad(d[i] ? 'R' : 'X', G, [...a, h0], [...P[j], h0], [...I[j], h1], [...I[i], h1], d[i] ? (Array.isArray(col) ? col[i] : col) : zed); });
    K.deska(G, I, h1, vrch, { buf: 'R' }); return I;
  };
  const rimsa = (a, b, h, v, k, col) => { const F = naHrane(a, b); K.box(F, -0.02, delka(a, b) + 0.02, -k, 0.02, h, h + v, col); };
  const osy = (a, b, n, o = 0) => { const l = delka(a, b) - 2 * o; return Array.from({ length: n }, (_, i) => o + l * (i + 0.5) / n); };
  const okna = (a, b, poz, rady, sirka, o = {}) => K.okna(G, a, b, { pozice: poz, pocet: poz.length, sirka, rady, sklo: SKLO, ram: BILA, ramS: 0.16, parapet: true, pricle: BILA, ...o });
  const ZED = '#d98d80', ZAP = '#b9685f', BILA = '#ece2d6', STR = '#4a4142', SKLO = '#39414c', RAM = '#5a3330', DREVO = '#9a5a2c', ZAB = '#33302f';
  const P = [[1453.55, 1084.45], [1453.03, 1082.74], [1453.74, 1075.4], [1465.48, 1083.3], [1460.97, 1090.15]];
  const E = 20.7, H1 = 24.8, [Z0, Z1, J, V, S] = P;
  P.forEach((a, i) => { const b = P[(i + 1) % 5]; K.quad('X', G, [...a, DNO], [...b, DNO], [...b, E], [...a, E], i < 2 ? ZAP : ZED); });
  const I = strecha(P, [3.4, 3.4, 0, 3.2, 3.6], E, H1, STR, '#554b4b', '#b8a89c');
  for (const [a, b] of [[Z0, Z1], [Z1, J], [V, S], [S, Z0]]) { rimsa(a, b, 19.75, 0.35, 0.12, BILA); rimsa(a, b, 20.1, 0.55, 0.4, BILA); rimsa(a, b, 20.65, 0.14, 0.55, '#3b3536'); }
  const zuby = (a, b, h) => { const F = naHrane(a, b), l = delka(a, b); rimsa(a, b, h, 0.18, 0.1, BILA); for (let u = 0.25; u < l; u += 0.5) K.box(F, u - 0.12, u + 0.12, -0.08, 0, h - 0.22, h, BILA); };
  zuby(S, Z0, 19.75); zuby(S, Z0, 16.1); zuby(V, S, 19.75); zuby(V, S, 16.1);
  // ===== severní čelo: dřevěný výklad, balkon, 4 osy
  {
    const F = naHrane(S, Z0), l = delka(S, Z0), O4 = [1.75, 3.7, 5.65, 7.6];
    K.box(F, 0.7, l - 0.4, -2.0, 0, DNO, 11.5, DREVO, { top: '#4a3a33' });
    K.okna(F, [0.7, -2.0], [l - 0.4, -2.0], { pozice: [1.6, 4.2, 6.9], pocet: 3, sirka: 2.1, rady: [[7.9, 10.6]], sklo: '#4a5661', ram: '#b87a42', ramS: 0.14, parapet: false, sviti: 0.8 });
    K.box(F, 0.6, l - 0.3, -2.1, 0, 11.5, 11.65, '#4a3a33', { dno: true });
    K.box(F, 0.6, l - 0.3, -2.1, -2.04, 12.6, 12.7, ZAB); for (let u = 0.6; u < l - 0.3; u += 0.3) K.box(F, u, u + 0.05, -2.1, -2.05, 11.65, 12.65, ZAB);
    for (const u of [0.6, l - 0.35]) K.box(F, u, u + 0.05, -2.1, 0, 12.6, 12.7, ZAB);
    K.okna(F, [l - 0.4, -2.0], [l - 0.4, 0], { pocet: 1, sirka: 1.2, rady: [[7.9, 10.6]], sklo: '#4a5661', ram: '#b87a42', ramS: 0.12, parapet: false, sviti: 0.8 });
    okna(S, Z0, O4, [[12.0, 14.5], [16.8, 19.1]], 1.0, { pricle: RAM });
    for (const u of O4) K.box(F, u - 0.7, u + 0.7, -0.16, 0, 14.95, 15.15, BILA);
    for (const u of [0.35, l - 0.35]) K.box(F, u - 0.35, u + 0.35, -0.07, 0, 7.3, 16.1, BILA);
    // zděné vikýře: široký vlevo (dvě okna, segmentová atika), malý vpravo
    const vik = (u0, u1, t, h, okn) => { K.box(F, u0, u1, t, t + 3.6, 20.7, h, ZED, { top: STR }); K.box(F, u0 - 0.12, u1 + 0.12, t - 0.15, t + 3.6, h - 0.05, h + 0.12, BILA, { top: STR }); K.okna(F, [u0, t], [u1, t], { pozice: okn, pocet: okn.length, sirka: 0.75, rady: [[21.5, 23.3]], sklo: SKLO, ram: BILA, ramS: 0.13, parapet: true, pricle: RAM }); };
    vik(1.0, 4.8, 0.7, 24.0, [1.15, 2.65]); vik(6.3, 8.2, 0.9, 23.7, [0.95]);
    K.box(F, 2.4, 3.4, 0.6, 0.9, 24.2, 24.6, BILA);
  }
  // ===== východní strana (dolní ulice): 4 osy, výklad v parteru
  {
    const F = naHrane(V, S), l = delka(V, S), O4 = osy(V, S, 4, 0.5);
    okna(V, S, O4, [[12.0, 14.5], [16.8, 19.1]], 0.95, { pricle: RAM });
    for (const u of O4) K.box(F, u - 0.65, u + 0.65, -0.14, 0, 14.9, 15.1, BILA);
    K.box(F, 0.3, l - 0.3, -0.25, 0, DNO, 9.6, '#7a4326'); K.okna(F, [0.3, -0.25], [l - 0.3, -0.25], { pocet: 3, sirka: 1.7, okraj: 0.5, rady: [[6.6, 8.9]], sklo: SKLO, ram: '#8d5230', ramS: 0.12, parapet: false, sviti: 0.8 });
  }
  // ===== západní strana k ulici: tmavší růžová, dvě řady tmavých oken u jižního konce (fotka 07), mřížovaná okna v parteru
  {
    const l = delka(Z1, J);
    okna(Z1, J, [2.2, 4.3, 6.2], [[12.4, 14.5], [16.8, 18.9]], 0.9, { ram: '#d8a79c', pricle: RAM });
    okna(Z1, J, [3.0, 5.6], [[8.9, 10.8]], 0.9, { ram: '#a85a50', pricle: RAM });
    rimsa(Z1, J, 11.3, 0.2, 0.12, '#cf8f85'); rimsa(Z0, Z1, 11.3, 0.2, 0.12, '#cf8f85'); rimsa(Z1, J, 15.9, 0.16, 0.1, '#cf8f85'); rimsa(Z0, Z1, 15.9, 0.16, 0.1, '#cf8f85');
    const F = naHrane(Z1, J); K.box(F, l - 3.4, l - 1.8, 0.7, 3.6, 20.7, 23.4, ZED, { top: STR }); K.okna(F, [l - 3.4, 0.7], [l - 1.8, 0.7], { pocet: 1, sirka: 0.75, rady: [[21.4, 22.9]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: true });
  }
  const c = I.reduce((a, b) => [a[0] + b[0] / 5, a[1] + b[1] / 5], [0, 0]);
  K.box(G.sub(c[0] - 0.6, c[1] - 1.0, 0.6), -0.7, 0.7, -0.35, 0.35, 24.2, 26.1, '#d9cfc4', { top: '#4e4a45' });
  K.box(G.sub(c[0], c[1]), -0.04, 0.04, -0.04, 0.04, 24.6, 27.0, '#6d7073');
}
