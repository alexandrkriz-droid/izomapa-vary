// Stará louka 373 (Stará louka 6), pravděpodobně dům U dvou mořských panen: bílý novobarokní nárožní dům na rohu průchodu
// k Tržišti, za domem Bratří Nastopilů (372). Průčelí k řece o pěti osách s balkonem uprostřed, delší JZ boční fasáda do
// průchodu (dobře vidět z mapy), zkosená nároží s arkýřovými věžičkami a šedomodrými baňatými kopulkami s ciferníkem
// a hrotem, bohatý štuk (jen náznakem kordony, šambránami a pilastry), tmavohnědý parter s obchody. Červená mansardová
// střecha s bílými vikýři se štítky. Podle fotek z Commons (02 z nábřeží, 01 parter zblízka, 03–04 z mostu), ortofota
// (červená střecha se štíty vikýřů a plochým středem se světlíky) a laseru DMP 1G (medián 19,8, p90 21,2, max 24,4 m).
// Rámec G: s podél průčelí od jižního nároží k východnímu, t dovnitř bloku (SZ), h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1442.8, 892.69), ANG = Math.atan2(900.55 - 892.69, 1448.6 - 1442.8);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(5), ul(9)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);

  const ZED = '#ecebe5', STUK = '#f7f6f1', SEDA = '#c9c7c0', PARTER = '#3b312b', SKLO = '#3b4552', SKLO2 = '#2a3038';
  const STRECHA = '#a24a34', PLOCHA = '#6d6a66', KOP = '#8796a3', ZLATO = '#c9a24e', SOKL = '#8f8a82', ZAB = '#3a3b3e';
  const EP = 4.5, E = 17.0, HM = 20.6;                              // parter, hlavní římsa, vršek mansardy

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.2);
  K.hranol(G, P, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: false });
  K.rimsa(G, P, E - 0.6, 0.6, 0.45, STUK);
  K.rimsa(G, P, EP - 0.4, 0.4, 0.2, STUK);
  K.rimsa(G, P, 8.2, 0.22, 0.1, STUK);
  K.rimsa(G, P, 11.8, 0.22, 0.1, STUK);
  // mansardová střecha nad nepravidelným půdorysem: strmý pás nahoru a dovnitř, nahoře plochý střed
  const Pin = K.odsad(P, -2.8), Pout = K.odsad(P, 0.35), aw = [1, G.P(0, 0, HM)[1], G.P(0, 0, E)[1], 0];
  for (let i = 0; i < P.length; i++) { const j = (i + 1) % P.length; K.quad('R', G, [...Pout[i], E], [...Pout[j], E], [...Pin[j], HM], [...Pin[i], HM], STRECHA, aw); }
  K.deska(G, Pin, HM, K.sv(STRECHA, 0.88), { buf: 'R' });
  K.box(G, 4.0, 8.0, 5.0, 8.5, HM, HM + 0.5, PLOCHA, { top: '#8d9aa3' });      // světlíky na plochém středu (ortofoto)

  const RADY = [[5.4, 7.5], [9.0, 11.1], [12.6, 14.7]];
  const vikyr = (e, u, wd) => {                                      // bílý vikýř se štítkem a červenou stříškou, čelem ven
    const a = Math.atan2(-e.n[0], e.n[1]), d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L];
    const p = [e.A[0] + d[0] * u - e.n[0] * 0.5, e.A[1] + d[1] * u - e.n[1] * 0.5];
    const H = G.sub(p[0], p[1], a);
    K.box(H, -wd / 2, wd / 2, -1.6, 0, E - 0.2, E + 2.2, ZED);
    K.okna(H, [wd / 2, 0], [-wd / 2, 0], { pocet: 1, sirka: wd * 0.5, rady: [[E + 0.3, E + 1.9]], sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false });
    K.stit(H, [wd / 2, 0], [-wd / 2, 0], E + 2.2, 0.9, STUK, 'troj', { tl: 0.2, od: -0.1 });
    K.sedlo(H, -wd / 2, wd / 2, -1.8, 0.15, E + 2.2, 0.9, STRECHA, { osa: 't', presah: 0.15, stit: false });
  };
  for (const e of K.hrany(G, P)) {
    if (e.L < 3) continue;
    const front = Math.abs(e.A[1]) < 0.1 && Math.abs(e.B[1]) < 0.1, bok = e.sv === 'JZ' || e.sv === 'Z';
    if (front || bok) {                                              // průčelí k řece a JZ boční fasáda do průchodu
      const n = 5, poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
      K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.1, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.16, parapet: true, pricle: STUK, od: 0.06 });
      K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[15.3, 16.3]], sklo: SKLO, ram: STUK, ramS: 0.12, parapet: false });
      K.box(G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0])), 0.1, e.L - 0.1, -0.12, 0.02, 0.3, EP - 0.4, PARTER);
      K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.7, rady: [[0.6, 3.4]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.16 });
      for (const [i, u] of poz.entries()) if (i % 2 === 0) vikyr(e, u, 1.5);   // vikýře nad lichými osami
      K.pilastry(G, e.A, e.B, [0.3, e.L - 0.3], 0.5, 0.14, EP, E - 0.6, STUK);
    } else if (e.sv !== 'SV' && e.sv !== 'V') {                       // zadní stěna do dvora
      const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
      K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.5, 3.4], ...RADY], sklo: SKLO, ram: null, parapet: false });
    }
  }
  // balkon uprostřed průčelí ve 2. patře
  K.box(G, 3.6, 6.2, -0.9, 0, 8.6, 8.9, STUK);
  K.balustrada(G, [3.7, -0.8], [6.1, -0.8], 8.9, 0.9, STUK, { krok: 0.3 });

  // nárožní arkýřové věžičky s kopulkami (jižní větší s ciferníkem, východní menší)
  const vez = (s, t, r, top, hod) => {
    const ang = Math.PI / 8;
    K.jehlan(G, s, t, r * 0.5, r, EP - 0.9, EP, 8, STUK, { buf: 'X', rot: ang });
    K.hranol(G.sub(s, t), Array.from({ length: 8 }, (_, i) => [Math.cos(ang + i * Math.PI / 4) * r, Math.sin(ang + i * Math.PI / 4) * r]), EP, top, ZED, { vicko: STUK });
    K.rimsa(G.sub(s, t), Array.from({ length: 8 }, (_, i) => [Math.cos(ang + i * Math.PI / 4) * r, Math.sin(ang + i * Math.PI / 4) * r]), E - 0.6, 0.6, 0.35, STUK);
    for (let i = 0; i < 8; i++) {
      const a0 = ang + i * Math.PI / 4, a1 = a0 + Math.PI / 4, A0 = [s + Math.cos(a0) * r, t + Math.sin(a0) * r], B0 = [s + Math.cos(a1) * r, t + Math.sin(a1) * r];
      const nm = (a0 + a1) / 2;                                      // jen strany od středu domu ven
      if (Math.cos(nm) * (s - 5) + Math.sin(nm) * (t - 8) < 0) continue;
      K.okna(G, B0, A0, { pocet: 1, sirka: 0.6, rady: [...RADY, [E + 0.4, top - 0.5]], sklo: SKLO, ram: STUK, ramS: 0.08, parapet: false, okraj: 0.1 });
    }
    K.rotace(G, s, t, top, [[r * 0.95, 0], [r * 1.0, 0.5], [r * 0.85, 1.3], [r * 0.45, 2.0], [r * 0.2, 2.3], [r * 0.25, 2.6], [r * 0.12, 3.0]], 8, KOP);
    if (hod) K.hodiny(G, [s - 0.6, t - r * 0.7], [s + 0.6, t - r * 0.7], 0.6, top + 1.0, 0.4, { od: 0.05 });
    K.box(G.sub(s, t), -0.04, 0.04, -0.04, 0.04, top + 3.0, top + 4.6, ZAB);
    K.koule(G, s, t, top + 3.4, 0.14, ZLATO);
  };
  vez(-0.75, 0.75, 1.45, 20.8, true);
  vez(10.75, 0.75, 1.3, 20.4, false);
  // komíny
  K.box(G, 3.0, 3.7, 12.0, 12.7, HM - 0.3, HM + 1.6, SEDA, { top: '#4e4a45' });
  K.box(G, 8.0, 8.7, 9.5, 10.2, HM - 0.3, HM + 1.4, SEDA, { top: '#4e4a45' });
}
