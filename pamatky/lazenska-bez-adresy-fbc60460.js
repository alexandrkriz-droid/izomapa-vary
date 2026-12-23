// Jižní portikus Mlýnské kolonády (u Lázeňské 2/18): otevřená síň s osmi korintskými sloupy do náměstíčka, vzadu půlkruhová nika
// s pramenem, kladí s římsou a terasa s balustrádou a vázami. Barvy, výška kladí a balustráda jsou převzaté z modelu mlynska-kolonada.
// Za portikem pod svahem dva nízké přístavky s plochou střechou (součást stejné stavby, v datech samostatné díly).
// Podle fotek z Commons (01 celé průčelí, 02 a 03 nika), ortofota (terasa s balustrádou, tvar niky) a laseru (terasa 8,1 m nad dlažbou).
// Rámec G: s podél průčelí od JV konce (Lázeňská 18) ke kolonádě, t od náměstíčka ke svahu, h nad dlažbou před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1470.09, 1168.92), ANG = Math.atan2(1184.94 - 1168.92, 1454.51 - 1470.09), L = 22.35;
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(2), ul(L - 2)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const PISK = '#d6c7a2', PISK2 = '#c7b58e', RIMSA = '#e2d5b4', SLOUP = '#9f9b93', PATKA = '#cdbd98', VNITR = '#a8977a', TERASA = '#c3bba9', DLAZBA = '#a9a294';
  const FL = 0.7, CT = 7.0, ENT = 8.4, BAL = 1.0;                              // podlaha (nad terénem v nice), spodek kladí, terasa, balustráda (jako kolonáda)

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.12), In = K.odsad(P, -0.45);
  K.hranol(G, P, DNO, FL, PATKA, { vicko: '#b9b2a4' });             // stupeň a podlaha
  K.hranol(G, P, CT, ENT, PISK, { vicko: TERASA });                  // kladí s terasou
  K.deska(G, P, CT, '#d9d2c2');                                      // strop síně
  K.rimsa(G, P, ENT - 0.45, 0.45, 0.42, RIMSA); K.rimsa(G, P, CT + 0.45, 0.12, 0.08, K.sv(PISK, 0.85));

  // zadní stěna s nikou (dvouplášťová), otevřené průčelí a jižní bok
  for (const e of K.hrany(G, P)) {
    const jih = e.n[0] < -0.8 && e.A[0] < 1 && e.B[0] < 1;
    if (e.n[1] < -0.8 || jih) continue;
    const v = (q, k) => [q[0] - e.n[0] * k, q[1] - e.n[1] * k];
    K.quad('X', G, [...e.A, DNO], [...e.B, DNO], [...e.B, CT], [...e.A, CT], PISK);
    K.quad('X', G, [...v(e.A, 0.45), FL], [...v(e.B, 0.45), FL], [...v(e.B, 0.45), CT], [...v(e.A, 0.45), CT], VNITR);
    if (e.n[0] > 0.8 && e.A[0] > L - 1) continue;                    // napojení na kolonádu
    K.pasy(G, e.A, e.B, 0.5, CT, 0.75, K.sv(PISK, 0.9));
    if (e.L > 3) K.pilastry(G, e.A, e.B, [0.4, e.L / 2, e.L - 0.4], 0.7, 0.2, DNO, CT, PISK2);
  }
  // sloupy: žulové dříky na hranolových soklech, 8 v průčelí, krajní dvojice na jižním boku a dva v ústí niky
  const sloup = (s, t) => {
    K.box(G.sub(s, t), -0.45, 0.45, -0.45, 0.45, FL, FL + 1.1, PATKA);
    K.valec(G, s, t, 0.33, FL + 1.1, CT - 0.55, 8, SLOUP);
    K.jehlan(G, s, t, 0.36, 0.56, CT - 0.6, CT, 8, PATKA, { buf: 'X', vicko: true });
  };
  for (let i = 0; i < 8; i++) sloup(0.65 + (L - 1.5) * i / 7, 0.65);
  sloup(0.65, 3.4); sloup(9.6, 3.9); sloup(13.0, 3.9);
  // kašna pramene v nice
  K.valec(G, 11.3, 6.2, 0.8, FL, FL + 0.55, 10, '#8d877c'); K.valec(G, 11.3, 6.2, 0.14, FL + 0.55, FL + 1.3, 6, '#c9cdd0');

  // balustráda s podstavci a vázami po obvodu terasy (bez strany ke kolonádě)
  for (const e of K.hrany(G, In)) {
    if (e.n[0] > 0.8 && e.A[0] > L - 1.5) continue;
    K.balustrada(G, e.A, e.B, ENT, BAL, PISK, { krok: 0.5 });
    if (e.L < 2.8) continue;
    const n = Math.max(1, Math.round(e.L / 3.1));
    for (let i = 0; i <= n; i++) {
      const s = e.A[0] + (e.B[0] - e.A[0]) * i / n, t = e.A[1] + (e.B[1] - e.A[1]) * i / n;
      K.box(G.sub(s, t), -0.28, 0.28, -0.28, 0.28, ENT, ENT + BAL + 0.15, PISK2);
      K.rotace(G, s, t, ENT + BAL + 0.15, [[0.12, 0], [0.32, 0.2], [0.38, 0.45], [0.2, 0.6], [0.02, 0.62]], 6, PISK2, { buf: 'X' });
    }
  }
  // přístavky pod svahem: jižní (laser ~6 m nad dlažbou, plochá střecha), severní jen nízká opěrná plošina
  for (const b of M.budovy.slice(1)) {
    const Q = K.ccw(K.doRamu(G, b.p)), jizni = Q.reduce((a, q) => a + q[0], 0) / Q.length < L / 2, H = jizni ? 6.2 : 2.2;
    K.hranol(G, Q, DNO, H, K.sv(PISK, 0.96), { vicko: DLAZBA });
    K.hranol(G, K.odsad(Q, -0.02), H, H + 0.02, RIMSA, { vicko: DLAZBA });
    for (const e of K.hrany(G, Q)) if (e.n[1] > 0.3 && e.L > 1.5) { K.pasy(G, e.A, e.B, 0.5, H - 0.3, 0.75, K.sv(PISK, 0.87)); K.tram(G, [...e.A, H - 0.1], [...e.B, H - 0.1], 0.35, 0.25, RIMSA); }
  }
}
