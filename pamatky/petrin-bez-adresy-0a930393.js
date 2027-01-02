// Petřín, plocha podél SV a JV strany vily 630: není to dům, jen zpevněný nájezd v úrovni terénu (laser DMP 1G 426,1 m n. m.
// při okolním terénu ~427, ortofoto šedý asfalt). Nízká šedá plocha s obrubou, která sleduje terén mapy.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, S = K.svet;
  // vnější a vnitřní (u vily) okraj nájezdu ve stejném pořadí od jihu k severu a pak na západ
  const VNE = [[1715.6, 914.6], [1718.1, 920.65], [1720.6, 926.7], [1719.4, 929.6], [1718.3, 932.5], [1714.5, 933.5], [1710.8, 934.5]];
  const UVN = [[1712.7, 915.7], [1715.2, 922.05], [1717.7, 928.4], [1717.5, 929.6], [1717.6, 930.9], [1714.0, 932.25], [1710.3, 933.6]];
  const ASF = '#85858a', OBR = '#b5b0a6';
  const v = ([x, y], dh = 0) => { const a = x - OX, b = y - OY; return [a, b, K.vyska(a, b) - S.z + dh]; };
  const mezi = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  for (let i = 0; i + 1 < VNE.length; i++) for (let j = 0; j < 3; j++) {
    const a0 = mezi(VNE[i], VNE[i + 1], j / 3), a1 = mezi(VNE[i], VNE[i + 1], (j + 1) / 3), b0 = mezi(UVN[i], UVN[i + 1], j / 3), b1 = mezi(UVN[i], UVN[i + 1], (j + 1) / 3);
    K.quad('X', S, v(a0, 0.14), v(a1, 0.14), v(b1, 0.14), v(b0, 0.14), ASF);
    K.tram(S, v(a0, 0.08), v(a1, 0.08), 0.25, 0.4, OBR);
  }
  for (const k of [0, VNE.length - 1]) K.tram(S, v(VNE[k], 0.02), v(UVN[k], 0.02), 0.2, 0.3, OBR);
}
