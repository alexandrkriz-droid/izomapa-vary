// Malá plochostřechá přístavba ve svahu za čp. 2047 (11 × 8 m). Podle ortofota (tmavě šedá plochá střecha, světlý pás na západní
// hraně) a laseru (střecha ~3,5 m nad svahem). Fasáda bez jisté fotky: okrová omítka jako zadní stěny čp. 2047, malá okna (odhad).
export default function (M, K) {
  const P = K.ccw(M.budovy[0].p), TV = P.map(([x, y]) => K.vyska(x, y) - M.g), LO = Math.min(...TV), HI = Math.max(...TV), G = K.svet, DNO = Math.min(K.dno, LO - 0.5);
  const H = HI + 3.4, ZED = '#d8b27a', F = K.F, hl = M.ram.L / 2, hw = M.ram.W / 2;
  K.hranol(G, P, DNO, H, ZED, { vicko: '#66655f' });
  K.rimsa(G, P, H - 0.1, 0.28, 0.12, '#8a877f', { top: '#8a877f' });
  for (const e of K.hrany(G, P)) if (e.L > 5) K.okna(G, e.A, e.B, { pocet: 3, okraj: 1.5, sirka: 0.8, rady: [[H - 1.7, H - 0.9]], sklo: '#3d4854', ram: '#efe8d6', ramS: 0.1, parapet: false });
  // světlý pás (světlík) podél západní hrany a větrací hlavice
  const zap = K.hrany(G, P).filter((e) => e.divak > 0.3).sort((a, b) => b.L - a.L)[0];
  if (zap) { const f = G.sub(zap.A[0], zap.A[1], Math.atan2(zap.B[1] - zap.A[1], zap.B[0] - zap.A[0])); K.box(f, 0.6, zap.L - 0.6, 0.3, 1.0, H, H + 0.4, '#c9ccca'); }
  K.box(F, hl * 0.3 - 0.4, hl * 0.3 + 0.4, -0.4, 0.4, H, H + 0.8, '#8f8e88');
}
