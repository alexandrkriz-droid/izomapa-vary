// Zahradní 1044: krémově bílá historizující vila ve svahu nad domy 734 a 719, volně stojící. Asi 4 podlaží a podkroví, ve dvou patrech
// dvojice velkých zasklených půlkruhových arkád, na V a JV; členitá břidlicová střecha: strmá hlavní valba (hřeben ~38,5) a do všech stran
// nižší sedla s bílými štíty, věžička s kuželem na Z, terasa na S nároží, patrové lodžie na J nároží, bílé komíny a štíhlé sloupkové
// nástavce, na JV boku vínově červená dřevěná konstrukce balkonů. Podle fotek 039, 104, 105, thermal 05, ortofota a laseru DMP 1G
// (jednotlivé body střechy). Zadní JZ strana (hlavní pohled mapy) je podle orta, okna odhad: 3–4 podlaží nad parkovištěm.
// Rámec G: s podél SV průčelí od V rohu k SZ, t k JZ (do svahu, k parkovišti). Výšky h jsou přímo výšky mapy (terén mapy tu s laserem
// souhlasí: před průčelím ~10, vzadu ~15 m).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1006.6, 1433.15), Q = w(997.6, 1448.18), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]);
  const G = K.svet.sub(O[0], O[1], ANG, -M.g), DNO = Math.min(M.b, 6);
  const ZED = '#ece6d6', BILA = '#f7f4ec', SOKL = '#a9a294', BRID = '#4a4d53', BRID2 = '#5a5c60', SKLO = '#3b4552', SKLO2 = '#566470', CERV = '#6e3530', TER = '#b98a78', KOM = '#e8e2d5', ZAB = '#7e96a3';
  const E = 30.4, L = 17.5, D = 17.7;
  const SK = (o) => ({ sklo: SKLO, ram: BILA, ramS: 0.18, pricle: BILA, parapet: false, ...o });
  // ===== hmoty podle půdorysu z dat
  const trup = [[0, 2.7], [12, 2.7], [12, 3.5], [17.5, 3.5], [17.5, 8.7], [17.3, 8.7], [17.3, D], [0.5, D], [0.5, 8.5], [0, 8.5]];
  const teleso = (P, h, o = {}) => { K.hranol(G, P, DNO, 13, SOKL, { vicko: false }); K.hranol(G, P, 13, h, ZED, { vicko: o.v || BRID, vickoBuf: 'R' }); };
  teleso(trup, E);
  teleso([[5.6, 0], [12, 0], [12, 3], [5.6, 3]], E);                                     // střední rizalit průčelí
  teleso([[0, 0], [5.6, 0], [5.6, 3], [0, 3]], 28.6);                                    // V nároží
  teleso([[12, 0], [17.5, 0], [17.5, 3.6], [12, 3.6]], 26.0, { v: '#6d7478' });          // terasa na S nároží
  teleso([[7.3, D - 0.2], [10.55, D - 0.2], [10.55, 20.3], [7.3, 20.3]], 27.8);          // zadní přístavek
  teleso([[14.35, 14.8], [18.3, 14.8], [18.3, 18.9], [14.35, 18.9]], 31.2);              // Z nárožní těleso
  const obrys = [[0, 0], [17.5, 0], [17.5, 8.7], [17.3, D], [0.5, D], [0.4, 8.5]];
  for (const h of [15.0, 19.7, 24.2]) K.rimsa(G, obrys, h, 0.35, 0.2, BILA);
  K.rimsa(G, trup, E - 0.45, 0.45, 0.4, BILA);
  // ===== střecha
  K.sedlo(G, 0, 17.3, 2.7, D, E, 8.1, BRID, { valba: [6.4, 5.4], presah: 0.35 });          // hlavní strmá valba
  const kridlo = (s0, s1, t0, t1, v, osa, o = {}) => K.sedlo(G, s0, s1, t0, t1, E, v, o.col || BRID2, { osa, presah: 0.25, stit: BILA, ...o });
  kridlo(5.6, 12, 0, 8.5, 4.3, 't');                                                     // sedlo nad středním rizalitem
  kridlo(10.5, 17.5, 3.6, 8.7, 4.4, 's');                                                // SZ sedlo se štítem
  kridlo(1.8, 8.4, 9.5, D, 4.9, 't', { valba: [0, 2.6], col: BRID });                        // zadní J sedlo
  kridlo(11.2, 17.3, 9.5, D, 4.9, 't', { valba: [0, 0] });                                   // zadní Z sedlo
  kridlo(0, 7, 4.2, 8.7, 4.2, 's');                                                       // JV sedlo se štítem
  K.quad('R', G, [-0.3, -0.3, 28.5], [5.6, -0.3, 28.5], [5.6, 3, 30.6], [-0.3, 3, 30.6], BRID); K.tri('X', G, [0, 0, 28.5], [0, 3, 28.5], [0, 3, 30.6], ZED);
  K.quad('R', G, [7.0, 20.6, 27.7], [10.85, 20.6, 27.7], [10.85, D - 0.1, 29.6], [7.0, D - 0.1, 29.6], BRID2);
  for (const s of [7.3, 10.55]) K.tri('X', G, [s, D, 27.7], [s, 20.3, 27.7], [s, D, 29.5], ZED);
  // štíty s vlnovým obrysem a okénkem: průčelí, JV, SZ, zadní Z
  const stit = (a, b, v, h0 = E) => {
    const W = Math.hypot(b[0] - a[0], b[1] - a[1]), k = [[0, 0], [0.04, 0.12], [0.16, 0.3], [0.27, 0.52], [0.36, 0.78], [0.43, 0.95], [0.5, 1]];
    const o = [...k, ...k.slice(0, -1).reverse().map(([u, z]) => [1 - u, z])].map(([u, z]) => [u * W, h0 + z * v]);
    K.profil(G, a, b, o, 0.35, BILA, { od: -0.15 }); K.okna(G, a, b, SK({ pozice: [W / 2], pocet: 1, sirka: 1.0, rady: [[h0 + 0.9, h0 + 2.3]], oblouk: 'pul', od: 0.24, ram: ZED }));
    const g = G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]));
    K.box(g, W / 2 - 0.18, W / 2 + 0.18, -0.2, 0.2, h0 + v, h0 + v + 1.1, BILA); K.koule(g, W / 2, 0, h0 + v + 1.1, 0.22, BILA);
  };
  stit([5.6, 0], [12, 0], 4.9); stit([0, 8.7], [0, 4.2], 4.7); stit([17.5, 3.6], [17.5, 8.7], 4.9);
  // sloupkové nástavce na nárožích
  for (const [s, t, h] of [[0.3, 0.3, 28.6], [17.2, 0.3, 26.0], [12.2, 0.3, 26.0]]) { K.box(G, s - 0.35, s + 0.35, t - 0.35, t + 0.35, h, h + 1.6, BILA); K.valec(G, s, t, 0.2, h + 1.6, h + 3.0, 6, BILA); K.koule(G, s, t, h + 3.0, 0.3, BILA); }
  // terasa na S nároží
  for (const [a, b] of [[[12.4, 0.15], [17.35, 0.15]], [[17.35, 0.15], [17.35, 3.5]]]) K.balustrada(G, a, b, 26.0, 1.0, ZAB, { krok: 0.6 });
  K.okna(G, [12, 3.5], [17.5, 3.5], SK({ pocet: 2, sirka: 1.2, rady: [[26.3, 28.6]] }));
  // Z nárožní těleso s jehlanem a oblou věžičkou s kuželem
  K.jehlan(G, 16.3, 16.85, 3.15, 0, 31.1, 35.4, 4, BRID); K.rimsa(G, [[14.35, 14.8], [18.3, 14.8], [18.3, 18.9], [14.35, 18.9]], 30.8, 0.4, 0.2, BILA);
  K.jehlan(G, 17.4, 18.5, 0.3, 1.35, 21.5, 23.2, 10, BILA, { buf: 'X' }); K.valec(G, 17.4, 18.5, 1.35, 23.2, 32.2, 10, BILA); K.jehlan(G, 17.4, 18.5, 1.65, 0, 32.1, 36.8, 10, BRID); K.valec(G, 17.4, 18.5, 0.05, 36.6, 37.8, 4, KOM);
  for (const a of [0.1, 1.2, 2.3]) { const F = G.sub(17.4 + Math.cos(a) * 1.35, 18.5 + Math.sin(a) * 1.35, a + Math.PI / 2); K.okna(F, [-0.5, 0], [0.5, 0], SK({ pocet: 1, sirka: 0.6, rady: [[24.8, 26.5], [29.2, 31.0]], oblouk: 'pul', ram: null, pricle: null })); }
  // vikýře a střešní okna
  K.box(G, 0.9, 3.6, 9.6, 12.4, E, 32.9, ZED); K.quad('R', G, [0.6, 9.4, 32.8], [0.6, 12.6, 32.8], [4.2, 12.6, 34.6], [4.2, 9.4, 34.6], BRID2);
  for (const t of [9.6, 12.4]) K.tri('X', G, [0.9, t, 32.8], [3.8, t, 32.8], [3.8, t, 34.4], ZED);
  K.okna(G, [0.9, 12.4], [0.9, 9.6], SK({ pocet: 2, okraj: 0.3, sirka: 0.9, rady: [[31.2, 32.5]], ramS: 0.1 }));
  K.vikyr(G, 9.7, 16.3, 0, 1.5, 3.2, E + 0.7, 1.5, ZED, BRID); K.vikyr(G, 2.8, 5.0, Math.PI, 1.3, 2.4, 31.4, 1.3, BILA, BRID);
  for (const [s, t] of [[9.0, 13.2], [10.6, 13.6]]) { const h = (x) => E + 8.1 * (D - x) / 7.5 + 0.08; K.quad('X', G, [s - 0.35, t, h(t)], [s + 0.35, t, h(t)], [s + 0.35, t - 0.8, h(t - 0.8)], [s - 0.35, t - 0.8, h(t - 0.8)], '#a9b4ba'); }
  // komíny
  for (const [s, t, a, b, h] of [[6.2, 11.4, 1.1, 0.7, 40.0], [12.3, 11.4, 1.3, 0.8, 40.0], [9.3, 6.4, 1.0, 1.4, 39.6], [12.0, 5.6, 1.2, 1.2, 38.0], [14.6, 14.0, 1.4, 0.7, 37.0]]) { K.box(G, s - a / 2, s + a / 2, t - b / 2, t + b / 2, 33, h, KOM); K.box(G, s - a / 2 - 0.12, s + a / 2 + 0.12, t - b / 2 - 0.12, t + b / 2 + 0.12, h - 0.7, h - 0.4, BILA); K.box(G, s - a / 2 + 0.1, s + a / 2 - 0.1, t - b / 2 + 0.1, t + b / 2 - 0.1, h, h + 0.25, '#55504b'); }
  // ===== SV průčelí a JV bok: arkády ve dvou patrech
  const ark = (a, b, pz, od = 0.05) => {
    const g = G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]));
    for (const h of [15.9, 20.6]) { K.okna(G, a, b, SK({ pozice: pz, pocet: pz.length, sirka: 2.0, rady: [[h, h + 1.9]], oblouk: 'pul', sklo: SKLO2, sviti: 0.5, od })); K.balustrada(g, [Math.max(0.1, pz[0] - 1.1), -0.22], [pz[pz.length - 1] + 1.1, -0.22], h - 0.55, 0.9, BILA, { krok: 0.4 }); }
  };
  ark([5.6, 0], [12, 0], [1.8, 4.6]); ark([0, 0], [5.6, 0], [2.8]); ark([12, 0], [17.5, 0], [2.8]); ark([0, 8.5], [0, 0], [1.9, 4.4, 6.9]);
  K.okna(G, [5.6, 0], [12, 0], SK({ pozice: [1.8, 4.6], pocet: 2, sirka: 1.1, rady: [[12.0, 14.0], [25.4, 27.8]] }));
  K.okna(G, [0, 0], [5.6, 0], SK({ pozice: [1.6, 4.0], pocet: 2, sirka: 1.0, rady: [[12.0, 14.0], [25.3, 27.5]] }));
  K.okna(G, [0, 8.5], [0, 0], SK({ pozice: [1.9, 4.4, 6.9], pocet: 3, sirka: 1.0, rady: [[12.6, 14.3], [25.3, 27.5]] }));
  // JV bok vzadu: vínově červená konstrukce s balkony
  for (const t of [9.2, 11.0, 12.8]) K.box(G, -0.85, -0.67, t - 0.09, t + 0.09, 10, 28.6, CERV);
  for (const h of [15.6, 19.9, 24.2, 28.4]) { K.box(G, -0.9, 0.5, 9.05, 12.95, h - 0.2, h, CERV); if (h < 28) { K.box(G, -0.88, -0.78, 9.1, 12.9, h + 0.85, h + 1.0, CERV); K.tram(G, [-0.8, 9.2, h], [-0.8, 11, h + 4], 0.12, 0.12, CERV); K.tram(G, [-0.8, 12.8, h], [-0.8, 11, h + 4], 0.12, 0.12, CERV); } }
  K.okna(G, [0.5, 13], [0.5, 9], SK({ pozice: [1.2, 2.9], pocet: 2, sirka: 1.0, rady: [[16.0, 18.2], [20.3, 22.5], [24.7, 26.9]] }));
  // J nároží: bílé patrové lodžie s balustrádami a červenavou terasou nahoře
  {
    const s0 = -1.2, s1 = 1.2, t0 = 13.1, t1 = 17.6;
    K.box(G, s0, s1, t0, t1, DNO, 16.2, ZED); K.box(G, 0.2, s1, t0, t1, 16.2, 28.6, SKLO2);
    for (const h of [16.2, 20.4, 24.5, 28.6]) { K.box(G, s0 - 0.1, s1, t0 - 0.1, t1 + 0.1, h - 0.4, h, BILA, { top: TER }); K.balustrada(G, [s0 + 0.1, t1 - 0.05], [s0 + 0.1, t0 + 0.1], h, 0.9, BILA, { krok: 0.4 }); K.balustrada(G, [s1, t1 - 0.05], [s0 + 0.1, t1 - 0.05], h, 0.9, BILA, { krok: 0.4 }); K.balustrada(G, [s0 + 0.1, t0 + 0.1], [0.4, t0 + 0.1], h, 0.9, BILA, { krok: 0.4 }); }
    for (const [s, t] of [[s0 + 0.2, t0 + 0.25], [s0 + 0.2, (t0 + t1) / 2], [s0 + 0.2, t1 - 0.2], [s1 - 0.2, t1 - 0.2]]) K.box(G, s - 0.2, s + 0.2, t - 0.2, t + 0.2, 16.2, 28.3, BILA);
  }
  // ===== JZ strana k parkovišti a SZ bok
  const RZ = [[16.6, 18.6], [21.0, 23.0], [25.4, 27.4]];
  K.okna(G, [7.3, D], [0.5, D], SK({ pozice: [1.6, 4.0], pocet: 2, sirka: 1.15, rady: [...RZ, [28.4, 29.6]], parapet: true }));
  K.okna(G, [14.3, D], [10.6, D], SK({ pozice: [1.9], pocet: 1, sirka: 1.6, rady: [...RZ, [28.4, 29.6]], parapet: true }));
  K.okna(G, [10.55, 20.3], [7.3, 20.3], SK({ pozice: [1.62], pocet: 1, sirka: 1.4, rady: [[21.0, 23.0], [25.2, 27.0]], parapet: true })); K.dvere(G, [10.55, 20.3], [7.3, 20.3], 1.62, 1.3, 18.3, { h0: 15.4, barva: '#5a3d30', ram: BILA, ramS: 0.2 });
  K.okna(G, [18.3, 18.9], [14.35, 18.9], SK({ pozice: [2.7], pocet: 1, sirka: 1.0, rady: [...RZ, [28.6, 30.2]], parapet: true }));
  stit([17.2, D + 0.02], [11.2, D + 0.02], 5.0);
  K.okna(G, [17.5, 3.5], [17.5, 8.7], SK({ pozice: [1.5, 3.7], pocet: 2, sirka: 1.1, rady: [[12.4, 14.3], [16.6, 18.8], [21.0, 23.0], [25.4, 27.6]] }));
  K.okna(G, [17.3, 8.7], [17.3, 14.8], SK({ pozice: [1.7, 4.4], pocet: 2, sirka: 1.0, rady: RZ }));
  K.okna(G, [18.3, 14.8], [18.3, 18.9], SK({ pozice: [1.5], pocet: 1, sirka: 1.0, rady: RZ }));
}
