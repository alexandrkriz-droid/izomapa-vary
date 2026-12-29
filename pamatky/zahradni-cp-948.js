// Zahradní 948 (Hotel Romania): světle žlutý secesně novobarokní dům vedle hlavní pošty. K ulici přízemí + 4 patra, 7 os (2+3+2),
// krajní pole mírně předstupují, kované balkony, ve 3. patře půlkruhová okna, nahoře tři zvlněné štíty. Za štíty zelená měděná
// střecha, u pravého štítu věžička s tmavou helmicí, vzadu šedé pásy a strmá plechová mansarda s vikýři se štítky (foto 084).
// Rámec G: s podél ulice od 556 k poště, t do svahu, h nad chodníkem (laser: chodník 379,2, hřeben 404,3 m n. m.).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  // rohy domu (svět. m): JV roh průčelí, SZ roh průčelí, SZ roh vzadu, JV roh vzadu
  const ROHY = [[889.39,1605.17],[878.52,1620.94],[865.95,1612.25],[876.95,1596.5]].map(([x, y]) => w(x, y));
  const O = ROHY[0], ANG = Math.atan2(ROHY[1][1] - O[1], ROHY[1][0] - O[0]), L = Math.hypot(ROHY[1][0] - O[0], ROHY[1][1] - O[1]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(ul(0.5), ul(L / 2), ul(L - 0.5)) - M.g, G = K.svet.sub(O[0], O[1], ANG, zs);
  const DNO = Math.min(K.dno - zs, -0.8);
  const R4 = ROHY.map(([x, y]) => G.st(x, y));                      // [průčelí vlevo, průčelí vpravo, vzadu vpravo, vzadu vlevo]
  const bod = (u, v) => [0, 1].map((i) => (R4[0][i] * (1 - u) + R4[1][i] * u) * (1 - v) + (R4[3][i] * (1 - u) + R4[2][i] * u) * v);
  const A = [0, 0], B = [L, 0], ZA = R4[2], ZB = R4[3];             // průčelí A -> B, zadní stěna ZA -> ZB
  // těleso domu: profil střechy prof = [[v (0 průčelí, 1 zadní stěna), h], ...], barvy pruhů střechy
  const telo = (prof, pruhy, zed, stit = zed, zadni = zed) => {
    const h0 = prof[0][1], hn = prof[prof.length - 1][1];
    K.quad('X', G, [...A, DNO], [...B, DNO], [...B, h0], [...A, h0], zed);
    K.quad('X', G, [...ZA, DNO], [...ZB, DNO], [...ZB, hn], [...ZA, hn], zadni);
    for (let i = 0; i + 1 < prof.length; i++) {
      const [v0, a] = prof[i], [v1, b] = prof[i + 1], o0 = i === 0 ? -0.02 : 0, o1 = i === prof.length - 2 ? 0.022 : 0;
      for (const u of [0, 1]) K.quad('X', G, [...bod(u, v0), DNO], [...bod(u, v1), DNO], [...bod(u, v1), b], [...bod(u, v0), a], stit);
      if (Math.abs(v1 - v0) > 1e-6) K.quad('R', G, [...bod(0, v0 + o0), a + 0.04], [...bod(1, v0 + o0), a + 0.04], [...bod(1, v1 + o1), b + 0.04], [...bod(0, v1 + o1), b + 0.04], pruhy[i]);
    }
  };
  // okna zadní stěny jen nad terénem za domem; osy = podíly délky zleva při pohledu ze svahu
  const zadni = (osy, rady, o = {}) => {
    const LZ = Math.hypot(ZB[0] - ZA[0], ZB[1] - ZA[1]);
    for (const k of osy) {
      const s = ZA[0] + (ZB[0] - ZA[0]) * k, t = ZA[1] + (ZB[1] - ZA[1]) * k, tz = Math.max(K.vyskaF(G, s, t + 1), o.od_h ?? -9);
      K.okna(G, ZA, ZB, { pozice: [LZ * k], pocet: 1, sirka: o.sirka ?? 1.05, rady: rady.filter(([a]) => a > tz + 0.5), sklo: SKLO, ram: o.ram || '#efece4', ramS: 0.12, pricle: '#efece4', parapet: true });
    }
  };
  const komin = (s, t, h0, h1, a, b, col, hl = '#5a4a42') => { K.box(G, s - a / 2, s + a / 2, t - b / 2, t + b / 2, h0, h1, col); K.box(G, s - a / 2 - 0.08, s + a / 2 + 0.08, t - b / 2 - 0.08, t + b / 2 + 0.08, h1, h1 + 0.18, hl); };
  // střešní okno ležící ve sklonu mezi (t0, h0) a (t1, h1)
  const stresni = (s, t0, h0, t1, h1, a = 0.8) => { K.quad('X', G, [s - a / 2 - 0.12, t0 - 0.1, h0 + 0.12], [s + a / 2 + 0.12, t0 - 0.1, h0 + 0.12], [s + a / 2 + 0.12, t1 + 0.1, h1 + 0.12], [s - a / 2 - 0.12, t1 + 0.1, h1 + 0.12], '#b9bcbc'); K.quad('X', G, [s - a / 2, t0, h0 + 0.16], [s + a / 2, t0, h0 + 0.16], [s + a / 2, t1, h1 + 0.16], [s - a / 2, t1, h1 + 0.16], '#55697a'); };
  // zděný vikýř / štít v průčelí: s0..s1, čelo v t0, hloubka do t1, patka h0, zeď do h1, štítek v ('troj' | 'pul')
  const vikyr = (s0, s1, t0, t1, h0, h1, v, tvar, zed, str, lem) => {
    const n = tvar === 'pul' ? 8 : 2, obl = Array.from({ length: n + 1 }, (_, i) => { const k = i / n; return [s0 + (s1 - s0) * k, h1 + (tvar === 'pul' ? Math.sin(Math.PI * k) : 1 - Math.abs(2 * k - 1)) * v]; });
    K.box(G, s0, s1, t0, t1, h0, h1, zed);
    K.profil(G, [s0, t0], [s1, t0], obl.map(([s, h]) => [s - s0, h]), 0.12, zed, { od: -0.1 });
    for (let i = 0; i < n; i++) K.quad('R', G, [obl[i][0], t0 - 0.2, obl[i][1] + 0.08], [obl[i + 1][0], t0 - 0.2, obl[i + 1][1] + 0.08], [obl[i + 1][0], t1, obl[i + 1][1] + 0.08], [obl[i][0], t1, obl[i][1] + 0.08], str);
    if (lem) K.lem(G, [s0, t0], [s1, t0], obl.map(([s, h]) => [s - s0, h - 0.1]), lem, 0.18, 0.28, 0);
  };
  const balkon = (s0, s1, h, hl, zab, plny) => {                    // deska na konzolách a zábradlí
    K.box(G, s0, s1, -hl, 0, h - 0.2, h, '#d9d2c4', { dno: true });
    for (const s of [s0 + 0.3, s1 - 0.3]) K.box(G, s - 0.15, s + 0.15, -hl * 0.7, 0, h - 0.65, h - 0.2, '#cfc7b8');
    if (plny) { K.balustrada(G, [s0, -hl + 0.14], [s1, -hl + 0.14], h, 0.95, zab, { krok: 0.5 }); return; }
    K.box(G, s0, s1, -hl, -hl + 0.05, h + 0.88, h + 0.96, zab);
    for (let s = s0; s <= s1 + 0.01; s += (s1 - s0) / Math.max(2, Math.round((s1 - s0) / 0.45))) K.box(G, s - 0.035, s + 0.035, -hl, -hl + 0.04, h, h + 0.9, zab);
    for (const s of [s0, s1 - 0.05]) K.box(G, s, s + 0.05, -hl, 0, h + 0.88, h + 0.96, zab);
  };
  const pas = (h, v, p, col) => K.box(G, 0.02, L - 0.02, -p, 0, h, h + v, col, { dno: true });       // římsa / kordon průčelí
  const nadokna = (osy, h, a, v, tvar, col) => { for (const u of osy) K.profil(G, [u - a / 2, 0], [u + a / 2, 0], tvar === 'pul' ? Array.from({ length: 7 }, (_, i) => [a * i / 6, h + Math.sin(Math.PI * i / 6) * v]) : [[0, h], [a, h], [a / 2, h + v]], 0.2, col, { od: 0 }); };
  const ZED = '#eadfb9', STUK = '#f3ecd2', SKLO = '#465261', MED = '#7d9a8c', MED2 = '#6d897c', SEDA = '#6b6c6e', TMAVA = '#45484d', ZAB = '#33363a', ZADNI = '#e8e0c6';
  const E = 21.2;
  telo([[0, E + 0.2], [0.44, 24.3], [0.62, 25.1], [0.83, 24.2], [0.86, 23.9], [1, 19.3]], [MED, TMAVA, SEDA, TMAVA, TMAVA], ZED, ZADNI, ZADNI);
  for (const u of [0, 1]) for (const [v0, h0, v1, h1] of [[0, E + 0.2, 0.62, 25.1], [0.62, 25.1, 0.84, 24.1]]) K.tram(G, [...bod(u ? 0.985 : 0.015, v0), h0 + 0.2], [...bod(u ? 0.985 : 0.015, v1), h1 + 0.2], 0.5, 0.35, '#ddd8c8');   // koruny štítových zdí
  // měděné pole a střešní okna na zadní ploše (orto)
  K.quad('R', G, [...bod(0.52, 0.72), 24.78], [...bod(0.82, 0.72), 24.78], [...bod(0.82, 0.84), 24.22], [...bod(0.52, 0.84), 24.22], MED2);
  stresni(14.4, 11.2, 24.65, 12.4, 24.4); stresni(4.3, 11.2, 24.65, 12.4, 24.4, 1.0); stresni(7.2, 11.4, 24.6, 12.4, 24.4);
  // zadní stěna: římsa, okna, vikýře se štítkem v mansardě
  K.tram(G, [ZA[0], ZA[1] + 0.12, 19.25], [ZB[0], ZB[1] + 0.12, 19.25], 0.4, 0.3, '#d8d0b8');
  zadni([0.1, 0.27, 0.44, 0.61, 0.78, 0.92], [[2.0, 3.7], [5.4, 7.1], [8.9, 10.6], [12.4, 14.1], [15.9, 17.6]]);
  for (const s of [3.4, 9.6, 15.6]) {
    const t = 15.0;
    K.box(G, s - 0.85, s + 0.85, 13.0, t, 20.2, 22.6, ZADNI);
    K.okna(G, [s + 0.85, t], [s - 0.85, t], { pocet: 1, sirka: 0.95, rady: [[20.6, 22.2]], sklo: SKLO, ram: '#f2efe6', ramS: 0.12, pricle: '#f2efe6', parapet: false });
    K.sedlo(G, s - 1.0, s + 1.0, 12.6, t + 0.1, 22.6, 0.85, TMAVA, { osa: 't', presah: 0.12, stit: STUK });
  }
  komin(1.4, 9.4, 24.4, 26.6, 0.8, 1.6, '#cfc6ad'); komin(17.6, 10.4, 24.2, 26.4, 0.8, 1.4, '#a8614c');
  // nízký dvorek za domem (laser 384 m n. m.): plošina s opěrnou zdí, ne křídlo
  const DV = [[865.34, 1611.35], [871.07, 1604.17], [869.14, 1602.85], [865.67, 1607.8], [862.17, 1605.39], [870.99, 1592.8], [876.95, 1596.7]].map(([x, y]) => G.st(...w(x, y)));
  K.hranol(G, DV, DNO, 4.9, '#8f8a80', { vicko: '#a39d90' });
  K.balustrada(G, G.st(...w(862.17, 1605.39)), G.st(...w(870.99, 1592.8)), 4.9, 0.9, '#8f8a80', { krok: 1.6 });
  // ===== průčelí
  const P1 = [0, 5.35], P3 = [13.8, L], OSY = [1.75, 3.5, 7.1, 9.6, 12.1, 15.65, 17.4];
  for (const [a, b] of [P1, P3]) K.box(G, a, b, -0.3, 0, DNO, E, ZED);
  const okna = (i, od, rady, o = {}) => K.okna(G, A, B, { pozice: i.map((k) => OSY[k]), pocet: i.length, sirka: 1.1, rady, sklo: SKLO, ram: STUK, ramS: 0.15, pricle: STUK, od, ...o });
  for (const [i, od] of [[[0, 1, 5, 6], 0.34], [[2, 3, 4], 0.04]]) {
    okna(i, od, [[1.3, 3.4], [5.4, 7.6], [9.4, 11.6], [17.6, 19.9]]);
    okna(i, od, [[13.4, 15.2]], { oblouk: 'pul' });
  }
  K.dvere(G, A, B, 9.6, 1.3, 3.0, { od: 0.07 });
  for (const h of [4.4, 12.5, 16.7]) for (const [a, b, p] of [[...P1, 0.42], [5.35, 13.8, 0.14], [...P3, 0.42]]) K.box(G, a, b, -p, 0, h, h + 0.25, STUK, { dno: true });
  for (const u of [2.62, 16.52]) K.profil(G, [u - 1.7, -0.3], [u + 1.7, -0.3], [[0, 8.0], [3.4, 8.0], [2.5, 8.5], [1.7, 8.75], [0.9, 8.5]], 0.18, STUK, { od: 0 });
  for (const [a, b, h] of [[0.6, 4.7, 5.1], [14.4, 18.6, 5.1], [5.9, 13.3, 9.0], [0.6, 4.7, 13.0], [14.4, 18.6, 13.0], [0.6, 4.7, 17.2], [5.9, 13.3, 17.2], [14.4, 18.6, 17.2]]) balkon(a, b, h, 1.15, ZAB);
  for (const [a, b, p] of [[...P1, 0.65], [5.35, 13.8, 0.35], [...P3, 0.65]]) K.box(G, a, b, -p, 0.2, E - 0.45, E, STUK, { dno: true });
  // štíty: levý vysoký volutový s nástavcem, střední segmentový s kulatým oknem, pravý oblý; za nimi měděná sedla
  const oblouk = (a, b, h, v, n = 8) => Array.from({ length: n + 1 }, (_, i) => [a + (b - a) * i / n, h + Math.sin(Math.PI * i / n) * v]);
  K.profil(G, A, B, [[0.2, E], [5.15, E], [5.1, E + 0.9], [4.2, E + 1.3], [3.75, E + 2.6], ...oblouk(3.75, 1.6, E + 3.0, 0.75).slice(0), [1.6, E + 2.6], [1.15, E + 1.3], [0.25, E + 0.9]], 0.5, STUK, { od: -0.1 });
  K.profil(G, A, B, [[5.4, E], [13.75, E], [13.75, E + 0.8], [12.0, E + 1.0], ...oblouk(11.6, 7.55, E + 1.1, 1.25), [7.1, E + 1.0], [5.4, E + 0.8]], 0.4, STUK, { od: -0.25 });
  K.profil(G, A, B, [[13.95, E], [L - 0.15, E], [L - 0.15, E + 0.7], ...oblouk(18.2, 14.8, E + 0.8, 1.35), [13.95, E + 0.7]], 0.5, STUK, { od: -0.1 });
  K.okna(G, A, B, { pozice: [2.67], pocet: 1, sirka: 0.8, rady: [[E + 0.7, E + 1.8]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, od: 0.42 });
  K.okna(G, A, B, { pozice: [9.6], pocet: 1, sirka: 1.0, rady: [[E + 1.0, E + 1.3]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, od: 0.17 });
  K.sedlo(G, 0.6, 4.75, 0.3, 8.2, E + 0.6, 2.7, MED, { osa: 't', presah: 0, stit: false });
  K.sedlo(G, 6.6, 12.6, 0.3, 7.2, E + 0.7, 1.7, MED2, { osa: 't', presah: 0, stit: false });
  K.sedlo(G, 14.4, 18.7, 0.3, 7.0, E + 0.7, 1.7, MED, { osa: 't', presah: 0, stit: false });
  // věžička s helmicí mezi středním a pravým štítem
  const VS = 13.6, VT = 2.9, H = '#3f4a48';
  K.rotace(G, VS, VT, E + 0.6, [[2.6, 0], [1.9, 1.2], [1.35, 2.6], [1.1, 3.9]], 4, H, { rot: Math.PI / 4 });
  K.valec(G, VS, VT, 0.95, E + 4.4, E + 6.1, 8, '#59645f'); K.valec(G, VS, VT, 1.25, E + 4.3, E + 4.5, 8, H); K.valec(G, VS, VT, 1.25, E + 6.0, E + 6.2, 8, H);
  K.rotace(G, VS, VT, E + 6.2, [[1.15, 0], [1.0, 0.5], [0.45, 1.0], [0.16, 1.4], [0.04, 3.4]], 8, H);
  // předzahrádka: dvě bílé markýzy na sloupcích
  for (const [a, b] of [[1.6, 8.6], [10.0, 17.0]]) {
    K.box(G, a, b, -5.6, -1.6, 2.9, 3.05, '#e9ebea');
    for (const s of [a + 0.1, b - 0.1]) for (const t of [-5.5, -1.7]) K.box(G, s - 0.05, s + 0.05, t - 0.05, t + 0.05, K.vyskaF(G, s, t) - 0.2, 2.9, '#c9cbca');
  }
}
