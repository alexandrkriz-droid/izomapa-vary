// Interhotel Central, Divadelní náměstí 253: velký hotel z doby kolem 1900 na severovýchodní straně Divadelního náměstí,
// mezi oranžovým domem s nárožní věžičkou (SV, oid 64892805) a řadou domů čp. 2132 (JZ, žlutý dům s vikýři).
// Krémové průčelí do parku (k SZ) o 13 osách: parter s pásovou bosáží a tyrkysovým vstupem uprostřed, 4 patra oken s tyrkysovými
// rámy (v 1. a 2. patře okrové obloučkové šambrány, krajní osy s balkony s bílou balustrádou, uprostřed tyrkysové kovové balkony),
// řada 10 tmavých kruhových medailonů pod 4. patrem, hlavní římsa, nad ní podstřešní lodžie se sloupky mezi krajními pavilony
// a tmavá korunní římsa (~25 m). Nízká valbová střecha z měděného plechu (zelená patina) s malými vikýři a tmavou bubnovou věžičkou
// se zábradlím a stožárem. Za průčelím úzké JZ křídlo podél sousední řady (vzadu nižší s plochou střechou).
// Podle fotek z Commons 01–05 (průčelí čelně), 06–08 (šikmo), ortofota (měděná valba, věžička) a laseru DMP 1G (vršek ~411–413 m n. m.,
// tj. ~29 m nad ulicí ~382 m; medián v podkladu je zkreslený svahem). Výšky podle fotek (šířka průčelí 33,3 m) od chodníku před průčelím.
// Rámec G: počátek v S rohu průčelí, s podél ulice k JZ rohu (0..33,3), t dovnitř bloku (k JV), h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1488.04, 791.4), C2 = w(1466.02, 766.39), ANG = Math.atan2(C2[1] - O[1], C2[0] - O[0]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(2), ul(16), ul(31)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 33.32, D = 14.85;

  const ZED = '#ebe4cf', STUK = '#f5f1e6', SOKL = '#a39b8c', OKR = '#d3b66c', TYRK = '#4a8b87', SKLO = '#36474f', SKLO2 = '#2b363d';
  const MED = '#6fa192', MED2 = '#64917f', TMAVA = '#56544f', ZADNI = '#e2dbc6', PLOCHA = '#8a8c88';
  const EP = 5.3, E1 = 21.6, E = 25.3;                                   // parter, hlavní římsa, korunní římsa nad lodžií

  // ořez polygonu polorovinou a·s + b·t <= c (Sutherland–Hodgman)
  const orez = (P, a, b, c) => {
    const out = [], f = (q) => a * q[0] + b * q[1] - c;
    for (let i = 0; i < P.length; i++) {
      const A = P[i], B = P[(i + 1) % P.length], fa = f(A), fb = f(B);
      if (fa <= 0) out.push(A);
      if ((fa < 0 && fb > 0) || (fa > 0 && fb < 0)) { const k = fa / (fa - fb); out.push([A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]); }
    }
    return out;
  };

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  const PRED = orez(P, 0, 1, D), KRIDLO = orez(P, 0, -1, -D + 0.05), KR1 = orez(KRIDLO, 0, 1, 24), KR2 = orez(KRIDLO, 0, -1, -24);

  // ===== hmoty
  K.hranol(G, P, DNO, 0.6, SOKL, { vicko: false });
  K.hranol(G, orez(PRED, 0, -1, -1.3), 0.6, E, ZED, { vicko: PLOCHA });      // přední trakt za lodžií
  K.hranol(G, PRED, 0.6, E1, ZED, { vicko: PLOCHA });                         // přední trakt do hlavní římsy
  K.hranol(G, KR1, 0.6, E, ZADNI, { vicko: PLOCHA });                         // JZ křídlo
  K.hranol(G, KR2, 0.6, E - 2.2, ZADNI, { vicko: PLOCHA });                   // konec křídla nižší, plochá střecha
  K.rimsa(G, KR2, E - 2.6, 0.4, 0.25, TMAVA);
  for (const [s0, s1] of [[0, 5.7], [L - 5.0, L]]) K.box(G, s0, s1, 0, 1.4, E1, E, ZED);   // krajní pavilony lodžie
  const PAS = [[0, 0], [L, 0], [L, 1.5], [0, 1.5]];                          // římsy jen v průčelí a krátce za roh
  K.rimsa(G, PAS, EP - 0.5, 0.5, 0.2, STUK);
  K.rimsa(G, PAS, E1 - 0.9, 0.9, 0.45, STUK);                                 // hlavní římsa (s vlysem)
  K.rimsa(G, [[0, 0], [L, 0], [L, D], [0, D]], E - 0.6, 0.6, 0.55, TMAVA);    // korunní římsa
  K.rimsa(G, KR1, E - 0.6, 0.6, 0.4, TMAVA);

  // ===== střecha: nízká měděná valba předního traktu, sedlo nad křídlem
  K.valba(G, 0, L, 0, D, E, 4.2, MED, { presah: 0.45 });
  const kb = KR1.map((q) => q[0]), s0k = Math.min(...kb) + 0.3, s1k = Math.max(...kb.filter((s) => s < L - 0.5), 31.4);
  K.sedlo(G, s0k, Math.min(s1k, 31.8), D - 1, 24, E, 2.6, MED2, { osa: 't', valba: [0, true], presah: 0.3 });
  // malé obloučkové vikýře na přední ploše
  for (const s of [6.2, 11.0, 16.6, 22.2, 27.1]) {
    K.box(G, s - 0.7, s + 0.7, 1.4, 2.6, E, E + 1.2, MED2, { top: MED2 });
    K.okna(G, [s - 0.7, 1.35], [s + 0.7, 1.35], { pocet: 1, sirka: 0.8, rady: [[E + 0.15, E + 0.85]], oblouk: 'seg', sklo: SKLO2, ram: null, parapet: false });
  }
  // bubnová věžička se zábradlím a stožárem (podle ortofota za hřebenem uprostřed)
  const VS = 16.4, VT = 10.4;
  K.valec(G, VS, VT, 2.0, E + 1.5, E + 5.6, 14, '#3e3d3a');
  K.rimsa(G, Array.from({ length: 14 }, (_, i) => [VS + Math.cos(i / 14 * Math.PI * 2) * 2.0, VT + Math.sin(i / 14 * Math.PI * 2) * 2.0]), E + 5.6, 0.2, 0.15, '#4b4a46');
  K.jehlan(G, VS, VT, 1.9, 1.3, E + 5.8, E + 6.3, 14, '#4b4a46', { buf: 'X' });
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; K.box(G.sub(VS + Math.cos(a) * 1.95, VT + Math.sin(a) * 1.95), -0.04, 0.04, -0.04, 0.04, E + 5.8, E + 6.7, '#2f3134'); }
  K.box(G, VS - 0.06, VS + 0.06, VT - 0.06, VT + 0.06, E + 5.8, E + 10.0, '#c9c9c4');
  for (const s of [7.0, 26.3]) { K.box(G, s - 0.1, s + 0.1, 0.1, 0.3, E, E + 1.3, '#d8d2c2'); K.koule(G, s, 0.2, E + 1.3, 0.2, '#d8d2c2'); }   // makovice na římse

  // ===== průčelí do parku
  const A = [0, 0], B = [L, 0];
  const VNITR = Array.from({ length: 11 }, (_, i) => 16.65 + (i - 5) * 2.1), OSY = [2.6, ...VNITR, L - 2.6];
  K.pasy(G, A, B, 0.6, EP - 0.5, 0.55, K.sv(ZED, 0.9));                       // pásová bosáž parteru
  K.okna(G, A, B, { pozice: OSY.filter((u, i) => i !== 6), pocet: 12, sirka: 1.4, rady: [[1.2, 4.2]], sklo: SKLO2, ram: STUK, ramS: 0.12, parapet: false, sviti: 0.7 });
  K.dvere(G, A, B, 16.65, 2.4, 3.9, { barva: TYRK, ram: OKR, ramS: 0.3 });     // vstup
  K.box(G, 14.8, 18.5, -1.6, 0, 4.1, 4.5, '#2f4f4a');                         // stříška nad vstupem
  // okna pater: 1. a 2. patro s okrovou šambránou, 3. a 4. patro s bílou
  K.okna(G, A, B, { pozice: OSY, pocet: 13, sirka: 1.15, rady: [[6.2, 8.5], [10.3, 12.6]], oblouk: 'seg', sklo: SKLO, ram: OKR, ramS: 0.17, parapet: true, pricle: TYRK });
  K.okna(G, A, B, { pozice: OSY, pocet: 13, sirka: 1.1, rady: [[14.2, 16.2], [18.1, 19.9]], sklo: SKLO, ram: STUK, ramS: 0.12, parapet: true, pricle: TYRK });
  for (const u of VNITR.slice(0, 10)) {                                      // medailony
    const g = G.sub(u, 0, 0, 0), n = 10;
    for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2; K.tri('X', g, [0, -0.08, 17.2], [Math.cos(a0) * 0.5, -0.08, 17.2 + Math.sin(a0) * 0.5], [Math.cos(a1) * 0.5, -0.08, 17.2 + Math.sin(a1) * 0.5], '#5a554d'); }
  }
  // krajní osy: balkony s bílou balustrádou v 1. a 2. patře, tyrkysový balkon ve 3. a 4. patře
  for (const u of [OSY[0], OSY[12]]) {
    for (const h of [6.0, 10.1]) { K.box(G, u - 1.1, u + 1.1, -0.8, 0, h - 0.25, h, STUK); K.balustrada(G, [u - 1.0, -0.7], [u + 1.0, -0.7], h, 0.85, STUK, { krok: 0.3 }); }
    for (const h of [14.0, 17.9]) { K.box(G, u - 0.9, u + 0.9, -0.7, 0, h - 0.2, h, STUK); K.box(G, u - 0.9, u + 0.9, -0.72, -0.66, h, h + 0.95, K.mix(TYRK, '#2f3134', 0.3)); }
  }
  // tyrkysové kovové balkony uprostřed (1. patro dlouhý, 2. patro po osách)
  K.box(G, VNITR[0] - 0.8, VNITR[10] + 0.8, -0.9, 0, 5.75, 6.0, STUK);
  K.box(G, VNITR[0] - 0.8, VNITR[10] + 0.8, -0.92, -0.86, 6.0, 6.95, K.mix(TYRK, '#2f3134', 0.35));
  for (const i of [0, 2, 4, 5, 6, 8, 10]) {
    const u = VNITR[i];
    K.box(G, u - 0.85, u + 0.85, -0.65, 0, 9.9, 10.1, STUK);
    K.box(G, u - 0.85, u + 0.85, -0.67, -0.61, 10.1, 11.0, K.mix(TYRK, '#2f3134', 0.35));
    if (i % 4 === 0) { K.box(G, u - 0.8, u + 0.8, -0.6, 0, 13.9, 14.1, STUK); K.box(G, u - 0.8, u + 0.8, -0.62, -0.56, 14.1, 15.0, K.mix(TYRK, '#2f3134', 0.35)); }
  }
  K.pilastry(G, A, B, [5.0, L - 5.0], 0.5, 0.15, EP, E1 - 0.9, STUK);         // lizény krajních os
  // ===== podstřešní lodžie se sloupky
  K.box(G, 5.7, L - 5.0, 1.25, 1.4, E1, E - 0.6, '#5c6166');                  // zadní stěna lodžie (stín)
  K.okna(G, [5.7, 1.24], [L - 5.0, 1.24], { pocet: 11, sirka: 1.0, rady: [[E1 + 0.4, E1 + 2.4]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.5 });
  K.box(G, 5.7, L - 5.0, 0, 1.4, E1, E1 + 0.15, STUK);
  K.balustrada(G, [5.7, 0.12], [L - 5.0, 0.12], E1, 0.9, STUK, { krok: 0.45 });
  K.sloupy(G, [5.7, 0.35], [L - 5.0, 0.35], 12, E1, E - 0.6, 0.18, STUK);
  K.box(G, 5.7, L - 5.0, 0, 1.4, E - 1.2, E - 0.6, ZED);                      // kladí
  for (const [s0, s1] of [[0, 5.7], [L - 5.0, L]]) K.okna(G, [s0, 0], [s1, 0], { pocet: 1, sirka: 1.0, rady: [[E1 + 0.4, E1 + 2.4]], sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false, pricle: TYRK });

  // ===== boční a zadní stěny: k sousedům bez oken, do dvora a ke svahu prostá okna
  const RADY = [[1.4, 3.4], [6.2, 8.2], [10.3, 12.3], [14.2, 16.2], [18.1, 19.9], [22.0, 23.6]];
  for (const e of K.hrany(G, P)) {
    if (e.L < 3 || e.n[1] < -0.9) continue;                                   // průčelí řešeno zvlášť
    const ms = (e.A[0] + e.B[0]) / 2;
    if (Math.abs(e.n[0]) > 0.8 && (ms < 2 || ms > 29)) continue;              // štítové zdi k sousedům (oranžový dům, řada 2132)
    const [mx, my] = G.xy((e.A[0] + e.B[0]) / 2 + e.n[0] * 2, (e.A[1] + e.B[1]) / 2 + e.n[1] * 2), tz = K.vyska(mx, my) - G.z;
    const top = (e.A[1] + e.B[1]) / 2 > 24 ? E - 2.6 : E - 1;
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: RADY.filter(([h0, h1]) => h0 > tz + 0.6 && h1 < top), sklo: SKLO, ram: null, parapet: false });
  }
  K.box(G, 3.0, 3.8, 12.0, 12.8, E + 1.0, E + 3.6, ZADNI, { top: '#4e4a45' });   // komíny
  K.box(G, 29.0, 29.8, 12.5, 13.3, E + 0.8, E + 3.4, ZADNI, { top: '#4e4a45' });
}
