// Divadelní náměstí 247: úzký secesní nájemní dům mezi Spořitelnou čp. 243 (S) a domem Olympie (J), průčelí do parku na západ.
// Světle žlutá až krémová fasáda (~11 m) s bílou štukovou výzdobou: krajní pavilony po jedné ose (vlevo širší) a střed se 4 okny
// mezi lizénami, parter s tmavými výlohami, 4 patra, hlavní římsa ve výšce římsy Olympie (~16,5 m). Nad římsou dva nízké pavilony
// s okny zakončené černými cibulovitými báněmi, mezi nimi podkrovní patro s balustrádou; za nimi břidlicová mansarda.
// Zadní část ve svahu do výšky mansardy s plochou šedou střechou (ortofoto, laser: vršek ~406 m n. m. nad přední i zadní částí).
// Podle fotek z Commons (01 čelně z parku vedle Olympie, 02–04 šikmo), ortofota a laseru DMP 1G (medián v podkladu zkreslený svahem).
// Rámec G: počátek v S rohu průčelí, s podél průčelí k J (k Olympii, 0..10,9), t dovnitř bloku (k V), h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1497.73, 836.25), C2 = w(1499.17, 825.46), ANG = Math.atan2(C2[1] - O[1], C2[0] - O[0]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(5), ul(10)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 10.89, D = 10.0;

  const ZED = '#ebe6c6', STUK = '#f6f3e6', SOKL = '#8f8a80', SKLO = '#3a4552', SKLO2 = '#2a3139', BRID = '#4c535c', BAN = '#2e2f31';
  const ZADNI = '#e2dcbf', PLOCHA = '#8b8e90', VYLOHA = '#3b3530';
  const EP = 3.6, E = 16.5;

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
  const PRED = orez(P, 0, 1, D), ZAD = orez(P, 0, -1, -D);

  // ===== hmoty
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, PRED, 0.5, E, ZED, { vicko: PLOCHA });
  K.hranol(G, ZAD, 0.5, 21.0, ZADNI, { vicko: PLOCHA });
  K.rimsa(G, ZAD, 20.6, 0.4, 0.2, STUK);
  const PAS = [[0, 0], [L, 0], [L, 1.2], [0, 1.2]];
  K.rimsa(G, PAS, EP - 0.35, 0.35, 0.18, STUK);
  K.rimsa(G, PAS, E - 0.7, 0.7, 0.55, STUK);
  K.mansarda(G, 0.1, L - 0.1, 0.4, D - 0.1, E, 4.0, 1.6, 1.0, BRID, { presah: 0.1 });

  // ===== průčelí
  const A = [0, 0], B = [L, 0], OSY = [1.55, 3.8, 4.8, 5.8, 6.8, 9.1];
  const RADY = [[4.4, 6.0], [7.6, 9.2], [10.9, 12.5], [13.9, 15.4]];
  K.box(G, 0.1, L - 0.1, -0.1, 0, 0.5, EP - 0.35, VYLOHA);                  // parter s výlohami
  K.okna(G, A, B, { pozice: [2.0, 5.3, 8.9], pocet: 3, sirka: 2.3, rady: [[0.6, 2.9]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.13 });
  K.okna(G, A, B, { pozice: OSY, pocet: 6, sirka: 0.85, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.12, parapet: true, pricle: STUK });
  K.pilastry(G, A, B, [0.25, 3.0, 7.6, L - 0.25], 0.45, 0.14, EP, E - 0.7, STUK);   // lizény pavilonů
  for (const h of [7.0, 10.3, 13.6]) K.box(G, 0.1, L - 0.1, -0.08, 0, h, h + 0.2, STUK);   // kordony / parapetní pásy
  for (const [, h1] of RADY.slice(0, 3)) K.box(G, 3.35, 7.25, -0.05, 0, h1 + 0.25, h1 + 0.75, K.sv(ZED, 1.05));   // štukové pásy nad okny středu
  K.box(G, 3.3, 7.3, -0.6, 0, 9.0, 9.2, STUK);                              // balkon středu ve 2. patře
  K.balustrada(G, [3.3, -0.5], [7.3, -0.5], 9.2, 0.8, STUK, { krok: 0.35 });
  // ===== nástavba: dva pavilony s báněmi, mezi nimi podkrovní patro s balustrádou
  for (const [s0, s1] of [[0.15, 3.0], [7.8, L - 0.15]]) {
    const sc = (s0 + s1) / 2;
    K.box(G, s0, s1, 0, 3.2, E - 0.1, 19.4, ZED);
    K.rimsa(G, [[s0, 0], [s1, 0], [s1, 3.2], [s0, 3.2]], 19.0, 0.4, 0.2, STUK);
    K.okna(G, [s0, 0], [s1, 0], { pocet: 1, sirka: 0.8, rady: [[17.0, 18.5]], sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false });
    K.valec(G, sc, 1.6, 1.15, 19.4, 19.9, 10, ZED);
    K.cibule(G, sc, 1.6, 1.25, 19.9, 2.6, BAN, { n: 10 });
    K.box(G, sc - 0.05, sc + 0.05, 1.55, 1.65, 22.3, 23.0, BAN);
  }
  K.box(G, 3.0, 7.8, 0.6, 2.4, E - 0.1, 18.6, ZED, { top: PLOCHA });         // podkrovní patro středu (ustoupené)
  K.okna(G, [3.0, 0.6], [7.8, 0.6], { pocet: 3, sirka: 0.8, rady: [[16.9, 18.2]], sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false });
  K.balustrada(G, [3.0, 0.2], [7.8, 0.2], E, 0.85, STUK, { krok: 0.35 });

  // ===== boční a zadní stěny: k sousedům (Spořitelna S, Olympie J) bez oken, do svahu prostá okna
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.n[1] < -0.8 || Math.abs(e.n[0]) > 0.7) continue;
    const [mx, my] = G.xy((e.A[0] + e.B[0]) / 2 + e.n[0] * 2, (e.A[1] + e.B[1]) / 2 + e.n[1] * 2), tz = K.vyska(mx, my) - G.z;
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.9, rady: [[1.4, 3.0], ...RADY, [16.8, 18.4]].filter(([h0]) => h0 > tz + 0.6), sklo: SKLO, ram: null, parapet: false });
  }
  K.box(G, 5.0, 5.7, 6.5, 7.2, 20.5, 23.0, ZED, { top: '#4e4a45' });       // komín
}
