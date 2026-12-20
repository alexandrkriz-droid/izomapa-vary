// Vřídelní 100, malý přízemní dům s patrem na jižní špici severního bloku (klín mezi ulicí a uličkou), navazuje na nízký
// dům čp. 99 (SZ). Fotku nemá: model je ODHAD podle ortofota (oranžová tašková valbová střecha), laseru DMP 1G (medián 7,9,
// max 8,9 m) a stylu sousedů (bílá omítka jako čp. 99, prosté šambrány, parter s výlohami).
// Rámec G: s podél ulice od SZ rohu (čp. 99) k JV špici, t od uliční čáry dovnitř (k uličce), h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1519.42, 1185.72), ANG = Math.atan2(1179.16 - 1185.72, 1526.09 - 1519.42);
  // rámec na úrovni ulice před průčelím (M.g je střed terénu pod domem, na svahu výš než chodník)
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(6)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 9.36;

  const ZED = '#ece8de', BILA = '#f7f5ee', SOKL = '#9a958a', SKLO = '#3b4552', SKLO2 = '#2c343e', STRECHA = '#b0603e', DVERE = '#4a3426';
  const EP = 3.6, E = 6.6, V = 2.3;                                   // parter, okap, výška valby

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.2);
  K.hranol(G, P, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, P, 0.4, E, ZED, { vicko: false });
  K.rimsa(G, P, EP - 0.3, 0.3, 0.15, BILA);
  K.rimsa(G, P, E - 0.4, 0.4, 0.3, BILA);
  // valbová střecha přes opsaný obdélník půdorysu (klín: konce se valbou sbíhají)
  const s0 = Math.min(...P.map((p) => p[0])), s1 = Math.max(...P.map((p) => p[0])), t1 = Math.max(...P.map((p) => p[1]));
  K.valba(G, s0 + 0.15, s1 - 0.15, 0.05, t1 - 0.05, E, V, STRECHA, { presah: 0.35 });
  K.box(G, 2.0, 2.5, 2.2, 2.7, E + 1.0, E + V + 0.7, '#d6d0c2', { top: '#4e4a45' });

  // všechny volné stěny: parter s výlohami a okna v patře (štít k čp. 99 bez oken)
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.0 || e.soused > 0.4) continue;
    const ulice = e.n[1] < -0.9, n = Math.max(1, Math.round(e.L / 2.3)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    if (ulice) {
      K.okna(G, e.A, e.B, { pozice: [1.7, 4.1, 7.5], pocet: 3, sirka: 1.9, rady: [[0.6, 3.0]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.8 });
      K.dvere(G, e.A, e.B, 5.85, 1.0, 2.8, { barva: DVERE, ram: BILA, ramS: 0.12 });
    } else K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.9, rady: [[1.0, 2.8]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.95, rady: [[4.2, 5.9]], sklo: SKLO, ram: BILA, ramS: 0.14, parapet: true, pricle: BILA });
  }
}
