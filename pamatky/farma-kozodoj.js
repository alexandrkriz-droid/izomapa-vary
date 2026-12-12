// Farma Kozodoj, Rolavská 538/56 (Stará Role u Rolavy). Modelář: modelar-27b.
// Podle Alexových fotek (fotky/farma-kozodoj: bílý dům s valbovou střechou, vikýřem a zádveřím; dřevěná stodola s hrázděným
// omítnutým přízemím, tmavým svislým bedněním patra a tmavou plechovou střechou), ortofota ČÚZK a laseru DMP 1G (dům: hřeben 8,8 m).
// Dům je z dat (577b567e), ostatní stavby v datech nejsou: šedý přístavek severně od domu, stodola se zelenošedou plechovou
// střechou, za ní stavba s bílou střechou a bílá kůlna na východě – polohy z ortofota (15,5 px/m, bod = střed obrázku).
// Rámce: dům K.F (s ≈ východ, t ≈ sever, rám z dat natočený o −15°), ostatní stavby ve stejném natočení.
export default function (M, K) {
  const F = K.F, D = K.dno, A = M.ram.a;
  const BILA = '#ecebe6', SOKL = '#8d8a84', STR = '#7b4c43', PLECH = '#46504d', SEDA = '#8c8f91', SKLO = '#39424d', DREVO = '#4a3a2e', TRAM = '#3e3128', OMIT = '#dedbd2';
  const px = (x, y) => [M.bod[0] + (x - 700) / 15.5, M.bod[1] + (700 - y) / 15.5];
  const ram = (x0, y0, x1, y1) => { const [ax, ay] = px(x0, y0), [bx, by] = px(x1, y1), cx = (ax + bx) / 2, cy = (ay + by) / 2;
    return { G: K.ramec(cx, cy, K.vyska(cx, cy), A), L: Math.abs(bx - ax) / 2, W: Math.abs(by - ay) / 2 }; };
  const R = (L, W) => [[-L, -W], [L, -W], [L, W], [-L, W]];
  // obecné stromy mapy uvnitř staveb, které v datech nejsou, pryč
  for (const [x0, y0, x1, y1] of [[632, 540, 775, 606], [640, 405, 830, 520], [748, 322, 842, 412], [978, 302, 1084, 396]])
    for (let x = x0; x <= x1; x += 25) for (let y = y0; y <= y1; y += 25) K.stromyPryc(K.svet, ...px(x, y), 2.5);

  // ---------- dům: bílý, valbová střecha, vikýř a zádveří na západ (k příjezdu) ----------
  { const P = K.pudorys(0, F), L = M.ram.L / 2, W = M.ram.W / 2, E = 4.8, V = 4.0;
    K.hranol(F, P, D, 1.0, SOKL, { vicko: false });
    K.hranol(F, P, 1.0, E, BILA, { vicko: false });
    for (const e of K.hrany(F, P)) if (e.L > 2.5) K.okna(F, e.A, e.B, { pocet: Math.max(1, Math.round(e.L / 3.4)), okraj: 1.2, sirka: 0.9, rady: [[2.2, 3.6]], sklo: SKLO, ram: '#5a4a3a', ramS: 0.08, parapet: true, sviti: 0.3, od: 0.04 });
    K.valba(F, -L, L, -W, W, E, V, STR, { presah: 0.5 });
    K.vikyr(F, -L + 1.6, -0.6, Math.PI / 2, 1.4, 1.2, E + 0.9, 1.1, BILA, STR);
    // zádveří se stříškou a oranžovými dveřmi na západním líci
    K.box(F, -L - 1.6, -L + 0.05, -3.0, -0.8, D, 1.0, SOKL);
    K.box(F, -L - 1.6, -L + 0.05, -3.0, -0.8, 1.0, 3.3, BILA);
    K.sedlo(F, -L - 1.6, -L + 0.1, -3.0, -0.8, 3.3, 0.8, SEDA, { osa: 's', presah: 0.25, stit: BILA });
    K.dvere(F, [-L - 1.6, -0.8], [-L - 1.6, -3.0], 1.1, 0.9, 2.2, { barva: '#b8803c', ram: null, h0: 1.0 });
    K.box(F, 1.2, 1.8, 0.6, 1.2, E + 2.0, E + V + 0.7, '#8a7a6a', { top: '#3a3a3a' }); }

  // ---------- šedý přístavek severně od domu (pultová střecha) ----------
  { const { G, L, W } = ram(632, 540, 775, 606);
    K.hranol(G, R(L, W), -1.0, 3.2, '#c9c6bd', { vicko: false });
    K.quad('R', G, [-L - 0.2, -W, 3.0], [L + 0.2, -W, 3.0], [L + 0.2, W + 0.2, 3.6], [-L - 0.2, W + 0.2, 3.6], SEDA); }

  // ---------- stodola: hrázděné omítnuté přízemí, tmavé svislé bednění patra, tmavá plechová sedlová střecha ----------
  { const { G, L, W } = ram(640, 405, 830, 520), E = 5.6, V = 2.6, H1 = 2.8;
    const P = R(L, W);
    K.hranol(G, P, -1.0, 0.3, SOKL, { vicko: false });
    K.hranol(G, P, 0.3, H1, OMIT, { vicko: false });
    K.hranol(G, P, H1, E, DREVO, { vicko: false });
    for (let i = 0; i < 4; i++) {
      const a = P[i], b = P[(i + 1) % 4], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(d / 2.6));
      const ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, nx = uy * 0.06, ny = -ux * 0.06;
      for (let k = 0; k <= n; k++) { const s = a[0] + ux * d * k / n + nx, t = a[1] + uy * d * k / n + ny; K.box(G, s - 0.1, s + 0.1, t - 0.1, t + 0.1, 0.3, H1, TRAM); }   // sloupky hrázdění
      K.profil(G, a, b, [[0, H1 - 0.12], [d, H1 - 0.12], [d, H1 + 0.08], [0, H1 + 0.08]], 0.06, TRAM, { od: 0 });                                     // vaznice
      K.profil(G, a, b, [[0, 1.3], [d, 1.3], [d, 1.42], [0, 1.42]], 0.05, TRAM, { od: 0 });                                                          // paždík
      K.okna(G, a, b, { pocet: Math.max(1, Math.round(d / 5)), okraj: 1.8, sirka: 0.8, rady: [[1.6, 2.4], [3.6, 4.4]], sklo: SKLO, ram: '#7a5a3e', ramS: 0.08, parapet: false, sviti: 0.15, od: 0.08 });
    }
    K.dvere(G, P[0], P[1], L * 0.6, 1.0, 2.1, { barva: '#7a5232', ram: '#a07a50', ramS: 0.12 });
    K.sedlo(G, -L, L, -W, W, E, V, PLECH, { presah: 0.4, stit: DREVO, tasky: false });
    K.profil(G, [L, -W], [L, W], [[0, E], [W, E + V], [2 * W, E]], 0.05, DREVO, { od: 0 }); }

  // ---------- stavba s bílou střechou za stodolou a bílá kůlna na východě ----------
  for (const [x0, y0, x1, y1] of [[748, 322, 842, 412], [978, 302, 1084, 396]]) {
    const { G, L, W } = ram(x0, y0, x1, y1);
    K.hranol(G, R(L, W), -1.0, 2.6, '#a59c8e', { vicko: false });
    K.sedlo(G, -L, L, -W, W, 2.6, 1.0, '#e4e4e0', { presah: 0.2, stit: '#a59c8e', tasky: false });
  }
}
