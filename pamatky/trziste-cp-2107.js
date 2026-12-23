// Tržiště 2107: úzký přízemní přístavek podél severovýchodní zdi hotelového domu Tržiště 35 (vedle osmibokého stánku U Bílého lva,
// který má vlastní model). Bílý dřevěný obklad ve stylu stánku U Bílého lva, výlohy do průchodu ke Vřídelní kolonádě a na čele
// k Tržišti, pod výlohami červený sokl (fotka Commons 01: červená výloha OUTLET), plochá šedá střecha s přesahem (laser 2,7–2,9 m).
// Fotky ukazují přístavek jen z dálky: členění výloh je odhad.
export default function (M, K) {
  let zs = 0;
  for (const [x, y] of M.budovy[0].p) zs = Math.min(zs, K.vyska(x, y) - M.g);
  const G = K.svet.sub(0, 0, 0, zs), DNO = Math.min(K.dno - zs, -0.5);
  const BILA = '#eeebe3', RAM = '#f6f4ee', SOKL = '#56625a', CERV = '#a8403a', SKLO = '#2c343e', STRECHA = '#6c6e70';
  const H = 3.0;
  const P = K.zjednodus(K.ccw(M.budovy[0].p), 0.25);
  K.hranol(G, P, DNO, 0.15, SOKL, { vicko: false });
  K.hranol(G, P, 0.15, H, BILA, { vicko: false });
  K.rimsa(G, P, H - 0.2, 0.2, 0.12, RAM);
  K.hranol(G, K.odsad(P, 0.35), H, H + 0.12, STRECHA, { vicko: '#7a7c7e' });            // plochá střecha s přesahem
  for (const e of K.hrany(G, P)) {
    if (e.L < 1.5 || !['SV', 'S', 'V', 'SZ', 'Z'].includes(e.sv)) continue;            // jihozápadní strana je zeď hotelu
    const a = Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]), S = G.sub(e.A[0], e.A[1], a);
    const n = Math.max(1, Math.round((e.L - 0.4) / 1.6)), poz = Array.from({ length: n }, (_, k) => e.L * (k + 0.5) / n);
    K.box(S, 0.1, e.L - 0.1, -0.1, 0.02, 0.2, 0.85, e.sv === 'SZ' ? BILA : CERV);          // sokl výloh
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: e.L / n - 0.3, rady: [[0.9, 2.45]], sklo: SKLO, ram: RAM, ramS: 0.08, parapet: false, sviti: 0.7 });
    K.pilastry(G, e.A, e.B, Array.from({ length: n + 1 }, (_, k) => Math.min(e.L - 0.08, Math.max(0.08, e.L * k / n))), 0.14, 0.06, 0.15, H - 0.2, RAM);
  }
}
