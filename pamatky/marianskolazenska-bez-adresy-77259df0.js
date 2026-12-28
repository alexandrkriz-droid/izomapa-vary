// Malý dvůr za domem Mariánskolázeňská 307 (bez adresy): dlážděné dno a nízký světlý přístavek s šedou plochou střechou.
// Bez fotky, odhad podle ortofota a laseru ČÚZK (dno dvora na úrovni terénu). Rámec K.F (střed půdorysu, h nad terénem).
export default function (M, K) {
  const F = K.F, P = K.pudorys(0, F), I = K.odsad(P, -0.1);
  const z = Math.max(...I.map(([s, t]) => K.vyskaF(F, s, t))) + 0.1;
  K.hranol(F, I, K.dno, z, '#8f8b82');
  // přístavek v zadní polovině dvora (na straně svahu, dál od domu 307)
  const v = F.st(M.ram.x + 1, M.ram.y + 0.2), Q = I.map(([s, t]) => [v[0] + (s - v[0]) * 0.6, v[1] + (t - v[1]) * 0.6]);
  K.hranol(F, Q, z, z + 2.8, '#d6cfbf', { vicko: '#7a7f83', vickoBuf: 'R' });
  K.rimsa(F, Q, z + 2.65, 0.25, 0.15, '#6c7175');
  for (const e of K.hrany(F, Q)) if (e.divak > 0.3 && e.L > 2) K.okna(F, e.A, e.B, { pocet: 2, okraj: 0.7, sirka: 0.8, rady: [[z + 1.0, z + 2.1]], sklo: '#3f4750', ram: '#e6e2d6', ramS: 0.1 });
}
