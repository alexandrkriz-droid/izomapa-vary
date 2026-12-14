// Kaple sv. Anny, Kolová. Modelář: modelar-b.
// Bílá omítnutá kaple: nižší loď se sedlovou střechou z tmavých šablon (štít k severu, k silnici), na jihu čtvercová
// věž – zděné spodní patro s obloučkovým vlysem pod římsou, nad ním hrázděné patro (tmavě hnědé trámy, vzpěry do „Λ“),
// jehlanová střecha z tmavých šablon, dřevěná otevřená zvonice a prohnutá stříbrná plechová stříška s makovicí a křížem.
// V západní zdi lodi okno s půlkruhovým záklenkem v mělké nice, ve věži malé čtvercové okénko.
// Podle fotky z Commons 01 (pohled od ZJZ, 2012) a ortofota (věž = šedý čtverec jižně, loď a stín věže severně).
// Půdorys z dat (loď na západě) neodpovídá ortu ani fotce, model kreslí vlastní půdorys v místě kaple.
// Rámec G: s k severu (podél lodi, sklon jako budova z dat), t k západu; počátek = střed věže.
export default function (M, K) {
  const ox = M.data.ram.x - M.ram.x, oy = M.data.ram.y - M.ram.y;
  const G = K.ramec(2797.45 - ox, -3069.55 - oy, M.g, 1.368);
  const D = K.dno - 0.3;
  const BILA = '#ecebe6', BILA2 = '#dcdad3', SOKL = '#b9b6ae', TRAM = '#4a3226', STR = '#4b4f55', PLECH = '#c5cad0', SKLO = '#2c3138';
  K.stromyPryc(G, 1.5, 0, 5.0); K.stromyPryc(G, -2.5, 2.5, 4.0);

  // ---------- věž (s, t −2.1..2.1) ----------
  const w = 2.1, HV = 5.0, HH = 7.4;                       // zděné patro, hrázděné patro
  const V = [[-w, -w], [w, -w], [w, w], [-w, w]];
  K.hranol(G, V, D, 0.35, SOKL, { vicko: false });
  K.hranol(G, V, 0.35, HV, BILA, { vicko: false });
  K.hranol(G, V, HV, HH, BILA, { vicko: false });
  for (let i = 0; i < 4; i++) {                             // obloučkový vlys pod římsou
    const A = V[i], B = V[(i + 1) % 4];
    K.okna(G, A, B, { rady: [[4.35, 4.5]], rozestup: 0.5, okraj: 0.3, sirka: 0.34, oblouk: 'pul', sklo: BILA2, ram: null, parapet: false, sviti: 0, od: 0.02 });
  }
  K.rimsa(G, V, HV - 0.12, 0.12, 0.06, BILA);
  // hrázdění: prahový a vaznicový trám, rohové a středové sloupky, vzpěry do Λ
  K.rimsa(G, V, HV, 0.22, 0.08, TRAM);
  K.rimsa(G, V, HH - 0.2, 0.2, 0.06, TRAM);
  for (let i = 0; i < 4; i++) {
    const A = V[i], B = V[(i + 1) % 4], L = 2 * w;
    K.pilastry(G, A, B, [0.1, L / 2, L - 0.1], 0.2, 0.08, HV + 0.2, HH - 0.2, TRAM);
    const d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]], P = (u, h) => [A[0] + d[0] * u + n[0] * 0.09, A[1] + d[1] * u + n[1] * 0.09, h];
    K.tram(G, P(0.25, HV + 0.25), P(L / 2 - 0.15, HH - 0.25), 0.16, 0.08, TRAM);
    K.tram(G, P(L - 0.25, HV + 0.25), P(L / 2 + 0.15, HH - 0.25), 0.16, 0.08, TRAM);
  }
  // malá okénka věže (západ – podle fotky, jih a východ odhadem)
  const okenko = (A, B, u) => K.okna(G, A, B, { pozice: [u], pocet: 1, rady: [[2.3, 3.0]], sirka: 0.5, sklo: SKLO, ram: BILA2, ramS: 0.08, parapet: true, sviti: 0.2, od: 0.04 });
  okenko([w, w], [-w, w], 2.6);                             // západ (A sever → B jih)
  okenko([-w, w], [-w, -w], 2.1);                           // jih
  okenko([-w, -w], [w, -w], 2.1);                           // východ
  // jehlanová střecha
  K.jehlan(G, 0, 0, (w + 0.45) * Math.SQRT2, 0.75 * Math.SQRT2, HH - 0.15, 9.5, 4, STR);
  // zvonice: deska, rohové sloupky, zvon, vaznice
  const zv = 0.75, Z0 = 9.5, Z1 = 10.9;
  K.box(G, -zv, zv, -zv, zv, Z0 - 0.1, Z0 + 0.12, TRAM);
  for (const [s, t] of [[-zv, -zv], [zv, -zv], [zv, zv], [-zv, zv]]) K.box(G, s - (s > 0 ? 0.16 : 0), s + (s < 0 ? 0.16 : 0), t - (t > 0 ? 0.16 : 0), t + (t < 0 ? 0.16 : 0), Z0 + 0.12, Z1, TRAM);
  for (let i = 0; i < 4; i++) {                             // obloučky mezi sloupky (zavětrování)
    const A = [[-zv, -zv], [zv, -zv], [zv, zv], [-zv, zv]][i], B = [[-zv, -zv], [zv, -zv], [zv, zv], [-zv, zv]][(i + 1) % 4];
    K.profil(G, A, B, [[0.12, Z1 - 0.45], [0.35, Z1 - 0.3], [1.5 - 0.35, Z1 - 0.3], [1.5 - 0.12, Z1 - 0.45], [1.5 - 0.12, Z1], [0.12, Z1]], 0.1, TRAM, { od: -0.1 });
  }
  K.rotace(G, 0, 0, Z0 + 0.35, [[0.3, 0], [0.26, 0.3], [0.16, 0.6], [0.02, 0.68]], 8, '#6b5a3a', { buf: 'X' });
  // prohnutá plechová stříška, makovice, kříž
  K.box(G, -1.05, 1.05, -1.05, 1.05, Z1, Z1 + 0.1, PLECH);
  K.jehlan(G, 0, 0, 1.05 * Math.SQRT2, 0.45 * Math.SQRT2, Z1 + 0.1, Z1 + 0.42, 4, PLECH, { buf: 'X' });
  K.jehlan(G, 0, 0, 0.45 * Math.SQRT2, 0.12 * Math.SQRT2, Z1 + 0.42, Z1 + 0.95, 4, PLECH, { buf: 'X' });
  K.jehlan(G, 0, 0, 0.12 * Math.SQRT2, 0.05, Z1 + 0.95, Z1 + 1.15, 4, PLECH, { buf: 'X' });
  K.koule(G, 0, 0, Z1 + 1.1, 0.2, PLECH);
  K.kriz(G, 0, 0, Z1 + 1.45, 1.25, '#8c9196');

  // ---------- loď (s 2.1..5.4, t −1.5..1.5) ----------
  const s0 = w - 0.05, s1 = 5.4, t0 = -1.5, t1 = 1.5, HL = 4.0, VR = 2.3;
  const L = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
  K.hranol(G, L, D, 0.35, SOKL, { vicko: false });
  K.hranol(G, L, 0.35, HL, BILA, { vicko: false });
  for (const [A, B] of [[[s1, t1], [s0, t1]], [[s0, t0], [s1, t0]]]) K.okna(G, A, B, { rady: [[HL - 0.6, HL - 0.45]], rozestup: 0.5, okraj: 0.25, sirka: 0.34, oblouk: 'pul', sklo: BILA2, ram: null, parapet: false, sviti: 0, od: 0.02 });
  K.rimsa(G, [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], HL - 0.2, 0.2, 0.12, BILA);
  // okno v nice (západ podle fotky, východ symetricky)
  for (const [A, B] of [[[s1, t1], [s0, t1]], [[s0, t0], [s1, t0]]]) {
    K.okna(G, A, B, { pozice: [(s1 - s0) / 2], pocet: 1, rady: [[0.55, 2.2]], sirka: 1.35, oblouk: 'pul', sklo: BILA2, ram: null, parapet: false, sviti: 0, od: 0.01 });
    K.okna(G, A, B, { pozice: [(s1 - s0) / 2], pocet: 1, rady: [[1.15, 2.25]], sirka: 0.85, oblouk: 'pul', sklo: SKLO, ram: null, pricle: '#3a3a3a', parapet: true, sviti: 0.25, od: 0.03 });
  }
  // severní štít ke vstupu: dveře (odhad, z fotky nevidět)
  K.dvere(G, [s1, t0], [s1, t1], 1.5, 1.0, 2.2, { oblouk: 'seg', barva: '#5a3e2c', ram: BILA2, ramS: 0.15, od: 0.04 });
  K.sedlo(G, s0, s1, t0, t1, HL, VR, STR, { presah: 0.3, stit: BILA, tasky: false });
}
