// Dvorní křídlo za domem Vřídelní 86 (hotel Petr) a domem Petr čp. 85, na odvrácené (východní) straně řady do svahu.
// Jednoduchá hmota v tónu domu 86 (bledě modrošedá omítka, bílé šambrány), tři řady oken na volných stěnách,
// sedlová červenohnědá tašková střecha s hřebenem souběžně s ulicí a dvěma střešními okny (podle ortofota).
// Podle: ortofoto (barva střechy, střešní okna), laser DMP 1G (medián 11,3 m, max 13,4 m nad terénem).
// Fotky křídla nejsou, okna a barva podle domu 86. Rámec K.F: s podél ulice (k JV), t napříč (+t k SV, do svahu).
export default function (M, K) {
  const F = K.F, P = K.pudorys(0, F), r = M.ram;
  const ZED = '#d2dbe5', BILA = '#f2f3f1', SOKL = '#9a9b98', SKLO = '#3c4652', STRECHA = '#8f4c3c';
  const E = 10.2, HR = 13.2, hl = r.L / 2, hw = r.W / 2;

  K.hranol(F, P, K.dno, 0.5, SOKL, { vicko: false });
  K.hranol(F, P, 0.5, E, ZED, { vicko: STRECHA });
  K.rimsa(F, P, E - 0.4, 0.4, 0.3, BILA);
  for (const e of K.hrany(F, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || Math.abs(e.n[1]) < 0.7) continue;   // jen dlouhé strany; štítové konce stojí u sousedů (85, 87)
    const n = Math.max(1, Math.round(e.L / 2.4)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(F, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.95, rady: [[1.2, 2.9], [4.3, 6.0], [7.3, 9.0]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false, pricle: BILA });
  }
  K.sedlo(F, -hl + 0.2, hl - 0.2, -hw + 0.2, hw - 0.2, E, HR - E, STRECHA, { presah: 0.3, stit: ZED });
  // střešní okna na jihozápadní ploše (t < 0)
  const sklon = (HR - E) / (hw - 0.2), hS = (t) => E + (hw - 0.2 + t) * sklon + 0.06;
  for (const s of [-2.2, 1.6]) {
    const t0 = -3.0, t1 = -1.7;
    K.quad('X', F, [s - 0.5, t0, hS(t0)], [s + 0.5, t0, hS(t0)], [s + 0.5, t1, hS(t1)], [s - 0.5, t1, hS(t1)], '#59636e');
  }
  K.box(F, 0.6, 1.2, 0.8, 1.4, E, HR + 0.9, '#e7e6e1', { top: '#4e4a45' });
}
