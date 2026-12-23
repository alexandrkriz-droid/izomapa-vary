// Zámecký vrch 390: velký nárožní dům mezi horní a dolní ulicí. Do dolní ulice (V) zaoblená světle modrá fasáda s 10 osami, dlouhým litinovým
// balkonem a výklady, do horní ulice (Z, vidět z mapy) bílá patra nad nízkým modrým přízemím; předsazené SZ křídlo a ustoupená jižní část.
// Tmavá mansarda s řadou bílých štítových vikýřů, na JV nároží věžovitá stříška, u č. p. 391 úzký světlíkový dvůr.
// Podle fotek Commons 01–08, ortofota (vikýře, dvůr, šedá střecha SZ křídla) a laseru (okap ~21,8, vršek mansardy 25,7). Jižní zeď sousedí
// s hotovým domem Split (Tržiště 388) a je bez oken. h = výška v m n. m. − 392,6; dům je posunutý o 6,2 m nahoru, o tolik je v horní ulici
// vyhlazený terén mapy výš než skutečná ulice (římsa pak navazuje na Split); dolní ulice je v mapě výš, parter výkladů je zčásti pod terénem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const G = K.svet.sub(-OX, -OY, 0, 6.2 - M.g), DNO = M.b - 6.2;                            // s = x, t = y světově, h = m n. m. − 392,6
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
  const MODRA = '#a9c0d8', SV = '#dfe5ea', BILA = '#eef0ee', STR = '#4b4a4e', SEDA = '#98a1a8', SKLO = '#424d5a', ZAB = '#7f95ad', TMAVA = '#3a3b40';
  // půdorys z dat, u hranice s č. p. 391 zářez dvora
  const P = [[1452.09, 1076.08], [1449.52, 1070.15], [1450.95, 1069.41], [1451.32, 1062.05], [1469.54, 1062.67], [1471.5, 1064.78], [1471.05, 1073.34], [1470.36, 1075.55], [1465.48, 1083.3], [1461.0, 1080.3], [1459.4, 1072.6], [1456.0, 1072.6], [1455.85, 1076.82], [1453.74, 1075.4]];
  const E = 21.8, H1 = 25.6, n = P.length, h = (i) => [P[i], P[(i + 1) % n]];
  const zapad = [0, 1, 2, 13], vychod = [4, 5, 6, 7], dvur = [8, 9, 10, 11, 12];
  P.forEach((a, i) => { const b = P[(i + 1) % n]; K.quad('X', G, [...a, DNO], [...b, DNO], [...b, E], [...a, E], zapad.includes(i) ? SV : vychod.includes(i) ? MODRA : '#cfd3d4'); });
  strecha(P, P.map((_, i) => (vychod.includes(i) ? 2.0 : zapad.includes(i) ? 1.9 : 0)), E, H1, P.map((_, i) => ([0, 1, 13].includes(i) ? SEDA : STR)), '#6d7175', '#c9cdce');
  for (const i of [...zapad, ...vychod]) { const [a, b] = h(i); rimsa(a, b, 20.75, 0.35, 0.16, BILA); rimsa(a, b, 21.2, 0.6, 0.55, BILA); const F = naHrane(a, b), l = delka(a, b); for (let u = 0.35; u < l - 0.1; u += 0.65) K.box(F, u - 0.12, u + 0.12, -0.4, 0, 20.8, 21.2, BILA); }
  // vikýř se štítem na hraně i ve vzdálenosti u
  const vik = (i, u, sir = 1.05, o = {}) => {
    const F = naHrane(...h(i)), z = o.h ?? 24.0, v = o.v ?? 1.1, t = o.t ?? 0.15;
    K.box(F, u - sir / 2, u + sir / 2, t, 1.9, E, z, BILA);
    K.sedlo(F, u - sir / 2, u + sir / 2, t, 2.3, z, v, SEDA, { osa: 't', presah: 0.15, stit: BILA });
    K.okna(F, [u - sir / 2, t], [u + sir / 2, t], { pocet: 1, sirka: sir * 0.55, rady: [[22.2, z - 0.55]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  };
  // okna s obloukovou suprafenestrou
  const patra = (i, poz, rady, sir) => {
    const [a, b] = h(i), F = naHrane(a, b); okna(a, b, poz, rady, sir);
    for (const u of poz) for (const [, z] of rady) K.profil(F, [u - sir * 0.75, 0], [u + sir * 0.75, 0], [[0, z + 0.22], [sir * 1.5, z + 0.22], [sir * 1.2, z + 0.6], [sir * 0.75, z + 0.78], [sir * 0.3, z + 0.6]], 0.16, BILA, { od: 0 });
  };
  // ===== horní ulice (Z): modré přízemí, dvě bílá patra
  const RZ = [[13.7, 15.9], [17.7, 19.8]];
  for (const i of zapad) { const [a, b] = h(i); rimsa(a, b, DNO, 12.5 - DNO, 0.06, MODRA); rimsa(a, b, 12.5, 0.3, 0.25, BILA); rimsa(a, b, 13.15, 0.14, 0.1, BILA); rimsa(a, b, 16.95, 0.2, 0.14, BILA); }
  const O0 = osy(...h(0), 3, 0.3), O2 = osy(...h(2), 3, 0.2);
  patra(0, O0, RZ, 1.0); patra(2, O2, RZ, 1.05); patra(1, [0.8], RZ, 0.75);
  { const [a, b] = h(0); okna(a, b, O0.slice(1), [[10.0, 11.9]], 1.0, { pricle: '#c9ced2', od: 0.09 }); K.dvere(G, a, b, O0[0], 1.3, 11.9, { h0: 8.6, barva: '#4c2a28', ram: BILA, ramS: 0.2, od: 0.09 }); }
  okna(...h(2), O2, [[10.4, 12.0]], 1.0, { od: 0.09 });
  for (const u of O0) vik(0, u); for (const u of O2) vik(2, u, 1.15);
  // ===== dolní ulice (V): výklady, 1. patro, litinový balkon, 2. a 3. patro
  const RV = [[8.6, 10.6], [13.0, 15.4], [17.4, 19.7]], OV = { 4: [1.45], 5: osy(...h(5), 5, 0.3), 6: [1.15], 7: osy(...h(7), 5, 0.3) };
  for (const i of vychod) {
    const [a, b] = h(i), F = naHrane(a, b), l = delka(a, b);
    patra(i, OV[i], RV.slice(1), 1.0); okna(a, b, OV[i], [RV[0]], 1.0);
    rimsa(a, b, 7.2, 0.3, 0.25, BILA); rimsa(a, b, 16.6, 0.2, 0.14, BILA);
    K.okna(G, a, b, { pocet: Math.max(1, Math.round(l / 2.9)), sirka: Math.min(2.0, l * 0.6), okraj: 0.5, rady: [[2.2, 6.4]], sklo: '#4a5560', ram: BILA, ramS: 0.16, parapet: false, sviti: 0.85 });
    K.box(F, -0.1, l + 0.1, -1.0, 0, 11.8, 12.0, BILA, { dno: true }); K.box(F, -0.1, l + 0.1, -1.0, -0.94, 12.9, 13.0, ZAB); for (let u = 0; u < l; u += 0.35) K.box(F, u, u + 0.12, -1.0, -0.95, 12.0, 12.95, ZAB);
    for (const u of OV[i]) K.box(F, u - 0.65, u - 0.4, -0.75, 0, 11.2, 11.8, BILA);
  }
  OV[5].forEach((u, k) => vik(5, u, k === 4 ? 1.4 : 1.05, k === 4 ? { h: 25.0, v: 1.6, t: 0 } : {})); OV[7].forEach((u, k) => vik(7, u, k === 4 ? 1.3 : 1.05, k === 4 ? { h: 24.6, v: 1.5, t: 0 } : {}));
  vik(5, 1.0, 1.7, { h: 25.4, v: 2.0, t: 0 });
  // ===== JV nároží: strmá komolá stříška, na střeše světlík, komíny a nástavba
  K.jehlan(G, 1469.3, 1064.6, 2.1, 0.95, E, 28.2, 4, TMAVA, { rot: Math.PI / 4 + 0.03, vicko: '#5a5c60' }); vik(4, 1.45, 1.2, { h: 24.3, v: 1.3, t: 0 });
  K.box(G, 1460.8, 1465.2, 1064.2, 1069.6, H1 - 0.1, H1 + 0.7, '#c3cace', { top: '#a9b6bf' });
  for (const [x, y, a, b, v] of [[1458.4, 1070.6, 1.6, 0.8, 1.8], [1467.0, 1069.8, 0.8, 1.6, 1.8], [1457.0, 1063.2, 1.6, 0.7, 1.9], [1464.2, 1078.0, 0.8, 1.4, 1.5]]) { K.box(G, x - a / 2, x + a / 2, y - b / 2, y + b / 2, H1 - 0.3, H1 + v, '#b9c6d2', { top: '#55575b' }); }
  // okna do dvora
  okna(...h(10), [1.7], [[14.0, 15.6], [17.9, 19.5]], 0.9, { ram: null, parapet: false }); okna(...h(9), [2.0, 5.2], [[14.0, 15.6], [17.9, 19.5]], 0.9, { ram: null, parapet: false });
}
