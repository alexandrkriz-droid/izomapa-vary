// Dům bez adresy za č. p. 281 (svah mezi Novou loukou a Divadelní ulicí): volně stojící krémový dům s lososovým obkladem
// nejvyššího patra, tmavě šedou zkosenou střechou s vikýři a plošinou se vzduchotechnikou, na SZ rohu válcová věž s prstencem oken
// a nízkou kuželovou stříškou, na JZ půlkruhová světlá terasa na zděné podnoži. Podle Commons 242 (SZ strana shora), ortofota
// a laseru. Fasády k JZ, J a JV jsou odhad ve stejném stylu.
// Výška: terén mapy je proti skutečnosti zploštělý (ve skutečnosti svah 382–400 m n. m.), dům je proto nižší než podle laseru.
// Rámec G: s podél ulice (JV hrana) od JZ konce k SV, t dovnitř (k SZ, k č. p. 281), h nad ulicí u domu.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const A0 = [1370.98 - OX, 705.96 - OY], B0 = [1385.91 - OX, 713.27 - OY], ANG = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]);
  const zs = 3.4 - M.g, G = K.svet.sub(A0[0], A0[1], ANG, zs), DNO = Math.min(K.dno - zs, -3.5);
  const ZED = '#e6decb', LOS = '#cf9678', BILA = '#efebe0', SOKL = '#a19c92', SKLO = '#3b4552', STR = '#4b5057', TERASA = '#d3cbbd', RAMH = '#8a5a44', PLOCHA = '#5a5e62';
  const E = 16.6, V = 4.6, PAT = [1.0, 4.2, 7.4, 10.6, 13.8];
  const box = (s0, s1, t0, t1, h0, h1, col, o) => K.box(G, s0, s1, t0, t1, h0, h1, col, o);

  // ===== terasa: podnož s oblým čelem k JZ, dlažba, zděné zábradlí
  const C = [2.0, 7.8], T = [[2.0, 0.3]];
  for (let i = 1; i < 12; i++) { const a = -Math.PI / 2 - Math.PI * i / 12; T.push([C[0] + Math.cos(a) * 6.3, C[1] + Math.sin(a) * 7.5]); }
  T.push([2.0, 15.3]);
  const TP = K.ccw(T), HT = 3.8;
  K.hranol(G, TP, DNO, HT, ZED, { vicko: TERASA });
  for (const e of K.hrany(G, TP)) {
    if (e.L > 5) continue;
    const D = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]));
    K.box(D, 0, e.L, -0.05, 0.25, HT, HT + 0.9, BILA); K.box(D, 0, e.L, -0.12, 0.02, HT - 0.35, HT - 0.1, BILA);
    K.okna(G, e.A, e.B, { pocet: 1, sirka: 1.0, rady: [[1.0, 2.7]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  }

  // ===== hlavní hmota
  const P = [[1.0, 0], [16.6, 0], [17.7, 4.75], [14.0, 7.4], [8.4, 11.2], [1.0, 11.2]];
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: false });
  for (const e of K.hrany(G, P)) {
    const D = G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]));
    K.box(D, 0, e.L, -0.06, 0.02, PAT[4] - 0.7, E - 0.2, LOS);                      // lososový obklad podkroví
    K.box(D, 0, e.L, -0.15, 0.02, PAT[4] - 0.85, PAT[4] - 0.65, BILA);
    const n = Math.max(1, Math.floor((e.L - 0.8) / 2.7)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.15, rady: PAT.slice(e.n[0] < -0.8 ? 1 : 0, 4).map((h) => [h + 0.3, h + 2.0]), sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.7, rady: [[PAT[4] + 0.1, PAT[4] + 1.7]], sklo: SKLO, ram: RAMH, ramS: 0.1, parapet: false, pricle: RAMH, od: 0.1 });
  }
  // zkosená střecha s plošinou
  const O = K.odsad(P, 0.45), I = K.odsad(P, -3.1), aw = [1, G.P(0, 0, E + V)[1], G.P(0, 0, E)[1], 0];
  K.hranol(G, O, E - 0.2, E, BILA, { vicko: STR });
  for (let i = 0; i < P.length; i++) { const j = (i + 1) % P.length; K.quad('R', G, [...O[i], E], [...O[j], E], [...I[j], E + V], [...I[i], E + V], STR, aw); }
  K.deska(G, I, E + V, PLOCHA, { buf: 'R' });
  // vzduchotechnika na plošině
  box(7.6, 13.2, 3.7, 5.9, E + V, E + V + 0.5, '#8d9194', { top: '#6b6f72' });
  for (let i = 0; i < 5; i++) box(7.9 + i * 1.08, 8.6 + i * 1.08, 3.9, 5.7, E + V + 0.5, E + V + 0.8, '#d9d7cf');
  // vikýře: čtyři do ulice (JV), dva k JZ
  for (const s of [4.6, 7.4, 10.2, 13.0]) K.vikyr(G, s, 0.25, Math.PI, 1.4, 2.2, E + 0.35, 1.9, BILA, STR, { ram: null });
  for (const t of [3.6, 6.6]) K.vikyr(G, 1.25, t, Math.PI / 2, 1.4, 2.2, E + 0.35, 1.9, BILA, STR, { ram: null });
  // ===== válcová věž na SZ rohu
  const X = [4.2, 10.4], r = 2.9;
  K.valec(G, X[0], X[1], r, DNO, E + 0.4, 16, ZED, { vicko: false });
  K.valec(G, X[0], X[1], r - 0.05, E + 0.4, E + 2.3, 16, SKLO, { vicko: false });
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; K.box(G.sub(X[0] + Math.cos(a) * r, X[1] + Math.sin(a) * r, a), -0.1, 0.1, -0.12, 0.12, E + 0.4, E + 2.3, RAMH); }
  K.valec(G, X[0], X[1], r + 0.08, E + 0.2, E + 0.6, 16, LOS, { vicko: false });
  K.valec(G, X[0], X[1], r + 0.08, E + 2.1, E + 2.45, 16, LOS, { vicko: false });
  K.jehlan(G, X[0], X[1], r + 0.45, 0, E + 2.4, E + 4.5, 16, STR);
}
