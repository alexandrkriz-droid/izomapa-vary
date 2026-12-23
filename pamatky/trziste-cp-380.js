// Tržiště 380: dvě budovy na jednom oid (9c101fdb) mezi domem čp. 381 (S) a čp. 378 (J) na západní straně Tržiště –
// větší uliční dům s průčelím na východ (z mapy odvrácené) a zadní křídlo ve svahu na západ. Obě s plochou tmavě šedou
// střechou (ortofoto: plochá střecha, technika na střeše, světlík / dvorek mezi díly), asi pět pater.
// Fotka je jen jedna a s nízkou jistotou (02 z kolonády, dům za domem čp. 381) – barvy a členění jsou ODHAD podle sousedů:
// béžová omítka, světlejší šambrány a kordony, parter s výlohami do ulice, prostá okna v patrech, nízká atika.
// Výšky z laseru DMP 1G (medián 18,6 m, p90 20,5 m, vrcholy 21,0 m uprostřed a 20,5 m na zadním křídle nad průměrným terénem).
// Rámec: K.svet (s = východ, t = sever), výšky nad M.g (terén pod domem ≈ terén laseru), světové souřadnice přes M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const F = K.svet;
  const ZED = '#d9ccb3', ZED2 = '#d2c4aa', SVETLA = '#ece4d3', SOKL = '#8f867b', SKLO = '#3b4552', SKLO2 = '#2c343e';
  const STRECHA = '#5a5e62', ATIKA = '#9c9488', TECH = '#8a8d90';
  const DILY = M.data.budovy.map((b, i) => ({ P: K.ccw(K.zjednodus(b.ring.map(([x, y]) => [x - OX, y - OY]), 0.3)), H: i === 0 ? 20.6 : 20.2, C: i === 0 ? ZED : ZED2 }));

  for (const [i, D] of DILY.entries()) {
    const jine = DILY.filter((_, j) => j !== i).map((q) => q.P);
    K.hranol(F, D.P, K.dno, K.dno + 1.0, SOKL, { vicko: false });
    K.hranol(F, D.P, K.dno + 1.0, D.H, D.C, { vicko: STRECHA, vickoBuf: 'R' });
    K.rimsa(F, D.P, D.H - 0.9, 0.35, 0.25, SVETLA);
    K.hranol(F, K.odsad(D.P, -0.05), D.H, D.H + 0.6, ATIKA, { vicko: false });
    for (const e of K.hrany(F, D.P)) {
      if (e.L < 2.5 || e.soused > 0.4) continue;
      const mx = (e.A[0] + e.B[0]) / 2 + e.n[0] * 0.8, my = (e.A[1] + e.B[1]) / 2 + e.n[1] * 0.8;
      if (jine.some((q) => K.vPolygonu(mx, my, q))) continue;                     // vnitřní zeď mezi díly
      const hz = Math.max(K.dno + 0.5, K.vyskaF(F, (e.A[0] + e.B[0]) / 2 + e.n[0] * 1.5, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.5));
      const rady = []; for (let h = hz + 4.6; h + 1.9 < D.H - 1.1; h += 3.3) rady.push([h, h + 1.9]);
      const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, k) => e.L * (k + 0.5) / n);
      K.okna(F, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.1, rady, sklo: SKLO, ram: e.divak > 0 ? SVETLA : null, ramS: 0.13, parapet: e.divak > 0 });
      for (const [h0] of rady.slice(1)) K.okna(F, e.A, e.B, { pozice: [e.L / 2], pocet: 1, sirka: e.L - 0.4, rady: [[h0 - 0.75, h0 - 0.6]], sklo: SVETLA, ram: null, parapet: false, sviti: 0 });   // kordony
      if (e.sv === 'V' || e.sv === 'SV' || e.sv === 'JV') K.okna(F, e.A, e.B, { pozice: poz, pocet: n, sirka: 2.0, rady: [[hz + 0.6, hz + 3.6]], sklo: SKLO2, ram: SVETLA, ramS: 0.12, parapet: false, sviti: 0.8 });
    }
  }
  // technika a výlez na ploché střeše uličního domu (ortofoto)
  const [cx, cy] = [1465.6 - OX, 959.9 - OY];
  K.box(F.sub(cx, cy, -0.22), -1.6, 1.6, -1.1, 1.1, 20.6, 22.6, ZED, { top: STRECHA });
  K.box(F.sub(cx + 2.4, cy + 4.0, -0.22), -0.9, 0.9, -0.6, 0.6, 20.6, 21.6, TECH);
  K.box(F.sub(cx - 1.0, cy - 6.0, -0.22), -1.0, 1.0, -0.7, 0.7, 20.6, 21.4, TECH);
}
