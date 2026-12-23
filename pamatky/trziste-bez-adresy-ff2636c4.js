// Dvorní přístavek bez čísla za řadou krámků (čp. 2073, 2074, 2090) pod skalní zdí u Zámecké věže. Fotka chybí: odhad podle
// ortofota (šedomodrá valbová střecha po dílech, na JZ rohu světlejší plocha) a laseru (5,2–5,8 m). Přízemní omítnutá hmota
// v barvě sousedních krámků, malá okna jen na volných stranách k jihu a západu, valbová plechová střecha.
export default function (M, K) {
  let zs = 0;
  for (const [x, y] of M.budovy[0].p) zs = Math.min(zs, K.vyska(x, y) - M.g);
  const G = K.svet.sub(0, 0, 0, zs), DNO = Math.min(K.dno - zs, -0.5);
  const ZED = '#e4ddcf', BILA = '#f1ede4', SOKL = '#8f8a84', SKLO = '#2c343e', STRECHA = '#66717d';
  const E = 3.7;
  const P = K.zjednodus(K.ccw(M.budovy[0].p), 0.25);
  K.hranol(G, P, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: '#6a6d70' });
  K.rimsa(G, P, E - 0.25, 0.25, 0.18, BILA);
  K.strechaZDat(0, STRECHA, { h: E + zs, v: 1.9, typ: 'valba', presah: 0.3 });
  for (const e of K.hrany(G, P)) {
    if (e.L < 2 || !['J', 'JZ', 'Z'].includes(e.sv)) continue;
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, k) => e.L * (k + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.9, rady: [[1.2, 2.6]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: true });
  }
}
