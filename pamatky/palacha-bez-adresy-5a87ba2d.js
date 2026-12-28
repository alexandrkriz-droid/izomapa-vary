// Dvorek uvnitř bloku mezi Foersterovou a Jateční: v datech je tu omylem ~20m budova, na ortofotu i v laseru jen tráva a stín.
// Model: zatravněná plocha na úrovni terénu, nízká zídka při kratším jižním konci a pěšina.
export default function (M, K) {
  const P = K.pudorys(0, K.svet), h0 = Math.max(...P.map(([x, y]) => K.vyska(x, y))) - M.g + 0.08;
  K.hranol(K.svet, K.odsad(P, -0.15), K.dno, h0, '#8a8577', { vicko: '#74865a' });
  const F = K.F;
  K.box(F, -9, 9, -0.6, 0.6, h0, h0 + 0.05, '#a59d8c');
  for (const e of K.hrany(K.svet, K.odsad(P, -0.3))) if (e.sv === 'JV' && e.L > 6) K.box(K.svet.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0])), 0, e.L, 0, 0.3, h0, h0 + 1.4, '#a2947f', { top: '#8b8375' });
}
