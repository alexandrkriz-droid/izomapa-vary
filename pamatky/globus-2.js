// Myčka aut u Globusu (Jenišov) – podle dat „stavba pro dopravu“, název Globus. Modelář: modelar-27c.
// BEZ FOTKY – podle ortofota ČÚZK a laseru DMP 1G: úzká dlouhá plochá stavba 35 × 9 m, 4,5 m vysoká, příjezd od jihu
// (auto ve frontě na ortofotu), výjezd na severu, podél východní strany vysavače. Odhad: mycí tunel, světlý plech,
// pás prosklení na bocích, sekční vrata na čelech, tlumeně zelený lem atiky. Žádná loga ani nápisy.
// Rámec G: s ≈ východ, t ≈ sever (natočení rámu + 90°), souřadnice z půdorysu dat.
export default function (M, K) {
  const G = K.ramec(M.ram.x, M.ram.y, M.g, M.ram.a + Math.PI / 2), D = K.dno;
  const PLECH = '#d6d8d6', SPARA = '#babebe', SOKL = '#7d8183', ATIKA = '#5f7f5a', STRECHA = '#c9cbc8';
  const SKLO = '#465462', VRATA = '#9aa1a6', TECH = '#b9bdbf';
  const P = K.pudorys(0, G, 0.2);
  const z0 = Math.min(...P.map(([s, t]) => K.vyskaF(G, s, t))), Z = Math.max(-0.5, Math.min(0.5, z0)), H = Z + 4.5;

  K.hranol(G, P, D, Z + 0.5, SOKL, { vicko: false });
  K.hranol(G, P, Z + 0.5, H - 0.6, PLECH, { vicko: false });
  K.hranol(G, P, H - 0.6, H, ATIKA, { vicko: false });
  K.rimsa(G, P, H, 0.12, 0.08, '#7b9474');
  K.deska(G, K.odsad(P, -0.15), H - 0.1, STRECHA, { buf: 'R' });
  for (const e of K.hrany(G, P)) {
    if (e.L > 20) {                                            // dlouhé boky: spáry a pás prosklení
      K.pasy(G, e.A, e.B, Z + 0.5, Z + 1.6, 0.55, SPARA, { od: 0.02 });
      K.okna(G, e.A, e.B, { rady: [[Z + 2.0, H - 1.0]], rozestup: 2.4, sirka: 2.0, okraj: 1.2, sklo: SKLO, ram: '#8f969b', ramS: 0.08, parapet: false, sviti: 0.4 });
    } else {                                                   // čela: sekční vrata vjezdu / výjezdu
      K.okna(G, e.A, e.B, { pocet: 1, sirka: 4.2, rady: [[Z, Z + 3.4]], sklo: VRATA, ram: SOKL, ramS: 0.15, parapet: false, sviti: 0 });
      K.pasy(G, e.A, e.B, Z, Z + 3.4, 0.5, '#868d92', { od: 0.06 });
    }
  }
  // technika na střeše (ortofoto: dva výdechy) a vysavače podél východní strany
  K.valec(G, 0.5, 4.5, 0.6, H - 0.1, H + 0.8, 8, TECH);
  K.valec(G, 1.0, -10.5, 0.6, H - 0.1, H + 0.8, 8, TECH);
  for (const t of [-11, -3, 7]) {
    const s = 6.4, z = K.vyskaF(G, s, t);
    K.box(G, s - 0.4, s + 0.4, t - 0.3, t + 0.3, z - 0.2, z + 1.5, '#8a9196', { top: '#5f7f5a' });
  }
}
